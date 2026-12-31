/* 무무 경찰청 스토리 — 사운드 엔진 (Web Audio, 외부 파일 없이 실시간 합성) */
{
let AC=null,master,comp,busM,busS,busA,revIn,noiseBuf,brownBuf;
const vol={m:.5,s:.7,a:.5};
const JOS=!!window.JOS;let gongT=null,hoofN=0;
const now=()=>AC.currentTime;
const mtof=m=>440*Math.pow(2,(m-69)/12);
function G(v,to){const x=AC.createGain();x.gain.value=v;if(to)x.connect(to);return x}
function F(type,f,q,to){const x=AC.createBiquadFilter();x.type=type;x.frequency.value=f;x.Q.value=q||.7;if(to)x.connect(to);return x}
function O(type,f,t,stop,to,det){const o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(det)o.detune.value=det;o.connect(to);o.start(t);o.stop(stop);return o}
function N(t,dur,to,buf){const s=AC.createBufferSource();s.buffer=buf||noiseBuf;s.loop=true;s.connect(to);s.start(t,Math.random()*1.5);s.stop(t+dur);return s}
function env(g,t,a,peak,hold,rel){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.setValueAtTime(peak,t+a+Math.max(0,hold));g.gain.exponentialRampToValueAtTime(.0001,t+a+Math.max(0,hold)+rel)}
function perc(g,t,peak,dec){g.gain.setValueAtTime(peak,t);g.gain.exponentialRampToValueAtTime(.0001,t+dec)}
function send(node,amt){node.connect(G(amt,revIn))}
function buffers(){
 const r=AC.sampleRate;noiseBuf=AC.createBuffer(1,r*2,r);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 brownBuf=AC.createBuffer(1,r*4,r);const e=brownBuf.getChannelData(0);let l=0;for(let i=0;i<e.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;e[i]=l*3.5}
}
function impulse(dur,dec){const r=AC.sampleRate,n=Math.floor(r*dur),b=AC.createBuffer(2,n,r);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,dec)}return b}
function init(){
 if(AC){if(AC.state==='suspended')AC.resume().catch(()=>{});return true}
 try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return false}
 comp=AC.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=4;comp.attack.value=.004;comp.release.value=.25;comp.connect(AC.destination);
 master=G(.9,comp);busM=G(vol.m*.5,master);busS=G(vol.s,master);busA=G(vol.a*.7,master);
 const rev=AC.createConvolver();rev.buffer=impulse(2.4,2.6);revIn=G(1,rev);rev.connect(G(.32,master));
 buffers();loops();setInterval(tick,50);return true;
}
function setVol(m,s,a){vol.m=m;vol.s=s;vol.a=a;if(!AC)return;const t=now();busM.gain.setTargetAtTime(m*.5,t,.05);busS.gain.setTargetAtTime(s,t,.05);busA.gain.setTargetAtTime(a*.7,t,.05)}

/* ---------- 악기 ---------- */
const INS={
 lead(m,t,d,v,out){const g=G(0,out),lp=F('lowpass',2600,2,g),o1=O('square',mtof(m),t,t+d+.4,lp,-7),o2=O('sawtooth',mtof(m),t,t+d+.4,lp,6);
  if(d>.25){const vb=AC.createOscillator(),vg=G(0,null);vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(5,t+.3);vb.frequency.value=5.5;vb.connect(vg);vg.connect(o1.frequency);vg.connect(o2.frequency);vb.start(t);vb.stop(t+d+.4)}
  lp.frequency.setValueAtTime(3400,t);lp.frequency.exponentialRampToValueAtTime(1300,t+Math.max(.08,d));env(g,t,.012,v*.085,d*.8,.18);send(g,.35)},
 bell(m,t,d,v,out){const g=G(0,out);O('sine',mtof(m),t,t+1.6,g);const g2=G(0,out);O('sine',mtof(m)*2.76,t,t+.6,g2);perc(g,t,v*.16,1.4);perc(g2,t,v*.05,.35);send(g,.55)},
 pluck(m,t,d,v,out){const g=G(0,out),lp=F('lowpass',1800,4,g);O('triangle',mtof(m),t,t+.4,lp);O('square',mtof(m),t,t+.4,lp,3);lp.frequency.setValueAtTime(3800,t);lp.frequency.exponentialRampToValueAtTime(500,t+.22);perc(g,t,v*.06,.3);send(g,.2)},
 bass(m,t,d,v,out){const g=G(0,out),lp=F('lowpass',520,3,g);O('sawtooth',mtof(m),t,t+d+.2,lp);O('sine',mtof(m-12)*2,t,t+d+.2,g);lp.frequency.setValueAtTime(900,t);lp.frequency.exponentialRampToValueAtTime(320,t+.18);env(g,t,.006,v*.24,d*.75,.08)},
 pad(ms,t,d,v,out){const g=G(0,out),lp=F('lowpass',1100,.6,g);for(const m of ms){O('sawtooth',mtof(m),t,t+d+1.2,lp,-9);O('sawtooth',mtof(m),t,t+d+1.2,lp,9)}env(g,t,.5,v*.028,d-.5,.9);send(g,.6)},
 kick(t,v,out){const g=G(0,out),o=O('sine',150,t,t+.35,g);o.frequency.exponentialRampToValueAtTime(42,t+.13);perc(g,t,v*.55,.32);const c=G(0,out);N(t,.02,F('highpass',3000,1,c));perc(c,t,v*.08,.02)},
 snare(t,v,out){const g=G(0,out);N(t,.25,F('bandpass',1900,.8,g));perc(g,t,v*.22,.17);const g2=G(0,out);O('triangle',200,t,t+.12,g2);perc(g2,t,v*.16,.08);send(g,.25)},
 rim(t,v,out){const g=G(0,out);O('square',1700,t,t+.04,F('bandpass',1700,6,g));perc(g,t,v*.12,.03);send(g,.3)},
 hat(t,v,out,open){const g=G(0,out);N(t,open?.3:.06,F('highpass',7500,.7,g));perc(g,t,v*(open?.07:.055),open?.22:.04)}
};
const CH={M:[0,4,7],m:[0,3,7],'7':[0,4,7,10],m7:[0,3,7,10],M7:[0,4,7,11],sus:[0,5,7]};
const _=null;
const TR={
 station:{bpm:100,key:60,scale:[0,2,4,5,7,9,11],prog:[[0,'M7'],[9,'m7'],[5,'M7'],[7,'7']],lead:'x-.x.x--x-.x.x--',lead2:'x.x.x.x-x---....',ins:'lead',
  bass:[0,_,_,_,_,_,7,_,0,_,_,12,_,_,7,_],k:'x.......x.......',s:'....r.......r...',h:'x.x.x.x.x.x.x.xo',arp:[0,_,1,_,2,_,1,_,3,_,2,_,1,_,2,_],pad:0,sw:.08},
 night:{bpm:78,key:57,scale:[0,2,3,5,7,8,10],prog:[[0,'m7'],[-4,'M7'],[3,'M'],[-2,'M']],lead:'x---..x-x---....',lead2:'x-x-x---........',ins:'bell',
  bass:[0,_,_,_,_,_,_,_,7,_,_,_,_,_,_,_],k:'x.........x.....',s:'............r...',h:'..x...x...x...x.',pad:1,sw:.12},
 patrol:{bpm:112,key:62,scale:[0,2,3,5,7,9,10],prog:[[0,'m7'],[5,'7'],[0,'m7'],[3,'M7']],lead:'x.x.--x.....x.x-',lead2:'x-x-x-x-x---....',ins:'lead',
  bass:[0,_,0,12,_,0,_,10,0,_,_,7,_,0,12,_],k:'x..x..x...x..x..',s:'....x.......x...',h:'x.xxx.x.x.xxx.xo',pad:0,sw:.1},
 chase:{bpm:152,key:64,scale:[0,2,3,5,7,8,10],prog:[[0,'m'],[0,'m'],[-4,'M'],[-2,'M']],lead:'x.x.x.x-x.x.x---',lead2:'x-x-x-x-xxxx----',ins:'lead',
  bass:[0,_,0,_,0,_,0,_,0,_,0,_,0,_,12,_],k:'x...x...x...x...',s:'....x.......x..x',h:'xxxxxxxxxxxxxxxx',arp:[0,1,2,3,2,1,0,1,0,1,2,3,2,1,2,3],pad:0,sw:0},
 checkpoint:{bpm:92,key:50,scale:[0,1,3,5,7,8,10],prog:[[0,'m'],[1,'M'],[0,'m'],[-2,'M']],lead:'x---....x-x-....',lead2:'x-..x-..x---....',ins:'bell',
  bass:[0,_,_,0,_,_,0,_,0,_,_,0,_,_,0,_],k:'x.....x...x.....',s:'........x.......',h:'..x...x...x...x.',pad:1,sw:.06},
 title:{bpm:96,key:65,scale:[0,2,4,5,7,9,11],prog:[[0,'M'],[7,'M'],[9,'m'],[5,'M']],lead:'x-x-x---x.x.x---',lead2:'x.x.x.x.x-----..',ins:'lead',
  bass:[0,_,_,_,7,_,_,_,0,_,_,_,7,_,_,_],k:'x.......x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',arp:[0,_,1,_,2,_,3,_,2,_,1,_,0,_,1,_],pad:1,sw:.05}};
