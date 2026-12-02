import { jsPDF } from 'jspdf';
import { dayKey, daysBetween, fmt, mean, moodNames, symptomNames } from './model';
import type { Entry, Period, cycleInfo, intervals } from './model';

type Report = {
  month: string; prevMonth: string; periods: Period[]; calendarPeriods: Period[];
  entries: Entry[]; cycles: ReturnType<typeof intervals>; prevCycles: ReturnType<typeof intervals>;
  info: ReturnType<typeof cycleInfo>; dur: number[]; comparison: number | null;
};

/** A private, print-ready A4 report. All artwork and text are generated locally. */
export function createMonthlyReport({month, prevMonth, periods, calendarPeriods, entries, cycles, prevCycles, info, dur, comparison}: Report) {
  const doc = new jsPDF({format:'a4',unit:'mm',compress:true,putOnlyUsedFonts:true});
  const plum='#67446F', ink='#302832', muted='#706773', line='#E4DDE4';
  const lavender='#F2EDF5', rose='#F2DDE4', sage='#EAF0E9', white='#FFFFFF';
  const monthName=fmt(month+'-01','en',{month:'long',year:'numeric'});
  const date=(s:string)=>fmt(s,'en',{day:'numeric',month:'short',year:'numeric'});
  const rounded=(n:number)=>Math.round(n*10)/10;
  const count=(n:number,word:string)=>`${n} ${word}${n===1?'':'s'}`;
  const average=(c:typeof cycles)=>c.length?mean(c.map(v=>v.length)):null;
  const currentMean=average(cycles),previousMean=average(prevCycles);
  doc.setProperties({title:`RituSense | ${monthName} wellness report`,author:'RituSense',subject:'Private monthly cycle and wellness record'});
  doc.setLanguage('en-GB');
  function text(s:string,x:number,y:number,size=9,color=ink,style:'body'|'bold'|'serif'='body',align:'left'|'center'|'right'='left') {
    doc.setFont(style==='serif'?'times':'helvetica',style==='bold'?'bold':'normal');
    doc.setFontSize(size).setTextColor(color).text(s,x,y,{align});
  }
  function paragraph(s:string,x:number,y:number,w:number,size=8.5) {
    doc.setFont('helvetica','normal').setFontSize(size).setTextColor(muted);
    doc.text(doc.splitTextToSize(s,w),x,y,{lineHeightFactor:1.45});
  }
  function card(x:number,y:number,w:number,h:number,fill=white,border=line) {
    doc.setFillColor(fill).setDrawColor(border).setLineWidth(0.23).roundedRect(x,y,w,h,2.4,2.4,'FD');
  }
  const rule=(x:number,y:number,w:number)=>doc.setDrawColor(line).setLineWidth(.24).line(x,y,x+w,y);
  // A six-petal brand motif, not a medical or data illustration.
  function flower(x:number,y:number,r:number,outline=false) {
    for(let i=0;i<6;i++) {
      const a=i*Math.PI/3;
      const turn=(u:number,v:number)=>[r*(u*Math.cos(a)-v*Math.sin(a)),r*(u*Math.sin(a)+v*Math.cos(a))];
      doc.setFillColor([plum,'#94709A','#B18CA9','#AA829E','#8F6D90','#76557F'][i]);
      doc.setDrawColor('#AD8FB1').setLineWidth(.35);
      doc.lines([[...turn(-.55,-.25),...turn(-.42,-.8),...turn(0,-1)],[...turn(.5,.25),...turn(.49,.73),...turn(0,1)]],x,y,[1,1],outline?'S':'F',true);
    }
    doc.setFillColor(outline?'#BFA5C2':white).circle(x,y,r*.09,'F');
  }
  function masthead() {
    flower(19.1,16.2,4.3);
    text('RituSense',26,18.4,19,plum,'serif');
    card(159,11.8,36,8.2,lavender,lavender);
    text('PRIVATE RECORD',177,17.1,7.4,plum,'bold','center');
    rule(15,25,180);
  }
  function heading(n:string,title:string,y:number) {
    card(15,y-4.7,8,6.3,lavender,lavender);
    text(n,19,y-.45,7.4,plum,'bold','center');
    text(title,26,y,16.5,ink,'serif');
  }
  masthead();
  card(15,30,180,43,'#5D3F64','#5D3F64');
  flower(169,51.5,17,true);flower(169,51.5,11.8,true);
  text('MONTHLY WELLNESS REPORT',23,41,8,'#E9D9EB','bold');
  text(monthName,22.2,56.3,33,white,'serif');
  text('Your cycle, check-ins, and daily wellbeing in one place.',23,66,9.5,'#F1EAF2');

  heading('01','Your month at a glance',85.5);
  text('USER-RECORDED',195,85,7.1,'#617761','bold','right');
  const metrics=[
    ['Average cycle',currentMean===null?'—':count(rounded(currentMean),'day'),count(cycles.length,'completed interval'),lavender],
    ['Period duration',dur.length?count(rounded(mean(dur)),'day'):'—',count(dur.length,'completed period'),'#FBF0EC'],
    ['Period starts',String(periods.length),'Recorded this month','#F7F0F3'],
    ['Daily check-ins',String(entries.length),'Saved diary entries',sage],
  ];
  metrics.forEach(([label,value,caption,fill],i)=>{
    const x=15+i*45.75;
    card(x,92,42.75,29,fill,fill);
    text(label,x+4,99.5,8.3,muted,'bold');
    text(value,x+4,110.5,value.length>9?17:21,ink,'serif');
    text(caption,x+4,117,7.25,muted);
  });

  heading('02','A closer look',133.5);
  card(15,140,83,67);
  text('Your recorded calendar',20,149.5,12.5,ink,'serif');
  const first=new Date(month+'-01T12:00:00');
  const days=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
  const offset=(first.getDay()+6)%7;
  const diaryDays=new Set(entries.map(e=>e.date));
  ['M','T','W','T','F','S','S'].forEach((s,i)=>text(s,24.5+i*10.7,157,7.4,muted,'bold','center'));
  for(let d=1;d<=days;d++) {
    const key=`${month}-${String(d).padStart(2,'0')}`;
    const slot=offset+d-1,x=24.5+(slot%7)*10.7,y=163.5+Math.floor(slot/7)*6.25;
    if(calendarPeriods.some(p=>p.start<=key && key<=(p.end||p.start)))doc.setFillColor(rose).roundedRect(x-3.8,y-3.9,7.6,5.6,1.3,1.3,'F');
    text(String(d),x,y,8,ink,'body','center');
    if(diaryDays.has(key))doc.setFillColor(plum).circle(x,y+1.35,.65,'F');
  }
  doc.setFillColor(rose).roundedRect(20,200,3.6,2.7,.6,.6,'F');
  text('Period record',25.5,202.4,7.5,muted);
  doc.setFillColor(plum).circle(52,201.5,.75,'F');
  text('Daily check-in',55,202.4,7.5,muted);

  card(102,140,93,67);
  text('Cycle length comparison',107,149.5,12.5,ink,'serif');
  text('Mean completed cycle length in each month',107,155.5,7.8,muted);
  const scale=Math.max(currentMean||0,previousMean||0,1);
  [previousMean,currentMean].forEach((value,i)=>{
    const y=166+i*15;
    text(fmt((i?month:prevMonth)+'-01','en',{month:'short',year:'numeric'}),107,y,8.4,ink,'bold');
    text(value===null?'Not enough data':count(rounded(value),'day'),190,y,8.4,value===null?muted:plum,'body','right');
    doc.setFillColor('#F1EDF1').roundedRect(107,y+3,83,2.9,1,1,'F');
    if(value!==null) {
      const w=value/scale*83;
      doc.setFillColor(i?plum:'#BCA5C6').roundedRect(107,y+3,w,2.9,Math.min(1,w/2),1,'F');
    }
  });
  rule(107,192.5,83);
  paragraph(comparison===null?'A comparison needs a completed cycle ending in each month.':comparison===0?'The recorded monthly averages are the same.':`The recorded average is ${count(rounded(Math.abs(comparison)),'day')} ${comparison>0?'longer':'shorter'} than the previous month.`,107,198.5,82,8);

  card(15,214,180,40,lavender,'#DED2E4');
  text('Calendar outlook',21,224,16,plum,'serif');
  text('ESTIMATES  /  NOT OBSERVED EVENTS',189,222.8,7.1,plum,'bold','right');
  if(info&&info.start.startsWith(month)) {
    text(`Based on a ${info.length}-day cycle starting ${date(info.start)} and a 14-day luteal assumption.`,21,230.5,8,muted);
    [['Estimated ovulation',date(info.ovulation)],['Estimated fertile window',`${fmt(info.fertileStart)} – ${fmt(info.fertileEnd)}`],['Next expected period',date(info.next)]].forEach(([label,value],i)=>{
      const x=21+57*i;
      text(label,x,240,7.8,muted);
      text(value,x,248,13,plum,'serif');
    });
  } else {
    paragraph('No current estimate is linked to a period starting in this report month. No dates have been assumed or added to your record.',21,235.5,166,9);
  }
  paragraph('Calendar estimates cannot confirm ovulation or identify guaranteed safe days. Cycle tracking is not contraception. This report is for awareness, not diagnosis or medical advice.',16,262.5,178,8.6);
  text('Personal notes and account details are excluded for privacy.',16,275,7.8,muted);

  // Keep each observation together, and repeat table headers on every continuation page.
  if(periods.length||entries.length) {
    function recordPage(continued:boolean) {
      doc.addPage();masthead();
      text('THE RECORD BOOK   /   '+monthName.toUpperCase(),15,35.5,7.8,plum,'bold');
      text(continued?'Recorded details, continued':'Your recorded details',15,48,25,ink,'serif');
      text('Only saved observations are shown. A dash means the detail was not recorded.',15,55.5,8.8,muted);
      return 64;
    }
    let y=recordPage(false);
    if(entries.length) {
      const frequencies=(names:string[][],matches:(e:Entry,name:string)=>boolean)=>names.map(([name])=>({name,n:entries.filter(e=>matches(e,name)).length})).filter(v=>v.n>0).sort((a,b)=>b.n-a.n);
      const moods=frequencies(moodNames,(e,name)=>e.mood===name);
      const symptoms=frequencies(symptomNames,(e,name)=>e.symptoms.includes(name));
      const h=23+Math.max(1,moods.length,symptoms.length)*7;
      [moods,symptoms].forEach((series,i)=>{
        const x=15+i*92;
        card(x,y,88,h,i?'#FAF5F3':'#F4F1F7',i?'#E9DFDB':'#E3DCE8');
        text(i?'Symptom frequency':'Mood patterns',x+5,y+9,14,ink,'serif');
        text('Number of check-in days',x+5,y+15,7.7,muted);
        if(!series.length)text('No selections recorded.',x+5,y+24,8.3,muted);
        series.forEach(({name,n},j)=>{
          const yy=y+23+j*7;
          text(name,x+5,yy,8.1,ink);
          doc.setFillColor('#E8E1E8').roundedRect(x+38,yy-2.2,35,2.4,.9,.9,'F');
          const w=35*n/entries.length;
          doc.setFillColor(i?'#C591A6':'#967AA2').roundedRect(x+38,yy-2.2,w,2.4,Math.min(.9,w/2),.9,'F');
          text(String(n),x+82,yy,8.3,ink,'bold','right');
        });
      });
      y+=h+12;
    }
    function table(title:string,cols:[string,number][],rows:string[][],empty:string) {
      function header(continued=false) {
        text(title+(continued?' (continued)':''),15,y,15.5,ink,'serif');
        y+=4.2;
        doc.setFillColor(lavender).rect(15,y,180,8,'F');
        let x=15;
        cols.forEach(([label,width])=>{text(label,x+2.4,y+5.3,7.2,plum,'bold');x+=width;});
        y+=8;
      }
      if(y+30>275)y=recordPage(true);
      header();
      if(!rows.length){text(empty,17.4,y+6,8.5,muted);y+=10;}
      rows.forEach((row,index)=>{
        doc.setFont('helvetica','normal').setFontSize(8.2);
        const cells=row.map((s,i)=>doc.splitTextToSize(s,cols[i][1]-4.8) as string[]);
        const height=Math.max(...cells.map(v=>v.length))*3.6+4.5;
        if(y+height>275){y=recordPage(true);header(true);}
        if(index%2)doc.setFillColor('#FAF8FA').rect(15,y,180,height,'F');
        let x=15;
        cells.forEach((lines,i)=>{lines.forEach((s,j)=>text(s,x+2.4,y+5+j*3.6,8.2));x+=cols[i][1];});
        y+=height;rule(15,y,180);
      });
      y+=12;
    }
    table('Period history',[['START DATE',43],['END DATE',43],['DURATION',37],['RECORD STATUS',57]],periods.map(p=>[date(p.start),p.end?date(p.end):'—',p.end?count(daysBetween(p.start,p.end)+1,'day'):'—',p.end?'Start and end recorded':'End not recorded']),'No period starts were recorded in this month.');
    table('Daily check-in journal',[['DATE',18],['MOOD',20],['SYMPTOMS',56],['SLEEP',18],['ENERGY',18],['WATER',26],['EXERCISE',24]],entries.map(e=>[fmt(e.date),e.mood||'—',e.symptoms.join(', ')||'None selected',e.sleep===''?'—':e.sleep+' h',e.energy===''?'—':e.energy+' / 5',e.water===''?'—':count(Number(e.water),'glass').replace('glasss','glasses'),e.exercise===''?'—':e.exercise+' min']),'No daily check-ins were recorded in this month.');
  }
  const pages=doc.getNumberOfPages();
  for(let page=1;page<=pages;page++) {
    doc.setPage(page);rule(15,281.5,180);
    text('RituSense',15,288,10.2,plum,'serif');
    text('PRIVATE  /  '+monthName.toUpperCase(),34.5,287.7,6.9,muted,'bold');
    text('Prepared '+date(dayKey()),163,287.7,7.4,muted,'body','right');
    text(`${String(page).padStart(2,'0')}  /  ${String(pages).padStart(2,'0')}`,195,287.7,8.2,plum,'bold','right');
  }
  return doc;
}
