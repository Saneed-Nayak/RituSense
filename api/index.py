"""Optional RituSense service. Without DATABASE_URL the client stays entirely local."""
import hashlib
import hmac
import io
import json
import os
import secrets
import time
from contextlib import contextmanager
from typing import Any
from fastapi import FastAPI, Header, HTTPException, Request, Response
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field

app = FastAPI(title='RituSense private services', docs_url=None, redoc_url=None, openapi_url=None)
DATABASE = os.getenv('DATABASE_URL', '')
ADMIN = os.getenv('RITU_ADMIN_TOKEN', '')
SCHEMA = '''
CREATE TABLE IF NOT EXISTS ritu_backups(email TEXT PRIMARY KEY,auth_salt TEXT NOT NULL,verifier TEXT NOT NULL,kdf_salt TEXT NOT NULL,vault JSONB NOT NULL,updated_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS ritu_articles(id TEXT PRIMARY KEY,content JSONB NOT NULL);
CREATE TABLE IF NOT EXISTS ritu_feedback(id TEXT PRIMARY KEY,content JSONB NOT NULL,reviewed BOOLEAN NOT NULL DEFAULT FALSE,created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS ritu_limits(bucket TEXT PRIMARY KEY,attempts INTEGER NOT NULL,expires BIGINT NOT NULL);
ALTER TABLE ritu_backups ENABLE ROW LEVEL SECURITY;
ALTER TABLE ritu_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE ritu_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE ritu_limits ENABLE ROW LEVEL SECURITY;
'''
_initialized = False

@contextmanager
def db():
    global _initialized
    if not DATABASE:
        raise HTTPException(503, 'Cloud services are not configured. Local tracking remains available.')
    import psycopg
    try:
        con = psycopg.connect(DATABASE, connect_timeout=5, autocommit=False)
    except psycopg.Error:
        raise HTTPException(503, 'Database temporarily unavailable.')
    try:
        if not _initialized:
            con.execute(SCHEMA)
            con.commit()
            _initialized = True
        yield con
        con.commit()
    except Exception:
        con.rollback()
        raise
    finally:
        con.close()

@app.middleware('http')
async def privacy_headers(request: Request, call_next):
    try:
        content_length = int(request.headers.get('content-length', '0') or 0)
    except ValueError:
        return JSONResponse({'detail':'Invalid content length.'}, status_code=400)
    if content_length > 2200000:
        return JSONResponse({'detail':'Request is too large.'}, status_code=413)
    response = await call_next(request)
    response.headers['Cache-Control'] = 'no-store, private'
    response.headers['X-Content-Type-Options'] = 'nosniff'
    return response

def limit(request: Request, group: str, maximum: int = 12):
    address = request.headers.get('x-vercel-forwarded-for') or (request.client.host if request.client else 'local')
    minute = int(time.time()) // 900
    bucket = hashlib.sha256(f'{group}:{address}:{minute}'.encode()).hexdigest()
    with db() as c:
        c.execute('DELETE FROM ritu_limits WHERE expires < %s', (int(time.time()),))
        n = c.execute('INSERT INTO ritu_limits VALUES(%s,1,%s) ON CONFLICT(bucket) DO UPDATE SET attempts=ritu_limits.attempts+1 RETURNING attempts', (bucket,(minute+1)*900)).fetchone()[0]
    if n > maximum:
        raise HTTPException(429, 'Please wait before trying again.')

def admin(request: Request, authorization: str):
    if not DATABASE or len(ADMIN) < 32:
        raise HTTPException(503, 'Administration is not configured.')
    if not hmac.compare_digest(authorization, 'Bearer ' + ADMIN):
        limit(request, 'admin')
        raise HTTPException(401, 'Administrator authorization required.')

def verifier(password: str, salt: str):
    return hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt), n=2**14, r=8, p=1, dklen=32).hex()

class Credentials(BaseModel):
    email: str = Field(min_length=3,max_length=254)
    password: str = Field(min_length=10,max_length=256)

class Backup(Credentials):
    salt: str = Field(min_length=16,max_length=100)
    vault: dict[str,str]

@app.get('/api/status')
def status():
    if not DATABASE:
        return {'cloud':False,'mode':'local','admin':False}
    try:
        with db() as c:
            c.execute('SELECT 1')
        return {'cloud':True,'mode':'local-with-optional-backup','admin':len(ADMIN) >= 32}
    except Exception:
        return {'cloud':False,'mode':'local','admin':False}

@app.post('/api/backup')
def backup(data: Backup, request: Request):
    limit(request,'backup',20)
    if set(data.vault) != {'iv','data'} or len(data.vault['data']) > 2000000 or len(data.vault['iv']) > 64:
        raise HTTPException(422,'Invalid encrypted vault.')
    email = data.email.strip().lower()
    if '@' not in email:
        raise HTTPException(422,'Invalid email.')
    with db() as c:
        old = c.execute('SELECT auth_salt,verifier FROM ritu_backups WHERE email=%s FOR UPDATE',(email,)).fetchone()
        salt = old[0] if old else secrets.token_hex(16)
        auth = verifier(data.password,salt)
        if old and not hmac.compare_digest(old[1],auth):
            raise HTTPException(401,'Invalid credentials.')
        if old:
            c.execute('UPDATE ritu_backups SET kdf_salt=%s,vault=%s::jsonb,updated_at=now() WHERE email=%s',(data.salt,json.dumps(data.vault),email))
        else:
            c.execute('INSERT INTO ritu_backups(email,auth_salt,verifier,kdf_salt,vault) VALUES(%s,%s,%s,%s,%s::jsonb)',(email,salt,auth,data.salt,json.dumps(data.vault)))
    return {'saved':True}