if(JOS)for(const k in TR){const r=TR[k];r.scale=[0,2,5,7,9];if(r.ins==='lead')r.ins='pluck';r.h=r.h.split('').map((c,i)=>i%4?'.':c).join('');r.sw=Math.max(r.sw||0,.12)}
function mul(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const MC={};
function snap(tr,m){const r=((m-tr.key)%12+12)%12;let best=tr.scale[0],bd=99;for(const s of tr.scale){const d=Math.abs(s-r);if(d<bd){bd=d;best=s}}return m-r+best}
function melody(name,bi){
 const k=name+bi;if(MC[k])return MC[k];const tr=TR[name],rng=mul(name.length*131+bi*977+7),ch=tr.prog[bi%tr.prog.length];
 const tones=CH[ch[1]].map(x=>tr.key+12+ch[0]+x).map(x=>x<tr.key+9?x+12:x>tr.key+24?x-12:x);
 const rh=(bi%4===3)?tr.lead2:tr.lead,out=[];let prev=MC['last'+name]||tones[0];
 for(let i=0;i<16;i++){if(rh[i]!=='x')continue;let len=1;while(i+len<16&&rh[i+len]==='-')len++;
  let m;if(i%4===0){m=tones.reduce((a,c)=>Math.abs(c-prev)<Math.abs(a-prev)?c:a,tones[0]);if(rng()<.3)m=tones[Math.floor(rng()*tones.length)]}
  else{m=snap(tr,prev+(rng()<.5?-1:1)*(rng()<.6?2:1));if(m<tr.key+7)m+=12;if(m>tr.key+26)m-=12}
  if(bi%8===7&&i>=8)m=tr.key+12;
  out.push([i,len,m]);prev=m}
 MC['last'+name]=prev;MC[k]=out;return out;
}
let cur=null,want='title',step=0,nextT=0,swT=0,switching=false,muteMusic=false;
function playStep(name,st,t,sd){
 const tr=TR[name],bi=Math.floor(st/16),s=st%16,ch=tr.prog[bi%tr.prog.length],root=tr.key+ch[0],tones=CH[ch[1]].map(x=>root+x);
 if(s===0&&tr.pad)INS.pad(tones.map(x=>x<tr.key-2?x+12:x),t,sd*16,1,busM);
 const bv=tr.bass[s];if(bv!==null&&bv!==undefined)INS.bass(root-24+bv,t,sd*(name==='night'||name==='checkpoint'?6:1.6),1,busM);
 const dr=(c,fn,vv)=>{if(c==='x')fn(t,vv,busM);else if(c==='-')fn(t,vv*.5,busM)};
 dr(tr.k[s],INS.kick,1);if(tr.s[s]==='r')INS.rim(t,1,busM);else dr(tr.s[s],INS.snare,1);
 if(tr.h[s]==='x')INS.hat(t,s%4===0?1:.7,busM,false);if(tr.h[s]==='o')INS.hat(t,1,busM,true);
 if(tr.arp){const a=tr.arp[s];if(a!==null&&a!==undefined){const m=tones[a%tones.length]+12*Math.floor(a/tones.length)+12;INS.pluck(m,t,sd,1,busM)}}
 for(const [i,len,m] of melody(name,bi%8))if(i===s)INS[tr.ins](m,t,len*sd,1,busM);
}
function music(){
 if(muteMusic)return;
 const t0=now();
 if(want!==cur&&!switching){if(cur===null){cur=want;step=0;nextT=t0+.08}else{switching=true;swT=t0+.5;busM.gain.cancelScheduledValues(t0);busM.gain.setValueAtTime(busM.gain.value,t0);busM.gain.linearRampToValueAtTime(.0001,t0+.45)}}
 if(switching&&t0>=swT){switching=false;cur=want;step=0;nextT=t0+.05;busM.gain.cancelScheduledValues(t0);busM.gain.setValueAtTime(.0001,t0);busM.gain.linearRampToValueAtTime(vol.m*.5,t0+.6)}
 if(switching||!cur)return;
 const tr=TR[cur],sd=60/tr.bpm/4;
 if(nextT<t0-.2)nextT=t0+.05;
 while(nextT<t0+.22){const sw=(step%2)?sd*tr.sw:0;playStep(cur,step,nextT+sw,sd);nextT+=sd;step++}
}

/* ---------- 효과음 ---------- */
const FX={
 fwl(){const t=now(),g=G(0,busS),o=O('sine',700,t,t+1.1,F('bandpass',1600,3,g));o.frequency.exponentialRampToValueAtTime(2600,t+1);env(g,t,.08,.025,.9,.1);N(t,1,F('highpass',3000,1,G(.01,g)))},
 crackle(){const t=now()+.15;for(let i=0;i<26;i++){const s=t+Math.random()*1.1,g=G(0,busS);N(s,.02,F('highpass',2500+Math.random()*3000,1,g));g.gain.setValueAtTime(.06+Math.random()*.05,s);g.gain.exponentialRampToValueAtTime(.0001,s+.03)}},
 cheer(){const t=now(),g=G(0,busS),bp=F('bandpass',1400,.6,g);N(t,1.8,bp);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.25);g.gain.linearRampToValueAtTime(.1,t+1);g.gain.linearRampToValueAtTime(0,t+1.8);for(let i=0;i<14;i++){const s=t+.1+Math.random()*1.5,c=G(0,busS);N(s,.03,F('bandpass',1800+Math.random()*1500,1.5,c));c.gain.setValueAtTime(.12,s);c.gain.exponentialRampToValueAtTime(.0001,s+.05)}for(let i=0;i<3;i++){const s=t+.05+i*.18,v=G(0,busS);const o=O('triangle',520+i*130,s,s+.35,F('lowpass',2400,1,v));o.frequency.linearRampToValueAtTime(700+i*160,s+.3);env(v,s,.03,.05,.25,.05)}},
 aww(){const t=now(),g=G(0,busS),o=O('triangle',560,t,t+.7,F('lowpass',1800,1,g));o.frequency.linearRampToValueAtTime(330,t+.65);env(g,t,.05,.08,.5,.1)},
 boop(){const t=now(),g=G(0,busS),o=O('sine',660,t,t+.14,g);o.frequency.exponentialRampToValueAtTime(1180,t+.1);perc(g,t,.12,.14)},
 woof(){const t=now();for(let k=0;k<2;k++){const s=t+k*.2,g=G(0,busS),o=O('sawtooth',300,s,s+.13,F('lowpass',1100,3,g));o.frequency.exponentialRampToValueAtTime(170,s+.12);env(g,s,.005,.13,.07,.04)}},
 meow(){const t=now(),g=G(0,busS),o=O('sawtooth',620,t,t+.6,F('bandpass',1500,4,g));o.frequency.linearRampToValueAtTime(900,t+.2);o.frequency.linearRampToValueAtTime(560,t+.55);env(g,t,.06,.07,.4,.1)},
 fw(){const t=now(),d=.25+Math.random()*.5,g=G(0,busS),lp=F('lowpass',900+Math.random()*900,1,g);N(t+d,.5,lp);env(g,t+d,.002,.32,.04,.5);const b=G(0,busS);O('sine',70+Math.random()*30,t+d,t+d+.35,b).frequency.exponentialRampToValueAtTime(32,t+d+.35);env(b,t+d,.002,.35,.03,.3);const c=G(0,busS);N(t+d+.15,.9,F('highpass',4200,1,c));for(let k=0;k<6;k++){const q=t+d+.15+Math.random()*.7;c.gain.setValueAtTime(.05,q);c.gain.exponentialRampToValueAtTime(.0001,q+.04)}},
 tick(){const t=now(),g=G(0,busS);O('square',1320,t,t+.08,F('lowpass',3000,1,g));perc(g,t,.12,.08)},
 newyear(){const t=now();[523.3,659.3,784,1046.5,784,1046.5,1318.5].forEach((f,i)=>{const s=t+i*.13+(i>4?.12:0),g=G(0,busS);O('triangle',f,s,s+.45,g);O('square',f*2,s,s+.12,G(.03,g));perc(g,s,.16,.42)});setTimeout(()=>{try{FX.fw();FX.fw()}catch(e){}},300)},
 xbell(){const t=now();[0,.3].forEach(d=>{const g=G(0,busS);O('triangle',1150,t+d,t+d+.26,g);O('sine',2310,t+d,t+d+.14,g);perc(g,t+d,.11,.24)})},
 thorn(){const t=now(),g=G(0,busS),lp=F('lowpass',1700,1,g);O('sawtooth',311,t,t+1.2,lp);O('sawtooth',370,t,t+1.2,lp);env(g,t,.06,.13,.95,.18)},
 busdoor(){const t=now(),g=G(0,busS);N(t,.4,F('highpass',1600,1,g));env(g,t,.01,.1,.18,.2)},
 shot(){const t=now(),g=G(0,busS),lp=F('lowpass',3200,1,g);N(t,.18,lp);env(g,t,.001,.55,.02,.16);const b=G(0,busS);O('sine',110,t,t+.12,b).frequency.exponentialRampToValueAtTime(40,t+.12);env(b,t,.001,.5,.02,.1)},
 reload(){const t=now();[0,.18,.32].forEach(d=>{const g=G(0,busS);N(t+d,.03,F('highpass',2500,1,g));perc(g,t+d,.25,.03)})},
 dryfire(){const t=now(),g=G(0,busS);N(t,.02,F('highpass',3500,1,g));perc(g,t,.2,.02)},
 rotor(){const t=now();for(let i=0;i<14;i++){const g=G(0,busS),lp=F('lowpass',260,1,g);N(t+i*.085,.07,lp);perc(g,t+i*.085,.22*(1-i/20),.07)}},
 hose(){const t=now(),g=G(0,busS),bp=F('bandpass',2600,.7,g);N(t,1.6,bp);env(g,t,.15,.09,1.2,.25)},
 firehorn(){const t=now(),g=G(0,busS),lp=F('lowpass',900,1,g);O('sawtooth',155,t,t+.9,lp);O('sawtooth',196,t,t+.9,lp);env(g,t,.03,.16,.7,.15)},
 hilo(){const t=now();for(let i=0;i<4;i++){const g=G(0,busS);O('square',i%2?650:950,t+i*.42,t+i*.42+.4,F('lowpass',2200,1,g));env(g,t+i*.42,.01,.07,.36,.03)}},
 click(){const t=now(),g=G(0,busS);O('triangle',1500,t,t+.06,g);perc(g,t,.12,.05)},
 coin(){const t=now(),g=G(0,busS);O('square',1320,t,t+.07,g);O('square',1760,t+.07,t+.22,g);perc(g,t,.1,.2)},
 coin(){const t=now();INS.bell(88,t,.1,1.2,busS);INS.bell(93,t+.08,.3,1.2,busS)},
 win(){const t=now();[72,76,79,84].forEach((m,i)=>INS.lead(m,t+i*.085,i===3?.35:.08,1.6,busS));INS.bell(96,t+.34,.4,1,busS)},
 fail(){const t=now();[67,63,60].forEach((m,i)=>{const g=G(0,busS),lp=F('lowpass',900,1,g);O('triangle',mtof(m),t+i*.14,t+i*.14+.4,lp);O('sawtooth',mtof(m-12),t+i*.14,t+i*.14+.4,lp);env(g,t+i*.14,.01,.12,.12,.15)})},
 fanfare(){const t=now(),n=[[67,0,.12],[72,.14,.12],[76,.28,.12],[79,.42,.3],[76,.76,.12],[79,.9,.6]];
  for(const [m,o,d] of n){const g=G(0,busS),lp=F('lowpass',1400,1.5,g);for(const dt of [-8,0,8])O('sawtooth',mtof(m),t+o,t+o+d+.4,lp,dt);O('sawtooth',mtof(m-12),t+o,t+o+d+.4,lp);lp.frequency.setValueAtTime(700,t+o);lp.frequency.linearRampToValueAtTime(2600,t+o+.08);env(g,t+o,.03,.07,d,.25);send(g,.5)}
  for(let i=0;i<6;i++)INS.snare(t+.4+i*.05,.5+i*.08,busS);INS.kick(t+.9,1,busS)},
 phone(){const t=now();for(let r=0;r<2;r++){const s=t+r*.55,g=G(0,busS),am=G(0,g);O('sine',1300,s,s+.45,am);O('sine',1650,s,s+.45,am);const l=AC.createOscillator();l.type='square';l.frequency.value=22;const lg=G(.5,am.gain);l.connect(lg);l.start(s);l.stop(s+.45);am.gain.value=.5;env(g,s,.01,.09,.38,.04);send(g,.2)}},
 radio(){const t=now();kerchunk(t);speak(t+.12,'수신 양호');roger(t+.9);return;const g=G(0,busS),bp=F('bandpass',1800,1.6,g);N(t,.2,bp);perc(g,t,.22,.18);
  for(let i=0;i<6;i++){const s=t+.2+i*.065,gg=G(0,busS),b2=F('bandpass',600+Math.random()*900,6,gg);N(s,.07,b2);O('sawtooth',140+Math.random()*80,s,s+.06,b2);perc(gg,s,.16,.06)}
  const e=G(0,busS);O('sine',1050,t+.62,t+.72,e);perc(e,t+.62,.12,.09);const n2=G(0,busS);N(t+.72,.1,F('bandpass',2000,1.2,n2));perc(n2,t+.72,.12,.1)},
 step(){const t=now(),g=G(0,busS);N(t,.05,F('lowpass',700,1,g));perc(g,t,.2,.045);const g2=G(0,busS);O('sine',85,t,t+.06,g2);perc(g2,t,.12,.05)},
 door(){const t=now(),g=G(0,busS),o=O('sine',120,t,t+.25,g);o.frequency.exponentialRampToValueAtTime(50,t+.18);perc(g,t,.45,.22);const c=G(0,busS);N(t,.06,F('lowpass',1500,1,c));perc(c,t,.25,.06);const l=G(0,busS);O('square',2400,t+.06,t+.09,F('bandpass',2400,8,l));perc(l,t+.06,.08,.03);send(g,.2)},
 thud(){const t=now(),g=G(0,busS);N(t,.45,F('lowpass',900,1,g));perc(g,t,.8,.38);
  for(const f of [320,457,689,1130]){const m=G(0,busS);O('square',f*(.95+Math.random()*.1),t,t+.4,F('bandpass',f,10,m));perc(m,t,.05,.3)}
  const k=G(0,busS),o=O('sine',90,t,t+.3,k);o.frequency.exponentialRampToValueAtTime(40,t+.2);perc(k,t,.6,.25);send(g,.4)},
 thunder(){const t=now(),g=G(0,busS);N(t,1.6,F('lowpass',300,1,g));perc(g,t,1.1,1.4);N(t+.05,.5,F('lowpass',1200,1,g));perc(g,t+.05,.5,.3)},
 cbs(){const t=now();for(let i=0;i<6;i++){const s=t+i*.42,g=G(0,busS);O('square',i%2?853:960,s,s+.38,F('lowpass',2500,1,g));env(g,s,.01,.13,.33,.03)}},
 beep(){const t=now(),g=G(0,busS),o=O('sine',2000,t,t+.62,g);const lf=AC.createOscillator();lf.frequency.value=7;const lg=G(12,o.frequency);lf.connect(lg);lf.start(t);lf.stop(t+.62);env(g,t,.01,.08,.55,.05);
  for(const s of [.75,.92]){const b=G(0,busS);O('square',2400,t+s,t+s+.1,F('lowpass',4000,1,b));env(b,t+s,.005,.06,.07,.02)}},
 bark(){const t=now();for(const [o,p] of [[0,1],[.17,1.12]]){const g=G(0,busS),bp=F('bandpass',1500,2.5,g),s=t+o,x=O('triangle',650*p,s,s+.16,bp);O('sawtooth',650*p,s,s+.16,F('lowpass',2500,1,bp));x.frequency.linearRampToValueAtTime(1180*p,s+.04);x.frequency.exponentialRampToValueAtTime(760*p,s+.13);env(g,s,.008,.3,.06,.07);const n=G(0,busS);N(s,.08,F('highpass',3000,1,n));perc(n,s,.04,.06)}},
 siren(){const t=now(),g=G(0,busS),bp=F('bandpass',1100,1.2,g),o=O('sawtooth',900,t,t+2.6,bp);O('square',900,t,t+2.6,bp,-12);
  o.frequency.setValueAtTime(700,t);for(let i=0;i<3;i++){o.frequency.linearRampToValueAtTime(1350,t+i*.85+.42);o.frequency.linearRampToValueAtTime(700,t+i*.85+.85)}env(g,t,.1,.08,2.2,.3);send(g,.5)},
 horn(){const t=now(),g=G(0,busS),lp=F('lowpass',1500,1,g);O('square',392,t,t+.45,lp);O('square',494,t,t+.45,lp);env(g,t,.01,.07,.32,.08)},
 cuff(){const t=now();for(let i=0;i<9;i++){const g=G(0,busS);N(t+i*.028,.012,F('highpass',5000,2,g));perc(g,t+i*.028,.16,.012)}const p=G(0,busS);O('sine',3200,t+.28,t+.7,p);O('sine',4870,t+.28,t+.5,p);perc(p,t+.28,.06,.4);send(p,.4)},
 shutter(){const t=now(),g=G(0,busS);N(t,.03,F('highpass',3000,1,g));perc(g,t,.3,.03);const g2=G(0,busS);N(t+.07,.05,F('bandpass',1800,2,g2));perc(g2,t+.07,.22,.05);const w=G(0,busS);O('sine',5200,t+.12,t+.3,w);perc(w,t+.12,.02,.15)},
 whistle(){const t=now();for(const [o,d] of [[0,.18],[.24,.5]]){const g=G(0,busS),am=G(.5,g),os=O('sine',3100,t+o,t+o+d,am);const l=AC.createOscillator();l.frequency.value=38;l.connect(G(.5,am.gain));l.start(t+o);l.stop(t+o+d);const n=G(0,busS);N(t+o,d,F('bandpass',3100,3,n));env(n,t+o,.01,.05,d-.05,.04);env(g,t+o,.01,.22,d-.05,.04);send(g,.3)}},
 firework(){const t=now(),g=G(0,busS),o=O('sine',900,t,t+.9,g);o.frequency.exponentialRampToValueAtTime(2400,t+.8);env(g,t,.05,.04,.7,.1);
  const b=G(0,busS);N(t+.9,1.2,F('lowpass',1400,.7,b));perc(b,t+.9,.7,1.1);const k=G(0,busS),ko=O('sine',70,t+.9,t+1.4,k);ko.frequency.exponentialRampToValueAtTime(35,t+1.3);perc(k,t+.9,.6,.45);send(b,.8);
  for(let i=0;i<14;i++){const s=t+1.05+Math.random()*.9,c=G(0,busS);N(s,.02,F('highpass',5000,1,c));perc(c,s,.12,.02)}},
 chant(){const t=now();for(let i=0;i<4;i++){const s=t+i*.32+(i===3?.08:0),g=G(0,busA),bp=F('bandpass',[420,520,480,380][i],2.2,g);N(s,.24,bp);const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=[150,170,160,130][i];o.connect(bp);o.start(s);o.stop(s+.25);env(g,s,.03,.32,.14,.08);send(g,.7)}},
 skid(){const t=now(),g=G(0,busS),bp=F('bandpass',2600,6,g);N(t,.9,bp);env(g,t,.02,.35,.8,.2);const g2=G(0,busS),b2=F('bandpass',1700,8,g2);N(t+.05,.7,b2);env(g2,t+.05,.02,.2,.6,.15)},
 gaspop(){const t=now(),g=G(0,busS);N(t,.08,F('lowpass',1200,1,g));perc(g,t,.7,.08);const h=G(0,busS);N(t+.08,1.8,F('highpass',2500,.7,h));env(h,t+.08,.05,.12,1.4,.4);const k=G(0,busS),o=O('sine',140,t,t+.15,k);o.frequency.exponentialRampToValueAtTime(50,t+.12);perc(k,t,.5,.12)},
 cough(){const t=now();for(let i=0;i<3;i++){const s=t+i*.22+Math.random()*.05,g=G(0,busA),bp=F('bandpass',700+Math.random()*500,1.5,g);N(s,.12,bp);perc(g,s,.35,.11)}},
 watercannon(){const t=now(),g=G(0,busS),bp=F('bandpass',1400,.5,g);N(t,2.2,bp);env(g,t,.08,.22,1.9,.3);const r=G(0,busS);N(t,2.2,F('lowpass',300,1,r));env(r,t,.1,.25,1.9,.3)},
 cash(){const t=now();INS.bell(84,t,.1,1,busS);INS.bell(91,t+.06,.1,1,busS);const g=G(0,busS);N(t+.12,.15,F('highpass',4000,1,g));perc(g,t+.12,.08,.12)}
};
const VIB={gaspop:[30,20,30],watercannon:[120,60,120],thud:35,crash:[60,30,60],win:[25,40,25],cbs:[300,150,300,150,300],cuff:[20,30,40],taser:[80,20,80],shot:50,whistle:15,alarm:[100,60,100],firehorn:[40,40,40],beep:12,fail:[60,40,60],horn:30};
function vib(n){try{if(localStorage.getItem('mumu_vib')==='0')return;const v=VIB[n];if(v&&navigator.vibrate)navigator.vibrate(v)}catch(e){}}
function sfx(n){vib(n);if(!AC||!FX[n])return;try{FX[n]()}catch(e){}}

