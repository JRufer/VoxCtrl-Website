/* VoxCtrl Keys demo (#keys): renders the phone from the audio clock so play, pause,
   seeking and the chapter buttons all stay in sync. Timings are in seconds. */
(function(){
if(!document.getElementById('vkAudio'))return;

const ENV=[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.19,0.0,0.0,0.0,0.0,0.0,0.02,0.51,1,1,0.57,0.06,0.39,0.19,0.15,0.84,0.56,0.23,0.18,0.8,1,1,1,0.72,0.5,0.45,0.58,0.64,0.16,0.61,0.98,1,0.89,0.46,0.31,0.45,0.59,0.55,0.12,0.03,0.07,0.47,0.47,0.33,0.55,0.59,0.5,0.46,0.33,0.04,0.22,0.19,0.23,0.45,0.22,0.13,0.36,0.54,0.56,0.62,0.35,0.4,0.32,0.02,0.36,0.51,0.29,0.13,0.15,0.22,0.54,0.19,0.12,0.25,0.19,0.42,0.42,0.38,0.27,0.21,0.37,0.27,0.23,0.18,0.4,0.43,0.42,0.31,0.2,0.37,0.47,0.46,0.41,0.19,0.3,0.59,0.52,0.38,0.13,0.2,0.27,0.27,0.19,0.16,0.09,0.01,0.02,0.01,0.02,0.23,0.47,0.51,0.39,0.24,0.31,0.26,0.18,0.17,0.11,0.02,0.02,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.19,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.19,0.0,0.0,0.19,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.19,0.0,0.0,0.0,0.0,0.0,0.01,0.55,0.82,0.77,0.97,0.86,0.8,0.68,0.33,0.25,0.09,0.77,0.16,0.33,0.27,0.04,0.82,0.47,0.25,0.78,0.71,0.66,0.39,0.33,0.56,0.41,0.39,0.3,0.21,0.05,0.35,0.61,0.43,0.15,0.61,0.97,1,0.5,0.04,0.22,0.13,0.07,0.49,0.22,0.13,0.36,0.58,0.57,0.5,0.24,0.36,0.48,0.41,0.22,0.14,0.11,0.05,0.01,0.01,0.01,0.01,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.19,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.03,0.35,1,1,0.69,0.07,0.2,0.21,0.17,0.49,0.46,0.23,0.43,0.96,0.78,0.59,0.38,0.43,0.9,0.49,0.42,0.34,0.15,0.09,0.44,0.47,0.24,0.21,0.35,0.35,0.13,0.47,0.5,0.42,0.37,0.25,0.4,0.27,0.24,0.2,0.17,0.21,0.05,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.57,0.67,0.41,0.03,0.52,0.7,0.18,0.8,0.96,0.75,0.42,0.07,0.32,0.31,0.47,0.27,0.05,0.22,0.48,0.39,0.08,0.05,0.23,0.62,0.5,0.37,0.27,0.28,0.46,0.53,0.54,0.35,0.48,0.27,0.44,0.43,0.34,0.29,0.21,0.37,0.29,0.07,0.26,0.7,0.81,0.5,0.09,0.11,0.35,0.06,0.13,0.16,0.37,0.27,0.1,0.36,0.22,0.09,0.21,0.38,0.45,0.27,0.12,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.19,0.0,0.0,0.19,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.19,0.0,0.0,0.0,0.0,0.0,0.15,0.7,0.43,0.1,0.59,0.99,0.26,1,1,1,0.55,0.27,0.43,0.59,0.3,0.15,0.43,0.71,0.42,0.02,0.26,0.43,0.64,0.6,0.46,0.41,0.3,0.41,0.59,0.61,0.63,0.44,0.24,0.36,0.57,0.49,0.42,0.41,0.34,0.24,0.14,0.4,0.14,0.24,0.42,0.69,0.61,0.36,0.04,0.22,0.24,0.02,0.17,0.27,0.31,0.13,0.29,0.27,0.12,0.19,0.2,0.21,0.13,0.11,0.08,0.01,0.01,0.01,0.01,0.01,0.01,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.19,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.19,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.01,0.03,0.05,0.08,0.09,0.11,0.13,0.13,0.11,0.09,0.07,0.05,0.03,0.01,0.0,0.0,0.09,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.01,0.02,0.04,0.06,0.08,0.1,0.13,0.13,0.12,0.11,0.1,0.09,0.06,0.04,0.02,0.01,0.0,0.0,0.09,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.14,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0];
const $=id=>document.getElementById(id);
const A=$('vkAudio'), DUR=37, DTXT='0:37';
const D1=[[1.3,'VoxCtrl'],[2.04,'is'],[2.3,'a'],[2.46,'voice'],[2.64,'app'],[2.92,'for'],[3.16,'Linux'],[3.42,'that'],[3.74,'runs'],[4.0,'speech'],[4.36,'recognition'],[4.92,'on'],[5.26,'your'],[5.4,'own'],[5.62,'hardware,'],[6.38,'using']];
const D2=[[26.3,'whisper'],[26.8,'whisper.cpp,'],[27.46,'Moonshine'],[28.26,'or'],[28.44,'Parakeet'],[28.92,'TDT.']];
const T1=D1.map(w=>w[1]).join(' '), T2=' whisper.cpp, Moonshine or Parakeet TDT.';
const SWIPES=[{s:32.0,e:32.8,c:32.85,k:'al',w:' All',sug:['all','All','Alll']},{s:33.3,e:34.2,c:34.25,k:'local',w:' local',sug:['locals','local','vocal']}];
const REC=[[1.0,8.0,0],[11.5,15.4,1],[26.0,30.3,0]];
const AG=[10.0,24.6];
const TURN={s:15.4,w:17.6,e:23.4,tool:['terminal: grep -ri "engine" voxctrl/README.md',16.1],txt:'VoxCtrl runs three speech engines: whisper.cpp, Moonshine and Parakeet TDT.'};
const SAY=[[11.8,15.0,'You → Hermes','Hermes, which speech engines can VoxCtrl run?']];
const TAPS=[[1.0,'p'],[8.0,'p'],[11.5,'p'],[15.4,'p'],[26.0,'p'],[30.3,'p'],[31.3,'kb'],[34.7,'dot'],[10.0,'p'],[10.16,'p2'],[24.6,'p'],[24.76,'p2']];
const CALL=[[8.5,11.4,'Double-tap the mic → agent chat'],[23.6,26.4,'Double-tap again → back to typing'],[30.7,32.3,'Or open the keyboard and swipe']];
const ICON='<img src="assets/app_icon.png" alt="">';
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
const fired=new Set(); let lastT=0;

function keyPt(k){const kb=$('vkKb').getBoundingClientRect(),r=document.querySelector('#vkKb [data-k="'+k+'"]').getBoundingClientRect();return [r.left-kb.left+r.width/2,r.top-kb.top+r.height/2]}
function ripple(id){const el=$(id==='p2'?'vkTap2':(id==='p'?'vkTap':'vkTap3'));
  const ref=id==='kb'?$('vkKbBtn'):id==='dot'?document.querySelector('#vkKb [data-k="."]'):$('vkIc');
  const box=$('vkScreen').getBoundingClientRect(),r=ref.getBoundingClientRect();
  el.style.left=(r.left-box.left+r.width/2)+'px';el.style.top=(r.top-box.top+r.height/2)+'px';
  el.classList.remove('go');void el.offsetWidth;el.classList.add('go')}

function render(t){
  const agent=t>=AG[0]&&t<AG[1];
  const rec=REC.find(r=>t>=r[0]&&t<r[1]);
  const replying=agent&&t>=TURN.s&&t<TURN.e+.15&&!rec;
  const rwin=agent&&t>=TURN.e+.15&&!rec;
  // text field
  let done=T1, live='';
  if(t<8.0){done='';live=D1.filter(w=>t>=w[0]).map(w=>w[1]).join(' ')}
  else if(t>=26.0&&t<30.3){const ws=D2.filter(w=>t>=w[0]);if(ws.length){const o=ws.map(w=>w[1]);live=o.filter((w,i)=>!(w==='whisper'&&o[i+1])).join(' ')}}
  else if(t>=30.3){done+=T2; SWIPES.forEach(sw=>{if(t>=sw.c)done+=sw.w}); if(t>=34.7)done+='.'}
  $('vkText').innerHTML=esc(done)+(live?(done?' ':'')+'<span class="live">'+esc(live)+'</span>':'');
  $('vkCaret').style.display=agent?'none':'';
  // pill
  const P=$('vkPill'),ic=$('vkIc'),lbl=$('vkLbl');
  P.className='vk-pill'+(agent?' g':'')+((rec||replying)?' busy':'');
  let label,icon,fill=false,showStop=false,dot=true;
  if(rec){icon=STOPI;fill=true;dot=false}
  else if(replying){label='Hermes is replying';icon=STOPI;fill=true;showStop=true;dot=false}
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
  // agent panel
  const pn=$('vkPanel');
  if(agent&&t>=TURN.s){
    pn.classList.add('on');
    let lab='HERMES',btn='Stop',body='',tool='',green=false;
    if(t<TURN.s+.5)lab='SENT TO HERMES';
    else if(t<TURN.w){lab='HERMES IS WORKING';if(t>=TURN.tool[1])tool=TURN.tool[0]}
    else if(t<TURN.e){const f=Math.min(1,(t-TURN.w)/(TURN.e-TURN.w)*1.1);body=TURN.txt.slice(0,Math.ceil(TURN.txt.length*f))}
    else{body=TURN.txt;btn='Close';green=true}
    $('vkPLabel').textContent=lab;$('vkPBtn').textContent=btn;$('vkPText').textContent=body;$('vkTool').textContent=tool;
    pn.classList.toggle('green',green);
    $('vkDrain').style.transform='scaleX('+Math.max(0,1-(t-TURN.e)/15)+')';
  } else pn.classList.remove('on');
  // keyboard + swipes
  const kbOn=t>=31.3; $('vkKb').classList.toggle('on',kbOn);
  const sug=$('vkSug').children; let sw=null;
  for(const x of SWIPES) if(t>=x.s) sw=x;
  [0,1,2].forEach(i=>{sug[i].innerHTML=sw&&t>=sw.c?(i===1?'<b>'+sw.sug[i]+'</b>':sw.sug[i]):''});
  const path=$('vkPath');
  document.querySelectorAll('#vkKb .hit').forEach(k=>k.classList.remove('hit'));
  if(kbOn&&sw&&t<sw.c+.35){
    const pts=[...sw.k].map(keyPt), segs=pts.length-1, f=Math.min(1,(t-sw.s)/(sw.e-sw.s));
        let d='M'+pts[0].join(' ');const upto=f*segs;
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
  // chapters + progress
  const ch=t<8.4?0:t<11.2?1:t<23.4?2:t<30.8?3:4;
  document.querySelectorAll('#vkCh button').forEach((b,i)=>{b.classList.toggle('act',i===ch);b.classList.toggle('g',i===ch&&b.hasAttribute('data-g'))});
  $('vkBarFill').style.width=(t/DUR*100)+'%';
  $('vkClockTxt').textContent=fmt(t)+' / '+DTXT;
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