def authenticated(data: Credentials, con):
    row = con.execute('SELECT auth_salt,verifier,kdf_salt,vault FROM ritu_backups WHERE email=%s',(data.email.strip().lower(),)).fetchone()
    candidate = verifier(data.password,row[0] if row else '00000000000000000000000000000000')
    if not row or not hmac.compare_digest(row[1],candidate):
        raise HTTPException(401,'Invalid credentials.')
    return row

@app.post('/api/backup/restore')
def restore(data: Credentials, request: Request):
    limit(request,'auth')
    with db() as c:
        row = authenticated(data,c)
    return {'salt':row[2],'vault':row[3]}

@app.post('/api/backup/delete')
def delete_backup(data: Credentials, request: Request):
    limit(request,'auth')
    with db() as c:
        authenticated(data,c)
        c.execute('DELETE FROM ritu_backups WHERE email=%s',(data.email.strip().lower(),))
    return {'deleted':True}

class Feedback(BaseModel):
    id: str = Field(max_length=80)
    name: str = Field(min_length=1,max_length=80)
    email: str = Field(min_length=3,max_length=254)
    topic: str = Field(max_length=100)
    message: str = Field(min_length=1,max_length=3000)
    date: str = Field(max_length=10)

@app.post('/api/feedback')
def feedback(data: Feedback, request: Request):
    limit(request,'feedback',6)
    with db() as c:
        c.execute('INSERT INTO ritu_feedback(id,content) VALUES(%s,%s::jsonb)',(data.id,data.model_dump_json()))
    return {'received':True}

@app.get('/api/articles')
def library():
    if not DATABASE:
        return {'articles':[]}
    with db() as c:
        return {'articles':[r[0] for r in c.execute('SELECT content FROM ritu_articles').fetchall()]}

@app.get('/api/admin/overview')
def overview(request: Request, authorization: str = Header(default='')):
    admin(request,authorization)
    with db() as c:
        counts=c.execute('SELECT (SELECT count(*) FROM ritu_backups),(SELECT count(*) FROM ritu_feedback),(SELECT count(*) FROM ritu_articles)').fetchone()
        guides=[r[0] for r in c.execute('SELECT content FROM ritu_articles').fetchall()]
        notes=[{**r[0],'reviewed':r[1]} for r in c.execute('SELECT content,reviewed FROM ritu_feedback ORDER BY created_at DESC LIMIT 300').fetchall()]
    return {'stats':dict(zip(['accounts','feedback','articles'],counts)),'articles':guides,'feedback':notes}

@app.post('/api/admin/articles')
def publish(article: dict[str,Any], request: Request, authorization: str=Header(default='')):
    admin(request,authorization)
    keys=['id','title','titleKn','category','categoryKn','intro','introKn','source','sourceName']
    if not all(isinstance(article.get(k),str) and 0<len(article[k])<=900 for k in keys):
        raise HTTPException(422,'Both languages and source metadata are required.')
    if not article['source'].startswith('https://') or not article['id'].replace('-','').isalnum():
        raise HTTPException(422,'Invalid source or identifier.')
    sections=article.get('sections')
    if not isinstance(sections,list) or not 1<=len(sections)<=20 or not all(isinstance(s,list) and len(s)==4 and all(isinstance(v,str) and 0<len(v)<12000 for v in s) for s in sections):
        raise HTTPException(422,'Invalid bilingual sections.')
    article['art']=article.get('art',2) if article.get('art') in [0,1,2,3] else 2
    with db() as c:
        c.execute('INSERT INTO ritu_articles VALUES(%s,%s::jsonb) ON CONFLICT(id) DO UPDATE SET content=EXCLUDED.content',(article['id'],json.dumps(article)))
    return {'published':True}

@app.delete('/api/admin/articles/{article_id}')
def remove_article(article_id:str, request:Request, authorization:str=Header(default='')):
    admin(request,authorization)
    with db() as c:
        c.execute('DELETE FROM ritu_articles WHERE id=%s',(article_id,))
    return {'removed':True}

@app.post('/api/admin/feedback/{feedback_id}')
def review(feedback_id:str, request:Request, authorization:str=Header(default='')):
    admin(request,authorization)
    with db() as c:
        c.execute('UPDATE ritu_feedback SET reviewed=TRUE WHERE id=%s',(feedback_id,))
    return {'reviewed':True}

@app.get('/api/admin/report')
def aggregate_report(request:Request, authorization:str=Header(default='')):
    admin(request,authorization)
    from reportlab.pdfgen import canvas
    with db() as c:
        counts=c.execute('SELECT (SELECT count(*) FROM ritu_backups),(SELECT count(*) FROM ritu_feedback),(SELECT count(*) FROM ritu_articles)').fetchone()
    output=io.BytesIO()
    pdf=canvas.Canvas(output)
    pdf.setTitle('RituSense - Aggregate activity')
    pdf.setFillColorRGB(.40,.27,.44)
    pdf.setFont('Helvetica',24)
    pdf.drawString(55,780,'RituSense | Administration')
    pdf.setFont('Helvetica',12)
    for i,(label,n) in enumerate(zip(['Encrypted backup accounts','Submitted feedback','Published content customizations'],counts)):
        pdf.drawString(55,725-i*30,f'{label}: {n}')
    pdf.setFont('Helvetica',10)
    pdf.drawString(55,570,'Actual database counts. No individual health records or identifiers are included.')
    pdf.save()
    return Response(output.getvalue(),media_type='application/pdf',headers={'Content-Disposition':'attachment; filename="RituSense-administration.pdf"'})