/* ---------- 연속음: 사이렌·엔진·타이어·환경음 ---------- */
let L={};
function loops(){
 const t=now();
 // siren
 L.sirG=G(0,busS);send(L.sirG,.45);const sbp=F('bandpass',1150,1.1,L.sirG);
 L.sir=AC.createOscillator();L.sir.type='sawtooth';L.sir.frequency.value=1000;L.sir.connect(sbp);L.sir.start();
 L.sir2=AC.createOscillator();L.sir2.type='square';L.sir2.frequency.value=1000;L.sir2.detune.value=-14;L.sir2.connect(sbp);L.sir2.start();
 L.lfo=AC.createOscillator();L.lfo.type='triangle';L.lfo.frequency.value=.42;L.lfoG=G(360,null);L.lfo.connect(L.lfoG);L.lfoG.connect(L.sir.frequency);L.lfoG.connect(L.sir2.frequency);L.lfo.start();
 // engine
 L.engG=G(0,busS);L.engLP=F('lowpass',400,2,L.engG);
 L.e1=AC.createOscillator();L.e1.type='sawtooth';L.e1.frequency.value=45;L.e1.connect(L.engLP);L.e1.start();
 L.e2=AC.createOscillator();L.e2.type='square';L.e2.frequency.value=22.5;L.e2.connect(G(.6,L.engLP));L.e2.start();
 L.e3=AC.createBufferSource();L.e3.buffer=brownBuf;L.e3.loop=true;L.e3.connect(G(.5,L.engLP));L.e3.start();
 // skid
 L.skG=G(0,busS);const sk=AC.createBufferSource();sk.buffer=noiseBuf;sk.loop=true;sk.connect(F('bandpass',2300,5,L.skG));sk.start();
 // ambience: city hum, rain, office
 L.cityG=G(0,busA);const c=AC.createBufferSource();c.buffer=brownBuf;c.loop=true;c.connect(F('lowpass',380,.7,L.cityG));c.start();
 L.rainG=G(0,busA);const r=AC.createBufferSource();r.buffer=noiseBuf;r.loop=true;const rh=F('highpass',1400,.7,null);r.connect(rh);rh.connect(F('lowpass',7000,.7,L.rainG));r.start();
 L.offG=G(0,busA);const o=AC.createBufferSource();o.buffer=brownBuf;o.loop=true;o.connect(F('lowpass',220,.7,L.offG));o.start();
 // NPC siren (도플러) + crowd murmur
 L.nsG=G(0,busS);send(L.nsG,.6);const nbp=F('bandpass',1100,1.2,L.nsG);L.ns=AC.createOscillator();L.ns.type='sawtooth';L.ns.frequency.value=950;L.ns.connect(nbp);L.ns.start();L.ns2=AC.createOscillator();L.ns2.type='square';L.ns2.frequency.value=950;L.ns2.detune.value=-18;L.ns2.connect(G(.6,nbp));L.ns2.start();L.nlfo=AC.createOscillator();L.nlfo.type='triangle';L.nlfo.frequency.value=.5;L.nlfoG=G(340,null);L.nlfo.connect(L.nlfoG);L.nlfoG.connect(L.ns.frequency);L.nlfoG.connect(L.ns2.frequency);L.nlfo.start();L.nsLP=F('lowpass',6000,.7,null);
 L.crG=G(0,busA);const cr=AC.createBufferSource();cr.buffer=noiseBuf;cr.loop=true;const cf1=F('bandpass',520,1.6,null),cf2=F('bandpass',1250,2.2,null);cr.connect(cf1);cr.connect(cf2);const cam=G(.5,L.crG);cf1.connect(cam);cf2.connect(G(.5,cam));const clfo=AC.createOscillator();clfo.frequency.value=3.1;const clg=G(.35,null);clfo.connect(clg);clg.connect(cam.gain);clfo.start();cr.start();
 L.roG=G(0,busS);const ro=AC.createBufferSource();ro.buffer=brownBuf;ro.loop=true;const rbp=F('lowpass',300,1.4,null);ro.connect(rbp);const ram=G(.5,L.roG);rbp.connect(ram);const rl=AC.createOscillator();rl.frequency.value=11;const rlg=G(.5,null);rl.connect(rlg);rlg.connect(ram.gain);rl.start();ro.start();
 void t;
}
let amb={mode:'off',night:false,weather:'맑음'},ambT=2;
function setT(p,v,k){p.setTargetAtTime(v,now(),k||.15)}
function gong(big){if(!AC)return;const t=now(),g=G(0,busS);for(const [f,a,d] of [[146.8,1,2.6],[221.5,.55,1.9],[307,.35,1.3],[412,.22,.9],[587,.12,.5]]){const gg=G(0,g),o=O('sine',f*(big?1:1.5),t,t+d+.1,gg);o.frequency.exponentialRampToValueAtTime(f*(big?.985:1.48),t+d);gg.gain.setValueAtTime(.0001,t);gg.gain.linearRampToValueAtTime(a*.22,t+.008);gg.gain.exponentialRampToValueAtTime(.0001,t+d)}const n=G(0,g);N(t,.05,F('bandpass',1800,1.2,n));perc(n,t,.06,.05);send(g,.5)}
function hoof(v){if(!AC)return;const t=now(),g=G(0,busS);N(t,.05,F('bandpass',900+Math.random()*500,3,g));perc(g,t,.09,.045);const g2=G(0,busS),o=O('sine',120,t,t+.08,g2);o.frequency.exponentialRampToValueAtTime(60,t+.07);perc(g2,t,.12,.07)}
function siren(on,mode){if(!AC)return;if(JOS){setT(L.sirG.gain,0,.05);if(on&&!gongT){gong(1);gongT=setInterval(()=>gong(mode!=='yelp'),mode==='yelp'?650:1500)}else if(!on&&gongT){clearInterval(gongT);gongT=null}return}setT(L.sirG.gain,on?.13:0,.08);setT(L.lfo.frequency,mode==='yelp'?3.4:.42,.2);setT(L.lfoG.gain,mode==='yelp'?300:380,.2)}
function engine(spd,thr,on){if(!AC)return;if(JOS){setT(L.engG.gain,0,.1);const v=Math.abs(spd||0);if(on&&v>6){const per=Math.max(.11,.42-v/420),tt=now();if(!hoofN||tt>=hoofN){hoof(v);hoofN=tt+per*(hoofN&&((tt*10|0)%2)?.55:1)}}else hoofN=0;return}const v=Math.abs(spd||0),gear=Math.min(4,Math.floor(v/58)),rpm=on?(42+(v-gear*58)*1.15+gear*9+thr*14):0;
 setT(L.e1.frequency,Math.max(30,rpm),.06);setT(L.e2.frequency,Math.max(15,rpm/2),.06);setT(L.engLP.frequency,260+v*3+thr*500,.08);setT(L.engG.gain,on?.05+thr*.05+v/240*.03:0,.1)}
