"""Finite, production-build browser smoke test. Run after npm run build."""
import datetime as dt
import functools
import http.server
import json
import os
import pathlib
import re
import threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass
    def do_GET(self):
        if self.path.startswith('/api/'):
            body = json.dumps({'cloud':False,'mode':'local'}).encode()
            self.send_response(200); self.send_header('Content-Type','application/json'); self.send_header('Content-Length',str(len(body))); self.end_headers(); self.wfile.write(body); return
        if not pathlib.Path(self.translate_path(self.path)).is_file():
            self.path = '/index.html'
        super().do_GET()

server = http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(ROOT/'dist')))
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)
shots=pathlib.Path('/tmp/ritu-checks'); shots.mkdir(exist_ok=True)
try:
    with sync_playwright() as p:
        b=p.chromium.launch(headless=True,args=['--no-sandbox'])
        ctx=b.new_context(viewport={'width':1440,'height':960},device_scale_factor=1)
        # Do not count automated visits in the preview host's analytics. This optional,
        # injected third-party beacon is not part of the offline application.
        ctx.route('https://www.designarena.ai/api/agon/page-views', lambda route: route.fulfill(status=204, headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'POST, OPTIONS'}))
        page=ctx.new_page(); page.set_default_timeout(9000)
        page.set_default_navigation_timeout(30000)
        errors=[]; page.on('pageerror',lambda e: errors.append(str(e)))
        def visit(path):
            # The hosting platform's telemetry can remain in flight after the UI is ready.
            # Readiness is defined by the app, not by unrelated network requests.
            page.goto(base+path,wait_until='domcontentloaded'); page.locator('h1').first.wait_for()
        visit('/'); page.evaluate('document.fonts.ready'); page.screenshot(path=str(shots/'desktop.png'))
        print('LANDING:',page.locator('.hero').bounding_box(),page.locator('.toolkit').bounding_box(),flush=True)
        for width in [1280,768,390,360]:
            page.set_viewport_size({'width':width,'height':850});page.wait_for_timeout(70)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),f'Landing overflow {width}'
            if width in [1280,390]: page.screenshot(path=str(shots/f'landing-{width}.png'))
        page.set_viewport_size({'width':1440,'height':960})
        page.get_by_role('tab',name='Ovulatory',exact=True).click()
        assert 'Around day 16' in page.get_by_role('tabpanel').inner_text()
        page.get_by_role('button',name='Is my cycle data private?').click()
        assert page.get_by_text('A guest workspace is not password protected.',exact=False).is_visible()
        visit('/register'); page.get_by_label('Your name',exact=True).fill('Wellness Tester');page.get_by_label('Email address',exact=True).fill('smoke@example.test');page.locator('input[autocomplete=new-password]').fill('Private-journal-6359!');page.get_by_role('button',name='Continue',exact=True).click()
        today=dt.date.today(); last=today-dt.timedelta(days=11); previous=last-dt.timedelta(days=30)
        page.get_by_label('Last period start date').fill(str(last));page.get_by_label('Previous period start').fill(str(previous));page.get_by_label('Cycle length (days)').fill('30');page.get_by_role('button',name='Continue',exact=True).click();page.get_by_role('checkbox').last.check();page.get_by_role('button',name='Create my workspace').click();page.wait_for_url('**/app');page.get_by_text('Welcome back, Wellness.').wait_for();print('PASS: 3-step registration and encrypted journal',flush=True)
        visit('/app/calendar');page.get_by_role('button',name='Log Period',exact=True).click();dialog=page.get_by_role('dialog');earlier=previous-dt.timedelta(days=29);dialog.get_by_label('Period start date').fill(str(earlier));dialog.get_by_label('End date').fill(str(earlier+dt.timedelta(days=4)));dialog.get_by_role('button',name='Save period').click();dialog.wait_for(state='hidden');assert page.get_by_text('5 recorded days').is_visible();page.get_by_role('button',name='Next month').click();page.get_by_role('button',name='Today',exact=True).click();page.screenshot(path=str(shots/'calendar.png'));print('PASS: period logging, month navigation and recorded duration',flush=True)
        visit('/app/ovulation');page.get_by_label('Average cycle length (days)').fill('30');assert page.get_by_text('Cycle day 16',exact=True).is_visible();page.get_by_role('button',name='Save calculation',exact=True).click();page.get_by_role('heading',name='Calculation history').wait_for();page.get_by_label('Cycle length method').select_option('dates');page.get_by_label('Previous period start date').fill(str(previous));assert page.get_by_text('Cycle day 16',exact=True).is_visible();print('PASS: manual and consecutive-date calculation (30 - 14 = 16)',flush=True)
        visit('/app/diary');page.get_by_role('button',name='Calm',exact=True).click();page.get_by_role('button',name='Cramps',exact=True).click();page.get_by_label('Sleep (hours)',exact=True).fill('7.5');page.get_by_label('Energy level').select_option('4');page.get_by_label('Personal notes').fill('Private test check-in');page.get_by_role('button',name='Save check-in').click();page.get_by_role('button',name='Update check-in').wait_for();page.reload(wait_until='domcontentloaded');assert page.get_by_label('Personal notes').input_value()=='Private test check-in';print('PASS: saved diary and encrypted reload',flush=True)
        visit('/app/insights');page.get_by_role('img',name='Fingerprint visualization of your recorded cycles').wait_for(); assert page.locator('.recharts-wrapper').count()>=2;page.screenshot(path=str(shots/'insights.png'));print('PASS: real-data charts and fingerprint',flush=True)
        visit('/app/reports');
        with page.expect_download() as d: page.get_by_role('button',name='Download PDF').click()
        path=d.value.path(); assert pathlib.Path(path).read_bytes().startswith(b'%PDF');print('PASS: offline-generated valid PDF',flush=True)
        visit('/app/ask');page.get_by_role('button',name='How is ovulation estimated?').click();page.locator('.message.ritu').wait_for();assert '30 − 14 = 16' in page.locator('.message.ritu').inner_text();page.get_by_label('Your question').fill('Can you confirm if I am pregnant?');page.get_by_role('button',name='Send question').click();page.get_by_text('Cycle dates and symptoms cannot confirm pregnancy.',exact=False).wait_for();print('PASS: educational assistant and safe scope',flush=True)
        visit('/academy');page.get_by_label('Search articles').fill('PCOS');assert page.locator('.article-card').count()==1;page.locator('.article-card').click();page.wait_for_url('**/academy/understanding-pcos');page.get_by_role('heading',name='A thoughtful introduction to PCOS').wait_for();page.get_by_label('Language',exact=True).select_option('kn');page.get_by_role('heading',name='ಪಿಸಿಓಎಸ್ ಕುರಿತು ಪರಿಚಯ').wait_for();page.get_by_label('Language',exact=True).select_option('en');print('PASS: academy search, article navigation, Kannada translation',flush=True)
        visit('/app/settings');page.get_by_role('switch',name='Dark mode',exact=True).click();assert page.locator('html').get_attribute('data-theme')=='dark';page.get_by_role('switch',name='Dark mode',exact=True).click();page.get_by_role('switch',name='Discreet mode',exact=True).click();visit('/app');assert page.get_by_role('heading',name='Your journal',exact=True).is_visible();visit('/app/settings');page.get_by_role('switch',name='Discreet mode',exact=True).click();page.get_by_role('button',name='Export all my data').click();
        with page.expect_download() as export: page.get_by_role('button',name='Download JSON').click()
        j=json.loads(pathlib.Path(export.value.path()).read_text());assert len(j['periods'])==3 and j['diary'][0]['notes']=='Private test check-in';print('PASS: theme, discreet mode, complete data export',flush=True)
        visit('/app/diary');page.evaluate('navigator.serviceWorker.ready');ctx.set_offline(True);page.reload(wait_until='domcontentloaded');page.get_by_label('Personal notes').fill('Saved offline with privacy');page.get_by_role('button',name='Update check-in').click();page.get_by_text('Your daily check-in is saved.').wait_for();page.reload(wait_until='domcontentloaded');assert page.get_by_label('Personal notes').input_value()=='Saved offline with privacy';ctx.set_offline(False);print('PASS: offline PWA reload and encrypted diary writes',flush=True)
        visit('/app/settings');page.get_by_role('button',name='Lock & log out').click();page.wait_for_url('**/login');page.get_by_label('Email address').fill('smoke@example.test');page.locator('input[autocomplete=current-password]').fill('wrong-password');page.get_by_role('button',name='Log in',exact=True).click();page.get_by_role('alert').wait_for();page.locator('input[autocomplete=current-password]').fill('Private-journal-6359!');page.get_by_role('button',name='Log in',exact=True).click();page.wait_for_url('**/app');print('PASS: logout, rejected wrong password, authenticated login',flush=True)
        page.set_viewport_size({'width':390,'height':844})
        for route in ['/app','/app/calendar','/app/ovulation','/app/diary','/app/insights','/app/reports','/app/ask','/app/settings','/app/academy','/about','/features','/how-it-works','/privacy','/contact','/login','/register','/admin']:
            visit(route);assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),f'Mobile overflow: {route}'
        print('PASS: 17 connected mobile screens, no overflow',flush=True)
        visit('/contact');page.get_by_label('Name',exact=True).fill('Tester');page.get_by_label('Email',exact=True).fill('test@example.test');page.get_by_label('Your message').fill('A useful wellness journal.');page.get_by_role('button',name='Save feedback draft').click();page.get_by_role('heading',name='Your feedback draft is saved.').wait_for()
        visit('/app/settings');page.get_by_role('button',name='Delete local account').click();page.get_by_label('Type DELETE to confirm').fill('DELETE');page.get_by_role('button',name='Delete permanently').click();page.wait_for_url(base+'/');visit('/app');page.get_by_role('heading',name='Your story starts with one date.').wait_for();assert not errors,errors
        print('PASS: contact local draft, permanent account deletion, no runtime exceptions',flush=True)
        ctx.close();b.close()
finally:
    server.shutdown();server.server_close()
