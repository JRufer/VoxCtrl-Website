/* VoxCtrl Keys demo (#keys): renders the phone from the audio clock so play, pause,
   seeking and the chapter buttons all stay in sync. Timings are in seconds. */
(function(){
if(!document.getElementById('vkAudio'))return;

const ENV=[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.02,0.34,0.81,0.88,0.43,0.31,0.44,0.73,0.67,0.68,0.62,0.64,0.49,0.67,0.32,0.3,0.62,0.99,0.84,0.31,0.74,0.85,0.8,0.46,0.26,0.57,0.61,0.27,0.19,0.57,0.44,0.36,0.44,0.48,0.43,0.33,0.26,0.21,0.17,0.12,0.07,0.27,0.57,0.38,0.43,0.69,0.76,0.49,0.22,0.03,0.06,0.47,0.1,0.25,0.16,0.04,0.51,0.46,0.06,0.18,0.17,0.24,0.46,0.51,0.33,0.28,0.44,0.36,0.19,0.29,0.18,0.11,0.22,0.19,0.04,0.13,0.38,0.44,0.26,0.16,0.02,0.12,0.13,0.03,0.02,0.18,0.34,0.14,0.34,0.5,0.52,0.4,0.33,0.21,0.16,0.1,0.09,0.12,0.05,0.02,0.02,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.01,0.52,0.77,0.73,0.91,0.81,0.75,0.65,0.31,0.23,0.08,0.72,0.15,0.31,0.26,0.03,0.77,0.44,0.24,0.73,0.67,0.63,0.37,0.31,0.53,0.39,0.36,0.28,0.2,0.05,0.33,0.58,0.41,0.14,0.58,0.91,1,0.47,0.03,0.21,0.12,0.07,0.46,0.2,0.12,0.34,0.54,0.54,0.47,0.23,0.34,0.45,0.39,0.21,0.14,0.11,0.04,0.01,0.01,0.01,0.01,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.03,0.33,1,1,0.65,0.07,0.19,0.2,0.16,0.47,0.44,0.22,0.4,0.91,0.74,0.56,0.36,0.41,0.85,0.46,0.4,0.32,0.14,0.08,0.42,0.44,0.23,0.2,0.33,0.33,0.12,0.44,0.47,0.39,0.34,0.23,0.38,0.26,0.23,0.19,0.16,0.2,0.04,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.54,0.63,0.38,0.03,0.49,0.66,0.17,0.76,0.91,0.71,0.4,0.07,0.3,0.29,0.45,0.25,0.05,0.21,0.45,0.37,0.08,0.05,0.22,0.58,0.47,0.35,0.25,0.26,0.44,0.5,0.51,0.33,0.45,0.25,0.42,0.41,0.32,0.27,0.2,0.35,0.27,0.07,0.25,0.66,0.76,0.47,0.09,0.1,0.33,0.06,0.12,0.15,0.35,0.25,0.1,0.34,0.21,0.09,0.2,0.36,0.42,0.25,0.12,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.11,0.74,0.96,0.57,0.48,1,0.77,0.86,0.46,0.51,0.74,0.8,0.68,0.67,0.64,0.62,0.4,0.35,0.28,0.34,0.16,0.05,0.1,0.08,0.02,0.01,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.36,0.22,0.14,0.09,0.05,0.03,0.02,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.16,0.76,0.44,0.91,1,0.91,1,1,1,0.78,0.67,0.32,0.22,0.67,0.62,0.56,0.39,0.43,0.66,0.69,0.44,0.16,0.06,0.25,0.1,0.02,0.02,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.12,0.71,0.32,0.04,0.96,0.95,0.85,0.57,1,1,0.8,0.89,0.74,0.42,0.42,0.52,0.23,0.2,0.15,0.54,0.55,0.4,0.08,0.07,0.33,0.57,0.45,0.36,0.27,0.22,0.19,0.09,0.01,0.01,0.01,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.03,0.46,0.8,0.97,0.94,0.73,0.31,0.35,0.34,0.69,0.64,0.55,0.41,0.35,0.25,0.25,0.35,0.28,0.74,0.83,0.64,0.1,0.49,0.68,0.43,0.29,0.75,0.26,0.01,0.06,0.32,0.33,0.28,0.65,0.44,0.33,0.24,0.2,0.14,0.02,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.12,0.5,0.66,0.85,0.75,0.28,0.25,0.1,0.1,0.38,0.16,0.4,0.31,0.02,0.41,0.3,0.05,0.39,0.1,0.52,0.56,0.59,0.38,0.3,0.35,0.32,0.23,0.43,0.12,0.24,0.23,0.18,0.04,0.18,0.46,0.51,0.27,0.03,0.05,0.19,0.18,0.03,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.54,0.3,0.16,0.8,0.75,0.59,0.51,0.22,0.26,0.7,0.26,0.19,0.03,0.54,0.28,0.16,0.72,0.64,0.54,0.27,0.05,0.23,0.29,0.32,0.31,0.02,0.06,0.3,0.33,0.2,0.0,0.07,0.34,0.39,0.3,0.26,0.28,0.44,0.52,0.58,0.55,0.34,0.46,0.21,0.33,0.34,0.29,0.27,0.26,0.29,0.06,0.13,0.32,0.58,0.57,0.16,0.1,0.23,0.11,0.08,0.17,0.31,0.27,0.09,0.24,0.33,0.21,0.06,0.2,0.12,0.35,0.3,0.2,0.1,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.03,0.2,0.74,0.65,0.54,0.3,0.29,0.75,0.4,0.18,0.42,0.5,0.52,0.49,0.49,0.33,0.38,0.15,0.25,0.16,0.47,0.39,0.34,0.3,0.26,0.34,0.0,0.13,0.16,0.08,0.29,0.48,0.37,0.26,0.16,0.06,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.21,0.34,1,0.95,0.76,0.52,0.88,0.9,0.26,0.37,0.14,0.41,0.46,0.52,0.66,0.64,0.34,0.43,0.68,0.34,0.05,0.16,0.03,0.3,0.59,0.68,0.73,0.84,0.77,0.46,0.25,0.29,0.1,0.28,0.39,0.05,0.29,0.39,0.21,0.25,0.61,0.45,0.17,0.0,0.11,0.2,0.08,0.16,0.02,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.07,0.78,1,1,0.81,0.56,0.1,0.08,0.05,0.02,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.36,0.22,0.14,0.09,0.05,0.03,0.02,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.18,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.01,0.03,0.05,0.07,0.09,0.11,0.13,0.12,0.1,0.09,0.07,0.05,0.03,0.01,0.0,0.0,0.09,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.01,0.03,0.06,0.09,0.1,0.11,0.13,0.11,0.08,0.06,0.03,0.01,0.0,0.0,0.09,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.13,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
const $=id=>document.getElementById(id);
const A=$('vkAudio'), DUR=63.5, DTXT='1:03';
const N1=[[1.3,'Hi'],[1.48,'Sam,'],[1.98,'the'],[2.04,'server'],[2.28,'is'],[2.54,'up'],[2.7,'and'],[2.88,'running.'],[3.38,'You'],[3.46,'asked'],[3.74,'which'],[3.96,'speech'],[4.2,'engines'],[4.62,'it'],[4.86,'supports.'],[5.58,'It'],[5.66,'runs']];
const N4=[[30.9,'Let'],[31.04,'me'],[31.14,'know'],[31.3,'which'],[31.48,'one'],[31.62,'you'],[31.74,'want.']];
const T1=N1.map(w=>w[1]).join(' ');
const TYPED='whisper.cpp, Moonshine and Parakeet TDT.';
const T4=N4.map(w=>w[1]).join(' ');
const FORMAL='Hello Sam, the server is up and running. You asked which speech engines it supports: it runs whisper.cpp, Moonshine and Parakeet TDT. Please let me know which one you would prefer.';
const G1='VoxCtrl runs three speech engines: whisper.cpp, Moonshine and Parakeet TDT.';
const SWIPES=[{s:58.6,e:59.4,c:59.45,k:'thank',w:' Thank',sug:['thanks','Thank','thank']},{s:59.9,e:60.6,c:60.65,k:'you',w:' you',sug:['your','you','yo']}];
// [start, end, agent-styled]
const REC=[[1.0,7.2,0],[10.4,14.3,1],[23.2,25.4,1],[30.6,32.8,0],[36.0,38.6,1],[55.2,56.4,1]];
const AGENT=[[9.0,27.6],[34.6,56.4]];
const SAY=[[10.7,14.0,'You → Hermes','Hermes, which speech engines can VoxCtrl run?'],[23.5,25.1,'You → Hermes','Write that into my message.'],
  [36.3,38.3,'You → Hermes','Make my whole message more formal.'],[55.5,56.2,'You → Hermes','Yes.']];
const TAPS=[[1.0,'p'],[7.2,'p'],[9.0,'p'],[9.16,'p2'],[10.4,'p'],[14.3,'p'],[23.2,'p'],[25.4,'p'],[30.6,'p'],[32.8,'p'],[34.6,'p'],[34.76,'p2'],[36.0,'p'],[38.6,'p'],[55.2,'p'],[56.4,'p'],[57.8,'kb'],[61.1,'dot']];
const CALL=[[7.6,10.4,'Double-tap the mic → agent chat'],[27.8,30.4,'Typed for you. Keep talking'],[33.2,36.0,'Double-tap again to ask for a change'],[51.8,55.0,'Say yes to put it in your text'],[57.0,58.5,'Or open the keyboard and swipe']];
const TOOL='terminal: grep -ri "engine" voxctrl/README.md';
const ICON='<img src="assets/app_icon-96.webp" alt="">';
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="#0b1a10" stroke-width="2.2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const BUB='<svg viewBox="0 0 24 24" fill="none" stroke="#0b1a10" stroke-width="2.2"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>';
const STOPI='<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2" fill="#0b1015"/></svg>';
const BACK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 6h11v12H9l-6-6z"/><path d="m12 10 4 4m0-4-4 4"/></svg>';
const XI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 6 12 12M18 6 6 18"/></svg>';
const wave=$('vkWave'); wave.innerHTML='<i></i>'.repeat(22);
const bars=[...wave.children];
const env=t=>ENV[Math.max(0,Math.min(ENV.length-1,Math.floor(t*20)))]||0;
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const esc=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const stream=(txt,t,a,b)=>txt.slice(0,Math.ceil(txt.length*Math.max(0,Math.min(1,(t-a)/(b-a)))));
const fired=new Set(); let lastT=0;

function keyPt(k){const kb=$('vkKb').getBoundingClientRect(),r=document.querySelector('#vkKb [data-k="'+k+'"]').getBoundingClientRect();return [r.left-kb.left+r.width/2,r.top-kb.top+r.height/2]}
function ripple(id){const el=$(id==='p2'?'vkTap2':(id==='p'?'vkTap':'vkTap3'));
  const ref=id==='kb'?$('vkKbBtn'):id==='dot'?document.querySelector('#vkKb [data-k="."]'):$('vkIc');
  const box=$('vkScreen').getBoundingClientRect(),r=ref.getBoundingClientRect();
  el.style.left=(r.left-box.left+r.width/2)+'px';el.style.top=(r.top-box.top+r.height/2)+'px';
  el.classList.remove('go');void el.offsetWidth;el.classList.add('go')}

/** The panel: [label, button, body, tool, hint, footer, style, drainStart] or null. */
function panelAt(t){
  if(t<14.3||t>=57.8) return null;
  if(t<14.8) return ['SENT TO HERMES','Stop','','','','','',0];
  if(t<16.4) return ['HERMES IS WORKING','Stop','',t>=15.0?TOOL:'','','','',0];
  if(t<22.3) return ['HERMES','Stop',stream(G1,t,16.4,21.6),'','','','',0];
  if(t<25.4) return ['HERMES','Close',G1,'','','Your reply goes to Hermes','green drain',22.3];
  if(t<25.9) return ['SENT TO HERMES','Stop','','','','','',0];
  if(t<27.6) return ['HERMES IS WRITING','Stop',stream(TYPED,t,25.9,27.3),'','','','',0];
  if(t<38.6) return ['TYPED FROM HERMES','Close',TYPED,'','Double-tap the mic to ask Hermes to change it','','green drain',27.6];
  if(t<39.1) return ['SENT TO HERMES','Stop','','','','','',0];
  if(t<40.4) return ['HERMES IS WORKING','Stop','','','','','',0];
  if(t<51.6) return ['HERMES','Stop',stream(FORMAL,t,40.4,50.9),'','','','',0];
  if(t<56.4) return ['REWRITE FROM HERMES','Close',FORMAL,'','Say yes to put it in your text, or no to keep yours.','','warn',0];
  return ['TYPED FROM HERMES','Close',FORMAL,'','Double-tap the mic to ask Hermes to change it','','green drain',56.4];
}

function render(t){
  const agent=AGENT.some(a=>t>=a[0]&&t<a[1]);
  const rec=REC.find(r=>t>=r[0]&&t<r[1]);
  // text field
  let html='';
  if(t<56.4){
    if(t<7.2){const w=N1.filter(x=>t>=x[0]).map(x=>x[1]).join(' ');html=w?'<span class="live">'+esc(w)+'</span>':''}
    else{
      html=esc(T1);
      if(t>=27.6) html+=' <span class="'+(t<29.4?'ins':'')+'">'+esc(TYPED)+'</span>';
      if(t>=30.9&&t<32.8){const w=N4.filter(x=>t>=x[0]).map(x=>x[1]).join(' ');if(w)html+=' <span class="live">'+esc(w)+'</span>'}
      else if(t>=32.8) html+=' '+esc(T4);
    }
  } else {
    html='<span class="'+(t<58.2?'ins':'')+'">'+esc(FORMAL)+'</span>';
    SWIPES.forEach(sw=>{if(t>=sw.c)html+=esc(sw.w)}); if(t>=61.1)html+='.';
  }
  $('vkText').innerHTML=html;
  $('vkCaret').style.display=agent?'none':'';
  // pill
  const P=$('vkPill'),ic=$('vkIc'),lbl=$('vkLbl');
  const busy=(t>=14.3&&t<22.3)||(t>=25.4&&t<27.6)||(t>=38.6&&t<51.6);
  const confirm=t>=51.6&&t<56.4&&!rec, rwin=t>=22.3&&t<23.2;
  P.className='vk-pill'+(agent?' g':'')+((rec||busy)?' busy':'');
  let label,icon,fill=false,showStop=false,dot=true;
  if(rec){icon=STOPI;fill=true;dot=false}
  else if(busy){label=(t>=25.4&&t<27.6)?'Hermes is writing':'Hermes is replying';icon=STOPI;fill=true;showStop=true;dot=false}
  else if(confirm){label='Say yes or no';icon=MIC;fill=true}
  else if(rwin){label='Reply to Hermes';icon=MIC;fill=true}
  else if(agent){label='Talk to Hermes';icon=BUB;fill=true}
  else {label='Tap to speak';icon=ICON}
  if(ic.dataset.k!==icon){ic.innerHTML=icon;ic.dataset.k=icon}
  ic.className='vk-ic'+(fill?' fill':'');
  ic.style.background=fill?(agent?'var(--green)':'var(--cyan)'):'';
  lbl.hidden=!!rec; if(!rec) lbl.textContent=label;
  wave.hidden=!rec; $('vkTime').hidden=!rec; $('vkStopTxt').hidden=!showStop; $('vkDot').hidden=!dot;
  if(rec){$('vkTime').textContent='0:'+String(Math.floor(t-rec[0])).padStart(2,'0');
    bars.forEach((b,i)=>{const v=env(t-(21-i)*0.05);b.style.height=(3+v*19)+'px';b.style.opacity=i>17?.35:1})}
  $('vkEnter').classList.toggle('dim',!!rec);
  const bk=rec?XI:BACK; if($('vkBack').dataset.k!==bk){$('vkBack').innerHTML=bk;$('vkBack').dataset.k=bk}
  // panel
  const pn=$('vkPanel'), st=panelAt(t);
  if(st){
    const [lab,btn,body,tool,hint,foot,style,drain]=st;
    pn.className='vk-panel on '+style;
    $('vkPLabel').textContent=lab;$('vkPBtn').textContent=btn;$('vkPText').textContent=body;$('vkTool').textContent=tool;
    $('vkHint').textContent=hint;$('vkPfText').textContent=foot;
    $('vkDrain').style.transform='scaleX('+Math.max(0,1-(t-drain)/15)+')';
  } else pn.className='vk-panel';
  // keyboard + swipes
  const kbOn=t>=57.8; $('vkKb').classList.toggle('on',kbOn);
  const sug=$('vkSug').children; let sw=null;
  for(const x of SWIPES) if(t>=x.s) sw=x;
  [0,1,2].forEach(i=>{sug[i].innerHTML=sw&&t>=sw.c?(i===1?'<b>'+sw.sug[i]+'</b>':sw.sug[i]):''});
  const path=$('vkPath');
  document.querySelectorAll('#vkKb .hit').forEach(k=>k.classList.remove('hit'));
  if(kbOn&&sw&&t<sw.c+.35){
    const pts=[...sw.k].map(keyPt), segs=pts.length-1, f=Math.min(1,(t-sw.s)/(sw.e-sw.s)), upto=f*segs;
    let d='M'+pts[0].join(' ');
    for(let i=1;i<=segs;i++){if(upto>=i)d+=' L'+pts[i].join(' ');else{const a=pts[i-1],b=pts[i],u=upto-(i-1);if(u>0)d+=' L'+(a[0]+(b[0]-a[0])*u)+' '+(a[1]+(b[1]-a[1])*u);break}}
    path.setAttribute('d',d); path.style.opacity=t<sw.e?1:Math.max(0,1-(t-sw.e)/.4);
    if(t<sw.e){const cur=sw.k[Math.min(segs,Math.round(upto))];document.querySelector('#vkKb [data-k="'+cur+'"]').classList.add('hit')}
  } else path.setAttribute('d','');
  // taps
  if(t<lastT-.05)fired.clear(); lastT=t;
  TAPS.forEach(([x,id],i)=>{if(t>=x&&t<x+.15&&!fired.has(i)){fired.add(i);ripple(id)}});
  // callouts + subtitles
  const c=CALL.find(x=>t>=x[0]&&t<x[1]),co=$('vkCall');
  if(c){co.textContent=c[2];co.classList.add('on');co.style.left=c[2].startsWith('Or')?'28%':'50%'}else co.classList.remove('on');
  const s=SAY.find(x=>t>=x[0]&&t<x[1]+.6);
  $('vkSub').innerHTML=s?'<span><em>'+s[2]+'</em>'+esc(s[3])+'</span>':'';
  $('vkClock').textContent=t<40?'8:05':'8:06';
  const ch=t<7.6?0:t<22.8?1:t<33.2?2:t<57.0?3:4;
  document.querySelectorAll('#vkCh button').forEach((b,i)=>{b.classList.toggle('act',i===ch);b.classList.toggle('g',i===ch&&b.hasAttribute('data-g'))});
  $('vkBarFill').style.width=(t/DUR*100)+'%';
  $('vkClockTxt').textContent=fmt(t)+' / '+DTXT;
  const sec=Math.round(t),pr=$('vkProg');
  if(pr.getAttribute('aria-valuenow')!=sec){pr.setAttribute('aria-valuenow',sec);pr.setAttribute('aria-valuetext',fmt(t)+' of '+DTXT)}
}
function loop(){render(A.currentTime);if(!A.paused)requestAnimationFrame(loop)}
function play(){A.play().then(()=>{$('vkPlay').hidden=true;loop()}).catch(()=>{})}
$('vkPlay').addEventListener('click',play);
$('vkPP').addEventListener('click',()=>A.paused?play():A.pause());
A.addEventListener('play',()=>{$('vkPPi').innerHTML='<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>'});
A.addEventListener('pause',()=>{$('vkPPi').innerHTML='<path d="M8 5v14l11-7z"/>';render(A.currentTime)});
A.addEventListener('ended',()=>{$('vkPlay').hidden=false});
A.addEventListener('seeked',()=>render(A.currentTime));
const seek=t=>{A.currentTime=Math.max(0,Math.min(DUR-.1,t));render(A.currentTime)};
$('vkProg').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();seek((e.clientX-r.left)/r.width*DUR)});
$('vkProg').addEventListener('keydown',e=>{if(e.key==='ArrowRight')seek(A.currentTime+5);if(e.key==='ArrowLeft')seek(A.currentTime-5)});
document.querySelectorAll('#vkCh button').forEach(b=>b.addEventListener('click',()=>{seek(+b.dataset.t);if(A.paused)play()}));
render(4.6);

})();