function skid(a){if(!AC)return;setT(L.skG.gain,Math.max(0,Math.min(1,a))*.09,.05)}
function setAmb(mode,night,weather){amb={mode,night:!!night,weather:weather||'맑음'};if(!AC)return;
 setT(L.cityG.gain,mode==='city'?(night?.28:.42):0,.6);setT(L.offG.gain,mode==='station'?.22:0,.6);setT(L.rainG.gain,(mode!=='off'&&weather==='비')?(mode==='city'?.12:.06):0,.8)}
function npcSiren(k,vr,kind){if(!AC||!L.nsG)return;if(!k||JOS){setT(L.nsG.gain,0,.2);return}const sc=Math.max(.75,Math.min(1.3,900/(900-Math.max(-500,Math.min(500,vr||0))))),ct=1200*Math.log2(sc);setT(L.ns.detune,ct,.08);setT(L.ns2.detune,ct-18,.08);setT(L.nlfo.frequency,kind==='amb'?2.8:kind==='fire'?.32:.5,.3);setT(L.nsG.gain,.11*k*k,.15)}
function rotor(k){if(!AC||!L.roG)return;setT(L.roG.gain,k?.35:0,.3)}
function crowd(k){if(!AC||!L.crG)return;setT(L.crG.gain,Math.max(0,Math.min(1,k))*.09,.6)}
function stopLoops(){if(!AC)return;siren(false);engine(0,0,false);skid(0);npcSiren(0);crowd(0);rotor(0)}
function ambEvents(){
 ambT-=.05;if(ambT>0||amb.mode==='off')return;ambT=1+Math.random()*3;const t=now();
 if(amb.mode==='city'&&!amb.night&&amb.weather!=='비'&&Math.random()<.5){for(let i=0;i<3;i++){const s=t+i*.13,g=G(0,busA),o=O('sine',3200+Math.random()*900,s,s+.1,g);o.frequency.exponentialRampToValueAtTime(4600,s+.07);perc(g,s,.05,.08)}}
 if(amb.mode==='city'&&amb.night&&Math.random()<.55){const s=t,g=G(0,busA),am=G(0,g);O('sine',4700,s,s+.5,am);const l=AC.createOscillator();l.frequency.value=32;l.connect(G(.5,am.gain));l.start(s);l.stop(s+.5);am.gain.value=.5;env(g,s,.02,.03,.4,.05)}
 if(amb.mode==='city'&&Math.random()<.12){const g=G(0,busA),lp=F('lowpass',900,1,g);O('square',Math.random()<.5?370:415,t,t+.35,lp);env(g,t,.01,.018,.25,.08);send(g,.6)}
 if(amb.mode==='city'&&amb.night&&Math.random()<.08){const g=G(0,busA),bp=F('bandpass',1000,1,g),o=O('sawtooth',700,t,t+3,bp);for(let i=0;i<3;i++){o.frequency.linearRampToValueAtTime(1250,t+i+.5);o.frequency.linearRampToValueAtTime(700,t+i+1)}env(g,t,.6,.012,1.6,.8);send(g,.9)}
 if(amb.mode==='station'&&Math.random()<.6){const n=4+Math.floor(Math.random()*8);for(let i=0;i<n;i++){const s=t+i*(.07+Math.random()*.06),g=G(0,busA);N(s,.02,F('bandpass',2500+Math.random()*1500,2,g));perc(g,s,.05,.02)}}
 if(amb.mode==='station'&&Math.random()<.16){const s=t+Math.random()*.3;for(let r=0;r<2;r++){const rs=s+r*.5,g=G(0,busA),am=G(.5,g);O('square',880,rs,rs+.35,F('lowpass',2600,1,am));O('square',1100,rs,rs+.35,F('lowpass',2600,1,am));const lf=AC.createOscillator();lf.frequency.value=18;lf.connect(G(.5,am.gain));lf.start(rs);lf.stop(rs+.36);env(g,rs,.005,.016,.3,.03);send(g,.7)}}
 if(amb.mode==='station'&&Math.random()<.3){const n=3+Math.floor(Math.random()*6),ps=.42+Math.random()*.1;for(let i=0;i<n;i++){const s=t+i*ps,g=G(0,busA);N(s,.06,F('lowpass',500,1,g));perc(g,s,.05,.06)}}
 if(amb.mode==='station'&&Math.random()<.07){const g=G(0,busA);N(t,1.4,F('bandpass',1800,3,g));g.gain.setValueAtTime(0,t);for(let i=0;i<10;i++){g.gain.setValueAtTime(.02,t+i*.13);g.gain.setValueAtTime(.004,t+i*.13+.07)}g.gain.linearRampToValueAtTime(0,t+1.4)}
 if(amb.mode==='station'&&Math.random()<.05){const g=G(0,busA),o=O('sine',1046,t,t+.5,g);O('sine',784,t+.32,t+1,g);env(g,t,.01,.03,.9,.1);send(g,.9)}
 if(amb.mode==='station'&&Math.random()<.12){const s=t,g=G(0,busA),f=F('bandpass',2200,1.5,g);N(s,.35,f);env(g,s,.01,.012,.3,.03);const v=G(0,busA);for(let i=0;i<4;i++){const vs=s+.05+i*.07,o=O('sawtooth',180+Math.random()*90,vs,vs+.06,F('bandpass',900+Math.random()*700,4,v))}env(v,s+.05,.01,.02,.25,.04)}
 if(amb.mode==='city'&&Math.random()<.08){const g=G(0,busA);for(let i=0;i<2;i++){const s=t+i*.18,o=O('sine',2900,s,s+.25,g);O('sine',3550,s,s+.25,g)}env(g,t,.003,.025,.4,.1)}
 if(amb.mode==='city'&&Math.random()<.06){const g=G(0,busA),hp=F('bandpass',3500,.8,g);N(t,.9,hp);env(g,t,.05,.03,.6,.25)}
 if(amb.mode==='station'&&Math.random()<.06){const s=t,g=G(0,busA),am=G(.5,g);O('sine',1300,s,s+.4,am);O('sine',1650,s,s+.4,am);env(g,s,.01,.02,.35,.04);send(g,.8)}
}
/* ---------- 무전 교신 (무전기 필터 + 음성/가블) ---------- */
let rq=[],rBusy=false;
const VOW=[[730,1090],[530,1840],[270,2290],[570,840],[300,870],[440,1020]];
// 한글 모음 21개 → 포먼트(F1,F2), 반모음(y/w) 여부
const HV=[[730,1090,0],[640,1700,0],[730,1090,1],[640,1700,1],[580,880,0],[500,1850,0],[580,880,1],[500,1850,1],[450,800,0],[730,1090,2],[640,1700,2],[480,1750,2],[450,800,1],[320,850,0],[580,880,2],[500,1850,2],[300,2100,2],[320,850,1],[360,1400,0],[330,1900,0],[280,2300,0]];
const STOP=new Set([0,1,3,4,7,8,15,16,17]),FRIC={9:4200,10:4600,12:2600,13:2800,14:2700,18:1300},NAS=new Set([2,6]);
function syllables(text){const out=[];for(const ch of text){const c=ch.charCodeAt(0);
  if(c>=0xAC00&&c<=0xD7A3){const s=c-0xAC00;out.push({L:(s/588)|0,V:((s%588)/28)|0,T:s%28})}
  else if(/[aeiouy]/i.test(ch)){const m={a:0,e:5,i:20,o:8,u:13,y:20}[ch.toLowerCase()];const p=out[out.length-1];if(p&&p.eng&&p.open){p.V=m;p.open=false}else out.push({L:11,V:m,T:0,eng:1})}
  else if(/[bcdfghjklmnpqrstvwxz]/i.test(ch)){const k=ch.toLowerCase(),L={b:7,p:17,d:3,t:16,g:0,k:15,c:15,q:15,s:9,z:12,j:12,f:18,h:18,v:7,m:6,n:2,l:5,r:5,w:11,x:9}[k];const p=out[out.length-1];if(p&&p.eng&&!p.open&&p.V!==undefined&&Math.random()<.35)p.T=1;else out.push({L,V:undefined,T:0,eng:1,open:true})}
  else if(/[\s]/.test(ch))out.push({gap:.045});else if(/[,.?!·…]/.test(ch))out.push({gap:ch==='?'?.2:.22,q:ch==='?'})}
 return out.filter(x=>x.gap||x.V!==undefined)}
let rBus=null;
function radioBus(){if(rBus)return rBus;
 const hp=F('highpass',420,.9,null),pre=G(2.2,null),sh=AC.createWaveShaper(),c=new Float32Array(512);for(let i=0;i<512;i++){const x=i/256-1;c[i]=Math.tanh(x*4)*.9+Math.round(x*12)/12*.1}sh.curve=c;
 const lp=F('lowpass',2700,1.2,null),pk=F('peaking',1800,1.5,null);pk.gain.value=6;const cmp=AC.createDynamicsCompressor();cmp.threshold.value=-30;cmp.ratio.value=10;cmp.attack.value=.002;cmp.release.value=.08;
 const lp2=F('lowpass',3400,.9,null),fr=G(1,null),fo=AC.createOscillator();fo.type='square';fo.frequency.value=50;const fd=G(.09,fr.gain);fo.connect(fd);fo.start();
 hp.connect(pre);pre.connect(sh);sh.connect(pk);pk.connect(lp);lp.connect(lp2);lp2.connect(fr);fr.connect(cmp);cmp.connect(G(.75,busS));rBus=hp;vBus=G(1,hp);return rBus}
let vBus=null;
/* 디지털 TRS 무전 현실감: 키업·통화허가음·종료음·코덱 깨짐·배경음 */
function keyUp(t){const n=G(0,radioBus());N(t,.03,F('bandpass',3000,.8,n));perc(n,t,.5,.028);const k=G(0,radioBus()),o=O('sine',140,t,t+.05,k);o.frequency.exponentialRampToValueAtTime(60,t+.045);perc(k,t,.7,.045)}
function permit(t){const g=G(0,radioBus());O('sine',1200,t,t+.075,g);env(g,t,.004,.22,.06,.01)}
function alertTone(t){for(let i=0;i<3;i++){const s=t+i*.2,g=G(0,radioBus());O('square',1050,s,s+.13,g);O('square',1400,s,s+.13,g);env(g,s,.005,.18,.11,.01)}return .62}
function dekey(t,disp){if(disp){const g=G(0,radioBus());O('sine',1000,t,t+.06,g);O('sine',1500,t+.07,t+.13,g);env(g,t,.004,.2,.11,.015)}else{const n=G(0,radioBus());N(t,.045,F('bandpass',2600,.7,n));perc(n,t,.3,.045)}}
function warble(t){const g=G(0,radioBus());let f=400+Math.random()*1600;const o=O('sine',f,t,t+.1,g);for(let i=1;i<5;i++)o.frequency.setValueAtTime(350+Math.random()*1900,t+i*.02);env(g,t,.002,.16,.07,.01);if(vBus){vBus.gain.setValueAtTime(1,t);vBus.gain.setValueAtTime(.05,t+.002);vBus.gain.setValueAtTime(1,t+.07+Math.random()*.05)}}
function errs(t,dur,p){const n=Math.floor(dur/.9);for(let i=0;i<n;i++)if(Math.random()<p)warble(t+.2+Math.random()*Math.max(.1,dur-.3))}
function backg(t,dur,disp,urg){const end=t+dur+.1;
 if(disp){const g=G(0,radioBus());N(t,dur+.1,F('lowpass',500,.7,g));env(g,t,.05,.05,dur-.05,.05);if(Math.random()<.4){const s=t+Math.random()*dur,r=G(0,radioBus());O('sine',1400,s,s+.25,r);O('sine',1700,s,s+.25,r);env(r,s,.01,.035,.2,.03)}return}
 if(urg){const g=G(0,radioBus()),o=O('sawtooth',700,t,end,F('lowpass',1600,1,g));for(let k=t;k<end;k+=1.4){o.frequency.linearRampToValueAtTime(1350,k+.7);o.frequency.linearRampToValueAtTime(700,k+1.4)}env(g,t,.1,.075,dur-.1,.1);
  const e=G(0,radioBus());N(t,dur+.1,F('lowpass',300,1,e));env(e,t,.05,.22,dur-.05,.05)}
 else{const e=G(0,radioBus()),o=O('sawtooth',48+Math.random()*10,t,end,F('lowpass',220,1,e));void o;env(e,t,.05,.1,dur-.05,.05);const w=G(0,radioBus());N(t,dur+.1,F('bandpass',600,.5,w));env(w,t,.05,.05,dur-.05,.05)}}
function squelch(t,len,v){const g=G(0,busS),bp=F('bandpass',2400,1.2,g);N(t,len,bp);perc(g,t,v||.14,len)}
function kerchunk(t){const g=G(0,radioBus()),o=O('sine',90,t,t+.08,g);o.frequency.exponentialRampToValueAtTime(40,t+.07);perc(g,t,.9,.07);const n=G(0,radioBus());N(t,.03,F('highpass',2000,1,n));perc(n,t,.6,.03)}
function roger(t){const g=G(0,radioBus());O('square',1850,t,t+.045,g);O('square',1350,t+.05,t+.1,g);env(g,t,.003,.25,.09,.01);squelch(t+.12,.16,.16)}
function speak(t0,text){radioBus();const out=vBus,syl=syllables(text);let t=t0;const base=/^(상황실|Dispatch|Control)/.test(text)?112:126+((text.charCodeAt(2)||0)%5)*9;const n=syl.filter(x=>!x.gap).length||1;let k=0;
 for(const s of syl){if(s.gap){t+=s.gap;continue}
  const prog=k++/n,f0=(base-prog*24)*(1+(Math.random()-.5)*.06),dur=.1+Math.random()*.045;
  if(STOP.has(s.L)){const b=G(0,out);N(t,.025,F('bandpass',s.L>=15?2200:1500,1.2,b));perc(b,t,.5,.022);t+=.03}
  else if(FRIC[s.L]){const f=G(0,out);N(t,.07,F('bandpass',FRIC[s.L],2,f));env(f,t,.01,.35,.04,.02);t+=.06}
  const v=HV[s.V]||HV[0],g=G(0,out),src=AC.createOscillator();src.type='sawtooth';src.frequency.setValueAtTime(f0*1.04,t);src.frequency.linearRampToValueAtTime(f0*.96,t+dur);
  const vib=AC.createOscillator(),vg=G(f0*.015,src.frequency);vib.frequency.value=6;vib.connect(vg);vib.start(t);vib.stop(t+dur+.05);
  const f1=F('bandpass',v[0],7,g),f2=F('bandpass',v[1],9,g),f3=F('bandpass',2600,10,g),nas=NAS.has(s.L)||s.T===4||s.T===16||s.T===21;
  if(v[2]){f2.frequency.setValueAtTime(v[2]===1?2200:700,t);f2.frequency.linearRampToValueAtTime(v[1],t+dur*.45)}
  src.connect(f1);src.connect(f2);const g3=G(.35,f3);src.connect(g3);src.start(t);src.stop(t+dur+.06);
  env(g,t,nas?.025:.012,1.3,dur*.6,s.T?.03:.05);
  if(nas){const m=G(0,out);const o=O('sine',f0,t,t+dur*.4,F('lowpass',300,1,m));env(m,t,.005,.5,dur*.25,.03)}
  if(s.T&&!nas){t+=.025}
  t+=dur+(Math.random()<.08?.06:.008)}
 return t-t0}
function dropouts(t,dur){const g=rBus.gain||null;void g;const n=Math.floor(dur/1.2);for(let i=0;i<n;i++){if(Math.random()<.35){const s=t+Math.random()*dur,cr=G(0,busS);N(s,.06,F('highpass',1500,1,cr));perc(cr,s,.18,.06)}}}
function garble(t,n,text){return speak(t,text||'가나다라마바사'.slice(0,n))}
function bed(t,dur){const g=G(0,busS),bp=F('bandpass',1700,.6,g);N(t,dur+.15,bp);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.035,t+.04);g.gain.setValueAtTime(.035,t+dur);g.gain.linearRampToValueAtTime(.0001,t+dur+.1);const w=G(0,busS);if(Math.random()<.3){O('sine',2900+Math.random()*400,t,t+dur,w);env(w,t,.2,.006,dur-.3,.1)}dropouts(t,dur)}
function radioVoice(text,tts,cb){if(!AC)return;rq.push([text,tts,cb]);if(rq.length>3)rq.splice(0,rq.length-3);if(!rBusy)nextRadio()}
function nextRadio(){const it=rq.shift();if(!it){rBusy=false;return}rBusy=true;const [text,tts,cb]=it;let t=now();
 const disp=/^(상황실|Dispatch|Control|112)/.test(text),urg=/긴급|도주|추격|흉기|총기|발포|지원 요청|부상|Emergency|pursuit|shots|weapon|backup|officer down/i.test(text)||window.RKIND==='bad';window.RKIND=null;
 if(disp&&urg)t+=alertTone(t);keyUp(t);if(!disp)permit(t+.05);const lag=disp?.12:.22;
 const fin=dur=>{const e=now()+(dur||0);dekey(e,disp);setTimeout(()=>{if(cb)try{cb()}catch(_){}nextRadio()},(dur||0)*1000+380+Math.random()*350)};
 const ss=window.speechSynthesis;
 if(tts&&ss&&typeof SpeechSynthesisUtterance!=='undefined'){try{const u=new SpeechSynthesisUtterance(text);const en=(window.RLANG||document.documentElement.lang)==='en';u.lang=en?'en-US':'ko-KR';u.rate=disp?1.08:(urg?1.32:1.2);u.pitch=disp?.8:.88+((text.charCodeAt(2)||0)%5)*.06;u.volume=Math.min(1,vol.s*.95);
   const vs=ss.getVoices().filter(v=>(en?/^en/i:/ko/i).test(v.lang));if(vs.length)u.voice=vs[disp?0:Math.min(vs.length-1,1+((text.charCodeAt(2)||0)%Math.max(1,vs.length-1)))];
   const est=Math.min(9,text.length*.095+.4);bed(t+lag,est);backg(t+lag,est,disp,urg);errs(t+lag,est,urg?.35:.18);let done=false;const end=()=>{if(done)return;done=true;fin(0)};u.onend=end;u.onerror=()=>{if(!done){done=true;const d=speak(now(),text);bed(now(),d);backg(now(),d,disp,urg);setTimeout(()=>fin(0),d*1000)}};
   setTimeout(()=>ss.speak(u),lag*1000+40);setTimeout(end,(est+3)*1000);return}catch(e){}}
 const d=speak(t+lag+.04,text);bed(t+lag,d+.1);backg(t+lag,d,disp,urg);errs(t+lag,d,urg?.35:.18);setTimeout(()=>fin(0),(d+lag+.08)*1000);
}
function tick(){if(!AC)return;music();ambEvents()}
/* 순찰차 확성기(PA): 삐옥 삐옥 + 방송 */
function paSay(text){if(!AC)return;const t=now();
 for(let k=0;k<2;k++){const s0=t+k*.34,g=G(0,busS),o=O('square',650,s0,s0+.3,F('bandpass',1300,1.2,g));o.frequency.exponentialRampToValueAtTime(1700,s0+.22);o.frequency.exponentialRampToValueAtTime(900,s0+.3);env(g,s0,.01,.22*vol.s,.26,.03)}
 const ss=window.speechSynthesis;const en=(window.RLANG||document.documentElement.lang)==='en';
 if(ss&&typeof SpeechSynthesisUtterance!=='undefined'){try{setTimeout(()=>{const u=new SpeechSynthesisUtterance(text);u.lang=en?'en-US':'ko-KR';u.rate=1.08;u.pitch=.85;u.volume=Math.min(1,vol.s);const vs=ss.getVoices().filter(v=>(en?/^en/i:/ko/i).test(v.lang));if(vs.length)u.voice=vs[0];ss.speak(u)},720);
  const g=G(0,busS);N(t+.7,1.6,F('bandpass',1500,.6,g));env(g,t+.7,.05,.03*vol.s,1.4,.1);return}catch(e){}}
 const d=speak(t+.75,text);void d}
document.addEventListener('visibilitychange',()=>{try{if(!AC)return;if(document.hidden)AC.suspend();else AC.resume()}catch(e){}});
window.SND={rotor,npcSiren,crowd,paSay,radioVoice,init,setVol,sfx,track:n=>{if(TR[n])want=n},siren,engine,skid,amb:setAmb,stopLoops,get ready(){return !!AC},_TR:TR};
}
