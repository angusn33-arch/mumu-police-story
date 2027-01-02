/* 무무 경찰청 스토리 — 현장 근무 모드 (탑다운 자유 순찰) */
{
const M=window.MUMU;
const $=i=>document.getElementById(i);
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(v,a,b)=>v<a?a:v>b?b:v;
const fmt=n=>Math.round(n).toLocaleString('ko-KR'),esc=M.esc,sh=M.sh;
const JOS=!!window.JOS;
const REVN={tax:'세수 출동 예산',fine:'벌금·범칙금',dirty:'검은돈'};
function earnF(k,n){n=Math.round(n||0);if(!n)return;M.earn(n);if(n<0)return;FS.rev=FS.rev||{tax:0,fine:0,dirty:0};FS.rev[k]=(FS.rev[k]||0)+n;
 (FS.coins=FS.coins||[]).push({x:PL.x,y:PL.y-30,t:FS.t,txt:(k==='fine'?'🧾 +':k==='dirty'?'💸 +':'💰 +')+fmt(n),c:k==='fine'?'#7fe08a':k==='dirty'?'#ff8a8a':'#ffd23a'});
 if(k!=='dirty'&&window.SND)M.sfx('cash')}
const S=()=>M.S();const OLC=new WeakMap();
const IW=i=>i.dw||i.width,IH=i=>i.dh||i.height,MS=(...a)=>outl(M.sprite(...a));
const CSCALE=1.4,TS=16,BP=28,NB=11,BW=BP*TS,CT=NB*BP+10,EXT=36,MT=CT+EXT,MPX=MT*TS,CPX=CT*TS;
const RG=(()=>{try{const r=JSON.parse(localStorage.getItem('mumu_region')||'null');return r&&window.KR&&KR[r.sido]&&KR[r.sido][r.sgg]?r:null}catch(e){return null}})();
const COASTG=['\uC548\uC0B0\uC2DC','\uC2DC\uD765\uC2DC','\uD654\uC131\uC2DC','\uD3C9\uD0DD\uC2DC','\uAE40\uD3EC\uC2DC','\uAC15\uB989\uC2DC','\uB3D9\uD574\uC2DC','\uC0BC\uCC99\uC2DC','\uC18D\uCD08\uC2DC','\uACE0\uC131\uAD70','\uC591\uC591\uAD70','\uB2F9\uC9C4\uC2DC','\uC11C\uC0B0\uC2DC','\uD0DC\uC548\uAD70','\uBCF4\uB839\uC2DC','\uC11C\uCC9C\uAD70','\uD64D\uC131\uAD70','\uAD70\uC0B0\uC2DC','\uBD80\uC548\uAD70','\uACE0\uCC3D\uAD70','\uAE40\uC81C\uC2DC','\uBAA9\uD3EC\uC2DC','\uC5EC\uC218\uC2DC','\uC21C\uCC9C\uC2DC','\uAD11\uC591\uC2DC','\uACE0\uD765\uAD70','\uBCF4\uC131\uAD70','\uC7A5\uD765\uAD70','\uAC15\uC9C4\uAD70','\uD574\uB0A8\uAD70','\uC644\uB3C4\uAD70','\uC9C4\uB3C4\uAD70','\uC2E0\uC548\uAD70','\uBB34\uC548\uAD70','\uC601\uAD11\uAD70','\uD568\uD3C9\uAD70','\uD3EC\uD56D\uC2DC','\uACBD\uC8FC\uC2DC','\uC601\uB355\uAD70','\uC6B8\uC9C4\uAD70','\uC6B8\uB989\uAD70','\uCC3D\uC6D0\uC2DC','\uD1B5\uC601\uC2DC','\uC0AC\uCC9C\uC2DC','\uAC70\uC81C\uC2DC','\uB0A8\uD574\uAD70','\uD558\uB3D9\uAD70'];
const COAST=!RG||['\uBD80\uC0B0\uAD11\uC5ED\uC2DC','\uC778\uCC9C\uAD11\uC5ED\uC2DC','\uC6B8\uC0B0\uAD11\uC5ED\uC2DC','\uC81C\uC8FC\uD2B9\uBCC4\uC790\uCE58\uB3C4'].includes(RG.sido)||COASTG.some(g=>RG.sgg.startsWith(g));
const DV=[[1,0],[0,1],[-1,0],[0,-1]],DA=[Math.PI/2,Math.PI,-Math.PI/2,0];
function mul(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R=mul(20261218),rr=(a,b)=>a+R()*(b-a),rp=a=>a[Math.floor(R()*a.length)];
const DMAP=['HHKCCDDAAHO','HHSCCDDAAHL','HPPZCNNAMCN','HPQXJNNACCU','HHPWCNTTFHH','IHHSCCTTHPH','IIHHCBPTHPS','IIIHHPPTHCY','IIHFHHKHCHK','IIPPHHCHHGL','RRRRRRVRRRR'];
const DK={Z:'station',L:'park',O:'park',R:'park',U:'park',Y:'park',W:'swat',Q:'phosp',J:'jail',G:'acad',F:'fire',M:'hosp',H:'home',C:'comm',D:'dept',A:'airport',S:'subway',V:'rail',P:'park',B:'bank',N:'night',X:'station',K:'school',T:'tour',I:'ind'};
const dname=id=>id==='jail'?(CTRY()==='us'?'무무 카운티 구치소':'무무 구치소'):id==='station'?(CTRY()==='us'?'무무시 경찰국':'무무 경찰서'):id==='acad'?(CTRY()==='us'?'경찰 아카데미':'경찰 훈련소'):id==='fire'?'119 안전센터':id==='hosp'?'무무 대학병원':id==='phosp'?'무무 경찰병원':id==='swat'?'경찰특공대':id==='rail'?'무무 기차역':id==='coast'?'해양경찰 파출소':((S().dist.find(d=>d.id===id)||{}).n||id);
const distAt=(x,y)=>DK[DMAP[clamp(Math.floor(y/BW),0,NB-1)][clamp(Math.floor(x/BW),0,NB-1)]];
const M2KM=0.68,PX2M=.19;

/* ---------- 국가 모드(대한민국·미국) · 무전 언어(한국어·영어) ---------- */
const UIL=document.documentElement.lang==='en'?'en':'ko';
function CTRY(){const s=S();return (s&&s.set&&s.set.country)||'kr'}
function RL(){const r=S().set&&S().set.rlang;return r==='ko'||r==='en'?r:(CTRY()==='us'?'en':UIL)}
let RXK=null,MK=null,RXE=null,ME=null;
function rdInit(){if(RXK||!window.RDICT)return;MK=new Map(RDICT);ME=new Map();const ek=[];for(const [k,v] of RDICT){if(v.length>=4&&!ME.has(v)){ME.set(v,k);ek.push(v)}}
 const es=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');RXK=new RegExp(RDICT.map(q=>es(q[0])).join('|'),'g');ek.sort((a,b)=>b.length-a.length);RXE=new RegExp(ek.map(es).join('|'),'g')}
const RI='g kk n d tt r m b pp s ss  j jj ch k t p h'.split(' '),RV='a ae ya yae eo e yeo ye o wa wae oe yo u wo we wi yu eu ui i'.split(' '),RF=' k k ks n nj nh t l lk lm lb ls lt lp lh m p ps t t ng t t k t p t'.split(' ');
function roman(t){return t.replace(/[\uAC00-\uD7A3]+/g,w=>{let o='';for(const ch of w){const q=ch.charCodeAt(0)-0xAC00;o+=RI[(q/588)|0]+RV[((q%588)/28)|0]+RF[q%28]}return o.charAt(0).toUpperCase()+o.slice(1)})}
function trTo(t,to){rdInit();if(!RXK)return t;if(to==='en'){t=t.replace(RXK,m=>MK.get(m)||m);return roman(t)}return t.replace(RXE,m=>ME.get(m)||m)}
const USR={ko:[[/\ubb34\ubb34 \uc9c0\uad6c\ub300/g,'\ubb34\ubb34 \uc21c\ucc30\uacfc'],[/\uc9c0\uad6c\ub300\uc7a5/g,'\ub2f9\uc9c1 \uc9c0\ud718\uad00'],[/\ud615\uc0ac\uacfc\uc7a5/g,'\uc218\uc0ac\uacfc\uc7a5'],[/\uacbd\ucc30\uc11c\uc7a5/g,'\uad00\ud560\uc11c\uc7a5'],[/\uad6d\uac00\uc218\uc0ac\ubcf8\ubd80\uc7a5/g,'FBI \ud569\ub3d9\uc218\uc0ac \ucc45\uc784\uc790'],[/\uad6d\uac00\uc218\uc0ac\ubcf8\ubd80/g,'FBI \ud569\ub3d9\uc218\uc0ac\ubcf8\ubd80'],[/\uacbd\ucc30\uccad\uc7a5/g,'\uacbd\ucc30\uad6d\uc7a5'],[/\uad6d\uacfc\uc218/g,'\uc8fc \ubc94\uc8c4\uc5f0\uad6c\uc18c'],[/\uad6d\ub9bd\uacfc\ud559\uc218\uc0ac\uc5f0\uad6c\uc6d0/g,'\uc8fc \ubc94\uc8c4\uc5f0\uad6c\uc18c'],[/\uacfc\ud559\uc218\uc0ac\ub300/g,'\uacfc\ud559\uc218\uc0ac\uacfc(SID)'],[/\ub300\ud1b5\ub839/g,'\uc2dc\uc7a5'],[/112/g,'911'],[/119 \uc0c1\ud669\uc2e4/g,'911 \ub514\uc2a4\ud328\uce58'],[/119 \uad6c\uae09\ub300/g,'EMS \uad6c\uae09\ub300'],[/119 \ud38c\ud504\ucc28/g,'\uc18c\ubc29\uad6d \ud38c\ud504\ucc28'],[/119/g,'911'],[/\uc0c1\ud669\uc2e4/g,'\ub514\uc2a4\ud328\uce58'],[/\ubb34\ubb34 1\ud638/g,'1-\uc544\ub2f4-12'],[/\ubb34\ubb34 \uacbd\ucc30\uc11c/g,'\ubb34\ubb34\uc2dc \uacbd\ucc30\uad6d'],[/(\d+)\ub9cc \uc6d0/g,(m,n)=>'$'+n*25]],
 en:[[/precinct commander/gi,'Watch Commander'],[/Commissioner General/g,'Chief of Police'],[/National Investigation HQ/g,'FBI joint task force'],[/National Forensic Service/g,'state crime lab'],[/\bNFS\b/g,'crime lab'],[/\bKCSI\b/g,'SID'],[/President/g,'Mayor'],[/\b112\b/g,'911'],[/\b119 (control|dispatch)/gi,'911 dispatch'],[/\b119 ambulance/gi,'EMS'],[/\b119\b/g,'911'],[/Mumu 1\b/g,'1-Adam-12'],[/Mumu Station/g,'Mumu PD'],[/Dispatch copies\./g,'10-4, dispatch copies.'],[/\bresponding\b/gi,'responding Code 3'],[/([\d,]+) won/g,(m,n)=>'$'+Math.max(1,Math.round(+n.replace(/,/g,'')/1300))]]};
function usx(t,l){if(CTRY()!=='us'||!t)return t;for(const [a,b] of USR[l])t=t.replace(a,b);return t}
function LOCR(t){if(!t)return t;const l=RL();if(l!==UIL)t=trTo(t,l);return usx(t,l)}
const PRANK_US=['경관 I','경관 II','경관 III','경사 I','경사 II','경위','경감','지휘관','부국장','국장보','경찰국장'];
const PTITLE_US=['순찰 경관','순찰 경관','선임 경관 (현장 교관)','순찰 감독관','순찰 감독관','당직 지휘관','관할서장','지역 지휘관','부국장','국장보','경찰국장'];
const POSTN_US={patrol:'순찰과 (Patrol)',mobile:'메트로 순찰대',traffic:'교통과 (모터 단속)',women:'가정폭력·청소년과',crime:'강도·살인과 (RHD)',cid:'주요 범죄과',csi:'과학수사과 (SID)',riot:'SWAT·메트로'};
const USFN=['James','Michael','Robert','David','Daniel','Chris','Kevin','Jose','Luis','Brian','Mary','Jennifer','Linda','Sarah','Jessica','Maria','Ashley','Emily'],USLN=['Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Rodriguez','Martinez','Lopez','Wilson','Anderson','Lee','Kim','Nguyen'];
const USQ=[['미국에서 혈중알코올농도 0.08% 이상으로 운전하면?',['DUI로 체포','경고 후 귀가','벌금만 부과']],['체포 후 신문 전 반드시 고지해야 하는 것은?',['미란다 권리 (묵비권·변호인)','차량 등록증','직장 주소']],['합리적 의심만으로 할 수 있는 것은?',['짧은 정지·몸수색(Terry Stop)','영장 없는 가택 수색','구금 48시간']],['무력 사용의 원칙은?',['위협 수준에 비례한 최소한의 무력','항상 최대 무력','무력 사용 금지']],['가정폭력 현장에서 가장 먼저 할 일은?',['당사자 분리·피해자 안전 확보','화해 권유','현장 철수']],['차량 추격을 중단해야 할 때는?',['시민 위험이 범인 검거 이익보다 클 때','절대 중단하지 않음','연료가 떨어졌을 때만']]];
/* ================= CITY ================= */
const TT=new Uint8Array(MT*MT),SOL=new Uint8Array(MT*MT),ti=(x,y)=>y*MT+x;
const rx=t=>t>=NB*BP?t-NB*BP:t%BP;
const isRoadT=(tx,ty)=>rx(tx)<10||rx(ty)<10;
const JAIL={x:0,y:0},PH={x:0,y:0},SWB={x:0,y:0},PLOT={x:0,y:0,w:0,h:0},PSPOT=[];const BLD=[],TREES=[],LAMPS=[],PLANES=[],FIREST=[],HOSP=[],ACAD=[];
for(let ty=0;ty<MT;ty++)for(let tx=0;tx<MT;tx++){
 if(isRoadT(tx,ty)){TT[ti(tx,ty)]=0;continue}
 const lx=tx%BP,ly=ty%BP;TT[ti(tx,ty)]=(lx===10||lx===11||lx===12||lx===25||lx===26||lx===27||ly===10||ly===11||ly===12||ly===25||ly===26||ly===27)?1:2;
}
/* ---------- outskirts: mountains, sea/lake, river ---------- */
const AMP={x0:CT+3,y0:(NB-3)*BP+2,w:32,h:2*BP+8},MTN=[],RIVT0=(NB-1)*BP+16,RIVT1=(NB-1)*BP+21,PIERS=[],MHT=new Float32Array(MT*MT);
function MH(tx,ty){let h=0;for(const p of MTN)h+=p.h*Math.exp(-((tx-p.x)**2+(ty-p.y)**2)/(2*p.s*p.s));return h}
(function(){const Rm=mul(RG?(RG.sgg.length*131+RG.sido.length*17+RG.sgg.charCodeAt(0)):777);
 const nm=['\uBC31\uC6B4\uC0B0','\uCCAD\uB8E1\uC0B0','\uAD6D\uC0AC\uBD09','\uB9E4\uBD09\uC0B0','\uC218\uB9AC\uC0B0','\uB9DD\uC6D4\uC0B0','\uAD00\uC74C\uC0B0','\uBD09\uD654\uC0B0','\uCC9C\uB9C8\uC0B0','\uC6A9\uB9C8\uC0B0','\uAC08\uBBF8\uBD09','\uBE44\uBD09\uC0B0'];let ni=(Rm()*nm.length)|0;
 for(let i=0;i<4;i++)MTN.push({x:CT+12+Rm()*16,y:18+i*44+Rm()*16,h:.8+Rm()*.45,s:8+Rm()*6,n:nm[(ni+i*5)%nm.length],m:Math.round(280+Rm()*720)});
 for(let ty=0;ty<MT;ty++)for(let tx=0;tx<MT;tx++){if(tx<CT&&ty<CT)continue;const i=ti(tx,ty),dx=tx-CT,dy=ty-CT;SOL[i]=0;
  if(dy<0){MHT[i]=MH(tx,ty);if(ty>=RIVT0&&ty<=RIVT1){if(dx>=2){TT[i]=5;SOL[i]=1}else TT[i]=1;continue}
   if(dx<2){TT[i]=2;continue}const h=MHT[i];if(h>1.02&&Rm()<.45){TT[i]=14;SOL[i]=1}else TT[i]=13;continue}
  if(dy<2){TT[i]=1;continue}if(dy<4){TT[i]=COAST?8:2;continue}TT[i]=5;SOL[i]=1}
 // amusement park area
 for(let ty=AMP.y0-1;ty<AMP.y0+AMP.h+1;ty++)for(let tx=CT+2;tx<AMP.x0+AMP.w+1;tx++){const i=ti(tx,ty);TT[i]=4;SOL[i]=0;MHT[i]=0}
 for(const [x,y,w,h] of [[13,14,7,3],[5,6,5,5],[22,7,7,3],[27,18,2,2],[21,52,5,1]])for(let j=0;j<h;j++)for(let i=0;i<w;i++)SOL[ti(AMP.x0+x+i,AMP.y0+y+j)]=1;
 // trails
 for(const p of MTN){let x=CT+1,y=Math.round(p.y/BP)*BP+5;const px=Math.round(p.x),py=Math.round(p.y);p.tr=[];let k=0;
  while((Math.abs(x-px)>0||Math.abs(y-py)>0)&&k++<400){if(Rm()<.62)x+=Math.sign(px-x);else y+=Math.sign(py-y)||(Rm()<.5?1:-1);y=clamp(y,1,CT-2);
   for(const [a,b2] of [[0,0],[1,0]]){const j=ti(x+a,y+b2);if(TT[j]===13||TT[j]===14||TT[j]===2){TT[j]=8;SOL[j]=0}}p.tr.push([x*TS+8,y*TS+8])}
  for(let j=-1;j<=1;j++)for(let a=-1;a<=1;a++){const q=ti(px+a,py+j);TT[q]=8;SOL[q]=0}}
 for(let ty=0;ty<CT;ty++)for(let tx=CT+2;tx<MT;tx++){const i=ti(tx,ty);if(TT[i]===13&&Rm()<.12+.26*Math.min(1,MHT[i]))TREES.push([tx*TS+8+rr(-4,4),ty*TS+8+rr(-4,4),rr(6,10)])}
 // piers
 for(const [px0,kind] of [[3*BP+17,'police'],[7*BP+17,COAST?'fish':'boat']]){for(let ty=CT+2;ty<CT+18;ty++)for(let tx=px0;tx<px0+3;tx++){const i=ti(tx,ty);TT[i]=11;SOL[i]=0}PIERS.push({x:px0*TS,y:(CT+2)*TS,w:3*TS,h:16*TS,kind})}
 const cg={x:(3*BP+22)*TS,y:(CT+1)*TS,w:7*TS,h:3*TS,H:3.2*1.35,col:'#eef1f6',roof:'#1f4fa0',kind:'coast',seed:Rm(),d:'coast'};BLD.push(cg);for(let j=0;j<3;j++)for(let i=0;i<7;i++)SOL[ti(3*BP+22+i,CT+1+j)]=1;
})();
function setT(bx,by,x,y,w,h,t){{const LS=1.5,x2=Math.round((x+w)*LS),y2=Math.round((y+h)*LS);x=Math.round(x*LS);y=Math.round(y*LS);w=x2-x;h=y2-y}for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){TT[ti(bx*BP+13+i,by*BP+13+j)]=t;if(t===5)SOL[ti(bx*BP+13+i,by*BP+13+j)]=1}}
function addB(bx,by,x,y,w,h,H,col,roof,kind){{const LS=1.5,x2=Math.round((x+w)*LS),y2=Math.round((y+h)*LS);x=Math.round(x*LS);y=Math.round(y*LS);w=x2-x;h=y2-y}
 for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)SOL[ti(bx*BP+13+i,by*BP+13+j)]=1;
 BLD.push({x:(bx*BP+13+x)*TS,y:(by*BP+13+y)*TS,w:w*TS,h:h*TS,H:H*1.35,col,roof,kind:kind||'',seed:R(),d:DK[DMAP[by][bx]]});
}
for(let by=0;by<NB;by++)for(let bx=0;bx<NB;bx++){
 const k=DMAP[by][bx];
 if(k==='H'){setT(bx,by,0,0,8,8,2);for(const [x,y] of [[0,0],[4,0],[0,4],[4,4]]){if(R()<.85)addB(bx,by,x+(R()<.5?0:1),y+(R()<.5?0:1),3,3,rr(1,2.4),'#e6dcc8',rp(['#b5523b','#7a4a3a','#4f6d4a','#5a5f7a','#a8743a','#c26a3c']),'house')}}
 if(k==='C'){setT(bx,by,0,0,8,8,4);addB(bx,by,0,0,4,8,rr(6,10),'#6f88aa',rp(['#56657a','#4a5566','#606a78']),'tower');addB(bx,by,5,0,3,rr(3,6)|0,rr(4,7),'#8c95a3','#6a7280','tower')}
 if(k==='D'){setT(bx,by,0,0,8,8,4);addB(bx,by,0,0,8,6,6.5,'#cdb88c','#a3916a','dept')}
 if(k==='A'){setT(bx,by,0,0,8,8,7);addB(bx,by,0,0,8,2,2,'#d9dde6','#9aa7bd','term');PLANES.push([(bx*BP+19)*TS,(by*BP+20)*TS])}
 if(k==='W'){setT(bx,by,0,0,8,8,3);addB(bx,by,0,0,6,3,4,'#3a3f4a','#1d2129','swat');addB(bx,by,6,0,2,5,2.5,'#4a4f5a','#262a33','swat');setT(bx,by,0,5,5,3,6);SWB.x=(bx*BP+18)*TS;SWB.y=(by*BP+22)*TS+8}
 if(k==='Q'){setT(bx,by,0,0,8,8,4);addB(bx,by,0,0,6,6,5,'#eef1f6','#dfe5ef','phosp');addB(bx,by,6,0,2,4,2,'#e2e7ef','#c9d1de','phosp');PH.x=(bx*BP+18)*TS;PH.y=(by*BP+22)*TS+8;HOSP.push([PH.x,PH.y])}
 if(k==='S'){setT(bx,by,0,0,8,8,4);addB(bx,by,3,3,2,2,1,'#2f8a5a','#256d48','subway')}
 if(k==='P'){setT(bx,by,0,0,8,8,2);setT(bx,by,2,2,4,3,5)}
 if(k==='Z'){setT(bx,by,0,0,8,8,12);addB(bx,by,7,3,1,2,1.6,'#e9edf5','#2f5bb7','police');PLOT.x=(bx*BP+13)*TS;PLOT.y=(by*BP+13)*TS;PLOT.w=12*TS;PLOT.h=12*TS;for(const row of [0,1])for(let i=0;i<11;i++)PSPOT.push([PLOT.x+i*TS+TS/2,PLOT.y+(row?10.5:1.5)*TS,row?0:Math.PI])}
 if(k==='L'){setT(bx,by,0,0,8,8,2);setT(bx,by,1,1,6,5,5);setT(bx,by,0,6,8,1,11);setT(bx,by,3,0,1,1,11);setT(bx,by,1,6,1,2,8)}
 if(k==='O'){setT(bx,by,0,0,8,8,10);setT(bx,by,3,0,2,8,8);setT(bx,by,0,4,8,1,8)}
 if(k==='V'){setT(bx,by,0,0,8,8,4);setT(bx,by,0,2,8,4,5);addB(bx,by,1,2,6,3,3.4,'#e4dccb','#34598a','rail')}
 if(k==='R'){setT(bx,by,0,0,8,8,2);setT(bx,by,0,1,8,1,8);setT(bx,by,0,2,8,4,5);setT(bx,by,0,6,8,1,8);setT(bx,by,0,7,8,1,11)}
 if(k==='U'){setT(bx,by,0,0,8,8,3);setT(bx,by,3,3,2,2,5);setT(bx,by,0,0,2,2,2);setT(bx,by,6,0,2,2,2);setT(bx,by,0,6,2,2,2);setT(bx,by,6,6,2,2,2)}
 if(k==='Y'){setT(bx,by,0,0,8,8,9);setT(bx,by,1,1,6,6,6)}
 if(k==='B'){setT(bx,by,0,0,8,8,4);addB(bx,by,1,1,6,4,4,'#e6dcc0','#b8a77a','bank')}
 if(k==='N'){setT(bx,by,0,0,8,8,4);addB(bx,by,0,0,3,4,3,'#6a5a7a','#7a3a8a','night');addB(bx,by,4,0,4,3,4,'#5a5a72','#a33a6a','night');addB(bx,by,0,5,4,3,2,'#6a6a78','#3a3a9a','night');addB(bx,by,5,4,3,4,3,'#705a6a','#9a3a5a','night')}
 if(k==='K'){setT(bx,by,0,0,8,8,6);addB(bx,by,0,0,8,3,3,'#e3c9a0','#9a6a4a','school')}
 if(k==='T'){setT(bx,by,0,0,8,8,4);addB(bx,by,1,1,6,4,2,'#c9a06a','#2f5a5a','palace');addB(bx,by,3,6,2,1,1,'#b0503a','#2f5a5a','palace')}
 if(k==='I'){setT(bx,by,0,0,8,8,3);addB(bx,by,0,0,5,5,3,'#9a9ea6','#7d828c','factory');addB(bx,by,6,0,2,6,2,'#a6a08a','#8a846a','factory')}
 if(k==='X'){setT(bx,by,0,0,8,8,3);addB(bx,by,0,0,8,3,3,'#e9edf5','#2f5bb7','police')}
 if(k==='J'){setT(bx,by,0,0,8,8,3);addB(bx,by,0,0,8,6,4,'#cfc8b8','#6f7580','prison');addB(bx,by,0,7,1,1,6,'#b8b0a0','#4a4f58','tower');addB(bx,by,7,7,1,1,6,'#b8b0a0','#4a4f58','tower');JAIL.x=(bx*BP+19)*TS;JAIL.y=(by*BP+22)*TS+8}
 if(k==='G'){setT(bx,by,0,0,8,8,3);addB(bx,by,0,0,8,3,3,'#d8dde6','#3a5a8a','academy');ACAD.push([(bx*BP+19)*TS,(by*BP+26)*TS]);for(let i=0;i<6;i++)setT(bx,by,1+i,5,1,3,6)}
 if(k==='F'){setT(bx,by,0,0,8,8,3);addB(bx,by,0,0,8,3,3,'#e9d8d0','#c8382c','fire');FIREST.push([(bx*BP+19)*TS,(by*BP+26)*TS])}
 if(k==='M'){setT(bx,by,0,0,8,8,4);addB(bx,by,0,0,6,5,7,'#f2f4f7','#d8dde6','hospital');addB(bx,by,6,0,2,3,2,'#e6e9ee','#c3c9d4','hospital');HOSP.push([(bx*BP+19)*TS,(by*BP+24)*TS])}
}
for(let ty=0;ty<MT;ty++)for(let tx=0;tx<MT;tx++){const t=TT[ti(tx,ty)];if(SOL[ti(tx,ty)])continue;
 const d=distAt(tx*TS,ty*TS);if((t===2&&R()<(d==='park'?.35:.12))||(t===10&&R()<.8)||(t===4&&R()<.06))TREES.push([tx*TS+8+rr(-3,3),ty*TS+8+rr(-3,3),rr(6,9)])}
for(let by=0;by<NB;by++)for(let bx=0;bx<NB;bx++)for(const [x,y] of [[136,136],[296,136],[136,296],[296,296],[224,136],[224,296],[136,224],[296,224]])LAMPS.push([bx*BW+x,by*BW+y]);
const STN={x:3*BW+208,y:3*BW+208,w:192,h:192};
const inStation=(x,y)=>x>STN.x-14&&x<STN.x+STN.w+14&&y>STN.y+60&&y<STN.y+STN.h+14;
function solid(x,y){if(x<0||y<0||x>=MPX||y>=MPX)return true;return SOL[ti(x>>4,y>>4)]===1}

/* ground prerender */
const G=document.createElement('canvas');G.width=G.height=MPX;
const MMc=document.createElement('canvas');MMc.width=MMc.height=MT;
(function(){
 const g=G.getContext('2d'),m=MMc.getContext('2d');
 const COL=['#2f3239','#bdb6a8','#3d7a45','#565a62','#b9b09f','#2d69a3','#bf8455','#474a52','#d9c38f','#b5553a','#2c5a32','#9a7046','#3a3d45','#4b7442','#8a867c'];
 const MMC=['#2a2c33','#8f8a82','#3f7546','#4a4d55','#a8a090','#2d69a3','#a8744a','#3e4148','#cdb882','#a04a32','#2a5530','#8a6440','#33363d','#3f6a3a','#77736b'];
 for(let ty=0;ty<MT;ty++)for(let tx=0;tx<MT;tx++){
  const t=TT[ti(tx,ty)],px=tx*TS,py=ty*TS;g.fillStyle=COL[t];g.fillRect(px,py,TS,TS);m.fillStyle=SOL[ti(tx,ty)]&&t!==5?'#c9c4ba':MMC[t];m.fillRect(tx,ty,1,1);
  if(t===0){const vx=rx(tx),vy=rx(ty),inV=vx<10,inH=vy<10;
   if(inV&&!inH){const cw=[10,11,12,25,26,27].includes(vy),md=vx===4||vx===5;
    if(cw){g.fillStyle='#d8d8d8';g.fillRect(px+2,py+2,4,12);g.fillRect(px+10,py+2,4,12)}
    else if(md){const nose=vy===13||vy===24;g.fillStyle='#8f8b82';g.fillRect(vx===4?px+2:px,py,14,TS);g.fillStyle=nose?'#e2c23a':'#4f8a46';g.fillRect(vx===4?px+4:px,py,12,TS);if(!nose&&ty%3===0){g.fillStyle='#2f6a34';g.fillRect(vx===4?px+8:px+2,py+4,6,6);g.fillStyle='#5aa050';g.fillRect(vx===4?px+9:px+3,py+5,3,3)}g.fillStyle='#e2c23a';g.fillRect(vx===4?px+1:px+14,py,1,TS)}
    else{if(vx===0||vx===9){g.fillStyle='#6b6e75';if(ty%2)g.fillRect(vx?px+14:px+1,py+2,1,10)}if((vx>=1&&vx<=3||vx>=7&&vx<=9)&&ty%2===0){g.fillStyle='#d4d6da';g.fillRect(px,py+3,1,10)}}}
   if(inH&&!inV){const cw=[10,11,12,25,26,27].includes(vx),md=vy===4||vy===5;
    if(cw){g.fillStyle='#d8d8d8';g.fillRect(px+2,py+2,12,4);g.fillRect(px+2,py+10,12,4)}
    else if(md){const nose=vx===13||vx===24;g.fillStyle='#8f8b82';g.fillRect(px,vy===4?py+2:py,TS,14);g.fillStyle=nose?'#e2c23a':'#4f8a46';g.fillRect(px,vy===4?py+4:py,TS,12);if(!nose&&tx%3===0){g.fillStyle='#2f6a34';g.fillRect(px+4,vy===4?py+8:py+2,6,6);g.fillStyle='#5aa050';g.fillRect(px+5,vy===4?py+9:py+3,3,3)}g.fillStyle='#e2c23a';g.fillRect(px,vy===4?py+1:py+14,TS,1)}
    else{if(vy===0||vy===9){g.fillStyle='#6b6e75';if(tx%2)g.fillRect(px+2,vy?py+14:py+1,10,1)}if((vy>=1&&vy<=3||vy>=7&&vy<=9)&&tx%2===0){g.fillStyle='#d4d6da';g.fillRect(px+3,py,10,1)}}}
   if(inH&&inV){g.fillStyle='#363940';if((tx+ty)%2)g.fillRect(px,py,TS,TS)}
  }
  if(t===1){g.fillStyle='#a49d90';g.fillRect(px,py,TS,1);g.fillRect(px,py,1,TS);g.fillRect(px+8,py,1,TS);
   g.fillStyle='#e4ded2';if(tx>0&&TT[ti(tx-1,ty)]===0)g.fillRect(px,py,3,TS);if(tx<MT-1&&TT[ti(tx+1,ty)]===0)g.fillRect(px+13,py,3,TS);if(ty>0&&TT[ti(tx,ty-1)]===0)g.fillRect(px,py,TS,3);if(ty<MT-1&&TT[ti(tx,ty+1)]===0)g.fillRect(px,py+13,TS,3);g.fillStyle='#55524c';if(tx>0&&TT[ti(tx-1,ty)]===0)g.fillRect(px,py,1,TS);if(tx<MT-1&&TT[ti(tx+1,ty)]===0)g.fillRect(px+15,py,1,TS);if(ty>0&&TT[ti(tx,ty-1)]===0)g.fillRect(px,py,TS,1);if(ty<MT-1&&TT[ti(tx,ty+1)]===0)g.fillRect(px,py+15,TS,1)}
  if(t===2){for(let i=0;i<6;i++){g.fillStyle=R()<.5?'#34703d':'#4a8a50';g.fillRect(px+(R()*15|0),py+(R()*15|0),1,2)}}
  if(t===3){g.fillStyle='#d8d8d8';g.fillRect(px,py+2,1,12)}
  if(t===12){const lx=tx%BP-13,ly=ty%BP-13;g.fillStyle='#e8e8e8';if(ly<=2||ly>=9){g.fillRect(px,py,1,TS)}if(ly===3)g.fillRect(px,py,TS,1);if(ly===9)g.fillRect(px,py,TS,1);if((ly===5||ly===6)&&lx%3===1){g.fillStyle='#d8d8d8';g.fillRect(px+4,py+7,8,2)}if(ly===0&&lx===0){g.fillStyle='#2f5bb7';g.fillRect(px+2,py+2,12,12);g.fillStyle='#fff';g.font='bold 10px sans-serif';g.fillText('P',px+5,py+12)}}
  if(t===8){for(let i=0;i<8;i++){g.fillStyle=R()<.5?'#c9b17a':'#e8d7a8';g.fillRect(px+(R()*15|0),py+(R()*15|0),1,1)}}
  if(t===9){g.fillStyle='rgba(255,255,255,.55)';if(ty%4===0)g.fillRect(px,py+8,TS,1);if(tx%4===0)g.fillRect(px+8,py,1,TS)}
  if(t===10){for(let i=0;i<10;i++){g.fillStyle=R()<.5?'#1f4a26':'#3a6a3a';g.fillRect(px+(R()*15|0),py+(R()*15|0),1,2)}}
  if(t===11){g.fillStyle='#7a5434';for(let i=0;i<4;i++)g.fillRect(px,py+i*4+3,TS,1);g.fillStyle='#b08458';g.fillRect(px,py,TS,1)}
  if(t===4){g.fillStyle='#ada492';if((tx+ty)%2)g.fillRect(px,py,8,8),g.fillRect(px+8,py+8,8,8)}
  if(t===5){g.fillStyle='#4a86bd';g.fillRect(px+3+(R()*6|0),py+5,5,1);g.fillRect(px+1+(R()*6|0),py+11,4,1)}
  if(t===6){g.fillStyle='#e8dcc8';if(tx%BP===13||tx%BP===24)g.fillRect(px+7,py,1,TS);if(ty%BP===18||ty%BP===24)g.fillRect(px,py+7,TS,1)}
  if(t===7){g.fillStyle='#d8b830';if(ty%BP===19)g.fillRect(px+2,py+7,8,2)}
 }
 for(const [x,y] of PLANES){g.fillStyle='#eef1f6';g.fillRect(x-3,y-26,6,52);g.fillRect(x-28,y-6,56,8);g.fillRect(x-10,y+18,20,4);g.fillStyle='#2f5bb7';g.fillRect(x-3,y-26,6,4)}
 for(const b of BLD){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(b.x+3,b.y+3,b.w,b.h)}

 // realism: asphalt texture, stop lines, lane arrows, manholes, curbs, hydrants, bus stops
 const R2=mul(777);const px_=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,1,1)};
 for(let ty=0;ty<MT;ty++)for(let tx=0;tx<MT;tx++){const t=TT[ti(tx,ty)],px=tx*TS,py=ty*TS;
  if(t===0){const mk=[4,5,10,11,12,13,24,25,26,27].includes(rx(tx))||[4,5,10,11,12,13,24,25,26,27].includes(rx(ty));for(let i=0;i<7;i++){const qx=px+(R2()*16|0),qy=py+(R2()*16|0),qc=R2()<.5?'#303339':'#35383f';if(!mk)px_(qx,qy,qc)}
   const vx=rx(tx),vy=rx(ty),inV=vx<10,inH=vy<10;
   if(R2()<.035&&!(inV&&inH)){const w=6+(R2()*8|0),h=5+(R2()*7|0),ox=R2()*(16-w)|0,oy=R2()*(16-h)|0;g.fillStyle='rgba(20,22,26,.28)';g.fillRect(px+ox,py+oy,w,h);g.fillStyle='rgba(255,255,255,.05)';g.fillRect(px+ox,py+oy,w,1)}
   if(R2()<.05){g.strokeStyle='rgba(15,16,20,.45)';g.lineWidth=1;g.beginPath();let cx=px+R2()*16,cy=py+R2()*16;g.moveTo(cx,cy);for(let k=0;k<3;k++){cx+=R2()*8-4;cy+=R2()*8-4;g.lineTo(cx,cy)}g.stroke()}
   if(R2()<.03){g.fillStyle='rgba(10,10,14,.18)';g.beginPath();g.ellipse(px+R2()*16,py+R2()*16,3+R2()*4,2+R2()*2,R2()*3,0,7);g.fill()}
   if((inV&&!inH&&(vx===0||vx===6)&&rx(ty)===15)||(inH&&!inV&&(vy===0||vy===6)&&rx(tx)===15)){const dx=inV?(vx?px+9:px+1):px+4,dy=inV?py+4:(vy?py+9:py+1);g.fillStyle='#1b1d22';g.fillRect(dx,dy,inV?6:8,inV?8:6);g.fillStyle='#4a4e56';for(let k=0;k<3;k++)inV?g.fillRect(dx+1,dy+1+k*2.5,4,1):g.fillRect(dx+1+k*2.5,dy+1,1,4)}
   if(inV&&inH&&R2()<.25){g.strokeStyle='rgba(8,8,10,.22)';g.lineWidth=2;g.beginPath();const a0=R2()*6.3;g.arc(px+8,py+8,10+R2()*10,a0,a0+1.2);g.stroke()}
   if(R2()<.012&&!(inV&&inH)){const cx=px+8,cy=py+8;g.fillStyle='#2a2c31';g.beginPath();g.arc(cx,cy,3.5,0,7);g.fill();g.fillStyle='#50535a';g.fillRect(cx-2,cy-1,4,1);g.fillRect(cx-2,cy+1,4,1)}
   if(R2()<.02){g.strokeStyle='#2c2e33';g.lineWidth=1;g.beginPath();let x=px+R2()*16,y=py+R2()*16;g.moveTo(x,y);for(let k=0;k<3;k++){x+=R2()*8-4;y+=R2()*8-4;g.lineTo(x,y)}g.stroke()}
   if(inV&&!inH){g.fillStyle='#e8e8e8';if(vy===13&&vx>=6)g.fillRect(px,py,16,2);if(vy===24&&vx<=3)g.fillRect(px,py+14,16,2);
    if(vy===17&&vx>=6)arrow(px+8,py+8,-1);if(vy===21&&vx<=3)arrow(px+8,py+8,1);
    if((vy===13&&vx>=6)||(vy===24&&vx<=3)){g.fillStyle='rgba(20,20,20,.25)';g.beginPath();g.ellipse(px+8,py+(vy===13?8:6),3,5,0,0,7);g.fill()}}
   if(inH&&!inV){g.fillStyle='#e8e8e8';if(vx===13&&vy<=3)g.fillRect(px,py,2,16);if(vx===24&&vy>=6)g.fillRect(px+14,py,2,16);
    if(vx===17&&vy<=3)arrowH(px+8,py+8,-1);if(vx===21&&vy>=6)arrowH(px+8,py+8,1)}}
  if(t===1){g.fillStyle='#b8b3aa';if(tx>0&&TT[ti(tx-1,ty)]===0)g.fillRect(px+2,py,1,TS);if(tx<MT-1&&TT[ti(tx+1,ty)]===0)g.fillRect(px+13,py,1,TS);if(ty>0&&TT[ti(tx,ty-1)]===0)g.fillRect(px,py+2,TS,1);if(ty<MT-1&&TT[ti(tx,ty+1)]===0)g.fillRect(px,py+13,TS,1);
   for(let i=0;i<3;i++)px_(px+(R2()*16|0),py+(R2()*16|0),R2()<.5?'#b5ae9f':'#c4bdaf');
   const nr=(tx>0&&TT[ti(tx-1,ty)]===0)||(ty>0&&TT[ti(tx,ty-1)]===0)||(tx<MT-1&&TT[ti(tx+1,ty)]===0)||(ty<MT-1&&TT[ti(tx,ty+1)]===0);
   if(nr&&R2()<.025){const cx=px+8,cy=py+8;g.fillStyle='#7a1a14';g.fillRect(cx-2,cy-2,5,5);g.fillStyle='#d6362a';g.fillRect(cx-2,cy-3,5,5);g.fillStyle='#f06a5a';g.fillRect(cx-1,cy-2,2,1);g.fillStyle='#a8261c';g.fillRect(cx-3,cy-1,1,2);g.fillRect(cx+3,cy-1,1,2)}
   else if(nr&&R2()<.03){g.fillStyle='#5a4a3a';g.fillRect(px+4,py+4,8,8);g.fillStyle='#3a2f24';g.fillRect(px+5,py+5,6,6);g.fillStyle='#4a7a3a';g.fillRect(px+7,py+4,2,2)}}
  if(t===2){for(let i=0;i<2;i++)if(R2()<.15)px_(px+(R2()*16|0),py+(R2()*16|0),['#f4e04a','#f08ab0','#ffffff'][R2()*3|0])}
 }
 function arrow(x,y,d){g.fillStyle='#e8e8e8';g.fillRect(x-1,y-5,2,10);for(let i=0;i<3;i++)g.fillRect(x-1-i,y+d*(-5+i),2+i*2,1)}
 function arrowH(x,y,d){g.fillStyle='#e8e8e8';g.fillRect(x-5,y-1,10,2);for(let i=0;i<3;i++)g.fillRect(x+d*(-5+i),y-1-i,1,2+i*2)}
 for(let by=0;by<NB;by++)for(let bx=0;bx<NB;bx++){if('AP'.includes(DMAP[by][bx])||R2()<.45)continue;const x=(bx*BP+16)*TS,y=(by*BP+10)*TS+3;
  g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+2,y+2,30,9);g.fillStyle='#3a4a5c';g.fillRect(x,y,30,9);g.fillStyle='#9fc0dc';g.fillRect(x+1,y+1,28,3);g.fillStyle='#e9edf5';g.fillRect(x,y+8,30,1);
  g.fillStyle='#2f5bb7';g.fillRect(x+31,y-3,4,4);g.fillStyle='#fff';g.fillRect(x+32,y-2,2,2);g.fillStyle='#555';g.fillRect(x+32,y+1,1,6);g.fillStyle='#6a5a4a';g.fillRect(x+6,y+5,16,2)}
 {const bx=4,by=3,x0=(bx*BP+13)*TS-6,y0=(by*BP+13)*TS-6,w=12*TS+12,h=12*TS+12;g.fillStyle='#5a5f68';for(let i=0;i<w;i+=3){g.fillRect(x0+i,y0,1,2);g.fillRect(x0+i,y0+h,1,2)}for(let i=0;i<h;i+=3){g.fillRect(x0,y0+i,2,1);g.fillRect(x0+w,y0+i,2,1)}g.fillStyle='#c9c9c9';for(let i=0;i<w;i+=6){g.fillRect(x0+i,y0-1,2,1);g.fillRect(x0+i,y0+h+2,2,1)}
  g.fillStyle='#3a3d44';g.fillRect(JAIL.x-12,JAIL.y-4,24,26);g.fillStyle='#e8d36a';g.fillRect(JAIL.x-12,JAIL.y+6,24,1)}
 g.fillStyle='#e9edf5';g.font='bold 14px sans-serif';g.textAlign='center';g.fillText('POLICE',STN.x+96,STN.y+183);
 for(let i=0;i<4;i++){g.fillStyle='#f5f5f5';g.fillRect(STN.x+21+i*28,STN.y+90,1,30)}
})();

/* ================= SPRITES ================= */
const SPC=new Map();
let PARKED_DONE=false;function paintParked(){if(PARKED_DONE||JOS)return;PARKED_DONE=true;const g=G.getContext('2d'),R3=mul(4242),cols=['#e9ecf1','#1d1f25','#8b9099','#3a5a8a','#a32b2b','#c9c2b0','#2f4a3a'];
 for(let ty=0;ty<MT;ty++)for(let tx=0;tx<MT;tx++){if(TT[ti(tx,ty)]!==6||SOL[ti(tx,ty)])continue;const ly=ty%BP;if(!(ly===16||ly===22)||tx%2===0||R3()>.6)continue;
  const im=carSpr(cols[R3()*cols.length|0],'civ'),x=tx*TS+8,y=ty*TS+16;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-5,y-11,12,24);g.save();g.translate(x,y);if(R3()<.5)g.rotate(Math.PI);g.drawImage(im,-(im.dw||IW(im))/2|0,-12,im.dw||IW(im),im.dh||IH(im));g.restore()}}
/* ===== Joseon era: vehicles become horses, ox carts, palanquins ===== */
function jcarSpr(col,kind){
 const big=kind==='bus'||kind==='rbus'||kind==='fire'||kind==='rescue'||kind==='truck';
 const L=kind==='bus'||kind==='rbus'?40:kind==='fire'?36:kind==='rescue'?32:kind==='truck'?28:kind==='suv'||kind==='ussuv'?26:kind==='moto'?14:BODYL[kind]||24,W=kind==='moto'||kind==='scoot'?6:12;
 const K=3,c=document.createElement('canvas');c.width=(W+2)*K;c.height=L*K;const z=c.getContext('2d');z.scale(K,K);const cx=(W+2)/2;
 const ell=(x,y,rx,ry,f,o)=>{z.fillStyle=f;z.beginPath();z.ellipse(x,y,rx,ry,0,0,7);z.fill();if(o){z.strokeStyle=o;z.lineWidth=.5;z.stroke()}};
 const rect=(x,y,w,h,f)=>{z.fillStyle=f;z.fillRect(x,y,w,h)};
 const OL='#20160e';
 const horse=(y0,len,coat,saddle)=>{// head forward at y0
  ell(cx,y0+len*.62,2.6,len*.36,coat,OL);rect(cx-1.1,y0+1.2,2.2,len*.34,coat);ell(cx,y0+1.6,1.4,1.9,sh(coat,-.12),OL);
  rect(cx-.4,y0+2.5,.8,len*.3,'#1a120c');rect(cx-.5,y0+len-1.6,1,2.4,'#1a120c');if(saddle)rect(cx-2.4,y0+len*.48,4.8,3,saddle)};
 const rider=(y,uni,hat,tassel)=>{rect(cx-3.2,y-.6,6.4,2.6,uni);ell(cx,y,1.7,1.7,'#e8c49a');ell(cx,y-.3,4.2,3.6,hat,'#000');ell(cx,y-.3,1.8,1.6,sh(hat,.12));if(tassel)ell(cx,y-.5,.9,.9,tassel)};
 const person=(x,y,shirt,hat)=>{ell(x,y+.8,1.6,1.1,shirt,OL);ell(x,y,1.1,1.1,'#e8c49a');if(hat)ell(x,y-.2,2,1.8,hat)};
 const wheels=(y,h)=>{rect(.2,y,1.4,h,'#2a1c10');rect(W+.4,y,1.4,h,'#2a1c10');rect(.4,y+h/2-.3,1,.6,'#8a6a40');rect(W+.6,y+h/2-.3,1,.6,'#8a6a40')};
 const cart=(y0,y1,load)=>{rect(cx-.3,y0-4,.6,4,'#5a3a1e');rect(1.8,y0,W-1.6,y1-y0,'#8a5a2e');z.strokeStyle='#5a3a1e';z.lineWidth=.5;z.strokeRect(1.8,y0,W-1.6,y1-y0);for(let y=y0+2;y<y1;y+=2.4)rect(2.2,y,W-2.4,.4,'#6e4624');wheels(y0+(y1-y0)*.35,(y1-y0)*.45);if(load)load(y0,y1)};
 const ox=y0=>{ell(cx,y0+5.5,3.4,5,'#8a5a2e',OL);ell(cx,y0+1.6,2,1.8,'#6e4422',OL);z.strokeStyle='#e8dcc0';z.lineWidth=.6;z.beginPath();z.moveTo(cx-1.6,y0+1);z.lineTo(cx-3,y0-.2);z.moveTo(cx+1.6,y0+1);z.lineTo(cx+3,y0-.2);z.stroke();rect(cx-3.6,y0+3.2,7.2,.8,'#4a2e14')};
 const sacks=(y0,y1)=>{const n=Math.max(2,(y1-y0)/4|0);for(let i=0;i<n;i++)ell(cx+(i%2?1.6:-1.6),y0+2+i*((y1-y0-3)/n),2.2,1.7,i%3?'#d8c8a0':'#c8b088','#7a6a4a')};
 const straw=(y0,y1)=>{ell(cx,(y0+y1)/2,W/2-1,(y1-y0)/2-.6,'#d2b060','#8a6a2a');z.strokeStyle='#a8883c';z.lineWidth=.4;for(let y=y0+1.5;y<y1-1;y+=1.4){z.beginPath();z.moveTo(3,y);z.lineTo(W-1,y+.4);z.stroke()}};
 const jars=(y0,y1)=>{for(let y=y0+2;y<y1-1;y+=3.4)for(const xx of [cx-2,cx+2])ell(xx,y,1.6,1.6,'#5a3a26','#2a1a10'),ell(xx,y-.3,.7,.7,'#8a6a4a')};
 const POL=kind==='police'||kind==='suv'||kind==='unmark'||kind==='uspol'||kind==='ussuv'||kind==='swatv'||kind==='kcsi'||kind==='wcan'||kind==='moto';
 if(POL){const coat=kind==='swatv'?'#2a1c14':kind==='unmark'?'#6a4a2a':(col==='#16181d'||kind==='uspol')?'#2a2420':'#5a3a22';
  horse(0,L-1,coat,'#9a2b1f');rider(L*.5,kind==='kcsi'?'#e8e2d0':kind==='swatv'?'#3a2a1a':'#2b2f3a',kind==='kcsi'?'#3a3a3a':'#141414',kind==='kcsi'?null:'#c8281e');
  if(kind==='swatv'){rect(cx-4,L*.5+1.6,8,.8,'#8a8a8a')}}
 else if(kind==='taxi'){// palanquin carried by 4 bearers
  rect(cx-.3,0,.6,L,'#5a3a1e');rect(cx-3.6,1,.6,L-2,'#5a3a1e');rect(cx+3,1,.6,L-2,'#5a3a1e');
  const pc=col==='#1d1f25'?'#7a1a1a':'#9a2b1f';rect(2,L*.28,W-2,L*.44,pc);z.strokeStyle='#3a1a0e';z.lineWidth=.6;z.strokeRect(2,L*.28,W-2,L*.44);rect(2.6,L*.3,W-3.2,1.2,'#d8b050');rect(2.6,L*.7-1.2,W-3.2,1.2,'#d8b050');ell(cx,L*.5,2,2,'#d8b050');
  person(2.6,2.4,'#e8e2d0','#202020');person(W-.6,2.4,'#e8e2d0','#202020');person(2.6,L-2.6,'#e8e2d0','#202020');person(W-.6,L-2.6,'#e8e2d0','#202020')}
 else if(kind==='scoot'){// porter with A-frame jige
  rect(.6,L*.35,4.8,L*.5,'#7a5430');z.strokeStyle='#4a3018';z.lineWidth=.5;z.strokeRect(.6,L*.35,4.8,L*.5);ell(3,L*.5,2.2,2.6,'#c8a868','#6a5030');ell(3,L*.25,1.4,1.4,'#e8c49a');ell(3,L*.25,1.8,1.6,'#d8c8a0')}
 else if(kind==='fire'){horse(0,13,'#4a2e1a','#c8281e');cart(16,L-1,(y0,y1)=>{for(let y=y0+2;y<y1-2;y+=5){ell(cx,y+1.5,3.6,2.2,'#7a4a24','#3a2010');ell(cx,y+1.2,2.6,1.4,'#3a6a9a')}});rect(1.8,16,W-1.6,1,'#c8281e')}
 else if(kind==='amb'||kind==='rescue'){horse(0,12,'#6a4a2a','#e8e2d0');cart(15,L-1,(y0,y1)=>{rect(2.4,y0+1,W-2.8,y1-y0-2,'#f2eee4');z.strokeStyle='#b8b0a0';z.lineWidth=.5;for(let x=4;x<W;x+=2.6){z.beginPath();z.moveTo(x,y0+1);z.lineTo(x,y1-1);z.stroke()}})}
 else if(kind==='bus'||kind==='rbus'){ox(0);ox(10);cart(21,L-1,kind==='rbus'?(y0,y1)=>{for(let i=0;i<6;i++)person(4+(i%2)*6,y0+3+(i>>1)*5,'#2b2f3a','#141414')}:sacks)}
 else if(kind==='sport'){horse(0,L-1,'#1a1410','#c8a040');rider(L*.5,'#f2eee4','#111',null)}
 else if(big||kind==='dlv'||kind==='mixer'||kind==='tow'||kind==='plow'||kind==='van'||kind==='pickup'||kind==='box'){ox(0);cart(12,L-1,kind==='mixer'||kind==='dlv'?jars:kind==='plow'?straw:sacks)}
 else{const r=((col.charCodeAt(1)+col.charCodeAt(3))|0)%4;
  if(r===0){horse(0,11,'#7a5432',null);cart(13,L-1,(y0,y1)=>person(cx,(y0+y1)/2,'#e8e2d0','#141414'))}
  else if(r===1){ox(0);cart(12,L-1,straw)}
  else if(r===2){horse(0,L-1,['#7a5432','#4a3220','#9a7a5a'][(col.charCodeAt(2)|0)%3],'#5a3a22');rider(L*.5,'#f2eee4','#111',null)}
  else{ox(0);cart(12,L-1,sacks)}}
 c.dw=W+2;c.dh=L;return c;
}
/* ===== Joseon era: hanok buildings ===== */
const HTX=new Map();
function hanokTex(o,e){let t=HTX.get(o);if(t)return t;const S=2,w=o.w+2*e,h=o.h+2*e,W=Math.max(4,w*S|0),H=Math.max(4,h*S|0);t=document.createElement('canvas');t.width=W;t.height=H;const g=t.getContext('2d');
 const thatch=o.kind==='house'&&o.seed<.55,hor=W>=H;
 if(thatch){const r=Math.min(W,H)*.32;g.fillStyle='#8a6a30';g.beginPath();g.roundRect?g.roundRect(0,0,W,H,r):g.rect(0,0,W,H);g.fill();g.fillStyle='#c39a50';g.beginPath();g.roundRect?g.roundRect(2,2,W-4,H-4,r*.9):g.rect(2,2,W-4,H-4);g.fill();
  for(let i=0;i<W*H/10;i++){g.fillStyle=Math.random()<.5?'#d8b468':'#a8823e';g.fillRect(Math.random()*W|0,Math.random()*H|0,hor?3:1,hor?1:3)}
  g.strokeStyle='rgba(110,80,36,.65)';g.lineWidth=1;for(let k=-H;k<W;k+=9){g.beginPath();g.moveTo(k,0);g.lineTo(k+H,H);g.stroke();g.beginPath();g.moveTo(k+H,0);g.lineTo(k,H);g.stroke()}
  g.fillStyle='rgba(255,240,200,.18)';g.fillRect(4,4,W-8,H*.4);g.fillStyle='#9a7a3c';if(hor)g.fillRect(r*.6,H/2-2,W-r*1.2,4);else g.fillRect(W/2-2,r*.6,4,H-r*1.2);
  HTX.set(o,t);return t}
 const pal=o.kind==='police'||o.kind==='bank'||o.kind==='dept'||o.kind==='term'||o.kind==='hospital';
 const base=pal?'#3a4250':'#474c56';g.fillStyle='#22262e';g.fillRect(0,0,W,H);g.fillStyle=base;g.fillRect(1,1,W-2,H-2);
 if(hor){for(let x=2;x<W-2;x+=4){g.fillStyle=sh(base,.18);g.fillRect(x,2,2,H/2-2);g.fillStyle=sh(base,-.08);g.fillRect(x,H/2,2,H/2-2);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+2,2,1,H-4)}
  g.fillStyle='rgba(255,255,255,.08)';g.fillRect(2,2,W-4,H*.42)}
 else{for(let y=2;y<H-2;y+=4){g.fillStyle=sh(base,.18);g.fillRect(2,y,W/2-2,2);g.fillStyle=sh(base,-.08);g.fillRect(W/2,y,W/2-2,2);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(2,y+2,W-4,1)}}
 const rl=hor?Math.min(H*.5,W*.25):Math.min(W*.5,H*.25);g.strokeStyle=sh(base,.32);g.lineWidth=2;g.beginPath();
 if(hor){g.moveTo(rl,H/2);g.lineTo(2,2);g.moveTo(rl,H/2);g.lineTo(2,H-2);g.moveTo(W-rl,H/2);g.lineTo(W-2,2);g.moveTo(W-rl,H/2);g.lineTo(W-2,H-2)}
 else{g.moveTo(W/2,rl);g.lineTo(2,2);g.moveTo(W/2,rl);g.lineTo(W-2,2);g.moveTo(W/2,H-rl);g.lineTo(2,H-2);g.moveTo(W/2,H-rl);g.lineTo(W-2,H-2)}g.stroke();
 g.fillStyle='#1e2128';if(hor)g.fillRect(rl,H/2-3,W-2*rl,6);else g.fillRect(W/2-3,rl,6,H-2*rl);g.fillStyle='#d8d2c4';if(hor)g.fillRect(rl,H/2-2,W-2*rl,3);else g.fillRect(W/2-2,rl,3,H-2*rl);
 g.fillStyle='#1e2128';for(const [x,y] of hor?[[rl,H/2],[W-rl,H/2]]:[[W/2,rl],[W/2,H-rl]]){g.beginPath();g.arc(x,y,4,0,7);g.fill()}
 g.fillStyle='#e8e2d4';for(let x=3;x<W-3;x+=4){g.fillRect(x,1,1,1);g.fillRect(x,H-2,1,1)}for(let y=3;y<H-3;y+=4){g.fillRect(1,y,1,1);g.fillRect(W-2,y,1,1)}
 if(pal){g.strokeStyle='#2f7a5a';g.lineWidth=2;g.strokeRect(1,1,W-2,H-2);g.fillStyle='#c8381e';for(let x=4;x<W-4;x+=6){g.fillRect(x,0,2,1);g.fillRect(x,H-1,2,1)}}
 g.fillStyle='rgba(255,255,255,.35)';for(const [x,y] of [[0,0],[W-3,0],[0,H-3],[W-3,H-3]])g.fillRect(x,y,3,3);
 HTX.set(o,t);return t}
function drawHanok(o,night){
 if(!o._sub){if(o.kind!=='police'&&(o.w>150||o.h>150)){let sd=(o.seed*1e6|0)||7;const rn=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff};const nx=Math.max(1,Math.round(o.w/105)),ny=Math.max(1,Math.round(o.h/105)),gap=16,cw=(o.w-gap*(nx-1))/nx,ch=(o.h-gap*(ny-1))/ny;o._sub=[];
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(nx*ny>2&&rn()<.12)continue;const w=cw*(.78+.22*rn()),h=ch*(.78+.22*rn());o._sub.push({x:o.x+i*(cw+gap)+(cw-w)/2,y:o.y+j*(ch+gap)+(ch-h)/2,w,h,kind:o.kind,seed:rn(),H:o.H})}
   if(!o._sub.length)o._sub=[o]}else o._sub=[o]}
 if(o._sub.length>1||o._sub[0]!==o){for(const q of o._sub)drawHanok1(q,night);return}
 drawHanok1(o,night)}
function drawHanok1(o,night){
 const pal=o.kind==='police';const Hh=pal?3.2:o.kind==='house'?1.25:Math.min(2.6,1.5+o.w*o.h/90000);
 const k=1+Hh*.016,e=Math.min(9,Math.max(4,Math.min(o.w,o.h)*.09));
 const P=(x,y)=>[Math.round(camX+(x-camX)*k-vx0),Math.round(camY+(y-camY)*k-vy0)],Q=(x,y)=>[Math.round(x-vx0),Math.round(y-vy0)];
 const x0=o.x,y0=o.y,x1=o.x+o.w,y1=o.y+o.h,b0=Q(x0,y0),b1=Q(x1,y0),b2=Q(x1,y1),b3=Q(x0,y1),r0=P(x0,y0),r1=P(x1,y0),r2=P(x1,y1),r3=P(x0,y1);
 const quad=(a,c,d,f,col)=>{b.fillStyle=col;b.beginPath();b.moveTo(a[0],a[1]);b.lineTo(c[0],c[1]);b.lineTo(d[0],d[1]);b.lineTo(f[0],f[1]);b.closePath();b.fill()};
 const wall=pal?'#e2d6b8':'#d6c9a8',post=pal?'#8e2a1c':'#5a3a22',stone='#8a8478';
 const faces=[[b0,b1,r1,r0,-.4],[b1,b2,r2,r1,-.18],[b3,b2,r2,r3,-.05],[b0,b3,r3,r0,-.28]];
 for(const [a,c,d,f,s] of faces){quad(a,c,d,f,sh(wall,s));const L=(p,q,t)=>[Math.round(p[0]+(q[0]-p[0])*t),Math.round(p[1]+(q[1]-p[1])*t)];
  quad(a,c,L(c,d,.22),L(a,f,.22),sh(stone,s));
  const len=Math.hypot(c[0]-a[0],c[1]-a[1]),n=Math.max(1,Math.round(len/11));b.strokeStyle=sh(post,s*.5);b.lineWidth=1.4;
  for(let i=0;i<=n;i++){const u=i/n,p0=L(a,c,u),p1=L(f,d,u),m0=L(p0,p1,.22);b.beginPath();b.moveTo(m0[0]+.5,m0[1]+.5);b.lineTo(p1[0]+.5,p1[1]+.5);b.stroke()}
  b.strokeStyle=sh(post,s*.5);b.lineWidth=1;const t0=L(a,f,.9),t1=L(c,d,.9);b.beginPath();b.moveTo(t0[0],t0[1]);b.lineTo(t1[0],t1[1]);b.stroke();
  if(s>-.2){for(let i=0;i<n;i++){const u=(i+.5)/n,p0=L(a,c,u),p1=L(f,d,u),m=L(p0,p1,.55),ww=Math.max(2,len/n*.42);const lit=night>.15&&((o.seed*91+i*7)|0)%3!==0;
    b.fillStyle=lit?'#ffd98a':'#efe6cc';b.fillRect(m[0]-ww/2|0,m[1]-2,ww|0,4);b.fillStyle=lit?'rgba(160,100,40,.6)':'rgba(90,70,50,.55)';b.fillRect(m[0]|0,m[1]-2,1,4);b.fillRect(m[0]-ww/2|0,m[1],ww|0,1);
    if(lit){b.fillStyle=`rgba(255,200,110,${.2*night})`;b.fillRect(m[0]-ww/2-2|0,m[1]-4,(ww+4)|0,8)}}}}
 const R0=P(x0-e,y0-e),R2=P(x1+e,y1+e),rw=R2[0]-R0[0],rh=R2[1]-R0[1];
 b.fillStyle='rgba(0,0,0,.28)';b.fillRect(R0[0]+3,R0[1]+4,rw,rh);
 b.drawImage(hanokTex(o,e),R0[0],R0[1],rw,rh);
 if(pal){const cx=(R0[0]+R2[0])/2|0,cy=R2[1]-4;b.fillStyle='#1e1a16';b.fillRect(cx-16,cy-6,32,9);b.strokeStyle='#c8a040';b.lineWidth=1;b.strokeRect(cx-16,cy-6,32,9);b.fillStyle='#e8c860';b.font='bold 7px serif';b.textAlign='center';b.textBaseline='middle';b.fillText('\u6355\u76DC\u5EF3',cx,cy-1.5);b.textBaseline='alphabetic'}
 if(night>.15&&o.w>40){const g=Q((x0+x1)/2,y1+3);for(const dx of [-10,10]){const x=g[0]+dx,y=g[1]-6;b.fillStyle=`rgba(255,170,80,${.25*night})`;b.beginPath();b.arc(x,y,6,0,7);b.fill();b.fillStyle='#e8402a';b.fillRect(x-1,y-2,3,4)}}
}
function drawLantern(X,Y,hx,hy,night){b.fillStyle='#5a3a22';b.fillRect(X-1,Y-1,3,3);b.strokeStyle='#6e4a2a';b.lineWidth=1.2;b.beginPath();b.moveTo(X+.5,Y+.5);b.lineTo(hx+.5,hy+.5);b.stroke();
 b.fillStyle='#2a1a10';b.fillRect(hx-2,hy-4,5,1);b.fillStyle=night>.1?'#ff9a4a':'#d8402a';b.fillRect(hx-2,hy-3,5,5);b.fillStyle=night>.1?'#ffe0a0':'#f0a080';b.fillRect(hx-1,hy-2,3,2);b.fillStyle='#2a1a10';b.fillRect(hx-1,hy+2,3,1)}
function carSpr(col,kind){
 const key=col+kind;let c=SPC.get(key);if(c)return c;if(JOS){c=jcarSpr(col,kind);SPC.set(key,c);return c}
 const L=kind==='bus'||kind==='rbus'?40:kind==='fire'?36:kind==='rescue'?32:kind==='truck'?28:kind==='suv'||kind==='ussuv'?26:kind==='moto'?14:BODYL[kind]||24,W=kind==='moto'||kind==='scoot'?6:12;c=document.createElement('canvas');c.width=W;c.height=L;const x=c.getContext('2d');
 const body=kind==='uspol'||kind==='ussuv'?'#15161a':kind==='police'||kind==='suv'?'#f2f4f8':kind==='fire'?'#d0302a':kind==='rbus'?'#22315a':col;
 x.fillStyle='#0e0f14';x.fillRect(0,1,W,L-2);x.fillRect(1,0,W-2,L);
 x.fillStyle=body;x.fillRect(1,1,W-2,L-2);
 x.fillStyle=sh(body,-.22);x.fillRect(1,2,1,L-4);x.fillRect(W-2,2,1,L-4);
 if(kind==='bus'){x.fillStyle='#24344f';x.fillRect(2,2,W-4,3);for(let i=0;i<6;i++){x.fillRect(1,8+i*5,1,3);x.fillRect(W-2,8+i*5,1,3)}x.fillStyle=sh(body,.15);x.fillRect(2,6,W-4,L-8)}
 else if(kind==='truck'){x.fillStyle='#24344f';x.fillRect(2,3,W-4,3);x.fillStyle='#b9bcc4';x.fillRect(1,10,W-2,L-11);x.fillStyle='#8e9199';for(let i=0;i<4;i++)x.fillRect(2,12+i*4,W-4,1)}
 else if(kind==='mini'||kind==='hatch'||kind==='box'){const ws=kind==='box'?3:5;x.fillStyle='#24344f';x.fillRect(2,ws,W-4,4);x.fillStyle='#2b3d5c';x.fillRect(2,L-5,W-4,2);x.fillStyle=sh(body,.14);x.fillRect(2,ws+4,W-4,L-ws-9);if(kind==='box'){x.fillStyle='#2b3d5c';x.fillRect(1,ws+5,1,4);x.fillRect(W-2,ws+5,1,4)}}
 else if(kind==='suvc'){x.fillStyle='#24344f';x.fillRect(2,6,W-4,4);x.fillStyle='#2b3d5c';x.fillRect(2,L-6,W-4,3);x.fillStyle=sh(body,.12);x.fillRect(2,10,W-4,L-16);x.fillStyle='#1a1c22';x.fillRect(3,12,1,L-20);x.fillRect(W-4,12,1,L-20);x.fillRect(3,12,W-6,1)}
 else if(kind==='van'){x.fillStyle='#24344f';x.fillRect(2,3,W-4,4);x.fillStyle=sh(body,.12);x.fillRect(2,7,W-4,L-9);x.fillStyle='#24344f';for(let i=0;i<3;i++){x.fillRect(1,9+i*6,1,4);x.fillRect(W-2,9+i*6,1,4)}x.fillRect(2,L-4,W-4,2)}
 else if(kind==='pickup'){x.fillStyle='#24344f';x.fillRect(2,6,W-4,4);x.fillStyle=sh(body,.12);x.fillRect(2,10,W-4,5);x.fillStyle='#2b2e36';x.fillRect(2,16,W-4,L-18);x.fillStyle=sh(body,-.1);x.fillRect(1,16,1,L-17);x.fillRect(W-2,16,1,L-17);x.fillStyle='#8a6a3a';x.fillRect(3,18,4,4)}
 else if(kind==='sport'){x.fillStyle='#24344f';x.fillRect(2,8,W-4,4);x.fillStyle='#2b3d5c';x.fillRect(3,L-7,W-6,2);x.fillStyle=sh(body,.16);x.fillRect(2,12,W-4,L-19);x.fillStyle='#f4f4f4';x.fillRect(5,1,2,7);x.fillRect(5,L-6,2,5);x.fillStyle='#111';x.fillRect(1,L-2,W-2,1)}
 else if(kind==='dlv'){x.fillStyle='#24344f';x.fillRect(2,2,W-4,3);x.fillStyle=sh(body,.1);x.fillRect(2,5,W-4,3);x.fillStyle='#e8e8ea';x.fillRect(1,9,W-2,L-10);x.fillStyle='#c9ccd2';x.fillRect(1,9,W-2,1);for(let i=0;i<4;i++)x.fillRect(2,13+i*4,W-4,1);x.fillStyle='#f08a24';x.fillRect(1,14,1,8);x.fillRect(W-2,14,1,8)}
 else if(kind==='mixer'){x.fillStyle='#24344f';x.fillRect(2,2,W-4,3);x.fillStyle='#f08a24';x.fillRect(2,5,W-4,3);x.fillStyle='#d9dbe0';x.fillRect(2,10,W-4,L-12);x.fillStyle='#9aa0aa';for(let i=0;i<5;i++)x.fillRect(2,12+i*4+((FS.cid||0)%2),W-4,1);x.fillStyle='#f08a24';x.fillRect(4,L-6,4,3)}
 else if(kind==='scoot'){x.clearRect(0,0,W,L);x.fillStyle='#111';x.fillRect(2,0,2,2);x.fillRect(2,L-2,2,2);x.fillStyle=body;x.fillRect(1,2,4,L-4);x.fillStyle='#e8e8e8';x.fillRect(0,L-6,6,5);x.fillStyle=body;x.fillRect(1,L-5,4,3);x.fillStyle='#2a2a2a';x.fillRect(2,4,2,3)}
 else{x.fillStyle='#24344f';x.fillRect(2,6,W-4,4);x.fillStyle='#2b3d5c';x.fillRect(2,L-8,W-4,3);x.fillStyle=sh(body,.14);x.fillRect(2,10,W-4,L-18)}
 if(kind==='police'){x.fillStyle='#2f5bb7';x.fillRect(1,3,1,L-6);x.fillRect(W-2,3,1,L-6);x.fillStyle='#f5c518';x.fillRect(1,L/2,1,3);x.fillRect(W-2,L/2,1,3);x.fillStyle='#d42';x.fillRect(2,12,4,2);x.fillStyle='#24f';x.fillRect(6,12,4,2)}
 if(kind==='uspol'||kind==='ussuv'){x.fillStyle='#f4f4f4';x.fillRect(1,8,W-2,L-15);x.fillStyle='#15161a';x.fillRect(2,9,W-4,3);x.fillStyle='#d42';x.fillRect(1,12,5,2);x.fillStyle='#24f';x.fillRect(6,12,5,2);x.fillStyle='#c9a23a';x.fillRect(5,16,2,2)}
 if(kind==='suv'){x.fillStyle='#2f5bb7';x.fillRect(1,3,1,L-6);x.fillRect(W-2,3,1,L-6);x.fillStyle='#f5c518';x.fillRect(1,L/2,1,3);x.fillRect(W-2,L/2,1,3);x.fillStyle='#d42';x.fillRect(2,11,4,2);x.fillStyle='#24f';x.fillRect(6,11,4,2);x.fillStyle='#1d2433';x.fillRect(2,L-6,W-4,2)}
 if(kind==='fire'){x.fillStyle='#24344f';x.fillRect(2,3,W-4,4);x.fillStyle='#bfc3cc';x.fillRect(4,9,4,L-11);x.fillStyle='#8e9199';for(let i=0;i<6;i++)x.fillRect(4,10+i*4,4,1);x.fillStyle='#f5f5f5';x.fillRect(1,L-4,W-2,1);x.fillStyle='#ff3030';x.fillRect(2,7,8,1)}
 if(kind==='rbus'){x.fillStyle='#e9edf5';x.fillRect(1,6,1,L-10);x.fillRect(W-2,6,1,L-10);x.fillStyle='#24344f';x.fillRect(2,2,W-4,3);x.fillStyle='#d42';x.fillRect(2,6,4,1);x.fillStyle='#24f';x.fillRect(6,6,4,1);x.fillStyle='#2f3d66';x.fillRect(2,8,W-4,L-10);x.fillStyle='#9aa7c4';for(let i=0;i<6;i++)x.fillRect(2,10+i*5,W-4,1)}
 if(kind==='moto'){x.clearRect(0,0,W,L);x.fillStyle='#111';x.fillRect(2,0,2,3);x.fillRect(2,L-3,2,3);x.fillStyle='#f2f4f8';x.fillRect(1,3,4,L-6);x.fillStyle='#2f5bb7';x.fillRect(1,5,4,2);x.fillStyle='#f5c518';x.fillRect(1,9,4,1);x.fillStyle='#d42';x.fillRect(1,3,2,1);x.fillStyle='#24f';x.fillRect(3,3,2,1);x.fillStyle='#2a2a30';x.fillRect(2,6,2,3);SPC.set(key,c);return c}
 if(kind==='taxi'){x.fillStyle='#f4f4f4';x.fillRect(4,12,4,2);x.fillStyle='#1d3a8a';x.fillRect(4,13,4,1)}
 if(kind==='unmark'){x.fillStyle='#d42';x.fillRect(3,9,2,1);x.fillStyle='#24f';x.fillRect(7,9,2,1)}
 if(kind==='kcsi'){x.fillStyle='#24344f';x.fillRect(2,3,W-4,3);x.fillStyle='#f5f5f5';x.fillRect(1,9,1,L-12);x.fillRect(W-2,9,1,L-12);x.fillStyle='#f5c518';x.fillRect(3,12,6,2)}
 if(kind==='taxi'){x.fillStyle='#ffe066';x.fillRect(4,13,4,2)}
 if(kind==='amb'){x.fillStyle='#f4f4f4';x.fillRect(1,1,W-2,L-2);x.fillStyle='#e03030';x.fillRect(1,8,1,L-10);x.fillRect(W-2,8,1,L-10);x.fillRect(5,12,2,6);x.fillRect(3,14,6,2);x.fillStyle='#24344f';x.fillRect(2,3,W-4,3);x.fillStyle='#d42';x.fillRect(2,7,4,1);x.fillStyle='#24f';x.fillRect(6,7,4,1)}
 if(kind==='plow'){x.fillStyle='#f08a24';x.fillRect(0,0,W,3);x.fillStyle='#24344f';x.fillRect(2,4,W-4,3);x.fillStyle='#e8b020';x.fillRect(1,8,W-2,L-9);x.fillStyle='#5a5d66';for(let i=0;i<4;i++)x.fillRect(2,12+i*4,W-4,2);x.fillStyle='#ffa000';x.fillRect(4,9,4,1)}
 if(kind==='rescue'){x.fillStyle='#24344f';x.fillRect(2,3,W-4,4);x.fillStyle='#f5f5f5';x.fillRect(1,9,W-2,2);x.fillStyle='#9aa0aa';x.fillRect(2,12,W-4,L-15);x.fillStyle='#5a5f68';for(let i=0;i<4;i++)x.fillRect(3,13+i*4,W-6,1);x.fillStyle='#ff3030';x.fillRect(2,7,4,1);x.fillStyle='#2b6bd6';x.fillRect(W-6,7,4,1)}
 if(kind==='tow'){x.fillStyle='#24344f';x.fillRect(2,3,W-4,3);x.fillStyle='#e8b020';x.fillRect(1,7,W-2,4);x.fillStyle='#5a5d66';x.fillRect(1,11,W-2,L-12);x.fillStyle='#2a2a30';x.fillRect(5,12,2,L-13);x.fillStyle='#ffa000';x.fillRect(3,8,6,1)}
 x.fillStyle='rgba(255,255,255,.28)';x.fillRect(3,11,1,Math.max(2,L-20));x.fillStyle='rgba(255,255,255,.18)';x.fillRect(3,6,W-6,1);
 x.fillStyle='#fff6c0';x.fillRect(2,0,2,1);x.fillRect(W-4,0,2,1);x.fillStyle='#d22';x.fillRect(2,L-1,2,1);x.fillRect(W-4,L-1,2,1);
 const c2=document.createElement('canvas');c2.width=W+2;c2.height=L;const y2=c2.getContext('2d');y2.drawImage(c,1,0);y2.fillStyle='#0e0f14';y2.fillRect(0,7,1,2);y2.fillRect(W+1,7,1,2);y2.fillStyle=sh(body,-.1);y2.fillRect(0,8,1,1);y2.fillRect(W+1,8,1,1);
 const K=3,c3=document.createElement('canvas');c3.width=(W+2)*K;c3.height=L*K;const z=c3.getContext('2d');z.imageSmoothingEnabled=false;z.drawImage(sc3(c2),0,0);
 const X0=K,BW2=W*K,big=['bus','rbus','truck','fire','rescue','tow','plow','dlv','mixer','van'].includes(kind);
 // 바퀴
 if(kind!=='scoot'&&kind!=='moto'){z.fillStyle='#08090c';for(const yy of [3,L-7]){z.fillRect(X0-2,yy*K,3,K*3+1);z.fillRect(X0+BW2-1,yy*K,3,K*3+1)}if(L>=32){z.fillRect(X0-2,(L/2|0)*K,3,K*3);z.fillRect(X0+BW2-1,(L/2|0)*K,3,K*3)}
 z.fillStyle='#5a5e68';for(const yy of [3,L-7]){z.fillRect(X0-2,yy*K+3,1,K*3-5);z.fillRect(X0+BW2+1,yy*K+3,1,K*3-5)}}
 // 차체 명암(좌상단 광원)
 const gL=z.createLinearGradient(X0,0,X0+BW2,0);gL.addColorStop(0,'rgba(255,255,255,.22)');gL.addColorStop(.35,'rgba(255,255,255,0)');gL.addColorStop(.75,'rgba(0,0,0,0)');gL.addColorStop(1,'rgba(0,0,0,.25)');z.fillStyle=gL;z.fillRect(X0+2,K,BW2-4,(L-2)*K);
 if(!big&&kind!=='moto'&&kind!=='scoot'){
  // 앞유리 반사
  z.fillStyle='rgba(170,210,255,.55)';z.beginPath();z.moveTo(X0+2*K,6*K+1);z.lineTo(X0+4*K,6*K+1);z.lineTo(X0+2*K+2,10*K-1);z.lineTo(X0+2*K,10*K-1);z.fill();
  z.fillStyle='rgba(255,255,255,.35)';z.fillRect(X0+BW2-4*K,6*K+2,2,4*K-4);
  z.fillStyle='rgba(170,210,255,.35)';z.fillRect(X0+2*K+1,(L-8)*K+1,BW2-4*K-2,2);
  // 지붕 하이라이트
  z.fillStyle='rgba(255,255,255,.16)';z.fillRect(X0+3*K,11*K,K*2,Math.max(K,(L-21)*K));
  // 사이드미러
  z.fillStyle='#0e0f14';z.fillRect(X0-3,7*K,3,K+1);z.fillRect(X0+BW2,7*K,3,K+1);
  // 전조등·후미등
  z.fillStyle='#fffbe0';z.fillRect(X0+K+1,1,K*2,K-1);z.fillRect(X0+BW2-3*K-1,1,K*2,K-1);z.fillStyle='rgba(255,250,200,.6)';z.fillRect(X0+K+2,0,K*2-2,1);z.fillRect(X0+BW2-3*K,0,K*2-2,1);
  z.fillStyle='#ff2a2a';z.fillRect(X0+K,(L-1)*K,K*2+1,K-1);z.fillRect(X0+BW2-3*K-1,(L-1)*K,K*2+1,K-1);
  // 번호판
  z.fillStyle='#f4f4f4';z.fillRect(X0+BW2/2-K,(L-1)*K+1,K*2,K-2);
 }
 if(kind==='police'||kind==='suv'){
  // KR 112 patrol livery: white body, blue side band + lime stripe, hood emblem, roof 112
  const by0=4*K,by1=(L-4)*K;z.fillStyle='#1d4fb8';z.fillRect(X0+1,by0,K,by1-by0);z.fillRect(X0+BW2-K-1,by0,K,by1-by0);z.fillStyle='#d9f23a';z.fillRect(X0+K+1,by0+2,2,by1-by0-4);z.fillRect(X0+BW2-K-3,by0+2,2,by1-by0-4);
  z.fillStyle='#1d4fb8';z.beginPath();z.arc(X0+BW2/2,3*K,K*.9,0,6.3);z.fill();z.fillStyle='#f5c518';z.beginPath();z.arc(X0+BW2/2,3*K,K*.45,0,6.3);z.fill();
  const ry=(kind==='suv'?15:15)*K;z.fillStyle='#f4f6fa';z.fillRect(X0+2*K,ry,BW2-4*K,K*3);z.fillStyle='#111';z.font=`bold ${K*2.6}px sans-serif`;z.textAlign='center';z.textBaseline='middle';z.save();z.translate(X0+BW2/2,ry+K*1.55);z.rotate(Math.PI);z.fillText('112',0,0);z.restore();z.fillStyle='#1d4fb8';z.font=`bold ${K*1.6}px sans-serif`;z.save();z.translate(X0+BW2/2,(L-6)*K);z.rotate(Math.PI);z.fillText('POLICE',0,0);z.restore();
  z.fillStyle='#1d4fb8';z.fillRect(X0+K,(L-3)*K,BW2-2*K,K)}
 if(kind==='wcan'){z.fillStyle='#1d4fb8';z.fillRect(X0+1,8*K,BW2-2,(L-12)*K*.18);z.fillStyle='#d8dde6';z.beginPath();z.ellipse(X0+BW2/2,(L*.62)*K,BW2*.34,(L*.24)*K,0,0,6.3);z.fill();z.fillStyle='#9aa3b5';z.beginPath();z.ellipse(X0+BW2/2,(L*.62)*K,BW2*.22,(L*.16)*K,0,0,6.3);z.fill();z.fillStyle='#2b2f38';z.fillRect(X0+BW2/2-K,5*K,2*K,6*K);z.fillStyle='#d9f23a';z.fillRect(X0+1,(L-6)*K,BW2-2,K*.6)}
 if(kind==='swatv'){z.fillStyle='#0c0d10';z.fillRect(X0+2*K,5*K,BW2-4*K,(L-10)*K);z.fillStyle='#2a2e38';for(let i=0;i<4;i++)z.fillRect(X0+3*K,(7+i*4)*K,BW2-6*K,K*.6);z.fillStyle='#e9edf5';z.font=`bold ${K*2.2}px sans-serif`;z.textAlign='center';z.textBaseline='middle';z.save();z.translate(X0+BW2/2,(L/2+2)*K);z.rotate(-Math.PI/2);z.fillText('SWAT',0,0);z.restore();z.fillStyle='#d9f23a';z.fillRect(X0+1,4*K,2,(L-8)*K);z.fillRect(X0+BW2-3,4*K,2,(L-8)*K)}
 if(kind==='police'||kind==='suv'||kind==='uspol'||kind==='ussuv'||kind==='swatv'||kind==='wcan'){const ly=(kind==='suv'?11:12)*K,lw=BW2-2*K,lh=2*K;
  z.fillStyle='rgba(0,0,0,.35)';z.fillRect(X0+K+1,ly+lh,lw,2);
  z.fillStyle='#1a1c22';z.beginPath();z.roundRect?z.roundRect(X0+K-1,ly-2,lw+2,lh+4,3):z.rect(X0+K-1,ly-2,lw+2,lh+4);z.fill();
  const seg=5,sw=(lw-2)/seg;for(let i=0;i<seg;i++){const sx=X0+K+1+i*sw,mid=i===2;const c0=mid?'#f4f6fb':i<2?'#ff2a2a':'#2a5cff',c1=mid?'#ffffff':i<2?'#ff8a7a':'#8ab0ff';
   const gr=z.createLinearGradient(0,ly,0,ly+lh);gr.addColorStop(0,c1);gr.addColorStop(.5,c0);gr.addColorStop(1,mid?'#c8ccd6':i<2?'#a01010':'#1030a0');z.fillStyle=gr;z.fillRect(sx+1,ly,sw-2,lh);z.fillStyle='rgba(255,255,255,.75)';z.fillRect(sx+2,ly+1,Math.max(1,sw*.35),1)}
  z.fillStyle='#9aa0ab';z.fillRect(X0+K,ly-2,lw,1);
  if(kind==='police'||kind==='suv'){z.fillStyle='#111317';z.fillRect(X0+K,0,BW2-2*K,K*.8);for(let i=0;i<3;i++)z.fillRect(X0+K+2+i*(BW2-2*K-4)/2,0,2,K*1.6);
   z.fillStyle='#14161b';z.fillRect(X0-K*.8,6*K,K*.9,K*1.4);z.fillRect(X0+BW2-K*.1,6*K,K*.9,K*1.4);
   z.fillStyle='#d8dde6';z.beginPath();z.arc(X0+K*1.6,8*K,K*.55,0,6.3);z.fill();z.fillStyle='#fffbe0';z.beginPath();z.arc(X0+K*1.6,8*K,K*.3,0,6.3);z.fill();
   z.strokeStyle='rgba(255,255,255,.22)';z.lineWidth=2;for(const yy of [6*K,(L-8)*K]){z.beginPath();z.moveTo(X0+2*K,yy+K*2);z.lineTo(X0+2*K+K*2,yy);z.stroke();z.beginPath();z.moveTo(X0+BW2/2,yy+K*2);z.lineTo(X0+BW2/2+K*1.5,yy+K*.5);z.stroke()}
   z.fillStyle='#2a2d34';z.fillRect(X0+BW2-3*K,(L-5)*K,K*.5,K*.5);z.fillRect(X0+2.5*K,(L-5)*K,K*.5,K*.5)}}
 if(big){z.fillStyle='rgba(170,210,255,.45)';z.fillRect(X0+K+1,2*K+1,BW2-2*K-2,2);z.fillStyle='#fffbe0';z.fillRect(X0+1,0,K*2,2);z.fillRect(X0+BW2-2*K-1,0,K*2,2);z.fillStyle='#ff2a2a';z.fillRect(X0+1,L*K-2,K*2,2);z.fillRect(X0+BW2-2*K-1,L*K-2,K*2,2)}
 c3.dw=W+2;c3.dh=L;SPC.set(key,c3);return c3;
}
function pedSpr(shirt,hair,fr,kind){
 const key=shirt+hair+fr+kind;let c=SPC.get(key);if(c)return c;c=document.createElement('canvas');c.width=9;c.height=10;const x=c.getContext('2d');
 if(kind==='mumu'){x.fillStyle='#0e0f14';x.fillRect(1,1,7,9);x.fillStyle='#fff';x.fillRect(2,2,5,7);x.fillStyle='#e3dccd';x.fillRect(1,2,1,3);x.fillRect(7,2,1,3);x.fillStyle='#111';x.fillRect(3,3,1,1);x.fillRect(5,3,1,1);x.fillStyle='#f29b9b';x.fillRect(2,4,1,1);x.fillRect(6,4,1,1);x.fillStyle='#2f5bb7';x.fillRect(3,1,3,1);x.fillStyle='#fff';x.fillRect(fr%2?3:5,9,1,1);SPC.set(key,c);return c}
 const sm=kind==='child';
 x.fillStyle='#22283a';if(fr%2){x.fillRect(2,7,2,3);x.fillRect(5,6,2,2)}else{x.fillRect(2,6,2,2);x.fillRect(5,7,2,3)}
 x.fillStyle=shirt;x.fillRect(sm?2:1,3,sm?5:7,4);
 x.fillStyle='#e8c09a';x.fillRect(sm?1:0,fr%2?2:4,1,2);x.fillRect(sm?7:8,fr%2?4:2,1,2);
 const hat=kind==='cop';x.fillStyle=hat?'#1e3a7b':hair;x.fillRect(3,1,3,4);x.fillRect(2,2,5,2);
 if(hat){x.fillStyle='#f5c518';x.fillRect(4,1,1,1)}else{x.fillStyle='#e8c09a';x.fillRect(4,1,1,1)}
 SPC.set(key,c);return c;
}

/* ================= STATE ================= */
const FS={t:0,cars:[],peds:[],calls:[],cp:null,suspect:null,custody:null,pull:null,target:null,callT:20,sirT:0,thud:0,hit:0,msg:[],dist:'',distT:0,cid:0,proc:null,waypoint:null,mumuOn:true,lost:0};
const PL={x:STN.x+96,y:STN.y+93,ang:0,car:null,ph:0,vx:0,vy:0};
const MU={x:PL.x-12,y:PL.y+8,ang:0,ph:0};
const CARS=[['모닝','#e9e9e9','mini'],['아반떼','#3a5ba8'],['쏘나타','#1c1c22'],['그랜저','#5a5d66'],['K5','#a8302c'],['스포티지','#2f6a4a','suvc'],['카니발','#d9d9dc','van'],['수입 세단','#121216'],['레이','#e8c84a','box'],['투싼','#6a4a8a','suvc'],['캐스퍼','#8fc6a8','mini'],['i30','#d8dce2','hatch'],['스타리아','#4a4f5a','van'],['렉스턴 스포츠','#6a6f78','pickup'],['수입 스포츠카','#d8261c','sport'],['수입 스포츠카','#f2c21a','sport'],['아이오닉 5','#c9ccd2','hatch'],['GV80','#20232a','suvc'],['1톤 택배 탑차','#f4f4f4','dlv'],['배달 오토바이','#d8261c','scoot'],['배달 오토바이','#2a6ad8','scoot'],['레미콘','#e8e8e8','mixer']];
const HANG='가나다라마거너더러머버서어저고노도로모보소오조구누두루무부수우주하허호'.split('');
const plate=()=>CTRY()==='us'?`${ri(1,9)}${String.fromCharCode(65+ri(0,25),65+ri(0,25),65+ri(0,25))}${ri(100,999)}`:`${ri(10,399)}${pick(HANG)} ${ri(1000,9999)}`;
const SUR='김이박최정강조윤장임한오서신권황안송류홍'.split(''),GMN='민준,서준,도윤,현우,지호,준혁,태윤,건우,성민,동현,재원,승호,영수,상철'.split(','),GFN='서연,지우,하은,수아,민서,지민,예린,채원,유진,소희,다인,은비,미경,정희'.split(',');
const JOBS=['회사원','자영업자','대학생','배달 기사','택시 기사','공무원','간호사','영업사원','프리랜서','주부','건설 현장 소장','식당 사장'];
const SHIRTS=['#e0574f','#3fcf8e','#f5c518','#9a6ad6','#f08a3c','#e8edf7','#4ab0d9','#555b6e','#d9d0b8'];
function genDriver(dist,car){
 const h=S().min/60,night=h>=22||h<5,morn=h>=5&&h<9;
 let p=dist==='night'?(night?.28:.08):night?.1:morn?.06:.025;if(XMAS())p*=1.7;
 const drunk=Math.random()<p,g=Math.random()<.3?'f':'m';
 let bac=0;if(drunk)bac=.026+Math.pow(Math.random(),1.5)*.17;else if(Math.random()<.12)bac=rnd(.004,.022);
 bac=Math.round(bac*1000)/1000;
 const pers=bac>=.03?pick(['calm','deny','deny','argue','nervous','refuse']):pick(['calm','calm','nervous','busy','calm']);
 return {name:CTRY()==='us'?pick(USFN)+' '+pick(USLN):pick(SUR)+pick(g==='f'?GFN:GMN),g,age:ri(21,68),job:pick(JOBS),car:car.model,col:car.col,plate:car.plate,bac,pers,
  mouthwash:bac<.02&&Math.random()<.07,flee:bac>=.08&&Math.random()<.22,recent:bac>0&&Math.random()<.55,
  lic:Math.random()<.025?'무면허':Math.random()<.02?'면허정지 중':'정상',belt:Math.random()<.18,phone:Math.random()<.1,hard:Math.random()<.4,
  look:{k:'cit',s:pick(M.SKIN),h:pick(M.HAIR),f:g==='f',u:pick(SHIRTS),p:pick(['#2b3350','#5a4632','#334a3a','#1c1c26'])}};
}
const BODYL={wcan:34,swatv:30,mini:20,hatch:22,box:21,suvc:26,van:28,pickup:28,sport:24,dlv:30,scoot:12,mixer:34};
function mkCar(o){const m=pick(CARS);const bd=(!o.kind||o.kind==='civ')?m[2]:undefined;return Object.assign({id:++FS.cid,x:0,y:0,ang:0,spd:0,vx:0,vy:0,kind:'civ',body:bd,col:m[1],model:m[0],plate:plate(),state:'drive',dir:0,lane:0,dec:'',turn:-1,stopT:0,w:bd==='scoot'?6:12,l:BODYL[bd]||24,vmax:bd==='sport'?rnd(95,120):bd==='scoot'?rnd(80,105):bd==='mixer'||bd==='dlv'?rnd(60,78):rnd(70,95),hp:100,siren:false,drv:null,po:0},o)}
function sig(i,j,vert){const t=(FS.t+((i*7+j*3)%15)+15)%15;if(vert)return t<6?'g':t<7.5?'y':'r';return t<7.5?'r':t<13.5?'g':'y'}
function emList(){if(FS._emT===FS.t&&FS._em)return FS._em;const em=PL.car&&PL.car.siren&&Math.hypot(PL.car.vx||0,PL.car.vy||0)>12?[PL.car]:[];for(const e of FS.cars)if(e.siren&&e!==PL.car&&e.kind!=='plow'&&e.state!=='parked'&&e.state!=='block'&&(e.spd||0)>12&&Math.hypot(e.x-PL.x,e.y-PL.y)<700)em.push(e);FS._emT=FS.t;FS._em=em;return em}
function laneOf(dir,road,sub){const b0=road*BW;if(sub==null)return b0+(dir===1||dir===2?40:120);const L1=[56,8,24,40][sub]??40;return dir===1||dir===2?b0+L1:b0+160-L1}

/* ================= SPAWN ================= */
function spawnCiv(cx0,cy0,minD,maxD){
 const CX=cx0??PL.x,CY=cy0??PL.y,MN=minD??330,MX=maxD??700;
 for(let tries=0;tries<16;tries++){
  const vert=Math.random()<.5,dir=vert?pick([1,3]):pick([0,2]);
  const along=vert?CY:CX,cross=vert?CX:CY;
  const road=clamp(Math.round((cross+rnd(-MX,MX)-80)/BW),0,NB),sub=ri(0,3),lane=laneOf(dir,road,sub);
  const pos=clamp(along+rnd(-MX,MX),30,CPX-30);
  const x=vert?lane:pos,y=vert?pos:lane;
  if(Math.hypot(x-PL.x,y-PL.y)<330||Math.hypot(x-CX,y-CY)<MN||Math.hypot(x-CX,y-CY)>MX*1.3)continue;
  if(FS.cars.some(c=>Math.hypot(c.x-x,c.y-y)<50))continue;
  const r=Math.random(),kind=FS.forceKind||(cx0===undefined&&r<.035?'police':r<.09?'taxi':r<.14?'bus':r<.19?'truck':'civ');
  const c=mkCar({x,y,dir,lane,sub,ang:DA[dir],kind,spd:40});if(['bus','truck'].includes(kind)||['dlv','mixer','scoot'].includes(c.body)){c.sub=1;c.lane=laneOf(dir,road,1);if(vert)c.x=c.lane;else c.y=c.lane}if(kind==='civ'){c.runner=Math.random()<.07;c.speeder=Math.random()<.08;if(c.speeder)c.vmax=rnd(122,140)}
  if(kind==='taxi'){c.col='#f08a24';c.model='택시'}if(kind==='bus'){const br=pick(BROUTE);c.route=br[0];c.col=br[1];c.model=(br[1]==='#2a62c9'?'간선버스 ':br[1]==='#3aa55a'?'지선버스 ':'광역버스 ')+br[0];c.l=40}if(kind==='truck'){c.col='#3f6fc0';c.model='포터';c.l=28}if(kind==='police'){c.col='#f2f4f8';c.model='순찰차';c.plate=`경찰 ${ri(10,99)}-${ri(10,99)}`;c.call=pick(['무무 2호','무무 4호','무무 6호','무무 8호']);c.vmax=80}
  FS.cars.push(c);return c;
 }
 return null;
}
function spawnPed(kind,x,y){
 const bx=clamp(Math.floor(PL.x/BW)+ri(-2,2),0,NB-1),by=clamp(Math.floor(PL.y/BW)+ri(-2,2),0,NB-1);
 const p={x:0,y:0,bx,by,t:rnd(0,960),sp:rnd(16,28)*(Math.random()<.5?1:-1),col:pick(SHIRTS),hair:pick(M.HAIR),ph:0,ang:0,ox:0,oy:0,down:0,kind:kind||'ped'};
 if(x!==undefined){p.x=x;p.y=y;p.fixed=1;p.sp=0}else{ringPos(p);if(FS.pInit){for(let k=0;k<8&&Math.hypot(p.x-PL.x,p.y-PL.y)<300;k++){p.bx=clamp(Math.floor(PL.x/BW)+ri(-2,2),0,NB-1);p.by=clamp(Math.floor(PL.y/BW)+ri(-2,2),0,NB-1);p.t=rnd(0,960);ringPos(p)}}if(p.kind==='ped'){const r=Math.random();p.act=r<.12?'jog':r<.24?'dog':r<.38?'shop':r<.5?'phone':r<.56?'stroll2':'';if(p.act==='jog'){p.sp*=2.1;p.col=pick(['#e83a5a','#3ad0c0','#f0c030','#4a8af0'])}if(p.act==='phone')p.sp*=.7;if(p.act==='stroll2')p.sp*=.8}}
 FS.peds.push(p);if(p.kind==='ped'&&!p.fixed&&p.act!=='jog'&&Math.random()<.3){const n=Math.random()<.6?1:ri(2,3),fam=n>1&&Math.random()<.6;for(let i=0;i<n;i++){const f={x:p.x,y:p.y,bx:p.bx,by:p.by,t:p.t,sp:p.sp,col:pick(SHIRTS),hair:pick(M.HAIR),ph:rnd(0,3),ang:p.ang,ox:0,oy:0,down:0,kind:fam&&i>0?'child':'ped',lead:p,fi:i,act:''};FS.peds.push(f)}p.grp=n;if(n===1&&Math.random()<.5)p.pair=1}try{if(!p.fixed)resInit(p)}catch(e){}return p;
}
function thiefAI(p,dt){
 if(p.state==='caught'||p.script){return}
 const tg=PL.car||PL,d=Math.hypot(p.x-tg.x,p.y-tg.y);
 if(!p.run&&d<85){p.run=1;p.fixed=0;FS.footSus=p;ftoast('용의자가 달아납니다! 쫓아가세요','bad');M.sfx('radio')}
 if(!p.run)return;
 if(AD.on&&FS.pull&&FS.pull.state!=='check'){const o=FS.pull;o.state='drive';o.po=0;FS.pull=null;if(FS.proc&&FS.proc.kind==='stop'){FS.proc=null;M.closeModal()}}
 let dx=p.x-tg.x,dy=p.y-tg.y;const m=Math.hypot(dx,dy)||1;dx/=m;dy/=m;p.rn=(p.rn||0)+dt;const fat=p.rn<7?1:Math.max(.5,1-(p.rn-7)*.045);if(p.rn>10&&!p.tired){p.tired=1;ftoast('용의자가 지쳐서 속도가 떨어집니다!','good')}const st=76*fat*dt;
 p.ck=(p.ck||0)+dt;if(p.ck>.5){p.ck=0;if(Math.hypot(p.x-(p.lx??p.x+9),p.y-(p.ly??p.y))<4){p.ra=Math.random()*Math.PI*2;p.rt=.8}p.lx=p.x;p.ly=p.y}
 if(p.rt>0){p.rt-=dt;const ox=Math.sin(p.ra),oy=-Math.cos(p.ra);dx=dx*.3+ox;dy=dy*.3+oy;const mm=Math.hypot(dx,dy)||1;dx/=mm;dy/=mm}
 const free=(x,y)=>!solid(x-3,y-3)&&!solid(x+3,y-3)&&!solid(x-3,y+3)&&!solid(x+3,y+3);
 for(const a of [Math.sin(FS.t*1.3)*.4,.45,-.45,.9,-.9,1.35,-1.35,1.8,-1.8,2.3,-2.3,2.8]){const c=Math.cos(a),s2=Math.sin(a),vx=dx*c-dy*s2,vy=dx*s2+dy*c;if(free(p.x+vx*st,p.y+vy*st)){p.x+=vx*st;p.y+=vy*st;p.ang=Math.atan2(vx,-vy);break}}
 p.ph+=dt*12;
 const dp=Math.hypot(p.x-PL.x,p.y-PL.y);let by=null;
 if(p.state==='fight')return;
 if(!PL.car&&dp<((SK().ctrl||0)>=70?15:10))by='제압';else if(PL.car&&dp<26&&Math.hypot(PL.car.vx,PL.car.vy)<80)by='순찰차로 막아 제압';else if(FS.mumuOn&&!PL.car&&Math.hypot(p.x-MU.x,p.y-MU.y)<9)by='무무가 앞을 막아섬';else{const o=ofcNear(p.x,p.y,9);if(o){by=`${o.name}에게 제압됨`;p.by=o}}
 if(by&&!by.startsWith('순찰차')&&!p.fought&&Math.random()<.7){p.fought=1;brawlStart(p,p.sn||'도주 용의자');return}
 if(by){p.state='caught';p.run=0;p.fixed=1;FS.footSus=null;M.sfx('win');ftoast(`용의자 ${by}! 다가가서 체포하세요`,'good');if(by.startsWith('무무'))M.sfx('bark');if(p.by&&AS().arrest)later(3,()=>autoArrestPed(p,p.by));return}
 if(dp>450){p.lost=(p.lost||0)+dt*.5;if(p.lost>6&&(p.cctv||0)<6){p.cctv=(p.cctv||0)+1;p.lost=0;FS.cctvSee={x:p.x,y:p.y,t:FS.t};cctvLog(`도보 용의자 — ${dname(distAt(p.x,p.y))}`);radio(`CCTV 통합관제센터에서 무무 1호, 도주 용의자 ${dname(distAt(p.x,p.y))} 방면 골목 이동 중. 화면으로 추적 중.`,'warn','무무 1호, 알았다. 추적 계속.')}if(p.lost>15){p.gone=1;FS.footSus=null;FS.score-=8;radio('도보 도주 용의자를 놓쳤습니다','bad');wantAdd(p,p.majWhy||p.sn||'도주')}}else p.lost=0;
}
function ringPos(p){const x0=p.bx*BW+184,y0=p.by*BW+184,w=240;let t=((p.t%960)+960)%960,x,y,a;
 if(t<w){x=x0+t;y=y0;a=Math.PI/2}else if(t<2*w){x=x0+w;y=y0+t-w;a=Math.PI}else if(t<3*w){x=x0+w-(t-2*w);y=y0+w;a=-Math.PI/2}else{x=x0;y=y0+w-(t-3*w);a=0}
 if(p.sp<0)a+=Math.PI;p.x=x+p.ox;p.y=y+p.oy;p.ang=a}
function initCity(){
 FS.cars=[];FS.peds=[];
 for(let i=0;i<3;i++)FS.cars.push(mkCar({x:STN.x+45+i*34,y:STN.y+147,ang:Math.PI,kind:'police',col:'#f2f4f8',model:'순찰차',plate:`경찰 ${ri(10,99)}-${ri(10,99)}`,state:'parked',spd:0}));
 for(let i=0;i<PSPOT.length;i++){if(i%3===2)continue;const [x,y,a]=PSPOT[i];const c=mkCar({x,y,ang:a,kind:'police',col:i%5===4?'#16181d':'#f2f4f8',model:i%5===4?'경찰 승합차':'순찰차',plate:`경찰 ${ri(10,99)}-${ri(10,99)}`,state:'parked',spd:0});if(i%5===4)c.vt='swatv';c.pspot=i;FS.cars.push(c)}
 for(let i=0;i<26;i++)spawnCiv();FS.pInit=0;for(let i=0;i<60;i++)spawnPed();FS.pInit=1;
}

/* ================= AI ================= */
function decide(c,kk){
 const vert=c.dir%2===1,road=Math.round((c.lane-80)/BW);
 const Ix=vert?road:kk,Iy=vert?kk:road;
 const can=d=>d===0?Ix<NB:d===2?Ix>0:d===1?Iy<NB:Iy>0;
 const right=(c.dir+1)%4,left=(c.dir+3)%4;
 const op=[[c.dir,c.state==='flee'?.5:.6],[right,.22],[left,.18]].filter(o=>can(o[0]));
 let tot=op.reduce((a,o)=>a+o[1],0),r=Math.random()*tot;c.turn=op.length?op[op.length-1][0]:(c.dir+2)%4;
 for(const o of op){r-=o[1];if(r<=0){c.turn=o[0];break}}c.I=[Ix,Iy];
 if(c.state==='unit'&&FS.suspect&&op.length&&Math.random()<.88){const tx=FS.suspect.x-c.x,ty=FS.suspect.y-c.y;let best=-1e9;for(const o of op){const sc=DV[o[0]][0]*tx+DV[o[0]][1]*ty;if(sc>best){best=sc;c.turn=o[0]}}}
}
/* ================= public transit: bus, taxi, subway, rail ================= */
const BSTOPS=[],BSIDX={},TSTANDS=[],TFX=[];
const BROUTE=[['143','#2a62c9'],['262','#2a62c9'],['470','#2a62c9'],['7016','#3aa55a'],['6411','#3aa55a'],['1711','#3aa55a'],['9401','#d23a3a'],['M7106','#d23a3a']];
const RAIL={y:(NB-1)*BW+216,st:null,arm:new Float32Array(NB+1),dn:new Uint8Array(NB+1)};
const SUBN=['시청','중앙시장','무무대','신무무','한강'];
(function(){let id=0;const Rb=mul(9311);
 const mk=(axis,road,dir,ax)=>{const v=axis==='v',ln=laneOf(dir,road,1),b0=road*BW,sh=(dir===0||dir===3)?b0+172:b0-12;
  const s={id:++id,axis,road,dir,ax,x:v?ln:ax,y:v?ax:ln,sx:v?sh:ax,sy:v?ax:sh,wait:Rb()*4|0,ad:Rb()*4|0,bus:null,al:0};BSTOPS.push(s);(BSIDX[axis+road]=BSIDX[axis+road]||[]).push(s)};
 for(let r=1;r<NB;r+=2)for(let bx=0;bx<NB;bx++)mk('h',r,(bx+r)%2?2:0,bx*BW+((bx+r)%2?338:270));
 for(let k=2;k<NB;k+=2)for(let by=0;by<NB-1;by++)mk('v',k,(by+k)%2?3:1,by*BW+((by+k)%2?338:270));
 for(let by=0;by<NB;by++)for(let bx=0;bx<NB;bx++){const k=DMAP[by][bx];if(k==='V')RAIL.st={x:bx*BW+304,y:RAIL.y,bx};
  if('DMANV'.includes(k)&&by<NB-1&&TSTANDS.length<7)TSTANDS.push({x:bx*BW+224,y:(by+1)*BW-7.5,road:by+1,q:[],rt:0,dt:0})}
 let si=0;for(const b of BLD)if(b.kind==='subway')b.sname=`지하철 ${SUBN[si++%SUBN.length]}역`;
 // ground paint
 const g=G.getContext('2d'),y=RAIL.y;if(JOS)return;
 for(let x=0;x<MPX;x+=TS){const cx=x%BW,rd=cx<160,sw=!rd&&(cx<208||cx>=400);
  if(rd){g.fillStyle='#26272b';g.fillRect(x,y-9,TS,18);g.fillStyle='#e8e8e8';if(cx<64)g.fillRect(x,y-37,TS,2);else g.fillRect(x,y+35,TS,2);g.fillStyle='rgba(232,194,58,.9)';if(cx===16||cx===80){g.fillRect(x,y-60,TS,1)}}
  else if(sw){g.fillStyle='#8d8a84';g.fillRect(x,y-8,TS,16);g.fillStyle='#e2c13a';g.fillRect(x,y-11,TS,1);g.fillRect(x,y+10,TS,1)}
  else{g.fillStyle='#6e655a';g.fillRect(x,y-8,TS,16);g.fillStyle='#7c7366';for(let i=0;i<10;i++)g.fillRect(x+(Math.random()*16|0),y-8+(Math.random()*16|0),1,1);g.fillStyle='#4f3d2c';for(let i=0;i<16;i+=5)g.fillRect(x+i,y-7,2,14)}
  g.fillStyle='#34363a';g.fillRect(x,y-5,TS,2);g.fillRect(x,y+3,TS,2);g.fillStyle='#c9ccd2';g.fillRect(x,y-5,TS,1);g.fillRect(x,y+3,TS,1)}
 if(RAIL.st){const x0=RAIL.st.bx*BW+208;g.fillStyle='#b9b2a4';g.fillRect(x0,y+8,192,18);g.fillStyle='#f2f2f2';g.fillRect(x0,y+8,192,1);g.fillStyle='#e8c23a';g.fillRect(x0,y+12,192,2);g.fillStyle='#7a7468';for(let i=12;i<192;i+=28)g.fillRect(x0+i,y+19,8,3)}
 g.save();g.setLineDash([4,3]);g.lineWidth=1;g.font='bold 7px sans-serif';g.textAlign='center';g.textBaseline='middle';
 for(const s of BSTOPS){const v=s.axis==='v',sg=s.dir<2?1:-1,a0=s.ax-sg*28,a1=s.ax+sg*28,lo=Math.min(a0,a1),L=Math.abs(a1-a0),ln=v?s.x:s.y;g.strokeStyle='#e2c13a';
  if(v)g.strokeRect(ln-7,lo,14,L);else g.strokeRect(lo,ln-7,L,14);g.fillStyle='rgba(226,193,58,.85)';g.save();g.translate(v?ln:lo+L/2,v?lo+L/2:ln);if(v)g.rotate(Math.PI/2);g.fillText('버스',0,0);g.restore()}
 for(const t of TSTANDS){g.strokeStyle='#f08a24';g.strokeRect(t.x-8,t.y-8,84,15);g.fillStyle='rgba(240,138,36,.9)';g.fillText('택시',t.x+34,t.y-11)}
 g.restore();
})();
/* ===== Joseon era: repaint ground — dirt roads, earthen paths, stone walls ===== */
(function(){if(!JOS)return;const g=G.getContext('2d'),m=MMc.getContext('2d'),R5=mul(1592);
 const rep={0:'#a68d68',1:'#bba985',3:'#b3a07c',6:'#b3a07c',7:'#b3a07c',9:'#ad9b76',12:'#b3a07c'};
 const mmc={0:'#8a7454',1:'#a08e6c',3:'#9a8868',6:'#9a8868',7:'#9a8868',9:'#94825e',12:'#9a8868'};
 for(let ty=0;ty<MT;ty++)for(let tx=0;tx<MT;tx++){const t=TT[ti(tx,ty)],c=rep[t];if(!c||SOL[ti(tx,ty)])continue;const px=tx*TS,py=ty*TS;
  g.fillStyle=c;g.fillRect(px,py,TS,TS);m.fillStyle=mmc[t];m.fillRect(tx,ty,1,1);
  for(let i=0;i<9;i++){g.fillStyle=R5()<.5?sh(c,-.07):sh(c,.07);g.fillRect(px+(R5()*16|0),py+(R5()*16|0),1+(R5()<.2),1)}
  if(t===0){const vx=rx(tx),vy=rx(ty),inV=vx<10,inH=vy<10;g.fillStyle='rgba(90,66,40,.22)';
   if(inV&&!inH){g.fillRect(px+3,py,2,TS);g.fillRect(px+11,py,2,TS)}else if(inH&&!inV){g.fillRect(px,py+3,TS,2);g.fillRect(px,py+11,TS,2)}
   if(R5()<.04){g.fillStyle='rgba(70,50,30,.25)';g.beginPath();g.ellipse(px+8,py+8,3+R5()*3,2,R5()*3,0,7);g.fill()}
   if(R5()<.02){g.fillStyle='#7a7468';g.fillRect(px+(R5()*12|0),py+(R5()*12|0),3,2)}}
  if(t===1){if(R5()<.1){g.fillStyle='#8f897c';g.fillRect(px+(R5()*12|0),py+(R5()*12|0),3,2)}
   const nr=(dx,dy)=>{const a=tx+dx,c2=ty+dy;return a>=0&&c2>=0&&a<MT&&c2<MT&&TT[ti(a,c2)]===0};
   g.fillStyle='#857e70';if(nr(-1,0))g.fillRect(px,py,2,TS);if(nr(1,0))g.fillRect(px+14,py,2,TS);if(nr(0,-1))g.fillRect(px,py,TS,2);if(nr(0,1))g.fillRect(px,py+14,TS,2);
   const lot=(dx,dy)=>{const a=tx+dx,c2=ty+dy;if(a<0||c2<0||a>=MT||c2>=MT)return false;const u=TT[ti(a,c2)];return u!==0&&u!==1&&u!==5&&u!==8&&u!==11};
   const wall=(x,y,w,h)=>{g.fillStyle='#5e5a52';g.fillRect(x,y,w,h);for(let i=0;i<(w>h?w:h);i+=4){g.fillStyle=(i/4+tx+ty)%2?'#9a958a':'#7e7a70';w>h?g.fillRect(x+i,y,3,h-1):g.fillRect(x,y+i,w-1,3)}g.fillStyle='#4a3a2a';w>h?g.fillRect(x,y,w,1):g.fillRect(x,y,1,h)};
   if(lot(1,0))wall(px+12,py,4,TS);if(lot(-1,0))wall(px,py,4,TS);if(lot(0,1))wall(px,py+12,TS,4);if(lot(0,-1))wall(px,py,TS,4)}
  if(t===6||t===3||t===7||t===12){if((tx+ty)%5===0){g.strokeStyle='rgba(120,100,70,.25)';g.lineWidth=1;g.beginPath();g.arc(px+8,py+8,5,.2,2.2);g.stroke()}}
  if(t===9){if((tx*7+ty*3)%11===0){g.fillStyle='#8a7a5a';g.fillRect(px+6,py+4,3,8)}}}
 for(const b2 of BLD){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(b2.x+4,b2.y+5,b2.w,b2.h)}
 g.fillStyle='#3a2a1a';g.fillRect(STN.x+60,STN.y+170,72,18);g.fillStyle='#e8c860';g.font='bold 13px serif';g.textAlign='center';g.fillText('\u6355\u76DC\u5EF3',STN.x+96,STN.y+184);
})();
function bsName(s){return s.nm||(s.nm=`${dname(distAt(s.sx,s.sy))} ${['입구','앞','사거리','중앙','시장'][s.id%5]}`)}
function tfx(x,y,vx,vy,life,col,fin){if(TFX.length<80)TFX.push({x,y,vx,vy,t0:FS.t,life,col:col||pick(SHIRTS),fin:fin||0})}
function busStopChk(c){if(c.sub!==1)return;const v=c.dir%2===1,road=Math.round((c.lane-80)/BW),L=BSIDX[(v?'v':'h')+road];if(!L)return;const pos=v?c.y:c.x,sg=c.dir<2?1:-1;
 for(const s of L){if(s.dir!==c.dir||c.lastStop===s.id)continue;const d=(s.ax-pos)*sg;if(d>0&&d<90)c.bsT=FS.t+.25;
  if(d>-4&&d<12){c.lastStop=s.id;c.stopT=rnd(4,6.5);c.bsAt=s;s.bus=c;s.al=0;if(Math.hypot(c.x-PL.x,c.y-PL.y)<260)M.sfx('busdoor');break}}}
function railGap(c){if(c.dir%2!==1)return 999;const k=Math.round((c.lane-80)/BW);if(k<0||k>NB||!RAIL.dn[k])return 999;const line=c.dir===1?RAIL.y-40:RAIL.y+40,d=(line-c.y)*(c.dir===1?1:-1);return d>-4&&d<180?d+2:999}
function transitUpdate(dt){
 if(JOS){marineUpdate(dt);lifeUpdate(dt);inbUpdate();return}
 // bus stops: waiting/boarding
 FS.tsT=(FS.tsT||0)-dt;if(FS.tsT<=0){FS.tsT=.7;
  for(const s of BSTOPS){if(Math.abs(s.sx-PL.x)>760||Math.abs(s.sy-PL.y)>760)continue;const b=s.bus;
   if(b&&!b.dead&&b.stopT>0&&b.bsAt===s){if(s.wait>0){s.wait--;const ox=s.axis==='v'?(s.x-s.sx)*.5:0,oy=s.axis==='v'?0:(s.y-s.sy)*.5;tfx(s.sx,s.sy,ox*1.6,oy*1.6,.8,null,1)}
    if(!s.al){s.al=1;for(let i=0,n=ri(0,3);i<n;i++){const a=s.axis==='v';tfx(s.sx+(a?0:rnd(-4,4)),s.sy+(a?rnd(-4,4):0),a?0:rnd(-16,16),a?rnd(-16,16):0,3.2)}}}
   else{s.bus=null;if(Math.random()<.05&&s.wait<6)s.wait++}}
  // keep minimum buses
  FS.bsN=(FS.bsN||0)-.7;if(FS.bsN<=0){FS.bsN=5;if(FS.cars.filter(c=>c.kind==='bus'&&Math.hypot(c.x-PL.x,c.y-PL.y)<1000).length<4){FS.forceKind='bus';spawnCiv();FS.forceKind=null}}
  // subway foot traffic
  for(const b of BLD){if(b.kind!=='subway'&&b.kind!=='rail')continue;if(Math.abs(b.x-PL.x)>600||Math.abs(b.y-PL.y)>600||Math.random()>.45)continue;const dx=b.x+b.w/2,dy=b.y+b.h+3;
   if(Math.random()<.5)tfx(dx+rnd(-4,4),dy,rnd(-14,14),rnd(10,18),3.5);else{const ox=rnd(-34,34),oy=rnd(26,40);tfx(dx+ox,dy+oy,-ox/2.4,-oy/2.4,2.4,null,2)}}}
 // taxi pickups
 for(const c of FS.cars){if(c.kind!=='taxi'||c.state!=='drive'||c.sub!==1)continue;
  if(!c.fare&&FS.t>(c.hcd||0)&&c.spd>15&&Math.random()<dt/16&&Math.hypot(c.x-PL.x,c.y-PL.y)<520){c.stopT=3.2;c.hail=FS.t+2.2;c.fare=1;c.hcd=FS.t+30;c.fe=FS.t+rnd(25,50);c.hcol=pick(SHIRTS)}
  else if(c.fare&&c.fe&&FS.t>c.fe&&c.spd>15){c.stopT=2.6;c.fare=0;c.fe=0;c.hcd=FS.t+12;const [ox,oy]=curbOf(c);tfx(c.x+ox,c.y+oy,ox*1.4,oy*1.4,3)}}
 // taxi stand queue
 for(const st of TSTANDS){st.q=st.q.filter(c=>!c.dead&&c.state==='parked'&&c.stand===st);const far=Math.abs(st.x-PL.x)>900||Math.abs(st.y-PL.y)>900;
  st.q.forEach((c,i)=>{const tx=st.x+i*28;c.x+=(tx-c.x)*Math.min(1,dt*1.5)});
  if(far)continue;
  if(st.q.length<3&&FS.t>st.rt){st.rt=FS.t+rnd(8,16);const c=mkCar({kind:'taxi',state:'parked',x:st.x+st.q.length*28+40,y:st.y,ang:DA[2],dir:2,spd:0});c.col=pick(['#f08a24','#f08a24','#d9dbe0','#1d1f25']);c.model=c.col==='#1d1f25'?'모범택시':'택시';c.stand=st;c.sub=1;c.lane=laneOf(2,st.road,1);FS.cars.push(c);st.q.push(c)}
  if(st.q.length&&FS.t>st.dt){if(!st.dt){st.dt=FS.t+rnd(10,25);continue}st.dt=FS.t+rnd(18,34);const c=st.q.shift();tfx(c.x,c.y-14,0,8,1,null,1);c.state='drive';c.stand=null;c.spd=8;c.fare=1;c.fe=FS.t+rnd(30,60);c.hcd=FS.t+20}}
 // passenger fx
 for(const f of TFX){f.x+=f.vx*dt;f.y+=f.vy*dt}for(let i=TFX.length-1;i>=0;i--)if(FS.t-TFX[i].t0>TFX[i].life)TFX.splice(i,1);
 trainUpdate(dt);marineUpdate(dt);lifeUpdate(dt);inbUpdate();
 if(!FS.rgT){FS.rgT=1;ftoast(`📍 관할: ${KN(CITYN())} · ${DONGS.length}개 동`,'info')}
}
function curbOf(c){return c.dir===0?[0,12]:c.dir===2?[0,-12]:c.dir===1?[-12,0]:[12,0]}
/* ---------- railway: trains, level crossings ---------- */
const TRT={KTX:{n:8,L:30,v:200,b:'#eef1f5',s:'#1f4fa0',s2:'#c8a24a',nm:'KTX'},ITX:{n:6,L:30,v:150,b:'#f2f2f2',s:'#c8202c',s2:'#555',nm:'ITX-새마을'},MUG:{n:7,L:30,v:130,b:'#e6dcc6',s:'#c8323c',s2:'#2a3a6a',nm:'무궁화호'},FRT:{n:12,L:28,v:95,b:'#6a4a32',s:'#3a2a1c',s2:'#999',nm:'화물열차'}};
function trainUpdate(dt){let T=FS.rtrain;
 if(!T){FS.trT=(FS.trT??14)-dt;if(FS.trT<=0){FS.trT=rnd(30,55);const k=pick(['KTX','KTX','ITX','MUG','FRT']),D=TRT[k],dir=Math.random()<.5?1:-1,len=D.n*D.L;
  FS.rtrain=T={k,D,dir,x:dir>0?-30:MPX+30,v:D.v*.8,len,stopX:k!=='FRT'&&RAIL.st?RAIL.st.x+dir*len/2:null,dw:0,served:0,horn:0,a:0,b:0,cc:Array.from({length:D.n},()=>pick(['#2f6fa8','#b8452c','#3a7a4a','#c8a03a','#6a6a72']))}}}
 if(T){let vt=T.D.v;
  if(T.stopX!=null&&!T.served){const d=(T.stopX-T.x)*T.dir;vt=Math.min(vt,Math.sqrt(Math.max(0,2*60*d)));if(d<1.5){T.v=0;vt=0;T.dw+=dt;
   if(!T.ar){T.ar=1;if(Math.hypot(RAIL.st.x-PL.x,RAIL.y-PL.y)<600){M.sfx('busdoor');ftoast(`🚆 ${T.D.nm} 무무역 도착`)}for(let i=0;i<8;i++)tfx(T.x-T.dir*rnd(10,T.len-10),RAIL.y+12,rnd(-6,6),rnd(10,20),3.2)}
   if(T.dw>3&&T.dw<6&&Math.random()<dt*2)tfx(T.x-T.dir*rnd(10,T.len-10),RAIL.y+34,0,-14,1.5,null,1);if(T.dw>8){T.served=1;if(Math.hypot(RAIL.st.x-PL.x,RAIL.y-PL.y)<600)M.sfx('thorn')}}}
  T.v+=clamp(vt-T.v,-120*dt,45*dt);T.x+=T.dir*T.v*dt;T.a=Math.min(T.x,T.x-T.dir*T.len);T.b=Math.max(T.x,T.x-T.dir*T.len);
  if(!T.horn&&Math.abs(T.x-PL.x)<520&&Math.abs(RAIL.y-PL.y)<420&&(PL.x-T.x)*T.dir>0){T.horn=1;M.sfx('thorn')}
  if((T.dir>0&&T.a>MPX+60)||(T.dir<0&&T.b<-60))FS.rtrain=T=null}
 // crossing gates
 let bell=0;for(let k=0;k<=NB;k++){const x0=k*BW-9,x1=k*BW+169,m=T?140+T.v*3.2:0,dn=T&&T.b>x0-m&&T.a<x1+m&&!(T.v<1&&(T.b<x0-20||T.a>x1+20))?1:0;
  RAIL.dn[k]=dn;RAIL.arm[k]=clamp(RAIL.arm[k]+(dn?dt*.7:-dt*.8),0,1);if(dn&&Math.abs(k*BW+80-PL.x)<460&&Math.abs(RAIL.y-PL.y)<460)bell=1}
 if(bell){FS.bellT=(FS.bellT||0)-dt;if(FS.bellT<=0){FS.bellT=.62;M.sfx('xbell')}}
 if(T){// track collision
  for(const c of FS.cars){if(c===PL.car||Math.abs(c.y-RAIL.y)>12||c.x<T.a-6||c.x>T.b+6)continue;c.y=RAIL.y+(c.dir===3?-18:18)}
  if(Math.abs(PL.y-RAIL.y)<11&&PL.x>T.a-6&&PL.x<T.b+6&&FS.t>(FS.trHit||0)){FS.trHit=FS.t+3;const s=PL.y<RAIL.y?-1:1,o=PL.car;if(o){o.y=RAIL.y+s*26;o.spd=0;o.vx=o.vy=0;o.hp=Math.max(10,(o.hp||100)-30);PL.y=o.y}else PL.y=RAIL.y+s*20;
   M.sfx('thud');ftoast('🚆 열차 충돌 위험! 차단기가 내려가면 절대 진입하지 마세요','bad')}}
}
/* ---------- drawing ---------- */
const TPAL=['#d06a8a','#4a7ac0','#6a8a5a','#e0b040','#8a5ab0','#e86a3a','#3aa0a0','#f2f2f2'];
function tPerson(b,x,y,col,a){b.globalAlpha=a;b.fillStyle='rgba(0,0,0,.25)';b.fillRect(x-1,y+1,4,2);b.fillStyle=col;b.fillRect(x-2,y-2,4,3);b.fillStyle='#e6b98f';b.fillRect(x-1,y-4,2,2);b.fillStyle='#2a1a10';b.fillRect(x-1,y-5,2,1);b.globalAlpha=1}
function drawTransitG(b,S2,bw,bh){
 drawMarine(b,S2,bw,bh);if(!JOS)drawAmuseG(b,S2,bw,bh);drawLife(b,S2,bw,bh);drawDoorFx(b,S2);drawRtsG(b,S2,bw,bh);if(JOS)return;
 for(const B of BLD){if(B.kind!=='subway'&&B.kind!=='rail')continue;const [X,Y]=S2(B.x+B.w/2,B.y+B.h);if(X<-50||Y<-30||X>bw+50||Y>bh+30)continue;const r=B.kind==='rail';
  b.fillStyle='rgba(0,0,0,.3)';b.fillRect(X-11,Y+1,24,10);b.fillStyle='#2c3440';b.fillRect(X-12,Y,24,9);b.fillStyle='#7d99ad';b.fillRect(X-11,Y+1,22,2);b.fillStyle='#3e4856';for(let i=4;i<9;i+=2)b.fillRect(X-9,Y+i,18,1);
  b.fillStyle='#2a2c30';b.fillRect(X+15,Y-4,1,12);b.fillStyle=r?'#1f4fa0':'#3aa55a';b.beginPath();b.arc(X+15.5,Y-6,4.5,0,7);b.fill();b.fillStyle='#fff';b.font='bold 6px sans-serif';b.textAlign='center';b.fillText(r?'K':'2',X+15.5,Y-4)}
 for(const s of BSTOPS){const [X,Y]=S2(s.sx,s.sy);if(X<-40||Y<-40||X>bw+40||Y>bh+40)continue;const v=s.axis==='v',far=(s.dir===0||s.dir===3)?1:-1;
  b.save();b.translate(X,Y);if(v)b.transform(0,1,far,0,0,0);else if(far<0)b.transform(1,0,0,-1,0,0);
  b.fillStyle='rgba(0,0,0,.28)';b.fillRect(-14,-1,32,9);b.fillStyle='rgba(170,205,225,.55)';b.fillRect(-16,4,32,2);b.fillStyle='#39424f';b.fillRect(-16,-3,32,7);b.fillStyle='#55606f';b.fillRect(-16,-3,32,1);
  b.fillStyle=['#e8d36a','#7ac0e8','#e88aa8','#9ae07a'][s.ad];b.fillRect(11,-2,4,5);b.fillStyle='#14161a';b.fillRect(-12,-2,8,3);b.fillStyle='#ffb020';b.fillRect(-11,-1,2,1);b.fillStyle='#4ae070';b.fillRect(-8,-1,3,1);
  b.fillStyle='#2a2c30';b.fillRect(-21,-6,1,9);b.fillStyle='#2a62c9';b.beginPath();b.arc(-20.5,-7,3,0,7);b.fill();b.fillStyle='#fff';b.fillRect(-21.5,-8,2,2);b.restore();
  for(let i=0;i<s.wait;i++){const u=-11+i*4.5,w=v?(far*(i%2?2:0)):(far*(i%2?2:0));const px=v?X+w+far*2:X+u,py=v?Y+u:Y+w+far*2;tPerson(b,px,py,TPAL[(s.id*3+i)%TPAL.length],1)}}
 for(const t of TSTANDS){const [X,Y]=S2(t.x-14,t.y-12);if(X<-30||Y<-30||X>bw+30||Y>bh+30)continue;b.fillStyle='#2a2c30';b.fillRect(X,Y,1,9);b.fillStyle='#f08a24';b.fillRect(X-4,Y-4,9,5);b.fillStyle='#fff';b.fillRect(X-2,Y-3,5,1);b.fillRect(X-2,Y-1,5,1);
  const nq=(t.q.length?1:0)+((FS.t*0.3+t.x)%3|0);for(let i=0;i<Math.min(3,nq);i++)tPerson(b,X+4+i*5,Y+6,TPAL[(i*5+(t.x|0))%TPAL.length],1)}
 for(const f of TFX){const [X,Y]=S2(f.x,f.y);if(X<-10||Y<-10||X>bw+10||Y>bh+10)continue;const e=FS.t-f.t0,r=f.life-e;let a=Math.min(1,e/.3,r/.6);if(f.fin===1)a=Math.min(a,r/f.life+.2);tPerson(b,X,Y,f.col,clamp(a,0,1))}
}
function drawTransitTop(b,S2,bw,bh){
 if(JOS)return;
 for(const c of FS.cars){if(c.kind!=='bus'&&c.kind!=='taxi')continue;const [x,y]=S2(c.x,c.y);if(x<-40||y<-40||x>bw+40||y>bh+40)continue;
  if(c.kind==='bus'&&c.route){b.save();b.translate(x,y);b.rotate(c.ang);b.fillStyle='rgba(255,255,255,.75)';b.fillRect(-4,-c.l/2+3,8,2);b.fillStyle='#ffe066';b.fillRect(-5,-c.l/2,10,1);b.restore();
   b.font='bold 6px sans-serif';b.textAlign='center';const w=b.measureText(c.route).width+4;b.fillStyle=c.col;b.fillRect(x-w/2,y-3,w,7);b.fillStyle='#fff';b.fillText(c.route,x,y+3)}
  if(c.kind==='taxi'){b.save();b.translate(x,y);b.rotate(c.ang);b.fillStyle=c.col==='#1d1f25'?'#f5c518':'#f6f6f6';b.fillRect(-3,-2,6,3);if(!c.fare&&!c.stand?1:c.stand){b.fillStyle='#ff3030';b.fillRect(-3,-c.l/2+4,6,2)}b.restore();
   if(c.hail>FS.t){const [ox,oy]=curbOf(c);tPerson(b,x+ox,y+oy,c.hcol||'#4a7ac0',1)}}}
 // train
 const T=FS.rtrain;if(T){const D=T.D,y=RAIL.y;
  for(let i=0;i<D.n;i++){const cx=T.x-T.dir*(i+.5)*D.L,[X,Y]=S2(cx,y);if(X<-40||X>bw+40||Y<-20||Y>bh+20)continue;const w=D.L-2,x0=X-w/2,y0=Y-6;
   b.fillStyle='rgba(0,0,0,.32)';b.fillRect(x0+2,y0+3,w,12);
   if(T.k==='FRT'){b.fillStyle='#3a3a40';b.fillRect(x0,y0+1,w,10);if(i>0){b.fillStyle=T.cc[i];b.fillRect(x0+1,y0,w-2,12);b.fillStyle='rgba(0,0,0,.18)';for(let j=3;j<w-2;j+=3)b.fillRect(x0+j,y0,1,12)}else{b.fillStyle='#d24a2a';b.fillRect(x0,y0,w,12);b.fillStyle='#f2c230';b.fillRect(x0,y0+5,w,2)}continue}
   b.fillStyle=D.b;b.fillRect(x0,y0,w,12);b.fillStyle='rgba(0,0,0,.08)';b.fillRect(x0,Y-1,w,2);b.fillStyle=D.s;b.fillRect(x0,y0+9,w,2);b.fillRect(x0,y0+1,w,1);b.fillStyle=D.s2;b.fillRect(x0,y0+11,w,1);
   if(T.k==='KTX'&&(i===1||i===D.n-2)){b.fillStyle='#555';b.fillRect(X-3,Y-2,6,1);b.fillRect(X-1,Y-4,1,3)}
   const lead=i===0,tail=i===D.n-1;if(lead||tail){const fx=lead?T.dir:-T.dir,ex=X+fx*w/2;b.fillStyle=D.b;b.beginPath();b.moveTo(ex,y0);b.lineTo(ex+fx*(T.k==='KTX'?9:4),Y);b.lineTo(ex,y0+12);b.fill();b.fillStyle='#1a2a3a';b.fillRect(ex-fx*4-1,y0+3,2,6);
    if(lead){b.fillStyle='#fff6b0';b.fillRect(ex+fx*2,y0+2,1,2);b.fillRect(ex+fx*2,y0+8,1,2)}else{b.fillStyle='#ff3a3a';b.fillRect(ex,y0+2,1,2);b.fillRect(ex,y0+8,1,2)}}}}
 // crossing gates & lights
 const blink=Math.floor(FS.t*3)%2;
 for(let k=0;k<=NB;k++){const a=RAIL.arm[k];for(const side of [0,1]){const px=side?k*BW+181:k*BW-21,py=side?RAIL.y+26:RAIL.y-26,[X,Y]=S2(px,py);if(X<-90||X>bw+90||Y<-40||Y>bh+40)continue;const dirx=side?-1:1,L=6+70*a;
   b.fillStyle='rgba(0,0,0,.3)';b.fillRect(X+(dirx>0?0:-L),Y+2,L,2);for(let j=0;j<L;j+=8){b.fillStyle=(j/8|0)%2?'#f4f4f4':'#d42a2a';b.fillRect(dirx>0?X+j:X-j-Math.min(8,L-j),Y-1,Math.min(8,L-j),2)}
   b.fillStyle='#2a2c30';b.fillRect(X-2,Y-2,4,4);b.fillStyle='#f4f4f4';b.fillRect(X-4+side*0,Y-8,8,1);b.fillRect(X-1,Y-11,1,7);
   const on=RAIL.dn[k];b.fillStyle=on&&blink?'#ff2a2a':'#5a1a1a';b.fillRect(X-4,Y-6,3,3);b.fillStyle=on&&!blink?'#ff2a2a':'#5a1a1a';b.fillRect(X+1,Y-6,3,3);
   if(on){b.fillStyle='rgba(255,40,40,.18)';b.beginPath();b.arc(X+(blink?-3:3),Y-5,7,0,7);b.fill()}}}
 drawAmuseTop(b,S2,bw,bh);
}
/* ---------- ride menu ---------- */
function tDest(){if(FS._td)return FS._td;const L=[],door=b=>{let x=b.x+b.w/2,y=b.y+b.h+12;for(let i=0;i<10&&solid(x,y);i++)y+=8;return [x,y]};
 const K=[['police','🚓',()=>dname('station')],['prison','🏛',()=>dname('jail')],['hospital','🏥',()=>dname('hosp')],['phosp','🏥',()=>dname('phosp')],['fire','🚒',()=>dname('fire')],['term','✈',()=>dname('airport')],['rail','🚆',()=>'무무 기차역'],['dept','🛍',()=>dname('dept')],['bank','🏦',()=>dname('bank')],['school','🏫',()=>dname('school')],['palace','🏯',()=>dname('tour')],['night','🌃',()=>dname('night')],['academy','🎯',()=>dname('acad')],['swat','🛡',()=>dname('swat')],['factory','🏭',()=>dname('ind')]];
 for(const [k,ic,n] of K){const bs=BLD.filter(b=>b.kind===k&&(k!=='police'||b.d==='station'));if(!bs.length)continue;const b=bs.sort((p,q)=>q.w*q.h-p.w*p.h)[0],[x,y]=door(b);L.push({n:n(),ic,x,y})}
 for(const b of BLD)if(b.kind==='subway'){const [x,y]=door(b);L.push({n:b.sname,ic:'🚇',x,y,b})}
 {const pp=PIERS.find(p=>p.kind==='police');L.push({n:'해양경찰 부두',ic:'⚓',x:pp.x+pp.w/2,y:pp.y+24})}L.push({n:'무무랜드 (놀이동산)',ic:'🎡',x:AGATE.x+20,y:AGATE.y});for(const p of MTN)L.push({n:`${p.n} 등산로 입구`,ic:'⛰',x:p.tr[0][0],y:p.tr[0][1]});
 return FS._td=L}
function tFare(mode,d){const m=Math.hypot(d.x-PL.x,d.y-PL.y)*1.5;return mode==='bus'?1500:mode==='sub'?1400+Math.max(0,Math.ceil((m-1500)/800))*100:4800+Math.max(0,Math.ceil((m-1600)/131))*100}
function transitCtx(){
 const sb=BLD.find(b=>(b.kind==='subway'||b.kind==='rail')&&PL.x>b.x-16&&PL.x<b.x+b.w+16&&PL.y>b.y-16&&PL.y<b.y+b.h+22);
 if(sb)return {t:sb.kind==='rail'?'🚆 무무역 · 승차/입장':`🚇 ${sb.sname} · 승차/입장`,f:()=>transMenu('sub',sb)};
 const st=TSTANDS.find(s=>s.q.length&&PL.x>s.x-30&&PL.x<s.x+90&&Math.abs(PL.y-s.y)<26);if(st)return {t:'🚕 택시 승차장 · 택시 타기',f:()=>transMenu('taxi',st)};
 const tx=nearest(FS.cars,28,o=>o.kind==='taxi'&&o.state==='drive'&&o.spd<5&&!o.fare);if(tx)return {t:'🚕 택시 타기',f:()=>transMenu('taxi',tx)};
 const bs=BSTOPS.find(s=>Math.abs(PL.x-s.sx)<24&&Math.abs(PL.y-s.sy)<24);if(bs)return {t:`🚌 ${bsName(bs)} 정류장 · 버스 타기`,f:()=>transMenu('bus',bs)};
 return null}
function transMenu(mode,src){
 if(FS.custody){ftoast('피의자 호송 중에는 대중교통을 이용할 수 없습니다 — 순찰차로 호송하세요','warn');return}
 let D=tDest();if(mode==='sub')D=D.filter(d=>d.b&&d.b!==src).concat(src.kind==='subway'&&RAIL.st?D.filter(d=>d.ic==='🚆'):[]);if(mode==='taxi')D=D.concat(DCEN.filter(Boolean).map(c=>({n:KN(c.n),ic:'📍',x:c.x,y:c.y})));
 FS.proc={kind:'trans',mode,src,D};const ic={bus:'🚌',taxi:'🚕',sub:'🚇'}[mode];
 const T=mode==='bus'?`${bsName(src)} 정류장`:mode==='taxi'?'택시':src.kind==='rail'?'무무역 (기차·지하철 환승)':src.sname;
 const info=mode==='bus'?`노선 ${BROUTE.map(r=>r[0]).slice(0,5).join(' · ')} 운행 중 · 교통카드 1,500원 · 목적지와 가장 가까운 정류장에 내립니다`:mode==='taxi'?'기본요금 4,800원 · 거리 요금 131m당 100원 · 목적지 앞까지':`2호선 · 기본 1,400원 · ${FS.rtrain&&FS.rtrain.v<1?'지금 무무역에 열차가 정차 중':'다음 열차 곧 도착'}`;
 show(`<h3 class="dh">${ic} ${T}</h3><p class="mut">${info}</p><div class="lst">${mode==='sub'?opt('tx_in','🚪 역 안으로 들어가기','대합실·개찰구 순찰'):''}${(mode==='sub'&&src.kind==='rail')||mode==='bus'?opt('tx_rg',mode==='bus'?'🚌 시외·고속버스 — 다른 도시로':'🚄 KTX·ITX — 전국 다른 도시로',`현재 ${KN(CITYN())} · 전국 253개 시군구`):''}${D.map((d,i)=>opt('tx_'+i,`${d.ic} ${d.n}`,`${fmt(tFare(mode,d))}원 · 약 ${Math.round(Math.hypot(d.x-PL.x,d.y-PL.y)*1.5/100)/10}km`)).join('')}${opt('close','취소')}</div>`)}
function transFx(v){const P=FS.proc;FS.proc=null;M.closeModal();M.RT.lock=false;
 if(v==='tx_in'){inEnter(PUBK[P.src.d]);return}
 if(v==='tx_rg'){return RG&&P.mode==='bus'?regionMenu('sgg',RG.sido):regionMenu('sido')}
 const d=P.D[+v.slice(3)];if(!d)return;let tx=d.x,ty=d.y;
 if(P.mode==='bus'){const s=BSTOPS.reduce((a,c)=>Math.hypot(c.sx-tx,c.sy-ty)<Math.hypot(a.sx-tx,a.sy-ty)?c:a);tx=s.sx;ty=s.sy+((s.dir===0||s.dir===3)?(s.axis==='h'?8:0):(s.axis==='h'?-8:0));if(s.axis==='v')tx+=(s.dir===3?8:-8)}
 for(let i=0;i<12&&solid(tx,ty);i++)ty+=8;
 const fare=tFare(P.mode,d),ic={bus:'🚌',taxi:'🚕',sub:'🚇'}[P.mode],line=P.mode==='bus'?`${pick(BROUTE)[0]}번 버스`:P.mode==='taxi'?'택시':'지하철 2호선';
 if(AP.on)apStop();M.RT.lock=true;M.openModal(`<h3 class="dh">${ic} ${line} 이동 중…</h3><p class="mut">→ ${d.n}</p><div style="height:6px;background:#223;border-radius:3px;overflow:hidden;margin:10px 0"><div style="height:100%;width:0;background:#4ab0d9;animation:trvA 1.6s linear forwards"></div></div><style>@keyframes trvA{to{width:100%}}</style>`);
 M.sfx(P.mode==='sub'?'busdoor':'door');
 setTimeout(()=>{PL.x=tx;PL.y=ty;FS.camSnap=1;M.closeModal();M.RT.lock=false;earnF('tax',-fare);M.sfx('door');ftoast(`${ic} ${d.n} 도착 · 요금 ${fmt(fare)}원`,'good');me(`${d.n} 도착. 도보 순찰 재개.`)},1700)}

/* ================= marine: river, sea, boats ================= */
const WAT=new Uint8Array(MT*MT),RIV={y0:RIVT0*TS,y1:(RIVT1+1)*TS,yc:(RIVT0*TS+(RIVT1+1)*TS)/2},SEAY=(CT+4)*TS;
const WNAME=COAST?'바다':'호수',RNAME=!RG?'\uBB34\uBB34\uAC15':RG.sido==='\uC11C\uC6B8\uD2B9\uBCC4\uC2DC'?'\uD55C\uAC15':RG.sido==='\uBD80\uC0B0\uAD11\uC5ED\uC2DC'?'\uB099\uB3D9\uAC15':RG.sido==='\uB300\uAD6C\uAD11\uC5ED\uC2DC'?'\uAE08\uD638\uAC15':RG.sido==='\uB300\uC804\uAD11\uC5ED\uC2DC'?'\uAC11\uCC9C':RG.sido==='\uAD11\uC8FC\uAD11\uC5ED\uC2DC'?'\uC601\uC0B0\uAC15':RG.sgg.replace(/(\uC2DC|\uAD70|\uAD6C)( .*)?$/,'')+'\uCC9C';
const BRIDGES=[],SPARK=[];
(function(){for(let ty=0;ty<MT;ty++)for(let tx=0;tx<MT;tx++){const i=ti(tx,ty);if(TT[i]===5||(ty>=RIVT0&&ty<=RIVT1))WAT[i]=1}
 for(const p of PIERS)for(let y=p.y;y<p.y+p.h;y+=TS)for(let x=p.x;x<p.x+p.w;x+=TS)WAT[ti(x>>4,y>>4)]=0;
 for(let k=0;k<=NB;k++)BRIDGES.push({x:Math.max(0,k*BW-48),y:RIV.y0,w:k===0?208:256,h:RIV.y1-RIV.y0});
 const R3=mul(4040);for(let i=0;i<2600;i++){const x=R3()*MPX,y=R3()*MPX;if(WAT[ti(x>>4,y>>4)]&&TT[ti(x>>4,y>>4)]===5)SPARK.push([x,y,R3()*6.28])}
 const g=G.getContext('2d');
 // bridge rails
 for(const B of BRIDGES){for(const ex of [B.x,B.x+B.w-2]){if(ex<=0)continue;g.fillStyle='rgba(0,20,40,.35)';g.fillRect(ex+(ex===B.x?-6:2),B.y,6,B.h);g.fillStyle='#c9ccd2';g.fillRect(ex,B.y,2,B.h);g.fillStyle='#8a8f98';for(let y=B.y;y<B.y+B.h;y+=8)g.fillRect(ex,y,2,2)}}
 // hillshade
 for(let ty=0;ty<CT;ty++)for(let tx=CT+2;tx<MT;tx++){const i=ti(tx,ty),t=TT[i];if(t===5)continue;const h=MHT[i],hl=MHT[ti(tx-1,ty-1)]||h,hr=MHT[ti(Math.min(MT-1,tx+1),ty+1)]||h,sh=(hl-hr)*3.2;
  g.fillStyle=sh>0?`rgba(255,250,210,${Math.min(.22,sh)})`:`rgba(0,18,0,${Math.min(.3,-sh)})`;g.fillRect(tx*TS,ty*TS,TS,TS);
  if(t===13||t===8){const c=Math.floor(h*7),cr=Math.floor((MHT[ti(Math.min(MT-1,tx+1),ty)]||0)*7),cd=Math.floor((MHT[ti(tx,ty+1)]||0)*7);g.fillStyle='rgba(30,50,20,.35)';if(c!==cr)g.fillRect(tx*TS+15,ty*TS,1,TS);if(c!==cd)g.fillRect(tx*TS,ty*TS+15,TS,1)}
  if(t===14){g.fillStyle='#a19c90';g.fillRect(tx*TS+2,ty*TS+3,8,5);g.fillStyle='#6a665e';g.fillRect(tx*TS+6,ty*TS+9,7,4)}}
 g.font='bold 8px sans-serif';g.textAlign='center';
 for(const p of MTN){const x=p.x*TS+8,y=p.y*TS+8;g.fillStyle='#5a5650';g.fillRect(x-3,y-6,6,8);g.fillStyle='#8c877c';g.fillRect(x-2,y-5,4,3);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x-30,y+5,60,11);g.fillStyle='#fff';g.fillText(`${p.n} ${p.m}m`,x,y+13)}
 // shoreline
 if(COAST)for(let tx=0;tx<MT;tx++){const y=SEAY;g.fillStyle='rgba(255,255,255,.55)';g.fillRect(tx*TS,y,TS,2);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(tx*TS+(tx*7%9),y+5,6,1)}
 // piers
 for(const p of PIERS){g.fillStyle='#6e4c2e';g.fillRect(p.x-2,p.y,2,p.h);g.fillRect(p.x+p.w,p.y,2,p.h);g.fillStyle='#3a2a1a';for(let y=p.y+6;y<p.y+p.h;y+=40){g.fillRect(p.x-4,y,3,3);g.fillRect(p.x+p.w+1,y,3,3)}
  g.fillStyle=p.kind==='police'?'#1f4fa0':'#c8323c';g.fillRect(p.x+4,p.y+2,p.w-8,8);g.fillStyle='#fff';g.font='bold 6px sans-serif';g.fillText(p.kind==='police'?'해경':p.kind==='fish'?'어항':'선착장',p.x+p.w/2,p.y+8)}
 g.font='bold 9px sans-serif';g.fillStyle='rgba(255,255,255,.55)';g.fillText(RNAME,(NB-1)*BW+304,RIV.yc+3);g.fillText(`${CITYN()} ${WNAME}`,6*BW,SEAY+120);
})();
function isW(x,y){if(x<0||y<0||x>=MPX||y>=MPX)return false;return WAT[ti(x>>4,y>>4)]===1}
const BT={fish:{L:30,W:10,c:'#d9dfe6',c2:'#3a6ea8',v:45,n:'어선'},cargo:{L:96,W:22,c:'#2f4f6f',c2:'#b8452c',v:38,n:'화물선'},ferry:{L:58,W:16,c:'#f4f6f8',c2:'#1f6fb0',v:55,n:'여객선'},yacht:{L:26,W:9,c:'#f8f8f8',c2:'#2a2a30',v:70,n:'요트'},cruise:{L:50,W:14,c:'#f2f2f2',c2:'#c8323c',v:40,n:'유람선'},jet:{L:10,W:5,c:'#f5c518',c2:'#222',v:120,n:'수상오토바이'},row:{L:12,W:5,c:'#b5793e',c2:'#7a4a22',v:22,n:'보트'},duck:{L:11,W:9,c:'#ffe066',c2:'#e88a2a',v:18,n:'오리배'},pboat:{L:30,W:11,c:'#f4f6fa',c2:'#1f3f8a',v:90,n:'경찰 순찰정'},smug:{L:22,W:8,c:'#2a2c30',c2:'#555',v:150,n:'고속보트'}};
function mkBoat(k,x,y,ang,o){return Object.assign({k,D:BT[k],x,y,ang,v:BT[k].v*rnd(.8,1.1),id:++FS.cid,wake:[]},o||{})}
function marineInit(){if(FS.mInit)return;FS.mInit=1;FS.boats=[];FS.pboats=[];
 const pp=PIERS.find(p=>p.kind==='police');for(const [dx,dy] of [[-16,70],[-16,150],[pp.w+16,70],[pp.w+16,150]])FS.pboats.push(mkBoat('pboat',pp.x+dx,pp.y+dy,Math.PI,{moor:1,v:0,home:{x:pp.x+dx,y:pp.y+dy,ang:Math.PI}}));
 const fp=PIERS.find(p=>p.kind!=='police');FS.moored=[];for(let i=0;i<6;i++)FS.moored.push({k:COAST?'fish':(i%2?'duck':'row'),x:fp.x+(i%2?fp.w+14:-14),y:fp.y+40+(i>>1)*60,ang:Math.PI+rnd(-.1,.1)})}
function boatSpawn(zone){
 if(zone==='river'){const dir=Math.random()<.5?1:-1,k=pick(['cruise','cruise','yacht','jet','row',COAST?'yacht':'duck']),y=RIV.yc+(dir>0?18:-18)+rnd(-6,6);let x=PL.x+dir*-rnd(420,700);if(Math.random()<.4)x=PL.x+dir*rnd(420,700);x=clamp(x,-80,MPX+80);return mkBoat(k,x,y,dir>0?Math.PI/2:-Math.PI/2,{lane:'h',dir,ly:y})}
 const k=COAST?pick(['fish','fish','cargo','ferry','yacht','yacht']):pick(['cruise','yacht','duck','row','jet']),dir=Math.random()<.5?1:-1,y=pick([SEAY+110,SEAY+230,SEAY+360])+rnd(-20,20);let x=PL.x-dir*rnd(450,750);return mkBoat(k,x,y,dir>0?Math.PI/2:-Math.PI/2,{lane:'h',dir,ly:y})}
function marineUpdate(dt){marineInit();
 const nearR=Math.abs(PL.y-RIV.yc)<700,nearS=PL.y>CPX-700;
 FS.bsp=(FS.bsp||0)-dt;if(FS.bsp<=0){FS.bsp=2.5;const nr=FS.boats.filter(b=>b.zone==='river').length,ns=FS.boats.filter(b=>b.zone==='sea').length;
  if(nearR&&nr<4){const b=boatSpawn('river');b.zone='river';if(isW(b.x,b.y)||b.x<0||b.x>MPX)FS.boats.push(b)}
  if(nearS&&ns<6){const b=boatSpawn('sea');b.zone='sea';FS.boats.push(b)}
  if(!FS.boats.some(b=>b.k==='pboat'&&b.ai)){for(const z of ['river','sea']){const b=boatSpawn(z);b.k='pboat';b.D=BT.pboat;b.v=60;b.ai=1;b.zone=z;FS.boats.push(b)}}}
 for(const b of FS.boats){if(b.stop){b.v=Math.max(0,b.v-40*dt)}else if(b.flee){const dx=b.x-PL.x,dy=b.y-PL.y,d=Math.hypot(dx,dy)||1;let a=Math.atan2(dx,-dy);for(let t=0;t<8;t++){const aa=a+(t%2?1:-1)*Math.ceil(t/2)*.5;if(isW(b.x+Math.sin(aa)*40,b.y-Math.cos(aa)*40)){a=aa;break}}let da=a-b.ang;while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;b.ang+=clamp(da,-2.2*dt,2.2*dt);b.v=d<500?b.D.v:b.D.v*.6}
  else if(b.circ){b.ca+=dt*b.v/b.cr;b.ang=b.ca+Math.PI;const tx=b.cx+Math.cos(b.ca)*b.cr,ty=b.cy+Math.sin(b.ca)*b.cr;b.x+=(tx-b.x)*Math.min(1,dt*3);b.y+=(ty-b.y)*Math.min(1,dt*3);b.wake.push([b.x,b.y,FS.t]);continue}
  else if(b.lane){b.y+=(b.ly-b.y)*Math.min(1,dt)}
  const nx=b.x+Math.sin(b.ang)*b.v*dt,ny=b.y-Math.cos(b.ang)*b.v*dt;if(b.flee&&!isW(nx,ny)){b.ang+=2.2*dt*3}else{b.x=nx;b.y=ny}
  if(Math.random()<dt*6)b.wake.push([b.x,b.y,FS.t]);b.wake=b.wake.filter(w=>FS.t-w[2]<2.2);
  if(b.x<-160||b.x>MPX+160||Math.hypot(b.x-PL.x,b.y-PL.y)>1500)b.dead=1;
  const pb=PL.boat;if(pb&&b!==pb&&Math.hypot(b.x-pb.x,b.y-pb.y)<(b.D.L+pb.D.L)/3){const d=Math.hypot(b.x-pb.x,b.y-pb.y)||1;pb.x-=(b.x-pb.x)/d*2;pb.y-=(b.y-pb.y)/d*2;if(pb.v>60){pb.v*=.4;M.sfx('thud')}}}
 FS.boats=FS.boats.filter(b=>!b.dead||(FS.wc&&FS.wc.boat===b));
 waterCalls(dt);mountainUpdate(dt);if(!JOS)amuseUpdate(dt);
}
/* ---------- player police boat ---------- */
function boatDrive(dt,ix,iy){const B=PL.boat,m=Math.hypot(ix,iy);
 if(m>.15){const ta=Math.atan2(ix,-iy);let da=ta-B.ang;while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;B.ang+=clamp(da,-2.6*dt,2.6*dt);const fwd=Math.cos(da)>-.2?1:.3;B.v=Math.min(B.v+110*dt*m*fwd,(GR('car')?205:170)*m)}else B.v=Math.max(0,B.v-55*dt);
 const fx=Math.sin(B.ang),fy=-Math.cos(B.ang),nx=B.x+fx*B.v*dt,ny=B.y+fy*B.v*dt;
 if(isW(nx,ny)&&isW(nx+fx*14,ny+fy*14)){B.x=nx;B.y=ny}else{if(B.v>70){M.sfx('thud');ftoast('⚓ 접촉! 저속으로 운항하세요','warn')}B.v*=-.2;B.x-=fx*2;B.y-=fy*2}
 if(Math.random()<dt*10)B.wake.push([B.x,B.y,FS.t]);B.wake=B.wake.filter(w=>FS.t-w[2]<2.4);
 PL.x=B.x;PL.y=B.y;PL.ang=B.ang;PL.vx=fx*B.v;PL.vy=fy*B.v;const SN=window.SND;if(SN&&S().set.sfx>0){SN.engine(B.v*.7,m,true);SN.skid(0);SN.siren(!!B.siren,'wail')}}
function boardBoat(B){PL.boat=B;B.moor=0;B.v=0;PL.x=B.x;PL.y=B.y;FS.camSnap=1;M.sfx('door');ftoast(`🚤 ${B.D.n} 승선 — 조이스틱으로 운항, 부두에서 하선`,'good');me(`무무 1호, ${RNAME}·${WNAME} 수상 순찰 개시.`);FS.wcT=FS.t+6}
function leaveBoat(auto){const B=PL.boat;if(!B)return;const go=()=>{B.x=B.home.x;B.y=B.home.y;B.ang=B.home.ang;B.v=0;B.moor=1;B.siren=false;B.wake=[];PL.boat=null;const pp=PIERS.find(p=>p.kind==='police');PL.x=pp.x+pp.w/2;PL.y=B.home.y;FS.camSnap=1;if(window.SND)SND.stopLoops();M.sfx('door');ftoast('⚓ 해경 부두 접안 · 하선','good')};
 if(auto){M.RT.lock=true;M.openModal(`<h3 class="dh">🧭 부두로 귀항 중…</h3><div style="height:6px;background:#223;border-radius:3px;overflow:hidden;margin:10px 0"><div style="height:100%;width:0;background:#4ab0d9;animation:trvA 1.4s linear forwards"></div></div><style>@keyframes trvA{to{width:100%}}</style>`);setTimeout(()=>{M.closeModal();M.RT.lock=false;go()},1500)}else go()}
function boatCtx(){const B=PL.boat,w=FS.wc;
 if(w&&!w.done){const d=Math.hypot(w.x-B.x,w.y-B.y);if(w.type==='drown'&&d<34)return {t:'🛟 익수자 구조 (구명환 투척)',f:()=>wcDone(true)};if((w.type==='illegal'||w.type==='jet')&&d<42)return {t:w.type==='jet'?'📢 정선 명령 · 음주·과속 단속':'🚨 정선 · 불법조업 검문',f:()=>wcDone(true)}}
 const pp=PIERS.find(p=>p.kind==='police');if(B.x>pp.x-40&&B.x<pp.x+pp.w+40&&B.y>pp.y-10&&B.y<pp.y+pp.h+10)return {t:'⚓ 부두 접안 · 하선',f:()=>leaveBoat(false)};
 return {t:'🧭 부두로 귀항 · 하선',f:()=>leaveBoat(true)}}
/* ---------- water calls ---------- */
const WCT={drown:{n:'익수자 구조',i:'🛟',r:'익수자 발생 신고. 시민이 물에 빠져 허우적거리고 있음. 즉시 구조 바람.',pay:900,xp:60},illegal:{n:COAST?'불법 조업 단속':'불법 어로 단속',i:'🎣',r:COAST?'허가구역 밖 불법 조업 어선 포착. 정선·검문 바람.':'금지구역 그물 설치 어로 행위 신고. 단속 바람.',pay:1500,xp:50},jet:{n:'수상레저 음주·과속',i:'🚤',r:'수상오토바이 음주·과속 운항 신고. 정선시켜 단속 바람.',pay:800,xp:45},smug:{n:COAST?'밀수선 추적':'도주 보트 추적',i:'🏴',r:COAST?'밀수 의심 고속보트 도주 중. 추적·나포 바람.':'절도 용의자 보트로 도주 중. 추적·검거 바람.',pay:3200,xp:120}};
function waterCalls(dt){const w=FS.wc;
 if(!w){if(!PL.boat||FS.t<(FS.wcT||0))return;FS.wcT=FS.t+rnd(25,45);const type=pick(['drown','illegal','jet','smug']);let x=0,y=0,k=0;do{const a=rnd(0,6.28),r=rnd(260,620);x=PL.x+Math.cos(a)*r;y=PL.y+Math.sin(a)*r;k++}while(!isW(x,y)&&k<60);if(!isW(x,y))return;
  const c=FS.wc={type,x,y,t0:FS.t,max:type==='drown'?100:150,hold:0};
  if(type==='illegal'){c.boat=mkBoat(COAST?'fish':'row',x,y,rnd(0,6.28),{stop:1,v:0,zone:'call',net:1});FS.boats.push(c.boat)}
  if(type==='jet'){c.boat=mkBoat('jet',x,y,0,{circ:1,cx:x,cy:y,cr:60,ca:0,v:110,zone:'call'});FS.boats.push(c.boat)}
  if(type==='smug'){c.boat=mkBoat('smug',x,y,rnd(0,6.28),{flee:1,zone:'call'});FS.boats.push(c.boat)}
  FS.target=c;radio(`상황실에서 무무 수상 1호, ${WCT[type].r}`,'bad','수상 1호, 현장 급행.');M.sfx('radio');return}
 if(w.boat){w.x=w.boat.x;w.y=w.boat.y;if(w.type==='jet'&&!isW(w.x,w.y)){w.boat.cr*=.9}}
 if(w.type==='smug'&&PL.boat){const d=Math.hypot(w.x-PL.x,w.y-PL.y);if(d<46){w.hold+=dt;if(w.hold>2.6)return wcDone(true)}else w.hold=Math.max(0,w.hold-dt*.5)}
 if(FS.t-w.t0>w.max)wcDone(false)}
function wcDone(ok){const w=FS.wc;if(!w)return;const C=WCT[w.type];FS.wc=null;if(FS.target===w)FS.target=null;if(w.boat){w.boat.flee=0;w.boat.circ=0;w.boat.stop=1;w.boat.done=1;setTimeout(()=>{if(w.boat)w.boat.dead=1},15000)}
 if(ok){earnF(w.type==='illegal'||w.type==='jet'?'fine':'tax',C.pay);M.addXP(C.xp);FS.score+=C.xp/3|0;M.sfx('fanfare');ftoast(`${C.i} ${C.n} 완료! +${fmt(C.pay)}원`,'good');
  radio({drown:'무무 수상 1호, 익수자 구조 완료. 의식 있음, 119 구급대 인계.',illegal:'무무 수상 1호, 불법 어선 정선. 선장 신원 확인, 어구 압수 및 해양수산 관련법 위반 입건.',jet:'무무 수상 1호, 수상오토바이 정선. 음주 측정 결과 0.08%, 수상레저안전법 위반 단속.',smug:'무무 수상 1호, 도주 보트 나포! 피의자 2명 검거, 적재물 압수.'}[w.type],'good','상황실 확인, 수고했다.')}
 else{FS.score-=5;ftoast(`${C.i} ${C.n} 실패 — 출동 지연`,'bad');radio(`상황실에서 무무 수상 1호, ${C.n} 상황 종료. 출동 지연으로 ${w.type==='drown'?'119 수난구조대가 인계받음':'대상 놓침'}.`,'bad')}}
/* ---------- mountains: hikers, rescue ---------- */
function mountainUpdate(dt){const nearM=PL.x>CPX-600;FS.hik=FS.hik||[];
 if(nearM&&FS.hik.length<10&&Math.random()<dt){const p=pick(MTN),i=ri(0,p.tr.length-1);FS.hik.push({p,i,f:i,dir:Math.random()<.5?1:-1,col:pick(['#e84a3a','#f0a020','#3a8ad0','#4ab060','#8a5ab0']),sp:rnd(.8,1.6)})}
 for(const h of FS.hik){h.f+=h.dir*h.sp*dt*2;if(h.f<=0||h.f>=h.p.tr.length-1){h.dir*=-1;h.f=clamp(h.f,0,h.p.tr.length-1)}}
 if(!nearM)FS.hik.length=0;
 const m=FS.mc;if(!m){if(!nearM||PL.car||PL.boat||FS.t<(FS.mcT||40))return;FS.mcT=FS.t+rnd(90,160);const p=pick(MTN),q=p.tr[ri(Math.floor(p.tr.length*.5),p.tr.length-1)];FS.mc={x:q[0]+rnd(-30,30),y:q[1]+rnd(-30,30),t0:FS.t,p,kind:pick(['lost','fall','heat'])};if(solid(FS.mc.x,FS.mc.y)){FS.mc.x=q[0];FS.mc.y=q[1]}FS.target=FS.mc;
  radio(`상황실에서 무무 1호, ${p.n} 등산로 ${({lost:'조난자 발생, 길을 잃고 고립',fall:'등산객 실족 추락, 발목 골절 의심',heat:'탈진 등산객 발생, 의식 저하'})[FS.mc.kind]}. 출동 바람.`,'bad','무무 1호, 등산로로 이동.');return}
 if(FS.t-m.t0>220){FS.mc=null;if(FS.target===m)FS.target=null;ftoast('⛰ 산악 구조 지연 — 소방 산악구조대 인계','bad')}}
function mcDone(){const m=FS.mc;FS.mc=null;if(FS.target===m)FS.target=null;earnF('tax',1100);M.addXP(70);FS.score+=20;M.sfx('fanfare');ftoast('🧗 산악 구조 완료! +1,100원','good');radio(`무무 1호, ${m.p.n} 구조 완료. 응급처치 후 ${m.kind==='fall'?'소방헬기로 이송':'하산 동행'}.`,'good','상황실 확인. 수고했다.')}
function marineCtx(){
 {const a=amuseCtx();if(a)return a}
 {const a=lifeCtx();if(a)return a}
 if(FS.mc&&Math.hypot(FS.mc.x-PL.x,FS.mc.y-PL.y)<26)return {t:'🧗 조난자 구조 · 응급처치',f:mcDone};
 if(FS.pboats){const B=FS.pboats.find(b=>b.moor&&Math.hypot(b.x-PL.x,b.y-PL.y)<48);if(B)return {t:'🚤 해경 순찰정 승선',f:()=>boardBoat(B)}}
 return null}
/* ---------- drawing (marine) ---------- */
function drawBoatS(b,X,Y,B,ang,light){const D=B.D||BT[B.k],L=D.L,W=D.W;b.save();b.translate(X,Y);b.rotate(ang);
 b.fillStyle='rgba(0,20,40,.3)';b.fillRect(-W/2+2,-L/2+3,W,L);
 b.fillStyle=D.c;b.beginPath();b.moveTo(0,-L/2-L*.12);b.lineTo(W/2,-L/2+L*.22);b.lineTo(W/2,L/2);b.lineTo(-W/2,L/2);b.lineTo(-W/2,-L/2+L*.22);b.closePath();b.fill();
 b.fillStyle='rgba(0,0,0,.18)';b.fillRect(-W/2,L/2-2,W,2);b.fillStyle=D.c2;b.fillRect(-W/2,-L/2+L*.22,1,L*.78);b.fillRect(W/2-1,-L/2+L*.22,1,L*.78);
 const k=B.k;if(k==='cargo'){const cc=['#b8452c','#2f6fa8','#3a7a4a','#c8a03a'];for(let i=0;i<6;i++){b.fillStyle=cc[i%4];b.fillRect(-W/2+3,-L/2+16+i*11,W-6,9)}b.fillStyle='#e8e8e8';b.fillRect(-W/2+3,L/2-14,W-6,10)}
 else if(k==='duck'){b.fillStyle='#fff';b.beginPath();b.arc(0,-L/2+1,3,0,7);b.fill();b.fillStyle='#e88a2a';b.fillRect(-1,-L/2-3,2,2)}
 else if(k==='row'){b.fillStyle='#7a4a22';b.fillRect(-W/2-4,0,W+8,1)}
 else if(k!=='jet'){b.fillStyle=k==='pboat'?'#f4f6fa':'#e8ecf0';b.fillRect(-W/2+2,-L*.1,W-4,L*.34);b.fillStyle='#2a3a4a';b.fillRect(-W/2+3,-L*.1,W-6,2);if(k==='pboat'){b.fillStyle='#1f3f8a';b.fillRect(-W/2,L*.05,W,2);b.fillStyle='#e8c23a';b.fillRect(-W/2,L*.05+2,W,1);const on=light&&Math.floor(FS.t*6)%2;b.fillStyle=on?'#ff2a2a':'#6a1a1a';b.fillRect(-3,-L*.1-2,3,2);b.fillStyle=!on&&light?'#2a6aff':'#1a2a6a';b.fillRect(0,-L*.1-2,3,2)}
  if(k==='fish'){b.strokeStyle='#555';b.lineWidth=1;b.beginPath();b.moveTo(0,-L/2);b.lineTo(0,L*.2);b.stroke();if(B.net){b.strokeStyle='rgba(240,240,200,.6)';b.strokeRect(-W/2-10,L/2,W+20,14)}}
  if(k==='ferry'||k==='cruise'){b.fillStyle=D.c2;b.fillRect(-W/2+2,-L*.25,W-4,2)}}
 else{b.fillStyle='#222';b.fillRect(-1,-1,2,3)}
 b.restore()}
function drawMarine(b,S2,bw,bh){if(!FS.boats)return;const vx=S2(0,0),ox=-vx[0],oy=-vx[1];
 // sparkles
 b.fillStyle='rgba(255,255,255,.35)';for(const s of SPARK){const X=s[0]-ox,Y=s[1]-oy;if(X<0||Y<0||X>bw||Y>bh)continue;const a=Math.sin(FS.t*1.7+s[2]);if(a>.55)b.fillRect(X|0,Y|0,a>.85?3:2,1)}
 if(COAST&&SEAY-oy>-20&&SEAY-oy<bh+20){b.fillStyle='rgba(255,255,255,.5)';const yy=SEAY-oy+Math.sin(FS.t*1.3)*2+3;for(let x=0;x<bw;x+=6)if(((x+ox)/6|0)%3)b.fillRect(x,yy+Math.sin((x+ox)*.05+FS.t*2)*1.5,5,1)}
 const all=FS.boats.concat(FS.pboats,FS.moored.map(m=>({...m,D:BT[m.k]})));
 for(const B of all){for(const w of B.wake||[]){const X=w[0]-ox,Y=w[1]-oy,e=FS.t-w[2];if(X<-30||Y<-30||X>bw+30||Y>bh+30)continue;b.strokeStyle=`rgba(255,255,255,${.45*(1-e/2.4)})`;b.lineWidth=1;b.beginPath();b.arc(X,Y,2+e*7,0,7);b.stroke()}}
 for(const B of all){const X=B.x-ox,Y=B.y-oy;if(X<-80||Y<-80||X>bw+80||Y>bh+80)continue;drawBoatS(b,X,Y,B,B.ang,B.k==='pboat'&&(B.ai||B.siren||(PL.boat===B&&B.v>5)));if(PL.boat===B){b.strokeStyle='#ffd23a';b.lineWidth=1;b.strokeRect(X-10,Y-10,20,20)}}
 const w=FS.wc;if(w&&w.type==='drown'){const X=w.x-ox,Y=w.y-oy;for(let i=0;i<3;i++){b.strokeStyle=`rgba(255,255,255,${.6-i*.18})`;b.beginPath();b.arc(X,Y,4+((FS.t*8+i*5)%14),0,7);b.stroke()}b.fillStyle='#e6b98f';b.beginPath();b.arc(X,Y,2.5,0,7);b.fill();b.fillStyle='#2a1a10';b.fillRect(X-2,Y-3,4,1);const s=Math.sin(FS.t*9)*3;b.fillStyle='#e6b98f';b.fillRect(X-5,Y-4+s,2,3);b.fillRect(X+3,Y-4-s,2,3)}
 if(w&&FS.target===w){const X=w.x-ox,Y=w.y-oy,r=12+Math.sin(FS.t*5)*2|0;b.strokeStyle='#f5c518';b.lineWidth=2;b.strokeRect(X-r,Y-r,r*2,r*2);if(w.type==='smug'&&w.hold>0){b.fillStyle='#1b1d22';b.fillRect(X-12,Y-22,24,4);b.fillStyle='#5ad16a';b.fillRect(X-11,Y-21,22*Math.min(1,w.hold/2.6),2)}}
 // redraw bridge decks over boats
 for(const B of BRIDGES){const X=B.x-ox,Y=B.y-oy;if(X>bw||Y>bh||X+B.w<0||Y+B.h<0)continue;b.drawImage(G,B.x,B.y,B.w,B.h,X,Y,B.w,B.h)}
 // hikers
 for(const h of FS.hik||[]){const i=Math.floor(h.f),q=h.p.tr[i],q2=h.p.tr[Math.min(h.p.tr.length-1,i+1)],fr=h.f-i,X=q[0]+(q2[0]-q[0])*fr-ox,Y=q[1]+(q2[1]-q[1])*fr-oy;if(X<-10||Y<-10||X>bw+10||Y>bh+10)continue;tPerson(b,X,Y,h.col,1);b.fillStyle='#5a3a1a';b.fillRect(X-1,Y-1,3,2)}
 const m=FS.mc;if(m){const X=m.x-ox,Y=m.y-oy;tPerson(b,X,Y,'#e84a3a',1);b.fillStyle=Math.floor(FS.t*4)%2?'#fff':'#ff3030';b.fillRect(X+3,Y-8,2,2);const r=12+Math.sin(FS.t*5)*2|0;b.strokeStyle='#f5c518';b.lineWidth=2;b.strokeRect(X-r,Y-r,r*2,r*2)}
}
/* ================= Korean admin regions ================= */
const SIDO_EN={'\uC11C\uC6B8\uD2B9\uBCC4\uC2DC':'Seoul','\uBD80\uC0B0\uAD11\uC5ED\uC2DC':'Busan','\uB300\uAD6C\uAD11\uC5ED\uC2DC':'Daegu','\uC778\uCC9C\uAD11\uC5ED\uC2DC':'Incheon','\uAD11\uC8FC\uAD11\uC5ED\uC2DC':'Gwangju','\uB300\uC804\uAD11\uC5ED\uC2DC':'Daejeon','\uC6B8\uC0B0\uAD11\uC5ED\uC2DC':'Ulsan','\uC138\uC885\uD2B9\uBCC4\uC790\uCE58\uC2DC':'Sejong','\uACBD\uAE30\uB3C4':'Gyeonggi-do','\uCDA9\uCCAD\uBD81\uB3C4':'Chungcheongbuk-do','\uCDA9\uCCAD\uB0A8\uB3C4':'Chungcheongnam-do','\uC804\uB77C\uB0A8\uB3C4':'Jeollanam-do','\uACBD\uC0C1\uBD81\uB3C4':'Gyeongsangbuk-do','\uACBD\uC0C1\uB0A8\uB3C4':'Gyeongsangnam-do','\uC81C\uC8FC\uD2B9\uBCC4\uC790\uCE58\uB3C4':'Jeju','\uAC15\uC6D0\uD2B9\uBCC4\uC790\uCE58\uB3C4':'Gangwon','\uC804\uBD81\uD2B9\uBCC4\uC790\uCE58\uB3C4':'Jeonbuk'};
function romS(s){const I=['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'],V=['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'],F=['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'];let o='',pf=-1;
 for(const ch of s){const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171){o+=ch;pf=-1;continue}const i=Math.floor(c/588),v=Math.floor(c%588/28),f=c%28;let ini=I[i];if(i===5&&(pf===8||o===''))ini=o===''?'r':'l';if(i===11&&pf>0&&o)ini='';o+=ini+V[v]+F[f];pf=f}return o}
function rom(s){if(!s)return s;const m=s.match(/^(.*?)(\d*)(\uB3D9|\uC74D|\uBA74|\uAC00|\uB9AC|\uAD6C|\uC2DC|\uAD70|\uB85C)$/);let r=m&&m[1]?romS(m[1])+(m[2]||'')+'-'+romS(m[3]):romS(s);return r.charAt(0).toUpperCase()+r.slice(1)}
function KN(s){return UIL==='en'?(SIDO_EN[s]||s.split(' ').map(rom).join(' ')):s}
function CITYN(){return RG?`${RG.sido} ${RG.sgg}`:'\uBB34\uBB34\uC2DC'}
const DONGS=RG?KR[RG.sido][RG.sgg].slice():['\uBB34\uBB34\uB3D9','\uC911\uC559\uB3D9','\uC2E0\uBB34\uB3D9','\uD574\uC624\uB984\uB3D9','\uB2EC\uBE5B\uB3D9','\uC194\uB0B4\uB3D9','\uD55C\uBE5B\uB3D9','\uC0C8\uBD04\uB3D9','\uAC15\uBCC0\uB3D9','\uB3D9\uC0B0\uB3D9'];
const DMAPD=[],DCEN=[];
(function(){const n=Math.min(DONGS.length,NB*NB),R4=mul(DONGS.length*7+3),seeds=[];
 for(let i=0;i<n;i++){let x,y,k=0;do{x=R4()*NB;y=R4()*NB;k++}while(seeds.some(s=>Math.hypot(s[0]-x,s[1]-y)<Math.max(.6,NB/Math.sqrt(n)*.6))&&k<40);seeds.push([x,y])}
 for(let by=0;by<NB;by++){DMAPD.push([]);for(let bx=0;bx<NB;bx++){let bi=0,bd=1e9;seeds.forEach((s,i)=>{const d=Math.hypot(s[0]-bx-.5,s[1]-by-.5);if(d<bd){bd=d;bi=i}});DMAPD[by].push(bi)}}
 for(let i=0;i<n;i++){const bl=[];for(let by=0;by<NB;by++)for(let bx=0;bx<NB;bx++)if(DMAPD[by][bx]===i)bl.push([bx,by]);if(!bl.length){DCEN.push(null);continue}const q=bl[Math.floor(bl.length/2)];DCEN.push({x:q[0]*BW+184,y:q[1]*BW+304,n:DONGS[i]})}})();
function dongAt(x,y){if(inAmuse(x,y))return '🎡 무무랜드';if(x>=CPX&&y<CPX){let b=MTN[0];for(const p of MTN)if(Math.abs(p.y*TS-y)<Math.abs(b.y*TS-y))b=p;return KN(b.n)+(UIL==='en'?' trail':' 일대')}
 if(y>=RIV.y0&&y<RIV.y1)return KN(RNAME);if(y>=CPX)return `${KN(CITYN())} ${WNAME}`;
 const bx=clamp(Math.floor(x/BW),0,NB-1),by=clamp(Math.floor(y/BW),0,NB-1);return KN(DONGS[DMAPD[by][bx]])}
/* region picker */
function regionMenu(step,a){FS.proc={kind:'region',step,a};const cur=RG?`${RG.sido} ${RG.sgg}`:'무무시 (가상 도시)';
 if(step==='sido'){show(`<h3 class="dh">🇰🇷 전국 관할 이동</h3><p class="mut">현재: ${KN(cur)} · 17개 시도 · 253개 시군구 · 5,025개 읍면동</p><div class="lst">${opt('rg_home','🏠 무무시 (가상 도시)','기본 도시')}${Object.keys(KR).map((s,i)=>opt('rg_s'+i,`${KN(s)}`,`${Object.keys(KR[s]).length}개 시군구`)).join('')}${opt('close','취소')}</div>`);return}
 if(step==='sgg'){const sd=a,L=Object.keys(KR[sd]);show(`<h3 class="dh">🗺 ${KN(sd)}</h3><p class="mut">${RG&&RG.sido===sd?'같은 시도의 인접 도시입니다. ':''}시·군·구를 고르세요.</p><div class="lst">${L.map((g,i)=>opt('rg_g'+i,`${KN(g)}`,`${KR[sd][g].length}개 읍·면·동`)).join('')}${opt('rg_back','← 시도 목록')}${opt('close','취소')}</div>`);return}
 if(step==='go'){const [sd,g]=a,L=KR[sd][g];show(`<h3 class="dh">📍 ${KN(sd)} ${KN(g)}</h3><p class="mut">읍·면·동 ${L.length}곳 — 이 지역 경찰서로 발령받아 이동합니다. 도로·건물 배치는 같고, 동네 이름·산·강·${COASTG.some(x=>g.startsWith(x))||['\uBD80\uC0B0\uAD11\uC5ED\uC2DC','\uC778\uCC9C\uAD11\uC5ED\uC2DC','\uC6B8\uC0B0\uAD11\uC5ED\uC2DC','\uC81C\uC8FC\uD2B9\uBCC4\uC790\uCE58\uB3C4'].includes(sd)?'바다':'호수'}가 지역에 맞게 바뀝니다.</p><div style="max-height:170px;overflow:auto;font-size:12px;line-height:1.7;margin:6px 0;opacity:.9">${L.map(KN).join(' · ')}</div><div class="lst">${opt('rg_go','🚄 이 지역으로 발령·이동')}${opt('rg_back2','← 시군구 목록')}${opt('close','취소')}</div>`)}}
function regionFx(v){const P=FS.proc,ks=Object.keys(KR);
 if(v==='rg_back')return regionMenu('sido');if(v==='rg_back2')return regionMenu('sgg',P.a[0]);
 if(v==='rg_home'||v==='rg_go'){const r=v==='rg_go'?{sido:P.a[0],sgg:P.a[1]}:null;FS.proc=null;try{if(r)localStorage.setItem('mumu_region',JSON.stringify(r));else localStorage.removeItem('mumu_region')}catch(e){}M.save();
  M.RT.lock=true;M.openModal(`<h3 class="dh">🚄 ${r?KN(r.sido+' '+r.sgg):KN('\uBB34\uBB34\uC2DC')} 이동 중…</h3><p class="mut">새 관할 지역으로 발령. 잠시 후 도착합니다.</p><div style="height:6px;background:#223;border-radius:3px;overflow:hidden;margin:10px 0"><div style="height:100%;width:0;background:#4ab0d9;animation:trvA 1.6s linear forwards"></div></div><style>@keyframes trvA{to{width:100%}}</style>`);setTimeout(()=>location.reload(),1700);return}
 if(v.startsWith('rg_s'))return regionMenu('sgg',ks[+v.slice(4)]);
 if(v.startsWith('rg_g')){const sd=P.a,g=Object.keys(KR[sd])[+v.slice(4)];return regionMenu('go',[sd,g])}}

/* ================= amusement park & local parks ================= */
const APX=AMP.x0*TS,APY=AMP.y0*TS,APW=AMP.w*TS,APH=AMP.h*TS,AP2=(x,y)=>[APX+x*TS,APY+y*TS];
const RIDES={ferris:{n:'대관람차',c:AP2(16,15)},coaster:{n:'롤러코스터',c:AP2(16,34)},carousel:{n:'회전목마',c:AP2(7,8)},viking:{n:'바이킹',c:AP2(25,8)},drop:{n:'자이로드롭',c:AP2(28,19)},bumper:{n:'범퍼카',c:AP2(9,50)}};
const INFO={x:APX+23*TS,y:APY+53*TS+10},AGATE={x:APX-8,y:APY+29*TS};
const CST=(()=>{const P=[],x0=APX+3*TS,y0=APY+25*TS,x1=APX+29*TS,y1=APY+43*TS,r=44;
 const arc=(cx,cy,a0,a1)=>{for(let a=a0;a<=a1+1e-6;a+=.12)P.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])};
 for(let x=x0+r;x<x1-r;x+=6)P.push([x,y0+Math.sin((x-x0)/40)*6]);arc(x1-r,y0+r,-Math.PI/2,0);for(let y=y0+r;y<y1-r;y+=6)P.push([x1+Math.sin((y-y0)/30)*5,y]);arc(x1-r,y1-r,0,Math.PI/2);
 for(let x=x1-r;x>x0+r;x-=6)P.push([x,y1-Math.abs(Math.sin((x-x0)/50))*16]);arc(x0+r,y1-r,Math.PI/2,Math.PI);for(let y=y1-r;y>y0+r;y-=6)P.push([x0,y]);arc(x0+r,y0+r,Math.PI,Math.PI*1.5);
 const L=[0];for(let k=1;k<P.length;k++)L.push(L[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));const tot=L[L.length-1]+Math.hypot(P[0][0]-P[P.length-1][0],P[0][1]-P[P.length-1][1]);return {P,L,tot}})();
function cstAt(s){const C=CST;s=((s%C.tot)+C.tot)%C.tot;let i=0;while(i<C.L.length-1&&C.L[i+1]<s)i++;const a=C.P[i],b=C.P[(i+1)%C.P.length],seg=(C.L[i+1]??C.tot)-C.L[i]||1,f=(s-C.L[i])/seg;return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[1]-a[1],b[0]-a[0])]}
function inAmuse(x,y){return x>APX-20&&x<APX+APW+10&&y>APY-10&&y<APY+APH+10}
(function(){const g=G.getContext('2d');for(let i=TREES.length-1;i>=0;i--){const t=TREES[i];if(inAmuse(t[0],t[1])&&!(t[1]>APY+50*TS))TREES.splice(i,1)}
 // park ground
 g.fillStyle='#cfc3ad';g.fillRect(APX,APY,APW,APH);g.fillStyle='#c2b59b';for(let y=APY;y<APY+APH;y+=16)for(let x=APX;x<APX+APW;x+=16)if(((x+y)/16)%2)g.fillRect(x,y,16,16);
 for(const [x,y,w,h] of [[1,1,3,4],[28,1,3,3],[1,53,4,4],[13,45,6,3],[1,20,2,4]]){g.fillStyle='#4f8a46';g.fillRect(APX+x*TS,APY+y*TS,w*TS,h*TS);for(let i=0;i<w*h*3;i++){g.fillStyle=['#ff6a8a','#ffd23a','#fff','#c86aff'][i%4];g.fillRect(APX+x*TS+((i*37)%(w*TS)),APY+y*TS+((i*53)%(h*TS)),2,2)}}
 g.fillStyle='#8a5a3a';g.fillRect(APX-4,APY-4,APW+8,4);g.fillRect(APX-4,APY+APH,APW+8,4);g.fillRect(APX+APW,APY-4,4,APH+8);g.fillRect(APX-4,APY-4,4,AGATE.y-APY-30);g.fillRect(APX-4,AGATE.y+30,4,APY+APH-AGATE.y-26);
 g.fillStyle='#2a2c30';g.fillRect(RIDES.bumper.c[0]-80,RIDES.bumper.c[1]-48,160,90);g.strokeStyle='#ffd23a';g.lineWidth=3;g.strokeRect(RIDES.bumper.c[0]-80,RIDES.bumper.c[1]-48,160,90);
 // lot exterior props: planters by walls, benches, bike racks, cafe tables, scooters, bollards
 {const R6=mul(6161);for(let ty=0;ty<CT;ty++)for(let tx=0;tx<CT;tx++){const lx=rx(tx),ly=rx(ty);if(lx<13||lx>24||ly<13||ly>24)continue;const i=ti(tx,ty),t=TT[i];if(SOL[i]||(t!==4&&t!==2))continue;const px=tx*TS,py=ty*TS,k=DMAP[Math.floor(ty/BP)]?.[Math.floor(tx/BP)]||'',wall=SOL[ti(tx,ty-1)]||SOL[ti(tx-1,ty)]||SOL[ti(tx+1,ty)]||SOL[ti(tx,ty+1)],r=R6();
  if(wall&&t===4&&r<.28){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(px+3,py+6,11,7);g.fillStyle='#8a6a4a';g.fillRect(px+2,py+5,11,6);g.fillStyle='#3f7a3a';g.fillRect(px+3,py+3,9,4);g.fillStyle=['#ff6a8a','#ffd23a','#fff'][(r*30|0)%3];g.fillRect(px+4+(r*40|0)%6,py+3,2,2)}
  else if(r<.05){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(px+3,py+9,12,3);g.fillStyle='#7a5434';g.fillRect(px+2,py+6,12,2);g.fillRect(px+2,py+9,12,2);g.fillStyle='#3a3d44';g.fillRect(px+3,py+11,1,2);g.fillRect(px+12,py+11,1,2)}
  else if(r<.075&&t===4){g.fillStyle='#9aa0aa';for(let j=0;j<4;j++)g.fillRect(px+2+j*3,py+4,1,8);g.fillRect(px+2,py+11,11,1);if(r<.065){g.fillStyle='#2a6ab0';g.fillRect(px+3,py+6,6,2)}}
  else if(r<.1&&t===4&&'CDNTAM'.includes(k)){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.arc(px+9,py+10,6,0,7);g.fill();g.fillStyle=['#e84a4a','#2a8a5a','#f0c040','#4a7ac0'][(r*100|0)%4];g.beginPath();g.arc(px+8,py+8,6,0,7);g.fill();g.fillStyle='#fff';g.fillRect(px+7,py+7,2,2)}
  else if(r<.115&&t===4){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(px+5,py+9,9,3);g.fillStyle=['#e8e8e8','#d84a3a','#3a3a40'][(r*90|0)%3];g.fillRect(px+4,py+6,8,4);g.fillStyle='#222';g.fillRect(px+3,py+9,2,2);g.fillRect(px+11,py+9,2,2)}
  else if(r<.17&&t===2){g.fillStyle='#2f6a34';g.beginPath();g.arc(px+8,py+8,5,0,7);g.fill();g.fillStyle='#4a9a4a';g.beginPath();g.arc(px+7,py+7,3,0,7);g.fill()}
  else if(r<.2&&t===4&&wall){g.fillStyle='#5a5e66';g.fillRect(px+7,py+6,3,6);g.fillStyle='#e8c23a';g.fillRect(px+7,py+6,3,1)}}}
 // riverside & local park props
 const R5=mul(5252);for(let by=0;by<NB;by++)for(let bx=0;bx<NB;bx++){const k=DMAP[by][bx],x0=bx*BW+208,y0=by*BW+208;
  if(k==='R'){const yb=(by*BP+14)*TS+4;g.fillStyle='#3a6ab8';g.fillRect(x0,yb,192,7);g.fillStyle='#fff';for(let x=x0+10;x<x0+192;x+=40){g.fillRect(x,yb+3,6,1);g.beginPath();g.arc(x+1,yb+3,1.5,0,7);g.arc(x+6,yb+3,1.5,0,7);g.fill()}
   for(let i=0;i<4;i++){const x=x0+16+i*46+R5()*10;g.fillStyle=['#e86a6a','#5aa0e8','#f0c040','#6ac070'][i];g.fillRect(x,yb+10,12,8);g.fillStyle='#7a5434';g.fillRect(x+20,yb+12,10,3)}}
  if('PLU'.includes(k)){const cx=x0+150,cy=y0+40;g.fillStyle='rgba(0,0,0,.25)';g.fillRect(cx-12,cy-8,28,24);g.fillStyle='#8a3a2a';g.fillRect(cx-14,cy-10,28,22);g.fillStyle='#b05a3a';g.fillRect(cx-12,cy-8,24,4);g.fillStyle='#6a4a2a';for(const [a,b2] of [[-12,10],[10,10]])g.fillRect(cx+a,cy+b2,3,4);
   for(let i=0;i<4;i++){g.fillStyle='#6a6e78';g.fillRect(x0+20+i*16,y0+170,2,12);g.fillRect(x0+16+i*16,y0+170,10,2)}g.fillStyle='#7a5434';g.fillRect(x0+110,y0+150,14,3);g.fillRect(x0+40,y0+40,14,3)}}
})();
function amuseInit(){if(FS.am)return;FS.am={ppl:[],stuck:null,bc:Array.from({length:6},(_,i)=>({x:RIDES.bumper.c[0]+rnd(-60,60),y:RIDES.bumper.c[1]+rnd(-30,30),a:rnd(0,6.28),col:['#ff4a4a','#4a8aff','#ffd23a','#4ad06a','#ff8ad0','#fff'][i]})),cs:0,dt:0}}
function amuseWalk(x,y){return x>APX+8&&x<APX+APW-8&&y>APY+8&&y<APY+APH-8&&!solid(x,y)}
function amuseUpdate(dt){amuseInit();const A=FS.am,near=Math.abs(PL.x-(APX+APW/2))<APW/2+600&&Math.abs(PL.y-(APY+APH/2))<APH/2+600;
 for(let n=0;n<(A.ppl.length<60?8:2);n++)if(near&&A.ppl.length<130&&Math.random()<dt*14){let x,y,k=0;do{x=APX+rnd(10,APW-10);y=APY+rnd(10,APH-10);k++}while(!amuseWalk(x,y)&&k<20);if(amuseWalk(x,y))A.ppl.push({x,y,tx:x,ty:y,col:pick(TPAL),kid:Math.random()<.3,bal:Math.random()<.15?pick(['#ff4a6a','#ffd23a','#4ab0ff']):null})}
 if(!near)A.ppl.length=0;
 for(const p of A.ppl){const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy);if(d<4){if(Math.random()<dt*.6){let k=0;do{p.tx=p.x+rnd(-140,140);p.ty=p.y+rnd(-140,140);k++}while(!amuseWalk(p.tx,p.ty)&&k<10);if(!amuseWalk(p.tx,p.ty)){p.tx=p.x;p.ty=p.y}}}else{const nx=p.x+dx/d*20*dt,ny=p.y+dy/d*20*dt;if(amuseWalk(nx,ny)){p.x=nx;p.y=ny}else{p.tx=p.x;p.ty=p.y}}}
 const st=A.stuck;if(st!=='coaster'){A.cv=70+110*(Math.sin(A.cs/CST.tot*Math.PI*4)+1)/2;A.cs+=A.cv*dt}
 for(const c of A.bc){const C=RIDES.bumper.c;c.a+=rnd(-2,2)*dt;c.x+=Math.cos(c.a)*40*dt;c.y+=Math.sin(c.a)*40*dt;if(Math.abs(c.x-C[0])>72||Math.abs(c.y-C[1])>40){c.a+=Math.PI;c.x=clamp(c.x,C[0]-72,C[0]+72);c.y=clamp(c.y,C[1]-40,C[1]+40)}}
 // incidents
 const ac=FS.ac;if(!ac){if(near&&!PL.car&&!PL.boat&&FS.t>(FS.acT??30)){FS.acT=FS.t+rnd(70,130);if(Math.random()<.55){let x,y,k=0;do{x=APX+rnd(20,APW-20);y=APY+rnd(20,APH-20);k++}while(!amuseWalk(x,y)&&k<30);FS.ac={type:'lost',x,y,t0:FS.t};radio('상황실에서 무무 1호, 무무랜드 미아 발생 신고. 노란 모자 쓴 6세 남아, 보호자와 떨어짐. 찾아서 미아보호소로 인계 바람.','warn','무무 1호, 놀이동산 수색.')}
   else{const r=pick(['ferris','coaster','drop']),c=RIDES[r].c;A.stuck=r;FS.ac={type:'stuck',ride:r,x:c[0],y:c[1]+(r==='ferris'?40:r==='drop'?20:0),t0:FS.t};radio(`상황실에서 무무 1호, 무무랜드 ${RIDES[r].n} 운행 중 정지. 승객 고립, 공포 호소. 현장 안전 조치 바람.`,'bad','무무 1호, 현장 이동.')}FS.target=FS.ac;M.sfx('radio')}return}
 if(ac.type==='lost'&&ac.fol){ac.x+=(PL.x-18-ac.x)*Math.min(1,dt*3);ac.y+=(PL.y+6-ac.y)*Math.min(1,dt*3)}
 if(FS.t-ac.t0>240){FS.ac=null;A.stuck=null;if(FS.target===ac)FS.target=null;ftoast('🎢 놀이동산 상황 종료 — 시설 측이 처리','bad')}}
function acDone(){const ac=FS.ac;FS.ac=null;if(FS.target===ac)FS.target=null;FS.am.stuck=null;const pay=ac.type==='lost'?900:1300;earnF('tax',pay);M.addXP(ac.type==='lost'?60:80);FS.score+=18;M.sfx('fanfare');
 ftoast(ac.type==='lost'?`👨‍👩‍👦 미아 보호자 인계 완료! +${fmt(pay)}원`:`🛠 ${RIDES[ac.ride].n} 승객 전원 구조! +${fmt(pay)}원`,'good');
 radio(ac.type==='lost'?'무무 1호, 미아 보호자 인계 완료. 신원 확인(가족관계 대조) 후 귀가 조치.':`무무 1호, ${RIDES[ac.ride].n} 승객 전원 구조, 부상자 없음. 운행 중지 및 안전점검 요청.`,'good','상황실 확인. 수고했다.')}
function amuseCtx(){const ac=FS.ac;if(!ac)return null;
 if(ac.type==='lost'){if(!ac.fol&&Math.hypot(ac.x-PL.x,ac.y-PL.y)<24)return {t:'🧒 미아 발견 · 보호하기',f:()=>{ac.fol=1;ftoast('🧒 아이와 함께 미아보호소로 가세요','info');FS.target={x:INFO.x,y:INFO.y}}};if(ac.fol&&Math.hypot(INFO.x-PL.x,INFO.y-PL.y)<44)return {t:'👨‍👩‍👦 미아보호소 · 보호자 인계',f:acDone}}
 if(ac.type==='stuck'&&Math.hypot(ac.x-PL.x,ac.y-PL.y)<46)return {t:`🛠 ${RIDES[ac.ride].n} 안전 조치 · 승객 구조`,f:acDone};return null}
function drawAmuseG(b,S2,bw,bh){if(!FS.am)return;const [ox,oy]=S2(0,0);if(APX+ox>bw+200||APX+APW+ox<-200||APY+oy>bh+200||APY+APH+oy<-200)return;
 for(const p of FS.am.ppl){const X=p.x+ox,Y=p.y+oy;if(X<-10||Y<-20||X>bw+10||Y>bh+10)continue;tPerson(b,X,Y,p.col,1);if(p.bal){b.strokeStyle='#ddd';b.beginPath();b.moveTo(X+2,Y-3);b.lineTo(X+4,Y-12);b.stroke();b.fillStyle=p.bal;b.beginPath();b.arc(X+4,Y-14,3,0,7);b.fill()}}
 const C=RIDES.bumper.c;for(const c of FS.am.bc){b.save();b.translate(c.x+ox,c.y+oy);b.rotate(c.a);b.fillStyle=c.col;b.fillRect(-5,-4,10,8);b.fillStyle='#222';b.fillRect(-6,-5,12,1);b.fillRect(-6,4,12,1);b.restore();b.fillStyle='#ddd';b.fillRect(c.x+ox,c.y+oy-14,1,10)}
 const ac=FS.ac;if(ac&&ac.type==='lost'){const X=ac.x+ox,Y=ac.y+oy;tPerson(b,X,Y,'#4ab0ff',1);b.fillStyle='#ffd23a';b.fillRect(X-2,Y-6,4,2);if(!ac.fol){const r=11+Math.sin(FS.t*5)*2|0;b.strokeStyle='#f5c518';b.lineWidth=2;b.strokeRect(X-r,Y-r,r*2,r*2)}}
 {const X=INFO.x+ox,Y=INFO.y+oy;b.fillStyle='#e8f0ff';b.fillRect(X-26,Y-22,52,20);b.fillStyle='#2f5bb7';b.fillRect(X-26,Y-22,52,6);b.fillStyle='#fff';b.font='bold 6px sans-serif';b.textAlign='center';b.fillText('미아보호소·안내',X,Y-17)}
 // gate
 {const X=AGATE.x+ox,Y=AGATE.y+oy;b.fillStyle='#c8323c';b.fillRect(X-6,Y-34,10,68);b.fillStyle='#ffd23a';b.fillRect(X-8,Y-36,14,8);b.fillRect(X-8,Y+28,14,8);b.save();b.translate(X-1,Y);b.rotate(-Math.PI/2);b.font='bold 9px sans-serif';b.textAlign='center';b.fillStyle='#fff';b.fillText('무무랜드',0,3);b.restore()}
}
function drawAmuseTop(b,S2,bw,bh){if(!FS.am)return;const [ox,oy]=S2(0,0);if(APX+ox>bw+300||APX+APW+ox<-300||APY+oy>bh+300||APY+APH+oy<-300)return;const T=FS.t,A=FS.am,dark=M.dark?M.dark():0;
 // coaster
 b.strokeStyle='#d8dce4';b.lineWidth=1;b.beginPath();CST.P.forEach((p,i)=>{const X=p[0]+ox,Y=p[1]+oy;if(i)b.lineTo(X,Y);else b.moveTo(X,Y)});b.closePath();b.stroke();b.strokeStyle='#c8323c';b.beginPath();CST.P.forEach((p,i)=>{const X=p[0]+ox+2,Y=p[1]+oy+2;if(i)b.lineTo(X,Y);else b.moveTo(X,Y)});b.closePath();b.stroke();
 b.fillStyle='#6a6e78';CST.P.forEach((p,i)=>{if(i%4===0)b.fillRect(p[0]+ox,p[1]+oy+3,2,4)});
 for(let k=0;k<5;k++){const [x,y,a]=cstAt(A.cs-k*13);b.save();b.translate(x+ox+1,y+oy+1);b.rotate(a);b.fillStyle=k===0?'#ff3a3a':'#ffd23a';b.fillRect(-6,-4,12,8);b.fillStyle='#e6b98f';b.fillRect(-3,-2,2,2);b.fillRect(2,-2,2,2);b.restore()}
 // carousel
 {const [cx,cy]=RIDES.carousel.c,X=cx+ox,Y=cy+oy,r=40;for(let i=0;i<12;i++){b.fillStyle=i%2?'#fff':'#e84a6a';b.beginPath();b.moveTo(X,Y);b.arc(X,Y,r,T*.8+i*Math.PI/6,T*.8+(i+1)*Math.PI/6);b.fill()}b.fillStyle='#ffd23a';b.beginPath();b.arc(X,Y,6,0,7);b.fill();for(let i=0;i<8;i++){const a=T*.8+i*Math.PI/4;b.fillStyle=['#fff','#c8a070','#555'][i%3];b.fillRect(X+Math.cos(a)*(r+4)-2,Y+Math.sin(a)*(r+4)-2,5,4)}}
 // viking
 {const [cx,cy]=RIDES.viking.c,X=cx+ox,Y=cy+oy,sw=Math.sin(T*1.3)*1.05;b.fillStyle='#5a5e68';b.fillRect(X-2,Y-40,4,44);b.fillRect(X-30,Y+2,60,3);b.save();b.translate(X+Math.sin(sw)*46,Y-34+Math.cos(sw)*34);b.rotate(sw*.6);b.fillStyle='#8a4a2a';b.beginPath();b.moveTo(-40,-6);b.lineTo(40,-6);b.lineTo(30,8);b.lineTo(-30,8);b.closePath();b.fill();b.fillStyle='#ffd23a';b.fillRect(-36,-6,72,2);for(let i=-30;i<30;i+=8){b.fillStyle='#e6b98f';b.fillRect(i,-9,3,3)}b.restore()}
 // drop tower
 {const [cx,cy]=RIDES.drop.c,X=cx+ox,Y=cy+oy,ph=A.stuck==='drop'?.5:(T%12)/12,h=ph<.6?ph/.6*120:ph<.65?120:Math.max(0,120-((ph-.65)/.08)*120);b.fillStyle='#5a5e68';b.fillRect(X-3,Y-140,6,140);b.fillStyle='#ff3a3a';b.fillRect(X-3,Y-146,6,6);b.fillStyle='#ffd23a';b.fillRect(X-12,Y-10-h,24,8);b.fillStyle='#e6b98f';for(let i=-10;i<12;i+=5)b.fillRect(X+i,Y-12-h,2,2)}
 // ferris wheel
 {const [cx,cy]=RIDES.ferris.c,X=cx+ox,Y=cy+oy-70,R=74,rot=A.stuck==='ferris'?A.frot||0:(A.frot=T*.12);b.strokeStyle='#5a5e68';b.lineWidth=3;b.beginPath();b.moveTo(X-30,Y+R+14);b.lineTo(X,Y);b.lineTo(X+30,Y+R+14);b.stroke();b.lineWidth=2;b.strokeStyle='#e8ecf2';b.beginPath();b.arc(X,Y,R,0,7);b.stroke();b.lineWidth=1;
  for(let i=0;i<12;i++){const a=rot+i*Math.PI/6,gx=X+Math.cos(a)*R,gy=Y+Math.sin(a)*R;b.strokeStyle='rgba(230,236,242,.7)';b.beginPath();b.moveTo(X,Y);b.lineTo(gx,gy);b.stroke();b.fillStyle=['#ff4a6a','#4ab0ff','#ffd23a','#4ad06a'][i%4];b.fillRect(gx-4,gy,8,9);b.fillStyle='rgba(255,255,255,.6)';b.fillRect(gx-3,gy+1,6,3);if(dark>.2){b.fillStyle=`hsl(${(i*30+T*60)%360},90%,65%)`;b.fillRect(gx-1,gy-2,2,2)}}
  b.fillStyle='#c8323c';b.beginPath();b.arc(X,Y,6,0,7);b.fill()}
 const ac=FS.ac;if(ac&&ac.type==='stuck'){const X=ac.x+ox,Y=ac.y+oy,r=16+Math.sin(T*5)*2|0;b.strokeStyle='#f5c518';b.lineWidth=2;b.strokeRect(X-r,Y-r,r*2,r*2);b.fillStyle='#ff3030';b.font='bold 8px sans-serif';b.textAlign='center';b.fillText('⚠ 운행 정지',X,Y-r-3)}
}

/* ===== street life: everyone doing their own thing ===== */
const LIFEP=['#e84a5a','#4a8ae0','#f0c040','#5ab05a','#9a6ad0','#f08a3a','#3ab0b0','#e8e8e8','#2a2d36'];
/* ===== free-roaming pedestrians: enter/exit buildings, cross streets, detour into parks ===== */
function pClear(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/7));for(let i=1;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;if(solid(x,y))return false}return true}
function pedFree(p,dt){if(p.kind!=='ped'&&p.kind!=='child')return;if(FS.inside)return;
 const seg=Math.floor(p.t/240);if(p.lseg===undefined)p.lseg=seg;
 if(seg!==p.lseg){const ns=seg;p.lseg=seg;if(Math.random()<.22){const k=(((p.sp>0?ns:ns+1)%4)+4)%4,x0=p.bx*BW+184,y0=p.by*BW+184,w=240;
   const C=[[x0,y0],[x0+w,y0],[x0+w,y0+w],[x0,y0+w]][k],O=[[[-1,0,1],[0,-1,3]],[[1,0,0],[0,-1,2]],[[1,0,3],[0,1,1]],[[-1,0,2],[0,1,0]]][k],o=pick(O),nbx=p.bx+o[0],nby=p.by+o[1];
   if(nbx>=0&&nby>=0&&nbx<NB&&nby<NB){const tx=C[0]+o[0]*208,ty=C[1]+o[1]*208;if(!solid(tx,ty)&&pClear(C[0],C[1],tx,ty)){p.x=C[0];p.y=C[1];const hz=o[0]!==0,si=hz?(o[0]<0?p.bx:p.bx+1):(k===0||k===3?p.bx:p.bx+1),sj=hz?(k<2?p.by:p.by+1):(o[1]<0?p.by:p.by+1);p.go={k:'x',pts:[[tx,ty]],i:0,nb:[nbx,nby],nt:o[2]*240+(p.sp>0?2:-2),wait:rnd(.3,1.2),sig:[clamp(si,1,NB-1),clamp(sj,1,NB-1),hz]};return}}}}
 p.fT=(p.fT??rnd(2,18))-dt;if(p.fT>0)return;p.fT=rnd(9,26);const r=Math.random();
 if(r<.5){// walk into a building
  let best=null,bd=150;for(const b of BLD){if(b.x>p.x+160||b.x+b.w<p.x-160||b.y>p.y+160||b.y+b.h<p.y-160)continue;const cx=clamp(p.x,b.x+6,b.x+b.w-6),cy=clamp(p.y,b.y+4,b.y+b.h-2),d=Math.hypot(cx-p.x,cy-p.y);if(d<bd){bd=d;best=b}}
  if(!best)return;const b=best;let cx=clamp(p.x,b.x+8,b.x+b.w-8),cy=clamp(p.y,b.y+6,b.y+b.h-4),nx=0,ny=0;
  if(p.y>=b.y+b.h)ny=1;else if(p.y<=b.y)ny=-1;else if(p.x<=b.x)nx=-1;else nx=1;
  if(ny)cy=ny>0?b.y+b.h:b.y;else cx=nx>0?b.x+b.w:b.x;let k=0;while(solid(cx,cy)&&k<24){cx+=nx*2;cy+=ny*2;k++}if(solid(cx,cy))return;
  let pts=null;if(pClear(p.x,p.y,cx,cy))pts=[[cx,cy]];else if(pClear(p.x,p.y,cx,p.y)&&pClear(cx,p.y,cx,cy))pts=[[cx,p.y],[cx,cy]];else if(pClear(p.x,p.y,p.x,cy)&&pClear(p.x,cy,cx,cy))pts=[[p.x,cy],[cx,cy]];
  if(!pts)return;p.go={k:'in',pts,i:0,back:[...pts.slice(0,-1).reverse(),[p.x,p.y]],rt:p.t,door:[cx,cy],b}}
 else if(r<.82){// detour to a park / plaza spot
  for(let tr=0;tr<10;tr++){const a=rnd(0,6.28),d=rnd(50,150),x=p.x+Math.cos(a)*d,y=p.y+Math.sin(a)*d;if(x<20||y<20||x>CPX||y>CPX||solid(x,y))continue;const t=TT[ti(x>>4,y>>4)];if(t!==2&&t!==4)continue;if(!pClear(p.x,p.y,x,y))continue;
   p.go={k:'pk',pts:[[x,y]],i:0,back:[[p.x,p.y]],rt:p.t};return}}}
function pedFol(p,dt){const L=p.lead;
 if(L.inB){if(!p.inB){const dx=L.x-p.x,dy=L.y-p.y,d=Math.hypot(dx,dy);if(d>5){const sp=34;p.x+=dx/d*Math.min(d,sp*dt);p.y+=dy/d*Math.min(d,sp*dt);p.ang=Math.atan2(dx,-dy);p.ph+=dt*5;p.pause=0;return}
   const e=(FS.inb||[]).find(q=>q.p===L);FS.inb=FS.inb||[];FS.inb.push({p,until:(e?e.until:FS.t+8)+.3+p.fi*.3,fol:1});p.gone=1;p.inB=1}return}
 if(L.gone||L.down>0&&L.state==='caught'){p.lead=null;const q={bx:L.bx,by:L.by,t:L.t,sp:L.sp,ox:0,oy:0};ringPos(q);p.bx=L.bx;p.by=L.by;p.t=L.t+(p.fi+1)*-6*Math.sign(L.sp||1);p.sp=L.sp;p.go={k:'ret',pts:[[q.x,q.y]],i:0,rt:p.t};return}
 if(p.down>0){p.down-=dt;return}
 const a=L.ang||0,fx=Math.sin(a),fy=-Math.cos(a),side=p.fi===0?(L.pair?9:8):p.fi===1?0:9,back=p.fi===0?(L.pair?0:3):11;
 const tx=L.x-fx*back+(-fy)*side,ty=L.y-fy*back+fx*side,dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy);
 if(d>40){p.x=tx;p.y=ty}else if(d>.8){const sp=Math.max(Math.abs(L.sp)*1.4,22);const st=Math.min(d,sp*dt);p.x+=dx/d*st;p.y+=dy/d*st;p.ph+=dt*sp/6;p.pause=0}else{p.pause=L.pause||(L.go&&L.go.wait>0)?1:0;if(!p.pause)p.ph+=dt*Math.abs(L.sp)/6}
 p.ang=d>2?Math.atan2(dx,-dy):a;if(L.pause||(L.go&&L.go.wait>0))p.ang=L.ang;p.xw=L.xw;
 if(p.kind==='ped'&&L.act==='phone'&&!p.act&&Math.random()<dt*.05)p.act='phone'}
function pedGo(p,dt){const g=p.go;if(g.wait>0){g.wait-=dt;p.pause=1;if(g.face!=null)p.ang=g.face;return}p.pause=0;
 const w=g.pts[g.i],dx=w[0]-p.x,dy=w[1]-p.y,d=Math.hypot(dx,dy);let sp=Math.max(14,Math.abs(p.sp)*.9)*(g.k==='x'?1.3:1);p.xw=g.k==='x';
 if(g.k==='x'){if(!g.go2){let ok=1;try{ok=sigLeft(g.sig[0],g.sig[1],g.sig[2])>=4.5}catch(e){}if(!ok&&(g.wt=(g.wt||0)+dt)<40){p.pause=1;p.ang=Math.atan2(dx,-dy);return}g.go2=1}
  if(d>0)for(const c of FS.cars){if(c.state==='parked')continue;if(Math.hypot(c.x-(p.x+dx/d*10),c.y-(p.y+dy/d*10))<14&&c.spd>15){p.pause=1;return}}if(paOn(p.x,p.y,200))sp*=1.6}
 if(d>sp*dt){p.x+=dx/d*sp*dt;p.y+=dy/d*sp*dt;p.ang=Math.atan2(dx,-dy);p.ph+=dt*sp/6;return}
 p.x=w[0];p.y=w[1];g.i++;if(g.i<g.pts.length)return;
 if(g.k==='x'){p.bx=g.nb[0];p.by=g.nb[1];p.t=g.nt;p.lseg=Math.floor(p.t/240);p.ox=p.oy=0;p.go=null;p.xw=0;return}
 if(g.k==='in'){FS.dfx=FS.dfx||[];FS.dfx.push({x:p.x,y:p.y,t0:FS.t});FS.inb=FS.inb||[];if(FS.inb.length<70){FS.inb.push({p,until:FS.t+rnd(6,28)});p.gone=1;p.inB=1}else{p.go={k:'ret',pts:g.back,i:0,rt:g.rt}}return}
 if(g.k==='pk'){p.go={k:'ret',pts:g.back,i:0,rt:g.rt,wait:rnd(4,12),face:rnd(0,6.28)};if(Math.random()<.5&&p.kind==='ped'&&!p.act)p.tact=p.act='phone';return}
 if(g.k==='ret'){p.t=g.rt;p.lseg=Math.floor(p.t/240);p.ox=p.oy=0;p.go=null;if(p.tact){p.act=p.act===p.tact?'':p.act;p.tact=null}return}}
function inbUpdate(){if(!FS.inb||!FS.inb.length)return;for(let i=FS.inb.length-1;i>=0;i--){const e=FS.inb[i];if(FS.t<e.until)continue;FS.inb.splice(i,1);const p=e.p;if(Math.hypot(p.x-PL.x,p.y-PL.y)>740){p.inB=0;continue}
  p.gone=0;p.inB=0;if(e.fol){if(!p.lead||!FS.peds.includes(p.lead)&&!p.lead.inB){p.lead=null;p.go={k:'ret',pts:[[p.x+rnd(-4,4),p.y]],i:0,rt:p.t}}FS.peds.push(p);continue}const g=p.go;FS.dfx=FS.dfx||[];FS.dfx.push({x:p.x,y:p.y,t0:FS.t});if(Math.random()<.35&&p.kind==='ped')p.act='shop';p.go={k:'ret',pts:g.back,i:0,rt:g.rt,wait:.4};FS.peds.push(p)}}
function drawDoorFx(b,S2){if(!FS.dfx)return;FS.dfx=FS.dfx.filter(f=>FS.t-f.t0<.9);for(const f of FS.dfx){const [x,y]=S2(f.x,f.y),a=1-(FS.t-f.t0)/.9;b.fillStyle=`rgba(255,226,150,${(.75*a).toFixed(2)})`;b.fillRect(Math.round(x-5),Math.round(y-16),10,14);b.fillStyle=`rgba(255,240,200,${(.35*a).toFixed(2)})`;b.fillRect(Math.round(x-8),Math.round(y-2),16,4)}}
function lifeUpdate(dt){FS.life=FS.life||[];if(FS.inside)return;FS.life=FS.life.filter(l=>!l.gone&&Math.hypot(l.x-PL.x,l.y-PL.y)<950);
 FS.slT=(FS.slT||0)-dt;for(let tr=0;tr<8&&FS.slT<=0&&FS.life.length<((jailHour()>=0.5&&jailHour()<5.5)?20:80);tr++){const a=rnd(0,6.28),r=rnd(200,680),x=PL.x+Math.cos(a)*r,y=PL.y+Math.sin(a)*r;
  if(x>20&&y>20&&x<CPX&&y<CPX&&!solid(x,y)&&!FS.life.some(l=>Math.hypot(l.x-x,l.y-y)<70)){const t=TT[ti(x>>4,y>>4)],park='PLOUY'.includes((DMAP[Math.floor(y/BW)]||'')[Math.floor(x/BW)]||'');let ks=null;
   if(t===1)ks=['bench','chat','chat','vendor','busk','sweep','photo','flyer','smoke','bench'];else if(t===4)ks=['chat','busk','photo','vendor','kids','bench','chat'];else if(t===2&&park)ks=['picnic','kids','exercise','bench','dogs','picnic','chat'];
   if(ks){const k=pick(ks),n=k==='chat'?ri(2,3):k==='busk'?ri(3,6):k==='picnic'?ri(2,4):k==='kids'?3:k==='exercise'?ri(2,4):2;FS.life.push({k,x,y,ph:rnd(0,6),n,cols:Array.from({length:7},()=>pick(LIFEP)),vx:rnd(-1,1)<0?-8:8,t0:FS.t})}}}if(FS.slT<=0)FS.slT=.3;
 for(const l of FS.life){if(l.k==='sweep'){const nx=l.x+l.vx*dt;if(solid(nx,l.y)||TT[ti(nx>>4,l.y>>4)]!==1)l.vx*=-1;else l.x=nx}}}
function lifeCtx(){const L=(FS.life||[]).find(l=>!l.done&&Math.hypot(l.x-PL.x,l.y-PL.y)<26&&'vendor busk flyer smoke chat'.includes(l.k));if(!L)return null;
 const T={vendor:['🛒 무허가 노점 계도','노점상: "네네, 금방 정리할게요…"',2],busk:['🎸 버스킹 소음 계도','버스커: "볼륨 줄일게요, 죄송합니다!"',1],flyer:['📄 무단 전단지 배포 계도','"아, 허가 필요한 줄 몰랐어요"',1],smoke:['🚭 금연구역 흡연 단속','과태료 안내 — "죄송합니다, 끌게요"',2],chat:['🗣 시민과 인사·치안 상담','"요즘 이 동네 밤길이 무서워요" — 순찰 강화 약속',1]}[L.k];
 return {t:T[0],f:()=>{L.done=1;FS.score+=T[2];M.sfx('click');ftoast(T[1],'good');if(L.k!=='chat')setTimeout(()=>{L.gone=1},4000)}}}
function drawLife(b,S2,bw,bh){const T=FS.t;for(const l of FS.life||[]){const [X,Y]=S2(l.x,l.y);if(X<-60||Y<-60||X>bw+60||Y>bh+60)continue;const c=l.cols,ph=l.ph;
 switch(l.k){
  case 'bench':{b.fillStyle='rgba(0,0,0,.25)';b.fillRect(X-9,Y+2,20,3);b.fillStyle='#7a5434';b.fillRect(X-10,Y-3,20,3);b.fillRect(X-10,Y+1,20,2);for(let i=0;i<l.n;i++){tPerson(b,X-5+i*9,Y-1,c[i],1)}b.fillStyle='#f4f0e6';b.fillRect(X-3,Y-6,4,3);break}
  case 'chat':{for(let i=0;i<l.n;i++){const a=i/l.n*6.28+ph;tPerson(b,X+Math.cos(a)*6,Y+Math.sin(a)*4,c[i],1)}if(((T+ph)*.7|0)%3===0){b.fillStyle='rgba(255,255,255,.95)';b.fillRect(X-8,Y-18,16,7);b.fillStyle='#1b2040';b.font='bold 6px sans-serif';b.textAlign='center';b.fillText(['ㅋㅋ','…','!','?','^^'][((T+ph)|0)%5],X,Y-12.5)}break}
  case 'vendor':{b.fillStyle='rgba(0,0,0,.25)';b.fillRect(X-8,Y+1,18,5);b.fillStyle='#8a6a4a';b.fillRect(X-9,Y-4,18,7);b.fillStyle='#e8c070';for(let i=0;i<4;i++)b.fillRect(X-8+i*4,Y-4,3,2);for(let i=0;i<6;i++){b.fillStyle=i%2?'#fff':'#e84a4a';b.beginPath();b.moveTo(X,Y-12);b.arc(X,Y-12,11,i*1.047,(i+1)*1.047);b.fill()}tPerson(b,X+11,Y,c[0],1);tPerson(b,X-13,Y+2,c[1],1);if(((T*2)|0)%2){b.fillStyle='rgba(255,255,255,.5)';b.fillRect(X-3,Y-8-((T*10)%6),2,2)}break}
  case 'busk':{tPerson(b,X,Y-6,'#2a2d36',1);b.fillStyle='#b5793e';b.fillRect(X-4,Y-7,7,3);b.fillStyle='#5a3a1a';b.fillRect(X-5,Y-1,8,3);for(let i=0;i<l.n;i++){const a=Math.PI*.15+i/(l.n-1||1)*Math.PI*.7;tPerson(b,X+Math.cos(a)*16,Y+Math.sin(a)*10,c[i],1)}b.fillStyle='#f5c518';b.font='bold 7px sans-serif';b.textAlign='center';const k=(T*1.5+ph)%2;b.globalAlpha=1-k/2;b.fillText('♪',X+5+k*3,Y-12-k*6);b.fillText('♫',X-6-k*2,Y-10-k*5);b.globalAlpha=1;break}
  case 'sweep':{tPerson(b,X,Y,'#f08a24',1);b.fillStyle='#e8e050';b.fillRect(X-2,Y-2,4,1);b.strokeStyle='#8a6a3a';b.lineWidth=1;b.beginPath();const sw=Math.sin(T*6)*3;b.moveTo(X+2,Y-3);b.lineTo(X+6+sw,Y+4);b.stroke();b.fillStyle='rgba(160,150,130,.5)';b.fillRect(X+5+sw,Y+3,3,1);break}
  case 'kids':{for(let i=0;i<3;i++){const a=T*2.4+i*2.09+ph,kx=X+Math.cos(a)*12,ky=Y+Math.sin(a)*7;b.fillStyle='rgba(0,0,0,.2)';b.fillRect(kx-1,ky+1,3,1);b.fillStyle=c[i];b.fillRect(kx-1.5,ky-2,3,2.5);b.fillStyle='#f0c8a0';b.fillRect(kx-1,ky-4,2,2)}b.fillStyle='#e84a4a';b.beginPath();b.arc(X+Math.cos(T*2.4+ph+1)*6,Y+Math.sin(T*2.4+ph+1)*4,1.6,0,7);b.fill();break}
  case 'photo':{tPerson(b,X-6,Y,c[0],1);tPerson(b,X+7,Y,c[1],1);b.fillStyle='#222';b.fillRect(X-4,Y-6,3,2);if(((T+ph)*1.3|0)%4===0){b.fillStyle='rgba(255,255,255,.8)';b.beginPath();b.arc(X-3,Y-5,3,0,7);b.fill()}b.fillStyle='#f0c8a0';b.fillRect(X+9,Y-8,1,2);b.fillRect(X+10,Y-9,1,2);break}
  case 'exercise':{for(let i=0;i<l.n;i++){const px=X-8+i*7,up=Math.sin(T*3+i)>0;tPerson(b,px,Y,c[i],1);b.fillStyle='#e6b98f';b.fillRect(px-3,Y-(up?7:4),1,2);b.fillRect(px+2,Y-(up?7:4),1,2)}break}
  case 'flyer':{tPerson(b,X,Y,c[0],1);b.fillStyle='#fff';b.fillRect(X+3,Y-6,3,4);tPerson(b,X+10+Math.sin(T+ph)*3,Y+3,c[1],1);break}
  case 'smoke':{tPerson(b,X,Y,c[0],1);tPerson(b,X+7,Y+1,c[1],1);b.fillStyle='rgba(220,220,220,.45)';const k=(T*.8+ph)%1;b.beginPath();b.arc(X+2+k*3,Y-9-k*8,1.5+k*2,0,7);b.fill();break}
  case 'picnic':{b.fillStyle=c[6]==='#2a2d36'?'#4a8ae0':c[6];b.globalAlpha=.85;b.fillRect(X-12,Y-6,24,14);b.globalAlpha=1;b.fillStyle='#fff';for(let i=0;i<4;i++)b.fillRect(X-10+i*6,Y-4,1,10);for(let i=0;i<l.n;i++){const a=i/l.n*6.28;tPerson(b,X+Math.cos(a)*8,Y+1+Math.sin(a)*4,c[i],1)}b.fillStyle='#e8c070';b.fillRect(X-2,Y,4,3);b.fillStyle='#c84a3a';b.fillRect(X+3,Y-1,2,2);break}
  case 'dogs':{tPerson(b,X,Y,c[0],1);const a=T*3+ph,dx=X+Math.cos(a)*10,dy=Y+Math.sin(a)*6;b.fillStyle='#c8a070';b.fillRect(dx-3,dy-2,6,3);b.fillRect(dx+(Math.cos(a+1.57)>0?2:-4),dy-4,2,2);break}}
 if(l.done&&l.k!=='chat'){b.fillStyle='rgba(90,209,106,.9)';b.font='bold 7px sans-serif';b.textAlign='center';b.fillText('✓ 계도',X,Y-20)}}}

function aiCar(c,dt){
 if(c.state==='escort'||c.state==='sup'||c.state==='disp'||c.state==='svc'||c.state==='aunit'||c.state==='xfer'||c.state==='bike'||c.state==='bstop')return;
 if(c.state==='parked'||c.state==='wreck'||c.state==='caught'||c.state==='check'||c.state==='pulled'||c.state==='block'){c.spd=0;c.vx=c.vy=0;return}
 if(c===PL.car)return;
 if(c.stopT>0){c.stopT-=dt;c.spd=Math.max(0,c.spd-200*dt)}
 if(c.kind==='bus'&&c.state==='drive')busStopChk(c);
 const [fx,fy]=DV[c.dir],flee=c.state==='flee'||c.state==='unit',unit=c.state==='unit';
 let gap=999;
 let gob=null;const look=(ox,oy,lw,ob)=>{const dx=ox-c.x,dy=oy-c.y,al=dx*fx+dy*fy,lat=Math.abs(dx*fy-dy*fx);if(al>0&&lat<(lw||11)&&al<gap){gap=al;gob=ob||null}};
 for(const o of FS.cars)if(o!==c&&!(unit&&o===FS.suspect)&&!(c.ign===o&&c.ignT>FS.t))look(o.x,o.y,0,o);
 if(c.state==='drive'||c.state==='flee'){for(const p of FS.peds)if((p.xg||p.xw)&&!p.gone&&Math.abs(p.x-c.x)<70&&Math.abs(p.y-c.y)<70)look(p.x,p.y,7)}
 let bar=null;if(FS.barriers)for(const br of FS.barriers){const g0=gap;look(br.x,br.y,34,null);if(gap<g0)bar=br}
 if(!PL.car)look(PL.x,PL.y,9);
 for(const cp of [FS.cp].concat(FS.cps||[])){if(!cp)continue;
 if(c.state==='drive'&&c.kind!=='police'&&c.cpDone!==cp.id){
  const vert=c.dir%2===1;
  if(cp.axis===(vert?'v':'h')&&Math.round((c.lane-80)/BW)===cp.road){
   const along=vert?c.y:c.x,line=cp.pos+(c.dir===1||c.dir===0?-16:16),d=(line-along)*(c.dir===1||c.dir===0?1:-1);
   if(d>-6){
    if(cp.type==='speed'){if(c.spdV==null)c.spdV=Math.random()<.22?ri(72,125):0;if(!c.spdV){c.cpDone=cp.id;continue}}
    if(!c.drv)c.drv=genDriver(distAt(c.x,c.y),c);
    if(d<170&&!c.fleeChk&&!cp.auto&&(cp.type||'dui')!=='speed'){c.fleeChk=1;if(c.drv.flee){startFlee(c,true);return}}
    if(d+14<gap)gap=d+14;
    if(d<19&&c.spd<8&&!FS.cars.some(o=>o!==c&&o.state==='check'&&o.dir===c.dir&&o.cpRef===cp)){c.state='check';c.spd=0;c.cpRef=cp;c.cpT=0;if(!cp.auto){M.sfx('click');ftoast(`${c.model} ${c.plate} 정차 · 측정 대기`)}}
   }
  }
 }}
 if(c.state==='drive'){const v2=c.dir%2===1,p2=v2?c.y:c.x;let k2,e2;if(c.dir<2){k2=Math.ceil(p2/BW);e2=k2*BW-p2}else{k2=Math.floor((p2-160)/BW);e2=p2-(k2*BW+160)}
  let L=null;if(k2>=0&&k2<=NB&&e2<110){const rd=Math.round((c.lane-80)/BW);L=sig(v2?rd:k2,v2?k2:rd,v2);
   if(!c.runner&&e2>0&&(L==='r'||(L==='y'&&e2>50))&&e2+2<gap)gap=e2+2}
  if(c.runner&&c.pe>0&&c.pe<25&&e2>c.pe+60&&c.pL==='r'&&!c.viol&&Math.hypot(c.x-PL.x,c.y-PL.y)<320){c.viol=1;ftoast(`신호위반 목격! ${c.model} ${c.plate} — 사이렌으로 정차시키세요`,'warn');M.sfx('radio')}
  c.pe=e2;c.pL=L;const rg=railGap(c);if(rg<gap){gap=rg;c.yieldT=FS.t}}
 let slow=1;
 let yo=0;if(c.state==='drive'&&c.kind!=='police'&&c.kind!=='amb'&&c.kind!=='fire'&&c.kind!=='rescue'&&!c.wanted){for(const e of emList()){if(e===c)continue;const dx=e.x-c.x,dy=e.y-c.y,al=dx*fx+dy*fy,lat=Math.abs(dx*fy-dy*fx),d=Math.hypot(dx,dy);
  if(lat<44&&al<0&&al>-170){yo=1;slow=Math.min(slow,d<90?.08:.3);c.yieldT=FS.t;break}
  const ex=Math.sin(e.ang),ey=-Math.cos(e.ang),ea=-(dx*ex+dy*ey),el=Math.abs(-dx*ey+dy*ex),cross=Math.abs(fx*ex+fy*ey)<.5;
  if(cross&&ea>-10&&ea<150&&el<70&&gap>20){gap=Math.min(gap,Math.max(0,el-26));c.yieldT=FS.t;break}
  if(!cross&&fx*ex+fy*ey<-.5&&d<160){yo=1;slow=Math.min(slow,.35);c.yieldT=FS.t;break}}}
 if(c.state==='drive'&&c.kind!=='police'&&c.kind!=='amb'&&c.kind!=='fire'&&c.kind!=='rescue'&&!c.wanted&&paOn(c.x,c.y)){yo=1;slow=Math.min(slow,.04);c.yieldT=FS.t}
 c.yo=yo;
 if(FS.order&&FS.order.k==='traffic'&&Math.hypot(c.x-FS.order.x-32,c.y-FS.order.y-32)<110)slow=.45;
 for(const cl of FS.calls){const sc=cl.scene;if(!sc||c.state!=='drive')continue;if(sc.tri){const dx=sc.tri.x-c.x,dy=sc.tri.y-c.y,al=dx*fx+dy*fy,lat=Math.abs(dx*fy-dy*fx);if(al>-10&&al<140&&lat<22)slow=.4}
  for(const pc of FS.cars){if(pc.kind==='police'&&pc.siren&&pc.state==='parked'){const dx=pc.x-c.x,dy=pc.y-c.y,al=dx*fx+dy*fy,lat=Math.abs(dx*fy-dy*fx);if(al>0&&al<130&&lat<22)slow=Math.min(slow,.5)}}}
 if(gob&&gob.state==='wreck'&&gob.scene&&!c.sec&&c.spd>48&&gap<42&&c.state==='drive'){c.sec=1;const sc=gob.scene,p=(M.dark()>.2||S().weather!=='맑음')?.5:.25;
  if(Math.random()<p&&sc.wrecks.length<5){c.state='wreck';c.scene=sc;c.spd=0;sc.second++;sc.wrecks.push(c);M.sfx('thud');ftoast('2차 사고 발생! 삼각대와 경광등으로 후방을 보호하세요','bad');radio('상황실에서 무무 1호, 사고 현장 후방 추가 추돌 발생!','bad');return}}
 c.slow=slow;
 if(c.state==='drive'&&!c.yo&&c.sub!=null&&c.kind!=='bus'&&gob&&gob.state==='drive'&&gob.dir===c.dir&&gap<70&&(gob.spd||0)<c.vmax*.65&&FS.t>(c.lcT||0)&&!c.dec){c.lcT=FS.t+4;const ORD=[1,2,3,0],oi=ORD.indexOf(c.sub??3),ns=ORD[oi===0?1:oi===3?2:oi+(Math.random()<.5?-1:1)],nl=laneOf(c.dir,Math.round((c.lane-80)/BW),ns);if(!FS.cars.some(o=>o!==c&&Math.abs((c.dir%2===1?o.x:o.y)-nl)<9&&Math.hypot(o.x-c.x,o.y-c.y)<46)){c.sub=ns;c.lane=nl}}
 if(c.state==='drive'&&!c.yo){if(c.spd<3&&gap<60&&!(c.yieldT>FS.t-1)){c.stk=(c.stk||0)+dt}else if(c.spd>8)c.stk=0;
  if(c.stk>2.5&&gob&&gob.state!=='drive'&&gob.state!=='check'&&!(c.ovT>FS.t)&&!FS.cars.some(o=>o!==c&&o.dir===(c.dir+2)%4&&Math.hypot(o.x-c.x,o.y-c.y)<170)){c.ovT=FS.t+3.2;c.ign=gob;c.ignT=FS.t+3.2;c.stk=0}
  else if(c.stk>5&&gob&&gob.state==='drive'&&gob.dir!==c.dir){c.ign=gob;c.ignT=FS.t+2.5;c.stk=3}
  else if(c.stk>7&&gob&&gob.state==='drive'&&(gob.stk||0)>7){c.ign=gob;c.ignT=FS.t+3;c.stk=3}
  if(c.stk>22&&Math.hypot(c.x-PL.x,c.y-PL.y)>360){c.dead=1;return}}
 if(bar&&c.state==='drive'&&c.spd<3&&gap<60){c.wt=(c.wt||0)+dt;if(c.wt>2.2){c.wt=0;const rd=Math.round((c.lane-80)/BW);c.dir=(c.dir+2)%4;c.lane=laneOf(c.dir,rd,c.sub);c.dec='';c.turn=-1;c.spd=10}}else if(c.spd>5)c.wt=0;
 if(c.state==='pull'){c.spd=Math.max(0,c.spd-90*dt);c.lane+=(c.pullLane-c.lane)*Math.min(1,dt*3);if(c.spd<2){c.state='pulled';M.sfx('door');ftoast('차량이 갓길에 정차했습니다. 내려서 검문하세요')}}
 else if(c.state==='impound'){c.spd=Math.max(0,c.spd-120*dt);c.lane+=(c.pullLane-c.lane)*Math.min(1,dt*3);if(FS.t>c.gone)c.dead=1}
 else{
  const wx=S().weather,wf=wx==='눈'?.68:wx==='비'?.86:1;
  const vmax=(flee?(unit?194:175):c.vmax*(c.kind==='bus'?.8:1)*(c.bsT>FS.t?.38:1)*(c.slow||1))*wf;
  let tgt=gap<(flee?18:30)?0:gap<80?vmax*(gap-(flee?18:30))/(flee?62:50):vmax;
  if(c.stopT>0)tgt=0;
  c.spd+=clamp(tgt-c.spd,-220*dt,(flee?140:60)*dt);
  if(c.spd<0)c.spd=0;
 }
 const vert=c.dir%2===1;
 c.x+=fx*c.spd*dt;c.y+=fy*c.spd*dt;
 const su0=unit?FS.suspect:null,dsu=su0?Math.hypot(su0.x-c.x,su0.y-c.y):999;
 if(dsu<85){c.x+=(su0.x-c.x)/dsu*70*dt;c.y+=(su0.y-c.y)/dsu*70*dt}
 else{const ob=(c.dir===1||c.dir===2)?-1:1,want=c.ovT>FS.t?-ob*(c.sub===0?22:16):c.yo?ob*((c.slow||1)<.1?19:12):0;c.ofs=(c.ofs||0)+(want-(c.ofs||0))*Math.min(1,dt*(c.yo?3:2));const rb=Math.round((c.lane-80)/BW)*BW,tgl=clamp(c.lane+c.ofs,rb+7,rb+153);if(vert)c.x+=(tgl-c.x)*Math.min(1,dt*5);else c.y+=(tgl-c.y)*Math.min(1,dt*5)}
 c.vx=fx*c.spd;c.vy=fy*c.spd;
 if(c.state==='drive'||c.state==='flee'||c.state==='unit'){
  const pos=vert?c.y:c.x,neg=c.dir>=2;let kk,ed;
  if(!neg){kk=Math.ceil(pos/BW);ed=kk*BW-pos}else{kk=Math.floor((pos-160)/BW);ed=pos-(kk*BW+160)}
  if(ed>0&&ed<40&&kk>=0&&kk<=NB&&c.dec!==c.dir+':'+kk){c.dec=c.dir+':'+kk;decide(c,kk)}
  if(c.turn>=0){
   if(c.turn===c.dir){if(ed>60||ed<-70)c.turn=-1}
   else{const nd=c.turn,nv=nd%2===1,lc=nv?laneOf(nd,c.I[0],c.sub):laneOf(nd,c.I[1],c.sub);
    const cur=nv?c.x:c.y;const hit=nv?((c.dir===0&&c.x>=lc)||(c.dir===2&&c.x<=lc)):((c.dir===1&&c.y>=lc)||(c.dir===3&&c.y<=lc));void cur;
    if(hit){if(nv)c.x=lc;else c.y=lc;c.dir=nd;c.lane=lc;c.turn=-1;c.spd*=.65}}
  }
 }
 let da=DA[c.dir]-c.ang;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;c.ang+=da*Math.min(1,dt*8);
 if(c.x<-40||c.y<-40||c.x>MPX+40||c.y>MPX+40)c.dead=1;
}
function callUnit(){const su=FS.suspect;if(!su||su.state!=='flee')return false;const n=FS.cars.filter(c=>c.state==='unit').length;if(n>=2)return false;
 const rd=Math.round((su.lane-80)/BW),ahead=n===0,dir=ahead?(su.dir+2)%4:su.dir,ln=laneOf(dir,rd),[fx,fy]=DV[su.dir],k=ahead?240:-200,vert=su.dir%2===1;
 let px=clamp(su.x+fx*k,40,MPX-40),py=clamp(su.y+fy*k,40,MPX-40);if(vert)px=ln;else py=ln;
 let c;if(Math.hypot(px-su.x,py-su.y)<320&&!solid(px,py)){c=mkCar({x:px,y:py,dir,lane:ln,ang:DA[dir]});FS.cars.push(c)}else c=spawnCiv(su.x,su.y,180,380);if(!c)return false;c.kind='police';c.col='#f2f4f8';c.model='지원 순찰차';c.plate=`경찰 ${ri(10,99)}-${ri(10,99)}`;c.state='unit';c.siren=true;c.l=24;c.call=n?'무무 5호':'무무 3호';c.spd=60;c.dec='';
 radio(`${c.call}, 지원 출동. 도주 차량 방향으로 이동 중.`,'good','상황실 확인. 무무 1호와 합류 바람.');return true}






/* ---------- 실시간 격투 · 경찰병원 ---------- */
function fighters(){return FS.peds.filter(p=>p.state==='fight'&&!p.gone)}
function brawlStart(p,why){if(p.state==='fight')return;if(fighters().length>=2)later(1,()=>escalate(`피의자 ${fighters().length}명 집단 난동`));p.state='fight';p.run=0;p.fixed=1;p.fhp=p.fmax=p.kind==='gang'?140:rnd(70,110);p.atkT=FS.t+.8;p.stun=0;FS.footSus=null;
 M.sfx('thud');ftoast(`⚔ ${why||'용의자'} 저항! 실시간 제압 — 가까이 붙어 [제압]으로 타격, 테이저로 무력화`,'bad');radio('무무 1호, 피의자 격렬히 저항 중! 근처 순찰차 지원 바람!','bad','상황실, 인근 순찰차 지원 보낸다.')}
function dmgFx(x,y,t,col){(FS.dmgT=FS.dmgT||[]).push({x,y,t,c:col||'#ff5a4a',T:FS.t})}
function brawlUpdate(dt){const F=fighters();if(!F.length){for(const o of allOfc())if(o.ohp!=null&&o.ohp<100&&!o.down)o.ohp=Math.min(100,o.ohp+dt*1.5);if(!PL.down&&PL.hp!=null&&PL.hp<100)PL.hp=Math.min(100,PL.hp+dt*1.5)}if(!F.length&&!(FS.hurt||[]).length&&!PL.down)return;
 const offs=allOfc().filter(o=>!o.down&&!o.hosp);
 for(const p of F){if(p.stun>0){p.stun-=dt;p.ph+=dt*2;continue}
  const tg=[...offs.map(o=>[o,Math.hypot(o.x-p.x,o.y-p.y)]),...(!PL.car&&!PL.down?[[PL,Math.hypot(PL.x-p.x,PL.y-p.y)]]:[])].sort((a,b2)=>a[1]-b2[1])[0];
  if(!tg||tg[1]>150){p.state='';p.run=1;p.fixed=0;p.fought=1;FS.footSus=p;ftoast('🏃 용의자가 틈을 타 도주합니다! 추격하세요','bad');continue}const [o,d]=tg;
  if(d>13){const dx=o.x-p.x,dy=o.y-p.y;p.x+=dx/d*55*dt;p.y+=dy/d*55*dt;p.ang=Math.atan2(dx,-dy);p.ph+=dt*6}
  else if(FS.t>p.atkT){p.atkT=FS.t+rnd(.7,1.2);const dm=ri(5,11)*(p.kind==='gang'?1.4:1)*(o===PL&&GR('vest')?.55:1);p.punch=FS.t;M.sfx('thud');
   if(o===PL){const dmv=(S().items||{}).vest?dm*.6:dm;PL.hp=(PL.hp??100)-dmv;dmgFx(PL.x,PL.y-18,'-'+Math.round(dm),'#ff3030');FS.shake=3;if(PL.hp<=0)plDown()}else{o.ohp=(o.ohp??100)-dm;dmgFx(o.x,o.y-18,'-'+Math.round(dm));if(o.ohp<=0)ofcDown(o)}}
  // 동료 경찰 합류 타격
  for(const q of offs){const dq=Math.hypot(q.x-p.x,q.y-p.y);if(dq<160){if(dq>12)ofcMove(q,p.x,p.y,85,dt);else if(FS.t>(q.hitT||0)){q.hitT=FS.t+rnd(.7,1.1);const dm=q.swat?ri(16,24):ri(7,13);p.fhp-=dm;dmgFx(p.x,p.y-18,'-'+dm,'#ffd23a');q.swing=FS.t;M.sfx('thud')}}}
  if(AD.on&&!PL.car&&Math.hypot(PL.x-p.x,PL.y-p.y)<16&&FS.t>(FS.adHit||0)){FS.adHit=FS.t+.6;brawlHit(p)}
  if(p.fhp<=0){p.state='caught';p.fixed=1;p.run=0;M.sfx('win');emo('💪','체포!');ftoast('🔗 제압 성공! 수갑 채움 — 다가가서 체포 처리','good');FS.score+=6;FS.fightW=(FS.fightW||0)+1;if(AS().arrest){const q=offs[0];if(q)later(2,()=>autoArrestPed(p,q))}}}
 // 부상자 이송·치료·복귀
 for(const o of FS.hurt||[]){if(o.hosp&&FS.t>o.hosp){o.hosp=0;o.down=0;o.ohp=100;o.gone=0;o.x=PH.x;o.y=PH.y+6;o.in=0;radio(`무무 경찰병원: ${o.name} 경찰관 치료 완료, 현장 복귀합니다.`,'good');ftoast(`🏥 ${o.name} 경찰관 치료 끝 — 복귀`,'good');o.healed=1}}
 FS.hurt=(FS.hurt||[]).filter(o=>!o.healed);
 if(PL.down&&FS.t>PL.down){PL.down=0;PL.hp=100;ftoast('🏥 무무 경찰병원 치료 완료 — 현장 복귀','good')}
 FS.dmgT=(FS.dmgT||[]).filter(e=>FS.t-e.T<1)}
function brawlHit(p,taser){const dm=taser?ri(30,40):ri(12,18)+((SK().ctrl||0)>=70?5:0);p.fhp-=dm;if(taser){p.stun=3;M.sfx('shutter');dmgFx(p.x,p.y-18,'⚡ 무력화','#7fd3ff')}else{M.sfx('thud');dmgFx(p.x,p.y-18,'-'+dm,'#ffd23a')}PL.swing=FS.t;p.x+=Math.sin(PL.ang)*3;p.y-=Math.cos(PL.ang)*3}
function ofcDown(o){o.down=1;o.ohp=0;o.downT=FS.t;later(2,()=>escalate(`${o.name} 경찰관 부상`));M.sfx('fail');ftoast(`🚑 ${o.name} 경찰관 부상! 경찰병원으로 이송`,'bad');radio(`무무 1호, 동료 경찰관 부상! 구급차 요청, 무무 경찰병원 이송 바람.`,'bad','상황실, 119 출동. 경찰병원에 연락했다.');
 (FS.hurt=FS.hurt||[]).push(o);svcSpawn('amb',o.x,o.y,{pat:o,police:1});o.hosp=FS.t+rnd(70,110);FS.score-=4}
function plDown(){PL.hp=0;PL.down=FS.t+20;later(1,()=>escalate('무무 1호 부상'));FS.score-=10;M.sfx('fail');for(const p of fighters()){p.state='';p.run=1;p.fixed=0;FS.footSus=p}
 radio('무무 1호 부상! 무무 1호 부상! 경찰병원 긴급 이송!','bad','상황실, 구급차 급파. 인근 순찰차 범인 추적한다.');ftoast('🏥 부상으로 무무 경찰병원에 이송됐습니다 — 20초 치료 후 복귀','bad');PL.x=PH.x;PL.y=PH.y+10}
function drawCoins(){FS.coins=(FS.coins||[]).filter(c=>FS.t-c.t<1.8);for(const c of FS.coins){const k=Math.max(0,(FS.t-c.t)/1.8),x=Math.round(c.x-vx0),y=Math.round(c.y-vy0-k*26);b.globalAlpha=Math.max(0,1-k*k);b.font='bold 11px sans-serif';b.textAlign='center';b.lineWidth=3;b.strokeStyle='#0b0d14';b.strokeText(c.txt,x,y);b.fillStyle=c.c;b.fillText(c.txt,x,y);b.globalAlpha=1}}
function drawBrawl(){for(const p of FS.peds){if(p.state!=='fight'||p.gone)continue;const x=Math.round(p.x-vx0),y=Math.round(p.y-vy0)-24;const w=20,f=Math.max(0,p.fhp/p.fmax);b.fillStyle='#0b0d14';b.fillRect(x-w/2-1,y-1,w+2,4);b.fillStyle=f>.5?'#ff5a4a':'#ff9a3a';b.fillRect(x-w/2,y,w*f|0,2);if(p.stun>0&&((FS.t*8)|0)%2){b.fillStyle='#7fd3ff';b.fillRect(x-2,y-6,4,3)}if(FS.t-(p.punch||0)<.15){b.fillStyle='#fff';b.fillRect(x+4,y+10,3,3)}}
 for(const o of allOfc()){if(o.ohp!=null&&o.ohp<100&&!o.down){const x=Math.round(o.x-vx0),y=Math.round(o.y-vy0)-24,f=o.ohp/100;b.fillStyle='#0b0d14';b.fillRect(x-9,y-1,18,4);b.fillStyle='#4aa8ff';b.fillRect(x-8,y,16*f|0,2)}if(FS.t-(o.swing||0)<.15){const x=Math.round(o.x-vx0),y=Math.round(o.y-vy0);b.strokeStyle='#e8e8e8';b.lineWidth=1.5;b.beginPath();b.moveTo(x,y-10);b.lineTo(x+Math.sin(o.ang||0)*12,y-10-Math.cos(o.ang||0)*12);b.stroke()}}
 if(!PL.car&&(PL.hp??100)<100){const x=Math.round(PL.x-vx0),y=Math.round(PL.y-vy0)-26,f=Math.max(0,PL.hp)/100;b.fillStyle='#0b0d14';b.fillRect(x-11,y-1,22,4);b.fillStyle=f>.4?'#3fe07a':'#ff3030';b.fillRect(x-10,y,20*f|0,2)}
 for(const e of FS.dmgT||[]){const a=1-(FS.t-e.T);b.save();b.globalAlpha=Math.max(0,a);b.font='bold 7px sans-serif';b.textAlign='center';b.fillStyle='#000';b.fillText(e.t,Math.round(e.x-vx0)+.5,Math.round(e.y-vy0-(FS.t-e.T)*14)+.5);b.fillStyle=e.c;b.fillText(e.t,Math.round(e.x-vx0),Math.round(e.y-vy0-(FS.t-e.T)*14));b.restore()}}
/* ---------- 순찰차 확성기 방송 ---------- */
function paCall(manual){if(!PL.car||!PL.car.siren)return;if(!manual&&FS.t-(FS.paT||-99)<7)return;if(FS.t-(FS.paT||-99)<1.5)return;FS.paT=FS.t;
 const ln=pick(['긴급 출동 중입니다. 길을 비켜 주세요!','앞 차량 우측으로 비켜 주세요!','보행자 여러분, 잠시 멈춰 주세요!','경찰차 지나갑니다. 비켜 주세요!']);
 try{window.SND&&SND.paSay&&S().set.sfx>0&&SND.paSay(ln)}catch(e){}ftoast('📢 “'+ln+'”','info')}
function paAuto(){const c=PL.car;if(!c||!c.siren)return;const v=Math.hypot(c.vx,c.vy);if(v>45)return;const fx=Math.sin(c.ang),fy=-Math.cos(c.ang);
 for(const o of FS.cars){if(o===c||o.state!=='drive')continue;const dx=o.x-c.x,dy=o.y-c.y,al=dx*fx+dy*fy,lt=Math.abs(dx*fy-dy*fx);if(al>0&&al<80&&lt<20){FS.paW=(FS.paW||0)+1;if(FS.paW>40){FS.paW=0;paCall(false)}return}}
 for(const p of FS.peds){if(p.gone)continue;const dx=p.x-c.x,dy=p.y-c.y,al=dx*fx+dy*fy,lt=Math.abs(dx*fy-dy*fx);if(al>0&&al<60&&lt<18&&p.xg){FS.paW=(FS.paW||0)+1;if(FS.paW>40){FS.paW=0;paCall(false)}return}}
 FS.paW=0}
function paOn(x,y,r){return FS.paT&&FS.t-FS.paT<7&&PL.car&&Math.hypot(PL.car.x-x,PL.car.y-y)<(r||240)}
/* ---------- 경찰 바이크 순찰대 ---------- */
function bikeCap(){const r=prank(),p=F0().post;return Math.min(6,(r>=3?3:2)+(p==='traffic'||p==='mobile'?2:0))}
function bikeDeploy(){FS.bikes=(FS.bikes||[]).filter(c=>!c.dead);if(FS.bikes.length){for(const c of FS.bikes){c.ret=1;c.siren=false;c.tgt=null;c.pts=drivePath(c.x,c.y,STN.x+96,STN.y+214)}radio('무무 1호에서 바이크 순찰대, 전원 복귀 바람.','info','바이크 순찰대, 복귀하겠다.');FS.bikeOn=0;return}
 const n=bikeCap();for(let i=0;i<n;i++){const [x,y,a]=nearRoad(STN.x+96+i*14,STN.y+214);const c=mkCar({x,y,ang:a,kind:'moto',col:'#f2f4f8',model:'경찰 오토바이',plate:`경찰 이륜 ${ri(10,99)}`,state:'bike',spd:0,w:6,l:14,vmax:150});c.bike=1;c.bid=i+1;c.mode='patrol';c.nx=0;c.tk=0;c.scan=0;FS.cars.push(c);FS.bikes.push(c)}
 FS.bikeOn=1;FS.bikeTk=FS.bikeTk||0;radio(`무무 1호에서 바이크 순찰대 ${n}대, 관내 순찰 개시. 과속·신호위반 단속하고 추격 시 합류 바람.`,'info','바이크 순찰대, 출발한다.');M.sfx('siren')}
function bikeUpdate(dt){const B=FS.bikes;if(!B||!B.length)return;
 for(const c of B){if(c.dead)continue;
  if(c.ret){if(routeMove(c,dt,130)||Math.hypot(c.x-STN.x-64,c.y-STN.y-150)<30)c.dead=1;continue}
  const su=FS.suspect&&FS.suspect.state==='flee'?FS.suspect:null;
  if(su){c.mode='chase';c.siren=true;if(FS.t>c.nx||!c.pts||!c.pts.length){c.nx=FS.t+1.2;c.pts=drivePath(c.x,c.y,su.x,su.y)}const d=Math.hypot(su.x-c.x,su.y-c.y);if(d<28){su.hp-=dt*5;c.spd=Math.min(c.spd,(su.spd||0)+10)}if(!c.joined&&d<200){c.joined=1;radio(`바이크 ${c.bid}호, 도주 차량 후미 추격 합류. 차번 확인했다.`,'warn')}routeMove(c,dt,175);continue}
  c.joined=0;
  if(c.mode==='stop'){c.spd=0;c.vx=c.vy=0;const o=c.tgt;if(!o||o.dead){c.mode='patrol';continue}o.spd=0;o.vx=o.vy=0;if(FS.t>c.tk){o.state='drive';o.viol=0;o.speeder=0;o.vmax=rnd(70,95);c.mode='patrol';c.siren=false;c.tgt=null;FS.score+=3;FS.bikeTk=(FS.bikeTk||0)+1;earnF('fine',20);const why=c.why;if(Math.hypot(c.x-PL.x,c.y-PL.y)<500)ftoast(`🏍 바이크 ${c.bid}호: ${why} 단속 — 범칙금 통고 (${o.plate})`,'good');else if(Math.random()<.5)radio(`바이크 ${c.bid}호, ${why} 차량 1대 범칙금 통고 완료.`,'good')}continue}
  if(c.mode==='enf'){const o=c.tgt;if(!o||o.dead||o.state!=='drive'){c.mode='patrol';c.siren=false;continue}if(FS.t>c.nx){c.nx=FS.t+1;c.pts=drivePath(c.x,c.y,o.x,o.y)}routeMove(c,dt,165);if(Math.hypot(o.x-c.x,o.y-c.y)<30){o.state='bstop';o.spd=0;c.mode='stop';c.tk=FS.t+6;M.sfx('whistle')}if(FS.t-c.st0>25){c.mode='patrol';c.siren=false}continue}
  // 순찰: 위반 차량 탐색
  if(FS.t>c.scan){c.scan=FS.t+.7;for(const o of FS.cars){if(o.state!=='drive'||o.kind!=='civ'||!(o.viol||o.speeder&&o.spd>100))continue;if(Math.hypot(o.x-c.x,o.y-c.y)<240&&!B.some(q=>q!==c&&q.tgt===o)){c.tgt=o;c.mode='enf';c.siren=true;c.st0=FS.t;c.why=o.viol?'신호위반':'과속';c.nx=0;break}}}
  if(c.mode!=='patrol')continue;
  if(!c.pts||!c.pts.length){const ang=rnd(0,6.28),r=rnd(250,650),tx=clamp(PL.x+Math.cos(ang)*r,60,CPX-60),ty=clamp(PL.y+Math.sin(ang)*r,60,CPX-60);c.pts=drivePath(c.x,c.y,tx,ty)}
  routeMove(c,dt,105)}
 FS.bikes=B.filter(c=>!c.dead);FS.cars=FS.cars.filter(c=>!(c.bike&&c.dead));}
function drawBikeRiders(){for(const c of FS.cars){if(c.body!=='scoot'||c.kind!=='civ')continue;const x=Math.round(c.x-vx0),y=Math.round(c.y-vy0);if(Math.abs(c.x-PL.x)>400||Math.abs(c.y-PL.y)>500)continue;b.save();b.translate(x,y);b.rotate(c.ang);b.fillStyle='#0b0d14';b.fillRect(-4,-2,8,6);b.fillStyle=c.col==='#d8261c'?'#2a2a30':'#3a4a6a';b.fillRect(-3,-1,6,4);b.fillStyle='#0b0d14';b.beginPath();b.arc(0,-1,3.1,0,6.3);b.fill();b.fillStyle=c.col;b.beginPath();b.arc(0,-1,2.4,0,6.3);b.fill();b.fillStyle='#1a1c22';b.fillRect(-2,-3.4,4,1);b.restore()}
 for(const c of FS.bikes||[]){if(c.dead)continue;const x=Math.round(c.x-vx0),y=Math.round(c.y-vy0);b.save();b.translate(x,y);b.rotate(c.ang);b.fillStyle='rgba(0,0,0,.25)';b.fillRect(-3,-1,7,5);b.fillStyle='#0b0d14';b.fillRect(-4,-2,8,6);b.fillStyle='#c8dc3a';b.fillRect(-3,-1,6,4);b.fillStyle='#e8eef0';b.fillRect(-3,1,6,1);b.fillStyle='#0b0d14';b.beginPath();b.arc(0,-1,3.2,0,6.3);b.fill();b.fillStyle='#f4f6fa';b.beginPath();b.arc(0,-1,2.5,0,6.3);b.fill();b.fillStyle='#2a3550';b.fillRect(-2,-3.5,4,1.2);b.restore();
  if(c.siren&&((FS.t*8)|0)%2){b.fillStyle=((FS.t*4)|0)%2?'#ff3030':'#3070ff';b.fillRect(x-1,y-1,3,3)}}}
/* ---------- 실종자 수색 (치매 노인·미아) · 드론 · K9 ---------- */
const MCOL=[['#c0392b','빨간 점퍼'],['#2e86de','파란 점퍼'],['#27ae60','초록 조끼'],['#f1c40f','노란 우비'],['#8e44ad','보라색 외투'],['#e67e22','주황색 패딩']];
function ringPt(bx,by){const q={bx,by,t:rnd(0,960),sp:0,ox:0,oy:0};ringPos(q);return [q.x,q.y]}
function missStart(){if(FS.miss||FS.dis||FS.raid)return;const kid=Math.random()<.4,bx0=clamp(Math.floor(PL.x/BW)+ri(-2,2),0,NB-1),by0=clamp(Math.floor(PL.y/BW)+ri(-2,2),0,NB-1);
 const [rx,ry]=ringPt(bx0,by0);let bx,by,n=0;do{bx=clamp(bx0+ri(-2,2),0,NB-1);by=clamp(by0+ri(-2,2),0,NB-1);n++}while(n<20&&Math.abs(bx-bx0)+Math.abs(by-by0)<2);
 const [mx,my]=ringPt(bx,by),cl=pick(MCOL),nm=pick(['김','이','박','최','정','한','윤'])+'○○';
 const rep=spawnPed('rep',rx,ry);rep.col=kid?'#d98ab0':'#6d7b8d';
 const m=spawnPed(kid?'child':'ped',mx,my);m.fixed=0;m.miss=1;m.col=cl[0];if(!kid)m.hair='#d8d8d8';m.bx=bx;m.by=by;m.sp=kid?18:9;m.t=rnd(0,960);
 const M2=FS.miss={kid,nm,age:kid?ri(5,8):ri(74,86),cl,rep,p:m,ph:'go',t:0,area:null,drone:null,dog:null,pts:[],esc:0};
 radio(`상황실에서 무무 1호, 코드 1 실종 신고. ${kid?`미아 ${nm}(${M2.age}세)`:`치매 노인 ${nm}(${M2.age}세)`} 귀가하지 않음. 신고자 ${dname(distAt(rx,ry))} 대기 중.`,'bad','무무 1호, 출동.');
 FS.target={x:rx,y:ry,miss:1,label:kid?'👧 미아 신고':'👴 실종 신고'}}
function missTasks(){const D=FS.miss;if(!D)return [];const T=[],m=D.p;
 if(D.ph==='go'||D.ph==='meet')T.push({x:D.rep.x,y:D.rep.y,t:'🗣 보호자 면담 — 인상착의·마지막 목격 장소',f:()=>missMeet()});
 if(D.ph==='search'){
  if(!D.drone)T.push({x:PL.x,y:PL.y,far:1,t:'🛸 경찰 드론 띄우기 — 열화상 수색',f:()=>{D.drone={x:PL.x,y:PL.y,t:0,ph:'out'};M.sfx('click');radio('무무 1호에서 상황실, 수색 구역에 드론 투입. 열화상 수색 개시.','info','상황실 확인.');D.pts.push(['드론 열화상 수색',6])}});
  if(!D.dog)T.push({x:PL.x,y:PL.y,far:1,t:'🐕 K9 수색견 투입 — 실종자 옷 냄새로 추적',f:()=>{D.dog={x:PL.x+8,y:PL.y+6,ang:0,ph:0,trail:[]};M.sfx('whistle');ftoast('수색견이 실종자 옷 냄새를 맡고 추적을 시작합니다!','good');D.pts.push(['K9 수색견 투입',6])}});
  if(Math.hypot(m.x-PL.x,m.y-PL.y)<34)T.push({x:m.x,y:m.y,t:`🙋 말 걸기 — “${D.kid?'얘야, 이름이 뭐니?':'어르신, 성함이 어떻게 되세요?'}”`,f:()=>missFound()})}
 if(D.ph==='found'){if(D.cold&&!D.amb)T.push({x:m.x,y:m.y,t:'🚑 저체온 의심 — 119 구급 요청',f:()=>{D.amb=1;svcSpawn('amb',m.x,m.y,{pat:m});m.fixed=1;D.pts.push(['저체온 응급 조치·119 인계',10]);radio('무무 1호에서 상황실, 실종자 발견. 저체온 증상, 119 요청.','warn','상황실, 119 출동 중. 보호자에게 병원 안내하겠다.')}});
  else if(!D.esc)T.push({x:m.x,y:m.y,t:'🤝 보호 조치 — 보호자에게 함께 가기',f:()=>{D.esc=1;m.fixed=1;ftoast(D.kid?'“경찰 아저씨 손 잡고 엄마한테 가자.”':'“어르신, 댁으로 모셔다 드릴게요.”','good')}});
  if(D.esc&&(Math.hypot(m.x-D.rep.x,m.y-D.rep.y)<60||(Math.hypot(PL.x-D.rep.x,PL.y-D.rep.y)<45&&Math.hypot(m.x-PL.x,m.y-PL.y)<50))||D.amb&&(m.gone||D.ambDone))T.push({x:D.rep.x,y:D.rep.y,fin:1,t:'📋 인계 완료 — 상황 종료 보고',f:()=>missEnd(false)})}
 return T}
function missMeet(){const D=FS.miss;D.ph='search';const m=D.p,a=rnd(0,6.28),r=rnd(40,110);D.area={x:m.x+Math.cos(a)*r,y:m.y+Math.sin(a)*r,r:190};D.pts.push(['보호자 면담·인상착의 확보',5]);
 me(`${D.kid?'보호자':'가족'}: “${D.nm}, ${D.age}세… ${D.cl[1]}를 입고 있어요. ${D.kid?'놀이터 쪽에서 잠깐 눈을 뗐는데…':'산책 나가신다더니 3시간째 안 오세요. 휴대폰도 두고 가셨어요.'}”`);
 radio(`무무 1호에서 상황실, 실종자 인상착의 ${D.cl[1]}. ${D.kid?'미아':'치매 노인'} 수배 전파 바람. CCTV 확인 요청.`,'warn','상황실, 전 순찰차·CCTV 관제센터 수배 전파 완료.');
 FS.target={x:D.area.x,y:D.area.y,miss:1,label:'🔎 수색 구역'};const W=S().weather;D.cold=(typeof wxTemp==='function'&&wxTemp()<3)||W==='눈'||jailHour()>=20||jailHour()<5}
function missFound(){const D=FS.miss;const m=D.p;D.ph='found';m.fixed=1;m.sp=0;M.sfx('win');FS.target={x:D.rep.x,y:D.rep.y,miss:1,label:'👪 보호자'};
 D.pts.push([D.t<120?'신속 발견':'실종자 발견',D.t<120?15:8]);
 ftoast(D.kid?`“…${D.nm}이요. 엄마 잃어버렸어요…” — 인상착의 일치! 무사 발견`:`“여기가 어디지…” ${D.cl[1]} — 인상착의 일치! 무사 발견`,'good');
 radio(`무무 1호에서 상황실, 실종자 ${D.nm} 발견. ${D.cold?'체온 낮음, 응급조치 필요.':'건강 양호.'}`,'good','상황실 확인. 수배 해제한다.')}
function missEnd(fail){const D=FS.miss;if(!D)return;const pts=D.pts.slice();if(fail){pts.push(['실종자 미발견 — 수색 인계',-15])}else pts.push([D.kid?'미아 보호자 인계':'치매 노인 가족 인계',12]);
 if(!fail&&D.kid===false)pts.push(['배회감지기·지문 사전등록 안내',3]);
 D.p.gone=1;D.rep.gone=1;FS.miss=null;FS.missT=rnd(380,620);if(FS.target&&FS.target.miss)FS.target=null;const s=S();if(!fail){s.stats.solved++;s.today.solved++}s.field.calls++;
 done({title:D.kid?'미아 실종 수색':'치매 노인 실종 수색',pts},`<div class="clue">실종 신고는 '골든타임'이 핵심입니다. 경찰은 보호자 면담으로 인상착의를 받고, 수배 전파·CCTV·드론 열화상·수색견으로 수색합니다. 치매 어르신은 '배회감지기'와 '지문 등 사전등록'을 해두면 훨씬 빨리 찾을 수 있습니다.</div>`)}
function missUpdate(dt){const D=FS.miss;if(!D)return;D.t+=dt;const m=D.p;
 if(D.ph==='go'&&Math.hypot(D.rep.x-PL.x,D.rep.y-PL.y)<60)D.ph='meet';
 if(D.ph==='search'||D.ph==='go'||D.ph==='meet'){if(!m.fixed){m.t+=m.sp*dt;m.ph+=dt*2;ringPos(m)}}
 if(D.ph==='found'&&D.esc&&!D.amb){if(!ofcMove(m,PL.x+(Math.random()-.5)*4,PL.y+12,52,dt))m.ph+=dt*4}
 if(D.amb&&m.gone)D.ambDone=1;
 if(D.ph==='found'){D.fT=D.fT??D.t;if(D.t-D.fT>25&&Math.hypot(m.x-D.rep.x,m.y-D.rep.y)>50){if(!D.repC){D.repC=1;radio('상황실에서 무무 1호, 보호자가 연락받고 발견 장소로 이동 중.','info')}D.rep.fixed=1;ofcMove(D.rep,m.x+10,m.y,46,dt);D.rep.ph+=dt*5}}
 if(D.drone){const d=D.drone;d.t+=dt;const tx=d.ph==='out'?(D.area?D.area.x:m.x):PL.x,ty=d.ph==='out'?(D.area?D.area.y:m.y):PL.y;const dx=tx-d.x,dy=ty-d.y,dd=Math.hypot(dx,dy);if(dd>3){const st=Math.min(dd,120*dt);d.x+=dx/dd*st;d.y+=dy/dd*st}
  if(d.ph==='out'&&dd<6){d.sw=(d.sw||0)+dt;d.x=tx+Math.cos(d.sw*.8)*Math.min(150,d.sw*20);d.y=ty+Math.sin(d.sw*.8)*Math.min(150,d.sw*20);if(Math.hypot(d.x-m.x,d.y-m.y)<70&&!D.seen&&D.ph==='search'){D.seen=1;FS.target={x:m.x,y:m.y,miss:1,label:'🌡 열화상 포착'};radio(`드론 운용 요원: 열화상 포착. ${D.cl[1]} 인물 ${dname(distAt(m.x,m.y))} 인근 보행 중.`,'good');M.sfx('beep')}if(d.sw>40)d.ph='back'}
  if(d.ph==='back'&&dd<6)d.done=1}
 if(D.seen&&D.ph==='search'&&FS.target&&FS.target.miss){FS.target.x=m.x;FS.target.y=m.y}
 if(D.dog){const g=D.dog,tx=D.ph==='search'?m.x:PL.x+10,ty=D.ph==='search'?m.y:PL.y+8,dd=Math.hypot(tx-g.x,ty-g.y);const lead=Math.hypot(g.x-PL.x,g.y-PL.y);const sp=D.ph==='search'?(lead>90?0:58):70;if(dd>(D.ph==='search'?14:18)&&sp>0){ofcMove(g,tx,ty,sp,dt);g.ph+=dt*10;if(Math.random()<dt*6)g.trail.push([g.x,g.y,FS.t]);}else g.ph+=dt*2;g.trail=g.trail.filter(t=>FS.t-t[2]<8);
  if(D.ph==='search'&&dd<16&&!D.dogHit){D.dogHit=1;ftoast('수색견이 짖으며 앉았습니다 — 실종자 발견 신호!','good');M.sfx('beep');FS.target={x:m.x,y:m.y,miss:1,label:'🐕 수색견 반응'}}
  if(D.ph==='search'&&lead>90&&FS.t-(D.dwT||-99)>10){D.dwT=FS.t;ftoast('수색견이 기다립니다 — 따라가세요','warn')}}
 if(D.ph==='search'&&D.t>200&&!D.late){D.late=1;radio(`상황실에서 무무 1호, 실종 ${Math.round(D.t/60)}분 경과. ${D.cold?'기온이 낮다. 저체온 우려.':'신속 수색 바람.'}`,'warn')}
 if(D.ph!=='found'&&D.t>360)missEnd(true)}
function drawMiss(b,vx0,vy0,bw,bh){const D=FS.miss;if(!D)return;const T=FS.t;
 if(D.area&&D.ph==='search'){const X=D.area.x-vx0,Y=D.area.y-vy0;b.save();b.strokeStyle='rgba(245,197,24,.55)';b.setLineDash([6,5]);b.lineWidth=1.5;b.beginPath();b.arc(X,Y,D.area.r,0,6.283);b.stroke();b.setLineDash([]);b.restore()}
 if(D.ph!=='found'){const x=Math.round(D.rep.x-vx0),y=Math.round(D.rep.y-vy0-22);if(D.ph!=='search'){b.fillStyle='#f5c518';b.fillRect(x-1,y-6,3,7);b.fillRect(x-1,y+3,3,2)}}
 if(D.ph==='found'||D.seen||D.dogHit){const x=Math.round(D.p.x-vx0),y=Math.round(D.p.y-vy0-22);b.fillStyle=D.ph==='found'?'#2fae5a':'#e03a3a';b.beginPath();b.arc(x,y,4,0,6.283);b.fill()}
 if(D.dog){const g=D.dog;for(const t of g.trail){const a=1-(T-t[2])/8;b.fillStyle=`rgba(120,90,60,${a*.5})`;b.fillRect(Math.round(t[0]-vx0),Math.round(t[1]-vy0),2,2)}
  b.save();b.translate(Math.round(g.x-vx0),Math.round(g.y-vy0));b.rotate(g.ang||0);const w=Math.sin(g.ph)*2,lg=Math.sin(g.ph*1.3)*1.5;b.fillStyle='rgba(0,0,0,.28)';b.beginPath();b.ellipse(1,2,5,9,0,0,6.283);b.fill();
  b.fillStyle='#3a2615';b.fillRect(-4,-3+lg,2,3);b.fillRect(3,-3-lg,2,3);b.fillRect(-4,5-lg,2,3);b.fillRect(3,5+lg,2,3);
  b.fillStyle='#a8743c';b.fillRect(-3,-5,7,13);b.fillStyle='#2a1c10';b.fillRect(-2,-3,5,8);b.fillStyle='#a8743c';b.fillRect(-2,-10,5,6);b.fillStyle='#2a1c10';b.fillRect(-1,-12,3,3);b.fillStyle='#111';b.fillRect(0,-13,1,1);
  b.fillStyle='#3a2615';b.fillRect(-3,-11,2,3);b.fillRect(2,-11,2,3);b.fillStyle='#1d4fb8';b.fillRect(-3,-5,7,2);b.fillStyle='#fff';b.fillRect(-1,-5,3,1);b.fillStyle='#a8743c';b.fillRect(Math.round(w),8,2,5);b.restore()}
 if(D.drone&&!D.drone.done){const d=D.drone,x=Math.round(d.x-vx0),y=Math.round(d.y-vy0);b.fillStyle='rgba(0,0,0,.22)';b.fillRect(x-4+6,y-3+10,9,7);const yy=y-14;b.strokeStyle='#2a2d33';b.lineWidth=1.5;b.beginPath();b.moveTo(x-6,yy-6);b.lineTo(x+6,yy+6);b.moveTo(x+6,yy-6);b.lineTo(x-6,yy+6);b.stroke();b.fillStyle='#1d2b44';b.fillRect(x-3,yy-3,6,6);
  for(const [ox,oy] of [[-6,-6],[6,-6],[-6,6],[6,6]]){b.fillStyle='rgba(200,210,220,.5)';b.beginPath();b.ellipse(x+ox,yy+oy,4,1.3,(T*40)%6.28,0,6.283);b.fill()}b.fillStyle=(T*3|0)%2?'#ff3030':'#3070ff';b.fillRect(x-1,yy+3,2,1);
  if(d.ph==='out'&&d.sw){b.save();b.globalAlpha=.12;b.fillStyle='#ff7a30';b.beginPath();b.arc(x,y,34,0,6.283);b.fill();b.restore()}}}
/* ---------- 횡단보도 보행자 · 무단횡단 ---------- */
function sigLeft(i,j,vert){const t=(FS.t+((i*7+j*3)%15)+15)%15;return vert?(t>=7.5?15-t:0):(t<7.5?7.5-t:0)}
function xingSpawn(){const i0=Math.round(PL.x/BW),j0=Math.round(PL.y/BW);
 for(let n=0;n<6;n++){const i=clamp(i0+ri(-1,1),1,NB-1),j=clamp(j0+ri(-1,1),1,NB-1),X0=i*BW,Y0=j*BW,w=ri(0,3),vert=w<2;
  const jay=Math.random()<.06,left=sigLeft(i,j,vert),hold=!jay&&left<4.5;
  let a,b;const side=Math.random()<.5,o=rnd(-5,5);
  if(w===0){const y=Y0-8+o;a=[X0-10,y];b=[X0+190,y]}else if(w===1){const y=Y0+184+o;a=[X0-10,y];b=[X0+190,y]}
  else if(w===2){const x=X0-8+o;a=[x,Y0-10];b=[x,Y0+190]}else{const x=X0+184+o;a=[x,Y0-10];b=[x,Y0+190]}
  if(jay){const k=Math.random()<.5?0:1;if(vert){const y=Y0+(k?140:-80);a=[X0-10,y];b=[X0+190,y]}else{const x=X0+(k?140:-80);a=[x,Y0-10];b=[x,Y0+190]}}
  if(side){const t=a;a=b;b=t}if(Math.hypot(a[0]-PL.x,a[1]-PL.y)>380)continue;
  const grp=hold?ri(1,3):1;for(let q=0;q<grp;q++){const ox=q?rnd(-7,7):0,oy=q?rnd(-7,7):0;const p=spawnPed(Math.random()<.12?'child':'ped',a[0]+ox,a[1]+oy);p.xg={tx:b[0]+ox,ty:b[1]+oy,sp:jay?34:rnd(20,30),wait:jay?0:rnd(0,.8),hold,sig:[i,j,vert],ht:0};p.jay=jay;p.walk=1;p.ang=Math.atan2(b[0]-a[0],-(b[1]-a[1]));if(hold){p.pause=1;if(Math.random()<.35)p.act='phone'}
  if(Math.random()<.18)p.umb=S().weather==='비'}return}}
function xingUpdate(dt){FS.xgT=(FS.xgT||0)-dt;const n=FS.peds.filter(p=>p.xg&&!p.gone).length;if(FS.xgT<=0&&n<14){FS.xgT=rnd(.5,1.3);xingSpawn()}
 for(const p of FS.peds){if(!p.xg||p.gone)continue;if(FS.proc&&FS.proc.p===p)continue;const g=p.xg;if(g.hold){g.ht+=dt;if(sigLeft(g.sig[0],g.sig[1],g.sig[2])>=4.5||g.ht>40){g.hold=0;p.pause=0;g.wait=rnd(.1,.7)}else{p.pause=1;p.ang=Math.atan2(g.tx-p.x,-(g.ty-p.y));continue}}if(g.wait>0){g.wait-=dt;continue}
  const dx=g.tx-p.x,dy=g.ty-p.y,d=Math.hypot(dx,dy);if(d<3||Math.hypot(p.x-PL.x,p.y-PL.y)>800){p.gone=1;continue}
  let sp=g.sp*(paOn(p.x,p.y,200)?1.9:1);for(const c of FS.cars){if(c.state==='parked')continue;const cd=Math.hypot(c.x-(p.x+dx/d*10),c.y-(p.y+dy/d*10));if(cd<14&&c.spd>15){sp=0;break}}
  if(p.jay&&!p.seen&&Math.hypot(p.x-PL.x,p.y-PL.y)<150){p.seen=1;ftoast('무단횡단 목격 — 다가가서 [대화]로 계도·범칙금','warn')}
  if(sp>0&&d<200){const st=Math.min(d,sp*dt);p.x+=dx/d*st;p.y+=dy/d*st;p.ang=Math.atan2(dx,-dy);p.ph+=dt*sp/6}}}
/* ---------- 재난 상황 지원 (침수·지진) ---------- */
function disStart(ty){if(FS.dis||FS.raid)return;const W=S().weather;ty=ty||(W==='비'||W==='폭우'?(Math.random()<.75?'flood':'quake'):(Math.random()<.5?'quake':'flood'));
 let k,j,X,Y,n=0;do{k=ri(1,NB-1);j=ri(1,NB-1);X=k*BW+80;Y=j*BW+80;n++}while(n<40&&(Math.hypot(X-PL.x,Y-PL.y)<420||Math.hypot(X-PL.x,Y-PL.y)>1100||Math.hypot(X-STN.x,Y-STN.y)<300));
 const sh=[STN.x+96,STN.y+214];
 const D=FS.dis={ty,x:X,y:Y,ph:'go',t:0,sh,road:[[X,Y-120,'v'],[X+120,Y,'h'],[X,Y+120,'v'],[X-120,Y,'h']],closed:[0,0,0,0],ev:[],tr:[],cars:[],fire:null,pts:[],ann:0,quakeT:0};
 M.sfx('cbs');
 if(ty==='flood'){radio(`[긴급재난문자] 상황실에서 전 순찰차, ${dname(distAt(X,Y))} 사거리 집중호우로 도로 침수. 차량 고립·주민 고립 신고 다수. 무무 1호 현장 통제 바람.`,'bad','무무 1호, 긴급 출동.');}
 else{D.quakeT=4;radio(`[긴급재난문자] 상황실에서 전 순찰차, 규모 4.8 지진 발생. ${dname(distAt(X,Y))} 사거리 건물 외벽 붕괴, 매몰자 신고. 가스 누출 우려. 무무 1호 현장 통제 바람.`,'bad','무무 1호, 긴급 출동.');}
 FS.target={x:X,y:Y,dis:1,label:ty==='flood'?'🌊 침수 현장':'🏚 붕괴 현장'}}
function disSetup(D){D.ph='ops';me(D.ty==='flood'?'침수 현장 도착. 도로 통제 후 고립자 구조와 주민 대피 시작.':'붕괴 현장 도착. 2차 붕괴 위험. 통제선 설치하고 대피·구조 시작.');
 const X=D.x,Y=D.y;
 for(let i=0;i<2;i++){const c=mkCar({x:X+(i?-30:34),y:Y+(i?18:-14),ang:i?Math.PI/2:0,state:'block',gone:FS.t+99999,spd:0});FS.cars.push(c);D.cars.push(c)}
 for(let i=0;i<(D.ty==='flood'?2:3);i++){const a=i*2.3+.4,x=X+Math.cos(a)*(D.ty==='flood'?30:70),y=Y+Math.sin(a)*(D.ty==='flood'?20:70);const p=spawnPed('ped',x,y);p.kind='trap';p.col=pick(SHIRTS);D.tr.push(p)}
 for(let i=0;i<5;i++){let x,y,n=0;do{const a=rnd(0,6.28),r=rnd(70,140);x=X+Math.cos(a)*r;y=Y+Math.sin(a)*r;n++}while(solid(x,y)&&n<30);const p=spawnPed('ped',x,y);p.kind='evac';D.ev.push(p)}
 if(D.ty==='quake'){const f={x:X+60,y:Y-58,lvl:.6,t:0};(FS.fires=FS.fires||[]).push(f);D.fire=f}}
function disTasks(){const D=FS.dis;if(!D||D.ph!=='ops')return [];const T=[];
 D.road.forEach((r,i)=>{if(!D.closed[i])T.push({x:r[0],y:r[1],t:`🚧 ${['북','동','남','서'][i]}쪽 도로 통제 (${D.closed.filter(Boolean).length}/4)`,f:()=>{D.closed[i]=1;(FS.barriers=FS.barriers||[]).push({x:r[0],y:r[1],axis:r[2],dis:1});M.sfx('click');ftoast(`${['북','동','남','서'][i]}쪽 진입 차단 — 차량 우회`,'good')}})});
 if(D.fire&&D.fire.lvl>0&&!D.fireReq)T.push({x:D.fire.x,y:D.fire.y+30,t:'🔥 가스 누출 화재 — 119 소방 출동 요청',f:()=>{D.fireReq=1;svcSpawn('fire',D.fire.x,D.fire.y,{f:D.fire});D.pts.push(['가스 화재 119 공조 요청',8]);radio('무무 1호에서 상황실, 붕괴 현장 가스 누출 화재. 119 펌프차 요청. 도시가스 차단 요청 바람.','warn','상황실, 119·도시가스 공조 요청 완료.')}});
 for(const p of D.tr)if(!p.req&&!p.gone)T.push({x:p.x,y:p.y,t:D.ty==='flood'?'🆘 고립자 구명환 투척 — 119 수난구조대 요청':'🆘 매몰자 확인 — 119 특수구조대 요청',f:()=>{p.req=1;D.pts.push([D.ty==='flood'?'고립자 구명장비 투척·구조 요청':'매몰자 위치 확인·구조 요청',8]);svcSpawn('rescue',p.x,p.y,{pat:p,flood:D.ty==='flood'});radio(D.ty==='flood'?'무무 1호에서 상황실, 차량 위 고립자 확인. 119 수난구조대 지원 요청.':'무무 1호에서 상황실, 잔해 속 생존 반응 확인. 119 특수구조대 지원 요청.','warn','상황실, 119 구조대 출동 지령 완료.');M.sfx('whistle');ftoast(D.ty==='flood'?'구명환을 던져 붙잡게 했습니다. 119 수난구조대 출동 중':'잔해 속 생존자 확인 — 119 특수구조대 출동 중','good')}});
 for(const p of D.ev)if(!p.told&&!p.gone)T.push({x:p.x,y:p.y,t:'📢 주민 대피 안내 — 무무경찰서 임시대피소로',f:()=>{p.told=1;p.fixed=1;D.pts.push(['주민 대피 유도',3]);M.sfx('whistle');ftoast(pick(['“위험합니다! 경찰서 임시대피소로 이동하세요!”','“여진·침수 위험! 높은 곳, 대피소로 가세요!”','“어르신 제가 모셔다 드릴게요, 이쪽입니다.”']),'good')}});
 const left=T.length,resc=D.tr.every(p=>p.gone),fireOk=!D.fire||D.fire.lvl<=0;
 if(!left&&resc&&fireOk)T.push({x:D.x,y:D.y,t:'📋 재난안전대책본부에 상황 종료 보고',f:()=>disEnd(false)});
 return T}
function disUpdate(dt){const D=FS.dis;if(!D)return;D.t+=dt;
 if(D.quakeT>0){D.quakeT-=dt;FS.shake=Math.max(FS.shake||0,6*Math.min(1,D.quakeT/3))}
 if(D.ph==='go'){if(Math.hypot(D.x-PL.x,D.y-PL.y)<200)disSetup(D);if(D.t>420)disEnd(true);return}
 for(const p of D.ev)if(p.told&&!p.gone){if(ofcMove(p,D.sh[0],D.sh[1],34,dt)||Math.hypot(p.x-PL.x,p.y-PL.y)>520)p.gone=1;p.ph+=dt*5}
 for(const p of D.tr)if(!p.gone){p.ph+=dt*(p.req?2:9)}
 D.ann-=dt;if(D.ann<=0){D.ann=rnd(14,22);const n=D.tr.filter(p=>!p.gone).length;if(n&&Math.hypot(D.x-PL.x,D.y-PL.y)<500)radio(`상황실에서 무무 1호, 현장 상황 보고 바람. ${D.ty==='flood'?'수위 계속 상승 중.':'여진 가능성 있음.'}`,'warn',`무무 1호, 고립·매몰 ${n}명 구조 진행 중.`)}
 if(D.ty==='quake'&&Math.random()<dt/40&&D.t>30){FS.shake=4;ftoast('여진 발생! 건물 외벽에서 떨어지세요','bad');M.sfx('thud')}
 if(D.t>360)disEnd(true)}
function disEnd(late){const D=FS.dis;if(!D||D.ph==='end')return;D.ph='end';const pts=D.pts.slice();
 const c=D.closed.filter(Boolean).length;pts.push([`도로 통제 ${c}/4`,c*4-6]);
 const sv=D.tr.filter(p=>p.req).length,ev=D.ev.filter(p=>p.told).length;
 if(sv<D.tr.length)pts.push([`미구조 ${D.tr.length-sv}명`,-15*(D.tr.length-sv)]);else pts.push(['고립·매몰자 전원 구조',20]);
 pts.push([`주민 대피 ${ev}/${D.ev.length}`,ev===D.ev.length?10:-4]);
 if(late)pts.push(['현장 대응 지연',-15]);else pts.push(['신속한 재난 대응·상황 보고',12]);
 D.cars.forEach(x=>x.dead=1);D.tr.concat(D.ev).forEach(p=>p.gone=1);FS.barriers=(FS.barriers||[]).filter(b=>!b.dis);if(FS.target&&FS.target.dis)FS.target=null;FS.dis=null;FS.disT=rnd(420,700);
 const s=S();s.stats.solved++;s.today.solved++;s.field.calls++;F0().disN=(F0().disN||0)+1;
 me('재난 현장 상황 종료. 도로 통제 해제 예정.');done({title:D.ty==='flood'?'집중호우 침수 재난 대응':'지진 건물 붕괴 재난 대응',pts},`<div class="clue">재난 현장에서 경찰은 '재난 및 안전관리 기본법'에 따라 통제선 설치·교통 통제·주민 대피 유도·구조기관(119) 공조를 맡습니다. 구조는 119가, 현장 안전과 질서는 경찰이 책임집니다.</div>`)}
function drawDis(b,vx0,vy0,bw,bh){const D=FS.dis;if(!D)return;const X=Math.round(D.x-vx0),Y=Math.round(D.y-vy0);if(X<-260||Y<-260||X>bw+260||Y>bh+260)return;
 if(D.ty==='flood'){b.save();const t0x=Math.floor((D.x-160)/TS),t0y=Math.floor((D.y-130)/TS);for(let ty=t0y;ty<t0y+Math.ceil(260/TS)+1;ty++)for(let tx=t0x;tx<t0x+Math.ceil(320/TS)+1;tx++){const cx=tx*TS+TS/2,cy=ty*TS+TS/2,e=((cx-D.x)/150)**2+((cy-D.y)/120)**2;if(e>1||solid(cx,cy))continue;b.globalAlpha=e>.85?.5:.74;b.fillStyle=e<.5?'#5e5636':e<.85?'#4d5d52':'#3d5f7a';b.fillRect(Math.round(tx*TS-vx0),Math.round(ty*TS-vy0),TS,TS)}b.globalAlpha=.6;b.strokeStyle='#d8e4e0';b.lineWidth=1;
  for(let i=0;i<14;i++){const a=i*1.7+FS.t*.3,r=(i*13+FS.t*14)%110;b.beginPath();b.ellipse(X+Math.cos(a)*r*.9,Y+Math.sin(a)*r*.7,6+(i%3)*3,2,0,0,6.283);b.stroke()}b.restore()}
 else{b.fillStyle='#2a2a2e';for(let i=0;i<6;i++){const a=i*1.1;b.fillRect(X+Math.cos(a)*i*12|0,Y+Math.sin(a)*i*9|0,14,1)}
  const rx=X+60,ry=Y-58;for(let i=0;i<40;i++){const a=(i*2.39)%6.283,r=(i*7)%34;b.fillStyle=['#8c8a84','#6f6c66','#a8a49a','#5a5550'][i%4];b.fillRect(rx+Math.cos(a)*r|0,ry+Math.sin(a)*r*.7|0,5+(i%3)*2,4+(i%2)*2)}
  b.save();b.globalAlpha=.18+.08*Math.sin(FS.t);b.fillStyle='#b8b0a0';b.beginPath();b.ellipse(rx,ry-14,46+6*Math.sin(FS.t*.7),26,0,0,6.283);b.fill();b.restore()}
 if(D.ph==='ops'){for(const p of D.tr)if(!p.gone&&p.boat){const x=Math.round(p.x-vx0),y=Math.round(p.y-vy0);b.fillStyle='#f07a1a';b.fillRect(x-14,y-2,28,9);b.fillStyle='#c25a10';b.fillRect(x-14,y+5,28,2);b.fillStyle='#2a2a30';b.fillRect(x+12,y,4,5)}
  for(const p of D.tr)if(!p.gone&&!p.rescued){const x=Math.round(p.x-vx0),y=Math.round(p.y-vy0-24);b.fillStyle=p.req?'#2f5bb7':'#e03a3a';b.fillRect(x-9,y-5,19,9);b.fillStyle='#fff';b.font='bold 7px sans-serif';b.textAlign='center';b.textBaseline='middle';b.fillText('SOS',x+.5,y)}
  for(const p of D.ev)if(!p.told&&!p.gone){const x=Math.round(p.x-vx0),y=Math.round(p.y-vy0-22);b.fillStyle='#f5c518';b.fillRect(x-1,y-6,3,7);b.fillRect(x-1,y+3,3,2)}
  D.road.forEach((r,i)=>{if(D.closed[i])return;const x=Math.round(r[0]-vx0),y=Math.round(r[1]-vy0);b.strokeStyle='#f5c518';b.setLineDash([3,3]);b.strokeRect(x-10,y-10,20,20);b.setLineDash([])})}}
/* ---------- 불꽃축제 인파 관리 ---------- */
function newFest(){const bl=blocksOf('tour').concat(blocksOf('park'));if(!bl.length)return;const [bx,by]=pick(bl),cx=bx*BW+304,cy=by*BW+304;
 FS.fest={bx,by,x:cx,y:cy,state:'call',roads:[[cx,by*BW+80,'h'],[(bx+1)*BW+80,cy,'v'],[cx,(by+1)*BW+80,'h'],[bx*BW+80,cy,'v']],closed:[0,0,0,0],hot:25,hx:bx*BW+184,hy:by*BW+424,inc:0,eased:0,t:0,dur:110,kid:null,kidOk:0,fw:0,cd:0,pts:[]};
 radio(`상황실에서 무무 1호, ${dname(DK[DMAP[by][bx]])} 불꽃축제 인파 안전관리 지원 바람. 관람객 다수 운집.`,'warn','무무 1호, 출동.');if(!FS.target||!FS.target.type)FS.target={x:cx,y:cy,label:'불꽃축제'}}
function festStart(f){f.state='active';me('불꽃축제 현장 도착. 주변 도로 통제와 인파 관리 시작.');
 for(let i=0;i<46;i++){let x,y,k=0;do{x=f.bx*BW+rnd(166,346);y=f.by*BW+rnd(166,346);k++}while(solid(x,y)&&k<20);const p=spawnPed('crowd',x,y);p.fixed=0;p.kind='crowd';p.home=[f.bx,f.by];p.ang=rnd(0,6.28)}}
function festUpdate(f,dt){
 if(f.state==='call'){if(Math.hypot(PL.x-f.x,PL.y-f.y)<280)festStart(f);return}
 if(f.state!=='active')return;f.t+=dt;f.cd=Math.max(0,f.cd-dt);
 f.hot+=dt*(2.6+f.closed.filter(c=>!c).length*.5);if(f.hot>=100){f.inc++;f.hot=55;M.sfx('fail');radio('상황실에서 무무 1호, 지하철역 방면 출구 인파 밀집! 즉시 분산 조치 바람!','bad')}
 if(f.t>32&&!f.kid){f.kid=spawnPed('child',f.hx+rnd(-20,20),f.hy-rnd(30,60));f.kid.fixed=1;radio('상황실에서 무무 1호, 축제장에서 미아 신고. 노란 모자 남아, 7세.','warn','무무 1호, 수색하겠다.')}
 if(f.t>14&&f.t<f.dur-4){f.fw-=dt;if(f.fw<=0){f.fw=rnd(.6,1.5);FS.bursts.push({x:f.x+rnd(-90,90),y:f.y+rnd(-90,90),t:0,c:pick(['#ff4f6a','#ffd34f','#4fd8ff','#b06aff','#7dff6a','#ffffff']),n:ri(18,30)});if(Math.random()<.7)M.sfx('firework')}}
 if(f.t>=f.dur)festEnd(f);
}
function festEnd(f){f.state='done';const pts=f.pts;f.closed.forEach((c,i)=>pts.push([`${['북','동','남','서'][i]}쪽 도로 통제`,c?8:-8]));
 if(f.inc)pts.push([`인파 밀집 위험 ${f.inc}회`,-15*f.inc]);else pts.push(['인파 사고 없음',15]);
 pts.push([`인파 분산 안내 ${f.eased}회`,Math.min(15,f.eased*3)]);
 if(f.kid&&!f.kidOk)pts.push(['미아 미발견',-10]);
 FS.peds.forEach(p=>{if(p.kind==='crowd')p.gone=1});if(f.kid&&!f.kidOk)f.kid.gone=1;FS.barriers=[];FS.fest=null;FS.target=null;
 const s=S();s.stats.solved++;s.today.solved++;s.field.calls++;const d=s.dist.find(z=>z.id===DK[DMAP[f.by][f.bx]]);if(d)d.sat=clamp(d.sat+(f.inc?-2:4),0,100);
 me('불꽃축제 종료. 관람객 귀가 완료, 통제 해제.');done({title:'불꽃축제 안전관리',pts},'<div class="clue">대규모 행사 안전관리의 핵심은 차량 동선 차단, 출구별 인파 분산, 미아·응급 대응입니다.</div>')}
/* ---------- 집회·시위 관리 ---------- */
const DSTEP=['','종결 선언 요청 (주최자에게)','자진 해산 요청 (경찰 방송)','1차 해산명령','2차 해산명령','3차 해산명령','직접 해산 (기동대)'];
function newRally(){const bl=blocksOf('subway').concat(blocksOf('comm'),blocksOf('bank'));if(!bl.length)return;const [bx,by]=pick(bl),x=bx*BW+304,lawful=Math.random()<.5;
 FS.rally={bx,by,x,y:by*BW+152,lawful,state:'call',tension:lawful?15:45,t:0,dur:lawful?110:150,line:[0,0],lp:[[x-62,by*BW+112],[x+62,by*BW+112]],riot:0,step:0,talk:0,inc:0,ev:0,arr:0,wrong:0,pts:[],topic:lawful?'주민 생존권 보장 요구 집회 (신고됨)':'공사 중단 요구 집회 (미신고·차도 점거)'};
 radio(`상황실에서 무무 1호, ${dname(DK[DMAP[by][bx]])} ${lawful?'신고된 옥외집회 진행 예정. 질서 유지와 교통 관리 바람.':'미신고 집회 인원 차도 점거 중. 현장 확인 바람.'}`,'warn','무무 1호, 출동.')}
function rallyStart(r){r.state='active';me(`집회 현장 도착. 참가자 약 ${r.lawful?'60':'80'}명.`);
 const n=r.lawful?36:44;for(let i=0;i<n;i++){let x,y,k=0;do{x=r.x+rnd(-60,60);y=r.lawful?r.by*BW+rnd(166,250):r.by*BW+rnd(12,124);k++}while(solid(x,y)&&k<20);const p=spawnPed('protest',x,y);p.kind='protest';p.fixed=0;p.home=[r.x,r.y];p.col=pick(['#e0574f','#f5c518','#e8edf7','#3fcf8e','#4ab0d9'])}
 r.leader=spawnPed('leader',r.x,r.lawful?r.by*BW+208:r.by*BW+136);r.leader.col='#f5c518';
 if(!r.lawful){(FS.barriers=FS.barriers||[]).push({x:r.x-78,y:r.by*BW+80,axis:'h',crowd:1},{x:r.x+78,y:r.by*BW+80,axis:'h',crowd:1})}}
function rallyUpdate(r,dt){
 if(r.state==='call'){if(Math.hypot(PL.x-r.x,PL.y-r.y)<280)rallyStart(r);return}
 if(r.state!=='active')return;r.t+=dt;riotUpdate(r,dt);if(r.sh&&r.sh.push)r.t=Math.min(r.t,r.dur-5);
 const lineOk=(r.line[0]&&r.line[1])||(r.sh&&r.sh.hp>20);r.tension+=dt*((r.lawful?.35:1.1)+(lineOk?-.2:.4));r.tension=clamp(r.tension,0,100);
 if(r.tension>=100){r.inc++;r.tension=70;M.sfx('thud');radio('상황실에서 무무 1호, 집회 현장 몸싸움 발생! 즉시 조치 바람!','bad')}
 if(!r.lawful&&r.tension>65&&!r.vio){r.vio=1;const ps=FS.peds.filter(p=>p.kind==='protest');for(let i=0;i<2&&ps.length;i++){const p=ps.splice(ri(0,ps.length-1),1)[0];p.violent=1;p.col='#2a2a33'}radio('상황실, 무무 1호. 참가자 일부가 쇠파이프를 들고 질서유지선 밀치는 중.','bad','상황실 확인. 채증 후 현행범 체포 바람.')}
 r.ch=(r.ch||0)-dt;if(r.ch<=0){r.ch=3.2;if(Math.hypot(PL.x-r.x,PL.y-r.y)<320)M.sfx('chant')}
 if(r.lawful&&r.t>=r.dur){rallyEnd(r,'주최 측이 집회 종료를 선언하고 자진 해산했습니다.')}
 if(!r.lawful&&r.t>=r.dur){rallyEnd(r,'해산되지 않은 채 시간이 흘러 다른 부대가 인계받았습니다.')}
}
function rallyBroadcast(r,k){const exp=r.step+1;
 if(r.lawful){r.wrong++;r.pts.push([`신고된 평화 집회에 '${DSTEP[k]}' — 집회의 자유 침해`,-30]);r.tension=Math.min(100,r.tension+30);M.radioSay('지금 즉시 해산하십시오.');ftoast('합법 집회는 해산 대상이 아닙니다!','bad');return}
 if(k===6&&!r.riot){r.pts.push(['기동대 없이 직접 해산 시도',-10]);ftoast('기동대 배치가 먼저 필요합니다','warn');return}
 if(k!==exp){r.wrong++;r.pts.push([`절차 순서 위반: ${DSTEP[k]} (다음 순서: ${DSTEP[exp]})`,-20]);ftoast(`순서가 틀렸어요. 다음은 '${DSTEP[exp]}'`,'bad')}
 r.step=Math.max(r.step,k);
 const say=['','주최자께 알립니다. 집회를 종결 선언해 주시기 바랍니다.','이 집회는 신고되지 않았고 차도를 점거하고 있습니다. 자진 해산해 주시기 바랍니다.','1차 해산명령입니다. 즉시 해산하십시오.','2차 해산명령입니다. 즉시 해산하십시오.','3차 해산명령입니다. 불응 시 직접 해산합니다.','지금부터 직접 해산을 시작합니다. 안전에 유의해 이동하십시오.'][k];
 M.radioSay(say);ftoast('경찰 방송: '+say,'warn');
 if(k>=2&&k<6){const ps=FS.peds.filter(p=>p.kind==='protest'&&!p.violent);const go=Math.ceil(ps.length*.22);for(let i=0;i<go;i++)ps[i].gone=1}
 if(k===6){r.pts.push(['적법 절차(종결선언 요청→자진해산 요청→해산명령 3회→직접 해산) 준수',r.wrong?5:25]);if(r.sh){r.sh.push=1;ftoast('방패 대열 전진 시작','warn')}else later(4,()=>rallyEnd(r,'기동대가 질서유지선을 따라 참가자들을 인도로 이동시켰습니다. 부상자 없이 해산 완료.'))}}
function rallyEnd(r,msg){if(r.state==='done')return;r.state='done';FS.rMode=null;if(FS.proc&&FS.proc.kind==='rally'){FS.proc=null;M.RT.lock=false;M.closeModal()}const pts=r.pts;if(r.bus){r.bus.gone=FS.t+1;r.bus.dead=1}if(r.wct){r.wct.dead=1}for(const b of r.walls||[])b.dead=1;if(r.cam&&!r.lawful){const v=(r.vioN||0)+(FS.peds.filter(p=>p.kind==='protest'&&p.violent).length);if(v>0){pts.push([`채증 영상으로 폭력 행위자 ${Math.min(v,5)}명 사후 신원 확인·입건`,Math.min(v,5)*3]);S().field.arrests+=Math.min(v,5)}}if(r.gasN)msg+=' (참고: 실제 한국 경찰은 1999년 이후 집회에서 최루탄을 쓰지 않고 있습니다.)';if(r.wct)msg+=' (참고: 실제로는 2017년 이후 집회 현장에 살수차를 원칙적으로 배치하지 않습니다.)';if(r.sh){pts.push([`방패 대열이 공격 ${r.shieldHits||0}회를 막아냄`,Math.min(10,(r.shieldHits||0)*2)]);r.sh=null}
 if(r.lawful&&!r.wrong)pts.push(['평화 집회 보호 — 해산 시도 없음',20]);
 pts.push([`질서유지선 ${r.line[0]+r.line[1]}/2`,(r.line[0]+r.line[1])*6-4]);
 pts.push([r.talk?'대화경찰 소통':'주최 측과 소통 없음',r.talk?10:-8]);
 if(r.inc)pts.push([`몸싸움 ${r.inc}회`,-15*r.inc]);else pts.push(['충돌 없음',12]);
 if(r.vio){const left=FS.peds.filter(p=>p.violent&&!p.gone).length;if(left)pts.push([`폭력 행위자 미검거 ${left}명`,-6*left])}
 FS.peds.forEach(p=>{if(p.kind==='protest'||p.kind==='leader'||p.kind==='riot')p.gone=1});FS.barriers=(FS.barriers||[]).filter(b=>!b.crowd&&!b.rally);FS.rally=null;
 const s=S();s.stats.solved++;s.today.solved++;s.field.calls++;const d=s.dist.find(z=>z.id===DK[DMAP[r.by][r.bx]]);if(d)d.sat=clamp(d.sat+(r.wrong||r.inc?-3:3),0,100);
 me('집회 상황 종료 보고.');done({title:r.lawful?'신고 집회 질서 유지':'미신고 집회 해산',pts},`<div class="clue">${esc(msg)}<br>집시법상 해산은 신고하지 않았거나 폭력 등으로 질서를 유지할 수 없는 집회 등에만 가능하고, 종결 선언 요청 → 자진 해산 요청 → 3회 이상 해산명령 → 직접 해산 순서를 지켜야 합니다. 평화 집회는 보호 대상입니다.</div>`)}
function riotDeploy(r){r.riot=1;me('기동대 1개 제대(방패조·체포조·채증조) 배치 요청.');
 const tx=r.x-110,ty=r.by*BW+32;let sx=STN.x+96,sy=STN.y+240;{const k=Math.round((STN.x-80)/BW)+1,m=Math.round((STN.y-80)/BW)+1;sx=k*BW+80;sy=m*BW+80}
 const pts=drivePath(sx,sy,tx,ty);const bus=mkCar({x:pts&&pts.length?sx:tx,y:pts&&pts.length?sy:ty,ang:Math.PI/2,state:pts&&pts.length?'sup':'parked',kind:'civ',vt:'rbus',l:40,spd:0});bus.col='#22315a';bus.model='기동대 버스';bus.plate='경찰';bus.siren=true;bus.dest=1;bus.arr=0;bus.pts=pts||[];FS.cars.push(bus);r.bus=bus;
 radio(`기동대 1제대 버스 ${pts&&pts.length?'출발 — 현장까지 약 '+Math.max(1,Math.round(Math.hypot(sx-tx,sy-ty)/400))+'분':'현장 대기 중'}. 방패조·체포조·채증조 탑승.`,'warn');ftoast('🚌 기동대 버스 출동 — 도착하면 하차해 대열을 만듭니다','good');
 const deploy=()=>{if(FS.rally!==r)return;bus.x=tx;bus.y=ty;bus.ang=Math.PI/2;const y0=r.lawful?r.by*BW+166:r.by*BW+12;
  for(const p of FS.peds)if(p.kind==='protest'&&!r.lawful&&p.y<y0+14)p.y=y0+16;
  r.sh={x1:r.x-84,x2:r.x+84,y:y0,face:r.lawful?-1:1,push:0,hit:0,hp:100,men:[]};
  for(let i=0;i<14;i++)r.sh.men.push({i,rank:0,x:r.bus.x,y:r.bus.y,ph:0});for(let i=0;i<6;i++)r.sh.men.push({i,rank:1,x:r.bus.x,y:r.bus.y,ph:0});
  M.sfx('thud');ftoast('기동대 하차 — 방패 벽 형성 중','good');radio('기동대 1제대 현장 도착. 방패 대열 형성, 명령 대기.','good')};
 if(bus.state==='sup'){bus.riotBus=()=>later(1.5,deploy);later(90,()=>{if(FS.rally===r&&!r.sh){bus.state='parked';deploy()}})}else later(5,deploy);
 r.tension=Math.min(100,r.tension+5)}
function riotWeapon(r,v,tx,ty){const L=r.sh,ok=!r.lawful&&r.step>=5&&r.vio;
 if(!ok&&!(v==='gas'&&tx!=null&&r.gasWarn>FS.t)){if(v==='gas'&&tx!=null)r.gasWarn=FS.t+6;r.wrong++;r.inc++;r.pts.push([v==='water'?(r.lawful?'평화 집회에 물대포 — 위법 공권력 행사':'해산명령 절차·폭력 없이 물대포 사용'):(r.lawful?'평화 집회에 최루탄 — 중대한 인권 침해':'요건 없이 최루탄 사용'),v==='water'?-30:-40]);r.tension=Math.min(100,r.tension+35);karma(-8,v==='water'?'부적절한 물대포 사용':'부적절한 최루탄 사용');ftoast(r.lawful?'⚠ 신고된 평화 집회입니다! 위법한 진압':'⚠ 해산명령 3회와 폭력 발생 전에는 쓸 수 없어요','bad')}
 const yA=L.y+L.face*40;
 if(v==='water'){if(!r.wct){r.wct=mkCar({x:L.x1-30,y:L.y-L.face*22,ang:Math.PI/2,state:'parked',kind:'civ',vt:'wcan',l:36});r.wct.col='#e8ecf2';r.wct.model='경찰 살수차';r.wct.plate='경찰';FS.cars.push(r.wct)}
  r.wc={t:9,ph:0};M.sfx('watercannon');later(3,()=>M.sfx('watercannon'));later(6,()=>M.sfx('watercannon'));M.radioSay('물포를 발사합니다. 안전한 곳으로 이동하십시오.');radio('살수차 1호, 경고 살수 후 곡사 살수 개시. 직사 금지.','warn');
  if(ok)r.pts.push(['살수차 — 경고 방송·곡사 살수 원칙 준수',4])}
 else{r.gasN=(r.gasN||0)+1;r.gas=r.gas||[];const n=tx!=null?1:3;for(let i=0;i<n;i++)later(i*.35,()=>{const gx=tx!=null?tx+rnd(-6,6):L.x1+20+Math.random()*(L.x2-L.x1-40),gy=tx!=null?ty+rnd(-6,6):yA+rnd(-10,30);r.gas.push({x:gx,y:gy,t:0,ttl:22,cx:(L.x1+L.x2)/2,cy:L.y,fl:0});M.sfx('gaspop')});
  M.radioSay('최루탄을 발사합니다. 즉시 해산하십시오.');radio('기동대, 방독면 착용! 최루탄 발사!','warn');FS.flash=.08;
  if(ok&&(r.gasN%3===1))r.pts.push(['최루탄 사용 — 시민·인근 상가 피해 우려',-4]);if(r.gasN===(tx!=null?8:3)){r.pts.push(['최루탄 과다 사용',-10]);r.inc++}}}
function riotWeaponUpdate(r,dt){const L=r.sh;if(!L)return;
 if(r.wc&&r.wc.t>0){r.wc.t-=dt;r.wc.ph+=dt;const sw=(Math.sin(r.wc.ph*.9)+1)/2;let ax=L.x1+10+sw*(L.x2-L.x1-20),ay=L.y+L.face*(30+28*(1+Math.sin(r.wc.ph*1.7)));if(r.wc.aim){ax=r.wc.aim.x+Math.sin(r.wc.ph*2.2)*14;ay=r.wc.aim.y+Math.cos(r.wc.ph*1.7)*8}r.wc.ax=ax;r.wc.ay=ay;
  for(const p of FS.peds){if((p.kind!=='protest'&&p.kind!=='leader')||p.gone)continue;const d=Math.hypot(p.x-ax,p.y-ay);if(d<36){p.wet=1;const k=(36-d)*3*dt;p.y+=L.face*k*1.4;p.x+=(p.x-ax)/(d+1)*k;if(p.home)p.home=[p.home[0],p.y];if(p.violent){p.stun=(p.stun||0)+dt*1.2}if(Math.random()<dt*.8&&!p.violent)p.gone=1}}
  r.tension=Math.max(0,r.tension-dt*4)}
 for(const g of r.gas||[]){g.t+=dt;const rad=Math.min(70,14+g.t*9);g.r=rad;g.x+=Math.sin(FS.t*.3+g.cx)*dt*4;
  for(const p of FS.peds){if((p.kind!=='protest'&&p.kind!=='leader'&&p.kind!=='ped')||p.gone)continue;const d=Math.hypot(p.x-g.x,p.y-g.y);if(d<rad){p.cough=FS.t+2;if(p.kind==='ped'&&!p.gasHit){p.gasHit=1;r.pts.push(['최루가스에 행인 피해',-5])}
    const a=Math.atan2(p.x-g.x,p.y-g.y);p.x+=Math.sin(a)*22*dt;p.y+=Math.cos(a)*22*dt;if(p.violent)p.stun=(p.stun||0)+dt*.8;if(Math.random()<dt*.6&&!p.violent&&p.kind!=='ped')p.gone=1}}
  if(Math.hypot(PL.x-g.x,PL.y-g.y)<rad*.8&&!PL.car){FS.gasEye=Math.min(1,(FS.gasEye||0)+dt*.6);if(FS.t>(FS.coughT||0)){FS.coughT=FS.t+2.5;M.sfx('cough')}}}
 if((r.gas||[]).some(g=>g.t<g.ttl)&&FS.t>(r.coughT||0)){r.coughT=FS.t+rnd(1.2,2.4);M.sfx('cough')}
 r.gas=(r.gas||[]).filter(g=>g.t<g.ttl);
 for(const p of FS.peds)if(p.violent&&p.stun>2.5&&!p.gone){p.gone=1;r.arr=(r.arr||0)+1;S().field.arrests++;r.pts.push(['무력화된 폭력 행위자 체포조 검거',8]);M.sfx('cuff');ftoast('체포조가 무력화된 폭력 행위자를 검거','good')}}
function drawRiotFx(r){drawRiotMark();const L=r.sh;if(!L)return;
 for(const g of r.gas||[]){const a=Math.max(0,Math.min(1,g.t/1.5))*Math.max(0,1-g.t/g.ttl);for(let i=0;i<7;i++){const ang=i*.9+g.t*.25,rr=g.r*(.35+.18*((i*37)%5)/5),x=g.x+Math.cos(ang)*g.r*.45-vx0,y=g.y+Math.sin(ang)*g.r*.3-vy0;const gr=b.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,`rgba(232,236,220,${.75*a})`);gr.addColorStop(1,'rgba(235,238,225,0)');b.fillStyle=gr;b.beginPath();b.arc(x,y,rr,0,7);b.fill()}
  if(g.t<1.2){b.fillStyle='#555';b.fillRect(g.x-vx0-2,g.y-vy0-1,4,3)}}
 if(r.wc&&r.wc.t>0&&r.wct){const t=r.wct,nx=t.x-vx0,ny=t.y-vy0-6,ax=r.wc.ax-vx0,ay=r.wc.ay-vy0,mx=(nx+ax)/2,my=Math.min(ny,ay)-16;
  b.strokeStyle='rgba(200,230,255,.85)';b.lineWidth=4;b.beginPath();b.moveTo(nx,ny);b.quadraticCurveTo(mx,my,ax,ay);b.stroke();b.strokeStyle='rgba(255,255,255,.9)';b.lineWidth=1.5;b.stroke();
  for(let i=0;i<18;i++){const k=Math.random(),qx=(1-k)*(1-k)*nx+2*(1-k)*k*mx+k*k*ax+rnd(-3,3),qy=(1-k)*(1-k)*ny+2*(1-k)*k*my+k*k*ay+rnd(-3,3);b.fillStyle='rgba(220,240,255,.8)';b.fillRect(qx,qy,2,2)}
  for(let i=0;i<14;i++){const a=Math.random()*6.3,d=Math.random()*24;b.fillStyle='rgba(225,242,255,.7)';b.fillRect(ax+Math.cos(a)*d,ay+Math.sin(a)*d*.6,2,2)}
  b.fillStyle='rgba(120,170,220,.25)';b.beginPath();b.ellipse(ax,ay+4,26,10,0,0,7);b.fill()}}

// ===== Riot control: real-time actions (tap-to-target) =====
function riotBtns(r){const L=r.sh,nx=r.step<6?r.step+1:0,B=[];
 if(nx)B.push(['bc',`📢 ${['','종결선언 요청','자진해산 요청','1차 해산명령','2차 해산명령','3차 해산명령','직접 해산'][nx]}`]);
 if(!r.riot)B.push(['riot','🛡 기동대<br>출동 요청']);
 if(L){B.push(['move','🎯 대열<br>이동'],['push',L.push?'✋ 압박<br>정지':'🛡 방패<br>압박'],['wide','↔ 대열<br>확장'],['narrow','→← 대열<br>축소'],['water','💦 물대포<br>조준'],['gas','💨 최루탄<br>투척'],['grab','🚔 체포조<br>투입'],['bus','🚌 차벽<br>설치'])}
 B.push(['talk','💬 대화<br>경찰'],['cam','📹 채증<br>조'],['gap','🚪 해산로<br>개방']);return B}
function riotBar(){const el=$('fRiot');if(!el)return;const r=FS.rally,on=!!(r&&r.state==='active'&&Math.hypot(r.x-PL.x,r.y-PL.y)<650&&!FS.inside&&$('fCase').hidden);el.hidden=!on;if(!on){el._k='';if(FS.rMode){FS.rMode=null}return}
 const B=riotBtns(r),key=B.map(b=>b[0]+b[1]).join('|')+(FS.rFold?'F':'');
 if(el._k!==key){el._k=key;el.innerHTML=`<button data-rb="fold" style="grid-column:1/-1;padding:4px">${FS.rFold?'🛡 집회 현장 지휘 ▲ 펼치기':'🛡 집회 현장 지휘 ▼ 접기 · 🎯💦💨는 누른 뒤 지도를 터치'}</button>`+(FS.rFold?'':B.map(b=>`<button data-rb="${b[0]}" class="rbx">${b[1]}</button>`).join(''));el.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();M.audioInit();riotCmd(b.dataset.rb)})}
 const L=r.sh,tg=(k,v)=>{const b=el.querySelector(`[data-rb=${k}]`);if(b)b.classList.toggle('on',!!v)};
 tg('move',FS.rMode==='move');tg('water',FS.rMode==='water'||(r.wc&&r.wc.t>0));tg('gas',FS.rMode==='gas');if(L)tg('push',L.push);tg('gap',r.gapOpen);tg('cam',r.cam);tg('bus',r.wall);tg('talk',r.talkT>0)}
function riotMode(m,hint){FS.rMode=FS.rMode===m?null:m;if(FS.rMode)ftoast(hint,'info');else ftoast('지휘 모드 해제')}
function riotTap(wx,wy){const r=FS.rally,L=r&&r.sh;if(!r||!L)return;M.sfx('click');
 if(FS.rMode==='move'){L.tx=wx;L.ty=wy;FS.rMark={x:wx,y:wy,t:FS.t,c:'#5ad1ff'};ftoast('🎯 대열 이동 — 방패 벽 유지하며 전개','good');r.tension=Math.min(100,r.tension+(Math.abs(wy-L.y)>30&&Math.sign(wy-L.y)===L.face?3:0));return}
 if(FS.rMode==='water'){if(!(r.wc&&r.wc.t>0))riotWeapon(r,'water');if(r.wc)r.wc.aim={x:wx,y:wy};FS.rMark={x:wx,y:wy,t:FS.t,c:'#9ad8ff'};return}
 if(FS.rMode==='gas'){riotWeapon(r,'gas',wx,wy);FS.rMark={x:wx,y:wy,t:FS.t,c:'#e8e8c8'};return}}
function riotCmd(c){if(c==='fold'){FS.rFold=!FS.rFold;return}const r=FS.rally;if(!r)return;const L=r.sh,say=t=>ftoast(t,'good');M.sfx('click');
 if(c==='bc'){if(r.step<6)rallyBroadcast(r,r.step+1);return}
 if(c==='riot'){if(!r.riot)riotDeploy(r);return}
 if(c==='talk'){if(r.talkT>0){ftoast('대화경찰이 이미 대화 중입니다','warn');return}r.talkT=25;r.talk=1;r.tension=Math.max(0,r.tension-18);r.pts.push(['대화경찰 투입 — 소통으로 긴장 완화',5]);M.radioSay('대화경찰입니다. 불편하신 점 말씀해 주시면 전달하겠습니다.');ftoast('💬 대화경찰 투입 — 긴장도 감소','good');return}
 if(c==='cam'){if(r.cam){ftoast('채증조가 이미 촬영 중입니다','warn');return}r.cam=1;for(const p of FS.peds)if(p.violent)p.ev=1;r.pts.push([r.lawful?'평화 집회 무분별한 채증 — 초상권 침해 논란':'채증조 배치 — 불법 행위 증거 확보',r.lawful?-4:5]);M.sfx('shutter');ftoast(r.lawful?'⚠ 신고된 평화 집회 채증은 논란이 됩니다':'📹 채증조 배치 — 폭력 행위자 증거 확보','good');return}
 if(c==='gap'){r.gapOpen=!r.gapOpen;if(r.gapOpen){r.pts.push(['해산로 개방 — 자진 해산 유도',4]);M.radioSay('해산하실 분들은 옆쪽 인도로 안전하게 이동해 주십시오.');ftoast('🚪 해산로 개방 — 참가자들이 조금씩 빠져나갑니다','good')}else ftoast('해산로 폐쇄','warn');return}
 if(!L){ftoast('기동대가 아직 도착하지 않았습니다','warn');return}
 if(c==='move')return riotMode('move','🎯 지도에서 대열이 갈 위치를 터치하세요 (계속 터치해 조정)');
 if(c==='water')return riotMode('water','💦 지도에서 살수할 위치를 터치하세요');
 if(c==='gas')return riotMode('gas','💨 지도에서 최루탄을 던질 위치를 터치하세요');
 if(c==='up'||c==='down'){L.ty=L.y+(c==='up'?1:-1)*L.face*24;L.tx=(L.x1+L.x2)/2;return}
 if(c==='left'||c==='right'){L.tx=(L.x1+L.x2)/2+(c==='left'?-30:30);L.ty=L.y;return}
 if(c==='wide'){if(L.x2-L.x1<360){L.x1-=14;L.x2+=14;say('대열 확장 — 간격 넓게')}else ftoast('더 넓히면 대열이 뚫립니다','warn');return}
 if(c==='narrow'){if(L.x2-L.x1>110){L.x1+=14;L.x2-=14;say('대열 축소 — 밀집 방어')}else ftoast('더 좁힐 수 없습니다','warn');return}
 if(c==='push'||c==='hold'){if(c==='push'&&L.push)c='hold';FS.proc={kind:'rally',r};rallyFx(c);return}
 if(c==='grab'){const t=FS.peds.filter(p=>p.kind==='protest'&&!p.gone&&Math.abs(p.x-(L.x1+L.x2)/2)<(L.x2-L.x1)/2+30&&Math.abs(p.y-L.y)<80).sort((a,b)=>(b.violent?1:0)-(a.violent?1:0)||Math.abs(a.y-L.y)-Math.abs(b.y-L.y))[0];
  if(!t){ftoast('체포조가 접근할 대상이 없습니다','warn');return}t.gone=1;r.arr=(r.arr||0)+1;S().field.arrests++;M.sfx('cuff');
  if(t.violent){r.pts.push([t.ev?'체포조 — 채증된 폭력 행위자 현행범 체포':'체포조 — 폭력 행위자 체포(채증 없음)',t.ev?8:2]);ftoast('🚔 체포조가 폭력 행위자를 현행범 체포','good')}else{r.pts.push([r.lawful?'평화 참가자 무리한 연행 — 위법 체포':'비폭력 참가자 연행 — 과잉 대응',r.lawful?-15:-6]);r.tension=Math.min(100,r.tension+12);ftoast('⚠ 폭력 없는 참가자를 연행했습니다 — 과잉 대응','bad')}return}
 if(c==='bus'){if(r.wall){ftoast('차벽이 이미 설치되어 있습니다','warn');return}r.wall=1;for(let i=0;i<3;i++){const b=mkCar({x:L.x1-30+i*((L.x2-L.x1+60)/2),y:L.y-L.face*34,ang:Math.PI/2,state:'parked',kind:'civ',vt:'rbus',l:40});b.col='#22315a';b.model='기동대 버스 (차벽)';b.plate='경찰';FS.cars.push(b);(r.walls=r.walls||[]).push(b)}
  r.pts.push([r.lawful?'평화 집회에 차벽 — 통행·집회 자유 제한 논란':'차벽 설치 — 확산 차단',r.lawful?-8:2]);r.tension=Math.min(100,r.tension+(r.lawful?10:2));ftoast('🚌 차벽 설치','good')}
}
function riotLineMove(r,dt){const L=r.sh;if(!L||L.tx==null)return;const cx=(L.x1+L.x2)/2,dx=L.tx-cx,dy=L.ty-L.y,d=Math.hypot(dx,dy);if(d<2){L.tx=null;return}const s=Math.min(d,38*dt);L.x1+=dx/d*s;L.x2+=dx/d*s;L.y+=dy/d*s}
function drawRiotMark(){const m=FS.rMark,r=FS.rally;if(r&&r.sh&&r.sh.tx!=null){const x=r.sh.tx-vx0,y=r.sh.ty-vy0;b.strokeStyle='rgba(90,209,255,.8)';b.lineWidth=1;b.setLineDash([3,3]);b.strokeRect(x-(r.sh.x2-r.sh.x1)/2,y-4,r.sh.x2-r.sh.x1,8);b.setLineDash([])}
 if(!m||FS.t-m.t>1.2)return;const k=(FS.t-m.t)/1.2,x=m.x-vx0,y=m.y-vy0;b.strokeStyle=m.c;b.globalAlpha=1-k;b.lineWidth=2;b.beginPath();b.arc(x,y,6+k*14,0,7);b.stroke();b.beginPath();b.moveTo(x-8,y);b.lineTo(x+8,y);b.moveTo(x,y-8);b.lineTo(x,y+8);b.stroke();b.globalAlpha=1}

// ===== RTS: StarCraft-style real-time unit control =====
function rtsUnits(){return (FS.squad||[]).filter(o=>!o.in&&!o.down&&!o.hosp).concat((FS.supO||[]).filter(o=>!o.down))}
function rtsHostile(p){return !p.gone&&p.state!=='caught'&&(p.kind==='thief'||p.violent||p.run||p.state==='fight'||!!p.wantedWhy||p.kind==='gang'||p.kind==='mafia')}
function rtsSet(on){FS.rts=on;FS.sel=FS.sel||new Set();if(on){FS.sel=new Set(rtsUnits());FS.sqOpen=0;ftoast('🎮 RTS 지휘 — 경찰관 터치/드래그로 선택 → 지도·용의자·차량 터치로 명령','info')}else{FS.sel.clear();for(const o of rtsUnits())o.rts=null;FS.rbox=null;ftoast('RTS 지휘 종료 — 경찰관이 다시 나를 따릅니다')}}
function rtsSelBox(b){const x0=Math.min(b.x0,b.x1),x1=Math.max(b.x0,b.x1),y0=Math.min(b.y0,b.y1),y1=Math.max(b.y0,b.y1),U=rtsUnits().filter(o=>o.x>=x0-6&&o.x<=x1+6&&o.y>=y0-6&&o.y<=y1+6);if(!FS.rtsAdd)FS.sel.clear();U.forEach(o=>FS.sel.add(o));M.sfx('click');ftoast(`👮 ${FS.sel.size}명 선택`)}
function rtsTap(wx,wy){const U=rtsUnits();FS.sel=FS.sel||new Set();for(const o of [...FS.sel])if(!U.includes(o))FS.sel.delete(o);
 const u=U.filter(o=>Math.hypot(o.x-wx,o.y-wy)<15).sort((a,b)=>Math.hypot(a.x-wx,a.y-wy)-Math.hypot(b.x-wx,b.y-wy))[0];
 if(u&&!FS.peds.some(p=>rtsHostile(p)&&Math.hypot(p.x-wx,p.y-wy)<Math.hypot(u.x-wx,u.y-wy))){if(!FS.rtsAdd)FS.sel.clear();if(FS.sel.has(u)&&FS.rtsAdd)FS.sel.delete(u);else FS.sel.add(u);M.sfx('click');return}
 const S=[...FS.sel];if(!S.length){ftoast('먼저 경찰관을 선택하세요 (터치·드래그 또는 👥 전체)','warn');return}
 const tgt=FS.peds.filter(p=>!p.gone&&p.state!=='caught'&&Math.hypot(p.x-wx,p.y-wy)<18).sort((a,b)=>(rtsHostile(b)?1:0)-(rtsHostile(a)?1:0)||Math.hypot(a.x-wx,a.y-wy)-Math.hypot(b.x-wx,b.y-wy))[0];
 if(tgt&&rtsHostile(tgt)){S.forEach((o,i)=>o.rts={k:'atk',t:tgt,a:i/S.length*6.28});FS.rtsMark={x:tgt.x,y:tgt.y,t:FS.t,c:'#ff4a4a'};M.sfx('whistle');radio(`${S[0].name} 외 ${S.length-1}명, 대상자 검거 들어갑니다!`,'warn');return}
 if(tgt){S.forEach((o,i)=>o.rts=i===0?{k:'frisk',t:tgt,tt:0}:{k:'move',x:tgt.x+Math.cos(i*2.1)*20,y:tgt.y+Math.sin(i*2.1)*20});FS.rtsMark={x:tgt.x,y:tgt.y,t:FS.t,c:'#ffd23a'};ftoast(`🗣 ${S[0].name} 불심검문 이동`);return}
 const car=FS.cars.filter(c=>c.kind!=='police'&&c!==PL.car&&Math.hypot(c.x-wx,c.y-wy)<22).sort((a,b)=>Math.hypot(a.x-wx,a.y-wy)-Math.hypot(b.x-wx,b.y-wy))[0];
 if(car){S.forEach((o,i)=>o.rts={k:'car',c:car,a:i/S.length*6.28});FS.rtsMark={x:car.x,y:car.y,t:FS.t,c:'#ff8a3a'};ftoast(`🚗 ${car.plate||'차량'} 포위·검문`);M.sfx('whistle');return}
 const n=S.length,r=n>1?10+n*2.5:0;S.forEach((o,i)=>{const a=i/n*6.28;let x=wx+Math.cos(a)*r,y=wy+Math.sin(a)*r;if(solid(x,y)){x=wx;y=wy}o.rts={k:'move',x,y}});FS.rtsMark={x:wx,y:wy,t:FS.t,c:'#5ad16a'};M.sfx('click')}
function rtsCmd(c){const U=rtsUnits();FS.sel=FS.sel||new Set();const S=[...FS.sel].filter(o=>U.includes(o));M.sfx('click');
 if(c==='off')return rtsSet(false);if(c==='all'){FS.sel=new Set(U);ftoast(`👥 전원 ${U.length}명 선택`);return}if(c==='add'){FS.rtsAdd=!FS.rtsAdd;ftoast(FS.rtsAdd?'➕ 추가 선택 켜짐':'추가 선택 꺼짐');return}
 if(!S.length){ftoast('선택된 경찰관이 없습니다','warn');return}
 if(c==='stop'){S.forEach(o=>o.rts={k:'hold',x:o.x,y:o.y});ftoast('✋ 정지 — 현 위치 경계');return}
 if(c==='follow'){S.forEach(o=>o.rts=null);ftoast('👣 나를 따라와');return}
 if(c==='patrol'){S.forEach(o=>o.rts={k:'patrol',x:o.x,y:o.y,wt:0});ftoast('🔄 주변 순찰');return}
 if(c==='surround'){const t=FS.peds.filter(p=>rtsHostile(p)).sort((a,b)=>Math.hypot(a.x-PL.x,a.y-PL.y)-Math.hypot(b.x-PL.x,b.y-PL.y))[0]||FS.suspect;if(!t){ftoast('주변에 대상자가 없습니다','warn');return}if(t.plate)S.forEach((o,i)=>o.rts={k:'car',c:t,a:i/S.length*6.28});else S.forEach((o,i)=>o.rts={k:'atk',t,a:i/S.length*6.28});FS.rtsMark={x:t.x,y:t.y,t:FS.t,c:'#ff4a4a'};radio('전원 포위 후 검거!','warn');return}}
function rtsStep(o,dt){const R=o.rts;if(!R)return false;let tx=o.x,ty=o.y,sp=86;
 if(R.k==='move'||R.k==='hold'){tx=R.x;ty=R.y;if(R.k==='move'&&Math.hypot(o.x-tx,o.y-ty)<5)R.k='hold'}
 else if(R.k==='atk'){const t=R.t;if(!t||t.gone||t.state==='caught'){o.rts={k:'hold',x:o.x,y:o.y};return true}const d=Math.hypot(t.x-o.x,t.y-o.y);tx=t.x+(d>40?0:Math.cos(R.a)*8);ty=t.y+(d>40?0:Math.sin(R.a)*8);sp=96;if(d<11)rtsArrest(t,o)}
 else if(R.k==='frisk'){const t=R.t;if(!t||t.gone){o.rts={k:'hold',x:o.x,y:o.y};return true}tx=t.x+9;ty=t.y;if(Math.hypot(t.x-o.x,t.y-o.y)<15){t.fixed=1;R.tt+=dt;if(R.tt>2.5){t.fixed=0;t.fkd=1;const W=(FS.wanted||[])[0];if(W&&Math.random()<.15){FS.wanted.shift();t.state='caught';t.wantedWhy='수배';FS.score+=15;ftoast(`🚨 ${o.name}: 불심검문 — 지명수배자 ${W.name} 확인!`,'good');later(1,()=>autoArrestPed(t,o))}else if(Math.random()<.1){t.state='caught';ftoast(`🔪 ${o.name}: 흉기 소지자 현행범 체포`,'good');later(1,()=>autoArrestPed(t,o))}else ftoast(`🗣 ${o.name}: 불심검문 이상 없음 — 협조 감사 인사`);o.rts={k:'hold',x:o.x,y:o.y}}}}
 else if(R.k==='car'){const c=R.c;if(!c||c.dead){o.rts={k:'hold',x:o.x,y:o.y};return true}tx=c.x+Math.cos(R.a)*24;ty=c.y+Math.sin(R.a)*24;sp=98;if(Math.abs(c.spd||0)<4&&Math.hypot(c.x-o.x,c.y-o.y)<30&&c.state!=='parked'&&!c.rtsHeld){c.rtsHeld=1;c.stopT=Math.max(c.stopT||0,8);ftoast(`🚓 ${o.name}: ${c.plate||'차량'} 포위 완료 — 운전자 하차 요구`,'good')}}
 else if(R.k==='patrol'){R.wt-=dt;if(R.wt<=0||!R.wp){R.wt=rnd(4,8);let k=0;do{R.wp=[R.x+rnd(-150,150),R.y+rnd(-150,150)];k++}while(solid(R.wp[0],R.wp[1])&&k<12)}tx=R.wp[0];ty=R.wp[1];sp=55}
 ofcMove(o,tx,ty,sp,dt);return true}
function rtsArrest(t,o){if(t.gone||t.state==='caught')return;M.sfx('cuff');
 if(t.violent&&FS.rally){t.gone=1;const r=FS.rally;r.arr=(r.arr||0)+1;S().field.arrests++;r.pts&&r.pts.push([t.ev?'채증된 폭력 행위자 현행범 체포':'폭력 행위자 체포(채증 없음)',t.ev?10:3]);ftoast(`🚔 ${o.name}: 폭력 행위자 검거`,'good');return}
 t.state='caught';t.run=0;t.fixed=1;t.down=1.5;t.by=o;if(FS.footSus===t)FS.footSus=null;ftoast(`🚔 ${o.name}: 대상자 제압·검거!`,'good');radio(`${o.name}, 대상자 확보. 수갑 채우고 권리 고지.`,'good');later(1.5,()=>autoArrestPed(t,o))}
function rtsBar(){const el=$('fRts');if(!el)return;const on=!!FS.rts&&!FS.inside&&$('fRiot').hidden&&$('fCase').hidden;el.hidden=!on;if(!on)return;FS.sel=FS.sel||new Set();
 if(!el._b){el._b=1;el.innerHTML=`<div id="fRtsN" style="grid-column:1/-1;font-size:11px;text-align:center;color:#cfe">🎮 RTS 지휘</div>`+[['all','👥 전체<br>선택'],['add','➕ 추가<br>선택'],['stop','✋ 정지'],['patrol','🔄 순찰'],['surround','🎯 포위<br>검거'],['follow','👣 따라와'],['off','❌ RTS<br>종료']].map(b=>`<button data-rt="${b[0]}">${b[1]}</button>`).join('');el.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();M.audioInit();rtsCmd(b.dataset.rt)})}
 const U=rtsUnits();$('fRtsN').textContent=`🎮 RTS 지휘 · 선택 ${[...FS.sel].filter(o=>U.includes(o)).length}/${U.length}명 · 경찰관 터치·드래그로 선택 → 지도/용의자/차량 터치로 명령`;el.querySelector('[data-rt=add]').classList.toggle('on',!!FS.rtsAdd)}
function drawRtsG(b,S2,bw,bh){if(!FS.rts)return;const U=rtsUnits();for(const o of U){const [X,Y]=S2(o.x,o.y);if(X<-20||Y<-20||X>bw+20||Y>bh+20)continue;const s=FS.sel&&FS.sel.has(o);b.strokeStyle=s?'#5aff7a':'rgba(255,255,255,.35)';b.lineWidth=s?2:1;b.beginPath();b.ellipse(X,Y+5,9,4.5,0,0,7);b.stroke();
  if(s&&o.rts&&o.rts.k!=='hold'){const R=o.rts,t=R.t||R.c,gx=t?t.x:R.k==='patrol'?(R.wp||[o.x])[0]:R.x,gy=t?t.y:R.k==='patrol'?(R.wp||[0,o.y])[1]:R.y;if(gx!=null){const [X2,Y2]=S2(gx,gy);b.strokeStyle=R.k==='atk'?'rgba(255,80,80,.6)':R.k==='car'?'rgba(255,150,60,.6)':'rgba(90,255,120,.5)';b.setLineDash([3,3]);b.beginPath();b.moveTo(X,Y+4);b.lineTo(X2,Y2);b.stroke();b.setLineDash([])}}}
 const m=FS.rtsMark;if(m&&FS.t-m.t<1){const k=FS.t-m.t,[X,Y]=S2(m.x,m.y);b.globalAlpha=1-k;b.strokeStyle=m.c;b.lineWidth=2;b.beginPath();b.ellipse(X,Y+4,4+k*16,2+k*8,0,0,7);b.stroke();b.globalAlpha=1}
 if(FS.rbox){const B=FS.rbox,[X0,Y0]=S2(B.x0,B.y0),[X1,Y1]=S2(B.x1,B.y1);b.fillStyle='rgba(90,255,120,.12)';b.fillRect(Math.min(X0,X1),Math.min(Y0,Y1),Math.abs(X1-X0),Math.abs(Y1-Y0));b.strokeStyle='#5aff7a';b.lineWidth=1;b.strokeRect(Math.min(X0,X1),Math.min(Y0,Y1),Math.abs(X1-X0),Math.abs(Y1-Y0))}}

// ===== Squad command bar: direct control of own officers =====
const SQB=[['rts','🎮 RTS<br>실시간'],['follow','👣 따라와'],['hold','✋ 여기<br>대기'],['move','📍 지정<br>이동(탭)'],['split','🔀 절반<br>배치(탭)'],['search','🔍 주변<br>수색'],['patrol','🚶 분산<br>순찰'],['traffic','🚦 교통<br>통제'],['frisk','🗣 불심<br>검문'],['chase','🚔 용의자<br>검거'],['back','↩ 지원<br>복귀']];
function sqOrder(k,x,y){const ix=Math.round((x-80)/BW),iy=Math.round((y-80)/BW);
 FS.order=k==='follow'?null:{k,x:k==='traffic'?ix*BW:x,y:k==='traffic'?iy*BW:y,nx:FS.t+8};(FS.squad||[]).forEach(o=>{o.wp=null;o.fk=null});(FS.supO||[]).forEach(o=>o.wp=null);M.sfx('whistle');
 const N={follow:'전원 나를 따라 이동!',hold:'현 위치 대기, 주변 경계!',move:'지정 지점으로 이동, 도착 후 대기!',split:'절반은 지정 지점으로, 나머지는 나와 동행!',search:'주변 수색 개시, 수상한 자 확인!',patrol:'분산 순찰 — 넓게 돌면서 이상 유무 확인!',traffic:'가까운 교차로 교통 통제!',frisk:'수상한 행인 불심검문 — 신분 밝히고 정중히!',chase:'용의자 검거!'}[k];if(N){radio(`무무 1호 지시: ${N}`,'warn');ftoast('👮 '+N,'good')}}
function sqBar(){const el=$('fSq');if(!el)return;const on=!!FS.sqOpen&&!FS.inside;el.hidden=!on;if(!on)return;
 if(!el._b){el._b=1;el.innerHTML=SQB.map(b=>`<button data-sq="${b[0]}">${b[1]}</button>`).join('');el.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();M.audioInit();sqCmd(b.dataset.sq)})}
 const k=FS.order?FS.order.k:'follow';el.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.sq===k||(b.dataset.sq==='move'&&FS.sqPick&&FS.sqPick2==='move')||(b.dataset.sq==='split'&&FS.sqPick&&FS.sqPick2==='split')))}
function sqCmd(c){const n=(FS.squad||[]).filter(o=>!o.down&&!o.hosp).length+(FS.supO||[]).length;if(!n&&c!=='back'){ftoast('지휘할 경찰관이 없습니다 — 지휘 메뉴에서 동행 인원을 늘리거나 지원을 요청하세요','warn');return}
 if(c==='rts'){rtsSet(!FS.rts);return}
 if(c==='move'||c==='split'){FS.sqPick=1;FS.sqPick2=c;ftoast(c==='move'?'📍 지도에서 이동할 지점을 탭하세요':'🔀 절반을 보낼 지점을 탭하세요','good');return}
 if(c==='chase'){const t=FS.peds.filter(p=>(p.kind==='thief'||p.violent)&&!p.gone&&p.state!=='caught').sort((a,b)=>Math.hypot(a.x-PL.x,a.y-PL.y)-Math.hypot(b.x-PL.x,b.y-PL.y))[0];if(!t){ftoast('주변에 검거할 용의자가 없습니다','warn');return}FS.order=null;FS.footSus=FS.footSus||t;if(t.state!=='fight'&&!t.run){t.run=1}radio('무무 1호 지시: 전원 용의자 검거!','warn');ftoast('🚔 전원 용의자 검거!','good');return}
 if(c==='back'){if(FS.supO&&FS.supO.length){supReturn();ftoast('↩ 지원 인력 복귀','good')}else ftoast('복귀할 지원 인력이 없습니다','warn');return}
 sqOrder(c,PL.x,PL.y)}

// ===== Multiple checkpoints: older ones run automatically by crews =====
function cpCenter(cp){return cp.axis==='v'?[cp.road*BW+80,cp.pos]:[cp.pos,cp.road*BW+80]}
const CPT={dui:{n:'음주단속',i:'🍺',a:'음주 측정',d:'모든 차량 정차 · 음주 측정'},speed:{n:'과속 단속',i:'📸',a:'과속 범칙금 통고',d:'이동식 카메라·스피드건 — 과속 차량만 정차'},lic:{n:'면허·안전띠 검사',i:'🪪',a:'면허·안전띠 확인',d:'무면허·면허정지·안전띠 미착용 적발'},gate:{n:'검문소 운영',i:'🛂',a:'차량 검문',d:'수배 차량·대포차·불법 무기·마약 검문'}};
function cpResolve(c){const cp=c.cpRef;if(!cp)return;const st=cp.st,ty=cp.type||'dui',nm=cp.auto?cp.nm+' 단속조':'무무 1호';st.checked=(st.checked||0)+1;let hit=null,fine=0,arr=0,tow=0;
 if(!c.drv)c.drv=genDriver(distAt(c.x,c.y),c);
 if(ty==='dui'){const b2=c.drv.bac||0;if(b2>=.03){hit=`음주 ${b2.toFixed(3)}% — ${b2>=.08?'면허취소':'면허정지'}`;fine=b2>=.08?150:80;tow=1;if(b2>=.08)st.rev=(st.rev||0)+1;else st.susp=(st.susp||0)+1;S().field.dui=(S().field.dui||0)+1}}
 else if(ty==='speed'){const v=c.spdV||0,ov=v-60;if(ov>0){fine=ov>60?120:ov>40?90:ov>20?60:30;hit=`과속 ${v}km/h (제한 60, +${ov}) — 범칙금 ${fine/10}만 원·벌점 ${ov>40?30:ov>20?15:0}점`;st.spd=(st.spd||0)+1;S().field.tickets=(S().field.tickets||0)+1}}
 else if(ty==='lic'){const r=Math.random();if(r<.03){hit='무면허 운전 — 현행범 입건·차량 견인';arr=1;tow=1;fine=30}else if(r<.07){hit='면허정지 기간 중 운전 — 입건';arr=1;fine=30}else if(r<.18){hit='안전띠 미착용 — 범칙금 3만 원';fine=30}else if(r<.22){hit='면허증 미소지 — 경고 (본인 확인 완료)'}if(hit)st.lic=(st.lic||0)+1}
 else if(ty==='gate'){const r=Math.random(),W=(FS.wanted||[]);if(W.length&&r<.15){const w=W.shift();hit=`지명수배자 ${w.name} 검거!`;arr=1;FS.score+=12}else if(r<.04){hit='트렁크에서 불법 무기·마약 발견 — 현행범 체포';arr=1;FS.score+=8}else if(r<.1){hit='대포차(무적 차량) 적발 — 차량 압수';tow=1;fine=50}else if(r<.13){hit='도난 차량 번호판 일치 — 운전자 체포';arr=1;tow=1}if(hit)st.gate=(st.gate||0)+1}
 if(hit){FS.score+=3+arr*4;if(fine)earnF('fine',fine);if(arr){S().field.arrests++;M.sfx('cuff')}else M.sfx('beep');ftoast(`${CPT[ty].i} ${cp.auto?cp.nm+': ':''}${hit}`,'good');if(arr&&Math.random()<.7)radio(`${nm}, ${hit}`,'good');st.hit=(st.hit||0)+1;if(tow){c.dead=1;return}}
 else if(!cp.auto)ftoast(`${CPT[ty].i} ${c.model} ${c.plate} — 이상 없음, 통과`);
 c.state='drive';c.cpDone=cp.id;c.spd=6}
// ===== night patrol ambient incidents: drunks and street disturbances =====
function nightEv(dt){const h=((S().min||0)%1440)/60,night=h>=21||h<4,N=FS.nev||(FS.nev={t:25,list:[]});N.list=N.list.filter(e=>!e.done);
 if(night&&!FS.inside&&!FS.dis&&!FS.raid){N.t-=dt;if(N.t<=0&&N.list.length<2){N.t=rnd(40,75);const q={bx:clamp(Math.floor(PL.x/BW)+ri(-1,1),0,NB-1),by:clamp(Math.floor(PL.y/BW)+ri(-1,1),0,NB-1),t:rnd(0,960),sp:1,ox:0,oy:0};ringPos(q);if(Math.hypot(q.x-PL.x,q.y-PL.y)>60&&!solid(q.x,q.y)){const k=Math.random()<.55?'drunk':'brawl',e={k,x0:q.x,y0:q.y,t:0,ps:[]};
   if(k==='drunk'){const p=spawnPed('ped',q.x,q.y);p.col=pick(['#5a5d66','#7a3a3a','#3a4a6a']);p.emoB='🍺';p.nev=1;e.ps.push(p);radio(`상황실: ${dname(distAt(q.x,q.y))} 인도에 만취자가 비틀거린다는 신고. 보호 조치 바람.`,'warn','무무 1호, 확인하겠습니다.')}
   else{for(let i=0;i<3;i++){const p=spawnPed('ped',q.x+(i-1)*9,q.y+(i%2?5:-5));p.col=pick(SHIRTS);p.emoB=i===1?'🗯':'💢';p.nev=1;e.ps.push(p)}radio(`상황실: ${dname(distAt(q.x,q.y))} 술집 앞 고성·시비 소란 신고. 출동 바람.`,'warn','무무 1호, 출동합니다.')}
   FS.target=FS.target||{x:q.x,y:q.y,nev:1,label:k==='drunk'?'만취자 보호':'소란 현장'};N.list.push(e)}}}
 for(const e of N.list){e.t+=dt;
  if(e.k==='drunk'){const p=e.ps[0];if(!e.ok){if(!p.down){p.x=e.x0+Math.sin(e.t*.6)*16;p.y=e.y0+Math.sin(e.t*1.7)*3.5;p.ang=Math.sin(e.t*2.3)*.6+(Math.cos(e.t*.6)>0?Math.PI/2:-Math.PI/2);p.ph+=dt*3;if(e.t>22&&Math.random()<dt*.15){p.down=9999;p.emoB='💤'}}}}
  else if(!e.ok){e.ps.forEach((p,i)=>{p.ang=Math.atan2(e.x0-p.x,-(e.y0-p.y));p.ph+=dt*(i===1?6:4);if(((e.t*1.3+i)|0)%2)p.emoB=['💢','🗯','🍺'][(i+((e.t|0)))%3]})}
  if(!e.ok&&!PL.car&&Math.hypot(PL.x-e.x0,PL.y-e.y0)<46){e.ok=1;e.okT=e.t;FS.score+=e.k==='drunk'?3:4;M.sfx('coin');try{emo(e.k==='drunk'?'🤝':'✋',e.k==='drunk'?'보호 조치!':'소란 해산!')}catch(_){}
   if(e.k==='drunk'){const p=e.ps[0];p.down=0;p.emoB='🙇';ftoast(pick(['🍺 만취자 보호 — 가족에게 연락해 귀가 조치','🍺 만취자 보호 — 택시 태워 귀가 안내','🍺 길에 누운 만취자 깨워 안전한 곳으로 이동']),'good')}
   else{e.ps.forEach(p=>p.emoB='🙇');ftoast(pick(['🗣 소란 중재 — 양측 분리 후 화해, 귀가 조치','🗣 고성방가 경고 — 해산 조치 완료','🗣 시비 중재 — 처벌 불원, 귀가 조치']),'good')}
   if(FS.target&&FS.target.nev)FS.target=null}
  if(e.ok&&e.t-e.okT>3){e.ps.forEach(p=>p.gone=1);e.done=1}
  if(!e.ok&&e.t>160){e.ps.forEach(p=>p.gone=1);e.done=1;if(FS.target&&FS.target.nev)FS.target=null}}}
function cpsUpdate(dt){if(FS.cctvTrack>FS.t){const su=FS.suspect||FS.footSus;if(su){FS.target={x:su.x,y:su.y,label:'CCTV 추적 용의자'};if(FS.t>(FS.cctvBl||0)){FS.cctvBl=FS.t+3;FS.cctvSee={x:su.x,y:su.y,t:FS.t}}}}
 const L=FS.cps||[];
 for(const c of FS.cars){if(c.state!=='check'||!c.cpRef)continue;const cp=c.cpRef;if(!cp.auto&&(cp.type||'dui')==='dui')continue;c.cpT=(c.cpT||0)+dt;if(c.cpT<(cp.auto?3.5:5))continue;cpResolve(c)}
 if(!L.length)return;
 for(const cp of L){cp.ofs=cp.ofs||[];if(cp.ofs.length<2){const [x,y]=cpCenter(cp),v=cp.axis==='v';for(let i=cp.ofs.length;i<2;i++){const o=mkOfc(v?x+(i?52:-52):x+(i?-30:30),v?y+(i?-30:30):y+(i?52:-52),'crew','#c8e04a');o.x=v?x+(i?52:-52):x+(i?-30:30);o.y=v?y+(i?-30:30):y+(i?52:-52);o.ang=v?(i?-Math.PI/2:Math.PI/2):(i?0:Math.PI);cp.ofs.push(o)}}}}
function drawCps(){for(const cp of FS.cps||[]){const v=cp.axis==='v';for(let i=-5;i<=5;i++){const wx=v?cp.road*BW+80+(i%2?8:-8):cp.pos-60+i*8,wy=v?cp.pos-60+i*8:cp.road*BW+80+(i%2?8:-8);const x=Math.round(wx-vx0),y=Math.round(wy-vy0);b.fillStyle='#ff7a1a';b.fillRect(x-1,y-2,3,4);b.fillStyle='#fff';b.fillRect(x-1,y-1,3,1)}
 const [cx,cy]=cpCenter(cp),x=Math.round(cx-vx0),y=Math.round(cy-vy0)-30;b.font='bold 9px sans-serif';b.textAlign='center';b.lineWidth=3;b.strokeStyle='#0b0d14';const t=`${CPT[cp.type||'dui'].i} ${cp.nm} (${cp.st.hit||((cp.st.rev||0)+(cp.st.susp||0))}/${cp.st.checked||0})`;b.strokeText(t,x,y);b.fillStyle='#ffd23a';b.fillText(t,x,y)}}

function cpTypeMenu(v2,pre){FS.proc={kind:'cptype',v2};show(`<h3 class="dh">🚧 단속 종류 선택</h3><p class="mut">${pre}${dname(distAt(PL.x,PL.y))} — 어떤 단속을 운영할까요?</p><div class="lst">${Object.entries(CPT).map(([k,t])=>opt('cpt_'+k,`${t.i} ${t.n}`,t.d)).join('')}${opt('close','취소')}</div>`)}
function cpTypeFx(v){const P=FS.proc;FS.proc=null;M.RT.lock=false;M.closeModal();const ty=v.slice(4),t=CPT[ty];FS.cp={id:++FS.cid,...P.v2,st:{},type:ty};M.sfx('coin');me(`${dname(distAt(PL.x,PL.y))} ${t.n} 개시.`);ftoast(`${t.i} ${t.n} 지점 설치! ${ty==='speed'?'과속 차량만 정차시킵니다':'양방향 차량이 멈춥니다'}`,'good')}
// ===== CCTV everywhere =====
function cctvLog(t){(FS.cctvL=FS.cctvL||[]).push([Math.floor((S().min||0)/60)+':'+String((S().min||0)%60).padStart(2,'0'),t]);if(FS.cctvL.length>12)FS.cctvL.shift()}
function drawCCTV(){const n=M.dark?M.dark():0;for(let j=0;j<=NB;j++)for(let i=0;i<=NB;i++){const wx=i*BW+172,wy=j*BW+172,x=Math.round(wx-vx0),y=Math.round(wy-vy0);if(x<-20||y<-40||x>3000||y>3000)continue;if(x>b.canvas.width+20||y>b.canvas.height+40)continue;
 b.fillStyle='#3a3d44';b.fillRect(x,y-18,2,18);b.fillStyle='#d8dde6';b.fillRect(x-4,y-20,7,4);b.fillStyle='#1a1c22';b.fillRect(x-5,y-19,2,2);if(Math.sin(FS.t*4+i+j)>0){b.fillStyle='#ff3030';b.fillRect(x+2,y-19,1,1);if(n>.2){b.fillStyle='rgba(255,40,40,.3)';b.fillRect(x+1,y-20,3,3)}}}
 const v=FS.cctvSee;if(v&&FS.t-v.t<6){const x=Math.round(v.x-vx0),y=Math.round(v.y-vy0);b.strokeStyle=`rgba(255,60,60,${.9-(FS.t-v.t)/7})`;b.lineWidth=2;b.strokeRect(x-14,y-22,28,28);b.font='bold 8px sans-serif';b.textAlign='center';b.fillStyle='#ff6a6a';b.fillText('📹 CCTV',x,y-25)}}
function cctvPanel(){FS.proc={kind:'cctv'};const L=(FS.cctvL||[]).slice().reverse(),su=FS.suspect||FS.footSus;
 show(`<h3 class="dh">📹 CCTV 통합관제센터</h3><p class="mut">시내 교차로 ${(NB+1)*(NB+1)}곳 · 건물 내부 CCTV 연동 · 24시간 녹화</p>
 <div class="lst">${su?opt('cc_track','🎯 도주 용의자 실시간 추적','관제 요원이 화면으로 따라가며 위치를 지도에 표시'):''}${opt('cc_scan','🔍 수배자 얼굴인식 검색','지명수배자 '+(FS.wanted||[]).length+'명 — CCTV 영상에서 은신처 단서 찾기')}${opt('cc_close','닫기','')}</div>
 ${L.length?`<div class="clue" style="font-size:12px"><b>최근 포착 기록</b><br>${L.map(l=>`${l[0]} · ${esc(l[1])}`).join('<br>')}</div>`:'<p class="mut">아직 포착 기록이 없습니다.</p>'}`)}
function cctvFx(v){FS.proc=null;M.RT.lock=false;M.closeModal();
 if(v==='cc_track'){const su=FS.suspect||FS.footSus;if(!su)return;FS.cctvTrack=FS.t+60;FS.target={x:su.x,y:su.y,label:'CCTV 추적 용의자'};FS.cctvSee={x:su.x,y:su.y,t:FS.t};radio('CCTV 통합관제센터, 용의자 화면 추적 개시. 1분간 위치 실시간 공유.','good');ftoast('🎯 60초간 용의자 위치가 지도에 실시간 표시됩니다','good')}
 else if(v==='cc_scan'){const w=(FS.wanted||[]).find(w=>!w.known);if(!w){ftoast('새로운 단서가 없습니다','warn');return}if(Math.random()<.6){w.known=1;(FS.hot=FS.hot||[]).push({type:'fug',x:w.x,y:w.y,t:FS.t,who:w});cctvLog(`얼굴인식 일치: ${w.name}`);ftoast(`📹 얼굴인식 일치! 수배자 ${w.name} 은신처 ${dname(distAt(w.x,w.y))} — 지도 🎯`,'good');M.sfx('win')}else ftoast('일치하는 얼굴 없음 — 잠시 후 다시 검색','warn')}}

// ===== Specialized unit dispatch: detectives, narcotics, KCSI, etc. =====
const UNITS={det:{n:'형사팀 (강력계)',i:'🕵',col:'#2b2e36',crew:3,cd:90,d:'살인·강도·폭행 현장 수사, 용의자 추적·검거'},drug:{n:'마약수사대',i:'💊',col:'#3a3240',crew:3,cd:120,d:'유흥가·클럽 잠복, 마약 거래 적발'},csi:{n:'과학수사대 (KCSI)',i:'🔬',col:'#e8ecf2',crew:2,cd:90,d:'현장 감식 — 지문·DNA·족적 채취, 증거 확보'},traffic:{n:'교통조사계',i:'🚗',col:'#f2f4f8',crew:2,cd:60,d:'교통사고 조사·뺑소니 추적'},youth:{n:'여성청소년수사팀',i:'👧',col:'#3a4a6a',crew:2,cd:90,d:'실종·가정폭력·학교폭력·스토킹 대응'},cyber:{n:'사이버수사팀',i:'💻',col:'#2a3a4a',crew:2,cd:120,d:'보이스피싱·사기·디지털 증거 분석'}};
function unitMenu(){FS.proc={kind:'unit'};FS.units=(FS.units||[]).filter(u=>!u.done);const cd=FS.unitCd||{};
 show(`<h3 class="dh">🚓 전문 부서 출동 지시</h3><p class="mut">부서를 고르면 어디로 보낼지 정합니다 · 출동 중 ${FS.units.length}/3팀</p><div class="lst">${Object.entries(UNITS).map(([k,u])=>{const w=Math.ceil((cd[k]||0)-FS.t);const busy=FS.units.some(q=>q.k===k);return opt('un_'+k,`${u.i} ${u.n}${busy?' — 출동 중':w>0?` — 대기 ${w}초`:''}`,u.d)}).join('')}${opt('close','닫기')}</div>`)}
function unitTargets(k){FS.proc={kind:'unit',k};const T=[];const m=FS.mi;if(m)T.push(['m',`${MIT[m.type].icon} 진행 중 수사 현장 — ${MIT[m.type].n}`,m.x,m.y]);
 for(const c of FS.calls.filter(c=>c.type!=='bolo').slice(-4))T.push(['c'+FS.calls.indexOf(c),`📞 신고 현장 — ${esc(c.title||c.type)} (${dname(distAt(c.x,c.y))})`,c.x,c.y]);
 for(const h of (FS.hot||[]).slice(0,3))T.push(['h'+FS.hot.indexOf(h),`⚠ 문제 장소 — ${MIT[h.type].n}`,h.x,h.y]);
 if(FS.extort)T.push(['e','🕴 보호비 갈취 현장',FS.extort.x,FS.extort.y]);
 FS.unitT=T;show(`<h3 class="dh">${UNITS[k].i} ${UNITS[k].n} — 출동지 지정</h3><div class="lst">${T.map((t,i)=>opt('ut_'+i,t[1],`${(Math.hypot(t[2]-PL.x,t[3]-PL.y)/400).toFixed(1)}km`)).join('')}${opt('ut_me','📍 내 위치로','')}${opt('ut_tap','🗺 지도에서 지점 탭','')}${opt('close','취소')}</div>`)}
function unitFx(v){const P=FS.proc;FS.proc=null;M.RT.lock=false;M.closeModal();
 if(v.startsWith('un_')){const k=v.slice(3);if((FS.units||[]).filter(u=>!u.done).length>=3){ftoast('동시에 3팀까지 출동할 수 있습니다','warn');return}if((FS.units||[]).some(u=>u.k===k&&!u.done)){ftoast('이미 출동 중인 부서입니다','warn');return}const w=(FS.unitCd||{})[k]||0;if(w>FS.t){ftoast(`재출동 대기 ${Math.ceil(w-FS.t)}초`,'warn');return}later(.2,()=>unitTargets(k));return}
 const k=P.k;if(v==='ut_me')return unitSend(k,PL.x,PL.y,'현장');if(v==='ut_tap'){FS.sqPick=1;FS.sqPick2='unit:'+k;ftoast('🗺 출동시킬 지점을 지도에서 탭하세요','good');return}
 const t=FS.unitT[+v.slice(3)];if(t)unitSend(k,t[2],t[3],t[1],t[0])}
function unitSend(k,x,y,label,tk){const U=UNITS[k];let sx,sy;{const a=Math.round((STN.x-80)/BW)+1,b2=Math.round((STN.y-80)/BW)+1;sx=a*BW+80;sy=b2*BW+80}
 const pts=drivePath(sx,sy,x,y);if(!pts||!pts.length){ftoast('출동 경로를 찾지 못했습니다','warn');return}
 const c=mkCar({x:sx,y:sy,ang:0,kind:'police',col:U.col,model:U.n+' 차량',plate:`경찰 ${ri(10,99)}-${ri(10,99)}`,state:'sup',spd:0});c.pts=pts;c.siren=true;c.dest=1;c.arr=0;c.l=24;if(k==='csi')c.vt='kcsi';
 const u={k,c,x,y,tk:tk||'',label,ofs:[],t:0,done:0};c.unit=u;FS.cars.push(c);(FS.units=FS.units||[]).push(u);(FS.unitCd=FS.unitCd||{})[k]=FS.t+U.cd;
 M.sfx('radio');radio(`상황실에서 ${U.n}, ${label.replace(/<[^>]+>/g,'')} 출동 바람.`,'warn',`${U.n}, 출동한다. 도착까지 약 ${Math.max(1,Math.round(Math.hypot(sx-x,sy-y)/400))}분.`);ftoast(`${U.i} ${U.n} 출동!`,'good')}
function unitArrive(c){const u=c.unit;c.siren=false;c.state='parked';const U=UNITS[u.k];for(let i=0;i<U.crew;i++){const o=mkOfc(c.x+(i-1)*10,c.y+12,'unit');o.post=u.k==='csi'?'csi':u.k==='youth'?'women':u.k==='det'||u.k==='drug'?'crime':'cyber';o._L=null;o.name=U.n.split(' ')[0]+' '+o.name.split(' ')[0];u.ofs.push(o)}
 radio(`${U.n}, 현장 도착. 작업 개시.`,'good');ftoast(`${U.i} ${U.n} 현장 도착 — 작업 중`,'good')}
function unitsUpdate(dt){for(const u of FS.units||[]){if(u.done||!u.c.arr||u.res)continue;u.t+=dt;
  for(const o of u.ofs){o.wt=(o.wt||0)-dt;if(o.wt<=0||!o.wp){o.wt=rnd(3,6);let n=0;do{o.wp=[u.x+rnd(-60,60),u.y+rnd(-60,60)];n++}while(solid(o.wp[0],o.wp[1])&&n<10)}const dx=o.wp[0]-o.x,dy=o.wp[1]-o.y,d=Math.hypot(dx,dy);if(d>3){const st=Math.min(d,40*dt);const nx=o.x+dx/d*st,ny=o.y+dy/d*st;if(!solid(nx,ny)){o.x=nx;o.y=ny}o.ang=Math.atan2(dx,-dy);o.mv=1}else o.mv=0}
  if(u.t>(u.k==='csi'?22:30)){u.res=1;unitResult(u)}}
 FS.units=(FS.units||[]).filter(u=>!u.done)}
function unitResult(u){const U=UNITS[u.k],m=FS.mi,near=FS.calls.find(c=>c.type!=='bolo'&&Math.hypot(c.x-u.x,c.y-u.y)<160);let msg='',sc=3;
 if(m&&Math.hypot(m.x-u.x,m.y-u.y)<200&&m.phase==='recon'&&['det','drug','csi','cyber'].includes(u.k)){miEv(m,u.k==='csi'?2:1);msg=`${MIT[m.type].n} 증거 확보 (${m.ev}/4)`;sc=6}
 else if(u.k==='csi'&&near){near.csiDone=1;msg=pick(['지문 3점·족적 채취 — 용의자 특정 단서','DNA 시료 확보 — 국과수 감정 의뢰','혈흔 패턴 분석 — 범행 경위 재구성']);sc=8;FS.score+=4}
 else if(u.k==='det'&&near){msg=pick(['목격자 2명 진술 확보, 용의자 인상착의 수배','주변 CCTV 분석으로 도주 경로 확인']);sc=6;if(Math.random()<.35){msg+=' → 용의자 검거!';S().field.arrests++;sc+=8;M.sfx('cuff')}}
 else if(u.k==='drug'){const dd=distAt(u.x,u.y);const p=dd==='night'?.55:dd==='comm'?.3:.12;if(Math.random()<p){msg=`잠복 끝에 마약 거래 현장 적발 — ${ri(2,4)}명 검거, 필로폰 압수`;S().field.arrests+=2;earnF('fine',ri(150,300));sc=12;M.sfx('cuff')}else msg='잠복 결과 특이사항 없음 — 첩보 계속 수집'}
 else if(u.k==='traffic'&&near){msg='사고 현장 스키드마크·블랙박스 분석 — 과실 비율 산정 완료';sc=6}
 else if(u.k==='youth'){if(FS.miss){msg='실종자 주변 탐문 — 목격 정보 확보, 수색 범위 축소';sc=8}else msg=pick(['학교·공원 주변 위기 청소년 상담 연계','가정폭력 재발 우려 가정 모니터링 완료','스토킹 피해자 안전조치 점검']);sc=Math.max(sc,5)}
 else if(u.k==='cyber'){msg=pick(['보이스피싱 계좌 3개 지급정지 요청 — 피해 확산 차단','중고거래 사기 IP 추적 — 피의자 특정','디지털 포렌식 — 삭제 메시지 복원']);sc=6}
 else if(u.tk&&u.tk[0]==='h'){const h=FS.hot[+u.tk.slice(1)];if(h&&!FS.mi){if(miStart(h.type,h)){FS.hot=FS.hot.filter(q=>q!==h);FS.mi.phase='recon';miEv(FS.mi,1);msg='문제 장소 사전 조사 — 수사 착수, 증거 1건 확보'}}else msg='현장 확인 — 특이사항 없음'}
 else msg='현장 지원 완료 — 특이사항 없음';
 FS.score+=sc;earnF('tax',sc*10);radio(`${U.n}, ${msg}. 작업 종료, 복귀한다.`,'good');ftoast(`${U.i} ${U.n}: ${msg} (+${sc})`,'good');
 later(3,()=>{u.ofs=[];const c=u.c;let hx,hy;{const a=Math.round((STN.x-80)/BW)+1,b2=Math.round((STN.y-80)/BW)+1;hx=a*BW+80;hy=b2*BW+80}const pts=drivePath(c.x,c.y,hx,hy);if(pts&&pts.length){c.pts=pts;c.state='sup';c.arr=0;c.home=1;c.unit=null}else c.dead=1;u.done=1})}
function riotUpdate(r,dt){const L=r.sh;if(!L)return;riotLineMove(r,dt);riotWeaponUpdate(r,dt);L.hit=Math.max(0,L.hit-dt);
 const nF=Math.max(2,L.men.filter(m=>!m.rank).length),nB=Math.max(2,L.men.filter(m=>m.rank).length),spF=(L.x2-L.x1)/(nF-1),spB=(L.x2-L.x1-40)/(nB-1);
 L.men.forEach(m=>{const tx=m.rank?L.x1+20+m.i*spB:L.x1+m.i*spF,ty=L.y-(m.rank?L.face*12:0),d=Math.hypot(tx-m.x,ty-m.y);if(d>1){const k=Math.min(1,dt*60/d);m.x+=(tx-m.x)*k;m.y+=(ty-m.y)*k;m.ph+=dt*8}m.mv=d>1});
 if(L.push){L.y+=L.face*7*dt;}
 const far=r.by*BW+(L.face>0?110:-14);
 for(const p of FS.peds){if(p.kind!=='protest'||p.gone)continue;if(p.x<L.x1-8||p.x>L.x2+8)continue;
  const rel=(p.y-L.y)*L.face;if(rel<12){p.y=L.y+L.face*12;if(L.push)p.home=[p.home[0],p.y+L.face*30]}
  if(L.push&&(p.y-far)*L.face>0){p.leave=(p.leave||0)+dt;if(p.leave>1.5)p.gone=1}
  if(p.violent&&!L.push&&rel<18){p.hitT=(p.hitT||0)-dt;if(p.hitT<=0){p.hitT=rnd(1.2,2.4);L.hit=.25;L.hp=Math.max(0,L.hp-3);M.sfx('thud');r.tension=Math.min(100,r.tension+2);r.shieldHits=(r.shieldHits||0)+1}}}
 if(r.gapOpen){for(const p of FS.peds){if(p.kind!=='protest'||p.gone||p.violent)continue;if(Math.random()<dt*.06*(1-r.tension/140)){p.gone=1;r.leftGap=(r.leftGap||0)+1}}}
 if(r.talkT>0)r.talkT-=dt;
 if(L.push&&!FS.peds.some(p=>p.kind==='protest'&&!p.gone)){L.push=0;rallyEnd(r,'방패 대열이 천천히 전진해 참가자들을 인도로 이동시켰습니다. 부상자 없이 해산 완료.')}}
function drawRiot(r){const L=r.sh;if(!L)return;drawRiotFx(r);const sh=L.hit>0?(Math.random()-.5)*2:0;
 for(const m of L.men){const [x,y]=[m.x-vx0+sh,m.y-vy0];chib({k:'patrol',s:'#efc39f',h:'#222',f:false,u:'#1e2f5c'},m.x+sh,m.y,L.face>0?Math.PI:0,m.mv,m.ph);
  b.fillStyle='#e8ecf2';b.fillRect(Math.round(x-4),Math.round(y-18),9,4);b.fillStyle='#1b2340';b.fillRect(Math.round(x-4),Math.round(y-15),9,1);
  if(!m.rank){const sx=Math.round(x-6),sy=Math.round(y-12+(L.face>0?2:0));b.fillStyle='rgba(190,215,240,.72)';b.fillRect(sx,sy,13,15);b.strokeStyle='#5f7390';b.lineWidth=1;b.strokeRect(sx+.5,sy+.5,12,14);b.fillStyle='rgba(255,255,255,.75)';b.fillRect(sx+2,sy+2,1,10);b.fillStyle='#1e2f5c';b.fillRect(sx+3,sy+6,7,2)}
  else{b.fillStyle='#f5c518';b.fillRect(Math.round(x-4),Math.round(y-8),9,1)}}
 if(L.push){const [a,c]=[L.x1-vx0,L.y-vy0];b.fillStyle='rgba(245,197,24,.85)';b.fillRect(Math.round(a),Math.round(c+L.face*-22),L.x2-L.x1,1)}}
function rallyMenu(r){FS.proc={kind:'rally',r,step:'menu'};
 show(`<h3 class="dh">집회·시위 관리</h3><p class="mut">${esc(r.topic)} · 긴장도 ${Math.round(r.tension)}% · 남은 ${Math.max(0,Math.round(r.dur-r.t))}초</p>
 <div class="clue" style="font-size:13px">질서유지선 ${r.line[0]+r.line[1]}/2 · 대화 ${r.talk?'완료':'안 함'} · 기동대 ${r.riot?'배치':'미배치'} · 진행 단계: ${r.step?DSTEP[r.step]:'없음'}</div>
 <div class="lst">${r.riot?'':opt('riot','기동대 배치 요청','방패조·체포조·채증조 — 직접 해산에 필요')}${r.sh?(r.sh.push?opt('hold','방패 대열 정지 — 방어 유지',''):opt('push','방패 대열 전진 — 밀어내기','3차 해산명령 이후에만 적법')):''}${r.sh?opt('water',r.wc&&r.wc.t>0?'💦 물대포 발사 중…':'💦 살수차 물대포 발사','해산명령 3회 이후 + 폭력 발생 시에만 적법 · 직사 금지'):''}${r.sh?opt('gas',(r.gasN||0)?`💨 최루탄 추가 발사 (${r.gasN}발 사용)`:'💨 최루탄(가스) 발사','기동대 방독면 착용 · 폭력 시위에만 · 시민 피해 위험'):''}${r.sh&&FS.peds.some(p=>p.violent&&!p.gone)?opt('grab','체포조 투입 — 폭력 행위자 검거','채증된 대상만 적법'):''}${[1,2,3,4,5,6].map(k=>opt('d'+k,'방송: '+DSTEP[k],k===r.step+1?'다음 순서':'')).join('')}${opt('close','닫기')}</div>`)}
function rallyFx(v){const P=FS.proc,r=P.r;
 if(v==='close'){FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P.step==='talk'){r.talk=1;if(v==='t1'){r.tension=Math.max(0,r.tension-35);r.pts.push(['요구사항 경청·안전 협조 요청',8])}else if(v==='t2'){r.tension=Math.min(100,r.tension+25);r.pts.push(['위협적인 경고로 긴장 고조',-12])}else{r.tension=Math.max(0,r.tension-15);r.pts.push(['행진 경로·시간 안내',5])}FS.proc=null;M.RT.lock=false;M.closeModal();ftoast(`긴장도 ${Math.round(r.tension)}%`,v==='t2'?'bad':'good');return}
 if(P.step==='vio'){const p=P.p;if(v==='ev'){p.ev=1;r.ev++;M.sfx('shutter');FS.flash=.18;r.pts.push(['폭력 행위 채증',6]);ftoast('채증 완료 — 이제 체포할 수 있어요','good')}else if(v==='arr'){if(!p.ev)r.pts.push(['채증 없이 체포',-6]);M.sfx('cuff');p.gone=1;r.arr++;r.pts.push(['폭력 행위자 현행범 체포 (미란다 고지)',12]);S().field.arrests++;r.tension=Math.max(0,r.tension-15);ftoast('폭력 행위자 연행','good')}FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(v==='riot'){riotDeploy(r);FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(v==='push'){FS.proc=null;M.RT.lock=false;M.closeModal();if(r.lawful||r.step<5){r.wrong++;r.pts.push(['해산명령 절차 없이 방패로 밀어내기',-25]);r.tension=Math.min(100,r.tension+30);ftoast(r.lawful?'신고된 평화 집회를 밀어낼 수 없습니다!':'3차 해산명령까지 마친 뒤에만 밀어낼 수 있어요','bad');return}
  r.sh.push=1;r.step=6;r.pts.push(['적법 절차(종결선언 요청→자진해산 요청→해산명령 3회→직접 해산) 준수',r.wrong?5:25]);M.radioSay('지금부터 직접 해산을 시작합니다. 안전에 유의해 인도로 이동하십시오.');ftoast('방패 대열 전진 — “밀지 말고 걸어서 밀착!”','warn');return}
 if(v==='water'||v==='gas'){FS.proc=null;M.RT.lock=false;M.closeModal();riotWeapon(r,v);return}
 if(v==='hold'){r.sh.push=0;FS.proc=null;M.RT.lock=false;M.closeModal();ftoast('방패 대열 정지','good');return}
 if(v==='grab'){FS.proc=null;M.RT.lock=false;M.closeModal();const vs=FS.peds.filter(p=>p.violent&&!p.gone);for(const p of vs){if(!p.ev)r.pts.push(['채증 없이 체포조 투입',-6]);p.gone=1;r.arr=(r.arr||0)+1;r.pts.push(['체포조 — 폭력 행위자 현행범 체포',10]);S().field.arrests++}r.tension=Math.max(0,r.tension-20);M.sfx('cuff');ftoast(`체포조가 ${vs.length}명 검거`,'good');return}
 if(v[0]==='d'){FS.proc=null;M.RT.lock=false;M.closeModal();rallyBroadcast(r,+v.slice(1));return}
}
/* ---------- 폭설 제설차 호위 ---------- */
function newPlow(){const c=spawnCiv(PL.x,PL.y,300,520);if(!c)return;c.kind='plow';c.col='#e8b020';c.model='제설차';c.plate='제설 01';c.vmax=42;c.l=28;c.siren=true;FS.plow={car:c,t:0,far:0};radio('상황실에서 무무 1호, 제설차 작업 구간 호위 바람. 후방에서 경광등 켜고 따라가 주기 바람.','warn','무무 1호, 호위하겠다.')}
function plowUpdate(dt){const P=FS.plow,c=P.car;if(c.dead){FS.plow=null;return}const d=Math.hypot(c.x-PL.x,c.y-PL.y);
 if(PL.car&&PL.car.siren&&d<95){P.t+=dt}if(d>650){P.far+=dt;if(P.far>40){radio('제설차 호위 중단. 다른 순찰차가 인계한다.','bad');c.kind='truck';c.siren=false;FS.plow=null;FS.score-=5;return}}else P.far=0;
 if(P.t>=35){FS.plow=null;c.siren=false;const s=S();earnF('tax',250);M.addXP(30);FS.score+=20;s.field.calls++;s.stats.solved++;s.today.solved++;me('제설 구간 호위 완료. 도로 통행 재개.');ftoast('제설차 호위 완료! 예산 +250 · 평가 +20','good');M.sfx('win')}}
function startFlee(c,fromCp){
 c.state='flee';c.wanted=1;if(!c.drv)c.drv=genDriver(distAt(c.x,c.y),c);
 if(fromCp){c.dir=(c.dir+2)%4;c.lane=laneOf(c.dir,Math.round((c.lane-80)/BW),c.sub);c.dec='';c.turn=-1;c.spd=30;if(FS.cp)FS.cp.st.fled++}
 FS.suspect=c;c.hp=100;c.slow=0;FS.lost=0;later(5,()=>{if(AS().backup&&callUnit())later(9,()=>{if(AS().backup)callUnit()})});
 radio(`무무 1호, ${c.model} 도주 차량 추격 중! 지원 바람!`,'bad','상황실 확인, 인근 순찰차 지원 출동.');
}
function pedAI(p,dt){
 if(p.down>0){p.down-=dt;return}
 if(p.lead)return pedFol(p,dt);
 if(p.kind==='thief')return thiefAI(p,dt);
 if(p.kind==='protest'){p.wt=(p.wt||0)-dt;if(p.wt<=0){p.wt=rnd(.8,2.5);p.ang=rnd(0,6.28)}const nx=p.x+Math.sin(p.ang)*7*dt,ny=p.y-Math.cos(p.ang)*7*dt;if(!solid(nx,ny)&&Math.abs(nx-p.home[0])<64&&Math.abs(ny-p.home[1])<70){p.x=nx;p.y=ny}else{p.ang=Math.atan2(p.home[0]-p.x,-(p.home[1]-p.y))+rnd(-.8,.8);p.wt=rnd(1,2.5)}p.ph+=dt*(p.violent?8:2);return}
 if(p.kind==='crowd'){p.wt=(p.wt||0)-dt;if(p.wt<=0){p.wt=rnd(1,4);p.ang=rnd(0,6.28);p.mv=Math.random()<.6}if(p.mv){const nx=p.x+Math.sin(p.ang)*12*dt,ny=p.y-Math.cos(p.ang)*12*dt,bx=p.home[0]*BW,by2=p.home[1]*BW;if(!solid(nx,ny)&&nx>bx+102&&nx<bx+250&&ny>by2+102&&ny<by2+250){p.x=nx;p.y=ny;p.ph+=dt*3}else{p.ang=Math.atan2(bx+176-p.x,-(by2+176-p.y))+rnd(-.7,.7);p.wt=rnd(1,3)}}return}
 if(p.fixed){p.ph+=dt*2;return}
 if(p.go){pedGo(p,dt);return}
 const car=PL.car;
 if(car){const d=Math.hypot(car.x-p.x,car.y-p.y),sp=Math.hypot(car.vx,car.vy);
  if(d<34&&sp>35){const nx=(p.x-car.x)/(d||1),ny=(p.y-car.y)/(d||1);p.ox+=nx*90*dt;p.oy+=ny*90*dt}
  if(d<8&&sp>45&&FS.t-FS.hit>2){FS.hit=FS.t;p.down=2.5;const dd=S().dist.find(z=>z.id===distAt(p.x,p.y));if(dd)dd.sat=clamp(dd.sat-.5,0,100);FS.score-=8;ftoast('시민과 부딪힐 뻔했어요! 현장 평가 −8','bad');M.sfx('thud')}}
 let hold=0;if(paOn(p.x,p.y,170)){hold=1;const cx=p.bx*BW+304,cy=p.by*BW+304,dd=Math.hypot(cx-p.x,cy-p.y)||1;if(Math.abs(p.ox)+Math.abs(p.oy)<22){p.ox+=(cx-p.x)/dd*45*dt;p.oy+=(cy-p.y)/dd*45*dt}p.look=Math.atan2(PL.car.x-p.x,-(PL.car.y-p.y))}
 if(!hold)for(const e of emList()){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<110){hold=1;const cx=p.bx*BW+304,cy=p.by*BW+304,dd=Math.hypot(cx-p.x,cy-p.y)||1;if(Math.abs(p.ox)+Math.abs(p.oy)<14){p.ox+=(cx-p.x)/dd*30*dt;p.oy+=(cy-p.y)/dd*30*dt}p.look=Math.atan2(e.x-p.x,-(e.y-p.y));break}}
 if(!hold){p.ox*=Math.pow(.4,dt);p.oy*=Math.pow(.4,dt);p.look=null}
 if(!hold){p.t+=p.sp*dt;p.ph+=dt*Math.abs(p.sp)/6}ringPos(p);if(hold&&p.look!=null)p.ang=p.look;else if(!hold)pedFree(p,dt);
}

/* ================= PLAYER ================= */
const keys=new Set();let joy={x:0,y:0};
function input(){let x=joy.x,y=joy.y;if(keys.has('ArrowLeft')||keys.has('a'))x-=1;if(keys.has('ArrowRight')||keys.has('d'))x+=1;if(keys.has('ArrowUp')||keys.has('w'))y-=1;if(keys.has('ArrowDown')||keys.has('s'))y+=1;const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}return [x,y]}
function carHits(c,x,y,a){if(c.vt==='heli')return false;const fx=Math.sin(a),fy=-Math.cos(a),rx2=Math.cos(a),ry2=Math.sin(a),hl=c.l/2-1,hw=c.w/2-1;
 for(const [u,w] of [[hl,hw],[hl,-hw],[-hl,hw],[-hl,-hw],[0,hw],[0,-hw]])if(solid(x+fx*u+rx2*w,y+fy*u+ry2*w))return true;return false}
function drive(c,dt,ix,iy){
 const a=c.ang,fx=Math.sin(a),fy=-Math.cos(a),rxa=Math.cos(a),rya=Math.sin(a);
 let v=c.vx*fx+c.vy*fy,lat=c.vx*rxa+c.vy*rya;const thr=-iy,wx=S().weather,VP=VTP[c.vt]||VTP.sedan,snow=wx==='눈'&&!(VP.snow&&Math.random()<.5),wet=wx==='비',MAX=(c.siren?240:195)*(snow?.8:1)*(c===PL.car&&c.vt!=='heli'?[1,1,1.1,1.18,1.28][S().vlv||1]:1)*(c===PL.car&&GR('car')?1.15:1)*(c===PL.car&&(S().items||{}).car?1.2:1)*VP.max;
 if(thr>.1){if(v<-5)v+=thr*320*dt;else v+=thr*(snow?105:150)*(c===PL.car&&GR('car')?1.15:1)*(c===PL.car&&(S().items||{}).car?1.2:1)*VP.acc*dt*(1-Math.max(0,v)/MAX*.55)}
 else if(thr<-.1){if(v>5)v+=thr*(snow?170:wet?260:330)*dt;else v+=thr*90*dt}
 else v-=Math.sign(v)*Math.min(Math.abs(v),50*dt);
 v=clamp(v,-70,MAX);
 if(VP.fly){c.alt=(c.alt||0)+((c===PL.car?72:0)-(c.alt||0))*Math.min(1,dt*1.6);if((c.alt||0)<20&&c===PL.car){v*=.9}}
 lat*=VP.fly?Math.pow(.05,dt):1;lat*=Math.pow(snow?(Math.abs(v)>90?.5:.15):wet?(Math.abs(v)>120?.25:.03):(Math.abs(v)>150?.1:.002),dt);
 const pa=c.ang;c.ang+=ix*2.7*VP.turn*(c===PL.car&&(SK().drive||0)>=70?1.1:1)*clamp(Math.abs(v)/70,0,1)*(v<0?-1:1)*dt;if(carHits(c,c.x,c.y,c.ang)){let fixed=false;for(const [ox,oy] of [[2,0],[-2,0],[0,2],[0,-2],[2,2],[-2,-2],[2,-2],[-2,2]])if(!carHits(c,c.x+ox,c.y+oy,c.ang)){c.x+=ox;c.y+=oy;fixed=true;break}if(!fixed)c.ang=pa}
 const nfx=Math.sin(c.ang),nfy=-Math.cos(c.ang),nrx=Math.cos(c.ang),nry=Math.sin(c.ang);
 c.vx=nfx*v+nrx*lat;c.vy=nfy*v+nry*lat;c.spd=v;c.lat=lat;c.thr=Math.max(0,thr);
 const nx=c.x+c.vx*dt,ny=c.y+c.vy*dt;
 if(!carHits(c,nx,ny,c.ang)){c.x=nx;c.y=ny}
 else{const sp=Math.hypot(c.vx,c.vy);if(!carHits(c,nx,c.y,c.ang)){c.x=nx;c.vy*=-.2}else if(!carHits(c,c.x,ny,c.ang)){c.y=ny;c.vx*=-.2}else{c.vx*=-.3;c.vy*=-.3}
  if(sp>60&&FS.t-FS.thud>.4){FS.thud=FS.t;M.sfx('thud')}}
 if(c===PL.car){const mv=Math.hypot(c.x-(c.ux??c.x),c.y-(c.uy??c.y));c.ux=c.x;c.uy=c.y;const want=Math.abs(thr)>.1||Math.abs(ix)>.1;
  if(want&&mv<.35*60*dt)c.stuckT=(c.stuckT||0)+dt;else if(mv>1)c.stuckT=0;
  if(c.stuckT>1.3||carHits(c,c.x,c.y,c.ang)&&(c.embT=(c.embT||0)+dt)>.6){c.stuckT=0;c.embT=0;unstickCar(c)}}
}
function carFree(c,x,y,a){if(carHits(c,x,y,a))return false;for(const o of FS.cars){if(o===c)continue;if(Math.hypot(o.x-x,o.y-y)<(c.l+o.l)/2*.62+4)return false}return true}
function unstickCar(c){const angs=[c.ang,0,Math.PI/2,Math.PI,-Math.PI/2];
 for(let r=6;r<=90;r+=6)for(let k=0;k<16;k++){const a=k*Math.PI/8,x=c.x+Math.cos(a)*r,y=c.y+Math.sin(a)*r;for(const an of angs)if(carFree(c,x,y,an)){c.x=x;c.y=y;c.ang=an;c.vx=c.vy=0;c.spd=0;if(c===PL.car){PL.x=x;PL.y=y}ftoast('차가 끼어서 빈 자리로 빼냈습니다','warn');return true}}
 const rr=nearRoad(c.x,c.y);for(const an of [rr[2],rr[2]+Math.PI])for(let d=0;d<200;d+=10)for(const sg of [1,-1]){const x=rr[0]+(an%Math.PI?sg*d:0),y=rr[1]+(an%Math.PI?0:sg*d);if(carFree(c,x,y,an)){c.x=x;c.y=y;c.ang=an;c.vx=c.vy=0;if(c===PL.car){PL.x=x;PL.y=y}ftoast('차가 끼어서 도로로 옮겼습니다','warn');return true}}
 return false}
function collide(){
 const dyn=[PL.car,FS.suspect&&FS.suspect.state==='flee'?FS.suspect:null].filter(Boolean);
 for(const d of dyn)for(const o of FS.cars){if(o===d)continue;const dx=o.x-d.x,dy=o.y-d.y,dist=Math.hypot(dx,dy),mn=(d.l+o.l)/2*.62+3;
  if(dist<mn&&dist>0){const nx=dx/dist,ny=dy/dist,ov=mn-dist;
   if(d===PL.car){d.x-=nx*ov;d.y-=ny*ov;if(carHits(d,d.x,d.y,d.ang)){d.x+=nx*ov;d.y+=ny*ov;if(o!==FS.suspect&&!carHits(o,o.x+nx*ov,o.y+ny*ov,o.ang)){o.x+=nx*ov;o.y+=ny*ov}}const imp=Math.max(0,d.vx*nx+d.vy*ny);d.vx-=nx*imp*1.3;d.vy-=ny*imp*1.3;
    if(o===FS.suspect){const sfx=Math.sin(o.ang),sfy=-Math.cos(o.ang),rx=-nx,ry=-ny,beh=rx*sfx+ry*sfy,lat=rx*sfy-ry*sfx,pv=Math.hypot(d.vx,d.vy);
     if(!o.pitT&&o.state==='flee'&&beh<.15&&beh>-.85&&Math.abs(lat)>.35&&pv>35&&Math.abs(o.spd)>20){o.pitT=1.4;o.pitD=lat>0?-1:1;M.sfx('skid');M.sfx('thud');FS.shake=4;
      const hi=pv>110;FS.pitN=(FS.pitN||0)+1;if(hi){FS.score-=6;karma(-2,'고속 PIT 기동 — 2차 사고 위험');ftoast('PIT 기동 성공 — 하지만 고속 충격은 위험! (-6)','warn')}else{FS.score+=8;ftoast('🚓 PIT 기동 성공! 도주 차량이 회전하며 멈춥니다 (+8)','good')}radio(`무무 1호, 도주 차량 측후면 충격 정지(PIT) 시도${hi?' — 고속 상황':''}.`,hi?'warn':'good')}
     o.hp-=imp*.45;o.spd*=.45;o.stopT=.5;if(imp>20)M.sfx('thud')}else if(o.state==='drive'){o.stopT=1.4;if(imp>40&&FS.t-FS.thud>.5){FS.thud=FS.t;M.sfx('thud');FS.score-=2;setTimeout(()=>M.sfx('horn'),350)}}}
   else{o.stopT=1;d.spd*=.7}}}
}
function nearest(list,max,fn){let best=null,bd=max;for(const o of list){if(fn&&!fn(o))continue;const d=Math.hypot(o.x-PL.x,o.y-PL.y);if(d<bd){bd=d;best=o}}return best}
function context(){
 if(FS.inside)return inCtx();
 if(PL.boat)return boatCtx();
 if(PL.car)return null;
 if(inStation(PL.x,PL.y)&&!FS.custody)return {t:'🏢 경찰서 안으로',f:()=>inEnter('station')};
 if(!PL.car&&Math.hypot(PL.x-JAIL.x,PL.y-JAIL.y)<30)return {t:'🏛 구치소 안으로',f:()=>inEnter('prison')};
 if(!PL.car){const fp=fighters().map(p=>[Math.hypot(p.x-PL.x,p.y-PL.y),p]).filter(q=>q[0]<22).sort((a,b2)=>a[0]-b2[0])[0];if(fp){const tz=(FS.tzCart??2)>0&&FS.t>(FS.tzCd||0)&&fp[1].stun<=0&&fp[1].fhp>fp[1].fmax*.5;return {t:tz?'⚡ 테이저 발사 (카트리지 '+(FS.tzCart??2)+')':'👊 제압 타격 (진압봉)',f:()=>{if(tz){if(FS.tzCart==null)FS.tzCart=(S().items||{}).taser?4:2;FS.tzCart--;FS.tzCd=FS.t+((S().items||{}).taser?3:6);brawlHit(fp[1],true)}else brawlHit(fp[1])}}}}
 {const still=!PL.car||Math.hypot(PL.car.vx,PL.car.vy)<5;const mt=missTasks().filter(o=>!o.far||still).map(o=>[o.far?30:Math.hypot(o.x-PL.x,o.y-PL.y),o]).filter(o=>o[0]<36).sort((a,b)=>a[0]-b[0])[0];if(mt)return {t:mt[1].t,f:mt[1].f}}
 {const dt0=disTasks().map(o=>[Math.hypot(o.x-PL.x,o.y-PL.y),o]).filter(o=>o[0]<36).sort((a,b)=>a[0]-b[0])[0];if(dt0)return {t:dt0[1].t,f:dt0[1].f}}
 {const ct=civTask();if(ct)return ct}
 {const lk=(FS.look||[]).filter(p=>Math.hypot(p.x-PL.x,p.y-PL.y)<40);if(lk.length>=2&&!PL.car&&!FS.proc)return {t:`🚧 구경꾼 통제 · 현장 보존 (${lk.length}명)`,f:()=>{for(const p of lk){p.lc.lookDone=1;p.look=0;later(rnd(.5,1.8),()=>{p.gone=1})}FS.look=FS.look.filter(p=>!lk.includes(p));FS.score+=2;M.radioSay('현장 보존 중입니다. 물러나 주세요. 촬영 자제 부탁드립니다.');ftoast('구경꾼 통제 — 현장 보존 (+2)','good')}}}
 {const ht=hotTasks().map(o=>[Math.hypot(o.x-PL.x,o.y-PL.y),o]).sort((a,b)=>a[0]-b[0])[0];if(ht)return {t:ht[1].t,f:ht[1].f}}
 {const mt2=miTasks().map(o=>[Math.hypot(o.x-PL.x,o.y-PL.y),o]).filter(o=>o[0]<36).sort((a,b)=>a[0]-b[0])[0];if(mt2)return {t:mt2[1].t,f:mt2[1].f}}
 if(FS.mi&&FS.mi.phase==='brief'&&!FS.proc)return {t:MIT[FS.mi.type].icon+' 중요사건 브리핑',f:miMenu};
 {const dp=drugNear();if(dp)return {t:dp.has?'🚨 현행범 체포 (마약)':'🚨 지금 체포 (거래 전)',f:()=>drugGrab(dp)}}
 if(FS.drugOp&&FS.drugOp.phase==='brief'&&!FS.proc)return {t:'💊 마약 작전 브리핑',f:drugBrief};
 {const g=GANG(),[hx,hy]=ghqPos();if(!PL.car&&Math.hypot(PL.x-hx,PL.y-hy)<60){if(FS.raid&&!FS.raid.done)return {t:'🕶 소탕 작전 지휘',f:raidMenu};if(g.ready)return {t:'🕶 흑룡파 소탕 작전 개시',f:raidStart}}}
 const sc=nearScene();if(sc){const r=sceneCtx(sc);if(r)return r}
 const ra=FS.rally;if(ra&&ra.state==='active'){
  const vp=nearest(FS.peds,20,o=>o.violent&&!o.gone);if(vp)return {t:vp.ev?'🚔 폭력 행위자 현행범 체포':'📸 폭력 행위 채증',f:()=>{if(!vp.ev){vp.ev=1;ra.ev=(ra.ev||0)+1;M.sfx('shutter');FS.flash=.18;ra.pts.push(['폭력 행위 채증',6]);ftoast('📸 채증 완료 — 한 번 더 누르면 체포','good')}else{M.sfx('cuff');vp.gone=1;ra.arr=(ra.arr||0)+1;ra.pts.push(['폭력 행위자 현행범 체포 (미란다 고지)',12]);S().field.arrests++;ra.tension=Math.max(0,ra.tension-15);M.radioSay('특수공무집행방해 현행범으로 체포합니다. 변호인을 선임할 수 있고 진술을 거부할 수 있습니다.');ftoast('🚔 폭력 행위자 연행','good')}}};
  if(ra.leader&&!ra.leader.gone&&Math.hypot(ra.leader.x-PL.x,ra.leader.y-PL.y)<24&&!ra.talk)return {t:'💬 주최자와 대화 — 경청·안전 협조',f:()=>{ra.talk=1;ra.tension=Math.max(0,ra.tension-30);ra.pts.push(['요구사항 경청·안전 협조 요청',8]);M.radioSay('말씀 잘 들었습니다. 안전하게 진행되도록 경찰이 돕겠습니다. 차도는 피해 주십시오.');ftoast(`💬 주최자와 대화 — 긴장도 ${Math.round(ra.tension)}%`,'good')}};
  for(let i=0;i<2;i++){const q=ra.lp[i];if(!ra.line[i]&&Math.hypot(q[0]-PL.x,q[1]-PL.y)<34)return {t:`질서유지선 설치 (${ra.line[0]+ra.line[1]}/2)`,f:()=>{ra.line[i]=1;(FS.barriers=FS.barriers||[]).push({x:q[0],y:q[1],axis:'h',rally:1});M.sfx('click');ftoast('질서유지선(폴리스라인) 설치','good')}}}
 }
 const fe=FS.fest;if(fe&&fe.state==='active'){
  if(fe.kid&&!fe.kidOk&&Math.hypot(fe.kid.x-PL.x,fe.kid.y-PL.y)<20)return {t:'미아 보호·보호자 인계',f:()=>{fe.kidOk=1;fe.kid.gone=1;fe.pts.push(['미아 보호자 인계',FS.mumuOn?20:15]);M.sfx(FS.mumuOn?'bark':'win');me('미아 보호자 인계 완료.');ftoast(FS.mumuOn?'무무가 아이를 달래 주었어요. 보호자 인계 완료':'보호자 인계 완료','good')}};
  for(let i=0;i<4;i++){const r=fe.roads[i];if(!fe.closed[i]&&Math.hypot(r[0]-PL.x,r[1]-PL.y)<40)return {t:`${['북','동','남','서'][i]}쪽 도로 통제 (${fe.closed.filter(Boolean).length}/4)`,f:()=>{fe.closed[i]=1;(FS.barriers=FS.barriers||[]).push({x:r[0],y:r[1],axis:r[2]});M.sfx('click');ftoast(`${['북','동','남','서'][i]}쪽 차량 통제 — 차들이 돌아갑니다`,'good')}}}
  if(Math.hypot(fe.hx-PL.x,fe.hy-PL.y)<34&&fe.cd<=0)return {t:'인파 분산 안내 (호루라기)',f:()=>{fe.hot=Math.max(0,fe.hot-45);fe.eased++;fe.cd=4;M.sfx('whistle');ftoast('“천천히 이동하세요! 이쪽 출구로 분산해 주세요!”','good')}};
 }
 const c=nearest(FS.cars,30,o=>o.state==='check'&&!o.crewOn);if(c){const ty=(c.cpRef&&c.cpRef.type)||'dui';if(ty!=='dui')return {t:CPT[ty].a,f:()=>cpResolve(c)};return {t:'음주 측정',f:()=>startDUI(c,'cp')}}
 const p=nearest(FS.cars,30,o=>o.state==='pulled');if(p)return {t:'검문',f:()=>startStop(p)};
 const s=nearest(FS.cars,32,o=>o.state==='caught');if(s)return {t:'체포',f:()=>startArrest(s)};
 const th=nearest(FS.peds,24,o=>o.kind==='thief'&&o.state==='caught');if(th)return {t:'체포',f:()=>startArrestPed(th)};
 if(!PL.car&&ACAD.some(a=>Math.hypot(a[0]-PL.x,a[1]-PL.y)<70))return {t:'🎯 훈련소 입장',f:()=>trMenu()};
 if(GR('taser')&&!PL.car&&FS.footSus&&FS.footSus.run&&Math.hypot(FS.footSus.x-PL.x,FS.footSus.y-PL.y)<((SK().shoot||0)>=70?58:45))return {t:'⚡ 테이저건',f:()=>taser(FS.footSus)};
 const mj=nearest(FS.calls,46,o=>o.maj);if(mj)return {t:'현장 조치',f:()=>majPanel(mj)};
 const k=nearest(FS.calls,30,o=>o.type!=='bolo'&&!o.scene&&!o.maj);if(k)return {t:'현장 조사',f:()=>startCall(k)};
 const pc=nearest(FS.cars,24,o=>o.kind==='police'&&o.state==='parked');if(pc)return {t:'탑승',f:()=>enter(pc)};
 if(!PL.car&&!FS.inside){const mc=marineCtx();if(mc)return mc;const tc=transitCtx();if(tc)return tc}
 if(!PL.car&&!FS.inside){const ip=nearest(FS.cars,26,o=>o.illegal&&!o.ticket);if(ip)return {t:'🅿 불법주차 단속',f:()=>parkPanel(ip)};
  const pd=nearest(FS.peds,20,o=>(o.kind==='ped'||o.kind==='child')&&!o.gone&&!o.talked);if(pd)return {t:'🗣 말 걸기 · 불심검문',f:()=>stopPed(pd)}}
 if(!PL.car&&!FS.footSus&&!fighters().length&&!FS.extort){const b=BLD.find(b=>PUBK[b.d]&&!['station','jail','swat','acad'].includes(b.kind)&&PL.x>b.x-12&&PL.x<b.x+b.w+12&&PL.y>b.y-12&&PL.y<b.y+b.h+14);if(b&&!(FS.mi&&FS.mi.phase==='op')&&!(FS.raid&&!FS.raid.done)){const k=pubKindOf(b);if(INMAP[k])return {t:`🚪 ${INMAP[k].n} 들어가기`,f:()=>inEnter(k)}}}
 return null;
}
function boardAny(){if(FS.inside)inExit();if(FS.proc){M.RT.lock=false;FS.proc=null;M.closeModal()}
 let pc=nearest(FS.cars,30,o=>o.kind==='police'&&o.state==='parked'&&!o.dead);if(pc)return enter(pc);
 pc=nearest(FS.cars,700,o=>o.kind==='police'&&o.state==='parked'&&!o.dead);
 if(pc){const a=pc.ang;PL.x=pc.x-Math.cos(a)*14;PL.y=pc.y-Math.sin(a)*14;ftoast('가장 가까운 순찰차로 달려가 탑승','good');return enter(pc)}
 const [rx,ry,ra]=nearRoad(PL.x,PL.y),c=mkCar({x:rx,y:ry,ang:ra,kind:'police',col:'#f2f4f8',model:'순찰차',plate:`경찰 ${ri(10,99)}-${ri(10,99)}`,state:'parked',spd:0});FS.cars.push(c);
 ftoast('예비 순찰차 배차 — 바로 탑승','good');radio('상황실, 무무 1호. 예비 순찰차 배차 바람.','warn','상황실 확인. 예비 차량 현위치 배차.');enter(c)}
function enter(c){if(!c||c.dead)return;PL.car=c;c.state='player';c.siren=false;M.sfx('door');if(FS.mumuOn)ftoast('무무도 함께 탔어요')}
function exitCar(){const c=PL.car;if(!c)return;if(Math.hypot(c.vx,c.vy)>25){ftoast('차를 먼저 세우세요','warn');return}if(c.vt==='heli'){if(solid(c.x,c.y)){const r=nearRoad(c.x,c.y);c.x=r[0];c.y=r[1]}c.alt=0;ftoast('🚁 헬기 착륙','good')}
 const a=c.ang,lx=c.x-Math.cos(a)*14,ly=c.y-Math.sin(a)*14;PL.x=solid(lx,ly)?c.x+Math.cos(a)*14:lx;PL.y=solid(lx,ly)?c.y+Math.sin(a)*14:ly;
 c.state='parked';c.vx=c.vy=0;c.spd=0;PL.car=null;MU.x=PL.x+6;MU.y=PL.y+6;M.sfx('door');
 const nearLot=Math.hypot(c.x-(PLOT.x+PLOT.w/2),c.y-(PLOT.y+PLOT.h/2))<260||Math.hypot(c.x-(STN.x+96),c.y-(STN.y+96))<220;
 if(nearLot&&c.kind==='police'&&PSPOT.length){const used=new Set(FS.cars.filter(o=>o!==c&&o.pspot!=null&&!o.dead&&o.state==='parked').map(o=>o.pspot));let bi=-1,bd=1e9;PSPOT.forEach((sp,i)=>{if(used.has(i))return;const d=Math.hypot(sp[0]-c.x,sp[1]-c.y);if(d<bd){bd=d;bi=i}});
  if(bi>=0){const [x,y,a]=PSPOT[bi];c.x=x;c.y=y;c.ang=a;c.pspot=bi;c.siren=false;PL.x=x+(a?-14:14);PL.y=y+(a?14:-14);if(solid(PL.x,PL.y)){PL.x=x;PL.y=y+(a?18:-18)}MU.x=PL.x+6;MU.y=PL.y+6;ftoast(`🅿 경찰서 주차장 ${bi+1}번 칸에 주차했습니다`,'good')}}}
function cpValid(){if(PL.car)return null;const tx=PL.x>>4,ty=PL.y>>4;if(tx<0||ty<0||tx>=MT||ty>=MT)return null;const vx=rx(tx),vy=rx(ty);
 if(vx<10&&vy>=10)return {axis:'v',road:Math.round((tx-vx)/BP),pos:PL.y};if(vy<10&&vx>=10)return {axis:'h',road:Math.round((ty-vy)/BP),pos:PL.x};return null}

/* ================= CALLS ================= */
function radio(m,k,reply){m=LOCR(m);reply=reply&&LOCR(reply);window.RLANG=RL();FS.msg.unshift(m);if(reply)FS.msg.unshift(reply);FS.msg=FS.msg.slice(0,8);ftoast('무전: '+m,k||'warn');window.RKIND=k;M.radioSay(m,reply?()=>setTimeout(()=>{M.radioSay(reply);ftoast('무전: '+reply)},250):null)}
function me(m){radio('무무 1호, '+m,'good','상황실 확인. 이상.')}
function blocksOf(d){const out=[];for(let by=0;by<NB;by++)for(let bx=0;bx<NB;bx++)if(DK[DMAP[by][bx]]===d)out.push([bx,by]);return out}
const CASEV={"lost": {"code": 2, "people": ["rep", "staff"], "esc": "신고자 재신고: “아직 아무도 안 왔어요, 가방 안에 회사 서류도 있어요!”", "acts": [["return", "본인 확인(신분증·내용물 대조) 후 습득물 인계", "유실물법"], ["lost112", "유실물 통합포털(LOST112) 등록·안내", "유실물법"], ["theftcase", "점유이탈물횡령 사건 접수, CCTV 확보·형사팀 인계", "형법 제360조(점유이탈물횡령)"], ["close", "분실 아님 확인 — 안내 후 종결", "현장 종결"]], "v": [{"truth": "누군가 습득해 역무실에 맡겨 둠", "say": {"rep": "검은 백팩인데 노트북이 들어 있어요. 30분 전에 개찰구 옆 의자에 두고 왔어요.", "staff": "아까 학생 한 명이 가방을 맡기고 갔어요. 보관실에 있어요."}, "ev": {"cctv": "개찰구 CCTV: 학생이 가방을 들고 역무실로 들어감"}, "ok": ["return"], "alt": ["lost112"], "danger": 0}, {"truth": "모르는 남성이 가방을 들고 가 버림", "say": {"rep": "검은 백팩인데 노트북이 들어 있어요. 의자에 두고 화장실 다녀왔더니 없어요.", "staff": "회색 점퍼 입은 남자가 가방 들고 2번 출구로 나가는 걸 봤어요."}, "ev": {"cctv": "회색 점퍼 남성이 가방을 들고 2번 출구로 나감 — 얼굴 식별 가능"}, "ok": ["theftcase"], "alt": ["lost112"], "danger": 0}, {"truth": "가방을 처음부터 집에 두고 나옴", "say": {"rep": "분명히 들고 나온 것 같은데… 개찰구 쪽에서 없어진 것 같아요.", "staff": "그 시간에 가방 놓고 간 분은 없었어요."}, "ev": {"cctv": "신고자가 가방 없이 개찰구를 통과하는 장면", "call": "가족과 통화 — 집 현관에 가방이 있음"}, "ok": ["close"], "alt": ["lost112"], "danger": 0}]}, "child": {"code": 1, "people": ["kid", "wit"], "esc": "목격자 재신고: “아이가 울면서 차도 쪽으로 걸어가요!”", "acts": [["verified", "보호자 신분증·관계(가족사진·등본) 확인 후 인계", "실종아동법"], ["quick", "보호자라는 사람에게 바로 인계", "확인 절차 생략"], ["prereg", "지문 등 사전등록 정보 조회로 보호자 연락", "실종아동법(지문 등 사전등록)"], ["station", "지구대에서 보호, 182 실종아동 접수", "실종아동법"]], "v": [{"truth": "보호자가 근처에서 아이를 찾고 있었음", "say": {"kid": "엄마랑 풍선 사러 왔어요… 이름은 지민이, 일곱 살이에요.", "wit": "아까 빨간 옷 입은 엄마가 “지민아” 부르면서 분수대로 갔어요."}, "ev": {"search": "분수대 근처에서 아이를 찾는 보호자 발견 — 휴대폰에 아이 사진"}, "ok": ["verified"], "alt": ["station"], "danger": 0}, {"truth": "보호자가 근처에 없음, 사전등록 정보 있음", "say": {"kid": "(계속 운다) 몰라요… 엄마 전화번호 몰라요…", "wit": "한 시간 넘게 혼자 있었어요. 어른은 못 봤어요."}, "ev": {"search": "주변 30분 수색 — 보호자 없음", "kics": "지문 사전등록 조회 — 보호자 연락처 확인"}, "ok": ["prereg"], "alt": ["station"], "danger": 0}, {"truth": "모르는 남성이 보호자인 척 접근", "say": {"kid": "저 아저씨 몰라요… 무서워요.", "wit": "아까부터 어떤 남자가 아이 손을 잡으려고 했어요.", "self": "제 조카예요. 그냥 데려가면 돼요."}, "ev": {"kics": "자칭 보호자 신원조회 — 아이와 관계 확인 안 됨", "cctv": "남성이 30분 전부터 아이 주변을 맴도는 장면"}, "ok": ["station"], "alt": [], "danger": 1}]}, "noise": {"code": 2, "people": ["rep", "opp", "mgr"], "esc": "신고자 재신고: “위층에 올라가서 따지겠다는 사람이 있어요, 싸움 날 것 같아요!”", "acts": [["mediate", "양측 분리 청취 후 계도·생활시간 조율", "현장 계도"], ["warn", "구두 경고 — 재발 시 처벌 고지", "경범죄처벌법 고지"], ["fine", "경범죄처벌법(인근소란 등) 범칙금 통고", "경범죄처벌법 제3조 제1항 제21호"], ["center", "층간소음 이웃사이센터 안내 + 보복 행위 경고", "공동주택관리법·이웃사이센터"]], "v": [{"truth": "이사 짐 정리로 생긴 일시적 소음", "say": {"rep": "저녁 내내 쿵쿵거려서 못 쉬겠어요.", "opp": "오늘 이사 와서 짐 정리 중이었어요. 정말 죄송합니다.", "mgr": "이사 신고 되어 있어요. 오늘까지예요."}, "ev": {"measure": "측정 — 간헐적 충격음, 밤 9시 이전"}, "ok": ["mediate"], "alt": ["warn"], "danger": 0}, {"truth": "상습 심야 음주 소란", "say": {"rep": "새벽마다 노래 부르고 소리 질러요. 이번 달만 다섯 번째예요.", "opp": "내 집에서 내가 노는데 무슨 상관이야!", "mgr": "그 집 민원이 계속 들어와요."}, "ev": {"measure": "측정 — 자정 넘어 고성·음악 계속"}, "ok": ["fine"], "alt": ["warn"], "danger": 0}, {"truth": "생활소음 수준, 신고자가 보복을 예고", "say": {"rep": "한 번만 더 하면 올라가서 가만 안 둬요.", "opp": "애들 다 자고 있어요… 저희도 무서워요.", "mgr": "두 집이 몇 달째 갈등이 있어요."}, "ev": {"measure": "측정 — 일상 생활소음 수준"}, "ok": ["center"], "alt": ["mediate"], "danger": 0}]}, "theft": {"code": 1, "people": ["own", "wit"], "esc": "점주 재신고: “방금 그 사람이 또 근처를 서성여요!”", "acts": [["case", "절도 사건 접수, CCTV 원본 확보·형사팀 인계", "형법 제329조(절도)"], ["insider", "내부자 소행 의심 — 고소 절차 안내·수사팀 인계", "형법 제356조(업무상횡령)"], ["error", "결제 오류 확인 — 사건 아님, 종결", "현장 종결"], ["blame", "수상해 보이는 손님을 범인으로 지목해 연행", "근거 없는 연행"]], "v": [{"truth": "외부 절도범이 물건을 들고 도주", "say": {"own": "진열대 물건이 통째로 사라졌어요.", "wit": "후드티 입은 남자가 가방을 불룩하게 해서 나갔어요."}, "ev": {"cctv": "후드티 남성이 진열대 물건을 가방에 넣고 나감", "kics": "인상착의 조회 — 동일 수법 전과자 수배 중"}, "ok": ["case"], "alt": [], "danger": 0}, {"truth": "마감 직원이 물건을 빼돌림", "say": {"own": "요즘 마감 후에 재고가 자꾸 비어요.", "wit": "손님은 별로 없었어요. 직원분만 계셨어요."}, "ev": {"cctv": "마감 시간 직원이 물건을 챙겨 뒷문으로 나감", "record": "재고 기록 — 특정 근무일에만 손실"}, "ok": ["insider"], "alt": ["case"], "danger": 0}, {"truth": "결제 단말기 오류로 생긴 착오", "say": {"own": "돈을 안 내고 간 손님이 있어요!", "wit": "그분 카드로 결제하는 거 봤는데요?"}, "ev": {"cctv": "손님이 계산대에서 카드로 결제하는 장면", "record": "결제 기록 — 승인 완료, 포스 연동 오류"}, "ok": ["error"], "alt": [], "danger": 0}]}, "missing": {"code": 1, "people": ["fam", "nbr"], "esc": "가족 재신고: “날이 어두워지는데 아직 연락이 없어요…”", "acts": [["alert", "실종 경보 문자·인근 순찰차·드론 공조 수색", "실종아동법·치매환자 실종 경보"], ["search", "주변만 도보 수색", "현장 수색"], ["found", "소재 확인 — 가족 연결 후 종결", "현장 종결"], ["wait", "24시간이 지나야 접수된다고 안내", "잘못된 안내 — 실종은 즉시 접수"]], "v": [{"truth": "치매 초기 어르신이 버스를 타고 이동", "say": {"fam": "아버지가 치매 초기세요. 휴대폰은 두고 나가셨어요.", "nbr": "오후에 버스정류장 쪽으로 가시는 걸 봤어요."}, "ev": {"cctv": "버스정류장 CCTV — 오후 3시 2번 버스 탑승", "gps": "배회감지기 위치 — 하천 산책로"}, "ok": ["alert"], "alt": ["search"], "danger": 0}, {"truth": "복지관 친구 집에 놀러 감", "say": {"fam": "어머니가 저녁 시간이 지났는데 안 들어오세요.", "nbr": "아까 복지관 친구분 댁에 간다고 하셨어요."}, "ev": {"call": "복지관 친구와 통화 — 함께 있음"}, "ok": ["found"], "alt": ["search"], "danger": 0}]}, "phishing": {"code": 1, "people": ["rep", "tel"], "esc": "은행 재신고: “피해자분이 다시 송금하겠다고 창구로 가요!”", "acts": [["stop", "인출 중단 — 통화 차단, 원격제어 앱 삭제", "전기통신금융사기 피해 환급법"], ["freeze", "지급정지 요청·피해구제 신청 안내·수사팀 인계", "전기통신금융사기 피해 환급법(지급정지)"], ["sting", "현금 수거책 현장 검거 — 잠복 배치", "형법 제347조(사기)"], ["ignore", "개인 금융 문제라며 안내만 하고 돌아간다", "직무 소홀"]], "v": [{"truth": "송금 직전, 기관 사칭 전화", "say": {"rep": "검찰청이라는데 제 계좌가 범죄에 연루됐대요. 안전계좌로 옮기래요.", "tel": "3천만 원을 현금으로 찾겠다고 하셨어요."}, "ev": {"call": "통화 내역 — 070 번호, 원격제어 앱 설치됨"}, "ok": ["stop"], "alt": ["freeze"], "danger": 0}, {"truth": "이미 이체 — 아직 인출 전", "say": {"rep": "벌써 이체했어요… 어떡해요.", "tel": "20분 전에 다른 은행으로 이체됐어요."}, "ev": {"bank": "수취 계좌 — 아직 출금 전"}, "ok": ["freeze"], "alt": [], "danger": 0}, {"truth": "수거책이 현금을 받으러 올 예정", "say": {"rep": "금감원 직원이 10분 뒤에 은행 앞으로 돈 받으러 온대요.", "tel": "현금 인출 중이에요. 지금 막으면 돼요."}, "ev": {"call": "메신저 대화 — 만날 장소·시간 확인"}, "ok": ["sting"], "alt": ["stop"], "danger": 0}]}, "fraud": {"code": 2, "people": ["cmp", "wit"], "esc": "고소인 재연락: “상대방이 해외로 나간다는 말을 들었어요!”", "acts": [["complaint", "고소장 접수·증거 목록 작성·경제팀 인계", "형법 제347조(사기)"], ["civil", "민사 절차 안내 — 지급명령·소액심판", "민사 분쟁 안내"], ["arrest", "상대방을 바로 체포하러 간다", "요건 없는 체포"]], "v": [{"truth": "같은 수법 다수 피해 — 투자 사기", "say": {"cmp": "월 10% 수익을 보장한다고 해서 2천만 원을 넣었어요.", "wit": "저도 같은 사람한테 당했어요."}, "ev": {"docs": "계약서·입금 내역 — 같은 계좌로 다른 피해자 3명"}, "ok": ["complaint"], "alt": [], "danger": 0}, {"truth": "사업 실패로 못 갚은 돈 — 기망 정황 없음", "say": {"cmp": "빌려준 돈을 1년째 안 갚아요. 사기 아닌가요?", "wit": "가게가 망해서 그런 거래요. 갚겠다고 각서도 썼대요."}, "ev": {"docs": "차용증·변제 각서 — 기망 정황 없음"}, "ok": ["civil"], "alt": ["complaint"], "danger": 0}]}, "disaster": {"code": 0, "people": ["ff", "nbr"], "esc": "119 재요청: “수위가 계속 올라갑니다, 통제 인력 더 필요합니다!”", "acts": [["joint", "위험구역 통제·주민 대피, 119 구조 공조 (직접 입수 금지)", "재난안전법 — 위험구역 통제"], ["swim", "직접 물에 들어가 구조", "2차 사고 위험"], ["wait", "119가 알아서 하도록 두고 순찰 복귀", "직무 소홀"]], "v": [{"truth": "하천 산책로 고립 2명, 수위 상승 중", "say": {"ff": "구조 보트 준비 중입니다. 구경꾼 접근만 막아 주세요.", "nbr": "저기 다리 밑에 두 사람이 있어요!"}, "ev": {"scene": "물살 빠름, 수위 계속 상승 — 입수 위험"}, "ok": ["joint"], "alt": [], "danger": 1}, {"truth": "축대 붕괴 위험, 주택 3가구 고립", "say": {"ff": "축대에 금이 가고 있어요. 주민 대피가 먼저입니다.", "nbr": "어르신 혼자 사시는 집이 있어요!"}, "ev": {"scene": "축대 균열 확대, 토사 유출 — 2차 붕괴 우려"}, "ok": ["joint"], "alt": [], "danger": 1}]}, "control": {"code": 2, "people": ["drv", "wit"], "esc": "운전자 재신고: “교차로에서 차들이 서로 엉켜 접촉사고 날 뻔했어요!”", "acts": [["hand", "수신호 배치·우회 안내·신호 관리팀 복구 요청", "도로교통법 제5조(경찰공무원 신호)"], ["cone", "라바콘으로 차로만 줄이고 철수", "부분 조치"], ["wait", "신호가 고쳐질 때까지 지켜본다", "통제 공백"]], "v": [{"truth": "정전으로 신호기 꺼짐, 복구 40분", "say": {"drv": "신호가 다 꺼져서 누가 먼저 가야 할지 모르겠어요.", "wit": "출근 차량이 계속 밀려들고 있어요."}, "ev": {"record": "신호 관리팀 — 정전 복구까지 약 40분"}, "ok": ["hand"], "alt": ["cone"], "danger": 0}]}};
const CROLE={"rep": "신고자", "opp": "상대방", "wit": "목격자", "mgr": "관리사무소", "fam": "가족", "nbr": "이웃", "tel": "은행 직원", "kid": "아이", "staff": "역무원", "own": "점주", "emp": "직원", "cmp": "고소인", "ff": "119 구조대", "drv": "운전자", "self": "자칭 보호자"};
const CEV={"cctv": "CCTV 확인", "kics": "신원·수배 조회", "call": "통화·연락 확인", "search": "주변 수색", "measure": "소음 측정", "record": "기록 확인", "gps": "위치 조회", "bank": "이체 내역 확인", "docs": "서류·증거 검토", "scene": "현장 위험 평가", "photo": "현장 사진 촬영"};
CASEV.gang={"code": 1, "people": ["rep", "wit"], "esc": "신고자 재신고: “그 사람들이 또 왔어요, 가게 앞에 서 있어요!”", "acts": [["gangcase", "조직범죄수사대에 첩보 보고 + 피해자 신변보호·사건 접수", "폭력행위처벌법 제4조(단체 등의 구성·활동)"], ["case", "일반 폭행·공갈 사건으로만 접수", "형법 제350조(공갈)"], ["stakeout", "잠복·채증 후 압수수색영장 신청", "형사소송법 제215조(압수·수색)"], ["rush", "혼자 바로 도박장에 들어간다", "단독 진입 — 위험·증거 인멸"], ["mediate", "당사자끼리 합의하도록 권유", "조직범죄 묵인"]], "v": [{"truth": "흑룡파 조직원들의 상가 보호비 갈취", "say": {"rep": "매달 “관리비”라며 50만 원씩 뜯어 가요. 안 주면 가게를 부숴요.", "wit": "검은 양복 두세 명이 늘 같이 다녀요. 팔에 용 문신이 있어요."}, "ev": {"cctv": "검은 양복 3명이 계산대에서 돈 봉투를 받아 가는 장면", "bank": "매달 같은 날 현금 인출 — 피해 진술과 일치"}, "ok": ["gangcase"], "alt": ["case"], "danger": 0}, {"truth": "흑룡파가 운영하는 지하 불법 도박장", "say": {"rep": "건물 지하에 밤마다 사람들이 모여요. 판돈이 수천만 원이래요.", "wit": "입구에 덩치 큰 남자 둘이 망을 봐요."}, "ev": {"search": "잠복 결과 — 새벽 2시, 망보는 남성 2명·출입자 20여 명 확인", "photo": "출입 차량 번호 채증 — 조직원 소유 차량 4대"}, "ok": ["stakeout"], "alt": ["gangcase"], "danger": 1}, {"truth": "흑룡파 조직원들의 유흥가 집단 폭행", "say": {"rep": "자리 비키라며 여러 명이 저를 때렸어요.", "wit": "다들 “형님”이라고 부르던데… 같은 조직 같아요."}, "ev": {"cctv": "6명이 한 명을 둘러싸고 폭행 — 얼굴 식별 4명", "kics": "식별된 4명 — 흑룡파 조직원 관리 대상"}, "ok": ["gangcase"], "alt": ["case"], "danger": 1}]};
const CODEN=['최긴급','긴급','비긴급','출동 불요'];
function caseInit(call){const C=CASEV[call.type];if(!C)return;call.cv=pick(C.v);call.code=C.code}
function newCall(force){
 const s=S();if(force||Math.random()<.5)setTimeout(()=>emo('❗'),400);
 if(!force&&!FS.suspect&&Math.random()<.28){
  const c=spawnCiv();if(!c)return;if(c.kind==='police'){c.kind='civ';c.col='#5a5d66';c.model='그랜저';c.plate=plate()}c.wanted=1;c.drv=genDriver(distAt(c.x,c.y),c);c.drv.stolen=Math.random()<.6;c.vmax=90;
  FS.suspect=c;FS.calls.push({id:++FS.cid,type:'bolo',car:c,left:240,x:c.x,y:c.y});
  radio(`상황실에서 전 순찰차, 수배 차량 ${c.model} 번호 ${c.plate}. ${dname(distAt(c.x,c.y))} 일대 주행 중. 발견 시 검거 바람.`,'warn','무무 1호, 수신 양호.');return;
 }
 const ids=Object.keys(M.CT).filter(id=>(M.CT[id].st<=s.stage||MAJ[id])&&id!=='cyber'&&id!=='event'&&!(MAJ[id]&&FS.calls.some(c=>c.maj)));
 const hh=s.min/60,ws=ids.map(id=>(MAJ[id]?(id==='murder'?.35:.5)*(M.CT[id].night&&(hh>=22||hh<5)?2:1):M.caseWeight(id))*((POSTS[S().field.post]||POSTS.patrol).w[id]||1));let tot=ws.reduce((a,b)=>a+b,0),r=Math.random()*tot,id=ids[0];
 for(let i=0;i<ids.length;i++){r-=ws[i];if(r<=0){id=ids[i];break}}
 if(force&&M.CT[force])id=force;
 const stc=force&&S().field.st&&S().field.st.open&&STORY[S().field.st.ch]&&STORY[S().field.st.ch].m===force?S().field.st.ch:undefined;
 const T=M.CT[id],dd=pick(T.dist),bl=blocksOf(dd);const [bx,by]=bl.length?pick(bl):[ri(0,7),ri(0,7)];
 let x,y;
 if(id==='accident'||id==='control'){x=bx*BW+rnd(176,330);y=by*BW+(Math.random()<.5?24:72)}
 else{const p={bx,by,t:rnd(0,960),sp:1,ox:0,oy:0};ringPos(p);x=p.x;y=p.y}
 const call={id:++FS.cid,type:id,x,y,dist:dd,left:T.t*1.4*CSCALE,max:T.t*1.4*CSCALE,props:[]};
 if(id==='accident'){const east=(y-by*BW)>48,a=mkCar({x:x-12,y:y+(east?-1:1),ang:east?Math.PI/2+.25:-Math.PI/2-.25,state:'wreck'}),b=mkCar({x:x+12,y:y+(east?5:-5),ang:east?Math.PI/2-.7:-Math.PI/2+.7,state:'wreck'});FS.cars.push(a,b);call.props.push(a,b);
  const Y0=by*BW,dy2=east?Y0+184:Y0-8,da=genDriver(dd,a),db=genDriver(dd,b),pa=spawnPed('rep',x-16,dy2),pb=spawnPed('rep',x+18,dy2);pa.col=da.look.u;pa.hair=da.look.h;pb.col=db.look.u;pb.hair=db.look.h;call.props.push(pa,pb);
  const icy=FS.wx&&FS.wx.snow>.3&&Math.random()<.65,fault=Math.random()<.2?2:ri(0,1),cause=icy?pick(['빙판길 미끄러짐 (도로 결빙)','눈길 과속 — 제동 거리 미확보','블랙아이스 미끄러짐']):pick(['안전거리 미확보','진로 변경 방법 위반','전방 주시 태만']);if(icy)later(1.2,()=>radio(`상황실: ${dname(distAt(x,y))} 빙판길 미끄럼 추돌 신고. 노면 결빙, 2차 사고 주의 바람.`,'warn','무무 1호, 서행 출동합니다.'));
  call.scene={call,x,y,east,lane:y,wrecks:[a,b],drv:[da,db],peds:[pa,pb],fault,cause,injured:Math.random()<.45,severe:Math.random()<.55,photos:{},bb:[0,0],bbHow:[null,null],stmt:[0,0],dui:[0,0],inj:0,amb:0,tow:null,tri:null,second:0,arrived:0,pts:[]};
  a.scene=b.scene=call.scene;a.drv=da;b.drv=db}
 else if(id==='child'){call.props.push(spawnPed('child',x+6,y))}
 else if(id==='theft'){call.props.push(spawnPed('rep',x+6,y));const q={bx,by,t:0,sp:1,ox:0,oy:0};let best=null;for(let t=0;t<960;t+=8){q.t=t;ringPos(q);const dd=Math.hypot(q.x-x,q.y-y);if(dd>55&&dd<80){best=[q.x,q.y];break}}if(best){const th=spawnPed('thief',best[0],best[1]);th.col='#2a2a33';th.hair='#111';call.thief=th;call.props.push(th)}}
 else if(MAJ[id])mkMajor(call);
 else call.props.push(spawnPed('rep',x+6,y));
 if(stc!==undefined)call.story=stc;
 caseInit(call);
 FS.calls.push(call);if(!FS.target)FS.target=call;
 if(call.story!==undefined&&!AD.on){}if(call.maj){M.sfx('radio');radio(`상황실에서 전 순찰차, 코드 0. ${dname(dd)} ${T.n}. ${MAJ[id].call}`,'bad','무무 1호, 최우선 출동. 사이렌 켜고 이동.');FS.target=call}else radio(`상황실에서 무무 1호, ${call.code!=null?'코드 '+call.code+'. ':''}${dname(dd)} ${T.n} 신고 접수. 출동 바람.`,call.code<=1?'bad':'warn','무무 1호, 출동.');
}
function sceneCenter(sc){return [sc.x,sc.y]}
function nearScene(){let best=null,bd=420;for(const c of FS.calls){if(!c.scene)continue;const d=Math.hypot(c.scene.x-PL.x,c.scene.y-PL.y);if(d<bd){bd=d;best=c.scene}}return best}
const SIDE=['북','동','남','서'];
function sideOf(sc){const a=Math.atan2(PL.x-sc.x,-(PL.y-sc.y));return ((Math.round(a/(Math.PI/2))%4)+4)%4}
function sceneCtx(sc){
 if(PL.car)return null;const d=Math.hypot(PL.x-sc.x,PL.y-sc.y);
 for(let i=0;i<2;i++){const w=sc.wrecks[i];if(!w||w.dead)continue;if(!sc.bb[i]&&Math.hypot(PL.x-w.x,PL.y-w.y)<20)return {t:`블랙박스 확보 (${i?'B':'A'}차)`,f:()=>bbModal(sc,i)}}
 for(let i=0;i<2;i++){const p=sc.peds[i];if(!p||p.gone)continue;if(!sc.stmt[i]&&Math.hypot(PL.x-p.x,PL.y-p.y)<20)return {t:`${i?'B':'A'}차 운전자 진술`,f:()=>drvModal(sc,i)}}
 if(d>24&&d<75&&!sc.photos[sideOf(sc)]&&sc.wrecks.some(w=>!w.dead))return {t:`사진 촬영 · ${SIDE[sideOf(sc)]}쪽 (${Object.keys(sc.photos).length}/4)`,f:()=>photo(sc)};
 if(!sc.tri&&d>60&&d<420&&TT[ti(PL.x>>4,PL.y>>4)]===0)return {t:'안전삼각대 설치',f:()=>placeTri(sc)};
 if(d<110)return {t:'사고 처리 메뉴',f:()=>sceneMenu(sc)};
 return null;
}
function photo(sc){const sd=sideOf(sc);sc.photos[sd]=1;M.sfx('shutter');FS.flash=.18;ftoast(`${SIDE[sd]}쪽 현장 사진 촬영 (${Object.keys(sc.photos).length}/4)`,'good')}
function placeTri(sc){sc.tri={x:PL.x,y:PL.y};M.sfx('click');const up=sc.east?sc.x-PL.x:PL.x-sc.x,lane=Math.abs(PL.y-sc.lane)<20,m=Math.round(Math.abs(sc.x-PL.x)*PX2M);
 sc.triOk=lane&&up>0&&m>=25&&m<=80;ftoast(sc.triOk?`안전삼각대 설치 — 사고 차량 후방 ${m}m`:`삼각대 설치 (${up>0?'':'진행 방향 앞쪽, '}${lane?'':'다른 차로, '}${m}m) — 후방 25~80m, 같은 차로가 좋아요`,sc.triOk?'good':'warn')}
function bbModal(sc,i){const d=sc.drv[i],guilty=sc.fault===i;FS.proc={kind:'scene',sc,step:'bb',i};
 show(`<h3 class="dh">블랙박스 확보 — ${i?'B':'A'}차</h3><p class="mut">${esc(d.car)} · ${esc(d.plate)} · ${esc(d.name)}</p>${say(d.name,guilty&&Math.random()<.5?'제 블랙박스는 왜요? 저 잘못 없는데…':'네, 영상 필요하시면 드릴게요.')}
 <div class="lst">${opt('bb1','운전자 동의를 받아 임의제출 (제출서 작성)','적법한 증거 확보')}${opt('bb2','동의 없이 메모리카드를 빼 온다','')}${opt('bb3','영상은 나중에 보험사로 받는다','')}</div>`)}
function drvModal(sc,i){const d=sc.drv[i],guilty=sc.fault===i||sc.fault===2,o=sc.drv[1-i],line=guilty&&Math.random()<.7?`저쪽 차가 ${pick(['갑자기 끼어들었어요','신호를 무시했어요','급정거했어요'])}! 저는 정상적으로 가고 있었어요.`:`저는 제 차로로 천천히 가는데 저 차가 와서 부딪혔어요.`;
 FS.proc={kind:'scene',sc,step:'drv',i};
 show(`<h3 class="dh">${i?'B':'A'}차 운전자 진술</h3><p class="mut">${esc(d.name)} (${d.age}·${d.g==='f'?'여':'남'}) · ${esc(d.job)} · 상대 ${esc(o.car)}</p>${say(d.name,line)}${sc.dui[i]?`<p>음주 감지: <b class="${d.bac>=.03?'ng':'ok'}">${d.bac>=.03?`감지 → 측정 ${d.bac.toFixed(3)}%`:'미감지'}</b></p>`:''}
 <div class="lst">${sc.dui[i]?'':opt('dui','비접촉 감지기로 음주 확인','사고 운전자는 음주 여부를 반드시 확인')}${opt('stmt','진술서 작성 받고 연락처 확보','')}</div>`)}
function sceneMenu(sc){FS.proc={kind:'scene',sc,step:'menu'};const vehDone=sc.tow!==null;
 show(`<h3 class="dh">교통사고 처리</h3><p class="mut">${dname(distAt(sc.x,sc.y))} · 2중 추돌 · ${sc.drv[0].car} ↔ ${sc.drv[1].car}</p>${checklist(sc,true)}
 <div class="lst">${sc.inj?'':opt('inj','부상자 확인','운전자·동승자 상태 살피기')}${sc.inj&&sc.injured&&!sc.amb?opt('amb','119 구급차 요청','부상자 이송'):''}
 ${vehDone?'':opt('tow','견인차 요청','파손이 커서 자력 이동이 어려울 때')+opt('move','갓길로 차량 이동 안내','경미한 사고·사진 기록 후')}
 ${opt('fault','과실 판단하고 현장 처리 완료','')}${opt('close','계속 조사')}</div>`)}
function checklist(sc,full){const g=guardOk(sc);
 if(!full){const c=(b,t)=>`<span class="${b?'ok':'mut'}" style="white-space:nowrap">${b?'✓':'○'}${t}</span>`;return `<span style="display:flex;flex-wrap:wrap;gap:2px 8px;font-size:13px">${c(g,'경광등')}${c(sc.tri,'삼각대')}${c(sc.inj,'부상자')}${c(Object.keys(sc.photos).length>=4,'사진'+Object.keys(sc.photos).length+'/4')}${c(sc.bb[0]&&sc.bb[1],'블박'+(sc.bb[0]+sc.bb[1])+'/2')}${c(sc.stmt[0]&&sc.stmt[1],'진술'+(sc.stmt[0]+sc.stmt[1])+'/2')}${c(sc.tow!==null,'견인·이동')}${sc.second?'<span class="ng">2차사고 '+sc.second+'</span>':''}</span>`}
 const ck=(b,t)=>`<span style="display:block">${b?'<i class="ok" style="font-style:normal">✓</i>':'<i class="mut" style="font-style:normal">·</i>'} ${t}</span>`;
 return `<div class="${full?'clue':''}" style="font-size:13px">${ck(g,'순찰차 경광등 켜고 후방 정차')}${ck(sc.tri,'안전삼각대 설치'+(sc.tri?(sc.triOk?'':' (위치 부적절)'):''))}${ck(sc.inj,'부상자 확인'+(sc.inj?(sc.injured?(sc.amb?' → 119 이송':' → 부상자 있음!'):' (없음)'):''))}${ck(Object.keys(sc.photos).length>=4,`현장 사진 ${Object.keys(sc.photos).length}/4면`)}${ck(sc.bb[0]&&sc.bb[1],`블랙박스 ${sc.bb[0]+sc.bb[1]}/2`)}${ck(sc.stmt[0]&&sc.stmt[1],`진술·음주 확인 ${sc.stmt[0]+sc.stmt[1]}/2`)}${ck(sc.tow!==null,'견인 또는 차량 이동')}${sc.second?`<span style="display:block" class="ng">2차 사고 ${sc.second}건</span>`:''}</div>`}
function guardOk(sc){return FS.cars.some(c=>c.kind==='police'&&c.siren&&c.state==='parked'&&Math.hypot(c.x-sc.x,c.y-sc.y)<170)}
function later(sec,fn){(FS.timers=FS.timers||[]).push([FS.t+sec,fn])}
function sceneFx(v){const P=FS.proc,sc=P.sc;
 if(v==='close'){FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P.step==='bb'){const i=P.i,d=sc.drv[i];if(v==='bb3'){sc.pts.push([`${i?'B':'A'}차 블랙박스 미확보`,-4]);sc.bb[i]=1;sc.bbHow[i]='later'}else{sc.bb[i]=1;sc.bbHow[i]=v;sc.pts.push([v==='bb1'?`${i?'B':'A'}차 블랙박스 임의제출`:`${i?'B':'A'}차 블랙박스 무단 회수 (위법수집증거)`,v==='bb1'?8:-10]);M.sfx('click')}
  FS.proc=null;M.RT.lock=false;M.closeModal();ftoast(v==='bb3'?'블랙박스는 나중에 받기로 했어요':'블랙박스 영상 확보: '+footage(sc,i),'good');void d;return}
 if(P.step==='drv'){const i=P.i,d=sc.drv[i];if(v==='dui'){sc.dui[i]=1;M.sfx('beep');if(d.bac>=.03){sc.pts.push([`${i?'B':'A'}차 운전자 음주 적발 (${d.bac.toFixed(3)}%)`,15]);sc.drunk=i}else sc.pts.push([`${i?'B':'A'}차 음주 감지`,4]);return drvModal(sc,i)}
  if(v==='stmt'){sc.stmt[i]=1;sc.pts.push([`${i?'B':'A'}차 진술 청취`,4]);FS.proc=null;M.RT.lock=false;M.closeModal();return}}
 if(P.step==='menu'){
  if(v==='inj'){sc.inj=1;sc.pts.push(['부상자 확인',4]);ftoast(sc.injured?`${pick(['B차 동승자','A차 운전자','B차 운전자'])}가 목과 허리 통증을 호소합니다`:'다친 사람은 없습니다',sc.injured?'bad':'good');return sceneMenu(sc)}
  if(v==='amb'){sc.amb=1;me('교통사고 현장, 부상자 1명. 119 공조 요청.');{const w=sc.wrecks&&sc.wrecks[0];const p=spawnPed('rep',(w?w.x:sc.x)+14,(w?w.y:sc.lane)+6);p.down=1e9;p.vic=1;p.fixed=1;sc.peds.push(p);svcSpawn('amb',p.x,p.y,{t:'med',pat:p})}return sceneMenu(sc)}
  if(v==='tow'||v==='move'){const ph=Object.keys(sc.photos).length;if(ph<4)sc.pts.push(['사진 기록 전 차량 이동 (증거 훼손)',-12]);
   if(v==='tow'){sc.tow='tow';sc.pts.push([sc.severe?'견인 조치 (파손 큼)':'견인 조치 (경미 사고엔 과함)',sc.severe?10:4]);me('견인차 요청.');later(12,()=>{const tw=mkCar({x:sc.x+(sc.east?-44:44),y:sc.lane,ang:sc.east?Math.PI/2:-Math.PI/2,kind:'tow',col:'#e8b020',model:'견인차',plate:'견인',state:'block',siren:true,gone:FS.t+9,l:28});FS.cars.push(tw);ftoast('견인차 도착');later(7,()=>{sc.wrecks.forEach(w=>w.dead=1);ftoast('사고 차량 견인 완료 — 차로 정상화','good')})})}
   else{sc.tow='move';sc.pts.push([sc.severe?'파손이 큰 차를 자력 이동시킴':'갓길 이동으로 신속한 소통 회복',sc.severe?-8:10]);sc.wrecks.forEach(w=>{w.state='impound';w.pullLane=w.y+(sc.east?12:-12);w.lane=w.y;w.gone=FS.t+10})}
   return sceneMenu(sc)}
  if(v==='fault'){FS.proc={kind:'scene',sc,step:'fault'};const ev=[0,1].map(i=>sc.bbHow[i]&&sc.bbHow[i]!=='later'?`<div class="clue"><b>${i?'B':'A'}차 블랙박스</b> ${footage(sc,i)}</div>`:'').join('');
   show(`<h3 class="dh">과실 판단</h3>${ev||'<p class="ng">확보한 블랙박스 영상이 없습니다. 진술과 사진만으로 판단해야 해요.</p>'}<p class="mut">사진 ${Object.keys(sc.photos).length}/4면 · 진술 ${sc.stmt[0]+sc.stmt[1]}/2</p><div class="lst">${opt('f0',`A차(${esc(sc.drv[0].car)}) 과실 — ${sc.cause}`)}${opt('f1',`B차(${esc(sc.drv[1].car)}) 과실 — ${sc.cause}`)}${opt('f2','쌍방 과실')}${opt('close','조사 더 하기')}</div>`);return}}
 if(P.step==='fault'){const f=+v.slice(1),ev=sc.bbHow.some(h=>h==='bb1'||h==='bb2');finishScene(sc,f,ev)}
}
function footage(sc,i){const n=['A','B'];if(sc.fault===2)return '두 차량이 같은 차로로 동시에 진로를 바꾸다 접촉하는 장면';const g=n[sc.fault],o=n[1-sc.fault];
 return sc.cause==='전방 주시 태만'?`${g}차 운전자가 휴대전화를 보다 서행하던 ${o}차를 추돌`:sc.cause==='안전거리 미확보'?`${o}차가 감속하자 바짝 뒤따르던 ${g}차가 추돌`:`${g}차가 방향지시등 없이 차로를 바꾸며 ${o}차 측면 접촉`}
function finishScene(sc,f,ev){const s=S(),pts=sc.pts.slice();
 pts.unshift([guardOk(sc)?'순찰차 경광등 후방 방호':'후방 방호 없음',guardOk(sc)?10:-6]);
 pts.push([sc.tri?(sc.triOk?'안전삼각대 적정 설치':'삼각대 위치 부적절'):'안전삼각대 미설치',sc.tri?(sc.triOk?15:3):-15]);
 if(sc.second)pts.push([`2차 사고 ${sc.second}건 발생`,-25*sc.second]);
 if(!sc.inj)pts.push(['부상자 확인 누락',-12]);else if(sc.injured&&!sc.amb)pts.push(['부상자 방치 (119 미요청)',-30]);else if(sc.injured)pts.push(['119 공조로 부상자 이송',15]);
 const ph=Object.keys(sc.photos).length;pts.push([`현장 사진 ${ph}/4면`,Math.round(ph*4)-4]);
 for(let i=0;i<2;i++)if(!sc.dui[i])pts.push([`${i?'B':'A'}차 음주 감지 누락`,-6]);
 if(sc.tow===null)pts.push(['사고 차량 방치 (정체 지속)',-12]);
 pts.push([f===sc.fault?(ev?'과실 판단 정확 (블랙박스 근거)':'과실 판단 정확 (근거 부족)'):`과실 판단 오류 (정답: ${['A차','B차','쌍방'][sc.fault]})`,f===sc.fault?(ev?25:12):-20]);
 const d=s.dist.find(z=>z.id===distAt(sc.x,sc.y));if(d)d.sat=clamp(d.sat+(f===sc.fault?3:-2),0,100);
 s.stats.solved++;s.today.solved++;S().field.calls++;S().field.acc=(S().field.acc||0)+1;
 sc.wrecks.forEach(w=>{if(!w.dead&&w.state==='wreck'){w.state='impound';w.lane=w.y;w.pullLane=w.y+(sc.east?12:-12);w.gone=FS.t+8}});
 sc.peds.forEach(p=>p.gone=1);sc.tri=null;finishCall(sc.call);me('교통사고 현장 처리 완료. 소통 정상.');
 done({title:'교통사고 처리',pts},`<div class="clue"><b>사고 경위</b> ${footage(sc,0)}. ${sc.injured?'부상자 1명.':'인명 피해 없음.'}<br>처리 순서: 후방 방호(경광등·삼각대) → 부상자 구호 → 사진·블랙박스로 증거 보전 → 진술·음주 확인 → 차량 이동·견인 → 과실 판단.</div>`)}
function emo(e,t){try{if(FS&&FS.inside&&!t)return;let d=document.getElementById('femo');const root=document.getElementById('field');if(!root)return;if(!d){d=document.createElement('div');d.id='femo';root.appendChild(d)}d.innerHTML=`<b>${e}</b>${t?`<span>${t}</span>`:''}`;d.classList.remove('on');void d.offsetWidth;d.classList.add('on');clearTimeout(d._t);d._t=setTimeout(()=>d.classList.remove('on'),1700)}catch(_){}}
function finishCall(call){if(call.hq){const u=call.hq;call.hq=0;setTimeout(()=>{try{M.hqMission&&M.hqMission(u,!!call.ok)}catch(e){console.error(e)}},300)}if(call.story!==undefined)later(.5,()=>storyDone(call));FS.calls=FS.calls.filter(c=>c!==call);for(const p of call.props||[]){p.dead=1;p.gone=1}if(FS.target===call)FS.target=FS.calls.find(c=>c.type!=='bolo')||null}

/* ================= PROCEDURES ================= */
const PERS_LINES={
 calm:{hi:'네, 수고 많으십니다.',ex:'네, 내리겠습니다.',me:'네, 불겠습니다.',dr:'…죄송합니다. 제가 잘못했습니다.',ok:'감사합니다. 수고하세요.'},
 deny:{hi:'저 술 한 방울도 안 마셨어요!',ex:'아니 왜요? 진짜 안 마셨다니까요.',me:'(마지못해) 불면 되잖아요.',dr:'말도 안 돼요. 기계 고장 아니에요?',ok:'거봐요, 안 마셨다니까.'},
 argue:{hi:'저녁에 반주로 한 잔 했는데 괜찮겠죠?',ex:'한 잔밖에 안 마셨는데요…',me:'네, 불어 볼게요.',dr:'이 수치 못 믿겠습니다. 채혈로 다시 해 주세요.',ok:'휴, 다행이네요.'},
 nervous:{hi:'아… 네, 네.',ex:'네… (손을 떤다)',me:'네…',dr:'(고개를 떨군다) 대리 부르려고 했는데…',ok:'아, 네. 감사합니다.'},
 refuse:{hi:'단속이요? 저 바빠요.',ex:'제가 왜 내려야 하죠?',me:'안 불어요. 제가 왜 불어야 돼요?',dr:'…',ok:'…'},
 busy:{hi:'급해서 그런데 빨리 해 주세요.',ex:'아, 급한데…',me:'네, 빨리요.',dr:'…',ok:'네, 감사합니다!'}};
function obsList(d){const o=[];
 if((d.bac>=.03&&Math.random()<.8)||d.bac>=.08)o.push('차 안에서 술 냄새가 난다');
 if(d.bac>=.06)o.push('얼굴이 붉고 눈이 충혈되어 있다');
 if(d.bac>=.1)o.push('발음이 부정확하고 말이 늘어진다');
 if(d.mouthwash)o.push('구강청결제 향이 강하게 난다');
 if(d.pers==='nervous')o.push('손을 떨며 시선을 피한다');
 if(d.belt)o.push('안전띠를 매지 않았다');
 if(!o.length)o.push('특이한 점이 보이지 않는다');return o}
const cat=v=>CTRY()==='us'?(v<.08?0:2):v<.03?0:v<.08?1:2;
const CATN=['0.030% 미만 — 처벌 기준 미만','0.030~0.080% 미만 — 면허정지(벌점 100점)·형사입건','0.080% 이상 — 면허취소·형사입건'];
function head(P){const d=P.d;return `<div class="row"><img class="por" src="${M.thumb(d.look)}" width="40" height="60" alt=""><div style="flex:1"><h3 class="dh" style="font-size:22px">${esc(P.title)}</h3><p class="mut">${esc(d.car)} · <b>${esc(d.plate)}</b> · ${esc(d.name)}(${d.age}·${d.g==='f'?'여':'남'}) · ${esc(d.job)}</p></div></div>`}
const say=(who,t)=>`<div class="say"><div style="flex:1"><div class="who">${esc(who)}</div><div class="bub">${esc(t)}</div></div></div>`;
const opt=(v,t,s)=>`<button class="opt" data-a="fx" data-v="${v}">${t}${s?`<small>${s}</small>`:''}</button>`;
function add(P,label,pts){P.pts.push([label,pts])}
const RTK=new Set(['scene','arrest','stop','dui','veh','ped','call','drug','drugev','intg','gsafe','gdeal','raid','raidboss','bribe','park','civ','mjl','maj','mi','ia','exam','lock','story','rally']);
function show(h){const P=FS.proc;if(P&&RTK.has(P.kind)&&!FS.noRT&&!/<input|<select|<textarea|<canvas/.test(h)&&h.includes('data-a="fx"')){showRT(h);return}M.RT.lock=true;M.openModal(h)}
function showRT(h){const el=$('fCase');if(!el){M.RT.lock=true;M.openModal(h);return}const d=document.createElement('div');d.innerHTML=h;
 const title=(d.querySelector('.dh')||{}).textContent||'',sub=(d.querySelector('.mut')||{}).textContent||'';
 const says=[...d.querySelectorAll('.say')].slice(0,2).map(q=>`<div class="rtSay"><b>${esc((q.querySelector('.who')||{}).textContent||'')}</b> ${esc((q.querySelector('.bub')||{}).textContent||'')}</div>`).join('');
 const info=[...d.querySelectorAll('p:not(.mut),.clue')].map(e=>e.outerHTML).join('');
 const btns=[...d.querySelectorAll('[data-a="fx"]')].map(b=>{const v=b.dataset.v,sm=b.querySelector('small');if(sm)sm.remove();return `<button data-a="fx" data-v="${v}" class="${v==='close'?'rtC':''}">${b.innerHTML}${sm?`<small>${sm.innerHTML}</small>`:''}</button>`}).join('');
 el.innerHTML=`<div class="rtHd"><b>⚡ ${esc(title)}</b><button data-a="fx" data-v="close" class="rtX">✕</button></div>${sub?`<div class="rtSub">${esc(sub)}</div>`:''}${says}${info?`<div class="rtInfo">${info}</div>`:''}<div class="rtBtns">${btns}</div>`;
 el.hidden=false;el.scrollTop=0;FS.rtP={proc:FS.proc,x:PL.x,y:PL.y,inside:!!FS.inside};M.RT.lock=false;if(!$('modal').hidden)M.closeModal()}
function rtPanelTick(){const el=$('fCase');if(!el||el.hidden)return;const R=FS.rtP;if(!R||!FS.proc||FS.proc!==R.proc||!!FS.inside!==R.inside){el.hidden=true;el.innerHTML='';FS.rtP=null;return}
 if(!R.inside&&Math.hypot(PL.x-R.x,PL.y-R.y)>200){FS.proc=null;el.hidden=true;el.innerHTML='';FS.rtP=null;ftoast('현장을 벗어나 처리 보류 — 다시 다가가면 이어서 진행','warn')}}
function startDUI(c,ctx){
 if(!c.drv)c.drv=genDriver(distAt(c.x,c.y),c);
 FS.proc={kind:'dui',car:c,d:c.drv,ctx,step:ctx==='cp'?'greet':'sense',pts:[],ref:0,rinse:null,title:ctx==='cp'?'음주단속':'음주 측정',sensed:0};
 if(ctx==='chase'){FS.proc.step='exit'}
 render2();
}
function startStop(c){if(!c.drv)c.drv=genDriver(distAt(c.x,c.y),c);if(!c.bribeAsk&&!AD.on&&(c.drv.bac>=.03||c.viol||c.seenSpd||c.drv.lic!=='정상')&&Math.random()<.35){c.bribeAsk=1;return bribeOffer(c,()=>startStop(c))}FS.proc={kind:'stop',car:c,d:c.drv,step:'greet',pts:[],title:'교통 검문'};render2()}
function startArrest(c){if(!c.drv)c.drv=genDriver(distAt(c.x,c.y),c);FS.proc={kind:'arrest',car:c,d:c.drv,step:'approach',pts:[],title:'피의자 체포'};render2()}
function startArrestPed(p){const d=genDriver(distAt(p.x,p.y),{model:'도보 도주',col:'#2a2a33',plate:'—'});d.look.u='#2a2a33';d.why=p.majWhy||'절도';if(p.maj)d.name=p.maj.name;FS.proc={kind:'arrest',ped:p,car:null,d,step:'approach',pts:[],title:p.majWhy?`${p.majWhy} 피의자 체포`:'절도 용의자 체포'};render2()}
function startCall(call){if(!call.arr){call.arr=1;call.arrT=call.max-call.left}FS.proc={kind:'call',call,step:call.cv?'arrive':'scene',pts:[],heard:{},chk:{},title:M.CT[call.type].n};render2()}
function render2(){
 const P=FS.proc;if(!P)return;const d=P.d,L=d?PERS_LINES[d.pers]:null;let h='';
 if(P.kind==='call'&&P.call.cv){const T=M.CT[P.call.type],C=CASEV[P.call.type],v=P.call.cv,c=P.call;
  h=`<h3 class="dh">${T.n}</h3><p class="mut">${dname(c.dist)} · 출동 코드 <b>${c.code}</b> (${CODEN[c.code]}) · 도착 ${M.tm(c.arrT||0)}${c.esc?' · <b class="ng">재신고</b>':''}</p>`;
  if(P.step==='arrive')h+=`<p>${T.desc}</p><p><b>현장 도착 — 어떻게 접근할까요?</b></p><div class="lst">${opt('k_safe','도착 보고 후 현장 안전 확인 (주변·흉기·2차 위험)')}${opt('k_rush','바로 신고자에게 다가간다')}</div>`;
  if(P.step==='talk'){const ppl=C.people.concat(v.say.self?['self']:[]);
   h+=`<p><b>진술 청취 — 누구부터 이야기를 들을까요?</b></p>${ppl.filter(r=>P.heard[r]).map(r=>say(CROLE[r],v.say[r])).join('')}<div class="lst">${(['noise','theft','fraud'].includes(c.type)&&!P.sep&&!Object.keys(P.heard).length)?opt('k_sep','당사자를 서로 떨어뜨려 따로 듣는다'):''}${ppl.filter(r=>!P.heard[r]&&v.say[r]).map(r=>opt('k_h_'+r,CROLE[r])).join('')}${opt('k_next','사실 확인으로')}</div>`}
  if(P.step==='check'){if(!P.evs){const rel=Object.keys(v.ev),oth=['cctv','kics','search','record','call','photo'].filter(e=>!rel.includes(e)).sort(()=>Math.random()-.5).slice(0,Math.max(2,4-rel.length));P.evs=rel.concat(oth).sort(()=>Math.random()-.5)}const evs=P.evs;
   h+=`<p><b>사실 확인 — 무엇을 확인할까요?</b></p>${Object.keys(P.chk).map(e=>`<div class="clue"><b>${CEV[e]}</b> ${v.ev[e]||'특이사항 없음'}</div>`).join('')}<div class="lst">${evs.filter(e=>!P.chk[e]).map(e=>opt('k_e_'+e,CEV[e])).join('')}${opt('k_next2','판단과 조치로')}</div>`}
  if(P.step==='act'){if(!P.ord)P.ord=C.acts.map((a,i)=>i).sort(()=>Math.random()-.5);
   h+=`<p><b>판단과 조치 — 어떻게 처리할까요?</b></p>${Object.keys(P.heard).map(r=>say(CROLE[r],v.say[r])).join('')}${Object.keys(P.chk).map(e=>`<div class="clue"><b>${CEV[e]}</b> ${v.ev[e]||'특이사항 없음'}</div>`).join('')}<div class="lst">${P.ord.map(i=>opt('k_a_'+C.acts[i][0],C.acts[i][1],C.acts[i][2])).join('')}</div>`}
 }
 else if(P.kind==='call'){const T=M.CT[P.call.type];
  h=`<h3 class="dh">${T.n}</h3><p class="mut">${dname(P.call.dist)} · 남은 시간 ${M.tm(P.call.left)}</p><p>${T.desc}</p>${say('신고자',P.call.type==='child'?'(아이가 울먹인다) 엄마가… 안 보여요…':'경찰관님, 이쪽이에요!')}
  <p><b>현장 단서</b></p>${T.cl.map(x=>`<div class="clue">${x}</div>`).join('')}<p><b>어떻게 대응할까요?</b></p><div class="lst">${T.o.map((q,i)=>opt('c'+i,q[0],M.STATN[q[1]]+' 중심')).join('')}</div>`;
 }
 else if(P.kind==='dui'){
  h=head(P);
  if(P.step==='greet')h+=`<p>단속 지점에 차량이 멈췄습니다. 운전석 창문 쪽으로 다가갑니다.</p><div class="lst">${opt('g1','경례 후 “음주단속 중입니다. 협조 부탁드립니다.”','소속을 밝히고 목적을 고지')}${opt('g2','말없이 감지기를 창문 안으로 들이민다','빠르지만 불친절')}</div>`;
  if(P.step==='sense'){
   if(!P.sensed){P.sensed=1;P.sensor=d.bac>=.02?Math.random()<.96:(d.mouthwash?true:Math.random()<.03);P.obs=obsList(d)}
   h+=say(d.name,L.hi)+`<p><b>비접촉 음주감지기</b> — <b class="${P.sensor?'ng':'ok'}">${P.sensor?'● 알코올 감지':'● 미감지'}</b></p>${P.obs.map(o=>`<div class="clue">${o}</div>`).join('')}
   <div class="lst">${opt('pass','통과 — “안전운전 하세요”','감지 없음·정황 없음일 때')}${opt('exit','하차 요구 → 호흡측정기로 정밀 측정','감지되었거나 음주 정황이 있을 때')}${P.re?'':opt('re','30초 기다린 뒤 감지기 재측정','구강청결제·손소독제로 인한 오감지 확인')}${P.lic?'':opt('lic','운전면허증 제시 요구·조회','')}</div>${P.lic?`<p class="mut">면허 조회: <b>${d.lic}</b></p>`:''}`;
  }
  if(P.step==='exit'){
   if(d.pers==='refuse'&&!P.agreed){h+=say(d.name,L.me)+`<p>운전자가 측정을 거부합니다. 불응 고지 <b>${P.ref}회</b></p><div class="lst">${opt('notice','“측정에 불응하면 면허취소·형사처벌 대상입니다” 고지 후 재요구',`${P.ref}/3회`)}${opt('refuse','측정거부로 처리 (현행범 체포)','')}</div>`}
   else h+=say(d.name,P.agreed?'…알겠습니다. 불겠습니다.':L.ex)+`<p>운전자가 차에서 내렸습니다. 측정 전 조치를 고르세요.</p><div class="lst">${opt('rinse','생수로 입을 헹구게 한 뒤 측정','입 안에 남은 알코올로 수치가 높게 나오는 것을 방지')}${opt('norinse','바로 호흡측정기를 불게 한다','')}</div>`;
  }
  if(P.step==='measure'){
   h+=`<p>측정기 마우스피스를 새로 끼우고, 길게 불도록 안내합니다.</p><div class="cd" style="align-items:center"><span class="mut">호흡측정기</span><span class="big ${P.reading>=.03?'ng':'ok'}">${P.reading.toFixed(3)}%</span></div>`+say(d.name,P.reading>=.03?L.dr:L.ok);
   if(P.reading>=.03&&d.pers==='argue'&&!P.blood)h+=`<div class="lst">${opt('blood','채혈 요구를 받아들여 병원으로 동행','운전자 권리')}${opt('noblood','“호흡 측정으로 충분합니다” — 채혈 거절','')}</div>`;
   else h+=`<div class="lst">${opt('tojudge','처분 판단으로')}</div>`;
  }
  if(P.step==='judge'){
   const v=P.final;h+=`<p>최종 수치 <b>${v.toFixed(3)}%</b>${P.blood?' (채혈 결과)':''}. 처분을 고르세요.</p><div class="lst">${opt('j0',CATN[0],'귀가 조치')}${opt('j1',CATN[1],'')}${opt('j2',CATN[2],'')}</div>`;
  }
  if(P.step==='veh')h+=`<p>운전자는 더 이상 운전할 수 없습니다. 차량은 어떻게 할까요?</p><div class="lst">${opt('v1','대리운전 호출 또는 가족에게 인계','')}${opt('v2','견인 조치','')}${opt('v3','조심히 운전해서 귀가하라고 보낸다','')}</div>`;
 }
 else if(P.kind==='stop'){
  h=head(P);
  if(P.step==='greet')h+=`<p>갓길에 세운 차량 운전석으로 다가갑니다.</p><div class="lst">${opt('s1','소속·이름을 밝히고 정차 이유를 설명','경찰관 직무집행법상 고지')}${opt('s2','다짜고짜 면허증부터 요구','')}</div>`;
  if(P.step==='check'){if(!P.obs)P.obs=obsList(d);
   h+=say(d.name,PERS_LINES[d.pers].hi)+`<p>면허 조회: <b>${d.lic}</b> · 차량 조회: <b>${d.stolen?'도난 신고 차량':'이상 없음'}</b></p>${(P.car.viol||P.car.seenSpd)?`<div class="clue"><b>단속 근거</b> ${[P.car.viol?'신호위반 직접 목격':'',P.car.seenSpd?`과속 ${P.car.seenSpd}km/h 측정 (제한 60)`:''].filter(Boolean).join(' · ')}</div>`:''}${P.obs.map(o=>`<div class="clue">${o}</div>`).join('')}
   <div class="lst">${opt('sd','비접촉 감지기로 음주 확인','')}${opt('sv','신호위반 범칙금 통고 (승용 6만 원)','')}${opt('ss','과속 범칙금 통고','')}${opt('sb','안전띠 미착용 범칙금 통고 (3만 원)','')}${opt('sl','무면허·도난차량 → 현행범 체포','')}${opt('sw','이상 없음 — 안전운전 당부 후 보낸다','')}</div>`}
 }
 else if(P.kind==='arrest'){
  h=head(P);
  if(P.step==='approach')h+=P.ped?`<p>숨을 몰아쉬는 용의자에게 다가갑니다.</p><div class="lst">${opt('a1','“양손 보이게 하고 그 자리에 앉으세요” 지시','안전 확보')}${opt('a2','달려들어 바닥에 강하게 짓누른다','')}</div>`:`<p>멈춘 수배 차량에 다가갑니다. 운전자는 아직 차 안에 있습니다.</p><div class="lst">${opt('a1','거리를 두고 “시동 끄고 양손을 보이게 내리세요” 지시','안전 확보')}${opt('a2','바로 문을 열고 끌어낸다','')}</div>`;
  if(P.step==='miranda')h+=say(d.name,'왜 이러세요…')+`<div class="lst">${opt('m1','피의사실 요지·체포 이유·변호인 선임권·변명 기회를 고지','미란다 원칙')}${opt('m2','일단 수갑부터 채운다','')}</div>`;
 }
 show(h);
}
function done(P,extra){
 if(GR('cam')&&!P.camB){P.camB=1;P.pts.push(['바디캠 영상 기록',5])}
 if((SK().arrest||0)>=70&&!P.arB&&/체포|검거|Arrest/.test(P.title||'')){P.arB=1;P.pts.push(['체포 절차 훈련 이수',3])}
 let sc=P.pts.reduce((a,p)=>a+p[1],0);const s=S();FS.score+=sc;{let kd=0;for(const p of P.pts){const t=p[0]||'';if(/\uc704\ubc95|\uacfc\uc789|\ubb35\uc778|\uc9c1\ubb34 \uc18c\ud640|unlawful|excessive|neglect|ignoring/i.test(t)&&p[1]<0)kd-=3;else if(/\uc801\ubc95|\ubbf8\ub780\ub2e4|\uc900\uc218|lawful|rights read|by the book/i.test(t)&&p[1]>0)kd+=1}kd=clamp(kd,-9,3);if(kd){F0().karma=clamp(KAR()+kd,-100,100);karmaCheck()}}
 const reward=Math.max(0,Math.round(sc*4));if(reward)earnF('tax',reward);M.addXP(Math.max(5,Math.round(sc/2)));
 const g=sc>=50?'S':sc>=30?'A':sc>=10?'B':'C';
 M.save();
 show(`<h3 class="dh">${esc(P.title||'처리 결과')} — 결과 보고</h3><p class="big ${sc>=10?'ok':'ng'}">등급 ${g} · ${sc>=0?'+':''}${sc}점</p>
 <div class="bars">${P.pts.map(p=>`<span>${esc(p[0])}</span><span></span><b class="${p[1]>=0?'ok':'ng'}">${p[1]>=0?'+':''}${p[1]}</b>`).join('')}</div>
 ${extra||''}<p class="mut">💰 출동 세수 예산 +${fmt(reward)} · 현장 평가 누적 ${fmt(FS.score)} · ${s.day}일차</p><div class="lst">${opt('close','확인')}</div>`);
 FS.proc={kind:'result'};if(AD.on){const pr=FS.proc;setTimeout(()=>{if(FS.proc===pr){FS.proc=null;M.RT.lock=false;M.closeModal()}},2500)}
}
function fx(v){
 const P=FS.proc;if(!P)return;const s=S();
 if(v==='close'){FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P.kind==='call'&&P.call.cv&&v.startsWith('k_')){const c=P.call,C=CASEV[c.type],cv=c.cv,T=M.CT[c.type];
  if(v==='k_safe'||v==='k_rush'){const f=c.arrT/c.max;if(f<.35)add(P,'신속 출동',c.code<=1?10:5);if(c.esc)add(P,'늦은 도착 — 상황 악화',-8);
   if(v==='k_safe')add(P,'안전 확인 후 접근',6);else if(cv.danger)add(P,'위험 상황에 무방비 접근',-12);else add(P,'안전 확인 없이 접근',-2);P.step='talk';return render2()}
  if(v==='k_sep'){P.sep=1;add(P,'당사자 분리',5);return render2()}
  if(v.startsWith('k_h_')){P.heard[v.slice(4)]=1;add(P,'진술 청취',3);return render2()}
  if(v==='k_next'){if(!Object.keys(P.heard).length)add(P,'진술을 한 명도 듣지 않음',-10);P.step='check';return render2()}
  if(v.startsWith('k_e_')){const e=v.slice(4);P.chk[e]=1;if(cv.ev[e])add(P,'증거 확인',5);else add(P,'증거 확인',1);return render2()}
  if(v==='k_next2'){if(!Object.keys(cv.ev).some(e=>P.chk[e]))add(P,'확인 없이 판단',-8);P.step='act';return render2()}
  if(v.startsWith('k_a_')){const a=v.slice(4),act=C.acts.find(x=>x[0]===a),good=cv.ok.includes(a),alt=cv.alt.includes(a);
   add(P,good?'정확한 판단':alt?'수용 가능한 판단':'잘못된 판단',good?25:alt?10:-15);const dd=s.dist.find(z=>z.id===c.dist),ok=good||alt;
   if(ok){if(dd){dd.sat=clamp(dd.sat+T.s*(good?1:.5),0,100);dd.crime=clamp(dd.crime-2,0,100)}s.stats.solved++;s.today.solved++;earnF('tax',Math.round(T.rw*(good?1:.6)))}else{if(dd)dd.sat=clamp(dd.sat-T.s/2,0,100);s.stats.failed++;s.today.failed++}
   if(c.type==='gang'&&ok)gangIntel(good?40:20);
   finishCall(c);S().field.calls++;const no='MUMU-'+(2026+Math.floor((s.day||1)/365))+'-'+String(c.id*37%100000).padStart(5,'0');
   radio(`무무 1호, ${T.n} 현장 조치 완료. ${act[1]}.`,ok?'good':'warn','상황실 확인.');
   done(P,`<div class="cd" style="display:block"><p><b>사건 보고서</b> · 사건번호 ${no}</p><p><b>출동</b> 코드 ${c.code} · ${M.tm(c.arrT||0)} · <b>청취 진술</b> ${Object.keys(P.heard).length} · <b>확인 증거</b> ${Object.keys(P.chk).length}</p><p><b>사실관계</b> ${cv.truth}</p><p><b>조치</b> ${act[1]}</p><p><b>적용</b> ${act[2]}</p><p class="${ok?'ok':'ng'}"><b>${ok?'사건 해결':'미해결 — 재처리 필요'}</b></p></div>`);return}
 }
 if(P.kind==='call'){
  const i=+v.slice(1),T=M.CT[P.call.type],fit=T.o[i][2];let p=[.15,.55,.9][fit+1];if(FS.mumuOn&&T.mumu)p+=.1;const ok=Math.random()<p;
  const dd=s.dist.find(z=>z.id===P.call.dist);
  add(P,`대응: ${T.o[i][0]}`,fit===1?20:fit===0?8:-10);
  if(ok){add(P,'사건 해결',20);if(FS.mumuOn&&T.mumu)add(P,'무무 수색 도움',5);if(dd){dd.sat=clamp(dd.sat+T.s,0,100);dd.crime=clamp(dd.crime-2,0,100)}s.stats.solved++;s.today.solved++;earnF('tax',T.rw)}
  else{add(P,'미해결',-5);if(dd)dd.sat=clamp(dd.sat-T.s/2,0,100);s.stats.failed++;s.today.failed++}
  P.title=T.n;finishCall(P.call);S().field.calls++;done(P,`<p>${ok?'<b class="ok">사건 해결</b> · 사건 보상 +'+fmt(T.rw):'<b class="ng">미해결</b> — 추가 수사로 넘깁니다.'}</p>`);return;
 }
 if(P.kind==='stop'){const d=P.d;
  if(P.step==='greet'){add(P,v==='s1'?'소속·이유 고지':'고지 없이 요구',v==='s1'?8:-8);P.step='check';return render2()}
  if(v==='sd'){P.kind='dui';P.step='sense';P.title='음주 측정';P.ctx='stop';return render2()}
  const viol=d.lic!=='정상'||d.stolen;
  const traf=P.car.viol||P.car.seenSpd;
  if(v==='sb'){add(P,'안전띠 범칙금',d.belt?12:-10);if(d.belt&&!P.fB){P.fB=1;earnF('fine',30);S().field.tickets=(S().field.tickets||0)+1}}
  if(v==='sv'){add(P,P.car.viol?'신호위반 통고':'근거 없는 신호위반 통고',P.car.viol?15:-12);if(P.car.viol&&!P.fV){P.fV=1;earnF('fine',60);S().field.tickets=(S().field.tickets||0)+1}}
  if(v==='ss'){add(P,P.car.seenSpd?`과속 통고 (${P.car.seenSpd}km/h)`:'측정 없이 과속 통고',P.car.seenSpd?15:-12);if(P.car.seenSpd&&!P.fS){P.fS=1;const ov=P.car.seenSpd-60;earnF('fine',ov>60?120:ov>40?90:ov>20?60:30);S().field.tickets=(S().field.tickets||0)+1}}
  if(v==='sl'){if(viol){add(P,d.stolen?'도난차량 검거':'무면허 운전 적발',30);P.car.state='impound';P.car.gone=FS.t+10;P.car.pullLane=P.car.lane;FS.custody={name:d.name,why:d.stolen?'차량 절도':'무면허 운전'};FS.target={x:STN.x+96,y:STN.y+150,label:'경찰서로 호송'};S().field.arrests++;return done(P,'<p>피의자를 순찰차에 태웠습니다. <b>경찰서로 호송</b>하세요.</p>')}else add(P,'근거 없는 체포 시도',-30)}
  if(v==='sw'){add(P,'보내기',viol?-25:d.bac>=.03?-25:traf?-4:d.belt?2:8);if(d.bac>=.03)add(P,'음주 운전자 놓침',-10)}
  if(d.bac>=.03&&v!=='sd')add(P,'음주 감지 미실시',-5);
  if(v==='sv'||v==='ss'||v==='sb'){S().field.tickets=(S().field.tickets||0)+1}
  releaseCar(P.car);return done(P);
 }
 if(P.kind==='arrest'){const d=P.d;
  if(P.step==='approach'){add(P,v==='a1'?'안전 거리 확보·하차 지시':'무리한 제압',v==='a1'?12:-12);P.step='miranda';return render2()}
  if(P.step==='miranda'){M.sfx('cuff');add(P,v==='m1'?'미란다 원칙 고지':'미란다 원칙 미고지 — 체포 위법 소지',v==='m1'?20:-30);
   S().field.arrests++;
   if(P.ped&&P.ped.wantedWhy){P.ped.gone=1;add(P,`${P.ped.wantedWhy} 대상자 검거`,18);S().field.arrests++;FS.custody={name:d.name,why:P.ped.wantedWhy};FS.target={x:STN.x+96,y:STN.y+150,label:'경찰서로 호송'};return done(P,'<p>신병을 확보했습니다. <b>경찰서로 호송</b>하세요.</p>')}
   if(P.ped&&P.ped.drugB){P.ped.gone=1;P.ped.taken=1;P.ped.dn=d.name;add(P,'미란다 원칙 고지 후 수갑',6);const pp=P.ped;M.RT.lock=false;FS.proc=null;M.closeModal();return drugAfter(pp)}
   if(P.ped&&P.ped.gangR){P.ped.gone=1;const R=FS.raid;if(R){R.caught++;R.got.push(d.name)}add(P,'도주 조직원 검거',20);ftoast('도주 조직원 검거 — 일괄 송치 대상','good');raidCheck();return done(P)}
   if(P.ped&&P.ped.maj){P.ped.gone=1;add(P,`${P.ped.majWhy} 피의자 검거`,20);FS.custody={name:d.name,why:P.ped.majWhy};FS.target={x:STN.x+96,y:STN.y+150,label:'경찰서로 호송'};return done(P,'<p>수갑을 채웠습니다. 사건 현장에 남은 조치가 있으면 마무리하고 <b>경찰서로 호송</b>하세요.</p>')}
   if(P.ped){P.ped.gone=1;const call=FS.calls.find(c=>c.thief===P.ped);if(call)finishCall(call);add(P,'절도 용의자 검거',25);me('절도 용의자 검거. 호송 예정.');s.stats.solved++;s.today.solved++;const dd=s.dist.find(z=>z.id===distAt(PL.x,PL.y));if(dd){dd.crime=clamp(dd.crime-3,0,100);dd.sat=clamp(dd.sat+3,0,100)}
    FS.custody={name:d.name,why:'절도'};FS.target={x:STN.x+96,y:STN.y+150,label:'경찰서로 호송'};return done(P,'<p>수갑을 채워 연행합니다. 순찰차를 타고 <b>경찰서로 호송</b>하세요.</p>')}
   if(FS.suspect===P.car)FS.suspect=null;FS.calls=FS.calls.filter(c=>c.car!==P.car);P.car.state='impound';P.car.gone=FS.t+10;P.car.pullLane=P.car.lane;
   if(d.bac>=.03){P.kind='dui';P.ctx='chase';P.step='exit';P.ref=0;P.title='도주 운전자 음주 측정';return render2()}
   add(P,'수배 차량 검거',25);me('수배 차량 운전자 검거. 호송 예정.');FS.custody={name:d.name,why:d.stolen?'차량 절도':'수배'};FS.target={x:STN.x+96,y:STN.y+150,label:'경찰서로 호송'};
   return done(P,'<p>피의자를 순찰차에 태웠습니다. <b>경찰서로 호송</b>하세요.</p>')}
 }
 if(P.kind==='dui'){const d=P.d;
  if(P.step==='greet'){add(P,v==='g1'?'정중한 고지':'불친절한 응대',v==='g1'?5:-5);if(v==='g2'){const dd=s.dist.find(z=>z.id===distAt(P.car.x,P.car.y));if(dd)dd.sat=clamp(dd.sat-.5,0,100)}P.step='sense';return render2()}
  if(P.step==='sense'){
   if(v==='re'){P.re=1;P.sensor=d.bac>=.02?Math.random()<.96:Math.random()<.02;M.sfx('beep');return render2()}
   if(v==='lic'){P.lic=1;if(d.lic!=='정상')add(P,`면허 조회로 ${d.lic} 적발`,10);M.sfx('click');return render2()}
   if(v==='pass'){if(d.bac>=.03){add(P,'음주 운전자를 통과시킴',-30);cpStat('miss')}else add(P,'신속·정확한 통과',10);if(d.lic!=='정상'&&!P.lic)add(P,'면허 확인 누락',-5);cpStat('checked');releaseCar(P.car);return done(P)}
   if(v==='exit'){if(!P.sensor&&P.obs.length===1&&P.obs[0].startsWith('특이')&&d.bac<.03)add(P,'근거 없는 정밀 측정 (민원 소지)',-5);P.step='exit';return render2()}
  }
  if(P.step==='exit'){
   if(v==='notice'){P.ref++;M.sfx('radio');if(!d.hard&&Math.random()<.45){P.agreed=1}return render2()}
   if(v==='refuse'){if(P.ref>=3)add(P,'불응 고지 3회 후 측정거부 처리',15);else add(P,`불응 고지 ${P.ref}회뿐 — 측정거부 성립 다툼`,-20);
    cpStat('ref');cpStat('checked');P.final=null;add(P,'측정거부: 면허취소·형사입건',P.ref>=3?10:0);P.step='veh';P.refused=1;return render2()}
   if(v==='rinse'||v==='norinse'){P.rinse=v==='rinse';add(P,P.rinse?'입 헹굼 후 측정':'입 헹굼 생략 — 수치 왜곡 위험',P.rinse?10:-10);
    P.reading=Math.max(0,d.bac+(!P.rinse&&d.recent?rnd(.012,.03):0)+rnd(-.002,.002));P.reading=Math.round(P.reading*1000)/1000;P.step='measure';M.sfx('beep');return render2()}
  }
  if(P.step==='measure'){
   if(v==='blood'){P.blood=1;add(P,'채혈 요구 수용',10);P.final=Math.round(d.bac*1.03*1000)/1000;S().min+=40;ftoast('병원 채혈 동행 (40분 소요)');P.step='judge';return render2()}
   if(v==='noblood'){add(P,'채혈 요구 거절 — 위법 소지',-25);P.final=P.reading;P.step='judge';return render2()}
   if(v==='tojudge'){P.final=P.reading;P.step='judge';return render2()}
  }
  if(P.step==='judge'){const want=cat(P.final),got=+v.slice(1);
   add(P,got===want?'처분 판단 정확':`처분 판단 오류 (정답: ${['기준 미만','면허정지','면허취소'][want]})`,got===want?25:-25);
   if(!P.rinse&&d.recent&&cat(d.bac)!==cat(P.reading))add(P,'입 헹굼 생략으로 실제보다 높은 수치',-10);
   cpStat('checked');if(want>=1)cpStat(want===1?'susp':'rev');
   if(got===0||want===0){releaseCar(P.car);if(P.ctx==='chase')FS.custody=null;return done(P,legal(P))}
   P.step='veh';return render2()}
  if(P.step==='veh'){add(P,v==='v1'?'대리운전·가족 인계':v==='v2'?'견인 조치':'음주 운전자에게 운전대를 다시 맡김',v==='v1'?10:v==='v2'?8:-30);
   const dd=s.dist.find(z=>z.id===distAt(P.car.x,P.car.y));if(dd&&v!=='v3'){dd.crime=clamp(dd.crime-1,0,100);dd.sat=clamp(dd.sat+.3,0,100)}
   if(v==='v3')releaseCar(P.car);else{P.car.state='impound';P.car.pullLane=P.car.lane;P.car.gone=FS.t+12}
   if(P.ctx==='chase'){FS.custody={name:d.name,why:P.refused?'음주측정 거부·도주':'음주운전·도주'};FS.target={x:STN.x+96,y:STN.y+150,label:'경찰서로 호송'}}
   s.stats.solved++;s.today.solved++;
   return done(P,legal(P)+(P.ctx==='chase'?'<p>피의자를 순찰차에 태웠습니다. <b>경찰서로 호송</b>하세요.</p>':''))}
 }
}
function legal(P){const d=P.d;return `<div class="clue"><b>실제 수치 ${d.bac.toFixed(3)}%</b>${P.reading!==undefined?` · 측정 ${P.reading.toFixed(3)}%`:''}<br>도로교통법: 0.03% 이상 운전 금지 · 0.03~0.08% 미만 면허정지(벌점 100점) · 0.08% 이상 또는 측정거부 면허취소. 측정 전 입 헹굼, 운전자의 채혈 요구 수용, 불응 시 불이익 고지가 핵심 절차입니다.</div>`}
function cpStat(k){if(FS.cp)FS.cp.st[k]=(FS.cp.st[k]||0)+1;const f=S().field;f.dui[k]=(f.dui[k]||0)+1}
function releaseCar(c){if(!c||c.dead)return;c.state='drive';c.cpDone=FS.cp?FS.cp.id:-1;c.stopT=.8;if(FS.pull===c)FS.pull=null}

/* ================= UPDATE ================= */
/* ================= 터치 이동 · 자동 운전 ================= */
const AP={on:false,pts:[],dest:null,follow:null,mode:'',re:0,stuck:0,rev:0,onArrive:null};
function apStop(msg){AP.on=false;AP.pts=[];AP.dest=null;AP.follow=null;AP.onArrive=null;if(msg)ftoast(msg)}
function heapPush(h,n,f){h.push([f,n]);let i=h.length-1;while(i>0){const p=(i-1)>>1;if(h[p][0]<=h[i][0])break;[h[p],h[i]]=[h[i],h[p]];i=p}}
function heapPop(h){const top=h[0],last=h.pop();if(h.length){h[0]=last;let i=0;for(;;){const l=2*i+1,r=l+1;let m=i;if(l<h.length&&h[l][0]<h[m][0])m=l;if(r<h.length&&h[r][0]<h[m][0])m=r;if(m===i)break;[h[m],h[i]]=[h[i],h[m]];i=m}}return top}
function walkPath(x,y,tx,ty){
 const free=t=>SOL[t]===0;let s0=ti(clamp(x>>4,0,MT-1),clamp(y>>4,0,MT-1)),g0=ti(clamp(tx>>4,0,MT-1),clamp(ty>>4,0,MT-1));
 if(!free(g0)){let best=-1,bd=1e9;for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++){const gx=(g0%MT)+dx,gy=((g0/MT)|0)+dy;if(gx<0||gy<0||gx>=MT||gy>=MT)continue;const t=ti(gx,gy);if(free(t)&&dx*dx+dy*dy<bd){bd=dx*dx+dy*dy;best=t}}if(best<0)return null;g0=best;tx=(g0%MT)*16+8;ty=((g0/MT)|0)*16+8}
 const G=new Float32Array(MT*MT).fill(1e9),came=new Int32Array(MT*MT).fill(-1),h=[],gx=g0%MT,gy=(g0/MT)|0;G[s0]=0;heapPush(h,s0,0);let it=0;
 while(h.length&&it++<20000){const [,n]=heapPop(h);if(n===g0)break;const nx=n%MT,ny=(n/MT)|0;
  for(const [dx,dy,c] of [[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.41],[1,-1,1.41],[-1,1,1.41],[-1,-1,1.41]]){const ax=nx+dx,ay=ny+dy;if(ax<0||ay<0||ax>=MT||ay>=MT)continue;const t=ti(ax,ay);if(!free(t))continue;if(dx&&dy&&(!free(ti(nx+dx,ny))||!free(ti(nx,ny+dy))))continue;
   const ng=G[n]+c;if(ng<G[t]){G[t]=ng;came[t]=n;heapPush(h,t,ng+Math.hypot(ax-gx,ay-gy))}}}
 if(came[g0]<0&&g0!==s0)return null;const tiles=[];for(let n=g0;n!==s0&&n>=0;n=came[n])tiles.push(n);tiles.reverse();
 const pts=tiles.map(t=>[(t%MT)*16+8,((t/MT)|0)*16+8]);if(pts.length)pts[pts.length-1]=[tx,ty];else pts.push([tx,ty]);
 const los=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/4);for(let i=1;i<n;i++){const u=i/n,px=a[0]+(b[0]-a[0])*u,py=a[1]+(b[1]-a[1])*u;if(solid(px-3,py-3)||solid(px+3,py+3)||solid(px+3,py-3)||solid(px-3,py+3))return false}return true};
 const out=[];let cur=[x,y],i=0;while(i<pts.length){let j=pts.length-1;while(j>i&&!los(cur,pts[j]))j--;out.push(pts[j]);cur=pts[j];i=j+1}return out;
}
const RC=k=>k*BW+80;
function roadProj(x,y){let best=null;for(let k=0;k<=NB;k++){const cx=RC(k);const dv=Math.abs(x-cx);if(!best||dv<best.d)best={d:dv,axis:'v',k,x:cx,y:clamp(y,32,RC(NB))};const dh=Math.abs(y-cx);if(dh<best.d)best={d:dh,axis:'h',k,x:clamp(x,32,RC(NB)),y:cx}}return best}
function roadEnds(p){if(p.axis==='v'){const j=clamp(Math.floor((p.y-80)/BW),0,NB-1);return [[p.k,j],[p.k,Math.min(NB,j+1)]]}const i=clamp(Math.floor((p.x-80)/BW),0,NB-1);return [[i,p.k],[Math.min(NB,i+1),p.k]]}
function drivePath(x,y,tx,ty){
 const sp=roadProj(x,y),dp=roadProj(tx,ty),N=(NB+1)*(NB+1),id=(i,j)=>j*(NB+1)+i,D=new Float32Array(N).fill(1e9),came=new Int32Array(N).fill(-1),done=new Uint8Array(N);
 const ns=(n)=>[n%(NB+1),(n/(NB+1))|0];
 const same=sp.axis===dp.axis&&sp.k===dp.k&&JSON.stringify(roadEnds(sp))===JSON.stringify(roadEnds(dp));
 let legs;
 if(same)legs=[[sp.x,sp.y],[dp.x,dp.y]];
 else{for(const [i,j] of roadEnds(sp)){const n=id(i,j),c=Math.hypot(RC(i)-sp.x,RC(j)-sp.y);if(c<D[n])D[n]=c}
  for(;;){let n=-1,b=1e9;for(let q=0;q<N;q++)if(!done[q]&&D[q]<b){b=D[q];n=q}if(n<0)break;done[n]=1;const [i,j]=ns(n);for(const [a,c2] of [[1,0],[-1,0],[0,1],[0,-1]]){const ai=i+a,aj=j+c2;if(ai<0||aj<0||ai>NB||aj>NB)continue;const m=id(ai,aj),nd=D[n]+BW;if(nd<D[m]){D[m]=nd;came[m]=n}}}
  let best=-1,bc=1e9;for(const [i,j] of roadEnds(dp)){const n=id(i,j),c=D[n]+Math.hypot(RC(i)-dp.x,RC(j)-dp.y);if(c<bc){bc=c;best=n}}
  const nodes=[];for(let n=best;n>=0;n=came[n])nodes.push(n);nodes.reverse();
  legs=[[sp.x,sp.y],...nodes.map(n=>{const [i,j]=ns(n);return [RC(i),RC(j)]}),[dp.x,dp.y]]}
 const c=[legs[0]];for(let i=1;i<legs.length;i++){const a=c[c.length-1],b=legs[i];if(Math.hypot(b[0]-a[0],b[1]-a[1])<2)continue;c.push(b)}
 const seg=[];for(let i=0;i+1<c.length;i++){const a=c[i],b=c[i+1],vert=Math.abs(b[1]-a[1])>Math.abs(b[0]-a[0]);const dir=vert?(b[1]>a[1]?1:3):(b[0]>a[0]?0:2);
  const lane=vert?a[0]+(dir===1?-40:40):a[1]+(dir===0?40:-40);seg.push({vert,dir,lane,a,b})}
 const pts=[];if(!solid(sp.x,sp.y)&&Math.hypot(sp.x-x,sp.y-y)>24)pts.push([sp.x,sp.y]);
 for(let i=0;i<seg.length;i++){const s1=seg[i],s2=seg[i+1];if(s2&&s2.vert!==s1.vert){pts.push(s1.vert?[s1.lane,s2.lane]:[s2.lane,s1.lane])}else if(!s2){pts.push(s1.vert?[s1.lane,s1.b[1]]:[s1.b[0],s1.lane])}}
 return pts;
}
function apGo(tx,ty,opts){opts=opts||{};AP.dest=[tx,ty];AP.follow=opts.follow||null;AP.onArrive=opts.onArrive||null;AP.mode=PL.car?'car':'foot';AP.re=0;AP.stuck=0;AP.rev=0;
 AP.pts=PL.car?drivePath(PL.car.x,PL.car.y,tx,ty):walkPath(PL.x,PL.y,tx,ty);
 if(!AP.pts||!AP.pts.length){AP.on=false;if(!AD.on)ftoast('그곳으로 가는 길을 찾지 못했어요','warn');return false}AP.on=true;return true}
function apStep(dt){
 if(AP.mode!==(PL.car?'car':'foot')){if(AP.dest)apGo(AP.dest[0],AP.dest[1],{follow:AP.follow,onArrive:AP.onArrive});else apStop();return null}
 if(AP.follow){if(AP.follow.dead||AP.follow.gone){apStop('목표를 놓쳤어요');return null}AP.re-=dt;if(AP.re<=0){AP.re=1.2;apGo(AP.follow.x,AP.follow.y,{follow:AP.follow,onArrive:AP.onArrive})}}
 const pts=AP.pts;if(!AP.on||!pts||!pts.length){if(AP.on&&pts&&!pts.length&&PL.car){const f=AP.onArrive;apStop();if(f)f()}return null}
 if(!PL.car){while(pts.length&&Math.hypot(pts[0][0]-PL.x,pts[0][1]-PL.y)<4)pts.shift();
  if(!pts.length){const f=AP.onArrive;apStop();if(f)f();return [0,0]}
  const dx=pts[0][0]-PL.x,dy=pts[0][1]-PL.y,d=Math.hypot(dx,dy);return [dx/d*(d>30?1:.8),dy/d*(d>30?1:.8)]}
 const c=PL.car,v=c.spd||0;while(pts.length>1&&Math.hypot(pts[0][0]-c.x,pts[0][1]-c.y)<20)pts.shift();
 const [tx,ty]=pts[0],dx=tx-c.x,dy=ty-c.y,d=Math.hypot(dx,dy),last=pts.length===1;
 if(last&&d<14){if(Math.abs(v)>8)return [0,1];const f=AP.onArrive;if(!AP.follow){apStop('도착했어요');if(f)f()}return [0,0]}
 const fx=Math.sin(c.ang),fy=-Math.cos(c.ang);let blk=null,bal=999;for(const o of FS.cars){if(o===c||(AP.follow&&o===AP.follow))continue;const ox=o.x-c.x,oy=o.y-c.y,al=ox*fx+oy*fy,lt=Math.abs(ox*fy-oy*fx);const la=Math.max(60,40+Math.abs(v)*.6);if(al>0&&al<la&&lt<14&&al<bal){bal=al;blk=o}}
 if(blk&&!last&&(c.siren||blk.state!=='drive'||blk.spd<5)){AP.bt=(AP.bt||0)+dt;if(c.siren||AP.bt>1.5){AP.ov=FS.t+1.4;AP.bt=0}}else AP.bt=0;
 let ex=tx,ey=ty;if(AP.ov>FS.t&&!last){ex-=Math.cos(c.ang)*22;ey-=Math.sin(c.ang)*22}
 let da=Math.atan2(ex-c.x,-(ey-c.y))-c.ang;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
 const MAXV=c.siren?190:140;let want=last?Math.min(MAXV,20+d*1.4):(d<80?Math.max(55,MAXV*.45):MAXV);if(Math.abs(da)>.6)want=Math.min(want,45);
 if(AP.follow&&AP.follow.l&&AP.follow!==FS.suspect){const f=AP.follow,fd=Math.hypot(f.x-c.x,f.y-c.y);if(fd<70){want=Math.min(want,fd<36?0:Math.max(12,(f.spd||0)+(fd-40)*.8))}}
 if(Math.abs(v)>20){for(const o of FS.cars){if(o===c||o===FS.suspect||(AP.follow&&o===AP.follow))continue;if(Math.abs(o.x-c.x)>110||Math.abs(o.y-c.y)>110)continue;const dv=o.state==='drive'&&DV[o.dir]?DV[o.dir]:[0,0],os=o.state==='drive'?(o.spd||0):0;let hit=0;for(const t of [.25,.5,.8]){if(Math.hypot(o.x+dv[0]*os*t-(c.x+fx*v*t),o.y+dv[1]*os*t-(c.y+fy*v*t))<16){hit=t;break}}if(hit){want=Math.min(want,hit<.3?0:25);break}}}
 if(blk){const bs=blk.spd||Math.hypot(blk.vx||0,blk.vy||0)||0;if(AP.ov>FS.t)want=Math.min(want,bal<30?28:60);else want=Math.min(want,bal<34?0:Math.max(30,bs+Math.max(0,bal-50)*.8))}
 if(!PL.car)return null;
 if(Math.abs(v)<4&&(want>20||blk)){AP.stuck+=dt;if(AP.stuck>(want>20?2.2:5)){AP.stuck=0;AP.rev=.9;AP.ov=FS.t+2.5}}else AP.stuck=0;
 if(AP.rev>0){AP.rev-=dt;if(AP.rev<=0&&AP.dest)apGo(AP.dest[0],AP.dest[1],{follow:AP.follow,onArrive:AP.onArrive});return [-Math.sign(da)||1,1]}
 const st=clamp(da*2.4,-1,1);let th=v<want-6?-1:v>want+12?.7:-.25;if(want===0)th=v>3?1:0;
 return [st,th];
}
function tapWorld(wx,wy){if(PL.boat)return;if(FS.rts&&!FS.rMode&&rtsUnits().length){rtsTap(wx,wy);return}if(FS.rMode&&FS.rally&&FS.rally.state==='active'&&FS.rally.sh){riotTap(wx,wy);return}
 M.audioInit();
 if(FS.inside){FS.inside.tgt=[wx,wy];return}
 if(PL.car&&Math.hypot(wx-PL.car.x,wy-PL.car.y)<20){if(AP.on){apStop('자동 운전 정지')}return}
 if(!PL.car&&Math.hypot(wx-PL.x,wy-PL.y)<12){if(AP.on)apStop('이동 정지');return}
 if(PL.car&&FS.suspect&&FS.suspect.state==='flee'&&Math.hypot(wx-FS.suspect.x,wy-FS.suspect.y)<30){apGo(FS.suspect.x,FS.suspect.y,{follow:FS.suspect});ftoast('도주 차량 자동 추격');return}
 if(!PL.car){const pc=FS.cars.find(o=>o.kind==='police'&&o.state==='parked'&&Math.hypot(o.x-wx,o.y-wy)<18);
  if(pc){apGo(pc.x+12,pc.y,{onArrive:()=>{if(pc.state==='parked'&&Math.hypot(pc.x-PL.x,pc.y-PL.y)<30)enter(pc)}});return}}
 const ok=apGo(wx,wy);if(ok){FS.tapFx={x:wx,y:wy,t:0}}
}
function apGoTarget(){const tg=FS.custody?{x:STN.x+96,y:STN.y+150}:FS.suspect&&FS.suspect.state!=='caught'?FS.suspect:FS.rally&&FS.rally.state==='call'?FS.rally:FS.fest&&FS.fest.state==='call'?FS.fest:FS.plow?FS.plow.car:FS.target;
 if(!tg){ftoast('지금은 목표가 없어요. 지도를 누르면 그곳으로 갑니다','warn');return}
 if(FS.inside)inExit();if(!PL.car&&Math.hypot(tg.x-PL.x,tg.y-PL.y)>420)boardAny();
 if(tg===FS.suspect||(FS.plow&&tg===FS.plow.car))apGo(tg.x,tg.y,{follow:tg});else apGo(tg.x,tg.y);ftoast(PL.car?'목표까지 자동 운전':'목표까지 이동')}
/* ================= 경찰 자동화 — 동행 팀·호위 순찰차·단속조·지원 출동 ================= */
const AUTO_D={squad:10,escort:3,crew:6,sup:4,backup:1,arrest:1,cp:1,chat:1,cmd:0,adDrug:1,adGang:1,adPark:1,adStop:1,adHot:1,adBoard:1};
const ADO=k=>{const a=Object.assign({},AUTO_D,S().set.auto||{});return a[k]};
function capOf(k,r){const p=F0().post;let c=CAPS[k][r];if(k==='squad'){if(p==='crime'||p==='cid')c=r>=3?10:2;else if(p==='riot')c=r>=4?10:4;else if(p==='mobile')c=Math.max(c,4);c=Math.max(1,c)}if(p==='mobile'&&k==='escort')c+=1;if(p==='traffic'&&(k==='crew'||k==='escort'))c+=k==='crew'?2:1;return c}
function AS(){const s=S().set;s.auto=Object.assign({},AUTO_D,s.auto||{});const a=Object.assign({},s.auto),r=prank();for(const k in CAPS)a[k]=Math.min(a[k],capOf(k,r));a.squad=Math.max(1,a.squad);return a}
const SURK=['김','이','박','최','정','강','조','윤','장','임','한','오','서','신','권','황'],RANKK=['순경','순경','경장','경장','경사'];
let OID=0;
function mkOfc(x,y,role,col){const p=role==='squad'?F0().post:'',cr=p==='crime'||p==='cid',us=CTRY()==='us',r=cr?'형사':p==='csi'?'감식관':us?pick(['경관','경관','경사']):pick(RANKK),n=us?pick(USLN):pick(SURK);if(role==='squad'&&cr)col=pick(['#4a4f5a','#6b5a44','#3d4a3a','#5a4040','#2f3542']);if(role==='squad'&&p==='riot')col='#27304a';if(role==='squad'&&p==='csi')col='#e8e8e8';return {id:++OID,x,y,ang:0,ph:0,role,post:p,col:col||'#2f5bb7',name:RL()==='en'?({'경관':'Officer','경사':'Sgt.','형사':'Det.','감식관':'CSI'}[r]||r)+' '+n:n+' '+r,job:null,t:0}}
const ofree=(x,y)=>!solid(x-3,y-3)&&!solid(x+3,y-3)&&!solid(x-3,y+3)&&!solid(x+3,y+3);
function ofcMove(o,tx,ty,sp,dt){const dx=tx-o.x,dy=ty-o.y,d=Math.hypot(dx,dy);if(d<2.5){o.ph=0;o.sd=0;return true}
 const st=Math.min(d,sp*dt),ux=dx/d,uy=dy/d;
 o.pk=(o.pk||0)+dt;if(o.pk>1){if(o.pd!=null&&o.pd-d<4&&d>14){o.stk=(o.stk||0)+o.pk}else o.stk=0;o.pd=d;o.pk=0}
 if(o.stk>2.5){o.stk=0;o.sd=0;for(let r=8;r<60;r+=6)for(let k=0;k<8;k++){const a=k*.785,nx=tx+Math.cos(a)*r,ny=ty+Math.sin(a)*r;if(ofree(nx,ny)){o.x=nx;o.y=ny;return false}}}
 const sd=o.sd||(Math.random()<.5?1:-1);
 for(const a0 of [0,.5,1,1.6,2.3,-.5,-1,-1.6,-2.3]){const a=a0===0?0:a0*sd,c=Math.cos(a),s2=Math.sin(a),vx=ux*c-uy*s2,vy=ux*s2+uy*c;if(ofree(o.x+vx*st,o.y+vy*st)){o.x+=vx*st;o.y+=vy*st;o.sd=a===0?0:sd;const na=Math.atan2(vx,-vy);let df=na-(o.ang||0);df=Math.atan2(Math.sin(df),Math.cos(df));o.ang=(o.ang||0)+df*Math.min(1,dt*12);o.ph+=dt*sp/6;return false}}
 if(!ofree(o.x,o.y)){o.x+=ux*st;o.y+=uy*st}return false}
function allOfc(){return (FS.squad||[]).filter(o=>!o.in).concat(FS.crew||[],FS.supO||[],FS.kc||[],(FS.spikes||[]).map(k=>k.o),...(FS.cps||[]).map(c=>c.ofs||[]),...(FS.units||[]).map(u=>u.ofs))}
function ofcNear(x,y,r){return allOfc().find(o=>!o.down&&!o.hosp&&Math.hypot(o.x-x,o.y-y)<r)}
function autoSay(m,reply){if(AS().chat)radio(m,'good',reply);else ftoast(m,'good')}
function autoArrestPed(p,o){if(p.gone||p.state!=='caught'||(FS.proc&&FS.proc.ped===p))return;p.gone=1;S().field.arrests++;S().stats.solved++;S().today.solved++;FS.score+=12;M.addXP(4);earnF('tax',80);M.sfx('cuff');
 autoSay(`${o?o.name:'동행 경찰관'}, 절도 피의자 현행범 체포. 미란다 원칙 고지 완료, 호송 차량 요청.`,'상황실 확인. 호송차 보내겠다.')}
function reqSupport(){const A=AS();FS.supC=(FS.supC||[]).filter(c=>!c.dead&&c.state==='sup');
 if(FS.supC.length>=A.sup){ftoast('지원 순찰차가 이미 출동했습니다','warn');return false}
 const k0=Math.round((PL.x-80)/BW),m0=Math.round((PL.y-80)/BW);let made=0;
 for(let i=FS.supC.length;i<A.sup;i++){let c=null;
  for(let tr=0;tr<12&&!c;tr++){const k=clamp(k0+ri(-3,3),0,NB),m=clamp(m0+ri(-3,3),0,NB),x=k*BW+80,y=m*BW+80,d=Math.hypot(x-PL.x,y-PL.y);if(d<300||d>820)continue;const pts=drivePath(x,y,PL.x,PL.y);if(!pts||!pts.length)continue;
   c=mkCar({x,y,ang:0,kind:'police',col:'#f2f4f8',model:'지원 순찰차',plate:`경찰 ${ri(10,99)}-${ri(10,99)}`,state:'sup',spd:0});c.pts=pts;c.siren=true;c.l=24;c.call=`무무 ${21+i}호`;c.arr=0;c.eta=d}
  if(c){FS.cars.push(c);FS.supC.push(c);made++}}
 if(!made){ftoast('근처에 출동 가능한 순찰차가 없습니다','warn');return false}
 M.sfx('radio');radio(`무무 1호, 현 위치 지원 요청. 순찰차 ${made}대 요망.`,'warn',`상황실에서 ${FS.supC.map(c=>c.call).join('·')}, 무무 1호 위치로 긴급 출동. 코드 2.`);
 later(3,()=>autoSay(`${FS.supC[0]?FS.supC[0].call:'지원 차량'}, 출동. 도착까지 약 ${Math.max(1,Math.round(FS.supC[0]?FS.supC[0].eta/140:1))}분.`));return true}
function reqSWAT(auto){if(FS.swatC&&!FS.swatC.dead&&FS.swatC.state==='sup'){if(!auto)ftoast('경찰특공대가 이미 출동했습니다','warn');return false}
 if(FS.t<(FS.swatCd||0)){if(!auto)ftoast(`경찰특공대 재출동 준비 중 (${Math.ceil(FS.swatCd-FS.t)}초)`,'warn');return false}
 let sx=SWB.x,sy=SWB.y,pts=drivePath(sx,sy,PL.x,PL.y);if(!pts||!pts.length){const k=Math.round((SWB.x-80)/BW),m=Math.round((SWB.y-80)/BW);sx=k*BW+80;sy=m*BW+80;pts=drivePath(sx,sy,PL.x,PL.y)}
 if(!pts||!pts.length){ftoast('특공대 출동 경로를 찾지 못했습니다','warn');return false}
 const c=mkCar({x:sx,y:sy,ang:0,kind:'police',vt:'swatv',col:'#16181d',model:'경찰특공대 전술차량',plate:'특공 01',state:'sup',spd:0});c.pts=pts;c.siren=true;c.l=30;c.call='특공 1호';c.arr=0;c.swat=1;c.eta=Math.hypot(sx-PL.x,sy-PL.y);
 FS.cars.push(c);FS.supC=(FS.supC||[]).concat(c);FS.swatC=c;FS.swatCd=FS.t+150;M.sfx('radio');
 radio(auto?'상황실, 무무 1호! 현장 대응 불가, 경찰특공대 지원 요청!':'무무 1호, 경찰특공대 출동 요청. 다수 피의자 무력 저항.','bad','상황실에서 특공 1호, 무무 1호 위치로 긴급 출동. 코드 3.');
 later(4,()=>autoSay(`특공 1호, 대원 6명 탑승 출동. 도착까지 약 ${Math.max(1,Math.round(c.eta/150))}분.`));return true}
function escalate(why){if(!AS().backup)return;if(FS.t<(FS.escT||0))return;FS.escT=FS.t+25;
 const F=fighters().length,down=(FS.hurt||[]).filter(o=>FS.t-(o.downT||0)<120).length;
 M.sfx('radio');radio(`무무 1호, ${why}. 현 인원으로 대응 불가, 지원 바람!`,'bad','상황실 확인. 인근 순찰차 투입한다.');
 later(1.5,()=>reqSupport());if(F>=3||down>=2||PL.down)later(3,()=>reqSWAT(true))}
function supReturn(){const n=(FS.supC||[]).length;if(!n){ftoast('현장에 지원 인력이 없습니다','warn');return}
 for(const c of FS.supC){c.state='drive';c.siren=false;c.vmax=70;c.dec='';c.turn=-1;const v=Math.abs(Math.sin(c.ang))>.7;c.dir=v?(Math.sin(c.ang)>0?0:2):(Math.cos(c.ang)>0?3:1);c.lane=laneOf(c.dir,Math.round(((c.dir%2?c.x:c.y)-80)/BW))}
 FS.supC=[];FS.supO=[];autoSay('무무 1호, 지원 인력 현장 해제. 각자 순찰 구역으로 복귀 바람.','지원 차량 복귀.')}
function supCar(c,dt){if(c.arr){c.spd=0;c.vx=c.vy=0;return}
 const q=c.pts[0];if(!q){c.arr=1;return}
 const dx=q[0]-c.x,dy=q[1]-c.y,d=Math.hypot(dx,dy);if(d<10){c.pts.shift();if(!c.pts.length||(!c.dest&&Math.hypot(c.x-PL.x,c.y-PL.y)<70))arriveSup(c);return}
 const ta=Math.atan2(dx,-dy);let da=ta-c.ang;while(da>Math.PI)da-=Math.PI*2;while(da<-Math.PI)da+=Math.PI*2;c.ang+=clamp(da,-dt*4,dt*4);
 const tgt=Math.abs(da)>.6?45:Math.min(150,d*2+50);c.spd+=clamp(tgt-c.spd,-260*dt,90*dt);
 c.x+=Math.sin(c.ang)*c.spd*dt;c.y-=Math.cos(c.ang)*c.spd*dt;c.vx=Math.sin(c.ang)*c.spd;c.vy=-Math.cos(c.ang)*c.spd;
 if(!c.dest&&Math.hypot(c.x-PL.x,c.y-PL.y)<70)arriveSup(c)}
function arriveSup(c){if(c.arr)return;c.arr=1;c.pts=[];c.spd=0;M.sfx('door');if(c.home){c.dead=1;return}if(c.riotBus){c.state='parked';c.siren=false;c.riotBus(c);return}if(c.unit){unitArrive(c);return}FS.supO=FS.supO||[];
 if(c.swat){for(let i=0;i<6;i++){const o=mkOfc(c.x+((i%3)-1)*10,c.y+8+(i>2?10:0),'sup');o.swat=1;o.ohp=160;o.name=(RL()==='en'?'SWAT ':'특공대원 ')+o.name.split(' ')[0];if(!ofree(o.x,o.y)){o.x=PL.x+rnd(-10,10);o.y=PL.y+rnd(-10,10)}o.car=c;o.slot=FS.supO.length;FS.supO.push(o)}autoSay('특공 1호 현장 도착. 대원 6명 전개, 진압 개시!','무무 1호 확인. 특공대 진입 지휘한다.');return}
 for(let i=0;i<2;i++){const o=mkOfc(c.x+(i?10:-10),c.y+6,'sup');if(!ofree(o.x,o.y)){o.x=PL.x+rnd(-8,8);o.y=PL.y+rnd(-8,8)}o.car=c;o.slot=FS.supO.length;FS.supO.push(o)}
 autoSay(`${c.call} 현장 도착. 경찰관 2명 하차, 현장 지원 개시.`)}
function escortUpdate(dt,A){FS.trail=FS.trail||[];
 if(PL.car){const L=FS.trail[0];if(!L||Math.hypot(L[0]-PL.x,L[1]-PL.y)>6){FS.trail.unshift([PL.x,PL.y,PL.car.ang]);if(FS.trail.length>160)FS.trail.length=160}}
 let es=FS.cars.filter(c=>c.state==='escort'&&!c.dead);
 es.filter(c=>c.slot>A.escort).forEach(c=>{c.state='drive';c.siren=false;c.vmax=70;c.dec='';c.turn=-1;c.dir=Math.abs(Math.sin(c.ang))>.7?(Math.sin(c.ang)>0?0:2):(Math.cos(c.ang)>0?3:1);c.lane=laneOf(c.dir,Math.round(((c.dir%2?c.x:c.y)-80)/BW))});
 es=es.filter(c=>c.slot<=A.escort);
 if(PL.car&&es.length<A.escort&&FS.trail.length>(es.length+1)*8){const used=new Set(es.map(c=>c.slot));let sl=1;while(used.has(sl))sl++;const q=FS.trail[Math.min(FS.trail.length-1,sl*8)];
  const c=mkCar({x:q[0],y:q[1],ang:q[2],kind:'police',col:'#f2f4f8',model:'호위 순찰차',plate:`경찰 ${ri(10,99)}-${ri(10,99)}`,state:'escort',spd:0});c.slot=sl;c.l=24;c.call=`무무 ${10+sl}호`;FS.cars.push(c);
  if(!FS.escSaid||FS.t-FS.escSaid>20){FS.escSaid=FS.t;autoSay(`${c.call}, 무무 1호 후미 합류. 대형 유지하며 동행 순찰.`)}}
 for(const c of es){if(!PL.car){c.spd=Math.max(0,c.spd-200*dt);c.vx=c.vy=0;continue}
  const q=FS.trail[Math.min(FS.trail.length-1,c.slot*8)];if(!q)continue;const dx=q[0]-c.x,dy=q[1]-c.y,d=Math.hypot(dx,dy),k=Math.min(1,dt*(d>60?6:3.5));
  c.x+=dx*k;c.y+=dy*k;let da=q[2]-c.ang;while(da>Math.PI)da-=Math.PI*2;while(da<-Math.PI)da+=Math.PI*2;c.ang+=da*Math.min(1,dt*5);
  c.spd=PL.car.spd;c.vx=dx/(dt||1)*k;c.vy=dy/(dt||1)*k;c.siren=PL.car.siren}}
function crewUpdate(dt,A){const cp=FS.cp;
 if(!cp||!A.cp||!A.crew){FS.crew=[];return}
 FS.crew=FS.crew||[];if(FS.crew.cid!==cp.id){FS.crew=[];FS.crew.cid=cp.id}
 const vert=cp.axis==='v',r0=cp.road*BW,home=i=>{const off=(i-(A.crew-1)/2)*16;return vert?[r0+(i%2?108:-12),cp.pos+off]:[cp.pos+off,r0+(i%2?108:-12)]};
 while(FS.crew.length<A.crew){const i=FS.crew.length,[hx,hy]=home(i),o=mkOfc(hx,hy,'crew','#c8e04a');if(!ofree(hx,hy)){o.x=hx;o.y=hy}FS.crew.push(o);if(i===0)autoSay(`단속조 ${A.crew}명 배치 완료. 음주 감지기·측정기 지참, 측정 개시.`)}
 if(FS.crew.length>A.crew)FS.crew.length=A.crew;
 FS.crew.forEach((o,i)=>{const c=o.job;
  if(c&&(c.dead||c.state!=='check'||(FS.proc&&FS.proc.car===c))){if(c)c.crewOn=null;o.job=null}
  if(!o.job){const cand=FS.cars.filter(k=>k.state==='check'&&!k.crewOn&&((k.cpRef&&k.cpRef.type)||'dui')==='dui'&&!(FS.proc&&FS.proc.car===k)&&Math.hypot(k.x-o.x,k.y-o.y)<170).sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y))[0];
   if(cand){o.job=cand;cand.crewOn=o;o.t=0;o.st=0}else{const [hx,hy]=home(i);ofcMove(o,hx,hy,50,dt);if(Math.hypot(hx-o.x,hy-o.y)<3)o.ang=vert?(i%2?-Math.PI/2:Math.PI/2):(i%2?0:Math.PI);return}}
  const k=o.job,rx=Math.cos(k.ang),ry=Math.sin(k.ang),sx=k.x-rx*13+Math.sin(k.ang)*-3,sy=k.y-ry*13-Math.cos(k.ang)*-3;
  if(!ofcMove(o,sx,sy,60,dt))return;o.ang=Math.atan2(rx,-ry)+0;o.t+=dt;
  if(!k.drv)k.drv=genDriver(distAt(k.x,k.y),k);const d=k.drv,pos=d.bac>=.02||(d.mouthwash&&Math.random()<.5);
  if(GR('cone'))o.t+=dt*.33;
  if(o.st===0&&o.t>1.4){o.st=1;M.sfx('beep')}
  if(o.st===1&&o.t>3.2){if(!pos){finishCrew(o,k,0);return}o.st=2;M.sfx('beep')}
  if(o.st===2&&o.t>8.5){finishCrew(o,k,1)}})}
function finishCrew(o,k,full){const d=k.drv,want=cat(d.bac),f=S().field;k.crewOn=null;o.job=null;cpStat('checked');FS.score+=1;
 if(!full||want===0){releaseCar(k);if(full)ftoast(`${o.name}: ${k.plate} 측정 ${d.bac.toFixed(3)}% — 기준 미만 통과`);return}
 if(d.pers==='refuse'&&Math.random()<.6){cpStat('ref');FS.score+=8;M.addXP(3);autoSay(`단속조 ${o.name}, ${k.plate} 운전자 측정 3회 거부. 측정거부로 현행범 체포, 차량 견인 요청.`,'상황실 확인. 견인차 출동시킨다.')}
 else{cpStat(want===1?'susp':'rev');FS.score+=want===1?5:8;M.addXP(want===1?2:4);earnF('fine',want*60);
  autoSay(`단속조 ${o.name}, ${k.plate} 입 헹굼 후 측정 ${d.bac.toFixed(3)}%. ${want===1?'면허정지':'면허취소'} 대상, 대리운전 인계.`,'상황실 확인. 수고했다.')}
 const dd=S().dist.find(z=>z.id===distAt(k.x,k.y));if(dd){dd.crime=clamp(dd.crime-.5,0,100);dd.sat=clamp(dd.sat+.2,0,100)}
 k.state='impound';k.pullLane=k.lane;k.gone=FS.t+12;void f}
/* ---------- 계급 · 지휘 ---------- */
const PRANK_KR=['순경','경장','경사','경위','경감','경정','총경','경무관','치안감','치안정감','치안총감'],PTH=[0,60,150,300,500,800,1200,1800,2600,3600,5000];
const PTITLE_KR=['지구대 순찰요원','지구대 순찰요원','순찰팀 선임','순찰팀장','지구대장','경찰서 과장','경찰서장','시·도경찰청 부장','시·도경찰청장','경찰청 차장','경찰청장'];
const CAPS={squad:[1,2,2,3,3,4,4,5,5,6,6],escort:[0,0,1,1,1,2,2,2,3,3,3],crew:[1,2,2,3,3,4,4,4,5,5,6],sup:[1,1,2,2,2,3,3,3,4,4,4]};
let PRANK=PRANK_KR,PTITLE=PTITLE_KR;
const GAP=[60,90,150,200,300,400,600,800,1000,1400,9e9];
const POSTS={patrol:{n:'지구대 순찰팀',g:'생활안전교통국',need:0,d:'2인 1조 순찰·신고 대응',w:{}},
 mobile:{n:'기동순찰대',g:'생활안전교통국',need:1,d:'범죄 다발 지역 기동 순찰 — 동행 4명·호위 순찰차 +1',w:{assault:2,robbery:1.5}},
 traffic:{n:'교통과',g:'생활안전교통국',need:0,d:'음주단속조·호위 순찰차 확대, 뺑소니 집중',w:{hitrun:3,accident:1.5}},
 women:{n:'여성청소년과',g:'생활안전교통국',need:1,d:'가정폭력·스토킹·실종 아동 전담',w:{domestic:3,stalking:3,child:2,missing:2}},
 crime:{n:'형사과 강력팀',g:'수사국',need:1,d:'강력 사건 집중. 경위부터 강력팀장 — 형사 10명 진두지휘',w:{murder:3,robbery:3,arson:3,assault:2,drug:2}},
 cid:{n:'시도청 형사기동대',g:'국가수사본부 형사국',need:3,d:'광역 강력범 추적 — 형사 10명, 살인·강도 최우선',w:{murder:5,robbery:4,arson:3,drug:3}},
 csi:{n:'과학수사팀 (KCSI)',g:'국가수사본부 과학수사센터',need:2,d:'감식 직접 수행 — 감식 시간 절반, 국과수 회신 단축',w:{murder:3,arson:3,hitrun:2}},
 riot:{n:'기동대',g:'경비국',need:4,d:'제대장 — 기동대원 10명 지휘, 집회·행사 대응',w:{}}};
function F0(){const us=CTRY()==='us';PRANK=us?PRANK_US:PRANK_KR;PTITLE=us?PTITLE_US:PTITLE_KR;const f=S().field;if(f.rank===undefined){let r=0;for(let i=0;i<PTH.length;i++)if((FS.score||0)>=PTH[i])r=i;f.rank=r}if(f.next===undefined)f.next=Math.max((FS.score||0)+GAP[f.rank]*.5,PTH[f.rank+1]||9e9);if(!f.post)f.post='patrol';return f}
function prank(){return F0().rank}
function postN(k){return CTRY()==='us'?POSTN_US[k]:POSTS[k].n}
function ptitle(){const f=F0(),r=f.rank;if(CTRY()==='us'){if(['crime','cid'].includes(f.post))return r<3?'형사 (Detective I)':r<5?'형사 반장 (Detective III)':r<6?'수사과장':PTITLE[r];if(f.post==='csi')return r<5?'과학수사관 (Criminalist)':PTITLE[r];return PTITLE[r]}if(r===9&&['crime','cid','csi'].includes(f.post))return '국가수사본부장';if(f.post==='crime')return r<3?'강력팀 형사':r<5?'강력팀장':r<6?'강력계장':PTITLE[r];if(f.post==='riot')return r<5?'기동대 제대장':r<6?'기동대장':PTITLE[r];if(f.post==='cid')return r<5?'형사기동대 팀장':r<6?'형사기동대장':PTITLE[r];if(f.post==='csi')return r<4?'현장 감식관':r<6?'과학수사팀장':PTITLE[r];if(f.post==='women')return r<3?'학대예방경찰관(APO)':r<6?'여성청소년계장':PTITLE[r];if(f.post==='mobile')return r<4?'기동순찰대원':r<6?'기동순찰대장':PTITLE[r];if(f.post==='traffic')return r<3?'교통 순찰요원':r<5?'교통조사계장':r<6?'교통과장':PTITLE[r];return PTITLE[r]}
function promote(n,how){const f=F0();if(f.rank>=10)return;f.rank=Math.min(10,f.rank+n);f.next=FS.score+GAP[f.rank];const r=f.rank;(f.hist=f.hist||[]).push([S().day,PRANK[r],how]);
 M.sfx('fanfare');FS.flash=.25;radio(`상황실에서 무무 1호, ${how}으로 ${PRANK[r]} 승진을 축하한다. 보직: ${ptitle()}.`,'good');ftoast(`🎖 ${how} — ${PRANK[r]}! ${unlockMsg(r)}`,'good');M.addXP(20+n*20);earnF('tax',300*n)}
const EXAMQ=[['혈중알코올농도 0.08% 이상 음주운전의 행정처분은?',['면허취소','면허정지 100일','훈방']],
 ['현행범 체포 시 반드시 고지해야 하는 것은?',['범죄사실 요지·체포 이유·변호인 선임권·변명 기회','주민등록번호','재판 날짜']],
 ['가정폭력 현장에서 가장 먼저 할 조치는?',['피해자와 가해자 분리','화해 권유','가해자 진술 청취']],
 ['스토킹 긴급응급조치의 내용은?',['100m 이내 접근금지·전기통신 이용 접근금지','즉시 구속','벌금 부과']],
 ['살인 현장에 처음 도착한 경찰관의 우선 조치는?',['피해자 구호 후 현장 보존','흉기 수거','언론 브리핑']],
 ['미신고 집회 해산 절차로 맞는 것은?',['종결선언 요청 → 자진해산 요청 → 해산명령 3회 → 직접해산','바로 직접해산','해산명령 1회 후 체포']],
 ['음주측정을 정당한 이유 없이 거부하면?',['면허취소·형사입건','훈방','면허정지 40일']],
 ['교통사고 현장에서 2차 사고를 막는 조치는?',['후방 경광등·삼각대 설치','차량을 그대로 두고 대기','운전자끼리 합의 유도']],
 ['마약 의심자의 소지품을 확인할 때 원칙은?',['동의를 받거나 영장 발부','강제로 즉시 수색','소지품 확인 생략']],
 ['국립과학수사연구원(국과수)에 의뢰하는 것은?',['DNA·약독물·화재 잔류물 등 정밀 감정','피의자 신문','교통 통제']],
 ['과학수사대(KCSI) 도착 전 현장에서 해야 할 일은?',['출입 통제와 현장 보존','증거물 직접 정리','유족 출입 허용']]];
function examPanel(){const qs=[...(CTRY()==='us'?USQ:EXAMQ)].sort(()=>Math.random()-.5).slice(0,3);FS.exam={qs,i:0,ok:0};examQ()}
function examQ(){const E=FS.exam,q=E.qs[E.i],ord=q[1].map((t,j)=>[t,j]).sort(()=>Math.random()-.5);
 show(`<h3 class="dh">승진 시험 · ${E.i+1}/3</h3><p class="mut">${PRANK[prank()+1]} 승진 시험 (경찰 실무·법령). 2문제 이상 맞히면 합격.</p><p><b>${esc(q[0])}</b></p><div class="lst">${ord.map(a=>opt('ex'+a[1],esc(a[0]))).join('')}</div>`);FS.proc={kind:'exam'}}
function ctryPanel(){show(`<h3 class="dh">어느 나라 경찰로 근무할까요?</h3><p>계급·법규·무전 용어·차량 도색·신고 번호가 달라집니다. 나중에 무전 화면에서 바꿀 수 있어요.</p><div class="lst">${opt('ct-kr','🇰🇷 대한민국 경찰','112·119 · 순경~치안총감 · 음주 0.03% 정지/0.08% 취소 · 한국어 무전')}${opt('ct-us','🇺🇸 미국 경찰 (시 경찰국)','911 · Officer~Chief of Police · DUI 0.08% · 10-코드 영어 무전 · 흑백 순찰차')}</div>`);FS.proc={kind:'ctry'}}
function entryPanel(){const us=CTRY()==='us';show(`<h3 class="dh">경찰 임용</h3><p>어떤 길로 경찰이 되었나요? 시작 계급과 보직이 달라집니다.</p><div class="lst">${us?opt('en-exam','경찰학교 (Police Academy) 졸업','경관 I — 현장 교관(FTO)과 2인 1조 순찰부터')+opt('en-univ','경력 채용 (Lateral)','경사 I — 순찰 감독관으로 시작, 분대 명령 사용')+opt('en-cadet','형사 특채','경사 I — 강력·살인과 팀장, 형사 10명 지휘'):opt('en-exam','순경 공채 (경찰공무원 시험)','순경으로 지구대 순찰팀 막내 — 선배와 2인 1조로 시작')+opt('en-univ','경찰대학 졸업','경위 임용 — 순찰팀장으로 시작, 분대 명령 바로 사용')+opt('en-cadet','간부후보생','경위 임용 — 1년 교육 후 형사과 강력팀장으로 시작')}</div>`);FS.proc={kind:'entry'}}
function rankChk(){const f=F0();if(f.rank<10&&FS.score>=f.next)promote(1,'심사 승진')}
function unlockMsg(r){return r===3?'분대 명령 사용 가능':r===6?'신고 지휘 출동 사용 가능':r===10?'경찰청장 — 전 부대 지휘':`지휘 인원 확대 (동행 ${capOf('squad',r)}명)`}
function cmdUnits(){return (FS.cars||[]).filter(c=>c.state==='disp'&&!c.dead)}
function dispatchCall(call){if(call.disp||call.type==='bolo')return false;const A=AS();if(cmdUnits().length>=CAPS.sup[prank()])return false;
 const k0=Math.round((call.x-80)/BW),m0=Math.round((call.y-80)/BW);let c=null;
 for(let tr=0;tr<14&&!c;tr++){const k=clamp(k0+ri(-3,3),0,NB),m=clamp(m0+ri(-3,3),0,NB),x=k*BW+80,y=m*BW+80,d=Math.hypot(x-call.x,y-call.y);if(d<250||d>900)continue;const pts=drivePath(x,y,call.x,call.y);if(!pts||!pts.length)continue;
  c=mkCar({x,y,ang:0,kind:'police',col:'#f2f4f8',model:'출동 순찰차',plate:`경찰 ${ri(10,99)}-${ri(10,99)}`,state:'disp',spd:0});c.pts=pts;c.siren=true;c.l=24;c.call=`무무 ${31+(FS.dn=(FS.dn||0)+1)%9}호`;c.job=call;c.arr=0}
 if(!c)return false;FS.cars.push(c);call.disp=c;void A;
 radio(`${PRANK[prank()]} 지시. ${c.call}, ${M.CT[call.type].n} 현장(${dname(call.dist)})으로 출동.`,'warn',`${c.call}, 지시 수령. 현장 출동.`);return true}
function dispCar(c,dt){const call=c.job;if(!call||!FS.calls.includes(call)){c.state='drive';c.siren=false;c.vmax=70;c.dec='';c.turn=-1;c.dir=Math.abs(Math.sin(c.ang))>.7?(Math.sin(c.ang)>0?0:2):(Math.cos(c.ang)>0?3:1);c.lane=laneOf(c.dir,Math.round(((c.dir%2?c.x:c.y)-80)/BW));return}
 if(!c.arr){const q=c.pts[0];if(!q||Math.hypot(c.x-call.x,c.y-call.y)<60){c.arr=FS.t;c.spd=0;c.vx=c.vy=0;radio(`${c.call} 현장 도착. 상황 파악 중.`,'good');return}
  const dx=q[0]-c.x,dy=q[1]-c.y,d=Math.hypot(dx,dy);if(d<10){c.pts.shift();return}
  const ta=Math.atan2(dx,-dy);let da=ta-c.ang;while(da>Math.PI)da-=Math.PI*2;while(da<-Math.PI)da+=Math.PI*2;c.ang+=clamp(da,-dt*4,dt*4);
  const tgt=Math.abs(da)>.6?45:Math.min(150,d*2+50);c.spd+=clamp(tgt-c.spd,-260*dt,90*dt);c.x+=Math.sin(c.ang)*c.spd*dt;c.y-=Math.cos(c.ang)*c.spd*dt;c.vx=Math.sin(c.ang)*c.spd;c.vy=-Math.cos(c.ang)*c.spd;return}
 if(FS.t-c.arr>18){const s=S(),sc=call.scene;if(sc){sc.wrecks.forEach(w=>{if(!w.dead&&w.state==='wreck'){w.state='impound';w.lane=w.y;w.pullLane=w.y+12;w.gone=FS.t+8}});sc.peds.forEach(p=>p.gone=1);sc.tri=null}
  finishCall(call);s.stats.solved++;s.today.solved++;S().field.calls++;FS.score+=6;earnF('tax',60);M.addXP(3);
  const dd=s.dist.find(z=>z.id===call.dist);if(dd)dd.sat=clamp(dd.sat+1,0,100);
  radio(`${c.call}, ${M.CT[call.type].n} 사건 처리 완료. 현장 정리 후 복귀.`,'good','상황실 확인. 수고했다.');c.job=null}}
/* ================= 강력 사건 현장 (살인·강도·가정폭력·폭행·방화·스토킹·마약·뺑소니) ================= */
// a: [키, 조치, 설명, 선행 조치, 점수, 필수]
const MAJ={
 murder:{why:'살인',sus:'reveal',vic:1,call:'원룸 건물 복도에 사람이 쓰러져 움직이지 않는다는 신고. 최우선 출동.',
  a:[['aid','의식·호흡 확인, 응급처치 및 119 요청','생명 구호가 최우선. 사망 판정은 의료진이 합니다',[],20,1],
   ['line','폴리스라인 설치·출입 통제','현장 보존의 시작 — 출입자 기록부 작성',[],18,1],
   ['wit','최초 신고자·목격자 분리 확보','서로 말을 맞추지 않도록 따로 진술',[],12,1],
   ['rep','상황실 보고 · 형사팀·과학수사대(KCSI) 요청','감식 전까지 아무것도 만지지 않음',['aid','line'],15,1],
   ['cctv','건물·골목 CCTV와 주차 차량 블랙박스 확보','도주 동선 확인',['wit'],14,1],
   ['nfs','국과수 감정 의뢰 (혈흔 DNA·흉기 지문)','증거물 봉인·인수인계서 작성 후 송부',['kcsi'],12,1],
   ['hand','현장을 형사팀에 인계','감식 결과·진술서·출입 기록 전달',['kcsi','arrest'],15,1]],
  trap:[['touch','바닥의 흉기를 직접 집어 확인','지문·DNA 훼손',-30],['dead','직접 사망으로 판단하고 119 취소','사망 판정은 의료진 권한',-25],['press','취재진에게 현장 사진 제공','수사 정보 유출',-20],['clean','유족 요청으로 현장 정리 허용','증거 인멸',-30]],
  ev:['현관 손잡이 혈흔 지문 — 전과자 DB 일치','계단 족적 270mm 운동화','피해자 휴대전화 마지막 통화 상대']},
 robbery:{why:'특수강도',sus:'flee',call:'편의점에서 흉기를 든 남성이 현금을 빼앗아 도주. 인상착의 검은 후드티.',
  a:[['aid','점원 부상 확인·안정시키기','다친 곳이 없는지 먼저',[],15,1],
   ['bcast','인상착의·도주 방향 무전 전파','주변 순찰차 긴급 배치',[],16,1],
   ['line','매장 출입 통제·현장 보존','계산대·문 손잡이 지문',[],12,1],
   ['cctv','매장 CCTV 확보','범행 장면·얼굴 확인',['line'],12,1],
   ['csi','과학수사대 지문 감식 요청','계산대·문 손잡이',['line'],10,0],
   ['wit','점원·손님 진술서 작성','',['aid'],10,1],
   ['hand','형사팀 인계','',['arrest'],12,1]],
  trap:[['money','피해 금액부터 정산','우선순위 오류',-10],['open','손님 영업 재개 허용','현장 훼손',-15]]},
 domestic:{why:'가정폭력(폭행)',sus:'stay',call:'옆집에서 비명과 물건 깨지는 소리가 난다는 신고. 반복 신고 주소.',
  a:[['sep','피해자와 가해자 분리','다른 방에서 각각 진술',[],18,1],
   ['inj','피해자 부상 확인·사진 증거','필요 시 병원 연계',['sep'],12,1],
   ['kid','동거 아동 안전 확인','아동학대 동반 여부',['sep'],12,1],
   ['risk','피해자 의사 확인·위험성 조사표 작성','재범 위험 판단',['sep'],12,1],
   ['arr','가해자 현행범 체포','폭행 흔적·피해자 진술',['inj'],18,1],
   ['emg','긴급임시조치 (퇴거·100m 접근금지·연락금지)','재발 방지',['risk'],15,1],
   ['shel','상담소·보호시설 연계 안내','',['risk'],8,0]],
  trap:[['peace','부부 싸움이니 화해 권유 후 철수','피해자 방치',-35],['together','가해자 앞에서 피해자 진술 듣기','2차 피해',-15]]},
 assault:{why:'폭행',sus:'fight',call:'술집 앞에서 여러 명이 뒤엉켜 싸우는 중. 부상자 발생.',
  a:[['stop','싸움 제지·분리','동행 경찰관이 많을수록 안전',[],18,1],
   ['inj','부상자 확인·119 요청','머리 부상',['stop'],14,1],
   ['wit','업주·목격자 진술','누가 먼저 때렸는지',['stop'],10,1],
   ['cctv','가게 CCTV 확보','쌍방 여부 판단',['wit'],10,1],
   ['arr','가해자 현행범 체포','',['inj'],16,1],
   ['bal','쌍방폭행 여부·정당방위 검토','',['cctv'],10,0]],
  trap:[['home','술 깨면 출석하라고 귀가 조치','현행범 놓침',-20],['side','단골이라는 업주 말만 듣고 판단','편파 처리',-15]]},
 arson:{why:'현주건조물방화',sus:'lurk',fire:1,call:'다세대주택 1층에서 불. 라이터 든 남성이 불을 붙이는 걸 봤다는 신고.',
  a:[['f119','119 화재 신고·공조','',[],18,1],
   ['evac','주민 대피 유도','계단·옥상 확인',[],18,1],
   ['line','통제선 설치·차량 통제','소방차 진입로 확보',['f119'],12,1],
   ['wit','목격자 진술·인상착의','',['evac'],12,1],
   ['cctv','골목 CCTV 확인','용의자 동선',['wit'],12,1],
   ['csi','과학수사대 화재감식 요청','발화 지점·방화 흔적',['f119'],12,1],
   ['nfs','국과수 잔류물(인화성 촉진제) 감정 의뢰','',['kcsi'],10,0],
   ['hand','화재감식반·형사팀 인계','발화 지점 보존',['arrest'],12,1]],
  trap:[['enter','직접 불 끄러 건물 진입','장비 없이 진입 — 위험',-20],['film','구경꾼 촬영 허용·통제 안 함','2차 사고 위험',-10]]},
 stalking:{why:'스토킹범죄',sus:'lurk',call:'헤어진 연인이 집 앞에서 계속 기다린다는 신고. 하루 수십 통 문자.',
  a:[['safe','피해자 안전 확보·안심시키기','',[],14,1],
   ['evid','문자·통화 기록 증거 확보','',['safe'],12,1],
   ['risk','위험성 판단 체크리스트','',['evid'],10,1],
   ['arr','배회 중인 가해자 확인·체포','현장에서 접근 지속',['risk'],18,1],
   ['emg','긴급응급조치 (100m 접근금지·전기통신 금지)','',['arr'],15,1],
   ['watch','스마트워치 지급·112 신변보호 등록','',['risk'],12,1]],
  trap:[['phone','번호 바꾸라고만 안내하고 종결','피해자 방치',-25],['meet','둘이 직접 만나 대화해 보라고 권유','2차 피해',-25]]},
 drug:{why:'마약류관리법 위반',sus:'stay',call:'클럽 골목에서 횡설수설하며 이상 행동을 하는 사람 신고.',
  a:[['safe','의식·호흡 확인 (과다복용 시 119)','',[],15,1],
   ['ask','동의 구한 뒤 소지품 확인','동의 거부 시 영장 필요',['safe'],12,1],
   ['kit','간이시약 검사','소변 간이검사 양성',['ask'],14,1],
   ['arr','현행범 체포·미란다 원칙 고지','',['kit'],16,1],
   ['seal','증거물 봉인','',['arr'],10,1],
   ['nfs','국과수 소변·모발 정밀 감정 의뢰','간이검사는 참고용',['seal'],12,1]],
  trap:[['force','동의·영장 없이 강제 수색','위법 수집 증거',-30],['drunk','술 취한 걸로 보고 귀가','방치',-20]]},
 fire:{why:'',sus:'none',fire:1,call:'건물에서 연기와 불길. 119 출동 중, 경찰 현장 지원 요청.',
  a:[['road','소방차 진입로 확보·교통 통제','주차 차량·구경꾼 정리',[],16,1],['evac','주민 대피 유도·인원 확인','엘리베이터 금지, 계단으로',[],18,1],['info','119 지휘관과 요구조자 정보 공유','남은 주민 위치',['evac'],12,1],['cause','화재 원인 1차 확인 (방화 흔적·목격자)','',['evac'],10,0],['hand','화재 진압 후 현장 인계·출입 통제 해제','',['fireout'],12,1]],
  trap:[['enter','장비 없이 직접 진입해 불 끄기','',-20],['film','구경꾼 통제 안 함','2차 사고 위험',-10]]},
 medical:{why:'',sus:'none',vic:2,call:'길에서 사람이 쓰러져 의식이 없다는 신고. 심정지 의심.',
  a:[['chk','의식·호흡 확인 후 119 신고','어깨 두드리며 “괜찮으세요?”',[],15,1],['cpr','심폐소생술(CPR) — 가슴 압박 30회·인공호흡 2회','구급대 도착까지 멈추지 않기',['chk'],25,1],['aed','주변 AED(자동심장충격기) 사용','지하철역·관공서 비치',['cpr'],15,0],['ems','119 구급대 인계·병원 이송 확인','',['amb'],15,1]],
  trap:[['sit','환자를 일으켜 앉히기','',-15],['wait','구급차 올 때까지 지켜만 보기','골든타임 4분',-25]]},
 hitrun:{why:'도주치상(뺑소니)',sus:'car',vic:1,call:'보행자를 치고 달아난 흰색 승용차. 피해자 도로에 쓰러짐.',
  a:[['aid','피해자 응급처치·119 요청','',[],20,1],
   ['line','2차 사고 방지 — 차선 통제','경광등·삼각대',[],15,1],
   ['part','차량 파편·도료 수거','차종 특정',['line'],10,1],
   ['csi','과학수사대 현장 감식 (스키드마크·충돌 지점)','',['line'],12,1],
   ['nfs','국과수 도료·파편 성분 감정','차종·연식 특정',['kcsi','part'],10,0],
   ['cctv','주변 블랙박스·CCTV로 번호 확인','',['aid'],15,1],
   ['hand','교통조사계 인계','',['arrest'],12,1]],
  trap:[['move','피해자를 급히 인도로 끌어 옮김','척추 손상 위험',-20],['wait','목격자 없다며 미제 처리','',-30]]}
};
function mkMajor(call){const D=MAJ[call.type];if(!D)return;const g=genDriver(call.dist,{model:'',col:'#333',plate:'—'});
 const m=call.maj={k:call.type,D,done:{},pts:[],arr:0,sus:null,kcsi:null,arrested:0,fire:D.fire?1:0,fireT:0,ev:[],name:g.name,look:g.look};
 const bx=Math.floor(call.x/BW),by=Math.floor(call.y/BW);
 const spot=(r0,r1)=>{const q={bx,by,t:0,sp:1,ox:0,oy:0};for(let t=0;t<960;t+=6){q.t=(t+ri(0,959))%960;ringPos(q);const d=Math.hypot(q.x-call.x,q.y-call.y);if(d>r0&&d<r1&&!solid(q.x,q.y))return [q.x,q.y]}return [call.x+r0,call.y]};
 if(D.vic){const v=spawnPed('rep',call.x+8,call.y+4);v.down=1e9;v.vic=1;m.vicP=v;call.props.push(v)}
 if(D.fire){m.fobj=addFire(call.x,call.y-24,m);if(call.type==='fire'){m.fireC=1;later(1.5,()=>{svcSpawn('fire',call.x,call.y,{t:'fire',f:m.fobj});later(6,()=>svcSpawn('fire',call.x,call.y,{t:'fire',f:m.fobj}))})}}
 if(call.type==='assault'){const v=spawnPed('rep',call.x-14,call.y+8);v.down=1e9;v.vic=1;m.vicP=v;call.props.push(v)}
 const rep=spawnPed('rep',call.x-10,call.y);call.props.push(rep);
 if(D.sus==='stay'||D.sus==='fight'){const s=spawnPed('rep',call.x+14,call.y-6);s.col='#3a3a44';s.hair='#111';s.majS=1;m.sus=s;call.props.push(s);if(D.sus==='fight'){const s2=spawnPed('rep',call.x+20,call.y+2);s2.col='#7a3030';s2.fight=1;s.fight=1;m.f2=s2;call.props.push(s2)}}
 if(D.sus==='lurk'){const [x,y]=spot(60,110);const s=spawnPed('thief',x,y);s.col='#2a2a33';s.hair='#111';s.maj=m;s.majWhy=D.why;m.sus=s;call.props.push(s)}
 if(D.sus==='flee'){m.pendingFlee=1}}
function majSuspectReveal(call){const m=call.maj;if(m.sus)return;const bx=clamp(Math.floor(call.x/BW)+ri(-2,2),0,NB-1),by=clamp(Math.floor(call.y/BW)+ri(-2,2),0,NB-1),q={bx,by,t:ri(0,575),sp:1,ox:0,oy:0};ringPos(q);
 const s=spawnPed('thief',q.x,q.y);s.col='#23232b';s.hair='#111';s.maj=m;s.majWhy=m.D.why;m.sus=s;
 radio(`상황실에서 무무 1호, CCTV 분석 결과 용의자 ${m.name} 특정. ${dname(distAt(q.x,q.y))} 일대 은신 중. 검거 바람.`,'warn','무무 1호, 검거하러 간다.');FS.target={x:q.x,y:q.y,label:'용의자 은신처',ref:s};M.sfx('radio')}
function majAct(call,k){const m=call.maj,D=m.D,A=D.a.find(a=>a[0]===k),T=D.trap.find(a=>a[0]===k);
 if(T){m.done[k]=1;m.pts.push([T[1]+' — '+T[2],T[3]]);M.sfx('fail');ftoast(`${T[2]} (${T[3]})`,'bad');return}
 if(!A||m.done[k])return;const miss=A[3].filter(p=>!preOk(m,p));
 if(miss.length){const nm=miss.map(p=>p==='kcsi'?'과학수사대 감식 완료':p==='arrest'?'용의자 검거':p==='amb'?'119 구급대 도착':p==='fireout'?'화재 진압 완료':(D.a.find(a=>a[0]===p)||[0,p])[1]);ftoast('먼저 필요: '+nm.join(', '),'warn');M.sfx('fail');m.pts.push(['순서 오류: '+A[1],-5]);return}
 m.done[k]=1;m.pts.push([A[1],A[4]]);M.sfx('click');
 const who=PL.car?'무무 1호':'무무 1호';void who;
 if(k==='line'){M.sfx('whistle')}
 if((k==='aid'||k==='inj'||k==='chk')&&m.vicP&&!m.ambC){if(call.type==='murder')m.dead=1;const heli=call.type==='hitrun'&&Math.random()<.5;radio(`119 상황실, ${M.CT[call.type].n} 현장 ${call.type==='murder'?'의식·호흡 없는 환자':'부상자'} 1명. 구급대 요청.`,'warn',heli?'119, 중증 외상 — 닥터헬기 출동.':'119, 구급대 출동.');if(heli)m.ambC=callHeli('med',m.vicP,m);else m.ambC=svcSpawn('amb',call.x,call.y,{t:'med',pat:m.vicP,m,dead:call.type==='murder'})}
 if(k==='csi'){radio(`무무 1호, 과학수사대 지원 요청. ${M.CT[call.type].n} 현장 감식 필요.`,'warn','과학수사대 출동.');later(6,()=>majKCSI(call))}
 if(k==='nfs'){m.nfs=1;radio('무무 1호, 증거물 봉인 완료. 국립과학수사연구원 감정 의뢰 송부.','good','상황실 확인. 긴급 감정 요청하겠다.');later(F0().post==='csi'?14:28,()=>{if(!FS.calls.includes(call)&&!m.nfsLate)return;const R={murder:'흉기 손잡이 DNA — 용의자와 일치',arson:'잔류물에서 휘발유 성분 검출 — 방화 확정',hitrun:'도료 성분 — 2019~2021년식 흰색 중형 세단',drug:'소변·모발에서 메스암페타민 검출'}[call.type]||'감정 결과 회신';m.nfsDone=1;m.ev.push('국과수: '+R);m.pts.push(['국과수 감정으로 증거 확정',8]);radio(`국과수 감정 결과 회신. ${R}.`,'good');M.sfx('beep');majCheck(call)})}
 if(k==='rep'){radio(`무무 1호, ${M.CT[call.type].n} 현장 확인. 형사팀·과학수사대 지원 요청.`,'warn','상황실 확인. 과학수사대 출동시킨다.');later(7,()=>majKCSI(call))}
 if(k==='cctv'){if(D.sus==='reveal')later(4,()=>{if(m.kcsi&&m.kcsi.done)majSuspectReveal(call);else m.wantReveal=1});
  if(D.sus==='car'){later(3,()=>majHitCar(call))}
  if(D.sus==='flee'&&m.sus&&!m.arrested)radio(`CCTV 확인. 용의자 ${m.name}, 얼굴 확보. 전 순찰차 수배.`,'good')}
 if(k==='bcast'){radio(`전 순찰차, ${M.CT[call.type].n} 용의자 검은 후드티·170cm 남성, ${dname(call.dist)}에서 도보 도주 중. 발견 시 검거.`,'warn');if(m.sus&&!m.sus.gone)m.sus.slowT=FS.t+25}
 if(k==='f119'||(k==='road'&&!m.fireC)){if(!m.fireC){m.fireC=1;radio('119 상황실, 화재 현장 공조. 진입로 확보하겠다.','warn','119, 펌프차·물탱크차 출동.');svcSpawn('fire',call.x,call.y,{t:'fire',f:m.fobj});later(5,()=>svcSpawn('fire',call.x,call.y,{t:'fire',f:m.fobj}))}}
 if(k==='evac'){FS.score+=0;ftoast('“불이야! 계단으로 내려오세요! 엘리베이터 타지 마세요!”','good')}
 if(k==='stop'){const sq=allOfc().filter(o=>Math.hypot(o.x-call.x,o.y-call.y)<120).length;if(sq>=2)m.pts.push(['동료와 함께 안전하게 제지',6]);else if(!sq&&!GR('vest'))m.pts.push(['혼자 제지 — 위험 감수',-4]);if(m.sus)m.sus.fight=0;if(m.f2)m.f2.fight=0;M.sfx('whistle')}
 if(k==='arr'&&m.sus&&!m.sus.gone){if(m.sus.kind==='thief'&&m.sus.state!=='caught'){m.done[k]=0;m.pts.pop();ftoast('먼저 용의자를 붙잡아야 합니다','warn');return}m.sus.gone=1;m.arrested=1;S().field.arrests++;M.sfx('cuff');FS.custody={name:m.name,why:D.why};ftoast(`${m.name} 현행범 체포 · 미란다 원칙 고지`,'good')}
 if(k==='kit'){ftoast('간이시약 검사 결과: 메스암페타민 양성','warn')}
 if(k==='part'){ftoast('흰색 도료·헤드램프 파편 — 중형 세단 추정')}
 majCheck(call)}
function majKCSI(call){const m=call.maj;if(m.kcsi||!FS.calls.includes(call))return;const c=mkCar({x:call.x,y:call.y,ang:0,kind:'police',col:'#eef1f6',model:'과학수사대',plate:'KCSI',state:'parked',spd:0});c.vt='kcsi';
 const r=nearRoad(call.x,call.y);c.x=r[0];c.y=r[1];c.ang=r[2];c.siren=false;c.l=26;FS.cars.push(c);call.props.push(c);
 m.kcsi={t:0,done:0,car:c,o:[0,1].map(i=>{const o=mkOfc(c.x+(i?10:-10),c.y,'kcsi','#f2f2f2');o.tx=call.x+(i?14:-14);o.ty=call.y+(i?-8:8);o.call=call;return o})};FS.kc=(FS.kc||[]).concat(m.kcsi.o);
 radio('과학수사대 현장 도착. 감식 개시.','good');M.sfx('door')}
function nearRoad(x,y){const k=Math.round((x-80)/BW),j=Math.round((y-80)/BW),vx=k*BW+128,hy=j*BW+128;return Math.abs(vx-x)<Math.abs(hy-y)?[vx,clamp(y,20,CPX-20),Math.PI]:[clamp(x,20,CPX-20),hy,Math.PI/2]}
function majHitCar(call){const m=call.maj;if(m.car)return;const c=spawnCiv(call.x,call.y,300,600);if(!c)return;c.kind='civ';c.col='#eeeeee';c.model='흰색 쏘나타';c.wanted=1;c.drv=genDriver(distAt(c.x,c.y),c);c.drv.name=m.name;c.vmax=95;m.car=c;FS.suspect=c;
 FS.calls.push({id:++FS.cid,type:'bolo',car:c,left:300,x:c.x,y:c.y,majOf:call});radio(`블랙박스 판독: 뺑소니 차량 ${c.model} ${c.plate}. ${dname(distAt(c.x,c.y))} 방면 주행 중. 전 순찰차 검거 바람.`,'warn')}
function majCheck(call){const m=call.maj,D=m.D;if(!FS.calls.includes(call))return;
 const need=D.a.filter(a=>a[5]);if(!need.every(a=>m.done[a[0]]))return;
 if(m.fire)return;
 if(m.nfs&&!m.nfsDone){m.wait='국과수 감정 결과 대기';return}
 const s=S();const sum=m.pts.reduce((a,p)=>a+p[1],0);
 if(m.kcsi)m.pts.push(['과학수사 감식 결과 확보',8]);if((SK().force||0)>=70)m.pts.push(['무력 사용 판단 훈련 이수',4]);if(m.arrested)m.pts.push([`용의자 ${m.name} 검거`,25]);
 finishCall(call);s.stats.solved++;s.today.solved++;S().field.calls++;S().field.major=(S().field.major||0)+1;const dd=s.dist.find(z=>z.id===call.dist);if(dd){dd.crime=clamp(dd.crime-4,0,100);dd.sat=clamp(dd.sat+3,0,100)}
 (FS.kc||[]).forEach(o=>o.gone=1);FS.kc=(FS.kc||[]).filter(o=>!o.gone);void sum;
 me(`${M.CT[call.type].n} 현장 인계 완료. 수사 이관.`);
 {const sc=m.pts.reduce((a,p)=>a+p[1],0),f=F0();if(m.arrested&&!m.lost&&(call.type==='murder'||(sc>=70&&['robbery','arson','hitrun'].includes(call.type)))&&f.rank<6&&!AD.on){later(3,()=>promote(1,'특별 승진 (강력범 검거 공적)'))}else if(m.arrested&&sc>=50){later(3,()=>{earnF('tax',500);radio(`${M.CT[call.type].n} 해결 공로로 경찰서장 표창 수여.`,'good');ftoast('🏅 경찰서장 표창 · 예산 +500','good')})}}
 const P={title:M.CT[call.type].n,pts:m.pts};
 if(AD.on){let sc=P.pts.reduce((a,p)=>a+p[1],0);sc=Math.round(sc*.8);FS.score+=sc;earnF('tax',Math.max(0,sc*4));M.addXP(Math.max(5,sc>>1));ftoast(`${P.title} 종결 · ${sc}점`,'good');return}
 done(P,`<div class="clue"><b>사건 개요</b> ${esc(M.CT[call.type].desc)}<br>${m.ev.length?'<b>증거</b> '+m.ev.map(esc).join(' · ')+'<br>':''}${m.arrested?`<b>피의자</b> ${esc(m.name)} (${esc(D.why)}) — 호송·형사 인계`:''}</div>`)}
function majUpdate(dt){
 for(const call of FS.calls){const m=call.maj;if(!m)continue;
  if(!m.arr&&Math.hypot(call.x-PL.x,call.y-PL.y)<170){m.arr=1;me(`${M.CT[call.type].n} 현장 도착. 상황 확인 중.`);
   if(m.pendingFlee){m.pendingFlee=0;const s=spawnPed('thief',call.x+20,call.y+10);s.col='#15151a';s.hair='#111';s.maj=m;s.majWhy=m.D.why;s.run=1;s.fixed=0;FS.footSus=s;m.sus=s;ftoast('강도 용의자가 매장에서 뛰쳐나와 달아납니다!','bad');M.sfx('radio')}}
  if(m.sus&&m.sus.kind==='thief'&&m.sus.gone&&m.sus.state==='caught'&&!m.arrested){m.arrested=1;ftoast(`${M.CT[call.type].n} 용의자 검거 — 남은 현장 조치를 마치세요`,'good');majCheck(call)}
  if(m.sus&&m.sus.lostFlag){}
  if(m.arrested&&!m.done.hand&&m.D.a.some(x=>x[0]==='hand')&&Math.hypot(call.x-PL.x,call.y-PL.y)>300&&m.D.a.filter(x=>x[5]&&x[0]!=='hand').every(x=>m.done[x[0]])&&(!m.kcsi||m.kcsi.done)&&!m.handR){m.handR=1;later(4,()=>{if(!FS.calls.includes(call)||m.done.hand)return;m.done.hand=1;m.pts.push(['형사팀이 현장 인계 (무전 지휘)',10]);radio(`형사팀, ${M.CT[call.type].n} 현장 인수 완료. 피의자 호송 바람.`,'good');majCheck(call)})}
  if(m.car&&!m.arrested&&(m.car.state==='impound'||m.car.dead&&m.car.state==='impound')){m.arrested=1;majCheck(call)}
  if(m.car&&m.car.dead&&!m.arrested&&m.car.state!=='impound'){m.pts.push(['뺑소니 차량 놓침',-20]);m.arrested=1;m.car=null;majCheck(call)}
  if(m.sus&&m.sus.gone&&m.sus.state!=='caught'&&!m.arrested){m.pts.push(['용의자 놓침',-25]);m.arrested=1;m.lost=1;majCheck(call)}
  const k=m.kcsi;if(k&&!k.done){let w=0;k.o.forEach(o=>{if(ofcMove(o,o.tx,o.ty,40,dt))w++});if(w)k.t+=dt;
   if(k.t>(F0().post==='csi'?9:18)){k.done=1;m.ev=m.D.ev||['지문 3점·족적 채취','미세증거 수거'];radio(`과학수사대, 감식 완료. ${m.ev[0]}.`,'good');M.sfx('shutter');if(m.wantReveal)majSuspectReveal(call);majCheck(call)}}
  if(m.fobj){m.fire=m.fobj.lvl>0?m.fobj.lvl:0;if(m.fire){m.fireT+=dt;if(m.fireT>120&&!m.fireC){m.fireC=1;m.pts.push(['119 공조 지연 — 피해 확대',-20]);svcSpawn('fire',call.x,call.y,{t:'fire',f:m.fobj})}}}
  if(m.fire===0&&m.D.fire&&!m.fdone){m.fdone=1;majCheck(call)}
  for(const p of [m.sus,m.f2])if(p&&p.fight&&!p.gone){p.ph+=dt*10;p.ang+=Math.sin(FS.t*9)*.2}}
 if(FS.kc)FS.kc=FS.kc.filter(o=>!o.gone&&FS.calls.includes(o.call));
 const f=F0(),sq=(FS.squad||[]).filter(o=>!o.in);if((f.post==='crime'||f.post==='cid')&&sq.length>=3&&!FS.proc&&FS.t>(FS.teamT||0)){const call=FS.calls.find(c=>c.maj&&Math.hypot(c.x-PL.x,c.y-PL.y)<150);
  if(call){const m=call.maj,ok=a=>a[3].every(p=>preOk(m,p)),nx=m.D.a.find(a=>!m.done[a[0]]&&ok(a)&&a[0]!=='hand'&&!(a[0]==='arr'&&m.sus&&m.sus.kind==='thief'&&m.sus.state!=='caught'));
   if(nx){FS.teamT=FS.t+Math.max(2,6-sq.length*.4);const o=pick(sq);majAct(call,nx[0]);ftoast(`${o.name}: ${nx[1]} 완료 (팀장 지휘)`,'good')}}}}
function majPanel(call){const m=call.maj,D=m.D,T=M.CT[call.type];
 const L=D.a.concat(D.trap.map(t=>[t[0],t[1],'',[],0,0,1])).filter(a=>!m.done[a[0]]);
 const ord=L.map(a=>[a,((a[0].charCodeAt(0)*31+a[0].charCodeAt(1)*7+call.id*13)%97)]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
 const chk=D.a.map(a=>`<span>${m.done[a[0]]?'✅':'⬜'} ${esc(a[1])}${a[5]?'':' <small class="mut">(선택)</small>'}</span>`).join('<br>');
 const st=[];if(m.kcsi)st.push(m.kcsi.done?'과학수사대 감식 완료':`과학수사대 감식 중 ${Math.min(99,Math.round(m.kcsi.t/18*100))}%`);if(m.sus&&!m.arrested)st.push(m.sus.kind==='thief'?(m.sus.state==='caught'?'용의자 제압됨 — 다가가 체포':'용의자 미검거'):'가해자 현장에 있음');if(m.arrested)st.push('용의자 검거 ✔');if(m.fire)st.push('🔥 화재 진행 중');if(m.car&&!m.arrested)st.push(`수배 차량 ${m.car.plate} 추적 필요`);
 show(`<h3 class="dh">${esc(T.n)} 현장</h3><p class="mut">${esc(D.call)}</p>${st.length?`<div class="clue">${st.map(esc).join(' · ')}</div>`:''}<p><b>현장 조치 진행</b></p><p style="line-height:1.6">${chk}</p><p><b>다음 조치를 선택</b> <small class="mut">순서가 중요합니다</small></p><div class="lst">${ord.map(a=>opt('mj-'+a[0],a[1],a[2])).join('')}${INMAP[call.type]?opt('mj-enter','🚪 건물 안으로 들어가기','직접 현장을 둘러보며 조치·증거 기록'):''}${opt('close','현장 조치 잠시 멈추기')}</div>`);FS.proc={kind:'maj',call}}
/* ---------- 현장 스토리 (수시 진행) ---------- */
const STORY=[
 {need:0,t:'1화 · 첫 출동',l:[['지구대장','어서 와. 여기가 무무 지구대다. 이 동네는 밤이 길어. 112 신고 하나하나가 누군가의 제일 나쁜 하루라는 걸 잊지 마.'],['파트너','같이 2인 1조로 돕니다. 무전 놓치지 말고, 현장에선 제 등 뒤를 맡아 주세요.'],['상황실','무무 1호, 주점 앞 폭행 신고. 첫 출동이다.']],m:'assault',a:[['지구대장','첫날치고 괜찮았어. 싸움은 말리는 것보다 다치는 사람이 안 생기게 하는 게 먼저다.']]},
 {need:0,t:'2화 · 세 번째 신고',l:[['파트너','이 주소… 이번 달만 세 번째예요. 지난번엔 피해자가 “괜찮다”고 해서 돌아갔거든요.'],['지구대장','이번엔 다르게 해. 분리하고, 위험성 조사표 쓰고, 필요하면 긴급임시조치까지.']],m:'domestic',a:[['피해자','…이번엔 제 얘기를 끝까지 들어 주셔서 고마워요.'],['파트너','오늘 우리가 한 사람 살린 거예요.']]},
 {need:1,t:'3화 · 밤의 불씨',l:[['소방 대장','이번 달 들어 같은 동네에서 쓰레기더미 화재가 세 번째입니다. 우연이 아니에요.'],['상황실','무무 1호, 다세대주택 화재. 라이터를 든 남성 목격 신고.']],m:'arson',a:[['형사과장','잡힌 방화범이 “그 사람이 시키는 대로 했다”고 하더군. 누가 뒤에 있어.'],['파트너','…“그 사람”이요?']]},
 {need:1,t:'4화 · 흰색 세단',l:[['상황실','어린이보호구역 근처에서 보행자를 친 차량이 그대로 달아났다. 흰색 승용차.'],['교통조사계장','블랙박스 한 대만 있어도 잡을 수 있어. 파편 하나도 놓치지 마.']],m:'hitrun',a:[['교통조사계장','국과수 도료 감정이 결정적이었어. 피해 학생은 의식을 찾았대.']]},
 {need:2,t:'5화 · 클럽 골목',l:[['형사과장','유흥가에 이상한 약이 돌고 있다. 방화범 휴대전화에서 나온 번호와 같은 조직일 가능성.'],['상황실','클럽 골목에서 이상 행동자 신고.']],m:'drug',a:[['국과수 연구관','메스암페타민. 순도가 높아요. 동네 수준이 아니라 조직 유통입니다.']]},
 {need:2,t:'6화 · 형사과의 부름',l:[['형사과장','지구대에서 보여 준 판단력, 강력팀에서 써 보지 않겠나? (지휘 → 보직 변경에서 형사과 강력팀을 고를 수 있다)'],['상황실','편의점 강도 발생. 흉기 소지.']],m:'robbery',a:[['형사과장','강도범이 조직 하부 조직원이었어. 퍼즐이 맞춰지고 있다.']]},
 {need:3,t:'7화 · 원룸의 밤',l:[['상황실','코드 0. 원룸 건물 복도에 사람이 쓰러져 있다.'],['과학수사대','저희 도착 전까지 아무것도 만지지 마세요. 현장이 말해 줄 겁니다.']],m:'murder',a:[['국과수 연구관','흉기 DNA가 조직 행동대장과 일치합니다.'],['형사과장','이제 우두머리만 남았다. 이 도시를 돌려받자.']]},
 {need:4,t:'8화 · 그림자 조직',l:[['형사과장','조직 우두머리가 마지막으로 움직였다. 도주 경로에 강력팀 전원 투입.'],['파트너','처음 지구대에서 만난 날이 엊그제 같네요. 끝까지 같이 갑시다.']],m:'robbery',a:[['기자','“무무시 마약·방화 조직 일망타진” — 오늘 1면입니다.'],['지구대장','그 신입이 이렇게 컸구나.']]},
 {need:6,t:'9화 · 서장 취임',l:[['경찰청장','총경 승진과 함께 무무경찰서장에 임명합니다. 이제 현장 한 곳이 아니라 도시 전체를 지휘하게 됩니다.'],['서장(나)','순찰차 한 대, 신고 하나에서 시작했습니다. 현장을 잊지 않는 서장이 되겠습니다.']],m:null,a:[]},
 {need:8,t:'10화 · 국가수사본부',l:[['국가수사본부장','전국에서 같은 수법의 연쇄 살인이 발생했다. 무무시 경험을 빌려 달라.']],m:'murder',a:[['국가수사본부장','국과수와 과학수사센터, 형사기동대가 하나로 움직였다. 수고했다.']]},
 {need:10,t:'최종화 · 경찰청장',l:[['대통령','치안총감 승진, 제○○대 경찰청장에 임명합니다.'],['경찰청장(나)','국민이 가장 힘든 순간에 가장 먼저 도착하는 경찰. 그 약속을 지키겠습니다.'],['무무','멍! (꼬리를 흔든다)']],m:null,a:[]}];
function storyTick(){const f=F0();if(!f.entry||FS.proc)return;f.st=f.st||{ch:0,open:0};const st=f.st;if(st.ch>=STORY.length)return;
 if(st.open){if(!FS.calls.some(c=>c.story===st.ch)&&FS.t>(FS.stWait||0)){if(!st.reissue){st.reissue=1}FS.stWait=FS.t+60;const c=newCall(STORY[st.ch].m);void c}return}
 if(FS.t<(FS.stT??25))return;const E=STORY[st.ch];if(f.rank<E.need){FS.stT=FS.t+60;return}
 FS.stT=FS.t+170;st.open=E.m?1:0;storyShow(E.t,E.l,E.m?'출동':'계속');if(E.m){FS.stWait=FS.t+3}else{st.ch++;earnF('tax',500)}}
function storyShow(t,L,btn){t=usx(t,UIL);L=L.map(x=>[usx(x[0],UIL),usx(x[1],UIL)]);if(AD.on){L.forEach((x,i)=>later(i*4,()=>radio(`${x[0]}: ${x[1]}`,'good')));ftoast('📖 '+t,'good');return}
 M.sfx('radio');show(`<h3 class="dh">📖 ${esc(t)}</h3>${L.map(x=>say(x[0],x[1])).join('')}<div class="lst">${opt('close',btn||'계속')}</div>`);FS.proc={kind:'story'}}
function storyDone(call){const f=F0(),st=f.st;if(!st||call.story!==st.ch)return;const E=STORY[st.ch];st.ch++;st.open=0;st.reissue=0;FS.stT=FS.t+150;earnF('tax',1000);M.addXP(40);FS.score+=20;
 later(4,()=>storyShow(E.t+' — 에필로그',E.a.concat([['','📖 스토리 보상: 예산 +1,000 · 현장 평가 +20']]),'계속'))}
/* ---------- 장비 · 오늘의 지시 · 훈장 ---------- */
const GEAR=[['shoes','기동화','도보 이동·추격 속도 +16%',600],['cam','바디캠','모든 현장 처리 평가 +5 (증거·적법성 기록)',800],['vest','방검복','혼자 제지·체포 저항 감점 없음',900],
 ['taser','테이저건','도주자 45m 안에서 발사해 즉시 제압 (재사용 20초)',1200],['drone','경찰 드론','숨은 용의자·수배 차량 위치를 즉시 찾아냄 (재사용 60초)',2500],['car','고성능 순찰차','최고 속도·가속 +15%',3000],
 ['tteam','팀 테이저건','동행·지원 경찰관도 테이저건 휴대 — 도주자 40m 안에서 각자 발사',1500],['spike','스파이크 스트립','도주 차량 진행 방향에 지원 경찰관이 타이어 펑크 띠 설치',1800],
 ['shield','진압 방패·헬멧','동행 경찰관 방패 대형 — 집회 긴장도·인파 밀집 빠르게 완화',1000],['tdrone','드론 운용팀','숨은 용의자·수배 차량이 생기면 팀이 드론을 자동으로 띄움',2000],['cone','라바콘·경광봉 세트','단속조가 라바콘 차로 유도 — 측정 시간 25% 단축',400]];
const GR=k=>(S().field.gear||{})[k];
function gearPanel(){const s=S(),g=s.field.gear=s.field.gear||{};if(g.taser&&(FS.tzCart??2)<2){FS.tzCart=2;ftoast('테이저 카트리지 2개 보급 완료','good')}show(`<h3 class="dh">장비 보급</h3><p class="mut">예산 ${fmt(s.budget)} · 경찰서 예산으로 구매합니다.</p><div class="lst">${GEAR.map(([k,n,d,c])=>g[k]?`<div class="clue">✅ ${n} — ${d}</div>`:opt('gb-'+k,`${n} · ${fmt(c)}`,d)).join('')}${opt('close','닫기')}</div>`);FS.proc={kind:'gear'}}
function gearBuy(k){const s=S(),it=GEAR.find(x=>x[0]===k);if(!it)return;if(s.budget<it[3]){ftoast('예산이 부족합니다','warn');M.sfx('fail');return}s.budget-=it[3];(s.field.gear=s.field.gear||{})[k]=1;M.sfx('cash');ftoast(`${it[1]} 보급 완료`,'good');M.save()}
function taser(p){if(FS.t<(FS.tzCd||0)){ftoast(`테이저건 재사용까지 ${Math.ceil(FS.tzCd-FS.t)}초`,'warn');return}
 if(FS.tzCart==null)FS.tzCart=2;if(FS.tzCart<=0){ftoast('테이저 카트리지 소진 — 경찰서 장비실에서 보급받으세요','warn');M.sfx('dryfire');return}
 FS.tzCart--;FS.tzCd=FS.t+((S().items||{}).taser?3:6);M.radioSay&&M.radioSay('테이저! 테이저!');ftoast('“테이저! 테이저!” 경고 후 발사 (카트리지 '+FS.tzCart+'개 남음)','warn');
 const d=Math.hypot(p.x-PL.x,p.y-PL.y),pr=clamp(1.05-d/(((SK().shoot||0)>=70?58:45)*1.6),.35,.95);FS.tz={x:p.x,y:p.y,t:.35};M.sfx('shutter');
 if(Math.random()>pr){ftoast('빗나감 — 탐침 한 개가 옷에 걸려 전류가 통하지 않았어요','bad');radio('무무 1호, 테이저 불발. 계속 추격 중.','warn');return}
 M.sfx('thud');p.state='caught';p.run=0;p.fixed=1;FS.footSus=null;p.down=5;FS.tzUse=(FS.tzUse||0)+1;
 ftoast('명중 — 5초 통전. 수갑을 채운 뒤 탐침 제거·의료진 확인이 필요해요','good');radio('무무 1호, 테이저 사용. 대상자 제압, 탐침 제거 후 119 확인 요청. 물리력 사용 보고서 작성 예정.','warn')}
function droneUp(){if(FS.t<(FS.drCd||0)){ftoast(`드론 재사용까지 ${Math.ceil(FS.drCd-FS.t)}초`,'warn');return false}FS.drCd=FS.t+60;M.sfx('radio');
 const hid=FS.peds.filter(p=>p.kind==='thief'&&!p.gone&&p.state!=='caught').concat(FS.cars.filter(c=>(c.wanted||c===FS.suspect)&&!c.dead&&c.state!=='impound'));
 FS.drone={t:22,list:hid};if(!hid.length){radio('드론 상공 수색 완료. 특이사항 없음.','good');return true}
 const n=hid.sort((a,b)=>Math.hypot(a.x-PL.x,a.y-PL.y)-Math.hypot(b.x-PL.x,b.y-PL.y))[0];FS.target={x:n.x,y:n.y,label:'드론 포착',ref:n};
 radio(`드론 열화상 포착. 용의 대상 ${hid.length}건, 가장 가까운 대상 ${dname(distAt(n.x,n.y))} 방면. 위치 전송.`,'warn');return true}
const DTASK=[['dui','음주운전 적발',3,f=>(f.dui.susp||0)+(f.dui.rev||0)],['arrest','피의자 체포',2,f=>f.arrests],['calls','신고 처리',4,f=>f.calls],['tickets','범칙금 통고',3,f=>f.tickets||0],['sent','검찰 송치',1,f=>f.sent||0],['major','강력 사건 해결',1,f=>f.major||0]];
function daily(){const s=S(),f=s.field;if(!f.daily||f.daily.day!==s.day){const pick3=[...DTASK].sort(()=>Math.random()-.5).slice(0,3);f.daily={day:s.day,t:pick3.map(t=>[t[0],t[3](f)]),done:[]};}return f.daily}
function dailyTick(){const f=S().field,d=daily();d.t.forEach(([k,b])=>{const T=DTASK.find(x=>x[0]===k);if(!d.done.includes(k)&&T[3](f)-b>=T[2]){d.done.push(k);earnF('tax',400);FS.score+=10;M.sfx('fanfare');ftoast(`📋 오늘의 지시 완료: ${T[1]} ${T[2]}건 · 예산 +400`,'good');
  if(d.done.length===3){earnF('tax',1000);FS.score+=20;later(2,()=>{radio('서장실에서 무무 1호, 오늘 지시 사항 전부 완수. 수고 많았다.','good');ftoast('📋 오늘의 지시 전부 완수 · 예산 +1,000 · 평가 +20','good')})}}});
 const m=MEDAL.find(x=>!(f.medal||[]).includes(x[0])&&x[2](f));if(m){(f.medal=f.medal||[]).push(m[0]);earnF('tax',m[3]);M.sfx('fanfare');FS.flash=.2;later(1,()=>radio(`무무 1호, ${m[1]} 수여 결정. 축하한다.`,'good'));ftoast(`🎖 ${m[1]} · 예산 +${fmt(m[3])}`,'good')}}
const MEDAL=[['m1','경찰서장 표창 (체포 10건)',f=>f.arrests>=10,500],['m2','시·도경찰청장 표창 (신고 처리 30건)',f=>f.calls>=30,1000],['m3','음주운전 근절 유공 표창 (적발 20건)',f=>((f.dui.susp||0)+(f.dui.rev||0))>=20,1000],
 ['m4','경찰청장 표창 (강력 사건 5건 해결)',f=>(f.major||0)>=5,2000],['m5','국무총리 표창 (송치 15건)',f=>(f.sent||0)>=15,3000],['m6','녹조근정훈장 (체포 50건)',f=>f.arrests>=50,5000],['m7','홍조근정훈장 (강력 사건 20건)',f=>(f.major||0)>=20,8000]];
function dailyPanel(){const f=S().field,d=daily();show(`<h3 class="dh">📋 오늘의 지시 · 훈장</h3><p class="mut">서장 지시 — 매일 3가지, 하나마다 예산 +400, 모두 완수 시 +1,000</p>
 <div class="lst">${d.t.map(([k,b])=>{const T=DTASK.find(x=>x[0]===k),n=Math.min(T[2],T[3](f)-b);return `<div class="clue">${d.done.includes(k)?'✅':'⬜'} ${T[1]} ${n}/${T[2]}</div>`}).join('')}</div>
 <p><b>표창·훈장</b></p><div class="lst">${MEDAL.map(m=>`<div class="clue ${(f.medal||[]).includes(m[0])?'':'mut'}">${(f.medal||[]).includes(m[0])?'🎖':'·'} ${m[1]}</div>`).join('')}</div><div class="lst">${opt('gear','장비 보급')}${opt('close','닫기')}</div>`);FS.proc={kind:'daily'}}
/* ---------- 경찰 차량 배정 ---------- */
const VTP={sedan:{n:'순찰차 (중형 세단)',max:1,acc:1,turn:1,d:'기본 순찰차. 4인 탑승',need:0},suv:{n:'순찰 SUV',max:.96,acc:.95,turn:.92,snow:1,d:'눈길에 강함, 차체가 튼튼해 들이받기 유리',need:1},
 moto:{n:'경찰 오토바이',max:1.15,acc:1.45,turn:1.35,d:'가속·회전 최고, 정체 구간 통과. 1인 탑승 — 동료는 도보',need:1},unmark:{n:'암행 순찰차',max:1.06,acc:1.08,turn:1,col:'#22252c',d:'일반 차처럼 보이는 단속 차량. 경광등은 사이렌 켤 때만',need:2},
 heli:{n:'경찰 헬기',max:1.75,acc:1.25,turn:1.25,fly:1,d:'건물 위를 날아 추격·수색. 밤엔 탐조등. 착륙은 도로 위에서 (경위 이상)',need:3},
 van:{n:'경찰 밴 (인원 수송)',max:1.0,acc:.9,turn:.9,d:'인원·피의자 호송. 넓은 적재 공간',need:0},
 k9:{n:'K-9 차량 (탐지견 운영)',max:1.0,acc:.95,turn:.95,d:'탐지견 탑승 — 마약·폭발물 수색 지원',need:1},
 swat:{n:'특공대 장갑차 (S.W.A.T)',max:.85,acc:.7,turn:.75,d:'방탄 장갑차 — 충돌에 강하고 도주 차량 제압 (경감 이상)',need:4},
 rbus:{n:'기동대 버스',max:.72,acc:.6,turn:.7,d:'대원 10명 수송, 느림. 집회·대형 행사용 (경감 이상)',need:4},kcsi:{n:'과학수사 차량',max:.9,acc:.85,turn:.9,d:'감식 장비 탑재 — 과학수사팀 보직',need:2,post:'csi'}};
function vehPanel(){const r=prank(),cur=PL.car?(PL.car.vt||'sedan'):'';show(`<h3 class="dh">🚓 차량 배정</h3><p class="mut">${PL.car?'지금 탄 차량을 교체합니다.':'바로 옆에 배정 차량을 가져다 놓습니다.'}</p><div class="lst">${Object.entries(VTP).map(([k,v])=>(r>=v.need&&(!v.post||F0().post===v.post||r>=6))?opt('vt-'+k,(cur===k?'● ':'')+v.n,v.d):`<div class="clue mut">🔒 ${v.n} — ${PRANK[v.need]}${v.post?' · 과학수사팀':''}</div>`).join('')}${opt('close','닫기')}</div>`);FS.proc={kind:'veh'}}
function vehPick(k){const V=VTP[k];if(!V)return;M.sfx('door');
 if(PL.car){PL.car.vt=k==='sedan'?undefined:k;PL.car.col=V.col||'#f2f4f8';PL.car.l=k==='heli'?34:k==='swat'?30:k==='van'||k==='k9'||k==='kcsi'?28:k==='rbus'?40:k==='moto'?14:k==='suv'?26:24;PL.car.w=k==='heli'?14:k==='moto'?6:12;ftoast(`${V.n}(으)로 교체`,'good');return}
 const a=PL.ang,x=PL.x+Math.cos(a)*16,y=PL.y+Math.sin(a)*16;const c=mkCar({x,y,ang:a,kind:'police',col:V.col||'#f2f4f8',model:V.n,plate:`경찰 ${ri(10,99)}-${ri(10,99)}`,state:'parked',spd:0});c.vt=k==='sedan'?undefined:k;c.l=k==='heli'?34:k==='swat'?30:k==='van'||k==='k9'||k==='kcsi'?28:k==='rbus'?40:k==='moto'?14:k==='suv'?26:24;c.w=k==='heli'?14:k==='swat'?14:k==='moto'?6:12;if(k==='heli')c.alt=0;
 if(carHits(c,c.x,c.y,c.ang)){const r=nearRoad(PL.x,PL.y);c.x=r[0];c.y=r[1];c.ang=r[2]}FS.cars.push(c);ftoast(`${V.n} 배정 완료 — 옆에 있습니다`,'good');radio(`무무 1호, ${V.n} 배정 완료.`,'good')}
/* ---------- 119 소방·구급 · 병원 · 헬기 ---------- */
function preOk(m,p){return p==='kcsi'?!!(m.kcsi&&m.kcsi.done):p==='arrest'?!!m.arrested:p==='amb'?!!m.ambArr:p==='fireout'?!m.fire:!!m.done[p]}
function addFire(x,y,m){const f={x,y,lvl:1,m,t:0};(FS.fires=FS.fires||[]).push(f);return f}
function routeMove(c,dt,vmax){const q=c.pts&&c.pts[0];if(!q){c.spd=0;c.vx=c.vy=0;return true}
 const dx=q[0]-c.x,dy=q[1]-c.y,d=Math.hypot(dx,dy);if(d<10){c.pts.shift();return !c.pts.length}
 const ta=Math.atan2(dx,-dy);let da=ta-c.ang;while(da>Math.PI)da-=Math.PI*2;while(da<-Math.PI)da+=Math.PI*2;c.ang+=clamp(da,-dt*3.5,dt*3.5);
 const tgt=Math.abs(da)>.6?40:Math.min(vmax,d*2+45);c.spd+=clamp(tgt-c.spd,-260*dt,80*dt);c.x+=Math.sin(c.ang)*c.spd*dt;c.y-=Math.cos(c.ang)*c.spd*dt;c.vx=Math.sin(c.ang)*c.spd;c.vy=-Math.cos(c.ang)*c.spd;return false}
function trimRoute(pts,max){let tot=0;for(let i=pts.length-1;i>0;i--){tot+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(tot>max)return pts.slice(i)}return pts}
function svcSpawn(kind,x,y,job){const bases=kind==='fire'||kind==='rescue'?FIREST:HOSP;const b=bases.slice().sort((a,c)=>Math.hypot(a[0]-x,a[1]-y)-Math.hypot(c[0]-x,c[1]-y))[0];const [sx,sy]=nearRoad(b[0],b[1]);
 let pts=drivePath(sx,sy,x,y);if(!pts||!pts.length)pts=[[x,y]];pts=trimRoute(pts,850);const st=pts[0];
 const c=mkCar({x:st[0],y:st[1],ang:0,kind,col:kind==='fire'?'#d0302a':kind==='rescue'?'#f07a1a':'#f4f4f4',model:kind==='fire'?'소방 펌프차':kind==='rescue'?'119 구조공작차':'119 구급차',plate:'119',state:'svc',spd:0,siren:true,dir:0});c.l=kind==='fire'?36:kind==='rescue'?32:24;c.pts=pts.slice(1);c.job=job;c.ph='go';c.bx=sx;c.by=sy;c.crew=[];c.t0=FS.t;
 if(pts.length>1){const q=pts[1];c.ang=Math.atan2(q[0]-st[0],-(q[1]-st[1]))}FS.cars.push(c);M.sfx(kind==='fire'||kind==='rescue'?'firehorn':'hilo');return c}
function crewMk(c,role,n){for(let i=0;i<n;i++){const o=mkOfc(c.x+(i-1)*9,c.y+8,role,role==='ff'?'#4a3a2a':'#f07a1a');o.car=c;o.name=role==='ff'?'소방관':role==='rs'?'구조대원':'구급대원';c.crew.push(o);(FS.svcO=FS.svcO||[]).push(o)}}
function svcUpdate(dt){FS.fires=(FS.fires||[]).filter(f=>f.lvl>0||f.t<3);for(const f of FS.fires){if(f.lvl<=0)f.t+=dt;else if(!f.spray)f.lvl=Math.min(1.3,f.lvl+dt*.004)}
 for(const c of FS.cars){if(c.state!=='svc')continue;const J=c.job;
  if(c.ph==='go'){if(routeMove(c,dt,155)||Math.hypot(c.x-(J.pat?J.pat.x:J.f?J.f.x:c.x),c.y-(J.pat?J.pat.y:J.f?J.f.y:c.y))<45){c.ph='work';c.spd=0;c.vx=c.vy=0;c.pts=[];M.sfx('door');
    if(c.kind==='rescue'){crewMk(c,'rs',4);radio(J.flood?'119 수난구조대 현장 도착. 구조보트 투입. 경찰은 접근 통제 바람.':'119 특수구조대 현장 도착. 유압 장비로 잔해 제거 시작. 경찰은 접근 통제 바람.','good')}else if(c.kind==='fire'){crewMk(c,'ff',3);radio(`119 펌프차 현장 도착. 진압 개시. 경찰은 통제선 유지 바람.`,'good')}else{crewMk(c,'emt',2);radio(`119 구급대 현장 도착. 환자 평가 시작.`,'good');if(J.m)J.m.ambArr=1}}continue}
  if(c.ph==='work'){c.wt=(c.wt||0)+dt;
   if(c.kind==='rescue'){const p=J.pat;if(!p||p.gone||p.rescued){if(c.wt>2){c.ph='ret';c.crew.forEach(o=>o.gone=1);c.crew=[];c.pts=drivePath(c.x,c.y,c.bx,c.by);c.siren=false}continue}
    c.crew.forEach((o,i)=>{const a=i*1.57+.4,tx=p.x+Math.cos(a)*11,ty=p.y+Math.sin(a)*9;if(ofcMove(o,tx,ty,50,dt)){o.dig=1;o.ang=Math.atan2(p.x-o.x,-(p.y-o.y))}});
    const n=c.crew.filter(o=>o.dig).length;if(J.flood)p.boat=1;c.rw=(c.rw||0)+dt*n/4;if(n&&Math.random()<dt*.8&&Math.hypot(p.x-PL.x,p.y-PL.y)<260)M.sfx(J.flood?'whistle':'thud');
    if(c.rw>11){p.rescued=1;p.boat=0;c.crew.forEach(o=>o.dig=0);c.wt=0;radio(J.flood?'119 수난구조대: 고립자 구조 완료. 저체온 증상, 구급대 인계.':'119 특수구조대: 매몰자 구조 완료. 하지 골절 의심, 구급대 인계.','good');svcSpawn('amb',p.x,p.y,{pat:p});if(FS.dis)FS.dis.pts.push([J.flood?'수난구조대와 공조 — 고립자 구조':'특수구조대와 공조 — 매몰자 구조',10]);M.sfx('win')}continue}
   if(c.kind==='fire'){const f=J.f;if(!f||f.lvl<=0){if(c.wt>3){c.ph='ret';c.crew.forEach(o=>o.gone=1);c.crew=[];if(f&&!f.said){f.said=1;radio('119 지휘관: 화재 완진. 인명 피해 없음. 잔불 정리 후 철수.','good');M.sfx('fanfare')}c.pts=drivePath(c.x,c.y,c.bx,c.by)}continue}
    f.spray=1;c.crew.forEach((o,i)=>{const a=i*2.1+.6,tx=f.x+Math.sin(a)*26,ty=f.y+Math.cos(a)*26+10;ofcMove(o,tx,ty,50,dt);o.ang=Math.atan2(f.x-o.x,-(f.y-o.y));o.spr=Math.hypot(o.x-tx,o.y-ty)<6});
    const n=c.crew.filter(o=>o.spr).length;f.lvl-=dt*.016*n;if(n&&Math.random()<dt*.5&&Math.hypot(f.x-PL.x,f.y-PL.y)<260)M.sfx('hose')}
   else{const p=J.pat;if(!p||p.gone){c.ph='hosp';c.crew.forEach(o=>o.gone=1);c.crew=[];const h=HOSP.slice().sort((a,b)=>Math.hypot(a[0]-c.x,a[1]-c.y)-Math.hypot(b[0]-c.x,b[1]-c.y))[0],r=nearRoad(h[0],h[1]);c.pts=drivePath(c.x,c.y,r[0],r[1]);c.siren=!J.dead;continue}
    c.crew.forEach((o,i)=>{if(!o.carry){ofcMove(o,p.x+(i?6:-6),p.y+4,55,dt);o.ang=Math.atan2(p.x-o.x,-(p.y-o.y))}});
    const near=c.crew.every(o=>Math.hypot(o.x-p.x,o.y-p.y)<12);if(near)c.tr=(c.tr||0)+dt;
    if(c.tr>7&&!c.loaded){c.loaded=1;c.crew.forEach(o=>o.carry=p);radio(J.dead?'119 구급대: 의료진 판단 사망. 경찰 감식 후 이송.':`119 구급대: 환자 ${pick(['맥박 회복','의식 저하·호흡 있음','골절 의심'])}. ${pick(['무무 대학병원','권역외상센터'])}으로 이송.`,J.dead?'warn':'good')}
    if(c.loaded){let allIn=true;c.crew.forEach((o,i)=>{if(!ofcMove(o,c.x+(i?5:-5),c.y+10,40,dt))allIn=false});p.x=(c.crew[0].x+c.crew[1].x)/2;p.y=(c.crew[0].y+c.crew[1].y)/2;if(allIn){if(!J.dead)p.gone=1;else{p.gone=1}if(J.m)J.m.pts.push([J.dead?'의료진 사망 판정·인계':'119 구급대 환자 이송',6])}}}
   continue}
  if(c.ph==='hosp'||c.ph==='ret'){if(routeMove(c,dt,c.ph==='hosp'&&c.siren?150:90)||FS.t-c.t0>160){if(c.ph==='hosp'&&!c.said){c.said=1;radio('119 구급대: 병원 도착, 응급실 인계 완료.','good')}c.dead=1}}}
 FS.svcO=(FS.svcO||[]).filter(o=>!o.gone&&o.car&&!o.car.dead);
 for(const h of FS.helis||[])heliUpdate(h,dt);FS.helis=(FS.helis||[]).filter(h=>!h.done)}
function callHeli(k,ref,m){const base=k==='med'?(HOSP[0]||[STN.x,STN.y]):[STN.x+96,STN.y+30];const h={k,x:base[0],y:base[1],alt:0,ang:0,ref,m,st:'up',t:0,bx:base[0],by:base[1]};(FS.helis=FS.helis||[]).push(h);
 if(k==='pol')radio('하늘 1호(경찰 헬기), 이륙. 상공에서 용의 대상 추적 지원하겠다.','good');M.sfx('rotor');return h}
function heliUpdate(h,dt){h.t+=dt;const tg=h.ref&&!h.ref.gone&&!h.ref.dead?h.ref:null;
 if(h.st==='up'){h.alt=Math.min(1,h.alt+dt*.5);if(h.alt>=1)h.st='fly'}
 let tx=h.bx,ty=h.by;if(h.st==='fly'||h.st==='orbit'){if(!tg||(h.k==='pol'&&h.t>120)){h.st='home'}else{tx=tg.x;ty=tg.y;if(h.k==='pol'&&Math.hypot(tx-h.x,ty-h.y)<60){h.st='orbit';tx+=Math.cos(h.t*.9)*45;ty+=Math.sin(h.t*.9)*45}}}
 if(h.k==='med'&&h.st==='fly'&&tg&&Math.hypot(tg.x-h.x,tg.y-h.y)<20){h.st='land'}
 if(h.st==='land'){h.alt=Math.max(0,h.alt-dt*.5);if(h.alt<=0){h.lt=(h.lt||0)+dt;if(!h.said){h.said=1;radio('닥터헬기 착륙. 의료진 처치 중.','good');if(h.m)h.m.ambArr=1}if(h.lt>8){if(tg)tg.gone=1;if(h.m)h.m.pts.push(['닥터헬기로 중증 환자 이송',8]);radio('닥터헬기 이륙, 권역외상센터로 이송.','good');h.st='home';h.alt=.01}}return}
 if(h.st==='home'){if(h.alt<1)h.alt=Math.min(1,h.alt+dt*.5);if(Math.hypot(h.bx-h.x,h.by-h.y)<20){h.alt-=dt;if(h.alt<=0)h.done=1}}
 const dx=tx-h.x,dy=ty-h.y,d=Math.hypot(dx,dy);if(d>2){const sp=Math.min(230,d*1.6+20)*dt*Math.min(1,h.alt*1.2);h.x+=dx/d*Math.min(d,sp);h.y+=dy/d*Math.min(d,sp);h.ang=Math.atan2(dx,-dy)}
 if(h.k==='pol'&&tg&&FS.suspect===tg)FS.lost=0;
 h.snd=(h.snd||0)-dt;if(h.snd<=0&&Math.hypot(h.x-PL.x,h.y-PL.y)<420){h.snd=1.25;M.sfx('rotor')}}
function drawHelis(b,S2,T){for(const h of FS.helis||[]){const [x,y]=S2(h.x,h.y),a=h.alt*26;b.fillStyle='rgba(0,0,0,.3)';b.save();b.translate(x+a*.6,y+a*.9);b.rotate(h.ang);b.fillRect(-5,-9,10,18);b.fillRect(-1,8,2,10);b.restore();
 b.save();b.translate(x,y-a*.2);b.rotate(h.ang);b.scale(1.5,1.5);const pol=h.k==='pol';b.fillStyle=pol?'#2f5bb7':'#f2f2f2';b.fillRect(-5,-9,10,16);b.fillStyle=pol?'#f5f7fb':'#e23b3b';b.fillRect(-5,-2,10,3);b.fillStyle='#9fd0ff';b.fillRect(-3,-9,6,4);b.fillStyle=pol?'#2f5bb7':'#f2f2f2';b.fillRect(-1,7,2,11);b.fillRect(-3,16,6,2);
 if(!pol){b.fillStyle='#e23b3b';b.fillRect(-1,-1,2,5);b.fillRect(-3,1,6,1)}b.strokeStyle='rgba(30,30,30,.75)';b.lineWidth=1;const r=T*(h.alt>0?24:3);b.beginPath();for(let i=0;i<2;i++){const ang=r+i*Math.PI/2;b.moveTo(Math.cos(ang)*-16,Math.sin(ang)*-16);b.lineTo(Math.cos(ang)*16,Math.sin(ang)*16)}b.stroke();b.fillStyle=(T*4|0)%2?'#ff3030':'#ffffff';b.fillRect(-1,-3,2,1);b.restore()}}
/* ================= 건물 내부 (사건 현장·경찰서) ================= */
const INMAP={
 murder:{n:'원룸 (사건 현장)',m:['##############','#bb...t..kkkk#','#bb..tt......#','#l..........p#','#......V.....#','#..E.....E...#','#...........w#','#######X######'],
  hs:{V:['피해자 상태 확인','aid'],E:['증거 표시·사진 촬영','ev'],w:['창문·침입 흔적 확인','ev2']}},
 robbery:{n:'편의점 (사건 현장)',m:['##############','#SSSS..SSSS..#','#............#','#SSSS..SSSS..#','#............#','#cccccc..L...#','#..M..c..C...#','#######X######'],
  hs:{C:['점원 상태 확인·진정','aid'],L:['계산대 지문 보존','line'],M:['매장 CCTV 확인','cctv']}},
 domestic:{n:'가정집 (사건 현장)',m:['##############','#ss...#..K.bb#','#ss...#.....b#','#.....D......#','#..V.........#','#.......O..kk#','#p........t.k#','#######X######'],
  hs:{V:['피해자 분리·부상 확인','sep'],O:['가해자 체포','arr'],K:['아이 방 — 아동 안전 확인','kid']}},
 drug:{n:'클럽 화장실 앞 (사건 현장)',m:['############','#..........#','#.LL..LL...#','#..........#','#....P.....#','#.ssssss...#','#####X######'],hs:{P:['대상자 의식 확인','safe'],L:['소지품 확인 (동의)','ask']}},
 gang:{n:'흑룡파 사무실 (작전 중)',m:['################','#l.ff..#..ZlBB.#','#..g...D...Y...#','#.uu..m#.m.....#','#.uu...#########','#......m.....p.#','#m...m......m..#','#######X########'],
  hs:{m:['조직원 검거','gm'],Y:['두목 검거','gy'],Z:['금고 — 범죄수익 압수','gz'],B:['장부·대포폰 압수','gb'],u:['도박 증거 압수','gu']}},
 prison:{n:'무무 구치소',m:['################################', '#bo#bo#bo#bo#bo#bo#bo..#MMMMMMM#', '#..#..#..#..#..#..#....#.......#', '#c+#c+#c+#c+#c+#c+#c+..D.dd.dd.#', '#..............G.......#.......#', '#..G...................####D####', '#+c#+c#+c#+c#+c#+c#+c..#F.e.l.p#', '#..#..#..#..#..#..#....D.......#', '#bo#bo#bo#bo#bo#bo#bo..#.dd..Q.#', '#####################D#####D####', '#............#.........#.......#', '#.hhhhhhhhh..#.m.m.m.m.#b.b.b..#', '#.ttttttttt..D.........D.......#', '#.hhhhhhhhh..#.m.m.m.m.#.....e.#', '#............#.........#.......#', '#.p.v.Q....p.#F.l.l.p..#F.Q..p.#', '########D###########D#######D###', '#......H.........#.......#lllll#', '#................#nnnnnnn#.....#', '#................D.......Dt.t.t#', '#.j.j.j..........#.......#.....#', '#.........j.j....#hhhhhhh#h.h.h#', '#..............p.#.......#.....#', '#####################X##########'],
  hs:{c:['수용실 — 수용자 확인','inm'],M:['중앙통제실 — CCTV·수용자 명부','roll'],n:['접견실','visit'],m:['작업장 — 직업훈련','work'],H:['운동장','yard'],e:['교도관·의무관 책상','desk']},
  floors:[[1,1,22,8,'conc'],[24,1,30,4,'tile'],[24,6,30,8,'wood'],[1,10,12,15,'check'],[14,10,22,15,'conc'],[24,10,30,15,'white'],[1,17,16,22,'yard'],[18,17,24,22,'tile'],[26,17,30,22,'wood']],
  zones:[[11,4,'수용동 A'],[27,2,'중앙통제실'],[27,7,'교도관 사무실'],[6,10,'식당'],[18,10,'작업장'],[27,10,'의무실'],[9,19,'운동장'],[21,17,'접견실'],[28,18,'도서실']]},
 station2:{n:'무무 경찰서 2층',m:['##############################', '#GG.lll.Yp#....#p..WWW....l.p#', '#.........#.e..#.............#', '#..JJ.....#....#.hhhhhhhhh...#', '#.........D....D.NNNNNNNNN...#', '#.fff.....#....#.hhhhhhhhh...#', '#..g....p.#FQp.#.............#', '#.........#....#.............#', '#####D#######D######D#####D###', '#W.l..F.F...#l.W..F..p#p.W.lp#', '#.dd.dd.dd..#.dd.dd...#.dd...#', '#...........#.........#......#', '#p.........Q#p........#fff.gp#', '#####D########D##########D####', '#KKKK.KKKK.#vqQ..#p.W........#', '#..........#.....#...........#', '#.dd.dd.dd.D.gg..D......U....#', '#..........#.....#...........#', '#p........p#p....#p.........p#', '##############################'],
  hs:{J:['서장실 — 서장 보고','chief'],N:['대회의실 — 치안 회의','brief'],K:['사이버수사팀 — 서버·디지털 포렌식','cyber'],U:['계단·엘리베이터','stairs'],W:['게시판','board']},
  floors:[[1,1,9,7,'carpetR'],[11,1,14,7,'wood'],[16,1,28,7,'carpet'],[1,9,11,12,'wood'],[13,9,21,12,'wood'],[23,9,28,12,'carpet'],[1,14,10,18,'tile'],[12,14,16,18,'check'],[18,14,28,18,'check']],
  zones:[[4,7,'서장실'],[12,7,'부속실'],[21,7,'대회의실'],[6,11,'경무과'],[17,11,'수사과'],[25,11,'여성청소년과'],[5,17,'사이버수사팀'],[13,17,'탕비실']]},
 stationb1:{n:'무무 경찰서 지하 1층',m:['##############################', '#..................#llZZZZll.#', '#.V..V..V..V..V....#.........#', '#..................#.e..F....#', '#...o...........o..D.........#', '#.V..V..V..V..V....#Z.....p.Z#', '#..................#.........#', '#...o.....o.....o..###########', '#..................#xxxxxxxxx#', '#.V..V..V..V..V....#.........#', '#..................#.........#', '#..................D.........#', '#.V..V..V..V..V....#rrrrrrrrr#', '#................U.#.........#', '#..................#p..E.....#', '#########X####################'],
  hs:{Z:['증거물 보관실 — 압수물 관리','evid'],r:['실내 사격장 — 사격 훈련','range'],U:['계단·엘리베이터','stairs'],V:['순찰차','pcar'],E:['탄약고 — 실탄 불출 기록','ammo']},
  floors:[[1,1,18,14,'park'],[20,1,28,6,'tile'],[20,8,28,14,'conc']],
  zones:[[8,7,'지하 주차장'],[24,4,'증거물 보관실'],[24,10,'실내 사격장']]},
 station:{n:'무무 경찰서 1층',m:['##############################', '#MMMMMM.P.l#W.lll.FF#....#...#', '#..........#........#.tt.#tt.#', '#.dd.dd.dd.#.dd.dd..#.I..#.I.#', '#..........D........D....#...#', '#.dd.dd.dd.#.dd.dd..#....#...#', '#..........#........#p...#..p#', '#p...Q....p#p......p#....#...#', '#####D#########D######D####D##', '#W.l..F.....#e.F.............#', '#.dd.dd.dd..D....#cc#cc#cc#cc#', '#...........#....#..#..#..#..#', '#.p.......Q.#p...#..#..#..#..#', '#####D########D###############', '#v.RRRR..k..p..Q.#AAA.E#.fff.#', '#................#.....#.g...#', '#.hhhh.hhhh......D.....D.....#', '#..............U.#.....#v..T.#', '#p...............#LLLL.#....p#', '#########X####################'],
  hs:{P:['상황판 — 무전·신고 현황','radio'],R:['민원 창구','desk'],I:['조사실','intg'],c:['유치장','cell'],E:['장비실 — 장비 보급','gear'],A:['무기고 — 총기·테이저 불출','gear'],T:['훈련장 문','train'],k:['번호표 발급기','kiosk'],M:['112 종합상황실 — CCTV·지령','radio'],U:['계단·엘리베이터','stairs']},
  floors:[[1,1,19,7,'wood'],[1,9,11,12,'wood'],[13,9,28,12,'conc'],[1,14,16,18,'check'],[18,14,22,18,'conc'],[24,14,28,18,'carpet']],
  zones:[[4,6,'112 종합상황실'],[15,6,'형사과'],[22,6,'조사실 1'],[27,5,'조사실 2'],[6,11,'교통조사계'],[22,9,'유치장'],[8,15,'민원실'],[19,17,'장비실·무기고'],[25,17,'휴게실']]}};


/* ---------- 지붕 디테일 텍스처 (건물마다 1회 생성) ---------- */
const RTX=new Map();
function mute(c,a){const n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b2=n&255,m=(r+g+b2)/3;return '#'+[r,g,b2].map(v=>Math.round(v+(m-v)*a).toString(16).padStart(2,'0')).join('')}
function roofTex(o){let t=RTX.get(o);if(t)return t;const S2x=2,W=Math.max(4,o.w*S2x),H=Math.max(4,o.h*S2x);t=document.createElement('canvas');t.width=W;t.height=H;const g=t.getContext('2d');let sd=o.seed*1e6|0;const rn=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff};
 const base=mute(o.roof,o.kind==='house'||o.kind==='police'||o.kind==='fire'||o.kind==='academy'?.1:o.kind==='night'?.5:.35);
 if(o.kind==='house'){g.fillStyle=base;g.fillRect(0,0,W,H);const mid=H/2|0;
  for(let y=0;y<H;y+=4){g.fillStyle=sh(base,y<mid?.12:-.16);g.fillRect(0,y,W,1);for(let x=(y/4%2)*4;x<W;x+=8){g.fillStyle=sh(base,y<mid?-.05:-.28);g.fillRect(x,y,1,4)}}
  g.fillStyle=sh(base,y=>0,.0);g.fillStyle=sh(base,.3);g.fillRect(0,mid-1,W,2);g.fillStyle=sh(base,-.4);g.fillRect(0,mid+1,W,1);
  g.fillStyle=sh(base,-.35);g.fillRect(0,0,W,1);g.fillRect(0,H-1,W,1);
  if(rn()<.7){const cx=4+rn()*(W-14)|0,cy=rn()<.5?4:mid+4;g.fillStyle='rgba(0,0,0,.35)';g.fillRect(cx+2,cy+2,6,6);g.fillStyle='#8a5a44';g.fillRect(cx,cy,6,6);g.fillStyle='#5a3a2c';g.fillRect(cx+1,cy+1,4,2)}
  if(rn()<.35){const px=W-22,py=mid+3;g.fillStyle='#1d2a4a';g.fillRect(px,py,18,H-mid-6);g.fillStyle='#4a6aa8';for(let x=px+1;x<px+18;x+=4)for(let y=py+1;y<H-4;y+=4)g.fillRect(x,y,3,3)}
  return RTX.set(o,t),t}
 g.fillStyle=base;g.fillRect(0,0,W,H);
 for(let i=0;i<W*H/14;i++){g.fillStyle=rn()<.5?sh(base,.08):sh(base,-.1);g.fillRect(rn()*W|0,rn()*H|0,1,1)}
 for(let x=0;x<W;x+=24){g.fillStyle=sh(base,-.07);g.fillRect(x,0,1,H)}
 g.fillStyle=sh(base,.32);g.fillRect(0,0,W,3);g.fillRect(0,0,3,H);g.fillStyle=sh(base,.18);g.fillRect(W-3,0,3,H);g.fillRect(0,H-3,W,3);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(3,3,W-6,2);g.fillRect(3,3,2,H-6);
 const busy=[];const place=(w,h)=>{for(let k=0;k<20;k++){const x=6+rn()*(W-w-12)|0,y=6+rn()*(H-h-12)|0;if(busy.every(b=>x+w+3<b[0]||x>b[0]+b[2]+3||y+h+3<b[1]||y>b[1]+b[3]+3)){busy.push([x,y,w,h]);return [x,y]}}return null};
 const sky=['dept','term','school','bank','academy','hospital'].includes(o.kind);
 if(sky&&W>40){const n=Math.max(1,(W/40|0));for(let i=0;i<n;i++){const p=place(28,14);if(!p)break;const [x,y]=p;g.fillStyle='#22324a';g.fillRect(x,y,28,14);g.fillStyle='#5f8ac0';for(let k=0;k<4;k++)g.fillRect(x+1+k*7,y+1,6,12);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(x+2,y+2,3,10)}}
 if(o.kind==='factory'||o.kind==='school'||(o.kind==='tower'&&rn()<.3)){const p=place(Math.min(40,W-16),16);if(p){const [x,y]=p,w=Math.min(40,W-16);g.fillStyle='#1b2338';g.fillRect(x,y,w,16);g.fillStyle='#3a5aa0';for(let k=0;k<w-1;k+=5)for(let j=0;j<15;j+=5)g.fillRect(x+1+k,y+1+j,4,4)}}
 const nh=2+(rn()*3|0)+(W*H>6000?2:0);for(let i=0;i<nh;i++){const p=place(10,8);if(!p)break;const [x,y]=p;g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+2,y+2,10,8);g.fillStyle='#c4c8cf';g.fillRect(x,y,10,8);g.fillStyle='#8e939c';g.fillRect(x,y+6,10,2);g.fillStyle='#3a3e46';g.beginPath();g.arc(x+5,y+3.5,2.6,0,6.3);g.fill();g.fillStyle='#9aa0a8';g.fillRect(x+4,y+3,2,1)}
 if(o.H>=3&&W>30){const p=place(12,12);if(p){const [x,y]=p;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(x+8,y+8,6,0,6.3);g.fill();g.fillStyle='#d9dde3';g.beginPath();g.arc(x+6,y+6,6,0,6.3);g.fill();g.fillStyle='#aab0b8';g.beginPath();g.arc(x+6,y+6,3,0,6.3);g.fill()}}
 if(o.H>=3&&W>34){const p=place(14,10);if(p){const [x,y]=p;g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+3,y+3,14,10);g.fillStyle=sh(base,.25);g.fillRect(x,y,14,10);g.fillStyle=sh(base,-.25);g.fillRect(x,y+8,14,2);g.fillStyle='#4a3a2a';g.fillRect(x+9,y+3,4,5)}}
 for(let i=0;i<3;i++){const p=place(3,3);if(p){g.fillStyle='#6a6f78';g.beginPath();g.arc(p[0]+1.5,p[1]+1.5,1.5,0,6.3);g.fill()}}
 if(o.kind===''&&rn()<.25||o.kind==='night'&&rn()<.3){const p=place(22,14);if(p){const [x,y]=p;g.fillStyle='#5a4a32';g.fillRect(x,y,22,14);g.fillStyle='#3f8a4a';for(let k=0;k<6;k++){g.beginPath();g.arc(x+4+(k%3)*7,y+4+(k/3|0)*6,3,0,6.3);g.fill()}}}
 RTX.set(o,t);return t}
/* ---------- 실내 확장: 통로·방·문을 넓힘 ---------- */
function widenMap(D){if(D.ux)return;const m=D.m,H=m.length,W=m[0].length,wallR=y=>[...m[y]].filter(c=>c==='#').length>W*.5,wallC=x=>m.filter(r=>r[x]==='#').length>H*.5;
 const hasDR=y=>{for(let x=0;x<W;x++)if(m[y][x]==='D'&&wallC(x))return true;return false},hasDC=x=>{for(let y=0;y<H;y++)if(m[y][x]==='D'&&wallR(y))return true;return false};
 const aisR=y=>/^[#.D]+$/.test(m[y]),aisC=x=>m.every(r=>'#.D'.includes(r[x]));
 const cr=[],cc=[];for(let y=1;y<H-1;y++)cr[y]=!wallR(y)&&(y%2===0||hasDR(y)||aisR(y));for(let x=1;x<W-1;x++)cc[x]=!D.noCol&&!wallC(x)&&(x%2===0||hasDC(x)||aisC(x));
 const rows=[],uy=[];for(let y=0;y<H;y++){rows.push(m[y]);uy.push(y);if(cr[y]){let r='';for(let x=0;x<W;x++){const c=m[y][x];r+=c==='#'||c==='D'||c==='+'?c:c==='c'?'c':(wallC(x)&&c!=='.'&&(m[y+1]||'')[x]==='#')?'#':(y+1<H&&m[y+1][x]===c&&c!=='.')?c:'.'}rows.push(r);uy.push(y)}}
 const out=rows.map(()=>''),ux=[];for(let x=0;x<W;x++){ux.push(x);if(cc[x])ux.push(x)}
 rows.forEach((r,yi)=>{let o='';for(let x=0;x<W;x++){const c=r[x];o+=c;if(cc[x]){const wr=[...r].filter(q=>q==='#').length>W*.5;o+=c==='#'||c==='D'?c:(c==='c'||c==='+')?'c':wr?'#':(x+1<W&&r[x+1]===c&&c!=='.')?c:'.'}}out[yi]=o});
 const nyF=y=>uy.indexOf(y),nyL=y=>uy.lastIndexOf(y),nxF=x=>ux.indexOf(x),nxL=x=>ux.lastIndexOf(x);
 if(D.floors)D.floors=D.floors.map(([a,b2,c2,d,t])=>[nxF(a),nyF(b2),nxL(c2),nyL(d),t]);if(D.zones)D.zones=D.zones.map(([a,b2,t])=>[(nxF(a)+nxL(a))/2|0,nyF(b2),t]);
 D.m=out;D.ux=ux;D.uy=uy}
INMAP.prison.noCol=1;for(const k of ['station','station2','stationb1','murder','robbery','domestic','drug','prison'])widenMap(INMAP[k]);
for(const k of ['station','station2','stationb1','prison']){const D=INMAP[k],u1=D.ux,v1=D.uy;D.ux=null;D.uy=null;widenMap(D);D.ux=D.ux.map(x=>u1[x]);D.uy=D.uy.map(y=>v1[y])}
const PUB={bank:{dc:'B'},hosp:{dc:'M'},school:{dc:'K'},conv:{dc:'C'},dept:{dc:'D'},night:{dc:'N'},apt:{dc:'H'},subway:{dc:'S'},rail:{dc:'V'},air:{dc:'A'},fire:{dc:'F'},tour:{dc:'T'},ware:{dc:'I'},phosp:{dc:'Q'}};
INMAP.bank={n:"무무은행 영업점",pub:1,m:["########################", "#K.K.K....#..A..A..A..p#", "#.........D...........Q#", "#.........#............#", "#####D#####..h.h.h.h...#", "#..........h.h.h.h.....#", "#..nnnnnnnnnnnnnnnn....#", "#......................#", "#p.h.h.h.......h.h.h..p#", "#......................#", "###########X############"],hs:{"n": ["창구 직원과 대화", "t_bank"], "A": ["ATM 앞 어르신 — 보이스피싱 예방 안내", "t_atm"], "K": ["금고·비상벨 방범 점검", "t_vault"]}};
INMAP.hosp={n:"무무 대학병원 응급실",pub:1,m:["##########################", "#b.b.b.b.b.#..b.b.b.b.b..#", "#..........D.............#", "#..........#.............#", "#####D######.....q.q.....#", "#........................#", "#.nnnnnn.........h.h.h.h.#", "#........................#", "#v.Q..p.....h.h.h.h......#", "#........................#", "############X#############"],hs:{"n": ["응급실 접수처 — 주취 난동 대응 협의", "t_er"], "b": ["환자 상태 확인·진술", "t_pat"], "q": ["당직 의사와 대화", "t_doc"]}};
INMAP.school={n:"무무 초등학교 교무실",pub:1,m:["########################", "#llll..q.q.q.q..#lllll.#", "#...............D......#", "#..q.q.q.q......#..tt..#", "#...............#..tt..#", "#######D#########......#", "#......................#", "#p.h.h.h.h.......h.h..p#", "#......................#", "###########X############"],hs:{"q": ["선생님 상담 (학교전담경찰관)", "t_spo"], "l": ["학교폭력 예방 게시판 확인", "t_post"], "t": ["학생들과 안전 교육", "t_kid"]}};
INMAP.conv={n:"무무마트 편의점",pub:1,m:["####################", "#SSSS..SSSS..vv..M.#", "#..................#", "#SSSS..SSSS..SSSS..#", "#..................#", "#SSSS..SSSS........#", "#..............L...#", "#cccccccccc..C.....#", "#..................#", "#########X##########"],hs:{"L": ["점원과 대화 — 진상 손님·주취자 대응 요령", "t_clerk"], "M": ["CCTV·비상벨 점검", "t_cctv"]}};
INMAP.dept={n:"무무백화점 1층",pub:1,m:["##########################", "#ZZZ..ZZZ..ZZZ..SSS..SSS.#", "#........................#", "#ZZZ..ZZZ..ZZZ..SSS..SSS.#", "#........................#", "#..p.....f.f.f.f.....p...#", "#........................#", "#SSS..SSS....Q....nnnnn..#", "#........................#", "############X#############"],hs:{"Z": ["보석 매장 방범 점검", "t_jewel"], "f": ["쇼핑객과 대화", "t_shopper"], "n": ["안내데스크 — 미아 보호 협조", "t_info"]}};
INMAP.rest={n:"무무 분식 (식당)",pub:1,food:'rest',m:["######################", "#1111.22222.kk..ooo.p#", "#....................#", "#cccccccc3cccccc.....#", "#....................#", "#.747..747..747..747.#", "#....................#", "#.747..747..747..747.#", "#p..................p#", "##########X###########"],hs:{"3":["사장님과 대화 — 무전취식·주취 손님 대응","t_rowner"],"1":["메뉴판 보기 — 가격 표시 확인","t_menu"],"4":["식사 중인 손님과 대화","t_diner"],"2":["주방 안전 점검 — 가스·소화기","t_kitchen"]}};
INMAP.cafe={n:"카페 무무",pub:1,food:'cafe',m:["####################", "#11111.66.kk.oo...p#", "#..................#", "#55553cccc.........#", "#..................#", "#.747..747..747.p..#", "#..................#", "#.747..747..ss..74.#", "#p.................#", "#########X##########"],hs:{"3":["바리스타와 대화 — 영업 마감 방범 안내","t_barista"],"5":["디저트 진열장 구경","t_cake"],"4":["노트북 두고 자리 비운 손님 — 도난 예방 안내","t_laptop"],"1":["메뉴판 보기","t_menu2"]}};
const FOODORD={rest:['떡볶이 1인분이요!','김밥 두 줄 주세요','라면 하나요~','순대 반 접시요','어묵 국물 주세요'],cafe:['아이스 아메리카노요!','라떼 한 잔이요','딸기 케이크 하나요','바닐라 라떼 주세요','크루아상도 주세요']};
const DISH={rest:['🍜','🍙','🍢','🥘','🍲'],cafe:['☕','🍰','🧁','🥐','🍵']};
const YUM=['음~ 맛있다!','여기 진짜 맛집이네','배불러~','역시 이 맛이야','사진 찍어야지 📸'];
function pubKindOf(b){const k=PUBK[b.d];if(k!=='conv')return k;const h=((b.x*7+b.y*13)>>4)%3;return h===0?'conv':h===1?'rest':'cafe'}
INMAP.night={n:"무무 호프·바",pub:1,m:["########################", "#cccccccccc....sss..sss#", "#..................t...#", "#..t...t...t...........#", "#.................sss..#", "#..t...t...t......t....#", "#......................#", "#v.p..........p.....oo.#", "###########X############"],hs:{"c": ["사장과 대화 — 청소년 출입·주류 판매 확인", "t_barown"], "t": ["손님 다툼 중재", "t_fight"], "s": ["취한 손님 귀가 안내", "t_drunk"]}};
INMAP.apt={n:"무무 아파트 관리사무소",pub:1,m:["######################", "#l.l.l.....q.q...F.F.#", "#....................#", "#..f.f.f.....q.......#", "#....................#", "#p..........M..M....p#", "#....................#", "##########X###########"],hs:{"q": ["경비원·관리소장과 대화", "t_guard"], "M": ["아파트 CCTV 확인", "t_aptcam"], "f": ["주민과 대화 — 층간소음·택배 도난", "t_resident"]}};
INMAP.subway={n:"무무역 대합실",pub:1,m:["##########################", "#AAAA.......nnnn.....vvv.#", "#........................#", "#.h.h.h.h........h.h.h.h.#", "#........................#", "#..rrrr..........rrrr....#", "#........................#", "#p....h.h.h......h.h....p#", "#........................#", "############X#############"],hs:{"n": ["역무원과 대화 — 불법촬영·소매치기 제보", "t_station"], "A": ["승차권 발매기 주변 소매치기 경계", "t_pick"], "r": ["개찰구 부정승차 계도", "t_gate"]}};
INMAP.rail={n:'무무역 맞이방 (기차·지하철)',pub:1,m:INMAP.subway.m.slice(),hs:INMAP.subway.hs};
INMAP.air={n:"무무 국제공항 출국장",pub:1,m:["############################", "#nnnn..nnnn..nnnn..nnnn....#", "#..........................#", "#..........................#", "#.h.h.h.h.h.......KK...KK..#", "#..........................#", "#.h.h.h.h.h.......KK...KK..#", "#..........................#", "#p...v....p.......Q.......p#", "#############X##############"],hs:{"n": ["항공사 카운터 — 수상한 수하물 제보", "t_air"], "K": ["보안검색대 협조 — 위험물 확인", "t_sec"], "h": ["여행객 안내·분실물", "t_trav"]}};
INMAP.fire={n:"119 안전센터",pub:1,m:["########################", "#MMMMMM.....q.q.q...ll.#", "#......................#", "#..f.f.f.......q.q.....#", "#......................#", "#p...........Q........p#", "###########X############"],hs:{"q": ["소방관과 합동 대응 협의", "t_fire"], "M": ["방화복·장비 확인", "t_gear"]}};
INMAP.tour={n:"관광안내소 카페",pub:1,m:["######################", "#nnnnn......llll...p.#", "#....................#", "#..t...t...t...t.....#", "#....................#", "#..t...t...t...t.....#", "#p..................p#", "##########X###########"],hs:{"n": ["안내소 직원 — 바가지 요금·분실물 민원", "t_tour"], "t": ["관광객과 대화", "t_trav"]}};
INMAP.ware={n:"공단 물류창고",pub:1,m:["##########################", "#rrrrrr..rrrrrr..rrrrrr..#", "#........................#", "#rrrrrr..rrrrrr..rrrrrr..#", "#........................#", "#..KKK.......KKK.....q...#", "#........................#", "#rrrrrr..rrrrrr........p.#", "############X#############"],hs:{"q": ["창고 관리인과 대화", "t_ware"], "K": ["지게차·기계 안전 점검", "t_mach"], "r": ["적재물 도난·장물 확인", "t_goods"]}};
INMAP.phosp={n:"무무 경찰병원 병동",pub:1,m:["######################", "#b.b.b.b.#..b.b.b.b..#", "#........D...........#", "#........#...........#", "#####D####..q.q......#", "#....................#", "#.nnnn........h.h.h..#", "#p..v.Q.............p#", "##########X###########"],hs:{"b": ["부상 동료 경찰관 위문", "t_ward"], "q": ["경찰병원 의료진과 대화", "t_doc"], "n": ["간호사실", "t_nurse"]}};
INMAP.station3={n:'무무 경찰서 3층 — 112 종합상황실',m:["############################################", "#MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM....p.#", "#..........................................#", "#.qqqq..qqqq..qqqq..qqqq..qqqq..qqqq......##", "#.hhhh..hhhh..hhhh..hhhh..hhhh..hhhh......##", "#..........................................#", "#.qqqq..qqqq..qqqq..qqqq..qqqq..qqqq......##", "#.hhhh..hhhh..hhhh..hhhh..hhhh..hhhh......##", "#..........................................#", "#.qqqq..qqqq..qqqq..qqqq..qqqq..qqqq......##", "#.hhhh..hhhh..hhhh..hhhh..hhhh..hhhh......##", "#..........................................#", "#..KKKK..KKKK........YY.........ff.g......##", "#....................h.....................#", "#p..Q.........v...................U......p##", "############################################"],hs:{M:['대형 상황판 — CCTV 통합관제','cctv'],q:['상황 요원 — 112 신고 접수 현황','sitcall'],Y:['상황실장 — 근무 보고','sitchief'],K:['통합 서버 — CCTV 영상 저장','server'],U:['계단·엘리베이터','stairs']},floors:[[1,1,42,14,'carpet']],zones:[[21,2,'112 종합상황실'],[6,12,'서버실'],[21,12,'상황실장']]};
const PUBFILL={bank:'h',hosp:'b',school:'q',conv:'S',dept:'Z',night:'t',apt:'f',subway:'h',rail:'h',air:'h',fire:'q',tour:'t',ware:'r',phosp:'b'};
for(const k of Object.keys(PUB)){const D=INMAP[k];for(let pass=0;pass<2;pass++){D.ux=null;D.uy=null;widenMap(D)}
 const m=D.m.map(r=>[...r]),H=m.length,W=m[0].length,at=(x,y)=>y<0||y>=H||x<0||x>=W?'#':m[y][x];let sd=k.length*977;const rnd2=()=>((sd=(sd*16807)%2147483647)/2147483647);
 const nearDoor=(x,y)=>{for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const c=at(x+i,y+j);if(c==='D'||c==='X')return true}return false};
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(m[y][x]!=='.'||nearDoor(x,y))continue;let open=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(at(x+i,y+j)==='.')open++;
  const wallN=at(x,y-1)==='#'||at(x-1,y)==='#'||at(x+1,y)==='#';
  if(wallN&&open>=5&&rnd2()<.1)m[y][x]=rnd2()<.6?'p':(rnd2()<.5?'v':'Q');
  else if(open===9&&x%7===3&&y%6===3){let ok=true;for(let j=-2;j<=2&&ok;j++)for(let i=-2;i<=2;i++)if(at(x+i,y+j)!=='.'){ok=false;break}if(ok){const f=PUBFILL[k];m[y][x]=f;if(f!=='b'&&at(x+1,y)==='.')m[y][x+1]=f}}}
 D.m=m.map(r=>r.join(''))}
for(const k of ['murder','robbery','domestic','drug']){const D=INMAP[k],u1=D.ux,v1=D.uy;D.ux=null;D.uy=null;widenMap(D);D.ux=D.ux.map(x=>u1[x]);D.uy=D.uy.map(y=>v1[y])}
for(const k of ['station','station2','stationb1','station3','prison','murder','robbery','domestic','drug']){const D=INMAP[k];if(!D)continue;const u1=D.ux,v1=D.uy,nc=D.noCol;if(k==='prison')D.noCol=0;D.ux=null;D.uy=null;widenMap(D);D.noCol=nc;if(u1){D.ux=D.ux.map(x=>u1[x]);D.uy=D.uy.map(y=>v1[y])}}
for(const k of Object.keys(PUB)){const D=INMAP[k];D.ux=null;D.uy=null;widenMap(D)}
/* fill widened interiors: furniture clusters with aisles, wall props; keeps every hotspot reachable */
(function(){
 const DEF={station:'d',station2:'d',stationb1:'V',station3:'q',prison:'h',murder:'t',robbery:'S',domestic:'t',drug:'s',gang:'f'};
 const WALLP={station:'pFlQ',station2:'pFlQ',stationb1:'pl',station3:'pFQ',prison:'pQ'};
 for(const k of Object.keys(INMAP)){const D=INMAP[k];if(!D||!D.m)continue;const m=D.m.map(r=>[...r]),H=m.length,W=m[0].length,hs=D.hs||{};
  const at=(x,y)=>y<0||y>=H||x<0||x>=W?'#':m[y][x],walk=c=>c==='.'||c==='D'||c==='X'||c==='+'||c==='U'||c==='H';
  const ent=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(m[y][x]==='X'||m[y][x]==='U')ent.push([x,y]);if(!ent.length)continue;
  const reach=()=>{const v=new Uint8Array(W*H),q=[...ent];ent.forEach(([x,y])=>v[y*W+x]=1);while(q.length){const [x,y]=q.pop();for(const [a,b2] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b2;if(nx<0||ny<0||nx>=W||ny>=H||v[ny*W+nx]||!walk(m[ny][nx]))continue;v[ny*W+nx]=1;q.push([nx,ny])}}
   let n=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=m[y][x];if(hs[c]||c==='U'){let ok=0;for(const [a,b2] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b2;if(nx>=0&&ny>=0&&nx<W&&ny<H&&v[ny*W+nx])ok=1}n+=ok}}return n};
  const base=reach(),orig=m.map(r=>r.slice()),st={c:0,w:0,rooms:0};
  const SOLx='#bktSscdevfglFQWpRonuZBMAhLkJGYNKqVxrUmHj',RV=new Uint8Array(W*H);{const q=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=m[y][x];if(c==='X'||c==='U'){RV[y*W+x]=1;q.push([x,y])}}while(q.length){const [x,y]=q.pop();for(const [a,b2] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b2;if(nx<0||ny<0||nx>=W||ny>=H||RV[ny*W+nx]||SOLx.includes(m[ny][nx]))continue;RV[ny*W+nx]=1;q.push([nx,ny])}}}
  const nearKey=(x,y,r)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const c=at(x+i,y+j);if(c==='D'||c==='X'||c==='+'||c==='U'||hs[c])return true}return false};
  // room id via flood fill on non-wall
  const rid=new Int32Array(W*H).fill(-1);let rooms=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(rid[y*W+x]>=0||m[y][x]==='#'||m[y][x]==='D'||m[y][x]==='X')continue;const id=rooms.length,cells=[],cnt={};const q=[[x,y]];rid[y*W+x]=id;
   while(q.length){const [cx,cy]=q.pop();cells.push([cx,cy]);const c=m[cy][cx];if(c!=='.'&&!hs[c]&&c!=='+'&&c!=='U')cnt[c]=(cnt[c]||0)+1;for(const [a,b2] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+a,ny=cy+b2;if(nx<0||ny<0||nx>=W||ny>=H||rid[ny*W+nx]>=0)continue;const cc=m[ny][nx];if(cc==='#'||cc==='D'||cc==='X')continue;rid[ny*W+nx]=id;q.push([nx,ny])}}
   rooms.push({cells,cnt})}
  let sd=k.length*7919+W;const rn=()=>((sd=(sd*16807)%2147483647)/2147483647);
  const pubF=typeof PUBFILL!=='undefined'?PUBFILL[k]:null;
  for(const R of rooms){if(R.cells.length<30)continue;const xs=R.cells.map(c=>c[0]),ys=R.cells.map(c=>c[1]),x0=Math.min(...xs),y0=Math.min(...ys);
   const dom=Object.entries(R.cnt).filter(([c])=>!'bocGHU+'.includes(c)||k!=='prison').sort((a,b2)=>b2[1]-a[1]).map(e=>e[0]).filter(c=>!hs[c]&&'dthfqSsbZrVKNlnFgemj'.includes(c));
   const fc=dom[0]||pubF||DEF[k]||'t',pair='dtqSZrKNhsf'.includes(fc);
   // clusters on a grid with 2-tile aisles
   for(const [x,y] of R.cells){if(!RV[y*W+x])continue;if((x-x0)%4!==1||(y-y0)%4!==1)continue;let ok=true;for(let j=-1;j<=2&&ok;j++)for(let i=-1;i<=2;i++){if(at(x+i,y+j)!=='.'){ok=false;break}}if(!ok||nearKey(x,y,2))continue;
    m[y][x]=fc;if(pair){m[y][x+1]=fc;if('dtqSZrKN'.includes(fc)&&rn()<.7){m[y+1][x]=fc;m[y+1][x+1]=fc}}st.c++}
   // islands: planters, water coolers, columns in big open spaces
   for(const [x,y] of R.cells){if(!RV[y*W+x])continue;if((x-x0)%4!==3||(y-y0)%4!==3)continue;let ok=true;for(let j=-1;j<=1&&ok;j++)for(let i=-1;i<=1;i++){if(at(x+i,y+j)!=='.'){ok=false;break}}if(!ok||nearKey(x,y,2)||rn()>.55)continue;const pal=k.startsWith('station')?'ppQFZIl':D.pub?'ppQngIS':'ppQI',c=pal[(rn()*pal.length)|0];if(hs[c])continue;m[y][x]=c;st.i=(st.i||0)+1}
   // wall props
   const wp=WALLP[k]||(D.pub?'pvQlSn':'pQl');
   for(const [x,y] of R.cells){if(!RV[y*W+x])continue;if(m[y][x]!=='.'||nearKey(x,y,2)||rn()>.3)continue;const wN=at(x,y-1)==='#',wW=at(x-1,y)==='#',wE=at(x+1,y)==='#';if(!(wN||wW||wE))continue;let free=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(at(x+i,y+j)==='.')free++;if(free<5)continue;
    const c=wp[(rn()*wp.length)|0];if(hs[c])continue;m[y][x]=c;st.w++}}
  if(reach()<base){for(let y=0;y<H;y++)m[y]=orig[y];st.rev=1}(window.__fill=window.__fill||{})[k]=[st.c,st.w,rooms.length,rooms.filter(r=>r.cells.length>=30).length];
  D.m=m.map(r=>r.join(''))}
})();
/* repair: clear blocked entrances and carve aisles so every floor area and hotspot is reachable */
(function(){const SOL='#bktSscdevfglFQWpRonuZBMAhLkJGYNKqVxrUmHj',DIR=[[1,0],[-1,0],[0,1],[0,-1]];
 for(const k of Object.keys(INMAP)){const D=INMAP[k];if(!D||!D.m)continue;const m=D.m.map(r=>[...r]),H=m.length,W=m[0].length,hs=D.hs||{},ok=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
  const fixed=c=>c==='#'||c==='X'||c==='D'||c==='U'||c==='+'||!!hs[c];
  // collapse duplicated cell-bar rows (keep the row facing the corridor)
  if(hs.c)for(let y=0;y<H-1;y++)for(let x=0;x<W;x++){const c=m[y][x],d=m[y+1][x];if((c==='c'||c==='+')&&(d==='c'||d==='+'))m[y][x]='.'}
  // entrances: clear a 3x2 vestibule inside each X / stairs
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=m[y][x];if(c!=='X'&&c!=='U')continue;for(const [a,b] of DIR){const nx=x+a,ny=y+b;if(!ok(nx,ny)||m[ny][nx]==='#')continue;for(let d=0;d<2;d++)for(let s=-1;s<=1;s++){const px=x+a*(1+d)+(b?s:0),py=y+b*(1+d)+(a?s:0);if(ok(px,py)&&!fixed(m[py][px])&&SOL.includes(m[py][px]))m[py][px]='.'}}}
  for(let it=0;it<40;it++){const st=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=m[y][x];if(c==='X')st.push([x,y]);if(c==='U')for(const [a,b] of DIR){const nx=x+a,ny=y+b;if(ok(nx,ny)&&!SOL.includes(m[ny][nx]))st.push([nx,ny])}}if(!st.length)break;
   const v=new Uint8Array(W*H),q=[...st];st.forEach(([x,y])=>v[y*W+x]=1);while(q.length){const [x,y]=q.pop();for(const [a,b] of DIR){const nx=x+a,ny=y+b;if(!ok(nx,ny)||v[ny*W+nx]||SOL.includes(m[ny][nx]))continue;v[ny*W+nx]=1;q.push([nx,ny])}}
   const need=(x,y)=>{if(v[y*W+x])return false;const c=m[y][x];if(c==='#')return false;if(!SOL.includes(c))return true;if(hs[c]){for(const [a,b] of DIR){const nx=x+a,ny=y+b;if(ok(nx,ny)&&v[ny*W+nx])return false}const same=[];return !anyReach(c)}return false};
   const reachHS={};for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=m[y][x];if(!hs[c])continue;let r=!SOL.includes(c)&&v[y*W+x];for(const [a,b] of DIR){const nx=x+a,ny=y+b;if(ok(nx,ny)&&v[ny*W+nx])r=1}if(r)reachHS[c]=1}
   function anyReach(c){return !!reachHS[c]}
   // BFS from reachable set through furniture (not walls/hotspots) to nearest needy cell
   const prev=new Int32Array(W*H).fill(-2),Q=[];for(let i=0;i<W*H;i++)if(v[i]){prev[i]=-1;Q.push(i)}let hit=-1;
   for(let h=0;h<Q.length&&hit<0;h++){const i=Q[h],x=i%W,y=(i/W)|0;for(const [a,b] of DIR){const nx=x+a,ny=y+b;if(!ok(nx,ny))continue;const j=ny*W+nx;if(prev[j]!==-2)continue;const c=m[ny][nx];if(c==='#'||c==='D'&&false)continue;if(need(nx,ny)){prev[j]=i;hit=j;break}if(fixed(c))continue;prev[j]=i;Q.push(j)}}
   if(hit<0)break;let j=prev[hit];while(j>=0&&!v[j]){const x=j%W,y=(j/W)|0;if(SOL.includes(m[y][x])&&!fixed(m[y][x]))m[y][x]='.';j=prev[j]}}
  // furnish sealed holding cells (bed + toilet) if empty
  if(hs.c){const st=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(m[y][x]==='X'||m[y][x]==='U')st.push([x,y]);const v=new Uint8Array(W*H),q=[...st];st.forEach(([x,y])=>v[y*W+x]=1);while(q.length){const [x,y]=q.pop();for(const [a,b] of DIR){const nx=x+a,ny=y+b;if(!ok(nx,ny)||v[ny*W+nx]||SOL.includes(m[ny][nx]))continue;v[ny*W+nx]=1;q.push([nx,ny])}}
   const seen=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(v[y*W+x]||seen[y*W+x]||m[y][x]!=='.')continue;const cells=[],qq=[[x,y]];seen[y*W+x]=1;let has=false;while(qq.length){const [cx,cy]=qq.pop();cells.push([cx,cy]);for(const [a,b] of DIR){const nx=cx+a,ny=cy+b;if(!ok(nx,ny)||seen[ny*W+nx]||v[ny*W+nx])continue;const c=m[ny][nx];if(c==='b'||c==='o')has=true;if(c!=='.')continue;seen[ny*W+nx]=1;qq.push([nx,ny])}}
    if(has||cells.length<6)continue;let my=Math.min(...cells.map(c=>c[1]));if(ok(cells[0][0],my-1)&&cells.some(c=>c[1]===my&&ok(c[0],my-1)&&(m[my-1][c[0]]==='c'||m[my-1][c[0]]==='+')))my=Math.max(...cells.map(c=>c[1]));const row=cells.filter(c=>c[1]===my).sort((a,b)=>a[0]-b[0]);if(row.length>=3){m[my][row[0][0]]='b';m[my][row[0][0]+1]='b';m[my][row[row.length-1][0]]='o'}}}
  D.m=m.map(r=>r.join(''))}})();
const PUBK={bank:'bank',hosp:'hosp',school:'school',comm:'conv',dept:'dept',night:'night',home:'apt',subway:'subway',rail:'rail',airport:'air',fire:'fire',tour:'tour',ind:'ware',phosp:'phosp'};
const TALK={t_bank:[['창구 직원: "고액 현금 인출하시는 어르신이 계시면 바로 연락드릴게요."','창구 직원: "요즘 대출 사기 전화가 많대요."'],2],t_atm:[['어르신: "아들이 사고 났다고 돈 보내래서…" → 보이스피싱 확인, 송금 중단! 피해 예방','ATM 앞 고액 이체 어르신 — 사기 전화 확인 후 112 연계'],6],t_vault:[['비상벨 작동 정상, 청원경찰 근무 확인','금고실 CCTV 사각지대 1곳 보완 권고'],3],
 t_er:[['응급실 간호사: "취객이 난동 부리면 바로 비상벨 누를게요."','응급실 폭력 대응 매뉴얼 공유'],2],t_pat:[['교통사고 피해자 진술 청취 — 가해 차량 번호 일부 확인','환자: "도와주셔서 감사합니다."'],3],t_doc:[['의사: "폭행 피해 진단서 발급해 드릴게요."','의사: "부상 정도는 전치 2주입니다."'],2],
 t_spo:[['선생님: "요즘 사이버 따돌림이 걱정이에요." → 상담 연계','학교전담경찰관 정기 상담 완료'],4],t_post:[['117 학교폭력 신고 안내문 확인','예방 포스터 교체 요청'],1],t_kid:[['어린이들에게 교통안전·유괴 예방 교육 — "모르는 사람 따라가지 않기!"','아이들: "경찰관 아저씨 멋져요!"'],4],
 t_rowner:[['사장님: "가끔 돈 안 내고 도망가는 손님이 있어요." → 무전취식 신고 요령 안내','사장님: "밤에 취한 손님이 소란을 피워요." → 야간 순찰 강화 약속'],2],t_menu:[['메뉴판 가격 표시 확인 — 떡볶이 4,000원 · 김밥 3,500원','원산지 표시도 잘 되어 있네요 👍'],1],t_diner:[['손님: "여기 떡볶이 진짜 맛있어요! 경찰관님도 드셔 보세요"','손님: "어제 가게 앞에서 접촉사고 났었어요" → 제보 접수'],2],t_kitchen:[['가스 밸브·자동소화기 정상 작동 확인','주방 소화기 사용법 안내 — 사장님: "감사합니다!"'],2],t_barista:[['바리스타: "마감 시간에 혼자라 좀 무서워요." → 비상벨·순찰 안내','바리스타: "음료 드릴까요? 서비스예요~" → 마음만 받겠습니다'],2],t_cake:[['딸기 케이크, 초코 머핀, 크루아상… 맛있어 보인다 🍰','진열장 잠금 상태 확인'],1],t_laptop:[['자리 비운 손님께 "노트북·휴대폰 도난 주의" 안내 카드 전달','손님: "앗 감사합니다! 잠깐 화장실 다녀왔어요"'],2],t_menu2:[['메뉴판 확인 — 아메리카노 4,500원 · 케이크 6,000원','시즌 메뉴: 딸기 라떼 🍓'],1],
 t_clerk:[['점원: "새벽에 술 취한 손님이 자주 와요." → 순찰 강화 약속','점원: "비상벨은 계산대 아래 있어요."'],2],t_cctv:[['CCTV 4대 정상, 저장 기간 30일 확인','비상벨 112 연결 테스트 완료'],2],
 t_jewel:[['보석 매장 진열장 잠금·경보 점검 완료','매장 직원에게 강도 대응 요령 안내'],3],t_shopper:[['쇼핑객: "아이를 잃어버린 줄 알았는데 찾았어요!"','쇼핑객: "주차장에서 접촉사고 났는데요…" → 처리 안내'],2],t_info:[['미아 발생 시 안내방송·출입구 통제 공조 약속','분실물 3건 인수인계'],2],
 t_barown:[['신분증 확인 철저 당부 — 청소년 출입 0건','사장: "영업시간 지키고 있습니다."'],3],t_fight:[['시비 붙은 손님 둘 분리 후 화해 — 처벌 불원','다툼 중재 완료, 귀가 조치'],4],t_drunk:[['만취 손님 보호자 연락·귀가 조치','택시 태워 귀가 안내'],3],
 t_guard:[['경비원: "요즘 택배 도난이 잦아요." → 순찰 강화','관리소장: "주차장 CCTV 교체했어요."'],2],t_aptcam:[['택배 도난 장면 확보 — 용의자 인상착의 수배','CCTV 정상'],3],t_resident:[['층간소음 갈등 중재 — 이웃사이센터 안내','주민: "밤에 수상한 사람이 서성여요." → 순찰 요청 접수'],2],
 t_station:[['역무원: "화장실 불법촬영 의심 신고가 있었어요." → 탐지 점검','역무원: "소매치기 주의 방송 중입니다."'],3],t_pick:[['소매치기 용의자 감시 — 현장 계도','지갑 분실 승객 안내'],3],t_gate:[['부정승차 계도','개찰구 혼잡 질서 유지'],1],
 t_air:[['항공사 직원: "주인 없는 가방이 있어요." → 폭발물 처리반 확인, 단순 분실물','카운터 협조 체계 점검'],3],t_sec:[['보안검색대 — 반입 금지 흉기 적발 협조','보안 요원과 테러 대응 훈련 일정 협의'],3],t_trav:[['여행객 길 안내·분실 여권 신고 접수','외국인 관광객 1345 안내'],2],
 t_fire:[['소방관: "화재 현장 교통 통제 부탁드려요." → 합동 대응 협의','합동 훈련 일정 공유'],3],t_gear:[['방화복·호흡기 점검 확인','구조 장비 위치 숙지'],1],
 t_tour:[['바가지 요금 민원 2건 접수·시청 통보','분실 휴대폰 인계'],2],t_ware:[['관리인: "야간에 물건이 자꾸 없어져요." → 출입 기록 확인','창고 출입 통제 강화 권고'],2],t_mach:[['지게차 안전 점검','산업재해 예방 안내'],1],t_goods:[['출처 불명 적재물 — 장물 여부 확인, 이상 없음','도난 신고된 부품과 일련번호 대조'],3],
 t_ward:[['부상 동료: "빨리 복귀하겠습니다!"','부상 동료 위문 — 사기 진작'],3],t_nurse:[['간호사: "회복 경과 좋습니다."','면회 시간 안내'],1]};
const CLOOK=[{k:'cit',s:'#efc39f',h:'#3a2a1a',f:true,u:'#d06a8a',p:'#3a3a44'},{k:'cit',s:'#dba981',h:'#111',f:false,u:'#6a8a5a',p:'#2b3350'},{k:'cit',s:'#f7d6b8',h:'#5a3010',f:true,u:'#4a7ac0',p:'#2a2a30'},{k:'cit',s:'#c48b62',h:'#222',f:false,u:'#c0803a',p:'#3a3020'},{k:'cit',s:'#efc39f',h:'#8a6a4a',f:false,u:'#e8e2d0',p:'#4a4a55'},{k:'cit',s:'#f2cfae',h:'#111',f:true,u:'#9a4ac0',p:'#222'}];
function inEnter(kind,call,atU){const D=INMAP[kind];if(!D)return;const m=D.m;let sx=0,sy=0;m.forEach((r,y)=>{const i=r.indexOf(atU?'U':'X');if(i>=0){sx=i;sy=y}});if(atU)sy+=0,sx+=-1+2;
 if(AP.on)apStop();const prevRet=atU&&FS.inside?FS.inside.ret:null;FS.inside={kind,call,D,ret:prevRet||[PL.x,PL.y],W:m[0].length,H:m.length,tgt:null,ev:{}};PL.x=sx*16+8;PL.y=(atU?sy:sy-1)*16+8;PL.ang=0;M.sfx('door');ftoast(`${D.n} — 들어왔습니다`,'good')}
function inExit(){const I=FS.inside;if(!I)return;PL.x=I.ret[0];PL.y=I.ret[1];FS.inside=null;M.sfx('door');ftoast('밖으로 나왔습니다')}
function inSolid(x,y){const I=FS.inside,tx=Math.floor(x/16),ty=Math.floor(y/16);if(tx<0||ty<0||tx>=I.W||ty>=I.H)return true;return '#bktSscdevfglFQWpRonuZBMAhLkJGYNKqVxrUmHj'.includes(I.D.m[ty][tx])}
function inHot(){const I=FS.inside;let best=null,bd=22;I.D.m.forEach((r,y)=>{for(let x=0;x<r.length;x++){const c=r[x];if(!I.D.hs[c]&&c!=='X')continue;const d=Math.hypot(x*16+8-PL.x,y*16+8-PL.y);if(d<bd){bd=d;best={c,x,y}}}});return best}
function inCtx(){const h=inHot();if(!h)return null;if(h.c==='X')return {t:'🚪 밖으로 나가기',f:inExit};const [t,k]=FS.inside.D.hs[h.c];return {t,f:()=>inAct(h,k)}}
function inAct(h,k){const I=FS.inside,call=I.call;
 if(I.D.pub&&TALK[k]){const T=TALK[k];ftoast(pick(T[0]),'good');M.sfx('beep');if(!I.ev[k]){I.ev[k]=1;FS.score+=T[1];if(T[1]>=4)karma(1,'건물 방문 활동');S().field.visit=(S().field.visit||0)+1}return}
 if(I.kind.startsWith('station')&&k==='stairs')return stairsPanel();
 if(k==='cctv')return cctvPanel();
 if(k==='sitcall'){const L=FS.calls.filter(c=>c.type!=='bolo');show(`<h3 class="dh">📞 112 신고 접수 현황</h3><p class="mut">상황 요원 30명 근무 중 · 대기 신고 ${L.length}건</p><div class="clue" style="font-size:12.5px">${L.length?L.map(c=>`[코드${c.code??'-'}] ${esc(c.title||c.type)} — ${dname(distAt(c.x,c.y))}`).join('<br>'):'현재 대기 중인 신고가 없습니다.'}</div><div class="lst">${opt('close','닫기')}</div>`);return}
 if(k==='sitchief'){if(!I.ev.sc){I.ev.sc=1;FS.score+=3}show(`<h3 class="dh">🎖 상황실장</h3><div class="clue">"무무 1호 수고 많다. 오늘 검거 ${S().field.arrests||0}건, 판결 ${S().field.verdicts||0}건. CCTV 관제는 상황판에서, 신고 현황은 요원들에게 확인해. 위급하면 특공대 지원도 바로 연결해 주겠다."</div><div class="lst">${opt('close','알겠습니다')}</div>`);return}
 if(k==='server'){ftoast('CCTV 영상 30일 보관 · 교차로 '+((NB+1)*(NB+1))+'곳 · 건물 내부 연동 정상','good');return}
 if(I.kind==='station2'||I.kind==='stationb1'){const sf={chief:['서장: “요즘 민원 만족도가 좋아. 계속 수고해 주게.”','서장 결재 완료 — 오늘의 순찰 계획 승인','서장: “현장 안전이 최우선이야.”'],brief:['치안 회의: 야간 유흥가 순찰 강화 결정','치안 회의: 어린이보호구역 단속 계획 공유','치안 회의: 이번 주 5대 범죄 12% 감소'],cyber:['디지털 포렌식: 압수 휴대폰 이미징 진행 중','사이버팀: 피싱 사이트 3곳 차단 요청','서버 이상 무 — 백업 완료'],board:['게시판: 이달의 우수 경찰관 발표','게시판: 체력 검정 일정 안내','게시판: 청렴 서약 캠페인'],evid:[`증거물 보관실: 압수물 ${12+(S().field.arrests||0)}건 보관 — 봉인 상태 이상 없음`,'증거물 반출 기록 대장 서명','마약 감정물 국과수 발송 대기 2건'],pcar:['순찰차는 밖에서 탑승하세요 — 지하 주차장 대기 차량','정비 완료 차량 3대 · 주유 완료'],ammo:['탄약고: 실탄 불출·반납 기록 일치','탄약고 이중 잠금 확인']};
  if(k==='range')return trOpen('shoot');return ftoast(pick(sf[k]||['이상 없음']),'good')}
 if(I.kind==='station'){if(k==='radio')return radioPanel();if(k==='gear')return gearPanel();if(k==='train')return trMenu();if(k==='kiosk')return ftoast(pick(['번호표 37번 — 민원 창구 2번으로 오세요','대기 인원 4명 · 예상 대기 8분','분실물 접수·범죄경력 회보서 발급 안내']),'good');
  if(k==='intg'){const w=(FS.cells||[]).find(c=>c.st==='held');if(w){I.intgWho=w;M.sfx('door');ftoast(`${w.name}을(를) 유치장에서 조사실로 데려왔습니다`,'good');later(1.2,()=>intgStart(w));return}return ftoast('조사할 유치인이 없습니다 — 체포 후 호송해 오세요','warn')}
  if(k==='cell')return cellPanel();if(k==='desk'){const t=pick(['분실 지갑 습득 신고 접수','층간소음 상담 — 관리사무소 연계 안내','주민: “골목 가로등이 나갔어요” — 구청 통보']);FS.score+=1;return ftoast(`민원 처리: ${t}`,'good')}return}
 if(I.kind==='gang')return raidAct(h,k);
 if(I.kind==='prison'){if(k==='inm'||k==='roll')return prisonPanel();if(k==='work')return ftoast(pick(['작업장: 봉제 작업 중 — 직업훈련 수료 시 자격증 취득','작업 상여금은 출소 시 지급','안전 교육 완료 — 재봉틀 점검 이상 무']),'good');if(k==='yard')return ftoast(pick(['운동 시간 1시간 — 농구·산책','운동장 이상 무 — 감시탑 교대 완료']),'good');if(k==='desk')return ftoast(pick(['의무관: 수용자 건강 검진 3명 — 이상 무','교도관: 오늘 접견 신청 6건','교도관: 야간 순찰 일지 서명']),'good');if(k==='visit')return ftoast(pick(['접견 대기 2명 — 변호인 접견은 시간 제한 없음','가족 접견 10분 — 녹음·녹화 고지','접견 신청서 확인 완료']),'good');return}
 if(!call||!FS.calls.includes(call)){ftoast('사건이 이미 종결되었습니다','warn');return}
 if(k==='ev'||k==='ev2'){const key=h.x+','+h.y;if(I.ev[key])return ftoast('이미 기록한 증거입니다');I.ev[key]=1;M.sfx('shutter');const t=k==='ev2'?'창틀 긁힘 — 외부 침입 흔적':pick(['혈흔 비산 패턴','깨진 유리컵 — 다툼 흔적','현관 방향 족적','휴대전화 — 통화 기록']);call.maj.ev.push('내부: '+t);call.maj.pts.push([`내부 증거 기록: ${t}`,3]);ftoast(`📸 증거 표시: ${t} (과학수사대에 인계)`,'good');return}
 majAct(call,k)}
function inUpdate(dt,ix,iy){const I=FS.inside;let mx=0,my=0;if(Math.hypot(ix,iy)>.15){I.tgt=null;I.path=null;mx=iy+ix/2;my=iy-ix/2;const n=Math.hypot(mx,my)||1;mx/=n;my/=n;mx*=Math.min(1,Math.hypot(ix,iy));my*=Math.min(1,Math.hypot(ix,iy))}if(I.tgt&&I.path&&I.path.length){const w=I.path[0],dx=w[0]-PL.x,dy=w[1]-PL.y,d=Math.hypot(dx,dy);if(d<(I.path.length>1?6:3)){I.path.shift();if(!I.path.length)I.tgt=null}else{mx=dx/d;my=dy/d}}else if(I.tgt){const dx=I.tgt[0]-PL.x,dy=I.tgt[1]-PL.y,d=Math.hypot(dx,dy);if(d<3)I.tgt=null;else{mx=dx/d;my=dy/d}}
 const m=Math.hypot(mx,my),sp=82*(GR('shoes')?1.16:1);I.mov=m>.1;if(m>.1){const nx=PL.x+mx*sp*dt,ny=PL.y+my*sp*dt,ok=(x,y)=>!inSolid(x-3,y-3)&&!inSolid(x+3,y-3)&&!inSolid(x-3,y+3)&&!inSolid(x+3,y+3);let mvd=0;if(ok(nx,PL.y)){PL.x=nx;mvd=1}if(ok(PL.x,ny)){PL.y=ny;mvd=1}if(!mvd){for(const a of [.7,-.7,1.3,-1.3]){const c2=Math.cos(a),s2=Math.sin(a),vx=mx*c2-my*s2,vy=mx*s2+my*c2,qx=PL.x+vx*sp*dt,qy=PL.y+vy*sp*dt;if(ok(qx,qy)){PL.x=qx;PL.y=qy;break}}}PL.ang=Math.atan2(mx,-my);PL.ph+=dt*9;const vk=isoView(mx,my);if(vk!==null)I.vk=vk;FS.stepT=(FS.stepT||0)-dt;if(FS.stepT<=0){FS.stepT=.33;M.sfx('step')}}
 const pt=(FS.squad||[])[0];if(pt){I.px=I.px??PL.x;I.py=I.py??PL.y+12;const dx=PL.x-I.px,dy=PL.y-I.py,d=Math.hypot(dx,dy);if(d>16){I.px+=dx/d*Math.min(d-16,60*dt);I.py+=dy/d*Math.min(d-16,60*dt);I.pa=Math.atan2(dx,-dy);const v=isoView(dx,dy);if(v!==null)I.pv=v;I.pmov=1}else I.pmov=0}}
function inRender(T,bw,bh){const I=FS.inside,D=I.D;b.fillStyle='#0b0d12';b.fillRect(0,0,bw,bh);const fl=I.kind==='station'?['#c9ccd2','#bfc3ca']:I.kind==='robbery'?['#e3e1da','#d6d3ca']:I.kind==='drug'?['#2a2236','#241d30']:['#b89a74','#a98b66'];
 D.m.forEach((r,y)=>{for(let x=0;x<r.length;x++){const c=r[x],X=x*16-vx0,Y=y*16-vy0;if(c==='#'){b.fillStyle='#4a4f5c';b.fillRect(X,Y,16,16);b.fillStyle='#5d6372';b.fillRect(X,Y,16,4);continue}
  b.fillStyle=fl[(x+y)%2];b.fillRect(X,Y,16,16);
  if(c==='X'){b.fillStyle='#6b4a2a';b.fillRect(X+2,Y+10,12,6);b.fillStyle='#3ccf6a';b.fillRect(X+6,Y+12,4,2)}
  if(c==='D'){b.fillStyle='#8a6a44';b.fillRect(X,Y,16,16)}
  if(c==='b'){b.fillStyle='#e8e8f0';b.fillRect(X+1,Y+1,14,14);b.fillStyle='#7aa0d8';b.fillRect(X+1,Y+6,14,9)}
  if(c==='t'){b.fillStyle='#8a5a3a';b.fillRect(X+2,Y+2,12,12)}if(c==='k'){b.fillStyle='#9aa0aa';b.fillRect(X,Y+2,16,12);b.fillStyle='#d0d4dc';b.fillRect(X+3,Y+4,6,6)}
  if(c==='S'){b.fillStyle='#7a5a3a';b.fillRect(X,Y+3,16,10);for(let i=0;i<4;i++){b.fillStyle=['#e33','#3a6','#f5c518','#36c'][(x+i)%4];b.fillRect(X+1+i*4,Y+4,3,4)}}
  if(c==='c'){b.fillStyle=I.kind==='station'?'#666':'#b0b4bc';b.fillRect(X,Y+2,16,12);if(I.kind==='station'){b.fillStyle='#333';for(let i=0;i<4;i++)b.fillRect(X+i*4,Y,1,16)}}
  if(c==='s'){b.fillStyle='#5a3a6a';b.fillRect(X+1,Y+2,14,12)}
  if(c==='M'){b.fillStyle='#222';b.fillRect(X+3,Y+3,10,8);b.fillStyle=(T*2|0)%2?'#4af':'#38c';b.fillRect(X+4,Y+4,8,6)}
  if(c==='L'){b.fillStyle='#555';b.fillRect(X+3,Y+4,10,8);b.fillStyle='#3ccf6a';b.fillRect(X+5,Y+5,6,2)}
  if(c==='P'&&I.kind==='station'){b.fillStyle='#1d2a44';b.fillRect(X+1,Y+1,14,10);b.fillStyle='#f5c518';b.fillRect(X+3,Y+3,3,2);b.fillStyle='#e33';b.fillRect(X+8,Y+5,2,2)}
  if(c==='R'){b.fillStyle='#6a4a2a';b.fillRect(X,Y+4,16,8)}
  if(c==='I'){b.fillStyle='#777';b.fillRect(X+3,Y+5,10,6);b.fillStyle='#2a2a30';b.fillRect(X+5,Y+11,6,4)}
  if(c==='E'&&I.kind==='station'){b.fillStyle='#3a4a6a';b.fillRect(X+2,Y+1,12,14);b.fillStyle='#f5c518';b.fillRect(X+4,Y+4,8,2)}
  if(c==='T'){b.fillStyle='#3a5a8a';b.fillRect(X+2,Y+2,12,12);b.fillStyle='#fff';b.fillRect(X+7,Y+4,2,8)}
  if(c==='w'){b.fillStyle='#9fd0ff';b.fillRect(X+12,Y+2,4,12)}
  if(c==='E'&&I.kind!=='station'&&!I.ev[x+','+y]){b.fillStyle='#8a1a1a';b.fillRect(X+5,Y+6,3,2);b.fillRect(X+9,Y+9,2,2)}
  if(c==='E'&&I.ev[x+','+y]){b.fillStyle='#f5c518';b.fillRect(X+5,Y+5,5,4);b.fillStyle='#222';b.fillRect(X+7,Y+6,1,2)}
  if(c==='V'){const p=I.call&&I.call.maj&&I.call.maj.vicP;if(!p||!p.gone){b.fillStyle='#4a6fb0';b.fillRect(X+2,Y+6,12,5);b.fillStyle='#e0b89a';b.fillRect(X+13,Y+6,3,4)}}
  if(c==='O'){const m=I.call&&I.call.maj;if(m&&!m.arrested){rotI(pedSpr('#3a3a44','#111',0,'ped'),X+8,Y+8,Math.PI)}}
  if(c==='C'||c==='K'){rotI(pedSpr(c==='C'?'#3a8a5a':'#f0a0c0','#3a2a1a',0,c==='K'?'child':'ped'),X+8,Y+8,Math.PI)}
 }});
 const k=I.call&&I.call.maj&&I.call.maj.kcsi;if(k&&!k.done){rotI(pedSpr('#f2f2f2','#ddd',(T*6|0)%2,'cop'),I.W*8-vx0,I.H*8-vy0,0)}
 if(I.px!==undefined)rotI(pedSpr('#2f5bb7','#222',(T*6|0)%2,'cop'),I.px-vx0,I.py-vy0,I.pa||0);
 rotI(pedSpr('#2f5bb7','#222',PL.ph|0,'cop'),PL.x-vx0,PL.y-vy0,PL.ang);
 const h=inHot();if(h&&h.c!=='X'){b.strokeStyle='#f5c518';b.lineWidth=1;b.strokeRect(h.x*16-vx0+.5,h.y*16-vy0+.5,15,15)}}
function rotI(img,x,y,a){b.save();b.translate(Math.round(x),Math.round(y));b.rotate(a);b.drawImage(img,-img.width/2|0,-img.height/2|0);b.restore()}
/* ---------- 실내 아이소메트릭 렌더 ---------- */
const ISOL={me:{k:'patrol',s:'#efc39f',h:'#2a1f18',f:false},pt:{k:'patrol',s:'#f7d6b8',h:'#3a2a1a',f:true},desk:{k:'patrol',s:'#dba981',h:'#1a1a1a',f:false},chief:{k:'chief',s:'#efc39f',h:'#444',f:false},det:{k:'det',s:'#f7d6b8',h:'#2a1f18',f:false},sus:{k:'cit',s:'#efc39f',h:'#111',f:false,u:'#3a3a44',p:'#1c1c26'},clerk:{k:'cit',s:'#f7d6b8',h:'#5a3010',f:true,u:'#3fcf8e',p:'#2b3350'},kid:{k:'cit',s:'#f7d6b8',h:'#3a2a1a',f:true,u:'#f08aa0',p:'#4ab0d9'},vic:{k:'cit',s:'#dba981',h:'#2a1f18',f:false,u:'#4a6fb0',p:'#334a3a'},cell:{k:'cit',s:'#c48b62',h:'#111',f:false,u:'#9aa0aa',p:'#2b3350'}};
const ISOV=['s','fq','f','fq','s','bq','b','bq'],ISOF=[0,0,0,1,1,1,0,0];ISOL.clerk2={k:'patrol',s:'#f7d6b8',h:'#5a3010',f:true};
const WLOOK=[{k:'patrol',s:'#efc39f',h:'#1a1a1a',f:false},{k:'patrol',s:'#f7d6b8',h:'#5a3010',f:true},{k:'det',s:'#dba981',h:'#2a1f18',f:false},{k:'patrol',s:'#c48b62',h:'#111',f:false},{k:'det',s:'#f7d6b8',h:'#3a2a1a',f:true},{k:'patrol',s:'#efc39f',h:'#6a4a2a',f:false}];

/* ===== interior life: officers working, citizens filing reports, suspects escorted, customers ===== */
const CBUB=['분실물 신고하러 왔어요','폭행 피해 신고하려고요','교통사고 접수하러 왔습니다','출석 요구서 받고 왔어요','보이스피싱 당했어요…','민원 서류 떼러 왔어요','차를 도난당했어요','층간소음 상담하러 왔어요'];
const DBUB=['진술서 작성 중…','그날 상황은요…','여기 서명해 주세요','증거 사진 있습니다','네, 맞습니다','사건번호 안내드릴게요'];
const PBUB=['어서 오세요','번호표 뽑아 주세요','이쪽으로 오세요','잠시만 기다려 주세요','결제 도와드릴게요'];
const SUSLK={k:'cit',s:'#dba981',h:'#151515',f:false,u:'#2a2d36',p:'#1d1f25'};
function inSimInit(I,D){const m=D.m,H=m.length,W=m[0].length,SOLC='#bktSscdevfglFQWpRonuZBMAhLkJGYNKqVxrUmHj123456',sol=new Uint8Array(W*H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)sol[y*W+x]=SOLC.includes(m[y][x])?1:0;
 const free=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&!sol[y*W+x],ents=[],rc=new Uint8Array(W*H),q=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=m[y][x];if(c==='X'){ents.push([x,y]);rc[y*W+x]=1;q.push(y*W+x)}if(c==='U')for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(free(x+a,y+b)&&!rc[(y+b)*W+x+a]){rc[(y+b)*W+x+a]=1;q.push((y+b)*W+x+a);ents.push([x+a,y+b])}}
 for(let h=0;h<q.length;h++){const i=q[h],x=i%W,y=(i/W)|0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b;if(free(nx,ny)&&!rc[ny*W+nx]){rc[ny*W+nx]=1;q.push(ny*W+nx)}}}
 const adj=ch=>{const out=[],seen=new Set();for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(ch.includes(m[y][x]))for(const [a,b] of [[0,1],[1,0],[-1,0],[0,-1]]){const nx=x+a,ny=y+b,k=ny*W+nx;if(free(nx,ny)&&rc[k]&&!seen.has(k)){seen.add(k);out.push([nx,ny,x,y])}}return out};
 const any=[];for(let i=0;i<W*H;i++)if(rc[i]&&m[(i/W)|0][i%W]==='.')any.push([i%W,(i/W)|0]);
 let F0=null;if(D.food){const fseat=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(m[y][x]==='7'){let fx=x,fy=y;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if((m[y+b]||'')[x+a]==='4'){fx=x+a;fy=y+b}fseat.push([x,y,fx,fy])}
  let reg=null;for(let y=0;y<H;y++){const i=m[y].indexOf('3');if(i>=0)reg=[i,y]}const cash=reg&&free(reg[0],reg[1]-1)?[reg[0],reg[1]-1,reg[0],reg[1]]:null;const qp=[];if(reg)for(let x=reg[0];x<W-1&&qp.length<6;x++)if(free(x,reg[1]+1))qp.push([x,reg[1]+1]);
  const kit=adj('26k').filter(q=>!(cash&&q[0]===cash[0]&&q[1]===cash[1])&&q[1]<(reg?reg[1]:H));const pass=[];if(reg)for(let x=W-2;x>0;x--)if(free(x,reg[1])&&rc[reg[1]*W+x]){pass.push([x,reg[1]]);break}F0={fseat,reg,cash,qp,kit,pass,q:[]}}
 return {F0,m,W,H,sol,free,rc,ents,any,rec:adj('R'),seat:adj('hfN'),desk:adj('de'),work:adj('FZQlxWKMLqgSIr'),svc:adj('RqkAnSBYCK'),ag:[],spT:2,esT:12,pq:0}}
function simPath(S,x0,y0,x1,y1){const W=S.W,s=(y0|0)*W+(x0|0),t=(y1|0)*W+(x1|0);if(s===t)return [[x1|0,y1|0]];const prev=new Int32Array(W*S.H).fill(-1),q=[s];prev[s]=s;
 for(let h=0;h<q.length;h++){const i=q[h];if(i===t)break;const x=i%W,y=(i/W)|0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b;if(!S.free(nx,ny))continue;const j=ny*W+nx;if(prev[j]>=0)continue;prev[j]=i;q.push(j)}}
 if(prev[t]<0)return null;const out=[];for(let i=t;i!==s;i=prev[i])out.push([i%W,(i/W)|0]);return out.reverse()}
const SACT={Q:'coffee',v:'coffee',F:'file',l:'file',S:'file',I:'file',n:'file',Z:'copy',x:'brief',W:'brief',M:'brief',K:'type',r:'type',q:'type',g:'look',d:'type',e:'type',h:'sit',f:'sit',N:'sit',R:'talk',k:'type',A:'atm',B:'talk',C:'talk',Y:'talk'};
const CHATL=['어제 그 사건 해결됐어?','점심 뭐 먹을까요?','순찰 교대 몇 시죠?','보고서 결재 났어요','오늘 신고 많네요','주말 잘 보내셨어요?','과장님 찾으시던데요','커피 한 잔 하시죠'];
function simGo(S,a,p,act){if(!p)return false;const path=simPath(S,a.x,a.y,p[0],p[1]);if(!path)return false;a.path=path;a.pi=0;a.face=p.length>2?[p[2],p[3]]:null;a.act=null;a.nact=act||(p.length>2?SACT[(I_m(S)[p[3]]||'')[p[2]]]:null)||null;return true}
function I_m(S){return S.m||[]}
function simSay(a,t,d){a.bub=t;a.bubT=d||2.6}
function simMk(S,lk,role,p){const a={lk,role,x:p[0]+.5,y:p[1]+.5,path:null,pi:0,w:0,st:'idle',ph:Math.random()*4,vk:2,mv:0,spd:.82+Math.random()*.4};S.ag.push(a);return a}
function simTick(I,D,dt){const S=I.sim||(I.sim=inSimInit(I,D)),st=I.kind.startsWith('station'),pub=!!D.pub,lobby=st&&S.rec.length>0;if(S.F0)return foodTick(S,D,dt);
 // populate staff / walkers once
 if(!S.init){S.init=1;const nOf=st?(I.kind==='station'?84:I.kind==='station3'?30:I.kind==='stationb1'?20:60):Math.max(18,Math.min(52,S.any.length/55|0));
  for(let i=0;i<nOf&&S.any.length;i++){const sp=i%2&&(S.work.length||S.svc.length)?pick(st&&S.work.length?S.work:S.svc.length?S.svc:S.work):pick(S.any),a=simMk(S,st?WLOOK[i%WLOOK.length]:{k:'cit',s:'#efc39f',h:'#2a1f18',f:i%2===0,u:'#2f5bb7',p:'#2a2d36'},'staff',sp);a.w=Math.random()*6;if(sp.length>2){a.act=SACT[(S.m[sp[3]]||'')[sp[2]]]||null;a.vk=isoView(sp[2]-sp[0],sp[3]-sp[1])}else if(Math.random()<.4)a.act='phone'}}
 // spawn visitors
 S.spT-=dt;const vis=S.ag.filter(a=>a.role==='cit').length,cap=st?(lobby?70:0):Math.max(40,Math.min(150,S.any.length/22|0));if(!S.pre){S.pre=1;for(let i=0;i<cap*.75&&S.any.length;i++){const a=simMk(S,pick(CLOOK),'cit',pick(lobby&&S.seat.length&&i%2?S.seat:S.any));a.st=st?(i%3?'waitS':'arrive'):'arrive';a.w=Math.random()*4}}
 if(S.spT<=0&&vis<cap&&S.ents.length){S.spT=st?rnd(1.6,3.4):rnd(.6,1.6);const e=pick(S.ents),a=simMk(S,pick(CLOOK),'cit',e);a.st='arrive'}
 // escorted suspect
 if(st&&I.kind!=='station3'){S.esT-=dt;if(S.esT<=0&&!S.ag.some(a=>a.role==='esc')&&S.ents.length&&S.desk.length){S.esT=rnd(25,45);const e=pick(S.ents),o=simMk(S,WLOOK[(Math.random()*WLOOK.length)|0],'esc',e),s2=simMk(S,SUSLK,'sus',e);s2.lead=o;s2.cuff=1;o.st='toDesk';simGo(S,o,pick(S.desk));simSay(o,'피의자 조사 들어갑니다',2.5)}}
 let budget=5;
 for(const a of S.ag){if(a.bubT>0)a.bubT-=dt;
  if(a.role==='sus'){const L=a.lead;if(!L||L.gone){a.gone=1;continue}const tx=L.x-.6,ty=L.y+.4,dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy);if(d>.15){const sp=Math.min(d,2.1*dt);a.x+=dx/d*sp;a.y+=dy/d*sp;a.vk=isoView(dx,dy);a.mv=1;a.ph+=dt*6}else a.mv=0;if(L.st==='talk'&&Math.random()<dt*.25)simSay(a,pick(['변호사 불러 주세요','저는 아무것도 몰라요','…진술하겠습니다','억울합니다']));continue}
  if(a.w>0){a.w-=dt;a.mv=0;continue}
  if(a.path){const p=a.path[a.pi],tx=p[0]+.5,ty=p[1]+.5,dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy),sp=(a.role==='cit'?1.5:1.8)*(a.spd||1)*dt;if(d<=sp){a.x=tx;a.y=ty;a.pi++;if(a.pi>=a.path.length){a.path=null;a.mv=0;a.act=a.nact;if(a.face)a.vk=isoView(a.face[0]+.5-a.x,a.face[1]+.5-a.y);if(a.role==='staff'&&!a.act&&Math.random()<.45){const o=S.ag.find(b=>b!==a&&b.role==='staff'&&!b.path&&!b.mv&&Math.hypot(b.x-a.x,b.y-a.y)<3.2);if(o){a.act=o.act='chat';a.vk=isoView(o.x-a.x,o.y-a.y);o.vk=isoView(a.x-o.x,a.y-o.y);o.w=Math.max(o.w,5);a.w=5;simSay(a,pick(CHATL),2.4);setTimeout(()=>simSay(o,pick(['그러게요','네 알겠습니다','좋죠!','하하 맞아요','바로 할게요']),2.2),1200)}}else if(!a.act&&Math.random()<.3)a.act='phone'}}else{a.x+=dx/d*sp;a.y+=dy/d*sp;a.vk=isoView(dx,dy);a.mv=1;a.ph+=dt*6}continue}
  if(budget<=0)continue;budget--;
  if(a.role==='staff'){let pool=st?(Math.random()<.5&&S.work.length?S.work:Math.random()<.5&&S.desk.length?S.desk:S.any):(S.svc.length&&Math.random()<.6?S.svc:S.any);const px=PL.x/16,py=PL.y/16;if(Math.random()<.65){const nb=pool.filter(q=>Math.abs(q[0]-px)<22&&Math.abs(q[1]-py)<22);if(nb.length>2)pool=nb}const dst=pick(pool);if(!simGo(S,a,dst))a.w=1;else{a.w=0;if(Math.random()<.18){const o=S.ag.find(b=>b!==a&&b.role==='staff'&&!b.path&&b.w<=1&&Math.hypot(b.x-a.x,b.y-a.y)<4);if(o&&simGo(S,o,[dst[0]+(Math.random()<.5?1:-1),dst[1]]||dst)){o.w=0;o.act=null;simSay(a,pick(['같이 가시죠','회의실 가요','현장 브리핑 있대요','커피 사러 가요']),2)}}}a.after=()=>{a.w=rnd(1.5,5);if(Math.random()<.35)simSay(a,st?pick(IBUB):pick(PBUB))};}
  else if(a.role==='cit'){
   if(a.st==='arrive'){if(st){a.st='rec';if(!simGo(S,a,pick(S.rec)))a.st='leave'}else{a.st='svc';if(!simGo(S,a,pick(S.svc.length?S.svc:S.any)))a.st='leave'}}
   else if(a.st==='rec'){simSay(a,pick(CBUB),3);a.w=rnd(2.5,4);a.st='seat'}
   else if(a.st==='seat'){a.st='waitS';if(!simGo(S,a,pick(S.seat.length?S.seat:S.any)))a.st='desk'}
   else if(a.st==='waitS'){a.w=rnd(3,8);a.act=Math.random()<.5?'phone':'sit';a.st=Math.random()<.3?'stroll':'desk'}
   else if(a.st==='stroll'){a.st='waitS2';const nb=S.any.filter(q=>Math.abs(q[0]-a.x)<12&&Math.abs(q[1]-a.y)<12);if(!simGo(S,a,pick(nb.length?nb:S.any)))a.st='desk';else if(Math.random()<.4)simSay(a,pick(['화장실이 어디죠?','자판기 있나요?','언제 불러 주시나요?']),2.2)}
   else if(a.st==='waitS2'){a.w=rnd(2,5);a.st='desk'}
   else if(a.st==='desk'){a.st='talk';if(!simGo(S,a,pick(S.desk.length?S.desk:S.any)))a.st='leave'}
   else if(a.st==='talk'){simSay(a,pick(DBUB),3);a.act='write';a.w=rnd(5,9);a.st='leave'}
   else if(a.st==='svc'){a.w=rnd(3,7);a.act=a.act||'shop';if(Math.random()<.4)simSay(a,pick(['이거 얼마예요?','계좌 개설하려고요','진료 접수요','환불되나요?','좌석 남았나요?']));a.hop=(a.hop??ri(1,3))-1;a.st=a.hop>0?'roam':Math.random()<.4&&S.seat.length?'pubseat':'leave'}
   else if(a.st==='roam'){a.st='svc';const nb=(S.svc.length>6?S.svc:S.any).filter(q=>Math.abs(q[0]-a.x)<24&&Math.abs(q[1]-a.y)<24);if(!simGo(S,a,pick(nb.length?nb:S.any)))a.st='leave';else if(Math.random()<.3)simSay(a,pick(['저쪽도 볼까?','이거 괜찮다','잠깐만요','어디 있지…']),2)}
   else if(a.st==='pubseat'){a.st='pubwait';if(!simGo(S,a,pick(S.seat)))a.st='leave'}
   else if(a.st==='pubwait'){a.w=rnd(4,9);a.st='leave'}
   else if(a.st==='leave'){a.st='exit';if(!simGo(S,a,pick(S.ents)))a.gone=1}
   else if(a.st==='exit')a.gone=1}
  else if(a.role==='esc'){if(a.st==='toDesk'){a.st='talk';a.w=rnd(8,14);simSay(a,'진술 거부권과 변호인 선임권이 있습니다',3)}else if(a.st==='talk'){a.st='out';if(!simGo(S,a,pick(S.ents)))a.gone=1}else{a.gone=1}}}
 for(const a of S.ag)if(!a.path&&a.after&&a.w<=0&&a.role==='staff'&&!a.done2){a.after();a.after=null}
 S.ag=S.ag.filter(a=>!a.gone)}
function foodTick(S,D,dt){const F=S.F0,K=D.food;
 if(!S.init){S.init=1;const ck=F.kit.slice().sort(()=>Math.random()-.5).slice(0,K==='cafe'?2:3);
  ck.forEach((q,i)=>{const a=simMk(S,{k:'cit',s:['#efc39f','#dba981','#f7d6b5'][i%3],h:'#2a1f18',f:i%2===1,u:'#ffffff',p:'#3a3d46'},'staff2',q);a.chef=1;a.post=q;a.pose='work';a.act='cook';a.vk=isoView(q[2]-q[0],q[3]-q[1]);a.w=rnd(2,6)});
  if(F.cash){const a=simMk(S,{k:'cit',s:'#f7d6b5',h:'#5a3a22',f:true,u:K==='cafe'?'#3c7a5a':'#e0483a',p:'#2a2d36'},'staff2',F.cash);a.cashier=1;a.vk=isoView(0,1);a.w=9e9}
  if(F.pass.length&&F.fseat.length){const a=simMk(S,{k:'cit',s:'#efc39f',h:'#15110d',f:false,u:K==='cafe'?'#3c7a5a':'#e0483a',p:'#2a2d36'},'staff2',F.pass[0]);a.srv=1;a.w=1}
  const pre=F.fseat.slice().sort(()=>Math.random()-.5).slice(0,Math.ceil(F.fseat.length*.55));for(const q of pre){const a=simMk(S,pick(CLOOK),'cit',q);q.occ=a;a.seatQ=q;a.st='ate0';a.pose='eat';a.act='eat';a.dish=pick(DISH[K]);a.vk=isoView(q[2]-q[0],q[3]-q[1]);a.w=rnd(3,18)}
  for(let i=0;i<Math.min(3,F.qp.length);i++){const a=simMk(S,pick(CLOOK),'cit',F.qp[i]);a.st='q';F.q.push(a);a.w=rnd(.5,2)}}
 S.spT-=dt;const nc=S.ag.filter(a=>a.role==='cit').length;if(S.spT<=0&&nc<F.fseat.length+5&&S.ents.length){S.spT=rnd(2.5,5.5);const a=simMk(S,pick(CLOOK),'cit',pick(S.ents));a.st='arrive'}
 let budget=6;
 for(const a of S.ag){if(a.bubT>0)a.bubT-=dt;
  if(a.w>0){a.w-=dt;a.mv=0;continue}
  if(a.path){const p=a.path[a.pi],tx=p[0]+.5,ty=p[1]+.5,dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy),sp=1.5*(a.spd||1)*dt;if(d<=sp){a.x=tx;a.y=ty;a.pi++;if(a.pi>=a.path.length){a.path=null;a.mv=0;if(a.face)a.vk=isoView(a.face[0]+.5-a.x,a.face[1]+.5-a.y)}}else{a.x+=dx/d*sp;a.y+=dy/d*sp;a.vk=isoView(dx,dy);a.mv=1;a.ph+=dt*6}continue}
  if(budget<=0)continue;budget--;
  if(a.role==='staff2'){
   if(a.chef){a.w=rnd(3,8);if(Math.random()<.3){const q=pick(F.kit);if(simGo(S,a,q)){a.w=0;a.post=q}}else{a.pose='work';a.act='cook';if(a.post)a.vk=isoView(a.post[2]-a.post[0],a.post[3]-a.post[1]);if(Math.random()<.3)simSay(a,pick(K==='cafe'?['아메리카노 나왔습니다~','라떼 아트 완성!','스팀 중이에요','케이크 꺼낼게요']:['떡볶이 나갑니다!','김밥 말아요~','라면 물 올렸어요','주문 들어왔어요!','국물 맛 좋다']),2.2)}}
   else if(a.srv){const oc=F.fseat.filter(q=>q.occ&&!q.occ.path);if(a.tray&&oc.length){const q=pick(oc);const t=S.free(q[0],q[1]-1)?[q[0],q[1]-1]:S.free(q[0],q[1]+1)?[q[0],q[1]+1]:null;a.tray=0;if(t&&simGo(S,a,t)){a.after2=()=>{simSay(a,K==='cafe'?'주문하신 음료 나왔습니다~':'주문하신 음식 나왔습니다~',2.2);if(q.occ)setTimeout(()=>q.occ&&simSay(q.occ,pick(['감사합니다!','와 맛있겠다','잘 먹을게요~']),1.8),900)}}a.w=.2}else{if(a.after2){a.after2();a.after2=null;a.w=rnd(1.5,3);continue}if(F.pass.length&&simGo(S,a,F.pass[0])){a.tray=1;a.w=.5}else a.w=2}}
   else a.w=9e9;continue}
  if(a.role!=='cit')continue;
  if(a.st==='arrive'){a.st='q';F.q.push(a)}
  if(a.st==='q'){const i=F.q.indexOf(a);if(i<0){a.st='leave'}else{const t=F.qp[Math.min(i,F.qp.length-1)];if(!t){a.st='leave';F.q.splice(i,1)}else if(Math.abs(a.x-t[0]-.5)+Math.abs(a.y-t[1]-.5)>.2){if(!simGo(S,a,t))a.w=.5;continue}else{a.vk=isoView(-1,-1);if(i===0){a.st='order';a.vk=isoView(F.reg[0]-t[0],F.reg[1]-t[1]);a.w=rnd(2.2,3.6);simSay(a,pick(FOODORD[K]),2.6);const cs=S.ag.find(b=>b.cashier);if(cs)setTimeout(()=>simSay(cs,pick(['네, 주문 확인했습니다!','잠시만 기다려 주세요~','카드 꽂아 주세요','드시고 가세요?','감사합니다~']),2),1000)}else{a.w=.4;if(Math.random()<.05)simSay(a,pick(['뭐 먹지?','메뉴 고민되네','줄 길다~']),1.8)}continue}}}
  if(a.st==='order'){const i=F.q.indexOf(a);if(i>=0)F.q.splice(i,1);const fr=F.fseat.filter(q=>!q.occ);if(!fr.length||Math.random()<.15){a.st='leave';simSay(a,'포장이요~',1.6)}else{const q=pick(fr);q.occ=a;a.seatQ=q;a.st='sitgo';if(!simGo(S,a,q)){q.occ=null;a.seatQ=null;a.st='leave'}}continue}
  if(a.st==='sitgo'){a.st='ate0';a.pose='eat';a.act='eat';a.dish=pick(DISH[K]);a.w=rnd(10,22);if(Math.random()<.5)simSay(a,pick(YUM),2.4);continue}
  if(a.st==='ate0'){if(a.seatQ){a.seatQ.occ=null;a.seatQ=null}a.pose=null;a.act=null;if(Math.random()<.35)simSay(a,pick(['잘 먹었습니다!','또 와야지~','여기 단골 해야겠다']),2);a.st='leave'}
  if(a.st==='leave'){a.st='exit';if(!simGo(S,a,pick(S.ents)))a.gone=1;continue}
  if(a.st==='exit'){a.gone=1}}
 S.ag=S.ag.filter(a=>{if(a.gone&&a.seatQ)a.seatQ.occ=null;return !a.gone})}
function simDraw(I,D,add,P,s,c,vis2){const S=I.sim;if(!S)return;
 for(const a of S.ag){if(!vis2(a.x,a.y))continue;add(a.x+a.y+(a.act==='eat'&&!a.mv?1.2:-.2),()=>{const k=a.vk??2,im=MS(a.lk,ISOV[k],(a.ph|0)%4,a.mv?'walk':(a.pose||'idle'),!!ISOF[k]),p=P(a.x,a.y),kk=s*1.35;c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(p[0],p[1],6*kk,2.5*kk,0,0,7);c.fill();c.drawImage(im,Math.round(p[0]-IW(im)*kk/2),Math.round(p[1]-IH(im)*kk+2*kk),Math.round(IW(im)*kk),Math.round(IH(im)*kk));
  if(a.cuff){c.fillStyle='#c9ccd4';c.fillRect(p[0]-3*kk,p[1]-10*kk,6*kk,1.5*kk)}
  if(a.chef){const hy=p[1]-IH(im)*kk+2*kk;c.fillStyle='#ffffff';c.fillRect(p[0]-3.2*kk,hy-1.2*kk,6.4*kk,2*kk);c.beginPath();c.arc(p[0]-1.6*kk,hy-2.4*kk,2*kk,0,7);c.arc(p[0]+1.6*kk,hy-2.4*kk,2*kk,0,7);c.arc(p[0],hy-3.4*kk,2.2*kk,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=1;c.stroke()}
  if(a.srv&&a.tray){const tx=p[0]+3*kk,ty=p[1]-11*kk;c.fillStyle='#c9ccd4';c.fillRect(tx-3*kk,ty,7*kk,1.2*kk);c.font=Math.round(5*kk)+'px sans-serif';c.textAlign='center';c.fillText(DISH[D.food]?DISH[D.food][0]:'🍽',tx+.5*kk,ty-.4*kk)}
  if(!a.mv&&a.act==='eat'&&a.dish){const T2=performance.now()/1000;c.font=Math.round(6*kk)+'px sans-serif';c.textAlign='center';c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(p[0]+6*kk,p[1]-21*kk,4.2*kk,0,7);c.fill();c.fillText(a.dish,p[0]+6*kk,p[1]-19*kk+Math.sin(T2*3+a.ph)*.6*kk);if(((T2*1.5+a.ph)|0)%2){c.fillStyle='rgba(255,255,255,.7)';c.fillRect(p[0]+5.6*kk,p[1]-28*kk,.8*kk,2.2*kk)}}
  if(!a.mv&&a.act==='cook'){const T2=performance.now()/1000;c.fillStyle='#2a2d36';c.fillRect(p[0]+2*kk,p[1]-10*kk,5*kk,1.6*kk);c.fillRect(p[0]+6.5*kk,p[1]-9.8*kk,3*kk,.8*kk);c.fillStyle=((T2*8)|0)%2?'#ff9a30':'#ffd040';c.fillRect(p[0]+3*kk,p[1]-8.2*kk,3*kk,1*kk);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(p[0]+3.6*kk+Math.sin(T2*2)*kk,p[1]-14*kk-(T2*4%3)*kk,1*kk,2*kk)}
  if(!a.mv&&a.act){const hx=p[0]+4*kk,hy=p[1]-11*kk,A=a.act,T=performance.now()/1000;
   if(A==='coffee'){c.fillStyle='#f4f4f4';c.fillRect(hx,hy,2.4*kk,3*kk);c.fillStyle='#6a3a1a';c.fillRect(hx,hy,2.4*kk,.8*kk);if((T*2|0)%2){c.fillStyle='rgba(255,255,255,.6)';c.fillRect(hx+.6*kk,hy-2.4*kk,.6*kk,1.6*kk)}}
   else if(A==='file'||A==='write'||A==='copy'){c.fillStyle='#fafafa';c.fillRect(hx-1*kk,hy,3.6*kk,4.4*kk);c.fillStyle='#8a8f99';for(let i=0;i<3;i++)c.fillRect(hx-.4*kk,hy+(1+i*1.1)*kk,2.4*kk,.4*kk);if(A==='write'){c.fillStyle='#2a3a8a';c.fillRect(hx+2.2*kk,hy+(T*4%2)*kk,.5*kk,2.4*kk)}}
   else if(A==='phone'){c.fillStyle='#1a1a1a';c.fillRect(p[0]+2.4*kk,p[1]-17*kk,1.4*kk,2.6*kk);c.fillStyle='#6ad0ff';c.fillRect(p[0]+2.6*kk,p[1]-16.6*kk,1*kk,1.6*kk)}
   else if(A==='type'||A==='atm'){c.fillStyle='#2a2d36';c.fillRect(hx-2*kk,hy+1*kk,5*kk,3*kk);c.fillStyle=(T*6|0)%2?'#6ad0ff':'#4a9ad0';c.fillRect(hx-1.6*kk,hy+1.4*kk,4.2*kk,1.8*kk)}
   else if(A==='shop'){c.fillStyle='#e8d0a0';c.fillRect(hx,hy+2*kk,3.4*kk,3.4*kk);c.fillStyle='#c03a3a';c.fillRect(hx,hy+2*kk,3.4*kk,.7*kk)}
   else if(A==='brief'){c.fillStyle='#f5c518';c.fillRect(hx,hy-1*kk,.6*kk,4*kk)}
   else if(A==='chat'||A==='talk'){if((T*3|0)%2){c.fillStyle='rgba(255,255,255,.9)';c.fillRect(p[0]-1*kk,p[1]-24*kk,6*kk,3*kk);c.fillStyle='#1b2040';for(let i=0;i<3;i++)c.fillRect(p[0]+(0.2+i*1.7)*kk,p[1]-22.8*kk,.8*kk,.8*kk)}}
   else if(A==='sit'){c.fillStyle='rgba(30,40,70,.5)';c.fillRect(p[0]-4*kk,p[1]-4*kk,8*kk,2*kk)}}
  if(a.bubT>0&&a.bub){c.font='bold 11px "Do Hyeon",sans-serif';const tw=c.measureText(a.bub).width+10,y=p[1]-IH(im)*kk-6;c.globalAlpha=Math.min(1,a.bubT*2);c.fillStyle='rgba(255,255,255,.95)';c.fillRect(p[0]-tw/2,y-14,tw,16);c.fillStyle='#1b2040';c.textAlign='center';c.textBaseline='middle';c.fillText(a.bub,p[0],y-6);c.globalAlpha=1}})}}

const IBUB=['좋은 아침!','출동 준비 완료','보고서 작성 중…','CCTV 확인했습니다','커피 한 잔 할까요?','오늘도 안전하게!','신고 접수했습니다','순찰 다녀오겠습니다','완벽해!','서류 결재 부탁드려요'];
function isoView(dx,dy){const sx=dx-dy,sy=(dx+dy)/2;if(Math.hypot(sx,sy)<.01)return null;let k=Math.round(Math.atan2(sy,sx)/(Math.PI/4));k=((k%8)+8)%8;return k}
function inScale(){const I=FS.inside;return clamp(Math.max(2.5,Math.min(3.4,W*.98/((I.W+I.H)*16)))*FZ,1.1,4.5)}
function inTapScreen(X,Y){const I=FS.inside,s=inScale(),ix=(X-W/2)/s+I.cx,iy=(Y-H*.5)/s+I.cy,gx=(ix/16+iy/8)/2,gy=(iy/8-ix/16)/2;I.tgt=[gx*16,gy*16];I.path=inBFS(PL.x,PL.y,gx*16,gy*16);I.tmark=[gx*16,gy*16,FS.t]}
function inBFS(x0,y0,x1,y1){const I=FS.inside,Wd=I.W,Hd=I.H,free=(x,y)=>x>=0&&y>=0&&x<Wd&&y<Hd&&!inSolid(x*16+8,y*16+8);let sx=Math.floor(x0/16),sy=Math.floor(y0/16),tx=Math.floor(x1/16),ty=Math.floor(y1/16);
 if(!free(tx,ty)){let best=null,bd=1e9;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if(free(tx+dx,ty+dy)){const d=Math.hypot(dx,dy);if(d<bd){bd=d;best=[tx+dx,ty+dy]}}if(!best)return null;[tx,ty]=best}
 const prev=new Map(),k=(x,y)=>y*Wd+x,q=[[sx,sy]];prev.set(k(sx,sy),-1);while(q.length){const [x,y]=q.shift();if(x===tx&&y===ty)break;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=x+dx,ny=y+dy;if(prev.has(k(nx,ny))||!free(nx,ny))continue;if(dx&&dy&&(!free(x+dx,y)||!free(x,y+dy)))continue;prev.set(k(nx,ny),k(x,y));q.push([nx,ny])}}
 if(!prev.has(k(tx,ty)))return null;const path=[];let c=k(tx,ty);while(c!==-1&&c!==k(sx,sy)){path.unshift([(c%Wd)*16+8,Math.floor(c/Wd)*16+8]);c=prev.get(c)}if(path.length)path[path.length-1]=[x1,y1].map((v,i)=>free(Math.floor(x1/16),Math.floor(y1/16))?v:path[path.length-1][i]);return path}
function inRenderIso(T){const I=FS.inside,D=I.D,s=inScale(),c=ctx;c.setTransform(DPR,0,0,DPR,0,0);c.imageSmoothingEnabled=false;
 const pix=(PL.x/16-PL.y/16)*16,piy=(PL.x/16+PL.y/16)*8;I.cx=I.cx===undefined?pix:I.cx+(pix-I.cx)*.12;I.cy=I.cy===undefined?piy:I.cy+(piy-I.cy)*.12;
 const P=(gx,gy,h)=>[W/2+((gx-gy)*16-I.cx)*s,H*.5+((gx+gy)*8-I.cy-(h||0))*s];
 const hh=jailHour(),nt=hh>=19.5||hh<5.5?1:hh>=17.5?(hh-17.5)/2:hh<7?(7-hh)/1.5:0;I.nt=nt;const mix=(a,b2,t)=>{const A=parseInt(a.slice(1),16),B=parseInt(b2.slice(1),16);return '#'+[16,8,0].map(k=>Math.round(((A>>k)&255)*(1-t)+((B>>k)&255)*t).toString(16).padStart(2,'0')).join('')};
 const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,mix('#9fd6f0','#050a1e',nt));sky.addColorStop(.6,mix('#cfeefa',nt>.3&&nt<.9?'#e08a5a':'#16244a',nt));sky.addColorStop(1,mix('#cfeefa','#22305a',nt));c.fillStyle=I.kind==='drug'?'#140f1e':sky;c.fillRect(0,0,W,H);
 if(nt>.4&&I.kind!=='drug'){for(let i=0;i<60;i++){c.fillStyle=`rgba(255,255,240,${(.3+.5*Math.abs(Math.sin(T*.8+i)))*nt})`;c.fillRect((i*97)%W,(i*53)%(H*.35),1,1)}}
 const poly=(pts,f,st)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=f;c.fill();if(st){c.strokeStyle=st;c.lineWidth=1;c.stroke()}};
 {const g0=P(-3,-3),g1=P(I.W+3,-3),g2=P(I.W+3,I.H+3),g3=P(-3,I.H+3);poly([g0,g1,g2,g3],mix('#7d8a7a','#1e2620',nt*.8));const h0=P(-1,-1),h1=P(I.W+1,-1),h2=P(I.W+1,I.H+1),h3=P(-1,I.H+1);poly([h0,h1,h2,h3],mix('#a8aeb6','#3a3f48',nt*.8))}
 const fl=I.kind==='station'?['#d9dde4','#cdd2da']:I.kind==='robbery'?['#eceae2','#dedbd0']:I.kind==='drug'?['#3a2c4a','#30243f']:['#c9a477','#bb966a'];
 const REC=window.__REC;const tile=(x,y,col)=>{if(REC){REC.f.push([x,y,col]);return}poly([P(x,y),P(x+1,y),P(x+1,y+1),P(x,y+1)],col)};
 const box=(x,y,w,d,h,top,lc,rc)=>{if(REC){REC.b.push([x,y,0,w,d,h,top,lc]);return}poly([P(x,y+d),P(x+w,y+d),P(x+w,y+d,h),P(x,y+d,h)],lc);poly([P(x+w,y),P(x+w,y+d),P(x+w,y+d,h),P(x+w,y,h)],rc);poly([P(x,y,h),P(x+w,y,h),P(x+w,y+d,h),P(x,y+d,h)],top)};
 const shade=(col,a)=>sh(col,a);
 // floor
 {const hz=P(1,1,46)[1];c.fillStyle=I.nt>.5?'rgba(20,28,56,.9)':'rgba(120,160,190,.55)';for(let i=0;i<26;i++){const bw2=18+((i*53)%30),bh2=20+((i*97)%60),bx2=(i*41*1.7+((I.cx*.2)|0))%(W+60)-30;c.fillRect(bx2,hz-bh2,bw2,bh2+4);if(I.nt>.5){c.fillStyle='rgba(255,215,120,.8)';for(let wy=hz-bh2+3;wy<hz-2;wy+=5)for(let wx=bx2+2;wx<bx2+bw2-2;wx+=4)if((wx*7+wy*3+i)%5<2)c.fillRect(wx,wy,2,2);c.fillStyle='rgba(20,28,56,.9)'}}c.fillStyle='rgba(160,195,220,.6)';for(let i=0;i<20;i++){const bw2=14+((i*31)%24),bh2=10+((i*71)%40),bx2=(i*57*1.3)%(W+40)-20;c.fillRect(bx2,hz-bh2+6,bw2,bh2)}}
 const CW=c.canvas.width,CH=c.canvas.height,vis=(x,y)=>{if(REC)return true;const q=P(x+.5,y+.5);return q[0]>-90*s&&q[0]<CW+90*s&&q[1]>-60*s&&q[1]<CH+140*s};
 for(let y=0;y<I.H;y++)for(let x=0;x<I.W;x++){const ch=D.m[y][x];if(ch==='#'||!vis(x,y))continue;
  if(D.floors&&ch!=='X'&&ch!=='D'){const fz=D.floors.find(r=>x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3]),ft=fz?fz[4]:'tile',o=(x+y)%2;
   const FC={yard:o?'#7aa860':'#72a058',white:o?'#eef2f6':'#e2e8ee',wood:o?'#b08254':'#a8784e',check:o?'#c3c7cf':'#9ea3ad',conc:o?'#9aa0a8':'#a4aab2',carpet:o?'#7a9a6a':'#729262',carpetR:o?'#8a3a3a':'#823636',tile:o?'#cdd6e2':'#d9e0ea',park:o?'#6a6e76':'#646870'};tile(x,y,FC[ft]||FC.tile);
   if(ft==='wood'){c.strokeStyle='rgba(70,40,20,.28)';c.lineWidth=1;for(let i=1;i<3;i++){const a=P(x,y+i/3),b2=P(x+1,y+i/3);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b2[0],b2[1]);c.stroke()}}
   if(ft==='park'&&(y%3===0)){const a=P(x,y+.05),b2=P(x+.9,y+.05);c.strokeStyle='#e8d36a';c.lineWidth=Math.max(1,s*.5);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b2[0],b2[1]);c.stroke()}
   if(ft==='yard'&&(x===8||y===19)){c.fillStyle='rgba(255,255,255,.55)';const a=P(x+(x===8?.45:0),y+(y===19?.45:0));c.fillRect(a[0]-1,a[1]-1,3,2)}
   if(ft==='carpetR'){c.strokeStyle='rgba(240,200,80,.35)';c.lineWidth=1;const a=P(x+.1,y+.1),b2=P(x+.9,y+.1);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b2[0],b2[1]);c.stroke()}
   {const wN=y>0&&D.m[y-1][x]==='#',wW=x>0&&D.m[y][x-1]==='#';if(wN){const q=[P(x,y),P(x+1,y),P(x+1,y+.45),P(x,y+.45)];const g=c.createLinearGradient(q[0][0],q[0][1],q[3][0],q[3][1]);g.addColorStop(0,'rgba(10,14,30,.32)');g.addColorStop(1,'rgba(10,14,30,0)');c.fillStyle=g;c.beginPath();c.moveTo(q[0][0],q[0][1]);for(const t of q)c.lineTo(t[0],t[1]);c.fill()}if(wW){const q=[P(x,y),P(x+.45,y),P(x+.45,y+1),P(x,y+1)];const g=c.createLinearGradient(q[0][0],q[0][1],q[1][0],q[1][1]);g.addColorStop(0,'rgba(10,14,30,.26)');g.addColorStop(1,'rgba(10,14,30,0)');c.fillStyle=g;c.beginPath();c.moveTo(q[0][0],q[0][1]);for(const t of q)c.lineTo(t[0],t[1]);c.fill()}
    if(x%2===0&&y%2===1&&(ft==='tile'||ft==='white'||ft==='check'||ft==='wood')){const a=P(x+.2,y+.2),b2=P(x+.8,y+.2);c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b2[0],b2[1]);c.stroke()}}
   if(ch!=='.'&&ch!=='#'&&ch!=='U'){c.fillStyle='rgba(20,24,40,.16)';const q=[P(x-.05,y+.1),P(x+1.05,y+.1),P(x+1.05,y+1.08),P(x-.05,y+1.08)];c.beginPath();c.moveTo(q[0][0],q[0][1]);for(const t of q)c.lineTo(t[0],t[1]);c.fill()}
   continue}
  if(I.kind==='station'){const ox=D.ux?D.ux[x]:x,oy=D.uy?D.uy[y]:y,off=(oy<8&&ox<20)||(oy>8&&oy<13&&ox<12),lob=oy>13&&ox<17;if(ch==='X'){tile(x,y,'#3c8a52');continue}if(ch==='D'){tile(x,y,'#a3804f');continue}
   if(off){tile(x,y,(x+y)%2?'#a8784e':'#b08254');c.strokeStyle='rgba(70,40,20,.28)';c.lineWidth=1;for(let i=1;i<3;i++){const a=P(x,y+i/3),b2=P(x+1,y+i/3);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b2[0],b2[1]);c.stroke()}}
   else if(lob)tile(x,y,(x+y)%2?'#9ea3ad':'#c3c7cf');else tile(x,y,(x+y)%2?'#cdd6e2':'#d9e0ea');continue}
  if(I.kind==='prison'&&!D.floors){tile(x,y,ch==='X'?'#3c8a52':ch==='D'?'#a3804f':(y===4||y===5)?((x+y)%2?'#b8bcc4':'#aeb2ba'):y>=10?((x+y)%2?'#cdd6e2':'#d9e0ea'):((x+y)%2?'#9aa0a8':'#a4aab2'));continue}
  tile(x,y,ch==='X'?'#3c8a52':ch==='D'?'#a3804f':fl[(x+y)%2])}
 {c.save();c.globalCompositeOperation='lighter';for(let y=2;y<I.H-1;y+=6)for(let x=2;x<I.W-1;x+=6){if(D.m[y][x]==='#')continue;const q=P(x+.5,y+.5),r=s*40;const g=c.createRadialGradient(q[0],q[1],0,q[0],q[1],r);const a2=I.kind==='drug'?.10:.05+.07*(I.nt||0);g.addColorStop(0,`rgba(255,236,190,${a2})`);g.addColorStop(1,'rgba(255,236,190,0)');c.fillStyle=g;c.beginPath();c.ellipse(q[0],q[1],r,r/2,0,0,6.3);c.fill()}c.restore()}
 // back walls (row 0 / col 0)
 const wallC=I.kind==='stationb1'?'#b8bcc4':I.kind.startsWith('station')?'#eef1f6':I.kind==='drug'?'#2a2236':'#f1ece2',wh=46;
 for(let x=0;x<I.W;x++){if(D.m[0][x]!=='#')continue;poly([P(x,1),P(x+1,1),P(x+1,1,wh),P(x,1,wh)],shade(wallC,-.08),'rgba(0,0,0,.08)');if(x%3===1&&I.kind!=='drug'){poly([P(x+.2,1,14),P(x+.8,1,14),P(x+.8,1,38),P(x+.2,1,38)],'#8fd0f0');poly([P(x+.47,1,14),P(x+.53,1,14),P(x+.53,1,38),P(x+.47,1,38)],'#fff')}}
 for(let y=0;y<I.H;y++){if(D.m[y][0]!=='#')continue;poly([P(1,y),P(1,y+1),P(1,y+1,wh),P(1,y,wh)],shade(wallC,-.18),'rgba(0,0,0,.08)');if(y%3===1&&I.kind!=='drug'){poly([P(1,y+.2,14),P(1,y+.8,14),P(1,y+.8,38),P(1,y+.2,38)],'#7cc0e4')}}
 poly([P(1,1,wh),P(I.W,1,wh),P(I.W,1,wh+4),P(1,1,wh+4)],'#b8bcc6');
 if(I.kind.startsWith('station')){for(let x=1;x<I.W-1;x++){if(D.m[0][x]!=='#'||x%3===1)continue;const k=(x*7+I.kind.length)%6,w1=(z0,z1,u0,u1,col)=>poly([P(x+u0,1,z0),P(x+u1,1,z0),P(x+u1,1,z1),P(x+u0,1,z1)],col);
   if(k===0){w1(22,36,.2,.8,'#f4f4f4');w1(24,34,.25,.75,'#2f5bb7');w1(28,30,.3,.7,'#f5c518')}
   else if(k===1){const q=P(x+.5,1,32);c.fillStyle='#fff';c.strokeStyle='#333';c.lineWidth=2;c.beginPath();c.arc(q[0],q[1],5*s*.7,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0],q[1]-3.5*s*.7);c.moveTo(q[0],q[1]);c.lineTo(q[0]+2.5*s*.7,q[1]);c.stroke()}
   else if(k===2){w1(4,14,.4,.6,'#d63a2a');w1(14,16,.43,.57,'#222')}
   else if(k===3){w1(38,42,.35,.65,'#2a2d36');const q=P(x+.5,1,40);c.fillStyle=((T*2)|0)%2?'#e0574f':'#5a2020';c.fillRect(q[0]-1,q[1]-1,3,3)}
   else if(k===4){w1(18,34,.1,.9,'#b98a52');w1(19,33,.14,.86,'#d8c79c');for(let i=0;i<4;i++)w1(21+i*3,23+i*3,.2+i*.12,.32+i*.12,['#fff','#ffe9a8','#cfe6ff','#ffd0d0'][i])}
   else{w1(30,40,.15,.85,'#e9ecf1');w1(31,32,.2,.8,'#aab0ba')}}}
 // drawable list sorted by depth
 const L=[];const add=(d,f)=>L.push([d,f]);
 for(let y=1;y<I.H;y++)for(let x=1;x<I.W;x++){if(!vis(x,y))continue;const ch=D.m[y][x],dp=x+y;
  if(ch==='#'){if(y===I.H-1||x===I.W-1||(I.kind==='prison'&&y>0&&x>0))add(dp,()=>box(x,y,1,1,I.kind==='prison'&&y>0&&x>0&&y<I.H-1&&x<I.W-1?10:6,'#b8bcc4','#8d929c','#7a7f88'));else add(dp,()=>{const hh=I.kind.startsWith('station')?12:22;box(x,y,1,1,hh,shade(wallC,.02),shade(wallC,-.1),shade(wallC,-.22));if(I.kind.startsWith('station'))poly([P(x,y,hh),P(x+1,y,hh),P(x+1,y+1,hh),P(x,y+1,hh)],'#5a6070')});continue}
  if(ch==='b')add(dp,()=>{box(x,y,1,1,9,'#f4f4f8','#c9ccd6','#b8bcc6');poly([P(x,y+.35,9.5),P(x+1,y+.35,9.5),P(x+1,y+1,9.5),P(x,y+1,9.5)],'#6f93d8')});
  if(ch==='t')add(dp,()=>box(x+.1,y+.1,.8,.8,14,'#9a6a44','#7a5236','#6a4630'));
  if(ch==='k'&&I.kind!=='station')add(dp,()=>{box(x,y,1,1,18,'#e6e8ec','#b9bdc6','#a3a8b2');poly([P(x+.3,y+.3,18.5),P(x+.7,y+.3,18.5),P(x+.7,y+.7,18.5),P(x+.3,y+.7,18.5)],'#8a93a3')});
  if(ch==='S')add(dp,()=>{box(x,y+.2,1,.6,30,'#8a5f3c','#6e4a2e','#5e3f28');for(let i=0;i<3;i++)poly([P(x+.1+i*.3,y+.8,8+i*7),P(x+.35+i*.3,y+.8,8+i*7),P(x+.35+i*.3,y+.8,13+i*7),P(x+.1+i*.3,y+.8,13+i*7)],['#e0574f','#3fcf8e','#f5c518'][i])});
  if(ch==='s')add(dp,()=>box(x,y,1,1,11,'#7a4a8a','#5e3a6e','#4e2f5c'));
  if(ch==='+'&&I.kind==='prison'){const open=jailOpen();add(dp+.2,()=>{c.strokeStyle='#4a4f5a';c.lineWidth=Math.max(1.5,s*.8);if(open){for(const i of [0,4]){const a=P(x+i/4,y+.5),b2=P(x+i/4,y+.5,34);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b2[0],b2[1]);c.stroke()}c.strokeStyle='rgba(74,79,90,.55)';for(let i=1;i<=3;i++){const a=P(x+.02,y+.5-i*.2),b2=P(x+.02,y+.5-i*.2,34);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b2[0],b2[1]);c.stroke()}}else{for(let i=0;i<=4;i++){const a=P(x+i/4,y+.5),b2=P(x+i/4,y+.5,34);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b2[0],b2[1]);c.stroke()}const q=P(x+.5,y+.5,16);c.fillStyle='#c9a23a';c.fillRect(q[0]-2,q[1]-2,4,4)}const t1=P(x,y+.5,34),t2=P(x+1,y+.5,34);c.lineWidth=Math.max(2,s);c.strokeStyle='#4a4f5a';c.beginPath();c.moveTo(t1[0],t1[1]);c.lineTo(t2[0],t2[1]);c.stroke()});continue}
  if(I.kind==='prison'&&ch==='m')add(dp,()=>{bx3(x+.1,y+.2,0,.8,.6,10,'#8a8f99','#6a707a','#5a5f68');bx3(x+.2,y+.3,10,.5,.3,5,'#e8eaee','#c9ccd4','#aeb2ba');fr(x+.25,y+.6,14,.08,4,'#333');bx3(x+.55,y+.35,10,.3,.25,1,['#d06a8a','#2f5bb7','#f5c518'][x%3],'#888','#777')});
  if(I.kind==='prison'&&ch==='H')add(dp,()=>{fr(x+.5,y+.2,0,.06,44,'#6a6f78');fr(x+.25,y+.2,36,.55,14,'#fafafa');fr(x+.35,y+.2,38,.35,6,'#e0574f');const q=P(x+.5,y+.6,36);c.strokeStyle='#e86a2a';c.lineWidth=2;c.beginPath();c.ellipse(q[0],q[1],5*s*.7,2*s*.7,0,0,7);c.stroke()});
  if(I.kind==='prison'&&ch==='j')add(dp,()=>{bx3(x,y+.35,4,1,.35,2,'#a8784e','#8a5f3c','#6e4a2e');fr(x+.1,y+.7,0,.06,4,'#555');fr(x+.84,y+.7,0,.06,4,'#555')});
  if(ch==='c'&&I.kind==='prison'){add(dp+.2,()=>{c.strokeStyle='#4a4f5a';c.lineWidth=Math.max(1.5,s*.8);for(let i=0;i<=4;i++){const a=P(x+i/4,y+.5),b2=P(x+i/4,y+.5,34);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b2[0],b2[1]);c.stroke()}const t1=P(x,y+.5,34),t2=P(x+1,y+.5,34);c.lineWidth=Math.max(2,s);c.beginPath();c.moveTo(t1[0],t1[1]);c.lineTo(t2[0],t2[1]);c.stroke();const m1=P(x,y+.5,17),m2=P(x+1,y+.5,17);c.beginPath();c.moveTo(m1[0],m1[1]);c.lineTo(m2[0],m2[1]);c.stroke()});continue}
  if(I.kind==='gang'){const key=x+','+y,dn=(I.gdone||{})[key];
   if(ch==='u')add(dp,()=>{bx3(x,y,0,1,1,10,'#2f6b45','#5a3a24','#4a2f1c');if(!dn){const q=P(x+.5,y+.5,10.5);c.fillStyle='#f4f4f4';for(let i=0;i<4;i++)c.fillRect(q[0]-8+i*5,q[1]-2+(i%2)*2,3*s*.6,4*s*.6);c.fillStyle='#e8c040';c.fillRect(q[0]+4,q[1]-4,4,3)}});
   if(ch==='Z')add(dp,()=>{bx3(x+.15,y+.2,0,.7,.6,18,'#3a3d44','#4a4e57','#2e3138');fr(x+.3,y+.8,6,.4,7,dn?'#222':'#6a6f7a');const q=P(x+.5,y+.8,12);c.fillStyle='#c9a23a';c.beginPath();c.arc(q[0],q[1],2*s*.6,0,7);c.fill()});
   if(ch==='B')add(dp,()=>{bx3(x,y+.2,0,1,.6,11,'#5a2f22','#3e1f16','#331a12');if(!dn&&x%2===0){bx3(x+.6,y+.3,11,.3,.2,1,'#f4f4f4','#ddd','#ccc');bx3(x+.2,y+.3,11,.12,.22,1,'#222','#111','#111')}});
   const mem=(lk,pose)=>{const im=MS(lk,'fq',((T*4)|0)%4,pose,0),p=P(x+.5,y+.5),kk=s*1.35;c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(p[0],p[1],6*kk,2.5*kk,0,0,7);c.fill();c.drawImage(im,Math.round(p[0]-IW(im)*kk/2),Math.round(p[1]-IH(im)*kk+2*kk),Math.round(IW(im)*kk),Math.round(IH(im)*kk));if(dn){c.fillStyle='#c9ccd4';c.fillRect(p[0]-5,p[1]-IH(im)*kk*.45,10,3)}};
   if(ch==='m')add(dp,()=>mem({k:'cit',s:['#efc39f','#dba981','#c48b62'][(x+y)%3],h:'#111',f:false,u:'#1a1a1f',p:'#1a1a1f'},dn?'rest':'idle'));
   if(ch==='Y'&&!I.kind.startsWith('station'))add(dp,()=>mem({k:'cit',s:'#dba981',h:'#555',f:false,u:'#e8e8e8',p:'#e8e8e8'},dn?'rest':'idle'));}
  if(D.food&&ch==='1'){const E=D.food==='cafe'?['☕','🍰','🧁','🥐','🍵']:['🍜','🍙','🍢','🥘','🍲'],PR=D.food==='cafe'?['4,500','6,000','3,800','3,500','5,000']:['4,000','3,500','4,500','5,000','6,000'],ix=x%5;add(dp+.05,()=>{fr(x,y+.96,10,1,26,D.food==='cafe'?'#3a2a20':'#1f3a2a');fr(x,y+.955,35,1,1.2,'#f5c518');fr(x,y+.955,10,1,1.2,'#f5c518');if(REC)return;const q=P(x+.5,y+.96,27),k=s*1.35;c.font=Math.round(7*k)+'px sans-serif';c.textAlign='center';c.fillText(E[ix],q[0],q[1]);const q2=P(x+.5,y+.96,16);c.font='bold '+Math.round(3.4*k)+'px sans-serif';c.fillStyle='#ffe98a';c.fillText(PR[ix],q2[0],q2[1])})}
  if(D.food&&ch==='2')add(dp,()=>{const T2=performance.now()/1000;bx3(x+.04,y+.1,0,.92,.8,13,'#3a3d46','#c9ccd4','#aeb2ba');bx3(x+.2,y+.3,13,.24,.24,.6,'#1a1a1a','#1a1a1a','#1a1a1a');bx3(x+.56,y+.3,13,.24,.24,.6,'#1a1a1a','#1a1a1a','#1a1a1a');if(((T2*7+x)|0)%2)bx3(x+.24,y+.34,13.6,.16,.16,1.2,'#ff8a2a','#ff6a1a','#ff6a1a');bx3(x+.5,y+.28,13.6,.36,.3,5,D.food==='cafe'?'#d8d8e0':'#e0483a','#b83a2e','#9a3026');if(!REC&&((T2*2+x)|0)%3){const q=P(x+.68,y+.4,22+(T2*6%6));c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.arc(q[0],q[1],2.2*s,0,7);c.fill()}});
  if(D.food&&ch==='3')add(dp,()=>{bx3(x,y+.1,0,1,.8,13,'#f0e2c8','#c49a6a','#a87e52');bx3(x+.25,y+.3,13,.5,.35,3,'#2a2d36','#3a3d46','#22252c');bx3(x+.3,y+.35,16,.4,.08,6,'#2a2d36','#2a2d36','#22252c');fr(x+.34,y+.43,17,.32,4,'#6ad0ff');bx3(x+.05,y+.82,4,.9,.06,6,'#f5c518','#f5c518','#d4a800')});
  if(D.food&&ch==='4')add(dp+.1,()=>{bx3(x+.08,y+.08,0,.84,.84,10,D.food==='cafe'?'#f6efe4':'#fff7ea','#c49a6a','#a87e52');fr(x+.46,y+.9,0,.08,10,'#8a6a4a');bx3(x+.22,y+.22,10,.28,.28,.8,'#ffffff','#e6e6ea','#dcdce2');bx3(x+.28,y+.28,10.8,.16,.16,1,D.food==='cafe'?'#7a4a2a':'#e0483a','#c0382a','#a83024');bx3(x+.58,y+.55,10,.2,.2,2.6,'#ffffff','#e6e6ea','#dcdce2')});
  if(D.food&&ch==='5')add(dp,()=>{bx3(x,y+.1,0,1,.8,12,'#f4f4f8','#e6c9d8','#d8b4c6');const CK=['#ff9ab8','#fff0b0','#8a5a3a','#b8e0a0'];for(let i=0;i<2;i++)bx3(x+.15+i*.42,y+.35,12,.28,.28,3.2,CK[(x+i)%4],CK[(x+i+1)%4],CK[(x+i+2)%4]);fr(x+.03,y+.9,12,.94,8,'rgba(190,225,255,.45)');fr(x+.03,y+.9,20,.94,.8,'#e6c9d8')});
  if(D.food&&ch==='6')add(dp,()=>{bx3(x,y+.1,0,1,.8,13,'#3a2a20','#5a4030','#4a3426');bx3(x+.15,y+.25,13,.7,.45,10,'#d8dbe2','#eef0f4','#b8bcc6');fr(x+.2,y+.71,18,.18,2.2,'#e0483a');fr(x+.6,y+.71,18,.18,2.2,'#3ccf6a');bx3(x+.32,y+.62,13,.14,.14,2.4,'#ffffff','#eee','#ddd');bx3(x+.58,y+.62,13,.14,.14,2.4,'#ffffff','#eee','#ddd')});
  if(D.food&&ch==='7'){const CC=D.food==='cafe'?['#a8d8c8','#8ac4b2','#74ae9c']:['#ffb3c6','#f298b0','#e08098'];add(dp-.3,()=>{bx3(x+.2,y+.2,0,.6,.6,6,CC[0],CC[1],CC[2]);const bx=D.m[y][x+1]==='4'?x+.1:D.m[y][x-1]==='4'?x+.78:x+.2,by=D.m[y+1]&&D.m[y+1][x]==='4'?y+.1:y+.78;if(D.m[y][x+1]==='4'||D.m[y][x-1]==='4')bx3(bx,y+.2,6,.12,.6,8,CC[0],CC[1],CC[2]);else bx3(x+.2,by,6,.6,.12,8,CC[0],CC[1],CC[2])})}
  if(D.food&&ch==='c')add(dp,()=>{bx3(x,y+.1,0,1,.8,12,D.food==='cafe'?'#e9dcc6':'#fff2dc','#c49a6a','#a87e52');fr(x,y+.9,3,1,6,D.food==='cafe'?'#3c7a5a':'#e0483a')});
  if(ch==='o'&&!I.kind.startsWith('station'))add(dp,()=>{bx3(x+.3,y+.2,0,.4,.45,7,'#e8eaee','#c9ccd4','#b8bcc6');bx3(x+.3,y+.15,7,.4,.12,5,'#dfe2e8','#c0c4cc','#aeb2ba');const q=P(x+.5,y+.45,7.2);c.fillStyle='#8aa0b8';c.beginPath();c.ellipse(q[0],q[1],3*s*.6,1.6*s*.6,0,0,7);c.fill()});
  if(ch==='n')add(dp,()=>{bx3(x,y+.4,0,1,.4,11,'#c9a77a','#a3825a','#8f6d46');fr(x+.05,y+.6,11,.9,20,'rgba(170,210,240,.45)');fr(x+.05,y+.6,11,.9,1,'#9aa0aa');fr(x+.05,y+.6,30,.9,1,'#9aa0aa')});
  if(ch==='c'){if(I.kind==='station')add(dp,()=>{box(x,y,1,1,2,'#666','#555','#444');c.strokeStyle='#3a3d44';c.lineWidth=2;for(let i=0;i<=4;i++){const a=P(x+i/4,y+1),b2=P(x+i/4,y+1,40);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b2[0],b2[1]);c.stroke()}});else if(!D.food)add(dp,()=>box(x,y,1,1,16,'#f4f4f8','#c9ccd6','#b8bcc6'))}
  if(I.kind.startsWith('station')&&'JGYNKqVoZxrU'.includes(ch)){
   if(ch==='J'&&D.m[y][x+1]==='J')add(dp+.6,()=>{bx3(x,y+.3,0,2,.7,12,'#6a3a22','#4a2816','#3e2212');fr(x+.1,y+1,2,1.8,8,'#5a3020');bx3(x+.8,y+.4,12,.4,.06,8,'#2a2d36','#33363f','#24272d');fr(x+.83,y+.46,13,.34,6,'#4a90e8');bx3(x+1.5,y+.5,12,.3,.2,.5,'#f4f4f4','#ddd','#ccc');bx3(x+.2,y+.45,12,.3,.15,3,'#c9a23a','#a8821a','#8a6a10');
    const im=MS({k:'det',s:'#efc39f',h:'#888',f:false},'fq',((T*3)|0)%4,'work',0),p=P(x+1,y+.15),kk=s*1.35;c.drawImage(im,Math.round(p[0]-IW(im)*kk/2),Math.round(p[1]-IH(im)*kk+2*kk),Math.round(IW(im)*kk),Math.round(IH(im)*kk))});
   if(ch==='G')add(dp,()=>{fr(x+.5,y+.5,0,.03,34,'#c9a23a');const tg=x%2===1;fr(x+.53,y+.5,22,.4,12,tg?'#fafafa':'#1d3a8a');if(tg){const q=P(x+.73,y+.5,28);c.fillStyle='#d33';c.beginPath();c.arc(q[0],q[1],2.2*s*.6,Math.PI,0);c.fill();c.fillStyle='#1d4aaa';c.beginPath();c.arc(q[0],q[1],2.2*s*.6,0,Math.PI);c.fill()}else{const q=P(x+.73,y+.5,28);c.fillStyle='#f5c518';c.fillRect(q[0]-2,q[1]-2,4,4)}});
   if(ch==='Y')add(dp,()=>{bx3(x+.1,y+.5,0,.8,.45,28,'#6a4a2a','#7a5432','#5a3a20');fr(x+.14,y+.95,3,.72,22,'rgba(200,230,250,.55)');for(let i=0;i<3;i++){fr(x+.2+i*.22,y+.95,8,.1,5,'#e8c040');fr(x+.2+i*.22,y+.95,17,.1,4,'#c9ccd4')}});
   if(ch==='N')add(dp,()=>{bx3(x,y+.1,10,1,.8,2,'#a8784e','#8a5f3c','#6e4a2e');if(x%2)fr(x+.48,y+.9,0,.04,10,'#555');bx3(x+.3,y+.3,12,.35,.25,.4,'#fafafa','#ddd','#ccc')});
   if(ch==='K')add(dp,()=>{bx3(x+.1,y+.3,0,.8,.6,32,'#20232b','#2a2e38','#181a20');for(let i=0;i<6;i++){fr(x+.15,y+.9,3+i*4.8,.7,3.5,'#2e333e');const on=((T*6+i*3+x)|0)%5;fr(x+.2,y+.9,4+i*4.8,.06,1,on?'#3fcf8e':'#0a3a20');fr(x+.3,y+.9,4+i*4.8,.06,1,on%2?'#4aa3ff':'#0a2040')}});
   if(ch==='q')add(dp,()=>{bx3(x+.1,y+.4,0,.8,.5,12,'#c9a77a','#8f6d46','#7a5a38');bx3(x+.25,y+.5,12,.3,.3,9,'#2a2d36','#33363f','#24272d');fr(x+.3,y+.8,15,.2,2,'#e0574f');bx3(x+.6,y+.5,12,.12,.12,3,'#fff','#ddd','#ccc');const q=P(x+.66,y+.56,16+((T*20)%8));c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.arc(q[0],q[1],1.5*s*.6,0,7);c.fill()});
   if(ch==='V')add(dp+.5,()=>{const cl=x%2?'#f4f4f8':'#1d2a44';bx3(x-.3,y+.2,2,1.6,.7,6,cl,shade(cl,-.15),shade(cl,-.3));bx3(x+.05,y+.28,8,.85,.55,4,'#3a5a80','#2a4060','#203450');bx3(x+.35,y+.4,12,.3,.3,1.5,'#e0574f','#2f5bb7','#2f5bb7');fr(x-.25,y+.9,3,1.5,2,'#2f5bb7');for(const wx of [0,.95])bx3(x-.15+wx,y+.85,0,.3,.1,3,'#111','#111','#111')});
   if(ch==='o')add(dp,()=>{bx3(x+.3,y+.3,0,.4,.4,46,'#c9ccd4','#aeb2ba','#9aa0a8');fr(x+.3,y+.7,10,.4,3,'#e8d36a');fr(x+.3,y+.7,16,.4,3,'#222')});
   if(ch==='Z')add(dp,()=>{bx3(x+.05,y+.3,0,.9,.6,26,'rgba(150,160,175,.35)','rgba(120,130,145,.5)','rgba(100,110,125,.5)');c.strokeStyle='rgba(60,65,75,.7)';c.lineWidth=1;for(let i=0;i<=5;i++){const a=P(x+.05+i*.18,y+.9,0),b2=P(x+.05+i*.18,y+.9,26);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b2[0],b2[1]);c.stroke()}for(let i=0;i<3;i++)bx3(x+.15+i*.25,y+.45,i*8+1,.2,.3,5,['#c9a77a','#e8eaee','#8a6a4a'][i],'#8f6d46','#7a5a38');fr(x+.4,y+.9,14,.2,2,'#e0574f')});
   if(ch==='x')add(dp,()=>{fr(x+.48,y+.5,0,.04,20,'#555');fr(x+.25,y+.5,14,.5,18,'#f4f0e4');const q=P(x+.5,y+.5,23);c.strokeStyle='#222';c.lineWidth=Math.max(1,s*.4);for(const r of [5,3.2,1.5]){c.beginPath();c.arc(q[0],q[1],r*s*.6,0,7);c.stroke()}c.fillStyle='#222';c.beginPath();c.arc(q[0],q[1]-6*s*.6,2.4*s*.6,0,7);c.fill()});
   if(ch==='r')add(dp,()=>{bx3(x,y+.2,0,1,.15,16,'#6a707a','#555b64','#4a4f58');bx3(x+.1,y+.05,10,.8,.3,1,'#8a8f99','#6a6f78','#5a5f68');if(x%3===0){const im=MS({k:'patrol',s:'#efc39f',h:'#222',f:false},'b',0,'idle',0),p=P(x+.5,y+.75),kk=s*1.35;c.drawImage(im,Math.round(p[0]-IW(im)*kk/2),Math.round(p[1]-IH(im)*kk+2*kk),Math.round(IW(im)*kk),Math.round(IH(im)*kk));if(((T*1.3+x)|0)%3===0){const f=P(x+.5,y-.2,14);c.fillStyle='#ffd34a';c.beginPath();c.arc(f[0],f[1],2*s*.6,0,7);c.fill()}}});
   if(ch==='U')add(dp,()=>{for(let i=0;i<4;i++)bx3(x+.05,y+.1+i*.2,i*4,.9,.2,4,'#c9ccd4','#aeb2ba','#9aa0a8');fr(x+.05,y+.1,16,.9,1,'#5a6070');const q=P(x+.5,y+.2,26);c.fillStyle='#3fae6a';c.fillRect(q[0]-6,q[1]-4,12,8);c.fillStyle='#fff';c.font='bold 8px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('▲▼',q[0],q[1])});}
  if((I.kind.startsWith('station')||I.kind==='prison')&&'MhkAL'.includes(ch)){
   if(ch==='M')add(dp,()=>{bx3(x,y+.05,0,1,.25,34,'#2a2d36','#3a3d46','#22252c');for(let r=0;r<2;r++){const on=((T*1.5+x+r)|0)%4;fr(x+.06,y+.3,8+r*12,.88,10,['#2f6bd6','#3fae6a','#4a90e8','#d0a030'][(x+r+on)%4]);fr(x+.12,y+.3,12+r*12,.5,1,'rgba(255,255,255,.6)');fr(x+.12,y+.3,14+r*12,.3,1,'rgba(255,255,255,.4)')}});
   if(ch==='h')add(dp,()=>{bx3(x+.08,y+.2,0,.84,.6,5,'#3a5a9a','#2f4a80','#263d6a');bx3(x+.08,y+.15,0,.84,.12,11,'#4a6aaa','#2f4a80','#263d6a');fr(x+.48,y+.8,0,.04,5,'#888')});
   if(ch==='k')add(dp,()=>{bx3(x+.25,y+.3,0,.5,.4,20,'#e8eaee','#cfd3da','#b8bcc6');fr(x+.3,y+.7,12,.4,6,'#2f5bb7');fr(x+.35,y+.7,14,.3,2,'#9fd0ff');fr(x+.4,y+.7,7,.2,1,'#222')});
   if(ch==='A')add(dp,()=>{bx3(x+.05,y+.4,0,.9,.55,26,'#4a5060','#5a6070','#3a404e');for(let i=0;i<3;i++){fr(x+.12+i*.27,y+.95,4,.2,19,'#2e333e');fr(x+.2+i*.27,y+.95,12,.04,3,'#c9a23a')}fr(x+.1,y+.95,24,.8,1,'#e0574f')});
   if(ch==='L')add(dp,()=>{bx3(x+.05,y+.4,0,.9,.5,24,'#8a94a8','#9aa4b8','#6a7488');fr(x+.48,y+.9,2,.04,20,'#5a6478');for(let i=0;i<3;i++){fr(x+.15,y+.9,18-i*2,.2,.6,'#5a6478');fr(x+.65,y+.9,18-i*2,.2,.6,'#5a6478')}});}
  else if(ch==='M')add(dp,()=>{box(x+.1,y+.1,.8,.8,14,'#cfd3da','#aab0ba','#959ba6');box(x+.3,y+.3,.4,.15,12,'#222','#222','#111');const on=(T*2|0)%2;poly([P(x+.3,y+.3,16),P(x+.7,y+.3,16),P(x+.7,y+.3,24),P(x+.3,y+.3,24)],on?'#4af':'#38c')});
  if(ch==='L'&&I.kind!=='station')add(dp,()=>{box(x,y,1,1,16,'#f4f4f8','#c9ccd6','#b8bcc6');box(x+.3,y+.3,.4,.4,6,'#555','#444','#333')});
  if(ch==='R'&&I.kind!=='station')add(dp,()=>{box(x,y+.1,1,.8,14,'#9a6a44','#7a5236','#6a4630');box(x+.35,y+.2,.3,.1,10,'#222','#222','#111')});
  if(ch==='P'&&I.kind==='station')add(dp,()=>{box(x,y+.6,1,.15,36,'#1d2a44','#1d2a44','#14203a');for(let i=0;i<4;i++)poly([P(x+.15+i*.2,y+.6,18+i%2*8),P(x+.25+i*.2,y+.6,18+i%2*8),P(x+.25+i*.2,y+.6,22+i%2*8),P(x+.15+i*.2,y+.6,22+i%2*8)],['#f5c518','#e0574f','#3fcf8e','#4ab0d9'][i])});
  if(ch==='I')add(dp,()=>box(x+.15,y+.15,.7,.7,13,'#9aa0aa','#7d828c','#6a6f78'));
  if(ch==='E'&&I.kind==='station')add(dp,()=>{box(x,y+.3,1,.5,36,'#3a4a6a','#2e3c58','#263248');poly([P(x+.2,y+.8,20),P(x+.8,y+.8,20),P(x+.8,y+.8,22),P(x+.2,y+.8,22)],'#f5c518')});
  if(ch==='E'&&I.kind!=='station')add(dp-.1,()=>{if(I.ev[x+','+y]){box(x+.35,y+.35,.3,.3,6,'#f5c518','#d4a612','#b88f0a')}else{const p=P(x+.5,y+.5);c.fillStyle='#8a1a1a';c.beginPath();c.ellipse(p[0],p[1],5*s,2*s,0,0,7);c.fill()}});
  if(ch==='T')add(dp,()=>{box(x,y+.7,1,.1,40,'#3a5a8a','#2e4870','#263c60');poly([P(x+.4,y+.8,10),P(x+.6,y+.8,10),P(x+.6,y+.8,30),P(x+.4,y+.8,30)],'#f5c518')});
  if(ch==='w')add(dp,()=>box(x+.8,y,.2,1,34,'#9fd0ff','#8fc0ef','#7fb0df'));
  const bx3=(x0,y0,z,w,d,h,top,lc,rc)=>{if(REC){REC.b.push([x0,y0,z,w,d,h,top,lc]);return}poly([P(x0,y0+d,z),P(x0+w,y0+d,z),P(x0+w,y0+d,z+h),P(x0,y0+d,z+h)],lc);poly([P(x0+w,y0,z),P(x0+w,y0+d,z),P(x0+w,y0+d,z+h),P(x0+w,y0,z+h)],rc);poly([P(x0,y0,z+h),P(x0+w,y0,z+h),P(x0+w,y0+d,z+h),P(x0,y0+d,z+h)],top)};
  const fr=(x0,y0,z0,w,h,col)=>{if(REC){REC.b.push([x0,y0-.03,z0,w,.06,h,col,col]);return}poly([P(x0,y0,z0),P(x0+w,y0,z0),P(x0+w,y0,z0+h),P(x0,y0,z0+h)],col)};
  if(ch==='d'||ch==='e'){const seat=ch==='d',lk=WLOOK[(x*7+y*3)%WLOOK.length],ph=(x*13+y*7)%10;
   add(dp-.45,()=>{bx3(x+.32,y-.18,6,.36,.12,14,'#2e3138','#3a3d46','#2a2d34');bx3(x+.3,y-.05,5,.4,.3,2,'#3a3d46','#2e3138','#24272d')});
   if(seat)add(dp-.4,()=>{const im=MS(lk,'fq',((T*6+ph)|0)%4,'work',0),p=P(x+.5,y+.05),k=s*1.35;c.drawImage(im,Math.round(p[0]-IW(im)*k/2),Math.round(p[1]-IH(im)*k+2*k),Math.round(IW(im)*k),Math.round(IH(im)*k))});
   add(dp,()=>{bx3(x+.04,y+.2,0,.92,.62,11,'#c9a77a','#8f6d46','#7a5a38');fr(x+.12,y+.82,2,.3,7,'#a3825a');fr(x+.6,y+.82,2,.3,7,'#a3825a');poly([P(x+.12,y+.82,5.5),P(x+.42,y+.82,5.5),P(x+.42,y+.82,6),P(x+.12,y+.82,6)],'#5a4028');
    bx3(x+.28,y+.3,11,.44,.06,11,'#2b2e36','#33363f','#24272d');const gl=(T*2+x)%3<1.5;fr(x+.31,y+.36,12,.38,9,gl?'#5aa8ff':'#4a90e8');fr(x+.34,y+.36,15,.2,1,'rgba(255,255,255,.7)');fr(x+.34,y+.36,17,.14,1,'rgba(255,255,255,.5)');bx3(x+.46,y+.36,11,.08,.08,0,'#222','#222','#222');
    bx3(x+.3,y+.5,11,.4,.14,1,'#e8eaee','#c9ccd4','#b8bcc6');poly([P(x+.75,y+.3,11.2),P(x+.9,y+.3,11.2),P(x+.9,y+.5,11.2),P(x+.75,y+.5,11.2)],'#f8f8f8');bx3(x+.1,y+.32,11,.1,.1,4,'#f5f5f5','#d8d8d8','#c8c8c8')})}
  if(ch==='p')add(dp,()=>{bx3(x+.3,y+.3,0,.4,.4,8,'#7a4a2e','#a0623a','#8a5230');const q=P(x+.5,y+.5,14);c.fillStyle='#2f7a3a';for(const [dx,dy,r] of [[0,-6,7],[-6,-2,6],[6,-2,6],[-3,-10,5],[4,-11,5]]){c.beginPath();c.ellipse(q[0]+dx*s*.7,q[1]+dy*s*.7,r*s*.7,r*s*.55,0,0,7);c.fill()}c.fillStyle='#4aa056';for(const [dx,dy] of [[-2,-8],[3,-5],[-5,-3]]){c.beginPath();c.ellipse(q[0]+dx*s*.7,q[1]+dy*s*.7,2.5*s*.7,2*s*.7,0,0,7);c.fill()}});
  if(ch==='v')add(dp,()=>{bx3(x+.1,y+.25,0,.8,.6,34,'#c22a2a','#d83a34','#a82424');fr(x+.18,y+.85,8,.64,22,'#f2f4f8');for(let r=0;r<4;r++)for(let k2=0;k2<4;k2++)fr(x+.22+k2*.15,y+.85,12+r*5,.09,3,['#2f5bb7','#f5c518','#3fcf8e','#e0574f'][(r+k2)%4]);fr(x+.25,y+.85,3,.5,3,'#222')});
  if(ch==='W')add(dp,()=>{fr(x+.15,y+.6,0,.04,26,'#8a8f99');fr(x+.85,y+.6,0,.04,26,'#8a8f99');fr(x+.08,y+.6,14,.84,18,'#9aa0aa');fr(x+.11,y+.6,15,.78,16,'#fbfbfd');for(let i=0;i<4;i++)fr(x+.16,y+.6,26-i*3.2,.3+((i*37)%30)/100,.8,i%2?'#e0574f':'#2f5bb7');fr(x+.6,y+.6,18,.2,5,'rgba(224,87,79,.6)')});
  if(ch==='l')add(dp,()=>{bx3(x+.05,y+.55,0,.9,.4,30,'#8a5f3c','#a06e46','#6e4a2e');for(let r=0;r<3;r++){fr(x+.08,y+.95,3+r*9,.84,7,'#5a3c24');for(let k2=0;k2<7;k2++)fr(x+.1+k2*.115,y+.95,3.5+r*9,.08,5+((k2*r+k2)%3),['#e0574f','#2f5bb7','#f5c518','#3fcf8e','#e8edf7','#7a3a8a','#f08a24'][(k2+r*2)%7])}});
  if(ch==='F')add(dp,()=>{bx3(x+.15,y+.4,0,.7,.5,22,'#b8bec8','#9aa0aa','#848a94');for(let r=0;r<3;r++){fr(x+.18,y+.9,2+r*7,.64,.6,'#6a707a');fr(x+.42,y+.9,5+r*7,.16,1,'#3a3d44')}});
  if(ch==='Q')add(dp,()=>{bx3(x+.3,y+.3,0,.4,.4,16,'#e8eaee','#cfd3da','#b8bcc6');const q=P(x+.5,y+.5,24);c.fillStyle='rgba(90,170,240,.8)';c.beginPath();c.ellipse(q[0],q[1],5*s*.7,7*s*.7,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.6)';c.fillRect(q[0]-2*s*.7,q[1]-4*s*.7,1.5*s*.7,5*s*.7)});
  if(ch==='f')add(dp,()=>{bx3(x,y+.2,0,1,.7,6,'#5a7ab0','#4a6aa0','#3e5a8a');bx3(x,y+.15,0,1,.18,14,'#6a8ac0','#4a6aa0','#3e5a8a');poly([P(x+.08,y+.35,6.5),P(x+.92,y+.35,6.5),P(x+.92,y+.85,6.5),P(x+.08,y+.85,6.5)],'#7a9ad0')});
  if(ch==='g')add(dp,()=>{bx3(x+.15,y+.15,0,.7,.7,6,'rgba(200,225,240,.85)','#9aa0aa','#848a94');const q=P(x+.5,y+.5,7);c.fillStyle='#fff';c.fillRect(q[0]-3*s*.7,q[1]-2*s*.7,6*s*.7,3*s*.7)});
  if(ch==='R'&&I.kind==='station')add(dp+.01,()=>{bx3(x,y+.55,0,1,.4,13,'#c9a77a','#f4f4f8','#d8dbe2');fr(x,y+.95,3,1,2,'#2f5bb7');bx3(x+.3,y+.45,13,.4,.06,9,'#2b2e36','#33363f','#24272d');fr(x+.33,y+.51,14,.34,7,'#4a90e8')});
  // people at hotspots
  const spr=(Lk,view,pose,flip,sc2,ox,oy,fr)=>{const im=MS(ISOL[Lk],view,fr??((T*4|0)%4),pose,flip);const p=P(x+.5+(ox||0),y+.5+(oy||0));const k=s*1.35*(sc2||1);c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(p[0],p[1],6*k,2.5*k,0,0,7);c.fill();c.drawImage(im,Math.round(p[0]-IW(im)*k/2),Math.round(p[1]-IH(im)*k+2*k),Math.round(IW(im)*k),Math.round(IH(im)*k))};
  if(ch==='R'&&((D.ux?D.ux[x]:x)===3&&(!D.ux||D.ux[x-1]!==3)||(D.ux?D.ux[x]:x)===5&&(!D.ux||D.ux[x-1]!==5)||I.kind!=='station'))add(dp-.2,()=>spr((D.ux?D.ux[x]:x)===3?'clerk2':'desk','fq','work',0,1,0,-.1));
  if(ch==='P'&&I.kind==='station')add(dp+.5,()=>spr('chief','fq','walk',1,1,0,-.1,0));
  if(ch==='c'&&I.kind==='station'&&!(D.ux&&D.ux[x-1]===D.ux[x])&&!(D.uy&&D.uy[y-1]===D.uy[y])){const ci=[18,21,24,27].indexOf(D.ux?D.ux[x]:x),cu=ci>=0?(FS.cells||[])[ci]:null;if(cu&&cu!==I.intgWho)add(dp+1.2,()=>spr('cell','f','rest',0,.9,.5,1.4,0))}
  if(ch==='I'&&I.kind==='station'&&(D.ux?D.ux[x]:x)===22&&!(D.ux&&D.ux[x-1]===22)&&!(D.uy&&D.uy[y-1]===D.uy[y])&&I.intgWho)add(dp+.3,()=>spr('cell','fq','rest',0,.9,1.2,.6,0));
  if(ch==='C')add(dp,()=>spr('clerk','fq','walk',0,1,0,0,0));
  if(false){const k=(x-2)/3+(y===7?6:0),L0=inmates()[k];if(L0)add(dp+.1,()=>{const sk=['#efc39f','#dba981','#f7d6b8','#c48b62'][k%4],lk={k:'cit',s:sk,h:['#1a1a1a','#3a2a1a','#555','#2a1f18'][k%4],f:false,u:'#7f9ab3',p:'#6d86a0'},act=((T*.25+k*1.7)|0)%3,pose=act===0?'rest':act===1?'idle':'walk',im=MS(lk,y===2?'f':'b',((T*3)|0)%4,pose,k%2===1),p=P(x-.5+(act===2?Math.sin(T+k)*.3:0),y+.5),kk=s*1.35;c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(p[0],p[1],6*kk,2.5*kk,0,0,7);c.fill();c.drawImage(im,Math.round(p[0]-IW(im)*kk/2),Math.round(p[1]-IH(im)*kk+2*kk),Math.round(IW(im)*kk),Math.round(IH(im)*kk));
    if(L0.real){c.font='11px "Do Hyeon",sans-serif';const tw=c.measureText(L0.name).width+10;c.fillStyle='rgba(245,197,24,.95)';c.fillRect(p[0]-tw/2,p[1]-IH(im)*kk-6,tw,15);c.fillStyle='#1b1400';c.textAlign='center';c.textBaseline='middle';c.fillText(L0.name,p[0],p[1]-IH(im)*kk+1.5)}})}
  if(ch==='G'&&!I.kind.startsWith('station'))add(dp,()=>{const gx=Math.sin(T*.35+x)*3,im=MS({k:'patrol',s:'#efc39f',h:'#222',f:false,u:'#2a3a2a'},Math.cos(T*.35+x)>0?'s':'s',((T*5)|0)%4,'walk',Math.cos(T*.35+x)<0),p=P(x+.5+gx,y+.5),kk=s*1.35;c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(p[0],p[1],6*kk,2.5*kk,0,0,7);c.fill();c.drawImage(im,Math.round(p[0]-IW(im)*kk/2),Math.round(p[1]-IH(im)*kk+2*kk),Math.round(IW(im)*kk),Math.round(IH(im)*kk))});
  if(ch==='K'&&!I.kind.startsWith('station'))add(dp,()=>spr('kid','fq','walk',1,.75,0,0,0));
  if(ch==='O'){const m=I.call&&I.call.maj;if(m&&!m.arrested)add(dp,()=>spr('sus','fq','walk',1,1,0,0,(T*2|0)%2))}
  if(ch==='P'&&I.kind==='drug')add(dp,()=>spr('sus','f','rest',0,1,0,0,0));
  if(ch==='V'&&!I.kind.startsWith('station')){const p0=I.call&&I.call.maj&&I.call.maj.vicP;if(!p0||!p0.gone)add(dp,()=>{const p=P(x+.5,y+.5);c.save();c.translate(p[0],p[1]);c.scale(s,s);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,0,14,5,0,0,7);c.fill();c.fillStyle='#4a6fb0';c.fillRect(-10,-6,14,6);c.fillStyle='#334a3a';c.fillRect(-18,-5,9,5);c.fillStyle='#dba981';c.beginPath();c.arc(8,-4,3.5,0,7);c.fill();if((I.call&&I.call.type)==='murder'){c.strokeStyle='#fff';c.setLineDash([2,2]);c.lineWidth=.8;c.strokeRect(-21,-9,33,11)}c.restore()})}
 }
 // KCSI inside
 const kc=I.call&&I.call.maj&&I.call.maj.kcsi;if(kc&&!kc.done){L.push([I.W/2+I.H/2,()=>{const im=MS({k:'cit',s:'#efc39f',h:'#ddd',f:false,u:'#f2f2f2',p:'#e0e0e0'},'bq',(T*4|0)%4,'work',0);const p=P(I.W/2,I.H/2);c.drawImage(im,p[0]-IW(im)*s/2,p[1]-IH(im)*s,IW(im)*s,IH(im)*s)}])}
 // partner & player
 const drawP=(Lk,gx,gy,vk,mov,fr)=>{const im=MS(ISOL[Lk],ISOV[vk],mov?fr:0,'walk',ISOF[vk]);const p=P(gx,gy),k=s*1.35;c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(p[0],p[1],6*k,2.5*k,0,0,7);c.fill();c.drawImage(im,Math.round(p[0]-IW(im)*k/2),Math.round(p[1]-IH(im)*k+2*k),Math.round(IW(im)*k),Math.round(IH(im)*k))};
 if(I.px!==undefined)L.push([I.px/16+I.py/16,()=>drawP('pt',I.px/16,I.py/16,I.pv??2,I.pmov,(T*6|0)%4)]);
 L.push([PL.x/16+PL.y/16,()=>drawP('me',PL.x/16,PL.y/16,I.vk??2,I.mov,(PL.ph|0)%4)]);
 if(I.kind==='prison')jailSim(I,D,add,P,s,c,T);
 if(I.kind.startsWith('station')||D.pub){if(!I.npcs){I.npcs=[];const fl=[];D.m.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]==='.')fl.push([x,y])});const LK=WLOOK.concat([{k:'cit',s:'#efc39f',h:'#3a2a1a',f:true,u:'#d06a8a',p:'#3a3a44'},{k:'cit',s:'#dba981',h:'#111',f:false,u:'#6a8a5a',p:'#2b3350'}]);
   if(I.kind==='station3'){let n=0;D.m.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]==='h'&&n<30){I.npcs.push({x:x+.5,y:y+.3,tx:x+.5,ty:y+.3,lk:WLOOK[n%WLOOK.length],w:0,ph:Math.random()*4,fixed:1,vk:isoView(0,-1)});n++}})}
   for(let i=0;false&&i<(D.pub?Math.max(8,Math.min(18,fl.length/45|0)):I.kind==='station'?6:4);i++){const t=pick(fl);I.npcs.push({x:t[0]+.5,y:t[1]+.5,tx:t[0]+.5,ty:t[1]+.5,lk:D.pub?CLOOK[i%CLOOK.length]:I.kind==='stationb1'?WLOOK[i%WLOOK.length]:LK[i%LK.length],w:0,ph:Math.random()*4})}I.fl=fl}
  for(const n of I.npcs){const dx=n.tx-n.x,dy=n.ty-n.y,m=Math.hypot(dx,dy);if(n.fixed){n.mv=0}else if(n.w>0){n.w-=1/60;n.mv=0}else if(m<.05){n.w=1+Math.random()*3;const t=pick(I.fl);n.tx=t[0]+.5;n.ty=t[1]+.5}else{const st=Math.min(m,1.6/60),nx=n.x+dx/m*st,ny=n.y+dy/m*st;if(inSolid(nx*16,ny*16)){const t=pick(I.fl);n.tx=t[0]+.5;n.ty=t[1]+.5;n.w=.3}else{n.x=nx;n.y=ny;n.vk=isoView(dx,dy);n.mv=1;n.ph+=1/60*6}}
   add(n.x+n.y-.2,()=>{const k=n.vk??2,im=MS(n.lk,ISOV[k],(n.ph|0)%4,n.mv?'walk':'idle',!!ISOF[k]),p=P(n.x,n.y),kk=s*1.35;c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(p[0],p[1],6*kk,2.5*kk,0,0,7);c.fill();c.drawImage(im,Math.round(p[0]-IW(im)*kk/2),Math.round(p[1]-IH(im)*kk+2*kk),Math.round(IW(im)*kk),Math.round(IH(im)*kk))})}simTick(I,D,1/60);simDraw(I,D,add,P,s,c,vis)}
 L.sort((a,b)=>a[0]-b[0]);for(const [,f] of L)f();
 if(D.zones){c.font='bold 12px "Do Hyeon",sans-serif';c.textAlign='center';c.textBaseline='middle';for(const [zx,zy,zt] of D.zones){const p=P(zx+.5,zy+.5,0),tw=c.measureText(zt).width+12;c.fillStyle='rgba(20,28,56,.78)';c.fillRect(p[0]-tw/2,p[1]-9,tw,18);c.fillStyle='#f5c518';c.fillText(zt,p[0],p[1])}}
 if(I.kind.startsWith('station')){const ws=[];D.m.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]==='d'||(r[x]==='R'&&((D.ux?D.ux[x]:x)===3||(D.ux?D.ux[x]:x)===5)))ws.push([x,y])});
  I.bubT=(I.bubT??1)-1/60;if(I.bubT<=0&&ws.length){I.bubT=2.2;const w=ws[(Math.random()*ws.length)|0];I.bubs=(I.bubs||[]).filter(b=>b.t>0);I.bubs.push({x:w[0],y:w[1],t:3,txt:IBUB[(Math.random()*IBUB.length)|0],fx:Math.random()<.5})}
  for(const bb of I.bubs||[]){bb.t-=1/60;const p=P(bb.x+.5,bb.y+.05,30),a=Math.min(1,bb.t*2);c.globalAlpha=a;
   if(bb.fx&&bb.t>1.6){const yy=p[1]-8*s-(3-bb.t)*12;c.fillStyle='#f5c518';c.strokeStyle='#8a6a00';c.lineWidth=2;c.beginPath();c.arc(p[0]-10,yy,7,0,7);c.fill();c.stroke();c.font='bold 13px "Do Hyeon",sans-serif';c.textAlign='left';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='#1b2040';c.strokeText('+'+(1+((bb.x+bb.y)%3)),p[0],yy);c.fillStyle='#fff';c.fillText('+'+(1+((bb.x+bb.y)%3)),p[0],yy)}
   else{c.font='13px "Do Hyeon",sans-serif';const tw=c.measureText(bb.txt).width+16,bx=p[0]-tw/2,by=p[1]-12*s;c.fillStyle='#eef6ff';c.strokeStyle='#2a3a5a';c.lineWidth=2;c.beginPath();c.moveTo(bx+8,by);c.arcTo(bx+tw,by,bx+tw,by+22,8);c.arcTo(bx+tw,by+22,bx,by+22,8);c.lineTo(p[0]+4,by+22);c.lineTo(p[0],by+28);c.lineTo(p[0]-4,by+22);c.arcTo(bx,by+22,bx,by,8);c.arcTo(bx,by,bx+tw,by,8);c.closePath();c.fill();c.stroke();c.fillStyle='#1b2040';c.textAlign='center';c.textBaseline='middle';c.fillText(bb.txt,p[0],by+11)}
   c.globalAlpha=1}}
 // hotspot highlight & labels
 const h=inHot(),seen=new Set();D.m.forEach((r,y)=>{for(let x=0;x<r.length;x++){const ch=r[x];if(!D.hs[ch])continue;const hot0=h&&h.x===x&&h.y===y;if(ch!=='E'&&seen.has(ch)&&!hot0)continue;seen.add(ch);const hot=h&&h.x===x&&h.y===y;const p=P(x+.5,y+.5,hot?50:44);const t=D.hs[ch][0].split(/ — |·/)[0];c.font=`${hot?14:12}px "Do Hyeon",sans-serif`;const w=c.measureText(t).width+14;c.fillStyle=hot?'#f5c518':'rgba(255,255,255,.92)';c.strokeStyle=hot?'#b8920c':'#2f5bb7';c.lineWidth=2;const bx=p[0]-w/2,by=p[1]-22;c.beginPath();c.moveTo(bx+8,by);c.arcTo(bx+w,by,bx+w,by+20,8);c.arcTo(bx+w,by+20,bx,by+20,8);c.arcTo(bx,by+20,bx,by,8);c.arcTo(bx,by,bx+w,by,8);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(p[0]-4,by+20);c.lineTo(p[0],by+26);c.lineTo(p[0]+4,by+20);c.fill();c.fillStyle=hot?'#1b1400':'#1d2a44';c.textAlign='center';c.textBaseline='middle';c.fillText(t,p[0],by+10)}});
 if(h){const ch=D.m[h.y][h.x];if(ch!=='X'){c.strokeStyle='#f5c518';c.lineWidth=3;c.beginPath();[P(h.x,h.y),P(h.x+1,h.y),P(h.x+1,h.y+1),P(h.x,h.y+1)].forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.stroke()}}
 D.m.forEach((r,y)=>{const x=r.indexOf('X');if(x>=0){const p=P(x+.5,y+.5,10);c.font='13px "Do Hyeon",sans-serif';c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=3;c.textAlign='center';c.strokeText('출구',p[0],p[1]);c.fillText('출구',p[0],p[1])}});
 c.font='15px "Do Hyeon",sans-serif';const tw=c.measureText(D.n).width+24;c.fillStyle='rgba(10,14,24,.85)';c.fillRect(W/2-tw/2,96,tw,26);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(D.n,W/2,109)}
/* ================= 경찰 훈련소 v2 (사격·제압·체포 절차·무력 사용 판단·운전) ================= */
const TRN={shoot:{n:'사격 훈련',i:'🎯',d:'3단계 — 25m 정밀사격 · 15m 돌발표적(Shoot/No-shoot) · 7m 이동표적'},ctrl:{n:'체포술(제압) 훈련',i:'🥋',d:'경고 → 손목 잡기 → 팔 꺾기 → 엎드리게 → 수갑, 피의자 5명 (반응 속도)'},arrest:{n:'체포 절차 훈련',i:'⛓',d:'현장 3개 상황 — 고지·미란다·수갑·수색·탑승·보고, 여성 피의자·흉기 소지 상황 포함'},force:{n:'무력 사용 판단',i:'⚖',d:'경찰 물리력 행사 기준 — 8초 안에 상황에 맞는 대응 단계 선택'},drive:{n:'운전 훈련',i:'🚓',d:'슬라럼 → U턴 → 정지 박스, 라바콘 접촉 감점 (추격 운전 기본기)'}};
function SK(){const f=S().field;f.skill=f.skill||{};return f.skill}
function trBadge(v){return !v?'':v>=90?'🥇':v>=70?'🥈':v>=50?'🥉':''}
const TIPS=['사격은 호흡을 멈추고, 방아쇠는 끝까지 부드럽게.','무기를 든 표적만 쏜다. 손에 든 것을 끝까지 확인해.','제압은 힘이 아니라 타이밍이다. 상대의 움직임을 읽어.','수갑을 채우기 전엔 절대 등을 보이지 마.','미란다 고지는 체포 직후, 신문 전에 반드시.','여성 피의자 신체 수색은 여경에게 요청한다.','무력은 상대의 저항 수준에 비례해서. 과하면 징계, 부족하면 부상이다.','추격 운전은 브레이크가 먼저다. 코너 전에 감속.'];
function trMenu(){const k=SK(),f=S().field,cert=f.cert||{},n=Object.keys(cert).length;
 show(`<h3 class="dh">${CTRY()==='us'?'🎖 경찰 아카데미':'🎖 경찰 훈련소'}</h3>${say(CTRY()==='us'?'교관 (Sgt.)':'교관',pick(TIPS))}
 <p class="mut">최고 점수가 현장 능력이 됩니다 · 70점 이상부터 효과 · 수료증 ${n}/5</p>
 <div class="lst">${Object.entries(TRN).map(([id,t])=>opt('tr-'+id,`${t.i} ${t.n} — ${k[id]?`최고 ${k[id]}점 ${trBadge(k[id])}`:'미응시'}${cert[id]?' · 수료':''}`,t.d)).join('')}${opt('close','훈련소 나가기')}</div>
 <p class="mut">효과 — 사격: 테이저건 사거리 · 체포술: 도보 제압 거리 · 체포 절차: 체포 평가 +3 · 판단: 강력 사건 평가 +4 · 운전: 순찰차 핸들링 +10%</p>`);FS.proc={kind:'train'}}
let TR=null,TRC=null;
function trOpen(id){FS.proc=null;M.RT.lock=false;M.closeModal();FS.train=1;let ov=$('ftr');
 if(!ov){ov=document.createElement('div');ov.id='ftr';ov.innerHTML='<canvas id="ftrc"></canvas><button id="ftrx">그만하기</button>';$('field').appendChild(ov);const cv=$('ftrc');
  const pos=e=>{const r=cv.getBoundingClientRect(),s=Math.min(r.width/360,r.height/640),ox=r.left+(r.width-360*s)/2,oy=r.top+(r.height-640*s)/2;return [(e.clientX-ox)/s,(e.clientY-oy)/s]};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);const [x,y]=pos(e);if(TR){TR.ptr=TR.ptr||{};TR.ptr[e.pointerId]=[x,y];trTap(x,y)}});
  cv.addEventListener('pointermove',e=>{if(TR&&TR.ptr&&TR.ptr[e.pointerId]){TR.ptr[e.pointerId]=pos(e)}if(TR&&TR.id==='shoot'){TR.hov=pos(e)}});
  const up=e=>{if(TR&&TR.ptr)delete TR.ptr[e.pointerId]};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);$('ftrx').onclick=()=>trEnd(true)}
 ov.hidden=false;const cv=$('ftrc'),dpr=Math.min(2,window.devicePixelRatio||1);cv.width=360*dpr;cv.height=640*dpr;TRC=cv.getContext('2d');TRC.setTransform(dpr,0,0,dpr,0,0);
 TR={id,t:0,sc:0,log:[],done:0,btns:[],msg:null,ptr:{}};
 ({shoot:shInit,ctrl:ctInit,arrest:arInit,force:foInit,drive:drInit})[id]();M.sfx('whistle');TR.last=performance.now();requestAnimationFrame(trLoop)}
function trLoop(now){if(!TR)return;const dt=Math.min(.05,(now-TR.last)/1000);TR.last=now;TR.t+=dt;if(TR.msg&&TR.msg.t>0)TR.msg.t-=dt;
 ({shoot:shUpd,ctrl:ctUpd,arrest:arUpd,force:foUpd,drive:drUpd})[TR.id](dt);if(!TR)return;TR.btns=[];({shoot:shDraw,ctrl:ctDraw,arrest:arDraw,force:foDraw,drive:drDraw})[TR.id](TRC);trHud(TRC);if(TR&&!TR.fin)requestAnimationFrame(trLoop)}
function trFinish(raw,max){if(!TR||TR.fin)return;TR.fin=1;TR.sc=clamp(Math.round(raw/max*100),0,100);setTimeout(()=>trEnd(),900)}
function trEnd(quit){const T=TR;TR=null;FS.train=0;$('ftr').hidden=true;if(window.SND)SND.engine(0,0,false);if(!T||quit){trMenu();return}
 const k=SK(),sc=T.sc,best=k[T.id]||0;if(sc>best)k[T.id]=sc;const g=sc>=90?'S':sc>=70?'A':sc>=50?'B':'C';const f=S().field;f.trDay=f.trDay||{};
 if(g==='S'&&f.trDay[T.id]!==S().day){f.trDay[T.id]=S().day;FS.score+=5;M.addXP(10)}if(g==='S'){f.cert=f.cert||{};f.cert[T.id]=1}M.sfx(g==='S'||g==='A'?'fanfare':'fail');M.save();
 const cm={S:'교관: “완벽하다. 현장에서도 이대로만.”',A:'교관: “좋아. 조금만 더 다듬자.”',B:'교관: “기본은 됐다. 반복 훈련이 필요하다.”',C:'교관: “다시. 현장에서 이러면 사람이 다친다.”'}[g];
 show(`<h3 class="dh">${TRN[T.id].i} ${TRN[T.id].n} 성적표</h3><p class="big ${g==='C'?'':'ok'}">등급 ${g} · ${sc}점</p><p>${cm}</p><p class="mut">최고 기록 ${Math.max(best,sc)}점${sc>best?' (신기록!)':''}${g==='S'?' · 수료증 발급':''}</p><div class="clue" style="line-height:1.6">${T.log.slice(-12).map(esc).join('<br>')||'—'}</div><div class="lst">${opt('tr-'+T.id,'다시 하기')}${opt('trm','훈련 목록')}${opt('close','나가기')}</div>`);FS.proc={kind:'train'}}
function trMsg(t,s,col){TR.msg={t:s||1.6,txt:t,col:col||'#fff'}}
function trTap(x,y){const T=TR;if(!T||T.fin)return;for(const b of T.btns)if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){if(b.f)b.f();return}
 ({shoot:shTap,ctrl:()=>{},arrest:()=>{},force:()=>{},drive:()=>{}})[T.id](x,y)}
/* 공용 그리기 */
function rrT(c,x,y,w,h,r,fill,stroke){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}}
function tbtn(c,x,y,w,h,txt,f,o){o=o||{};rrT(c,x,y,w,h,10,o.bg||'#1f2a44',o.bd||'#3a4a6a');c.fillStyle=o.fg||'#fff';c.font=`${o.fs||15}px "Do Hyeon",sans-serif`;c.textAlign='center';c.textBaseline='middle';wrapT(c,txt,x+w/2,y+h/2,w-14,o.fs||15);TR.btns.push({x,y,w,h,f})}
function wrapT(c,t,x,y,w,fs){const words=String(t).split(' ');const L=[];let cur='';for(const wd of words){const tt=cur?cur+' '+wd:wd;if(c.measureText(tt).width>w&&cur){L.push(cur);cur=wd}else cur=tt}L.push(cur);const lh=fs*1.2;L.forEach((l,i)=>c.fillText(l,x,y+(i-(L.length-1)/2)*lh))}
function person(c,x,y,s,o){o=o||{};c.save();c.translate(x,y);c.scale(s,s);if(o.rot)c.rotate(o.rot);const sk=o.skin||'#e0b89a',sh=o.shirt||'#2f5bb7',pa=o.pants||'#1d2433',p=o.pose||'stand';
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,2,16,4,0,0,7);c.fill();
 if(p==='prone'){c.fillStyle=pa;c.fillRect(-34,-8,22,10);c.fillStyle=sh;c.fillRect(-12,-10,26,13);c.fillStyle=sk;c.beginPath();c.arc(20,-4,7,0,7);c.fill();if(o.cuffed){c.fillStyle='#c0c0c0';c.fillRect(-4,-14,8,3)}c.restore();return}
 if(p==='kneel'){c.fillStyle=pa;c.fillRect(-9,-22,18,10);c.fillRect(-9,-14,6,14);c.fillStyle=sh;c.fillRect(-11,-46,22,26);c.fillStyle=sk;c.beginPath();c.arc(0,-54,8,0,7);c.fill();c.fillStyle=sh;c.fillRect(-15,-44,5,18);c.fillRect(10,-44,5,18);c.restore();return}
 if(p==='sit'){c.fillStyle=pa;c.fillRect(-10,-14,22,10);c.fillStyle=sh;c.fillRect(-11,-40,22,26);c.fillStyle=sk;c.beginPath();c.arc(0,-48,8,0,7);c.fill();c.fillStyle=sh;c.fillRect(-15,-38,5,16);c.fillRect(10,-38,5,16);c.restore();return}
 c.fillStyle=pa;c.fillRect(-9,-30,8,30);c.fillRect(1,-30,8,30);c.fillStyle='#111';c.fillRect(-10,-3,9,4);c.fillRect(1,-3,9,4);
 c.fillStyle=sh;c.fillRect(-12,-62,24,34);if(o.vest){c.fillStyle='#c8e04a';c.fillRect(-12,-58,24,4)}if(o.badge){c.fillStyle='#f5c518';c.fillRect(4,-56,4,4)}
 c.fillStyle=sk;c.beginPath();c.arc(0,-72,9,0,7);c.fill();c.fillStyle=o.hair||'#2a1f18';c.beginPath();c.arc(0,-75,9,Math.PI,0);c.fill();if(o.hat){c.fillStyle='#1b2a55';c.fillRect(-10,-84,20,7);c.fillRect(-12,-78,24,3)}
 c.fillStyle=sh;const arm=(side,ang,len)=>{c.save();c.translate(side*13,-58);c.rotate(ang);c.fillRect(-3,0,6,len||24);c.fillStyle=sk;c.fillRect(-3,(len||24)-2,6,6);c.restore();c.fillStyle=sh};
 if(p==='armsup'){arm(-1,2.8);arm(1,-2.8)}else if(p==='fist'){arm(-1,-1.2,20);arm(1,1.6,20)}else if(p==='armback'){arm(-1,.9);arm(1,-.9)}else if(p==='aim'){arm(-1,-1.45,26);arm(1,-1.65,26)}else{arm(-1,.15);arm(1,-.15)}
 if(o.knife){c.fillStyle='#ccc';c.fillRect(14,-40,3,14)}if(o.gun){c.fillStyle='#222';c.fillRect(12,-36,12,5)}if(o.phone){c.fillStyle='#111';c.fillRect(13,-36,6,10);c.fillStyle='#4af';c.fillRect(14,-35,4,7)}if(o.cuffed){c.fillStyle='#c0c0c0';c.fillRect(-6,-38,12,3)}
 c.restore()}
function trHud(c){const T=TR;rrT(c,8,8,344,44,10,'rgba(8,12,22,.88)');c.fillStyle='#fff';c.font='15px "Do Hyeon",sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillText(`${TRN[T.id].i} ${TRN[T.id].n}`,18,22);c.fillStyle='#9fb3d8';c.font='13px "Do Hyeon",sans-serif';c.fillText(T.hud||'',18,40);
 if(T.msg&&T.msg.t>0){c.globalAlpha=Math.min(1,T.msg.t*2);rrT(c,30,250,300,64,12,'rgba(10,14,24,.88)','#f5c518');c.fillStyle=T.msg.col;c.font='19px "Do Hyeon",sans-serif';c.textAlign='center';wrapT(c,T.msg.txt,180,282,280,19);c.globalAlpha=1}}
/* ===== 사격 ===== */
function shInit(){const us=CTRY()==='us';Object.assign(TR,{gun:us?'Glock 17':'38구경 리볼버',cap:us?17:5,mag:us?17:5,rl:0,stage:0,st:-1,holes:[],tg:[],kick:0,fl:0,casings:[],raw:0,lastShot:-9,breathe:0});shStage(0)}
const SHST=[{n:'1단계 · 25m 정밀사격',d:'정지 표적 1개 — 5발. 중심(10점)을 노려라',dist:25,count:5},{n:'2단계 · 15m 돌발 표적',d:'흉기 든 표적만 쏴라. 시민 표적은 절대 쏘지 마라',dist:15,count:9},{n:'3단계 · 7m 이동 표적',d:'좌우로 움직이는 위협 표적 5개',dist:7,count:5}];
function shStage(i){const T=TR;T.stage=i;T.st=0;T.sTime=0;T.spawned=0;T.tg=[];T.holes=[];T.shotsSt=0;const S2=SHST[i];trMsg(`${S2.n}\n${S2.d}`,2.4,'#f5c518');T.log.push(`— ${S2.n} —`);setTimeout(()=>{if(TR===T){trMsg('사격 개시!',1,'#ff6a5a');M.sfx('whistle');T.st=1;if(i===0)T.tg.push({k:'paper',ox:0,up:0,age:0,life:999,dist:25})}},2300)}
function shProj(d,ox){const k=11/(d+4);return {k,x:180+ox*120*k,y:200+300*k}}
function shUpd(dt){const T=TR;if(T.fl>0)T.fl-=dt;if(T.kick>0)T.kick=Math.max(0,T.kick-dt*6);T.breathe+=dt;T.casings.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=600*dt;q.t-=dt});T.casings=T.casings.filter(q=>q.t>0);
 if(T.rl>0){T.rl-=dt;if(T.rl<=0){T.rl=0;T.mag=T.cap}}
 if(T.st===1){T.sTime+=dt;const S2=SHST[T.stage];
  if(T.stage===1){T.next=(T.next??.8)-dt;if(T.next<=0&&T.spawned<S2.count){T.spawned++;T.next=rnd(1.1,1.8);const civ=[2,5,7].includes(T.spawned);T.tg.push({k:civ?'civ':'threat',ox:pick([-1.6,-0.6,0.6,1.6]),up:0,age:0,life:rnd(1.6,2.2),dist:15})}}
  if(T.stage===2){T.next=(T.next??.6)-dt;if(T.next<=0&&T.spawned<S2.count){T.spawned++;T.next=rnd(1.6,2.2);const L=Math.random()<.5;T.tg.push({k:'threat',ox:L?-2:2,vx:L?1.4:-1.4,up:0,age:0,life:2.9,dist:7})}}
  for(const g of T.tg){g.age+=dt;g.up=Math.min(1,g.up+dt*5);if(g.vx)g.ox+=g.vx*dt;if(!g.gone&&g.age>g.life){g.gone=1;if(g.k==='threat'){T.log.push('… 위협 표적 놓침');T.raw-=4}if(g.k==='civ'){T.log.push('✔ 시민 표적 — 사격 안 함 (정확한 판단)');T.raw+=4}}}
  const fin=T.stage===0?T.shotsSt>=5&&T.sTime>.5:T.spawned>=S2.count&&T.tg.every(g=>g.gone||g.hit);if(fin&&!T.ending){T.ending=1;setTimeout(()=>{if(TR!==T)return;T.ending=0;trMsg('사격 중지!',1.2,'#ff6a5a');M.sfx('whistle');T.st=2;setTimeout(()=>{if(TR!==T)return;if(T.stage<2)shStage(T.stage+1);else{const acc=T.shots?T.hits/T.shots:0;T.log.push(`총 명중률 ${Math.round(acc*100)}%`);trFinish(T.raw+acc*10,50+60+50+10)}},1300)},700)}}
 T.hud=`${T.gun} · ${T.rl>0?'재장전 중…':`잔탄 ${T.mag}/${T.cap}`} · ${T.stage+1}/3단계 · 점수 ${Math.round(T.raw)}`}
function shTap(x,y){const T=TR;if(T.st!==1)return;if(T.rl>0)return;if(T.mag<=0){M.sfx('dryfire');trMsg('탄창이 비었다 — 재장전!',1,'#ff6a5a');return}
 T.mag--;T.shots=(T.shots||0)+1;T.shotsSt++;M.sfx('shot');T.fl=.07;T.kick=1;T.casings.push({x:200,y:500,vx:rnd(90,160),vy:-rnd(200,280),t:.8});
 const quick=T.t-T.lastShot<.35;T.lastShot=T.t;const sd=(3+(quick?6:0))*(1-(SK().shoot||0)/250);const hx=x+(Math.random()+Math.random()-1)*sd,hy=y+(Math.random()+Math.random()-1)*sd;T.aim=[x,y];
 let hit=null;for(const g of [...T.tg].reverse()){if(g.gone||g.hit||g.up<.7)continue;const P=shProj(g.dist,g.ox),w=60*P.k,h=150*P.k,top=P.y-h-20*P.k;if(hx>P.x-w&&hx<P.x+w&&hy>top&&hy<P.y-20*P.k){hit={g,P,h,top};break}}
 if(!hit){T.raw-=1;return}const {g,P,h,top}=hit;const cx=P.x,cy=top+h*.42,r=h*.07,d=Math.hypot(hx-cx,hy-cy)/r,ring=clamp(10-Math.floor(d),0,10);T.holes.push({g,dx:(hx-P.x)/P.k,dy:(hy-P.y)/P.k});
 if(g.k==='paper'){const p=ring>=5?ring:5;T.raw+=p;T.hits=(T.hits||0)+1;T.log.push(`${T.shotsSt}발 — ${p}점${ring>=9?' (중심)':''}`);return}
 g.hit=1;if(g.k==='civ'){T.raw-=15;T.log.push('❌ 시민 표적 사격 (-15) — 현장이었다면 무고한 시민');trMsg('사격 중지! 시민이다!',1.2,'#ff6a5a');M.sfx('fail');return}
 const p=ring>=8?12:ring>=5?10:7;T.raw+=p;T.hits=(T.hits||0)+1;T.log.push(`✔ 위협 표적 무력화 +${p} · 반응 ${g.age.toFixed(2)}초`)}
function shDraw(c){const T=TR;const g1=c.createLinearGradient(0,60,0,190);g1.addColorStop(0,'#15181f');g1.addColorStop(1,'#2a2f3a');c.fillStyle=g1;c.fillRect(0,0,360,640);
 for(let i=0;i<6;i++){c.fillStyle=`rgba(255,240,200,${.15+.05*(i%2)})`;c.fillRect(40+i*55,70,30,4)}
 const fg=c.createLinearGradient(0,200,0,640);fg.addColorStop(0,'#4a4030');fg.addColorStop(1,'#2a241b');c.fillStyle=fg;c.beginPath();c.moveTo(-60,640);c.lineTo(420,640);c.lineTo(250,200);c.lineTo(110,200);c.closePath();c.fill();
 c.fillStyle='#262a33';c.beginPath();c.moveTo(-60,640);c.lineTo(110,200);c.lineTo(0,200);c.lineTo(0,640);c.fill();c.beginPath();c.moveTo(420,640);c.lineTo(250,200);c.lineTo(360,200);c.lineTo(360,640);c.fill();
 c.strokeStyle='rgba(255,255,255,.06)';for(let i=1;i<6;i++){c.beginPath();c.moveTo(0,200+i*12);c.lineTo(110-i*18,200+i*70);c.stroke();c.beginPath();c.moveTo(360,200+i*12);c.lineTo(250+i*18,200+i*70);c.stroke()}
 c.fillStyle='#55504a';c.fillRect(110,196,140,6);c.fillStyle='#1a1d24';c.fillRect(0,560,360,80);c.fillStyle='#6b5a44';c.fillRect(0,556,360,8);c.strokeStyle='rgba(255,255,255,.08)';for(const d of [25,15,7]){const P=shProj(d,0);c.beginPath();c.moveTo(180-140*P.k,P.y);c.lineTo(180+140*P.k,P.y);c.stroke();c.fillStyle='#8f96a3';c.font='11px sans-serif';c.textAlign='left';c.fillText(d+'m',180+150*P.k,P.y-2)}
 const tg=[...T.tg].sort((a,b)=>b.dist-a.dist);for(const g of tg){if(g.gone&&!g.hit&&g.k!=='paper')continue;const P=shProj(g.dist,g.ox),k=P.k,w=60*k,h=150*k,up=g.hit&&g.k!=='paper'?Math.max(0,1-(T.t%100)*0):g.up;
  c.save();c.translate(P.x,P.y);c.fillStyle='#4a3a28';c.fillRect(-2*k,-20*k,4*k,20*k);c.scale(1,g.hit&&g.k!=='paper'?.15:up);c.translate(0,-20*k);
  c.fillStyle='#efe9d8';c.fillRect(-w,-h,w*2,h);
  if(g.k==='paper'){c.fillStyle='#2f3a2f';c.beginPath();c.arc(0,-h*.82,w*.32,0,7);c.fill();c.fillRect(-w*.62,-h*.7,w*1.24,h*.7);c.strokeStyle='#efe9d8';c.lineWidth=Math.max(1,k*1.4);for(let i=1;i<=5;i++){c.beginPath();c.arc(0,-h*.58,h*.07*i,0,7);c.stroke()}c.fillStyle='#efe9d8';c.font=`${Math.max(8,12*k)}px sans-serif`;c.textAlign='center';c.fillText('10',0,-h*.58+4*k)}
  else{c.save();c.translate(0,0);person(c,0,0,k*1.55,{shirt:g.k==='civ'?'#5a7fc0':'#3a3a3a',pants:'#2a2a33',pose:g.k==='civ'?'armsup':'aim',gun:g.k==='threat'&&g.ox>0,knife:g.k==='threat'&&g.ox<=0,phone:g.k==='civ'});c.restore()}
  for(const hh of T.holes)if(hh.g===g){c.fillStyle='#111';c.beginPath();c.arc(hh.dx*k,hh.dy*k+20*k,Math.max(1.2,2.2*k),0,7);c.fill()}
  c.restore()}
 if(T.aim&&T.t-T.lastShot<.25){c.strokeStyle='rgba(255,80,60,.8)';c.lineWidth=1.5;c.beginPath();c.arc(T.aim[0],T.aim[1],8,0,7);c.stroke()}
 const ax=T.aim?T.aim[0]:180,ay=T.aim?T.aim[1]:300,ang=Math.atan2(ax-180,-(ay-600))*.35;c.save();c.translate(180,660-T.kick*16);c.rotate(ang-T.kick*.08);
 c.fillStyle='#1b2a55';c.fillRect(-46,-40,30,60);c.fillRect(16,-40,30,60);c.fillStyle='#e0b89a';rrT(c,-30,-92,26,52,8,'#e0b89a');rrT(c,4,-88,26,48,8,'#d9b08f');c.fillStyle='#1a1a1e';rrT(c,-11,-150,22,74,4,'#202126');c.fillStyle='#2e3038';c.fillRect(-12,-158,24,30);c.fillStyle='#111';c.fillRect(-3,-162,6,6);c.fillStyle='#f5f5f5';c.fillRect(-1,-165,2,4);c.fillStyle='#e0b89a';rrT(c,-16,-110,32,22,7,'#e8c2a2');
 if(T.fl>0){c.fillStyle='rgba(255,220,120,.95)';c.beginPath();c.arc(0,-172,18,0,7);c.fill();c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(0,-172,8,0,7);c.fill()}c.restore();
 for(const q of T.casings){c.fillStyle='#d4a63a';c.fillRect(q.x,q.y,4,7)}
 if(T.cap<=17&&T.st===1)tbtn(c,12,560,96,56,T.rl>0?'재장전 중':'재장전',()=>{if(T.rl<=0&&T.mag<T.cap){T.rl=CTRY()==='us'?1.4:2.4;M.sfx('reload')}},{bg:'#2a2a14',bd:'#f5c518',fg:'#f5c518',fs:17});
 c.fillStyle='#ffe95a';c.font='13px "Do Hyeon",sans-serif';c.textAlign='center';c.fillText('표적을 눌러 사격 · 연속 사격은 탄착이 흔들립니다',180,70)}
/* ===== 체포술(제압) ===== */
const CTS=[['경고','“경찰입니다! 멈추세요!”'],['손목 잡기','상대 손목을 잡아라'],['팔 꺾기','팔을 뒤로 꺾어 제압'],['엎드리게','바닥에 엎드리게 하라'],['수갑','타이밍 맞춰 수갑']];
const SUSP=[{n:'주취 소란자',sh:'#7a3030',sp:1},{n:'소매치기',sh:'#3a5a3a',sp:1.15},{n:'폭행 피의자',sh:'#5a3a6a',sp:1.25},{n:'마약 의심자',sh:'#6a5a2a',sp:1.35},{n:'저항하는 수배자',sh:'#2a2a2a',sp:1.5}];
function ctInit(){Object.assign(TR,{n:0,step:0,res:0,raw:0,phase:'go',win:0,arr:0,ring:0,anim:0});ctNext()}
function ctNext(){const T=TR;T.step=0;T.res=0;const s=SUSP[T.n];trMsg(`${T.n+1}번 상대: ${s.n}`,1.4,'#f5c518');T.phase='wait';setTimeout(()=>{if(TR===T)ctPrompt()},1400)}
function ctPrompt(){const T=TR,s=SUSP[T.n];T.phase='qte';T.win=Math.max(.75,1.7-T.n*.18)/s.sp;T.qt=0;if(T.step===4){T.ring=1}else T.arr=pick(['←','→','↑','↓'])}
function ctAns(a){const T=TR;if(T.phase!=='qte')return;const s=SUSP[T.n];let ok;
 if(T.step===4){const d=Math.abs(T.ring-.35);ok=d<.12;if(ok){const p=d<.05?8:5;T.raw+=p;T.log.push(`✔ ${s.n} 수갑 — ${d<.05?'완벽':'양호'} +${p}`)}}
 else ok=a===T.arr;
 if(ok){if(T.step<4){T.raw+=4;M.sfx(T.step===0?'whistle':'thud')}else M.sfx('cuff');T.anim=.3;T.step++;if(T.step>4){T.n++;T.phase='wait';if(T.n>=5){T.log.push(`도주 허용 ${T.esc||0}회`);trFinish(T.raw+(T.esc?0:10),5*(4*4+8)+10)}else{trMsg('제압 완료!',1,'#3ccf6a');setTimeout(()=>{if(TR===T)ctNext()},1100)}}else ctPrompt()}
 else{T.res+=40;M.sfx('fail');T.log.push(`✖ ${s.n} — ${CTS[T.step][0]} 실패`);trMsg('상대가 저항한다!',.8,'#ff6a5a');if(T.res>=100){T.esc=(T.esc||0)+1;T.raw-=8;T.log.push(`❗ ${s.n} 도주 — 처음부터 다시`);T.step=0;T.res=0;trMsg('놓쳤다! 다시 접근',1.2,'#ff6a5a');T.phase='wait';setTimeout(()=>{if(TR===T)ctPrompt()},1200)}else ctPrompt()}}
function ctUpd(dt){const T=TR;if(T.anim>0)T.anim-=dt;if(T.phase==='qte'){T.qt+=dt;if(T.step===4){T.ring-=dt*.55*SUSP[T.n].sp;if(T.ring<0){T.ring=0;ctAns('x')}}else if(T.qt>T.win)ctAns('timeout')}
 T.hud=`상대 ${Math.min(5,T.n+1)}/5 · ${T.phase==='qte'?CTS[T.step][0]:'대기'} · 저항 ${Math.round(T.res)}% · 점수 ${Math.round(T.raw)}`}
function ctDraw(c){const T=TR,s=SUSP[Math.min(4,T.n)];c.fillStyle='#22262f';c.fillRect(0,0,360,640);c.fillStyle='#2f6b45';c.fillRect(20,150,320,260);c.strokeStyle='#e9edf5';c.lineWidth=3;c.strokeRect(30,160,300,240);c.fillStyle='#24543a';c.beginPath();c.arc(180,280,50,0,7);c.fill();
 person(c,312,398,.7,{shirt:'#1b2a55',hat:1,badge:1,pose:'stand'});c.fillStyle='#ccc';c.font='11px sans-serif';c.textAlign='center';c.fillText('교관',312,410);
 const st=T.step,j=T.anim>0?Math.sin(T.t*40)*3:0,shake=T.phase==='qte'&&T.res>0?Math.sin(T.t*30)*T.res/20:0;
 const spose=st<=1?'fist':st===2?'armback':st===3?'kneel':'prone';person(c,210+shake,340,1.25,{shirt:s.sh,pants:'#2a2a33',pose:T.n>=5?'prone':spose,cuffed:st>=5||T.n>=5,hair:'#111'});
 person(c,st>=3?190+j:150+j,345,1.25,{shirt:'#2f5bb7',pants:'#1d2433',hat:1,badge:1,pose:st>=1?'aim':'stand'});
 if(T.phase==='qte'){const [nm,ds]=CTS[T.step];rrT(c,20,420,320,60,12,'rgba(10,14,24,.9)','#3a4a6a');c.fillStyle='#fff';c.font='19px "Do Hyeon",sans-serif';c.textAlign='center';c.fillText(nm,180,442);c.fillStyle='#9fb3d8';c.font='13px "Do Hyeon",sans-serif';c.fillText(ds,180,464);
  if(T.step<4){c.fillStyle='#f5c518';c.font='64px sans-serif';c.fillText(T.arr,180,118);c.fillStyle='#333';c.fillRect(60,132,240,8);c.fillStyle='#ff6a5a';c.fillRect(60,132,240*(1-T.qt/T.win),8);
   [['←',14],['↑',100],['↓',186],['→',272]].forEach(([a,x])=>tbtn(c,x,500,74,74,a,()=>ctAns(a),{fs:34,bg:'#1f2a44'}))}
  else{c.strokeStyle='#3ccf6a';c.lineWidth=4;c.beginPath();c.arc(180,90,30*.35/0.35*0+28,0,7);c.stroke();c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(180,90,28+T.ring*110,0,7);c.stroke();tbtn(c,90,500,180,70,'🔗 수갑!',()=>ctAns('c'),{fs:24,bg:'#2a3a14',bd:'#3ccf6a'})}}
 c.fillStyle='#333';c.fillRect(20,600,320,10);c.fillStyle=T.res>60?'#ff6a5a':'#f5c518';c.fillRect(20,600,320*T.res/100,10);c.fillStyle='#ccc';c.font='12px sans-serif';c.textAlign='left';c.fillText('상대 저항',20,594)}
/* ===== 체포 절차 ===== */
const ARRSC2=[{n:'주점 앞 폭행 현행범',k:'m'},{n:'편의점 절도 현행범 (여성)',k:'f'},{n:'흉기 소지 음주 도주 운전자',k:'w'}];
function arSteps(k){const us=CTRY()==='us',L=[['id',us?'신분·체포 이유 고지 (“Police! You’re under arrest”)':'경찰 신분 밝히고 체포 이유 고지'],['mir',us?'미란다 권리 고지':'미란다 원칙 고지 (범죄사실·변호인 선임권·변명 기회)'],['cuff','수갑 — 뒤로, 이중 잠금']];if(k==='f')L.push(['fem','여경(동성 경찰관)에게 신체 수색 요청']);L.push(['frisk',k==='w'?'신체 수색 — 흉기 확인·압수':'신체 수색 — 흉기·위험물 확인'],['car','순찰차 탑승 — 머리 보호'],['rep',us?'디스패치 보고·호송':'상황실 보고·호송']);return L}
function arInit(){Object.assign(TR,{round:0,raw:0});arRound()}
function arRound(){const T=TR,sc=ARRSC2[T.round];T.need=arSteps(sc.k);T.got=[];T.rt=0;T.ord=[...T.need].sort(()=>Math.random()-.5);T.flee=0;trMsg(`상황 ${T.round+1}: ${sc.n}`,1.5,'#f5c518')}
function arPick(k){const T=TR,want=T.need[T.got.length];if(!want)return;if(k===want[0]){T.got.push(k);M.sfx(k==='cuff'?'cuff':k==='car'?'door':'click');
  if(k==='frisk'&&ARRSC2[T.round].k==='w'){trMsg('허리춤에서 흉기 발견 — 압수!',1.2,'#3ccf6a');T.raw+=3}
  if(T.got.length===T.need.length){const p=Math.max(10,Math.round(36-T.rt*1.3));T.raw+=p;T.log.push(`✔ ${ARRSC2[T.round].n} — ${T.rt.toFixed(1)}초 +${p}`);T.round++;if(T.round>=3)trFinish(T.raw,3*36+3);else setTimeout(()=>{if(TR===T)arRound()},900)}}
 else{T.raw-=5;M.sfx('fail');const nm=(T.need.find(x=>x[0]===k)||[0,k])[1];T.log.push(`✖ 순서 오류: ${nm}`);trMsg(k==='car'&&!T.got.includes('frisk')?'수색 전에 태우면 차 안에서 흉기를 꺼낼 수 있다!':k==='frisk'&&ARRSC2[T.round].k==='f'&&!T.got.includes('fem')?'여성 피의자 수색은 여경에게!':'순서가 틀렸다',1.4,'#ff6a5a')}}
function arUpd(dt){const T=TR;if(T.round<3&&!T.fin){T.rt+=dt;if(T.rt>14&&!T.flee&&!T.got.includes('cuff')){T.flee=1;T.raw-=8;T.log.push('❗ 지체 — 피의자 도주 시도');trMsg('너무 늦다! 피의자가 도주를 시도한다',1.4,'#ff6a5a')}}T.hud=`상황 ${Math.min(3,T.round+1)}/3 · ${T.rt.toFixed(1)}초 · 점수 ${Math.round(T.raw)}`}
function arDraw(c){const T=TR,sc=ARRSC2[Math.min(2,T.round)],g=T.got||[];const night=c.createLinearGradient(0,60,0,300);night.addColorStop(0,'#0e1424');night.addColorStop(1,'#1d2433');c.fillStyle=night;c.fillRect(0,0,360,640);
 c.fillStyle='#2c2f36';c.fillRect(0,250,360,70);c.fillStyle='#8a8f99';c.fillRect(0,244,360,6);c.fillStyle='#f5c518';for(let i=0;i<8;i++)c.fillRect(i*50,284,26,3);
 const on=(T.t*6|0)%2;c.fillStyle='#f2f4f8';rrT(c,186,196,150,48,8,'#f2f4f8');c.fillStyle='#2f5bb7';c.fillRect(186,222,150,6);c.fillStyle='#24344f';c.fillRect(214,202,70,14);c.fillStyle=on?'#ff3030':'#3050ff';c.fillRect(232,188,16,8);c.fillStyle=on?'#3050ff':'#ff3030';c.fillRect(250,188,16,8);c.fillStyle='#111';c.beginPath();c.arc(214,246,11,0,7);c.arc(306,246,11,0,7);c.fill();
 const g2=c.createRadialGradient(240,190,0,240,190,140);g2.addColorStop(0,on?'rgba(255,40,40,.18)':'rgba(40,80,255,.18)');g2.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g2;c.fillRect(0,0,360,400);
 const inCar=g.includes('car');if(!inCar)person(c,130,248,1.05,{shirt:sc.k==='f'?'#a0507a':sc.k==='w'?'#3a3a3a':'#7a3030',hair:sc.k==='f'?'#5a3010':'#111',pose:g.includes('cuff')?'armback':'stand',cuffed:g.includes('cuff'),knife:sc.k==='w'&&!g.includes('frisk')});else{c.fillStyle='#e0b89a';c.beginPath();c.arc(258,212,6,0,7);c.fill()}
 person(c,80,252,1.05,{shirt:'#2f5bb7',hat:1,badge:1,pose:g.includes('cuff')&&!inCar?'aim':'stand'});if(g.includes('fem'))person(c,165,252,1,{shirt:'#2f5bb7',hat:1,badge:1,hair:'#3a2010',pose:'stand'});
 if(g.includes('mir')&&!inCar){rrT(c,40,140,120,30,8,'rgba(255,255,255,.9)');c.fillStyle='#111';c.font='11px sans-serif';c.textAlign='center';c.fillText(CTRY()==='us'?'“You have the right…”':'“변호인을 선임할…”',100,159)}
 c.fillStyle='#fff';c.font='13px "Do Hyeon",sans-serif';c.textAlign='center';c.fillText('순서대로 누르세요 · 14초가 넘으면 도주 시도',180,338);
 (T.ord||[]).forEach((x,i)=>{const done=g.includes(x[0]);tbtn(c,16,350+i*40,328,34,(done?`${g.indexOf(x[0])+1}. `:'')+x[1],()=>{if(!done)arPick(x[0])},{fs:13,bg:done?'#16301f':'#1f2a44',bd:done?'#3ccf6a':'#3a4a6a',fg:done?'#9fe0b0':'#fff'})})}
/* ===== 무력 사용 판단 ===== */
const FORCEQ=[{s:'신분증 요구에 투덜대지만 지시에 따르는 운전자',p:'stand',o:['언어적 통제 (대화·지시)','팔 꺾어 제압','테이저건 사용'],w:'순응 단계 — 말로 충분하다'},{s:'체포 고지에 바닥에 주저앉아 버티는 시위자 (공격 없음)',p:'sit',o:['신체 접촉 통제 (손 잡아 일으켜 이동)','경찰봉 사용','테이저건 사용'],w:'소극적 저항 — 접촉 통제까지'},{s:'수갑을 채우려 하자 팔을 뿌리치며 도망가려는 절도범',p:'fist',o:['저위험 물리력 (관절 꺾기·넘어뜨리기)','권총 겨누기','말로만 설득하고 놓아주기'],w:'적극적 저항 — 저위험 물리력'},{s:'주먹을 휘두르며 경찰관에게 달려드는 주취자',p:'fist',o:['중위험 물리력 (테이저건·경찰봉)','권총 발사','등 돌려 피하기'],w:'폭력적 공격 — 중위험 물리력'},{s:'흉기를 들고 시민을 위협하며 다가가는 남성 (경고 불응)',p:'stand',knife:1,o:['고위험 물리력 (권총 — 경고 후 하체 조준)','말로만 계속 설득','테이저 없이 맨손 돌진'],w:'치명적 공격 — 시민 생명 보호가 우선'},{s:'손을 들고 무릎 꿇은 채 투항하는 피의자',p:'armsup',o:['언어적 통제 후 수갑','테이저건 사용','경찰봉으로 제압'],w:'투항자에게 물리력은 위법'},{s:'차 안에서 창문을 닫고 내리기를 거부하는 음주 의심 운전자 (위협 없음)',p:'sit',o:['언어적 통제·지원 요청 후 하차 유도','유리창 깨고 끌어내기','권총 겨누기'],w:'위협 없음 — 시간을 갖고 설득'},{s:'아동을 붙잡고 흉기를 들이댄 인질범',p:'stand',knife:1,o:['고위험 물리력 대비 + 협상·특공대 지원','즉시 돌진','현장 이탈'],w:'인질 안전 최우선 — 협상과 특공대'}];
function foInit(){Object.assign(TR,{q:[...FORCEQ].sort(()=>Math.random()-.5).slice(0,6),i:0,raw:0,qt:0,show:0});foNew()}
function foNew(){const T=TR;T.qt=0;T.show=0;const q=T.q[T.i];T.ord=q.o.map((t,i)=>[t,i]).sort(()=>Math.random()-.5)}
function foAns(i){const T=TR;if(T.show)return;const q=T.q[T.i];const ok=i===0;if(ok){const p=Math.round(12+Math.max(0,8-T.qt)*.7);T.raw+=p;M.sfx('coin');T.log.push(`✔ ${q.s.slice(0,18)}… (+${p})`)}else{M.sfx('fail');T.log.push(`✖ ${q.s.slice(0,18)}… → 정답: ${q.o[0]}`)}T.show={ok,t:1.8};}
function foUpd(dt){const T=TR;if(T.show){T.show.t-=dt;if(T.show.t<=0){T.i++;if(T.i>=T.q.length)trFinish(T.raw,6*17.6);else foNew()}}else{T.qt+=dt;if(T.qt>8){foAns(-1)}}T.hud=`상황 ${Math.min(6,T.i+1)}/6 · 점수 ${Math.round(T.raw)}`}
function foDraw(c){const T=TR,q=T.q[Math.min(T.i,T.q.length-1)];c.fillStyle='#1a1f2b';c.fillRect(0,0,360,640);c.fillStyle='#2c313c';c.fillRect(0,230,360,80);
 person(c,220,290,1.3,{shirt:'#6a3a3a',pose:q.p,knife:q.knife});if(q.s.includes('아동')){person(c,250,294,.8,{shirt:'#f0a0c0',pose:'stand'})}if(q.s.includes('차 안')){rrT(c,170,215,120,60,10,'rgba(80,90,110,.8)')}
 person(c,110,294,1.3,{shirt:'#2f5bb7',hat:1,badge:1,pose:'stand'});
 rrT(c,16,64,328,92,12,'rgba(10,14,24,.9)','#3a4a6a');c.fillStyle='#fff';c.font='16px "Do Hyeon",sans-serif';c.textAlign='center';wrapT(c,q.s,180,110,300,16);
 c.fillStyle='#333';c.fillRect(16,164,328,8);c.fillStyle=T.qt>6?'#ff6a5a':'#f5c518';c.fillRect(16,164,328*Math.max(0,1-T.qt/8),8);
 if(T.show){rrT(c,16,330,328,90,12,T.show.ok?'#16301f':'#3a1a1a',T.show.ok?'#3ccf6a':'#ff6a5a');c.fillStyle='#fff';c.font='17px "Do Hyeon",sans-serif';wrapT(c,(T.show.ok?'정확한 판단 — ':'오답 — ')+q.w,180,375,300,17)}
 else T.ord.forEach(([t,i],k)=>tbtn(c,16,340+k*72,328,62,t,()=>foAns(i),{fs:15}))}
/* ===== 운전 ===== */
function drInit(){const cones=[];for(let i=0;i<6;i++)cones.push({x:180+(i%2?40:-40)*0,y:520-i*62,hit:0,gate:i});const sl=[];for(let i=0;i<6;i++)sl.push({x:180,y:500-i*62});
 Object.assign(TR,{car:{x:120,y:600,a:0,v:0},cones:sl.map(p=>({x:p.x,y:p.y,hit:0})),edge:[],gates:sl.map((p,i)=>({x:p.x,y:p.y,side:i%2?1:-1,ok:0})),hits:0,run:0,time:0,box:{x:250,y:560,w:60,h:60},stage:'slalom',ut:0});
 for(let y=120;y<=630;y+=28){TR.edge.push({x:40,y,hit:0},{x:320,y,hit:0})}trMsg('슬라럼: 콘 왼쪽·오른쪽 번갈아 → 위에서 U턴 → 오른쪽으로 내려와 정지 박스',2.6,'#f5c518')}
function drUpd(dt){const T=TR,C=T.car;const P=Object.values(T.ptr||{});let L=0,R=0,G=0,B=0;for(const [x,y] of P){if(y>560){if(x<90)L=1;else if(x<180)R=1;else if(x<270)B=1;else G=1}}
 if(G||B||L||R)T.run=1;if(T.run&&!T.fin)T.time+=dt;const acc=G?150:B?-220:-40;C.v=clamp(C.v+acc*dt*(G||B||C.v>0?1:0),0,170);if(!G&&!B)C.v=Math.max(0,C.v-50*dt);
 const trn=((R?1:0)-(L?1:0))*2.6*clamp(C.v/60,0,1)*(1+((SK().drive||0)>=70?.1:0));C.a+=trn*dt;C.x+=Math.sin(C.a)*C.v*dt;C.y-=Math.cos(C.a)*C.v*dt;C.x=clamp(C.x,20,340);C.y=clamp(C.y,90,630);
 if(window.SND)SND.engine(C.v/170,G?1:0,true);
 for(const k of T.cones.concat(T.edge)){if(!k.hit&&Math.hypot(k.x-C.x,k.y-C.y)<13){k.hit=1;T.hits++;M.sfx('thud');T.log.push(`✖ 라바콘 접촉 (${T.hits})`)}}
 T.gates.forEach((g,i)=>{if(!g.ok&&Math.abs(C.y-g.y)<6&&(g.side<0?C.x<g.x:C.x>g.x)){const prev=i===0||T.gates[i-1].ok;if(prev){g.ok=1;M.sfx('click')}}});
 if(C.y<130&&T.stage==='slalom'){T.stage='return';trMsg('U턴! 오른쪽 차로로 내려와 정지 박스에 멈추세요',1.6,'#f5c518')}
 const bx=T.box;if(T.stage==='return'&&C.x>bx.x&&C.x<bx.x+bx.w&&C.y>bx.y&&C.y<bx.y+bx.h&&C.v<4){T.stage='done';const g=T.gates.filter(g=>g.ok).length,miss=6-g;const raw=110-Math.max(0,T.time-22)*2.2-T.hits*7-miss*10;T.log.push(`기록 ${T.time.toFixed(1)}초 · 콘 접촉 ${T.hits} · 게이트 ${g}/6`);trFinish(raw,110)}
 T.hud=`${T.time.toFixed(1)}초 · 콘 접촉 ${T.hits} · 게이트 ${T.gates.filter(g=>g.ok).length}/6 · ${Math.round(C.v*.45)}km/h`}
function drDraw(c){const T=TR,C=T.car;c.fillStyle='#3a3d44';c.fillRect(0,60,360,580);c.fillStyle='#c9ccd2';c.fillRect(0,60,360,24);c.fillStyle='#e9e9e9';for(let y=100;y<630;y+=30)c.fillRect(178,y,4,14);
 const b=T.box;c.strokeStyle='#f5c518';c.lineWidth=3;c.setLineDash([6,4]);c.strokeRect(b.x,b.y,b.w,b.h);c.setLineDash([]);c.fillStyle='#f5c518';c.font='11px sans-serif';c.textAlign='center';c.fillText('STOP',b.x+b.w/2,b.y+b.h/2+4);
 T.gates.forEach((g,i)=>{c.fillStyle=g.ok?'rgba(60,207,106,.35)':'rgba(245,197,24,.18)';c.fillRect(g.side<0?g.x-60:g.x,g.y-2,60,4);c.fillStyle='#fff';c.font='10px sans-serif';c.fillText(String(i+1),g.side<0?g.x-30:g.x+30,g.y-6)});
 for(const k of T.cones.concat(T.edge)){c.save();c.translate(k.x+(k.hit?8:0),k.y);if(k.hit)c.rotate(1.2);c.fillStyle='#ff7a1a';c.beginPath();c.moveTo(0,-8);c.lineTo(6,6);c.lineTo(-6,6);c.closePath();c.fill();c.fillStyle='#fff';c.fillRect(-4,0,8,2);c.restore()}
 c.save();c.translate(C.x,C.y);c.rotate(C.a);rrT(c,-9,-17,18,34,4,'#f2f4f8');c.fillStyle='#2f5bb7';c.fillRect(-9,-4,18,3);c.fillStyle='#24344f';c.fillRect(-7,-12,14,6);c.fillStyle=(T.t*6|0)%2?'#ff3030':'#3050ff';c.fillRect(-6,-2,12,3);c.restore();
 tbtn(c,6,566,80,66,'◀',null,{fs:30});tbtn(c,94,566,80,66,'▶',null,{fs:30});tbtn(c,186,566,80,66,'브레이크',null,{fs:16,bg:'#3a1a1a',bd:'#ff6a5a'});tbtn(c,274,566,80,66,'가속',null,{fs:18,bg:'#16301f',bd:'#3ccf6a'});T.btns=[]}
/* ---------- 살아 있는 도시: 다른 순찰차·소방·구급 ---------- */
function aunitUpdate(dt){for(const c of FS.cars){if(c.state!=='aunit')continue;
  if(c.ph==='go'){if(routeMove(c,dt,140)||Math.hypot(c.x-c.tx,c.y-c.ty)<60){c.ph='work';c.spd=0;c.vx=c.vy=0;c.wt=0;const rp=spawnPed('rep',c.tx,c.ty);rp.fixed=1;c.rp=rp;for(let i=0;i<2;i++){const o=mkOfc(c.x+(i?8:-8),c.y+6,'aofc');o.car=c;o.name=c.call;c.crew.push(o);(FS.svcO=FS.svcO||[]).push(o)}}}
  else if(c.ph==='work'){c.wt+=dt;c.crew.forEach((o,i)=>{const tx=c.wt>22?c.x+(i?8:-8):c.tx+(i?10:-10),ty=c.wt>22?c.y+6:c.ty+6;ofcMove(o,tx,ty,45,dt);o.ang=c.wt>22?0:Math.atan2(c.tx-o.x,-(c.ty-o.y))});
   if(c.wt>28){c.crew.forEach(o=>o.gone=1);c.crew=[];if(c.rp)c.rp.gone=Math.random()<.4?1:0;if(c.rp&&c.rp.gone===0){c.rp.fixed=0}c.ph='';c.state='drive';c.siren=false;c.hot=0;c.vmax=rnd(70,85);c.dec='';c.turn=-1;c.dir=Math.abs(Math.sin(c.ang))>.7?(Math.sin(c.ang)>0?0:2):(Math.cos(c.ang)>0?3:1);c.lane=laneOf(c.dir,Math.round(((c.dir%2?c.x:c.y)-80)/BW));if(Math.hypot(c.x-PL.x,c.y-PL.y)<700)radio(`${c.call}, ${c.what} ${pick(['현장 종결','당사자 귀가 조치','피의자 1명 임의동행','민원 해결'])}. 순찰 복귀.`,'good')}}}}
function cityLife(dt){aunitUpdate(dt);if(FS.t<(FS.lifeT||8))return;FS.lifeT=FS.t+6;
 const pol=FS.cars.filter(c=>c.ambP&&!c.dead);
 if(pol.length<3){const c=spawnCiv(PL.x,PL.y,380,820);if(c){c.kind='police';c.col='#f2f4f8';c.model=CTRY()==='us'?'Patrol unit':'순찰차';c.plate=`경찰 ${ri(10,99)}-${ri(10,99)}`;c.ambP=1;c.vmax=rnd(70,85);c.runner=0;c.speeder=0;c.call=CTRY()==='us'?`${ri(1,9)}-${pick(['Adam','Lincoln','Mary','Tom'])}-${ri(10,49)}`:`무무 ${ri(2,19)}호`}}
 for(const c of pol){if(c.hot&&FS.t>c.hot){c.hot=0;c.siren=false;c.vmax=rnd(70,85)}
  if(!c.hot&&c.state==='drive'&&Math.random()<.05){const bx=clamp(Math.floor(c.x/BW)+ri(-1,1),0,NB-1),by=clamp(Math.floor(c.y/BW)+ri(-1,1),0,NB-1),q={bx,by,t:ri(0,575),sp:1,ox:0,oy:0};ringPos(q);if(solid(q.x,q.y))continue;const r=nearRoad(q.x,q.y),pts=drivePath(c.x,c.y,r[0],r[1]);if(!pts||!pts.length)continue;
   c.hot=FS.t+90;c.siren=true;c.state='aunit';c.pts=pts;c.ph='go';c.tx=q.x;c.ty=q.y;c.crew=[];c.what=pick(['절도 신고','교통사고','주취자 소란','가정 내 다툼','분실물 습득','층간소음','수상한 사람','미귀가자 발견']);if(Math.hypot(c.x-PL.x,c.y-PL.y)<700)radio(`${c.call}, ${dname(distAt(q.x,q.y))} ${c.what} 출동 중.`,'good')}}

 if(FS.t>(FS.emT||40)){FS.emT=FS.t+rnd(70,140);const k=Math.random()<.6?'amb':'fire';const c=spawnCiv(PL.x,PL.y,420,800);
  if(c){c.kind=k;c.col=k==='fire'?'#d0302a':'#f4f4f4';c.model=k==='fire'?'소방 펌프차':'119 구급차';c.plate='119';c.siren=true;c.vmax=130;c.l=k==='fire'?36:24;c.runner=0;c.speeder=0;c.emP=1;M.sfx(k==='fire'?'firehorn':'hilo')}}}
/* ---------- 경찰관 장비 활용 ---------- */
function teamEquip(dt){const th=FS.footSus&&FS.footSus.run?FS.footSus:null;FS.tzs=(FS.tzs||[]).filter(z=>(z.t-=dt)>0);
 if(th&&GR('tteam'))for(const o of allOfc()){if(o.role==='kcsi')continue;const d=Math.hypot(th.x-o.x,th.y-o.y);if(d<40&&d>8&&FS.t>(o.tzCd||0)&&!solidLine(o.x,o.y,th.x,th.y)){o.tzCd=FS.t+15;FS.tzs.push({x1:o.x,y1:o.y,x2:th.x,y2:th.y,t:.35});M.sfx('shutter');M.sfx('thud');
  th.state='caught';th.run=0;th.fixed=1;th.down=2.5;th.by=o;FS.footSus=null;ftoast(`${o.name} 테이저건 발사 — 용의자 제압!`,'good');radio(`${o.name}, 테이저건 사용. 용의자 제압. 부상 확인 후 수갑.`,'warn');if(AS().arrest)later(3,()=>autoArrestPed(th,o));break}}
 const su=FS.suspect;FS.spikes=(FS.spikes||[]).filter(k=>(k.t-=dt)>0&&!(k.used&&k.t<k.ut));
 if(su&&su.state==='flee'&&GR('spike')&&FS.t>(FS.spkCd||0)&&!su.flat){const fx=Math.sin(su.ang),fy=-Math.cos(su.ang);let x=su.x+fx*170,y=su.y+fy*170;
  if(!solid(x,y)&&Math.hypot(x-PL.x,y-PL.y)<700){FS.spkCd=FS.t+30;const o=mkOfc(x+fy*30,y-fx*30,'spk');o.ang=su.ang+Math.PI/2;FS.spikes.push({x,y,ang:su.ang,t:30,o});radio(`지원 경찰관, ${su.plate} 진행 방향에 스파이크 스트립 설치 완료.`,'warn');M.sfx('whistle')}}
 for(const k of FS.spikes){if(k.used)continue;for(const c of FS.cars){if(c.kind==='police'||c.state==='parked')continue;if(Math.hypot(c.x-k.x,c.y-k.y)<16&&Math.abs(c.spd)>10){k.used=1;k.ut=k.t-6;if(c===su||c.state==='flee'){c.flat=1;c.hp-=40;c.spd*=.55;M.sfx('skid');M.sfx('thud');ftoast('스파이크 스트립 통과 — 타이어 펑크!','good');radio(`${c.plate} 스파이크 스트립 통과, 타이어 파손. 속도 급감.`,'good')}break}}}
 if(su&&su.state==='flee'&&prank()>=3&&AS().backup&&FS.t>(FS.heliCd||0)&&!(FS.helis||[]).some(h=>h.k==='pol')){FS.heliCd=FS.t+200;callHeli('pol',su)}
 if(su&&su.flat&&su.state==='flee'){su.spd=Math.min(su.spd,55);su.spd*=1-dt*.6}
 // 드론 운용팀: 숨은 대상 자동 탐색
 if(GR('tdrone')&&FS.t>(FS.drCd||0)&&!FS.drone){const hid=FS.peds.some(p=>p.kind==='thief'&&!p.gone&&p.state!=='caught'&&p.maj)||FS.cars.some(c=>c.wanted&&!c.dead&&c.state==='drive');if(hid)droneUp()}
 // 방패 대형: 집회·축제 완화
 if(GR('shield')||F0().post==='riot'){const n=(FS.squad||[]).filter(o=>!o.in).length;const r=FS.rally;if(r&&n&&Math.hypot(r.x-PL.x,r.y-PL.y)<220)r.tension=Math.max(0,r.tension-dt*.12*n);const fe=FS.fest&&FS.fest.state==='active'?FS.fest:null;if(fe&&n&&Math.hypot(fe.hx-PL.x,fe.hy-PL.y)<260)fe.hot=Math.max(0,fe.hot-dt*.25*n)}}
function solidLine(x1,y1,x2,y2){for(let i=1;i<8;i++){const k=i/8;if(solid(x1+(x2-x1)*k,y1+(y2-y1)*k))return true}return false}
/* ---------- 피의자 조사 · 신병 처리 · 검찰 송치 ---------- */
const SERIOUS=/살인|강도|방화|도주치상|마약|스토킹|절도·도주|차량 절도/;
function intgStart(cu){FS.proc={kind:'intg',cu,step:0,pts:[],ser:SERIOUS.test(cu.why),title:'피의자 조사'};intgRender()}
function intgRender(){const P=FS.proc,cu=P.cu;let body='',ops='';
 const hd=`<h3 class="dh">조사실 · ${esc(cu.name)}</h3><p class="mut">혐의: ${esc(cu.why)} · 체포 후 48시간 이내 구속영장 신청 또는 석방</p>`;
 if(P.step===0){body=say(cu.name,pick(['…변호사 불러 주세요.','제가 뭘 잘못했다는 거예요?','(아무 말 없이 시선을 피한다)','빨리 끝내 주세요.']));ops=opt('i0a','진술거부권·변호인 조력권 고지 후 조사 시작','형사소송법상 신문 전 필수 고지')+opt('i0b','바로 신문 시작','고지 없이 받은 진술은 증거능력 없음')+opt('i0c','변호인 도착 전까지 기다리지 않고 진행','변호인 참여권 침해')}
 else if(P.step===1){body=say('형사','영상녹화실이 비어 있습니다.');ops=opt('i1a','영상녹화 조사 (피의자 동의)','진술 임의성 입증')+opt('i1b','일반 조사실에서 조서만 작성','')}
 else if(P.step===2){body=say(cu.name,pick(['그날 저는 거기 없었어요.','기억이 잘 안 나요.','다른 사람이 한 거예요.']));ops=opt('i2a','확보한 증거(CCTV·감식·진술)를 순서대로 제시하며 신문','객관적 증거 중심')+opt('i2b','큰 소리로 다그쳐 자백 받아 내기','강압 수사 — 위법')+opt('i2c','“자백하면 가볍게 끝난다”고 회유','허위 약속 — 임의성 의심')}
 else if(P.step===3){body=`<div class="clue">${P.ser?'중대 범죄 · 도주 우려·증거 인멸 우려 있음':'비교적 경미한 범죄 · 주거 일정, 도주 우려 낮음'}</div>`;ops=opt('i3a','구속영장 신청 (검사 경유 → 판사 영장실질심사)','중대 범죄·도주 우려')+opt('i3b','석방 후 불구속 수사','경미 범죄·주거 일정')}
 else{body=say('형사과장','조서·증거목록·의견서 정리됐어. 송치하지.');ops=opt('i4a','사건 기록 정리 후 검찰 송치','수사 결과 보고서·의견서 첨부')+opt('i4b','기록 일부 빼고 송치','누락 — 보완수사 요구')}
 show(hd+body+`<div class="lst">${ops}</div>`)}
function intgFx(v){const P=FS.proc,cu=P.cu,a=v.slice(1);
 if(P.step===0){P.pts.push(a==='0a'?['진술거부권·변호인 조력권 고지',15]:a==='0b'?['권리 고지 누락 — 진술 증거능력 상실',-30]:['변호인 참여권 침해',-25])}
 if(P.step===1){P.pts.push(a==='1a'?['영상녹화 조사',8]:['조서만 작성',0])}
 if(P.step===2){P.pts.push(a==='2a'?['증거 제시 신문 — 자백·진술 확보',20]:a==='2b'?['강압 수사 — 징계 대상',-40]:['회유·허위 약속',-20])}
 if(P.step===3){cu.det=a==='3a'?(P.ser?'warrant':'rejected'):'release';const ok=(a==='3a')===P.ser;P.pts.push(ok?[a==='3a'?'구속영장 발부 (도주·증거인멸 우려 인정)':'불구속 수사 판단 적정',15]:[a==='3a'?'구속영장 기각 (구속 사유 부족)':'중대 범죄 피의자 석방 — 재범 위험',-20])}
 if(P.step===4){P.pts.push(a==='4a'?['검찰 송치 완료',15]:['기록 누락 — 보완수사 요구',-15]);
  const sc=P.pts.reduce((x,p)=>x+p[1],0);S().field.sent=(S().field.sent||0)+1;me(`${cu.name} 피의자 ${cu.why} 혐의로 검찰 송치 완료.`);
  if(FS.inside)FS.inside.intgWho=null;if(cu.det==='warrant')later(1,()=>xferStart(cu));else cellRelease(cu);
  return done({title:`${cu.why} 수사 · 송치`,pts:P.pts},`<p class="mut">체포 → 유치장 입감 → 권리 고지 → 조사(영상녹화) → 신병 처리(구속/불구속) → 송치 → ${cu.det==='warrant'?'<b>구속 — 법무부 호송차로 구치소 이감</b>':'불구속 — 석방'}. ${sc>=50?'검사: “수사가 깔끔합니다.”':''}</p>`)}
 P.step++;M.sfx('click');intgRender()}
function intgAuto(cu){const ser=SERIOUS.test(cu.why),sc=Math.round((15+8+20+15+15)*.8);FS.score+=sc;earnF('tax',sc*4);S().field.sent=(S().field.sent||0)+1;
 radio(`무무 1호, ${cu.name} 조사 완료. 진술거부권 고지·영상녹화 조사. ${ser?'구속영장 신청':'불구속'} 후 검찰 송치.`,'good','상황실 확인.')}
function stairsPanel(){const cur=FS.inside.kind;FS.proc={kind:'stairs'};show(`<h3 class="dh">계단·엘리베이터</h3><p class="mut">현재: ${FS.inside.D.n}</p><div class="lst">${[['station2','2층 — 서장실·대회의실·경무과·수사과·여성청소년과·사이버수사팀'],['station','1층 — 112 종합상황실·형사과·조사실·유치장·민원실'],['stationb1','지하 1층 — 주차장·증거물 보관실·실내 사격장'],['station3','3층 — 112 종합상황실 (확장)·CCTV 통합관제']].filter(f=>f[0]!==cur).map(f=>opt('fl_'+f[0],f[1])).join('')}${opt('close','닫기')}</div>`)}
function stairsFx(v){FS.proc=null;M.RT.lock=false;M.closeModal();M.sfx('door');inEnter(v.slice(3),null,1)}
/* ---------- 날씨 시스템 (기상 변화·특보·체감) ---------- */
const WXB={'맑음':'맑음','구름조금':'맑음','흐림':'흐림','비':'비','폭우':'비','뇌우':'비','태풍':'비','눈':'눈','폭설':'눈','안개':'안개','황사':'흐림','폭염':'맑음'};
const WXN={'봄':{'맑음':['구름조금','황사'],'구름조금':['맑음','흐림'],'흐림':['비','구름조금','안개'],'비':['흐림','뇌우'],'뇌우':['비'],'황사':['맑음','흐림'],'안개':['맑음','흐림']},
 '여름':{'맑음':['폭염','구름조금'],'폭염':['구름조금','뇌우'],'구름조금':['맑음','흐림'],'흐림':['비','폭우','구름조금'],'비':['폭우','흐림','뇌우'],'폭우':['비','태풍','뇌우'],'뇌우':['비','흐림'],'태풍':['폭우'],'안개':['맑음']},
 '가을':{'맑음':['구름조금','안개'],'구름조금':['맑음','흐림'],'흐림':['비','구름조금'],'비':['흐림'],'안개':['맑음','구름조금'],'뇌우':['비']},
 '겨울':{'맑음':['구름조금','흐림'],'구름조금':['맑음','흐림'],'흐림':['눈','구름조금'],'눈':['폭설','흐림','눈'],'폭설':['눈'],'안개':['맑음'],'비':['눈','흐림']}};
const WXDESC={'맑음':'맑음','구름조금':'구름 조금','흐림':'흐림','비':'비','폭우':'호우 경보 — 시간당 50mm 이상','뇌우':'뇌우 — 낙뢰·돌풍 주의','태풍':'태풍 경보 — 강풍·폭우','눈':'눈','폭설':'대설 경보 — 노면 결빙','안개':'짙은 안개 — 가시거리 100m 미만','황사':'황사·미세먼지 매우 나쁨','폭염':'폭염 경보 — 체감 35℃ 이상'};
function XMAS(){const d=new Date(),m=d.getMonth()+1,dd=d.getDate();return (m===12&&dd>=15)||(m===1&&dd<=5)}
function SEAS(){const s=S();return ['봄','여름','가을','겨울'][window.SEAI?window.SEAI():((s.day-1)/7|0)%4]}
function WX(){const s=S();if(!FS.wx||FS.wx.day!==s.day&&WXB[FS.wx.k]!==s.weather)FS.wx={k:s.weather,t:rnd(150,260),day:s.day,wet:FS.wx?FS.wx.wet:0,snow:FS.wx?FS.wx.snow:0,wind:rnd(-.4,.4),cl:[]};return FS.wx}
function wxTemp(){if(window.REAL&&REAL.on()&&REAL.ok&&REAL.temp!=null)return REAL.temp;const s=S(),k=WX().k,base={'봄':14,'여름':29,'가을':15,'겨울':-2}[SEAS()],h=s.min/60,di=Math.cos((h-15)/24*Math.PI*2)*5;const T0=Math.round(base+di+(k==='폭염'?7:0)+(['비','폭우','뇌우','태풍','흐림'].includes(k)?-3:0)+(k==='폭설'?-4:0));return (k==='눈'||k==='폭설')?Math.min(T0,0):T0}
function wxUpdate(dt){{const w0=WX();if(window.REAL&&REAL.on()&&REAL.ok&&REAL.wx&&w0.k!==REAL.wx){w0.k=REAL.wx;S().weather=REAL.base;w0.t=99999}else if(window.REAL&&REAL.on()&&REAL.ok)w0.t=Math.max(w0.t,9999)}const w=WX(),s=S(),k=w.k,rainy=['비','폭우','뇌우','태풍'].includes(k),snowy=k==='눈'||k==='폭설';
 w.wet=clamp(w.wet+(rainy?dt/40:-dt/120),0,1);w.snow=clamp(w.snow+(snowy?dt/(k==='폭설'?40:90):-dt/400),0,1);if(w.snow>.35&&!w.icyR){w.icyR=1;later(.5,()=>{radio('상황실: 눈이 쌓이고 있습니다. 전 순찰차 빙판길 서행, 제설차 출동 중. 낙상·미끄럼 사고 주의.','warn','무무 1호, 수신. 서행하겠습니다.');try{emo('⛄','눈 쌓임!')}catch(e){}})}if(w.snow<.1)w.icyR=0;
 w.t-=dt;if(w.t<=0){w.t=rnd(160,300);const nx=(WXN[SEAS()][k]||['맑음']);const n=pick(nx);if(n!==k){w.k=n;s.weather=WXB[n];w.wind=n==='태풍'?rnd(1.2,1.8)*(Math.random()<.5?-1:1):rnd(-.4,.4);
   radio(`기상청 ${['폭우','뇌우','태풍','폭설','폭염','안개','황사'].includes(n)?'특보':'예보'}: ${WXDESC[n]}.${n==='폭우'||n==='태풍'?' 저지대·하천 순찰 강화 바람.':n==='폭설'?' 제설차 출동, 감속 운행.':n==='폭염'?' 온열질환자 신고 증가 예상.':''}`,['폭우','뇌우','태풍','폭설','폭염'].includes(n)?'warn':'good','무무 1호 수신.')}}
 if(k==='뇌우'||k==='태풍'){w.lt=(w.lt??rnd(4,10))-dt;if(w.lt<=0){w.lt=rnd(6,16);FS.flash=.12;w.bolt={x:PL.x+rnd(-180,180),y:PL.y+rnd(-260,120),t:.35};setTimeout(()=>M.sfx('thunder'),rnd(200,1400));
   if(Math.random()<.18&&!FS.calls.some(c=>c.type==='control')){newCall('control');radio('상황실: 낙뢰로 정전 — 교차로 신호기 꺼짐. 수신호 통제 바람.','bad')}}}
 if(w.bolt){w.bolt.t-=dt;if(w.bolt.t<=0)w.bolt=null}
 w.ct=(w.ct??30)-dt;if(w.ct<=0){w.ct=rnd(60,120);if(k==='태풍'&&Math.random()<.5&&!FS.calls.some(c=>c.type==='disaster'))newCall('disaster');if(k==='폭염'&&Math.random()<.35)newCall('medical');if(k==='폭우'&&Math.random()<.3&&!FS.calls.some(c=>c.type==='disaster'))newCall('disaster')}}
function wxPanel(){const w=WX();FS.proc={kind:'result'};show(`<h3 class="dh">기상 정보</h3><p><b>${w.k}</b> · ${wxTemp()}℃ · ${SEAS()}</p><p class="mut">${WXDESC[w.k]}</p>
 <div class="clue">노면: ${w.snow>.3?'눈 쌓임 — 제동 거리 2배':w.wet>.3?'젖음 — 미끄럼 주의':'건조'} · 바람: ${Math.abs(w.wind)>1?'강풍':Math.abs(w.wind)>.25?'약간':'잔잔'} · 다음 변화까지 약 ${Math.round(w.t/60)}분</div>
 <p class="mut">비·눈: 미끄러짐·사고 신고 증가 · 안개: 시야 감소 · 뇌우: 낙뢰 정전 → 신호기 고장 · 태풍·호우: 재난 신고 · 폭염: 온열질환 신고</p><div class="lst">${opt('close','닫기')}</div>`)}
/* ---------- 구치소 일과 시뮬레이션 ---------- */
function jailHour(){return (S().min||480)/60}
function sunVec(){const h=jailHour();if(h<5.8||h>19.2)return null;const t=(h-6)/13,az=Math.PI*(t),el=Math.sin(Math.PI*clamp(t,0,1));const len=1/(Math.max(.12,el)+.28);return {dx:-Math.cos(az)*len,dy:-.55*len*Math.max(.25,1-el*.6),a:clamp(.26*Math.min(1,el*3+.2),.05,.26)}}
function hull(P){P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];for(const p of P){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(let i=P.length-1;i>=0;i--){const p=P[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}up.pop();lo.pop();return lo.concat(up)}
function drawBldShadows(vis,night){const sv=sunVec();const cloudy=/\uBE44|\uB208|\uD750\uB9BC|\uC548\uAC1C|\uD0DC\uD48D/.test(S().weather||'');
 b.save();
 if(sv&&!cloudy){b.fillStyle=`rgba(18,22,44,${(sv.a*(1-night)).toFixed(3)})`;b.beginPath();
  for(const o of vis){const L=(JOS?(o.kind==='police'?3.2:1.7):Math.min(o.H,14))*7,dx=sv.dx*L,dy=sv.dy*L,x0=o.x-vx0,y0=o.y-vy0,x1=x0+o.w,y1=y0+o.h;
   const h=hull([[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0+dx,y0+dy],[x1+dx,y0+dy],[x1+dx,y1+dy],[x0+dx,y1+dy]]);b.moveTo(h[0][0],h[0][1]);for(let i=1;i<h.length;i++)b.lineTo(h[i][0],h[i][1]);b.closePath()}
  b.fill()}
 for(let k=1;k<=4;k++){b.strokeStyle=`rgba(10,12,24,${(.07*(1-night*.5)).toFixed(3)})`;b.lineWidth=2;for(const o of vis)b.strokeRect(Math.round(o.x-vx0)-k*1.5,Math.round(o.y-vy0)-k*1.5,o.w+k*3,o.h+k*3)}
 b.restore()}
let VGc=null,VGk='';
function drawGrade(bw,bh,night){const h=jailHour();let col=null,a=0;
 if(h>=5&&h<7.5){col='255,150,110';a=.16*(1-Math.abs(h-6.2)/1.3)}else if(h>=16&&h<19.5){col='255,160,70';a=.2*(1-Math.abs(h-18)/2)}else if(h>=10&&h<15){col='200,225,255';a=.05}
 if(col&&a>0){b.save();b.globalCompositeOperation='soft-light';b.fillStyle=`rgba(${col},${Math.max(0,a).toFixed(3)})`;b.fillRect(0,0,bw,bh);b.restore()}
 const key=bw+'x'+bh;if(VGk!==key){VGk=key;VGc=document.createElement('canvas');VGc.width=bw;VGc.height=bh;const z=VGc.getContext('2d'),g=z.createRadialGradient(bw/2,bh/2,Math.min(bw,bh)*.35,bw/2,bh/2,Math.hypot(bw,bh)*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(4,6,20,.42)');z.fillStyle=g;z.fillRect(0,0,bw,bh)}
 b.drawImage(VGc,0,0)}

function jailOpen(){const h=jailHour();return h>=6&&h<21}
function jailAct(){const h=jailHour();return h<6||h>=21?'sleep':(h<7||(h>=12&&h<13)||(h>=18&&h<19))?'meal':(h<9)?'roll':(h<12||(h>=13&&h<15))?'work':(h<18)?'yard':'free'}
const JACT={sleep:'취침',meal:'식사',roll:'점호·청소',work:'작업·직업훈련',yard:'운동 시간',free:'자유 시간'};
function jailPath(D,sx,sy,tx,ty){const Wd=D.m[0].length,Hd=D.m.length,pass=(x,y)=>{const ch=D.m[y]&&D.m[y][x];return ch!==undefined&&!'#cbotmhnHjlFQvpeMdWRG'.includes(ch)||(x===tx&&y===ty)};
 const q=[[sx,sy]],prev={};prev[sx+','+sy]=null;while(q.length){const [x,y]=q.shift();if(x===tx&&y===ty)break;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(k in prev||!pass(nx,ny))continue;if(D.m[ny][nx]==='+'&&!jailOpen())continue;prev[k]=[x,y];q.push([nx,ny])}}
 if(!((tx+','+ty) in prev))return null;const out=[];let k=[tx,ty];while(k){out.unshift(k);k=prev[k[0]+','+k[1]]}return out}
function jailSim(I0,D,add,P,s,c,T){const act=jailAct(),dt=1/60;FS.jail=FS.jail||{};{const n=(S().field.prison||[]).length;if(FS.jail.n!==n){FS.jail={n}}}const I=FS.jail;
 if(!I.inm){I.inm=[];const L=inmates2();const spots=(ch)=>{const o=[];D.m.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]===ch)o.push([x,y])});return o};
  const UY=y=>D.uy?D.uy[y]:y,UX=x=>D.ux?D.ux[x]:x,NY=y=>D.uy?D.uy.indexOf(y):y,NX=x=>D.ux?D.ux.indexOf(x):x;I.seat=spots('h').filter(p=>UY(p[1])<16);I.mach=spots('m').map(p=>[p[0]+1,p[1]]).filter(p=>D.m[p[1]][p[0]]==='.');I.yard=[];D.m.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(UY(y)>=17&&UY(y)<=22&&UX(x)>=1&&UX(x)<=16&&r[x]==='.')I.yard.push([x,y])});I.lib=spots('h').filter(p=>UY(p[1])>16&&UX(p[0])>25);
  L.forEach((m,i)=>{const k=i%7,top=i<7,cx=1+k*3+(i>=7?1:0),cy=NY(top?2:7);I.inm.push({...m,i,cell:[top?1+k*3+1:1+k*3+1,cy],x:1+k*3+1.5,y:cy+.5,path:null,goal:null,ph:Math.random()*4,lk:{k:'cit',s:['#efc39f','#dba981','#f7d6b8','#c48b62'][i%4],h:['#1a1a1a','#3a2a1a','#555','#2a1f18'][i%4],f:false,u:'#7f9ab3',p:'#6d86a0'}})});
  I.init=1;I.grd=[];for(let i=0;i<3;i++)I.grd.push({x:[12,6,20][i]+.5,y:NY([4,19,12][i])+.5,path:null,ph:0,lk:{k:'patrol',s:'#efc39f',h:'#222',f:false,u:'#2a3a2a'}});I.bub=[]}
 const goalFor=(m)=>{if(act==='sleep'||act==='roll'||act==='free')return m.cell;if(act==='meal')return I.seat[m.i%I.seat.length];if(act==='work')return m.i%3===2?(I.lib[m.i%I.lib.length]||m.cell):I.mach[m.i%I.mach.length];return m.goalY&&Math.random()>.004?m.goalY:(m.goalY=pick(I.yard))};
 const step=(n,spd)=>{if(!n.path||!n.path.length){n.mv=0;return}const [tx,ty]=n.path[0],gx=tx+.5,gy=ty+.5,dx=gx-n.x,dy=gy-n.y,d=Math.hypot(dx,dy);if(d<.06){n.path.shift();return}const st=Math.min(d,spd*dt);n.x+=dx/d*st;n.y+=dy/d*st;n.vk=isoView(dx,dy);n.mv=1;n.ph+=dt*6};
 if(I.init){I.init=0;for(const m of I.inm){const g=goalFor(m);m.x=g[0]+.5;m.y=g[1]+.5;m.goal=g;m.path=[]}}
 for(const m of I.inm){const g=goalFor(m);if(!m.goal||m.goal[0]!==g[0]||m.goal[1]!==g[1]){m.goal=g;m.path=jailPath(D,Math.floor(m.x),Math.floor(m.y),g[0],g[1])||[]}step(m,1.6);
  const pose=m.mv?'walk':act==='sleep'?'rest':act==='meal'||act==='work'?'work':'idle';
  add(m.x+m.y-.1,()=>{const k=m.vk??2,im=MS(m.lk,m.mv?ISOV[k]:'fq',(m.ph|0)%4,pose,m.mv?!!ISOF[k]:false),p=P(m.x,m.y),kk=s*1.35;c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(p[0],p[1],6*kk,2.5*kk,0,0,7);c.fill();c.drawImage(im,Math.round(p[0]-IW(im)*kk/2),Math.round(p[1]-IH(im)*kk+2*kk),Math.round(IW(im)*kk),Math.round(IH(im)*kk));
   const no=String(1000+m.i*37%900);c.fillStyle='#f4f4f4';c.fillRect(p[0]-5*kk*.6,p[1]-IH(im)*kk*.55,10*kk*.6,4*kk*.6);
   if(m.real){c.font='11px "Do Hyeon",sans-serif';const tw=c.measureText(m.name).width+10;c.fillStyle='rgba(245,197,24,.95)';c.fillRect(p[0]-tw/2,p[1]-IH(im)*kk-6,tw,15);c.fillStyle='#1b1400';c.textAlign='center';c.textBaseline='middle';c.fillText(m.name,p[0],p[1]-IH(im)*kk+1.5)}})}
 for(const gd of I.grd){if(!gd.path||!gd.path.length){const t=pick([[12,4],[20,4],[3,4],[6,12],[18,12],[8,19],[14,20],[21,20],[27,12]]);gd.path=jailPath(D,Math.floor(gd.x),Math.floor(gd.y),t[0],t[1])||[]}step(gd,1.3);
  add(gd.x+gd.y-.1,()=>{const k=gd.vk??2,im=MS(gd.lk,ISOV[k],(gd.ph|0)%4,gd.mv?'walk':'idle',!!ISOF[k]),p=P(gd.x,gd.y),kk=s*1.35;c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(p[0],p[1],6*kk,2.5*kk,0,0,7);c.fill();c.drawImage(im,Math.round(p[0]-IW(im)*kk/2),Math.round(p[1]-IH(im)*kk+2*kk),Math.round(IW(im)*kk),Math.round(IH(im)*kk));c.fillStyle='#f5c518';c.fillRect(p[0]-3,p[1]-IH(im)*kk*.62,6,2)})}
 I.jb=(I.jb??2)-dt;if(I.jb<=0){I.jb=2.6;const m=pick(I.inm);I.bub.push({m,t:3,txt:pick({meal:['오늘 반찬 괜찮네','국 좀 더 주세요'],work:['이번 달 작업 상여금 나오려나','기술 자격증 따서 나가야지'],yard:['한 판 더 하자!','바깥 공기 좋다'],sleep:['(코 고는 소리)','…'],roll:['점호 준비!','청소 끝났습니다'],free:['편지 써야지','책 빌려 왔어'] }[act])})}
 I.bub=I.bub.filter(q=>q.t>0);for(const q of I.bub){q.t-=dt;const p=P(q.m.x,q.m.y,30);c.globalAlpha=Math.min(1,q.t*2);c.font='12px "Do Hyeon",sans-serif';const tw=c.measureText(q.txt).width+14,bx=p[0]-tw/2,by=p[1]-10*s;c.fillStyle='#eef6ff';c.strokeStyle='#2a3a5a';c.lineWidth=2;c.beginPath();c.roundRect?c.roundRect(bx,by,tw,20,7):c.rect(bx,by,tw,20);c.fill();c.stroke();c.fillStyle='#1b2040';c.textAlign='center';c.textBaseline='middle';c.fillText(q.txt,p[0],by+10);c.globalAlpha=1}
 const p0=P(1,1,60);c.font='bold 13px "Do Hyeon",sans-serif';const lab=`🕘 ${JACT[act]} · ${jailOpen()?'수용실 개방':'수용실 잠금'}`,tw=c.measureText(lab).width+16;c.fillStyle='rgba(20,28,56,.85)';c.fillRect(W/2-tw/2,196,tw,22);c.fillStyle='#f5c518';c.textAlign='center';c.textBaseline='middle';c.fillText(lab,W/2,207)}
function inmates2(){const real=(S().field.prison||[]).slice(-14).map(r=>({...r,real:1}));let i=0;const F2=INM_FILL.concat([['노○○','사기'],['문○○','폭행'],['배○○','절도'],['양○○','공무집행방해'],['조○○','마약']]);while(real.length<14){const f=F2[i++%F2.length];real.push({name:f[0],why:f[1]})}return real.slice(0,14)}
/* ---------- 청렴도: 착한 경찰 · 나쁜 경찰 ---------- */
function KAR(){const f=F0();if(f.karma==null)f.karma=0;return f.karma}
function karma(n,why){const f=F0();f.karma=clamp(KAR()+n,-100,100);if(why)ftoast(`${n>0?'😇 청렴도 +':'😈 청렴도 '}${n} · ${why}`,n>0?'good':'bad');karmaCheck()}
function ktitle(k){k=k??KAR();return k>=70?'국민의 경찰':k>=35?'청렴 경찰':k>-20?'평범한 경찰':k>-55?'의심받는 경찰':'부패 경찰'}
function karmaCheck(){const f=F0(),k=KAR();f.kflag=f.kflag||{};
 if(k>=35&&!f.kflag.g1){f.kflag.g1=1;earnF('tax',1500);FS.score+=40;radio('상황실: 무무 1호, 청렴 공직자 표창 수여 결정. 축하한다.','good');ftoast('🏅 청렴 공직자 표창 — 예산 +1,500','good')}
 if(k>=70&&!f.kflag.g2){f.kflag.g2=1;earnF('tax',4000);FS.score+=120;ftoast('🏅 “국민의 경찰” 칭호 — 승진 심사 가산','good')}
 if(k<=-30&&!f.kflag.b1){f.kflag.b1=1;radio('(익명 메시지) 경찰 양반, 우리 흑룡파랑 잘 지내 보자고.','bad')}}
function bribeOffer(c,then){const r=prank(),amt=(150+ri(0,250))*(1+r);FS.proc={kind:'bribe',c,then,amt};
 show(`<h3 class="dh">뇌물 제안</h3>${say('운전자',pick(['저기… 이거 받으시고 한 번만 봐주세요.','바쁘실 텐데 커피값이라도… (봉투를 내민다)','우리 좋게 끝냅시다. 아무도 모를 거예요.']))}<p class="mut">봉투 속 현금 약 ${fmt(amt)}원 · 청렴도 ${KAR()} (${ktitle()})</p>
 <div class="lst">${opt('br_ref','정중히 거절하고 검문을 계속한다','청렴도 +')}${opt('br_arr','뇌물공여 현행범으로 체포한다','형법 제133조 — 청렴도 ++')}${opt('br_take','봉투를 받고 그냥 보내 준다','돈 +, 청렴도 크게 −, 감찰 위험')}</div>`)}
function bribeFx(v){const P=FS.proc,c=P.c;FS.proc=null;M.RT.lock=false;M.closeModal();
 if(v==='br_take'){earnF('tax',P.amt);karma(-14,'뇌물 수수');S().field.bribes=(S().field.bribes||0)+1;releaseCar(c);if(c.drv)c.drv.bribed=1;M.sfx('coin');return}
 if(v==='br_arr'){karma(8,'뇌물공여자 현행범 체포');c.state='impound';c.gone=FS.t+10;c.pullLane=c.lane;S().field.arrests++;FS.score+=12;FS.custody={name:c.drv?c.drv.name:'운전자',why:'뇌물공여'};FS.target={x:STN.x+96,y:STN.y+150,label:'경찰서로 호송'};M.sfx('cuff');return}
 karma(4,'뇌물 거절');if(P.then)P.then()}
function iaCheck(){const k=KAR(),f=F0();if(k>-15||FS.proc||FS.inside)return;const risk=Math.min(.6,(-k)/150);if(Math.random()>risk)return;
 FS.proc={kind:'ia'};show(`<h3 class="dh">🕵 감찰 조사</h3><p>청문감사관실에서 비위 제보를 받고 조사를 시작했습니다.</p><p class="mut">청렴도 ${k} · 뇌물 수수 ${S().field.bribes||0}회 · 압수물 착복 ${f.embz||0}회</p>
 <div class="lst">${opt('ia_adm','사실대로 인정하고 징계를 받는다','감봉 — 예산 감소, 청렴도 회복')}${opt('ia_deny','끝까지 부인한다','증거가 적으면 무혐의, 많으면 정직')}${opt('ia_hide','동료에게 진술을 맞춰 달라고 하고 증거를 없앤다','들키면 파면·계급 강등')}</div>`)}
function iaFx(v){FS.proc=null;M.RT.lock=false;M.closeModal();const f=F0(),k=KAR(),s=S();
 if(v==='ia_adm'){s.budget=Math.max(0,s.budget-2000);f.karma=Math.min(0,k+30);ftoast('징계(감봉 3개월) — 예산 −2,000, 청렴도 회복','warn');return}
 if(v==='ia_deny'){if(Math.random()<.45){ftoast('증거 불충분 — 무혐의 처분. 하지만 감찰은 계속 지켜봅니다','warn');f.karma=k+5}else{FS.score=Math.max(0,FS.score-150);s.budget=Math.max(0,s.budget-1500);f.karma=k+15;ftoast('정직 1개월 — 평가 −150, 예산 −1,500','bad')}return}
 if(Math.random()<.7){f.rank=Math.max(0,(f.rank||0)-2);f.karma=-40;s.budget=Math.max(0,s.budget-4000);FS.score=Math.max(0,FS.score-300);radio('청문감사관실: 증거인멸 시도 확인. 파면 의결 — 재심으로 계급 2단계 강등.','bad');ftoast('😈 증거인멸 발각 — 계급 2단계 강등, 예산 −4,000','bad')}
 else{f.karma=k-10;ftoast('증거인멸 성공… 하지만 마음이 무겁습니다 (청렴도 −10)','warn')}}
function gangOffer(){if(KAR()>-30||FS.proc||F0().gangDeal!=null)return;FS.proc={kind:'gdeal'};show(`<h3 class="dh">흑룡파의 제안</h3>${say('흑룡파 중간 간부','매달 섭섭지 않게 챙겨 드리죠. 단속 정보만 미리 알려 주시면 됩니다.')}<div class="lst">${opt('gd_no','거절하고 대화 내용을 녹음해 조직범죄수사대에 넘긴다','첩보 +40, 청렴도 +10')}${opt('gd_yes','제안을 받아들인다','매일 예산 +, 청렴도 −25, 조폭 소탕 불가')}</div>`)}
function gdealFx(v){FS.proc=null;M.RT.lock=false;M.closeModal();const f=F0();if(v==='gd_yes'){f.gangDeal=1;karma(-25,'조직폭력배와 유착');earnF('dirty',3000);GANG().intel=0;return}f.gangDeal=0;karma(10,'유착 제안 거절·신고');gangIntel(40)}
/* ---------- 자유 행동: 불심검문·대화·불법주차 ---------- */
const WANTED=['사기 지명수배','절도 지명수배','벌금 미납 수배','폭행 지명수배'];

/* ===== residents: name, age, job, daily routine ===== */
const RSN=['김','이','박','최','정','강','조','윤','장','임','한','오','서','신','권','황','안','송','류','홍'];
const RGN=['민준','서연','도윤','지우','하준','서윤','예준','하은','시우','지민','주원','수아','지호','지유','준서','채원','건우','다은','현우','예린','영수','순자','정희','철수','미영','상철','옥순','동현','유나','성민'];
const RJOB=[
 {k:'office',n:'회사원',ic:'💼',age:[24,58],a:[7,9,18,20],at:'회사',w:{m:3,d:1,e:3,n:1}},
 {k:'student',n:'학생',ic:'🎒',age:[9,18],a:[7.3,8.5,15,17.5],at:'학교',w:{m:4,d:.3,e:3,n:.1}},
 {k:'univ',n:'대학생',ic:'📚',age:[19,26],a:[9,10.5,17,23],at:'캠퍼스',w:{m:1,d:2,e:3,n:2}},
 {k:'shop',n:'가게 사장님',ic:'🏪',age:[30,68],a:[8,9,21,22],at:'가게',w:{m:1,d:1,e:1,n:.5}},
 {k:'cook',n:'요리사',ic:'🍳',age:[22,60],a:[9,10,21,22.5],at:'식당',w:{m:.5,d:1,e:1,n:.5}},
 {k:'nurse',n:'간호사',ic:'🏥',age:[23,55],a:[6.5,7,19,20],at:'병원',w:{m:1,d:.5,e:1,n:1}},
 {k:'rider',n:'배달 기사',ic:'🛵',age:[20,50],a:[10,11,22,24],at:'배달 중',w:{m:.5,d:2,e:2,n:2}},
 {k:'free',n:'프리랜서',ic:'💻',age:[25,45],a:[10,11,19,21],at:'카페',w:{m:.5,d:2,e:1,n:1}},
 {k:'clean',n:'환경미화원',ic:'🧹',age:[35,63],a:[4,5,13,14],at:'담당 구역',w:{m:2,d:1,e:.3,n:.5}},
 {k:'home',n:'주부',ic:'🛒',age:[30,65],a:[10,11,17,18],at:'시장',w:{m:1,d:3,e:1,n:.2}},
 {k:'elder',n:'어르신',ic:'🧓',age:[66,88],a:[6,7,11,17],at:'공원',w:{m:3,d:2,e:1,n:.1}},
 {k:'coach',n:'운동 코치',ic:'🏃',age:[24,45],a:[6,7,20,21],at:'체육관',w:{m:2,d:1,e:2,n:.3}},
 {k:'driver',n:'택시 기사',ic:'🚕',age:[35,70],a:[5,6,17,18],at:'운행 중',w:{m:1,d:1,e:1,n:1}}];
function resSeg(){const h=S().min/60;return h<5?'n':h<10?'m':h<16?'d':h<21?'e':'n'}
function resInit(p){if(p.res)return;const seg=resSeg();const L=p.kind==='child'?RJOB.filter(j=>j.k==='student'):RJOB;let tot=0;for(const j of L)tot+=j.w[seg];let r=Math.random()*tot,J=L[0];for(const j of L){r-=j.w[seg];if(r<=0){J=j;break}}
 const age=ri(J.age[0],J.age[1]),home=[clamp(Math.floor(p.x/BW)+ri(-3,3),0,NB-1)*BW+184,clamp(Math.floor(p.y/BW)+ri(-3,3),0,NB-1)*BW+304],work=[clamp(Math.floor(p.x/BW)+ri(-3,3),0,NB-1)*BW+184,clamp(Math.floor(p.y/BW)+ri(-3,3),0,NB-1)*BW+304];
 p.res={n:pick(RSN)+(UIL==='en'?' ':'')+pick(RGN),age,j:J.k,home:dongAt(home[0],home[1]),work:dongAt(work[0],work[1])};
 if(J.k==='student'&&p.kind!=='child'&&age<14)p.kind='child';if(J.k==='office'&&!p.act)p.col=pick(['#2a3448','#3a3f4a','#4a5568','#f4f4f4','#5a6a8a']);if(J.k==='elder'){p.hair=pick(['#d8d8d8','#c8c8c8','#e8e8e8']);p.sp*=.6;if(!p.act&&Math.random()<.4)p.act='stroll2'}if(J.k==='coach'&&Math.random()<.6){p.act='jog';p.sp*=1.6}if(J.k==='clean'){p.col='#f08a2a'}if(J.k==='nurse')p.col=pick(['#8ad0e0','#f4f4f4']);if(J.k==='student')p.col=pick(['#2a3a6a','#f4f4f4','#3a5a3a'])}
function resNow(r){const J=RJOB.find(j=>j.k===r.j)||RJOB[0],h=S().min/60,[a0,a1,b0,b1]=J.a,wk=S().day%7===6||S().day%7===0;
 if(h<4&&J.k!=='rider'&&J.k!=='driver')return '늦은 귀가 중 — 내일을 위해 얼른 집으로';if(h>=4&&h<a0-1)return '이른 아침 산책 중';
 if(h<a0)return `${J.at} ${'가기 전, 편의점 들르는 중'}`;
 if(h<a1)return `${J.k==='student'?'등교하는 중':'출근하는 중'} → ${r.work} ${J.at}`;
 if(h>=12&&h<13&&J.k!=='rider'&&J.k!=='driver')return '점심 먹으러 가는 중 🍚';
 if(h<b0)return J.k==='rider'?'음식 배달 중 — 다음 주문 기다리는 중':J.k==='driver'?'손님 내려 드리고 잠깐 쉬는 중':J.k==='elder'?'공원에서 친구분들과 바둑 한 판':J.k==='home'?'시장 보고 오는 길':J.k==='free'?'카페에서 일하다 바람 쐬는 중':`${J.at}${'에서 잠깐 나와 심부름 중'}`;
 if(h<b1)return `${J.k==='student'?'하교하는 중':'퇴근하는 중'} → ${r.home} ${'집'}`;
 return pick(['친구랑 저녁 약속 가는 길','헬스장 다녀오는 길','장 보고 집에 가는 길','가족 생일 케이크 사러 가는 중 🎂','야식 사러 나온 길']);}
function resCard(p){try{resInit(p)}catch(e){}const r=p.res;if(!r)return '';const J=RJOB.find(j=>j.k===r.j)||RJOB[0],f=S().field;f.met=(f.met||0)+(p.metc?0:1);p.metc=1;
 return `<div class="cd" style="margin:4px 0 8px;padding:8px 10px;border-radius:14px;background:#f4f8ff"><b>${J.ic} ${r.n}</b> <small class="mut">(${r.age}세 · ${J.n})</small><br><small>🏠 ${r.home} 거주 · 🏢 ${J.at}: ${r.work}</small><br><small>🕒 지금: ${resNow(r)}</small></div>`}

function stopPed(p){p.talked=1;p.fixed=1;const r=Math.random();p.role=p.jay?'jay':p.kind==='child'?'kid':r<.05?'wanted':r<.1?'knife':r<.17?'drunk':r<.25?'lost':'norm';
 const lines={jay:pick(['(머쓱하게) 아… 급해서 그만요. 차도 없길래…','신호 기다리기 너무 길어서요…','(휴대폰을 보다가 놀라며) 네? 제가요?']),kid:'(아이가 울먹인다) 엄마를 잃어버렸어요…',wanted:'(눈을 피하며) 왜요? 저 바빠요.',knife:'(가방을 꽉 쥐며) 아무것도 아닌데요.',drunk:'(혀가 꼬인 채) 경찰 아저씨~ 집이 어디더라…',lost:'저기… 무무역이 어느 쪽이에요?',norm:pick(['수고 많으세요!','무슨 일 있어요?','요즘 이 동네 조용하죠?'])};
 FS.proc={kind:'ped',p};show(`<h3 class="dh">시민과 대화</h3>${p.role==='norm'||p.role==='lost'||p.role==='jay'?resCard(p):''}${say(p.res&&(p.role==='norm'||p.role==='lost'||p.role==='jay')?p.res.n:'시민',lines[p.role])}<div class="lst">${p.role==='jay'?opt('q_jay','무단횡단 범칙금 고지 (3만원)','도로교통법 제10조 — 범칙금 납부 통고서 발부')+opt('q_jaywarn','위험성 설명하고 계도 (경고)','초범·경미 시 현장 계도 가능'):''}${opt('q_id','소속·성명을 밝히고 목적을 알린 뒤 신분 확인 요청','경찰관 직무집행법 제3조 — 거부할 수 있음')}${opt('q_bag','소지품 검사를 요청한다','상대방 동의 필요')}${opt('q_help','길 안내·도움 — 대화만','')}${opt('q_force','신분증을 강제로 받아 낸다','위법 — 임의 절차')}</div>`)}
function pedFx(v){const P=FS.proc,p=P.p;FS.proc=null;M.RT.lock=false;M.closeModal();p.fixed=p.xg?1:0;const ok=t=>{ftoast(t,'good')},s=S();
 if(v==='q_jay'){ok('범칙금 3만원 통고서 발부 — “네… 조심할게요.”');s.stats.solved++;s.today.solved++;FS.score+=3;earnF('fine',30);return}
 if(v==='q_jaywarn'){ok('계도 — “다음부턴 꼭 횡단보도로 건널게요!” 시민 만족도 상승');FS.score+=4;karma(1,'따뜻한 계도');return}
 if(v==='q_force'){FS.score-=8;ftoast('위법한 강제 신분 확인 — 민원 접수, 감찰 대상','bad');return}
 if(v==='q_help'){if(p.role==='lost'){ok('무무역 가는 길 안내 — “감사합니다!”');s.stats.solved++;earnF('tax',20)}else if(p.role==='kid'){ok('아이 보호 — 지구대로 데려가 보호자 연락 (182)');earnF('tax',80);FS.score+=6}else if(p.role==='drunk'){ok('주취자 보호 — 가족에게 인계');FS.score+=5}else ok('“수고하세요!” 시민 만족도 상승');const dd=s.dist.find(z=>z.id===distAt(p.x,p.y));if(dd)dd.sat=clamp(dd.sat+1,0,100);return}
 const consent=p.role==='wanted'?Math.random()<.6:p.role==='knife'?Math.random()<.5:Math.random()<.9;
 if(!consent){ftoast('시민이 거부했어요 — 임의 절차라 정중히 보내 드립니다','warn');FS.score+=2;if(p.role==='wanted'){p.kind='thief';p.run=1;p.fixed=0;p.wantedWhy=pick(WANTED);FS.footSus=p;radio('무무 1호, 불심검문 중 대상자 도주. 추격한다.','bad')}return}
 if(v==='q_id'){M.sfx('radio');if(p.role==='wanted'){const w=pick(WANTED);p.kind='thief';p.state='caught';p.wantedWhy=w;radio(`상황실 조회 결과: ${w} 대상자 확인!`,'bad','무무 1호, 신병 확보한다.');ftoast(`신원 조회 — ${w}! 체포하세요`,'bad');return}
  if(p.role==='kid')return ok('미아 — 지문 사전등록 조회로 보호자 확인, 인계 완료');ok('신원 조회 — 특이사항 없음. 협조에 감사 인사')}
 if(v==='q_bag'){if(p.role==='knife'){p.kind='thief';p.state='caught';p.wantedWhy='흉기 휴대 (경범죄)';ftoast('가방에서 접이식 칼 발견 — 경위 확인 후 조치','bad');return}ok('소지품 이상 없음 — 협조 감사')}}
function parkPanel(c){FS.proc={kind:'park',c};show(`<h3 class="dh">불법 주정차</h3><p class="mut">${c.model||'승용차'} · ${c.plate||''} · 인도 위 주차, 보행자 통행 방해</p><div class="lst">${opt('pk_call','차량 소유주에게 전화해 이동 요청','먼저 계도')}${opt('pk_ticket','과태료 스티커 부착 (도로교통법 제32조)','')}${opt('pk_tow','견인 요청','장시간·통행 방해 시')}</div>`)}
function parkFx(v){const P=FS.proc,c=P.c;FS.proc=null;M.RT.lock=false;M.closeModal();c.ticket=1;
 if(v==='pk_call'){if(Math.random()<.6){ftoast('차주가 와서 차를 뺐어요 — 계도 완료','good');c.illegal=0;c.state='drive';FS.score+=4}else{ftoast('차주 연락 안 됨 — 스티커·견인 검토','warn');c.ticket=0}}
 else if(v==='pk_ticket'){ftoast('과태료 스티커 부착 완료','good');earnF('tax',40);FS.score+=3}else{ftoast('견인차 요청 — 견인 완료','good');c.dead=1;c.gone=FS.t+3;FS.score+=3}}
function spawnIllegal(){const bl=blocksOf('comm').concat(blocksOf('home'));if(!bl.length)return;const [bx,by]=pick(bl);const x=(bx*BP+10)*TS+8,y=(by*BP+14+ri(0,6))*TS+8;
 if(FS.cars.some(o=>o.illegal&&Math.hypot(o.x-x,o.y-y)<40))return;const c=mkCar({x,y,ang:0,kind:'civ',col:pick(['#e9ecf1','#1d1f25','#8b9099','#a32b2b']),state:'parked',spd:0});c.illegal=1;c.model=pick(['소나타','아반떼','그랜저','K5']);c.plate=`${ri(10,99)}가 ${ri(1000,9999)}`;FS.cars.push(c)}
/* ---------- 마약 거래 검거 (던지기·대면 거래) ---------- */
const DTIER=['수거책(투약자)','운반책','총책'];
function DRUG(){const f=S().field;f.drug=f.drug||{tier:0,busts:0};return f.drug}

// ===== Major investigations (illegal entertainment bar / human trafficking) =====
const MIT={
 bar:{n:'불법 유흥업소 수사',icon:'🍸',loc:['night','comm'],tip:'무허가 유흥주점이 불법 도박판·바가지 감금 영업 중이라는 112 첩보',lead:'풍속단속계 팀장',
  ev:['영업 간판·호객행위 채증','출입 손님 진술 확보','카드 매출전표·장부 사진','건축물 용도 위반 확인'],pros:'식품위생법·도박개장·감금 혐의',sus:4,vic:2,vicN:'감금 피해 손님'},
 gamble:{n:'불법 도박장 수사',icon:'🎲',loc:['comm','night'],tip:'상가 지하에 회원제 불법 도박장(홀덤·바둑이)이 운영 중이라는 제보',lead:'형사과 강력팀장',
  ev:['출입 차량·망보는 인원 채증','도박 피해자 진술','계좌 입출금 내역 (금융정보 조회)','칩 환전소 위치 확인'],pros:'도박장 개설·상습도박 혐의',sus:4,vic:0},
 phish:{n:'보이스피싱 콜센터 수사',icon:'📞',loc:['comm','dept'],tip:'피해 신고 3건의 통화 발신지가 같은 오피스텔 — 보이스피싱 콜센터 의심',lead:'사이버수사대 팀장',
  ev:['대포폰 기지국 위치 일치','현금 수거책 동선 CCTV','피해자 계좌 이체 내역','사무실 출입·심야 조명 채증'],pros:'사기·전기통신금융사기법 위반 혐의',sus:5,vic:0},
 chop:{n:'대포차·장물 창고 수사',icon:'🔧',loc:['ind','comm'],tip:'도난 차량 GPS 신호가 공단 창고에서 끊겼다는 신고 — 대포차 해체 작업장 의심',lead:'교통범죄수사팀장',
  ev:['도난 차량 GPS 마지막 위치','번호판 교체 작업 채증','부품 매매 장부','창고 임대차 계약 확인'],pros:'특수절도·장물취득 혐의',sus:3,vic:0},
 fug:{n:'지명수배자 검거',icon:'🎯',loc:['home','comm'],tip:'도주했던 피의자의 은신처 첩보',lead:'형사과 강력팀장',
  ev:['휴대전화 기지국 위치 추적','주변 CCTV로 출입 확인','지인·집주인 탐문','은신처 생활 흔적 확인'],pros:'도주 피의자 체포영장 집행',sus:1,vic:0},
 mafia:{n:'마피아 조직 소탕',icon:'🕴',loc:['night','comm'],tip:'국제 범죄조직 "검은 독수리 패밀리"가 유흥가 상권 보호비 갈취·불법 총기 밀반입 중 — 본거지 첩보',lead:'광역수사대장',
  ev:['보호비 갈취 피해 업주 진술','조직원 통화 내역·자금 흐름','밀반입 총기 압수 (세관 공조)','보스 회동 장소 잠복 채증'],pros:'범죄단체조직·공갈·총포화약법 위반 혐의',sus:6,vic:0},
 traf:{n:'인신매매·강제노동 수사',icon:'⛓',loc:['ind','comm'],tip:'공장 창고에 외국인 노동자들이 여권을 빼앗긴 채 감금·강제노동 중이라는 이주민센터 신고',lead:'국제범죄수사대 팀장',
  ev:['창고 출입·감시 인원 채증','탈출 피해자 진술 (통역 지원)','여권 보관 장부·임금 미지급 증거','숙소 잠금장치·CCTV 확인'],pros:'인신매매·감금·근로기준법 위반 혐의',sus:5,vic:6,vicN:'구조 대상 노동자'}};
function miStart(type,at){if(FS.mi||FS.raid||FS.drugOp)return false;type=type||pick(['bar','traf','gamble','phish','chop','mafia']);const T=MIT[type];let x,y;
 if(at){x=at.x;y=at.y}else{let bl=[];for(const l of T.loc){bl=blocksOf(l);if(bl.length)break}if(!bl.length)return false;const [bx,by]=pick(bl);x=bx*BW+304;y=by*BW+313}
 FS.mi={type,x,y,phase:'brief',ev:0,evx:[],t:0,pts:[],log:[],sus:[],vic:[],stake:0,warrant:0,who:at&&at.who};if(type==='mafia'&&FS.mafiaEv){const n=Math.min(2,FS.mafiaEv);for(let i=0;i<n;i++){FS.mi.evx.push(MIT.mafia.ev[i]);FS.mi.ev++}FS.mafiaEv-=n}
 miLog('상황실',(at&&at.who?`수배자 ${at.who.name}(${at.who.why}) — `:'')+T.tip+'. 관할: '+dname(distAt(x,y)));miLog(T.lead,'무무 1호, 수사 브리핑 확인 바란다. 증거 3건 이상 확보 시 영장 신청 가능.');
 M.sfx('radio');radio(`상황실에서 무무 1호, 중요사건 첩보 — ${T.n}. 사건 브리핑 확인 바람.`,'warn','무무 1호, 브리핑 받겠다.');ftoast(`${T.icon} 중요사건 접수: ${T.n}`,'warn');return true}
function miLog(who,t){const m=FS.mi;if(!m)return;m.log.push([who,t,jailHour?Math.floor(jailHour()*60):0]);if(m.log.length>30)m.log.shift()}
function miMenu(){const m=FS.mi;if(!m)return;const T=MIT[m.type];FS.proc={kind:'mi'};
 const ph={brief:'첩보 접수',recon:'잠복·탐문 (증거 수집)',warrant:'영장 심사 중',ready:'영장 발부 — 작전 대기',op:'단속 작전 진행',done:'종결'}[m.phase];
 show(`<h3 class="dh">${T.icon} ${T.n}</h3><p class="mut">${dname(distAt(m.x,m.y))} · 단계: ${ph} · 증거 ${m.ev}/4</p>
 <div class="clue" style="font-size:12.5px;max-height:150px;overflow:auto">${m.log.slice(-8).map(l=>`<b>${esc(l[0])}</b>: ${esc(l[1])}`).join('<br>')}</div>
 ${m.evx.length?`<p class="mut" style="font-size:12px">확보 증거: ${m.evx.map(esc).join(' · ')}</p>`:''}
 <div class="lst">${m.phase==='brief'?opt('mi_go','수사 착수 — 현장 잠복·탐문','표시된 장소 근처에 머물면 채증, [탐문]으로 진술 확보')+opt('mi_drop','수사 보류 (다른 부서 이관)',''):''}
 ${m.phase==='recon'?opt('mi_wr','📄 검사에게 영장 신청',m.ev>=3?'증거 충분':'증거 부족 — 기각 가능성 높음')+opt('mi_nw','영장 없이 바로 단속 진입','위법 수집 증거 — 감점'):''}
 ${m.phase==='ready'?opt('mi_op','🚨 단속 작전 개시 (현장에서)','지원 순찰차·체포조 투입')+opt('mi_swat','🛡 경찰특공대와 합동 진입','저항 위험이 클 때'):''}
 ${m.type==='mafia'&&(m.phase==='recon'||m.phase==='ready')&&!m.bribed?opt('mi_bribe','💼 보스 측 변호사가 거액을 제안한다 — 받는다','검은돈 +20,000 · 수사 무마 · 평판 급락·감찰 위험'):''}${opt('mi_call','📞 '+T.lead+'에게 보고·지시 요청','')}${opt('close','닫기')}</div>`)}
function miFx(v){const m=FS.mi;if(!m)return;const T=MIT[m.type];FS.proc=null;M.RT.lock=false;M.closeModal();
 if(v==='mi_drop'){miLog('무무 1호','수사 보류, 타 부서 이관.');FS.mi=null;FS.target=null;ftoast('사건을 이관했습니다','warn');return}
 if(v==='mi_go'){m.phase='recon';FS.target={x:m.x,y:m.y,label:T.n+' 현장'};miLog('무무 1호','수사 착수. 현장 잠복 들어간다.');miLog(T.lead,'채증은 신분 노출 없이, 탐문은 소속 밝히고 임의로. 함정수사 금지.');ftoast('현장 근처(차에서 내려서)에 머물면 잠복 채증이 됩니다','good');return}
 if(v==='mi_bribe'){m.bribed=1;earnF('dirty',20000);karma(-30,'마피아 뇌물 수수·수사 무마');miLog('무무 1호','…증거 불충분으로 내사 종결.');FS.mi=null;FS.target=null;FS.mafiaDirty=(FS.mafiaDirty||0)+1;M.sfx('cash');ftoast('💸 검은돈 20,000 — 마피아와 결탁했습니다. 감찰이 지켜봅니다','bad');if(FS.mafiaDirty>=2)later(30,()=>{radio('감찰계에서 무무 1호, 마피아 유착 의혹으로 즉시 복귀 바람.','bad');FS.score-=40});return}
 if(v==='mi_call'){const h=m.phase==='recon'?(m.ev>=3?'증거 충분하다. 바로 영장 신청해.':`증거 ${m.ev}건. 잠복 더 하고, 근처 시민 탐문해 봐.`):m.phase==='ready'?'영장 나왔다. 지원 병력 붙여 줄 테니 현장에서 작전 개시해.':m.phase==='op'?(T.vic?'피해자 안전이 최우선이다. 출구 막고 체포조 투입.':'도주로 차단하고 검거해.'):'브리핑 확인하고 착수 여부 결정해.';miLog(T.lead,h);radio(`무무 1호, ${T.n} 진행 상황 보고.`,'warn',`${T.lead}: ${h}`);return}
 if(v==='mi_wr'){m.phase='warrant';miLog('무무 1호',`검사님, ${T.pros}로 압수수색·체포영장 신청합니다. 증거 ${m.ev}건.`);radio('무무 1호, 영장 신청서 검찰 송부.','warn','검찰청 당직 검사실 접수했다.');
  later(8,()=>{if(FS.mi!==m)return;if(m.ev>=3){m.phase='ready';m.warrant=1;m.pts.push(['증거 기반 영장 신청 — 압수수색·체포영장 발부',15]);miLog('담당 검사','영장 청구, 법원 발부됐습니다. 집행 시 영장 제시 필수.');radio('검사: 무무 1호, 영장 발부됐다. 집행 시 제시하라.','good','무무 1호, 수령.');ftoast('📄 영장 발부! 현장에서 단속 작전 개시','good')}
   else{m.phase='recon';m.pts.push(['증거 부족으로 영장 기각',-6]);miLog('담당 검사',`소명 부족으로 기각입니다. 증거 보강하세요 (현재 ${m.ev}건).`);radio('검사: 영장 기각. 증거 보강 바람.','bad');ftoast('영장 기각 — 증거를 더 모으세요','bad')}});return}
 if(v==='mi_nw'){m.pts.push(['영장 없이 진입 — 위법수집증거, 감찰 대상',-25]);karma(-6,'영장 없는 강제 진입');miLog('감찰','무영장 진입 경위서 제출 바람.');m.warrant=0;miOp(m,false);return}
 if(v==='mi_op'||v==='mi_swat'){if(Math.hypot(PL.x-m.x,PL.y-m.y)>140){ftoast('현장 근처에서 작전을 개시하세요','warn');FS.target={x:m.x,y:m.y,label:T.n+' 현장'};return}miOp(m,v==='mi_swat');return}}
function miOp(m,swat){const T=MIT[m.type];m.phase='op';m.t=0;m.opT=FS.t;M.sfx('whistle');
 M.radioSay(m.warrant?'경찰입니다! 압수수색 영장을 집행합니다. 그 자리에 멈추십시오!':'경찰입니다! 모두 그 자리에 멈추십시오!');
 if(m.warrant)m.pts.push(['영장 제시·고지 후 집행',10]);
 for(let i=0;i<T.sus;i++){let x,y,k=0;do{x=m.x+rnd(-50,50);y=m.y+rnd(-40,30);k++}while(solid(x,y)&&k<20);const p=spawnPed('thief',x,y);if(m.type==='mafia'){p.mafia=1;p.col='#16181d';if(i===0){p.boss=1;p.fhp=220}}p.sn=m.type==='mafia'?(i===0?'마피아 보스 "돈"':i<3?'마피아 간부':'마피아 조직원'):m.type==='fug'&&m.who?`수배자 ${m.who.name}`:{bar:'업주·종업원',traf:'알선 조직원',gamble:'도박장 운영진',phish:'콜센터 조직원',chop:'절도·해체 조직원'}[m.type]||'피의자';p.majWhy=T.pros;p.miS=1;m.sus.push(p);if(i<2&&!swat)brawlStart(p,p.sn);else{p.run=1;FS.footSus=p}}
 for(let i=0;i<T.vic;i++){let x,y,k=0;do{x=m.x+rnd(-40,40);y=m.y+rnd(-30,20);k++}while(solid(x,y)&&k<20);const p=spawnPed('ped',x,y);p.fixed=1;p.miV=1;p.col=pick(['#c9a46a','#8a6a4a','#6a7a8a','#a0504a']);p.t=0;m.vic.push(p)}
 later(1,()=>reqSupport());if(swat){m.pts.push(['특공대 합동 진입 — 저항 최소화',6]);later(2,()=>reqSWAT(true))}
 miLog('무무 1호','단속 개시! 출입구 통제, 체포조 투입.');ftoast(T.vic?`${T.vicN} ${T.vic}명 — 가까이 가서 [구조]하세요`:'피의자를 검거하세요','warn')}
const HOTT=['gamble','phish','chop','bar','traf','mafia'];
function hotUpdate(dt){FS.hot=FS.hot||[];FS.hotT=(FS.hotT??30)-dt;if(FS.hotT<=0&&FS.hot.length<3){FS.hotT=rnd(150,260);const type=pick(HOTT),T=MIT[type];let bl=[];for(const l of T.loc){bl=blocksOf(l);if(bl.length)break}if(!bl.length)return;const [bx,by]=pick(bl);const h={type,x:bx*BW+304,y:by*BW+313,t:FS.t};FS.hot.push(h);radio(`상황실에서 각 순찰차, ${dname(distAt(h.x,h.y))} ${T.n.replace(' 수사','')} 의심 신고 누적. 지도 ⚠ 표시 장소 확인 바람.`,'warn')}
 FS.hot=FS.hot.filter(h=>FS.t-h.t<900)}
function wantAdd(p,why){FS.wanted=FS.wanted||[];if(FS.wanted.length>=4)FS.wanted.shift();const [bx,by]=pick(blocksOf('home').length?blocksOf('home'):blocksOf('comm'));
 const w={name:p.dn||pick(['김','이','박','최','정','강','조','윤'])+pick(['모씨','○○']),why:why||'도주',x:bx*BW+304,y:by*BW+313,t:FS.t};FS.wanted.push(w);
 later(4,()=>radio(`상황실에서 무무 1호, 도주 피의자 지명수배 등록. 체포영장 신청 가능. 은신처 첩보 들어오면 알리겠다.`,'warn','무무 1호, 수배 확인.'));
 later(rnd(60,120),()=>{if(!(FS.wanted||[]).includes(w))return;w.known=1;FS.hot=FS.hot||[];FS.hot.push({type:'fug',x:w.x,y:w.y,t:FS.t,who:w});radio(`상황실에서 무무 1호, 수배자 ${w.name} 은신처 첩보 — ${dname(distAt(w.x,w.y))}. 지도 🎯 확인.`,'bad','무무 1호, 확인.')})}
function hotTasks(){const out=[];if(PL.car||FS.mi)return out;for(const h of FS.hot||[]){if(Math.hypot(PL.x-h.x,PL.y-h.y)<70)out.push({x:h.x,y:h.y,t:`${MIT[h.type].icon} 문제 장소 조사 — ${MIT[h.type].n} 착수`,f:()=>{FS.hot=FS.hot.filter(q=>q!==h);if(miStart(h.type,h)){const m=FS.mi;m.phase='recon';FS.target={x:m.x,y:m.y,label:MIT[h.type].n+' 현장'};miLog('무무 1호','현장 직접 확인, 수사 착수. 잠복·탐문 시작.');ftoast('수사 착수 — 증거 3건 모아 [지휘]→중요사건에서 영장 신청','good')}}})}return out}
function drawHot(){for(const h of FS.hot||[]){const x=Math.round(h.x-vx0),y=Math.round(h.y-vy0)-30+Math.sin(FS.t*3)*3;if(x<-60||y<-60||x>3000||y>3000)continue;b.fillStyle=h.type==='fug'?'rgba(220,40,40,.9)':'rgba(245,190,30,.92)';b.beginPath();b.arc(x,y,9,0,7);b.fill();b.strokeStyle='#0b0d14';b.lineWidth=2;b.stroke();b.font='11px sans-serif';b.textAlign='center';b.textBaseline='middle';b.fillText(h.type==='fug'?'🎯':'⚠',x,y+1);b.textBaseline='alphabetic';b.strokeStyle='rgba(245,190,30,.5)';b.lineWidth=1;b.beginPath();b.arc(x,y+30,16+((FS.t*20)%14),0,7);b.stroke()}}
function miTasks(){const m=FS.mi;if(!m)return [];const out=[];const T=MIT[m.type];
 if(m.phase==='recon'&&!PL.car&&!m.asked&&Math.hypot(PL.x-m.x,PL.y-m.y)<90)out.push({x:PL.x,y:PL.y,t:'🔎 주변 시민 탐문 (소속 밝히고)',f:()=>{m.asked=1;miEv(m,1);miLog('목격 시민',m.type==='bar'?'밤마다 손님 끌고 들어가는데, 나올 땐 싸우는 소리가 나요.':'새벽에 승합차로 사람들을 실어 나르고 문을 밖에서 잠가요.');M.sfx('beep')}});
 if(m.phase==='recon'&&m.ev>=3)out.push({x:PL.x,y:PL.y,t:'📄 검사에게 영장 신청 (증거 '+m.ev+'건)',f:()=>{FS.proc={kind:'mi'};miFx('mi_wr')}});
 if(m.phase==='ready'&&!PL.car&&Math.hypot(PL.x-m.x,PL.y-m.y)<120)out.push({x:PL.x,y:PL.y,t:'🚨 영장 집행 — 단속·체포 개시',f:()=>{FS.proc={kind:'mi'};miFx('mi_op')}});
 if(m.phase==='op')for(const p of m.vic){if(p.gone||p.saved)continue;out.push({x:p.x,y:p.y,t:`🤝 ${MIT[m.type].vicN} 구조 · 보호`,f:()=>{p.saved=1;p.gone=1;m.saved=(m.saved||0)+1;M.sfx('win');ftoast(`${MIT[m.type].vicN} 구조 (${m.saved}/${m.vic.length}) — ${m.type==='traf'?'통역·쉼터 연계':'귀가 조치'}`,'good')}})}
 return out}
function miEv(m,n){const T=MIT[m.type];for(let i=0;i<n&&m.ev<4;i++){m.evx.push(T.ev[m.ev]);m.ev++;M.sfx('shutter');FS.flash=.12;ftoast(`증거 확보: ${T.ev[m.ev-1]} (${m.ev}/4)`,'good')}
 if(m.ev===3){miLog('무무 1호','증거 3건 확보. 영장 신청 가능.');radio('무무 1호, 증거 3건 확보. 영장 신청 준비.','good',`${T.lead}: 좋다, 사건 메뉴에서 바로 신청해.`)}}
function miUpdate(dt){const m=FS.mi;if(!m)return;
 if(m.phase==='recon'&&!PL.car&&Math.hypot(PL.x-m.x,PL.y-m.y)<110){m.stake+=dt;if(m.stake>=7&&m.ev<4){m.stake=0;if(m.ev<3||m.asked)miEv(m,1)}}
 if(m.phase==='op'){m.t+=dt;m.acT=(m.acT??8)-dt;
  if(m.acT<=0&&((FS.supO||[]).some(o=>!o.down)||m.t>20)){m.acT=rnd(5,9);const q=m.sus.find(p=>!p.gone&&p.state!=='caught'&&p.state!=='fight'&&!p.boss);if(q){q.state='caught';q.gone=1;q.miC=1;M.sfx('cuff');ftoast(`체포조가 도주하던 ${q.sn}를 검거했습니다`,'good');radio(`체포조, ${q.sn} 1명 검거. 수갑 채웠다.`,'good')}}const left=m.sus.filter(p=>!p.gone&&p.state!=='caught').length,vl=m.vic.filter(p=>!p.saved&&!p.gone).length;
  for(const p of m.sus)if(p.state==='caught'&&!p.miC){p.miC=1;m.got=(m.got||0)+1}
  if((left===0&&vl===0)||m.t>150)miEnd(m)}}
function miEnd(m){if(m.phase==='done')return;m.phase='done';const T=MIT[m.type];const got=m.sus.filter(p=>p.miC||p.state==='caught').length,sv=m.saved||0;
 m.pts.push([`증거 확보 ${m.ev}/4건`,m.ev*4]);m.pts.push([`피의자 검거 ${got}/${m.sus.length}명`,got*8-(m.sus.length-got)*5]);
 if(T.vic)m.pts.push([`${T.vicN} 구조 ${sv}/${m.vic.length}명`,sv*8-(m.vic.length-sv)*10]);
 if(m.type==='traf'&&sv)m.pts.push(['피해자 통역·의료·쉼터 연계 (피해자 보호 원칙)',8]);
 for(const p of m.sus.concat(m.vic))p.gone=1;S().field.arrests+=got;
 if(m.type==='mafia'&&m.sus[0]&&(m.sus[0].miC||m.sus[0].state==='caught')){m.pts.push(['마피아 보스 검거 — 조직 와해',30]);M.gem&&M.gem(20,'마피아 보스 검거')}else if(got&&M.gem)M.gem(5,'중요사건 해결');const conf=m.type==='mafia'?got*400:m.type==='fug'?0:m.type==='phish'?got*200:m.type==='bar'||m.type==='gamble'?got*150:got*100;if(m.type==='fug'&&got&&m.who){FS.wanted=(FS.wanted||[]).filter(w=>w!==m.who);m.pts.push(['지명수배자 체포영장 집행·검거',20])}if(conf&&m.warrant)earnF('fine',conf);
 miLog('무무 1호',`작전 종료. 검거 ${got}명${T.vic?`, 구조 ${sv}명`:''}. 송치 준비.`);FS.mi=null;FS.target=null;FS.miT=rnd(500,800);
 if(got){const ev=m.ev,w=m.warrant,boss=m.type==='mafia'&&m.sus[0]&&m.sus[0].miC;const yrs={mafia:boss?15:7,traf:9,phish:6,gamble:3,bar:2,chop:4,fug:5}[m.type]||3;
  later(rnd(90,160),()=>{let v,tag,sc;if(!w){v=`${T.n} 피고인들 — 위법수집증거 배제로 무죄 석방`;tag='bad';sc=-10}else if(ev>=4){v=`${T.n} 주범 징역 ${yrs}년, 공범 ${got-1>0?got-1+'명 징역 '+Math.max(1,yrs-3)+'년':''} 선고 — 범죄수익 전액 추징`;tag='good';sc=12}else{v=`${T.n} 주범 징역 ${Math.max(1,yrs-3)}년 (일부 혐의 증거 부족 무죄)`;tag='warn';sc=4}
   FS.score+=sc;S().field.verdicts=(S().field.verdicts||0)+1;if(sc>0&&M.gem)M.gem(sc>=12?5:2,'판결');(FS.news=FS.news||[]).push(v);M.sfx(tag==='good'?'win':'beep');ftoast('⚖ 법원 판결: '+v+` (${sc>0?'+':''}${sc})`,tag);radio('상황실에서 무무 1호, 송치 사건 판결 통보 — '+v+'.',tag)})}
 done({title:T.n,pts:m.pts},`<div class="clue">${m.warrant?'범죄수익 몰수·추징금 +'+fmt(conf)+' (벌금·몰수 수입)':'영장 없이 확보한 증거는 재판에서 쓸 수 없어 몰수가 불가능합니다.'}<br>사건 소통 기록 ${m.log.length}건이 수사 서류로 첨부되었습니다.</div>`)}

// ===== Realism: onlookers, community-requested patrol spots, citizen walk-up requests =====
const FLEXN=['여성 안심 귀갓길','어린이 통학로','공원 산책로','원룸촌 골목','상가 뒷골목','버스정류장 주변','편의점 앞 심야 구역'];
function flexUpdate(dt){FS.flex=FS.flex||[];if(!FS.flex.length||FS.flex.every(f=>f.ok)){FS.flexT=(FS.flexT??0)-dt;if(FS.flexT<=0){FS.flexT=300;FS.flex=[];const used=new Set();for(let i=0;i<3;i++){const p={bx:ri(0,NB-1),by:ri(0,NB-1),t:rnd(0,960),sp:1,ox:0,oy:0};ringPos(p);let n=pick(FLEXN);while(used.has(n))n=pick(FLEXN);used.add(n);FS.flex.push({x:p.x,y:p.y,n,ok:0})}
   later(2,()=>radio('상황실에서 각 순찰차, 오늘 주민 신청 탄력순찰 구역 3곳 하달. 지도 🔵 확인 바람.','warn','무무 1호, 수신.'))}}
 const sp=PL.car?Math.hypot(PL.car.vx,PL.car.vy):0;
 for(const f of FS.flex){if(f.ok)continue;if(Math.hypot(PL.x-f.x,PL.y-f.y)<40&&sp<45){f.ok=1;FS.score+=3;S().field.flexOk=(S().field.flexOk||0)+1;M.sfx('beep');ftoast(`🔵 탄력순찰 확인: ${f.n} (${FS.flex.filter(q=>q.ok).length}/3)`,'good');if(FS.flex.every(q=>q.ok)){FS.score+=6;earnF('tax',60);radio('무무 1호, 탄력순찰 3곳 순찰 완료. 순찰 결과 주민 회신 예정.','good','상황실 확인. 수고했다.')}}}}
function drawFlex(){for(const f of FS.flex||[]){if(f.ok)continue;const x=Math.round(f.x-vx0),y=Math.round(f.y-vy0);b.strokeStyle='rgba(70,150,255,.8)';b.lineWidth=2;b.beginPath();b.arc(x,y,12+Math.sin(FS.t*2)*2,0,7);b.stroke();b.fillStyle='rgba(70,150,255,.18)';b.fill();b.font='bold 8px sans-serif';b.textAlign='center';b.lineWidth=3;b.strokeStyle='#0b0d14';b.strokeText(f.n,x,y-17);b.fillStyle='#bcd8ff';b.fillText(f.n,x,y-17)}}
function lookUpdate(dt){FS.look=(FS.look||[]).filter(p=>!p.gone);
 for(const c of FS.calls){if(!c.arr||c.type==='bolo'||c.lookDone)continue;const have=FS.look.filter(p=>p.lc===c);if(have.length<4&&Math.random()<dt*.5){const a=Math.random()*6.3,r=rnd(30,46);let x=c.x+Math.cos(a)*r,y=c.y+Math.sin(a)*r;if(solid(x,y))continue;const p=spawnPed('ped',x,y);p.fixed=1;p.look=1;p.lc=c;p.phone=Math.random()<.7;FS.look.push(p)}}
 for(const p of FS.look){if(!FS.calls.includes(p.lc)){p.look=0;p.gone=1}}
 FS.look=FS.look.filter(p=>!p.gone)}
function drawLook(){for(const p of FS.look||[]){if(!p.phone)continue;const x=Math.round(p.x-vx0),y=Math.round(p.y-vy0)-10;b.fillStyle='#222';b.fillRect(x+2,y,3,4);if(Math.sin(FS.t*7+p.x)>.93){b.fillStyle='rgba(255,255,255,.9)';b.beginPath();b.arc(x+3,y+1,4,0,7);b.fill()}}}
const CIVQ=[
 {q:'"저기요, 경찰관님! 지갑을 주웠는데 어떻게 해야 하나요?"',o:[['습득물 접수 → 경찰서 유실물 처리 후 LOST112 등록',6,'습득물 절차대로 처리'],['"제가 그냥 갖고 있다가 주인 찾아줄게요"',-6,'습득물 임의 보관 — 감찰 대상']]},
 {q:'"지하철역 가려면 어느 쪽으로 가야 해요? 처음 와 봐서요."',o:[['방향과 큰 건물 기준으로 자세히 안내',3,'친절한 길 안내'],['"휴대폰 지도 보세요"',-2,'불친절 민원']]},
 {q:'"윗집 소음 때문에 못 살겠어요. 경찰이 뭐라고 좀 해 주세요."',o:[['사정 듣고 층간소음 이웃사이센터·관리사무소 중재 안내',4,'층간소음 상담·기관 연계'],['"경찰 일 아닙니다"',-3,'민원 응대 미흡']]},
 {q:'"아저씨가 길에 쓰러져 계세요! 술 드신 것 같은데…"',o:[['의식·호흡 확인 → 보호자 연락·귀가 조치 (필요 시 119)',6,'주취자 보호 조치'],['"술 깨면 가겠죠" 그냥 지나감',-8,'주취자 방치 — 저체온 위험']]},
 {q:'"지난주에 도와주셔서 감사했어요! 이거 음료수…"',o:[['"마음만 받겠습니다" 정중히 사양',4,'청탁금지법 준수·정중한 응대'],['감사히 받는다',-3,'금품 수수 — 소액이라도 부적절']]},
 {q:'"딸이 학원에서 연락이 안 돼요… 아직 미성년자예요."',o:[['인상착의·연락처 확인, 학원·동선 파악하고 상황실 공조',6,'실종 우려 신고 신속 접수'],['"좀 더 기다려 보세요"',-6,'실종 초동 조치 지연']]},
 {q:'"차 문을 잠갔는데 안에 아기가 있어요!"',o:[['즉시 119 공조, 차량 유리 파손 판단까지 현장 지휘',8,'차량 내 영아 갇힘 긴급 구조'],['"보험사 부르세요"',-10,'긴급 상황 오판']]},
 {q:'"택시 기사가 요금을 너무 많이 받았어요."',o:[['미터기·영수증 확인, 부당요금은 시청 교통과 신고 안내',4,'부당요금 민원 안내'],['"민사 문제라 경찰은 못 해요" 끝',-2,'안내 불충분']]},
 {q:'"이상한 문자 받고 링크 눌렀는데 돈이 빠져나갔어요!"',o:[['즉시 은행 지급정지 요청·사이버수사대 신고 접수 도움',7,'스미싱 피해 초동 조치'],['"내일 경찰서 오세요"',-6,'피해 확산 방치']]},
 {q:'"길고양이가 차에 치였어요… 어떡하죠?"',o:[['안전 확보 후 구청 동물보호 담당·구조단체 연결',3,'동물 구조 연계'],['그냥 지나감',-1,'민원 무시']]},
 {q:'"헤어진 사람이 계속 집 앞에서 기다려요. 무서워요."',o:[['스토킹 신고 접수, 긴급응급조치·스마트워치·112 신변보호 안내',8,'스토킹 피해자 보호'],['"연인 사이 일이니 대화로 해결하세요"',-10,'스토킹 신고 경시']]},
 {q:'"외국인인데 한국말을 잘 못해요… Help?"',o:[['통역 앱·외국인 도움센터(1345) 연결해 끝까지 안내',5,'외국인 민원 응대'],['손짓으로 대충 안내',-1,'의사소통 미흡']]}];
function civUpdate(dt){FS.civT=(FS.civT??rnd(60,120))-dt;if(FS.civP&&(FS.civP.gone||FS.t-FS.civP.civT>60)){if(FS.civP&&!FS.civP.gone)FS.civP.civ=0;FS.civP=null}
 if(FS.civT<=0&&!FS.civP&&!FS.proc){FS.civT=rnd(90,180);const p=FS.peds.filter(p=>p.kind==='ped'&&!p.gone&&!p.look&&!p.xg&&Math.hypot(p.x-PL.x,p.y-PL.y)<140&&Math.hypot(p.x-PL.x,p.y-PL.y)>30)[0];if(p){p.civ=1;p.civT=FS.t;p.civQ=pick(CIVQ);FS.civP=p;p.fixed=1;ftoast('🙋 시민이 경찰관을 부릅니다 — 다가가 보세요','warn')}}}
function civTask(){const p=FS.civP;if(!p||PL.car||Math.hypot(p.x-PL.x,p.y-PL.y)>30)return null;return {t:'💬 시민 민원 듣기',f:()=>{const Q=p.civQ;FS.proc={kind:'civ',p};show(`<h3 class="dh">🙋 시민 민원</h3><div class="clue">${esc(Q.q)}</div><div class="lst">${Q.o.map((o,i)=>opt('cv_'+i,o[0],'')).join('')}</div>`)}}}
function civFx(v){const P=FS.proc,p=P.p,Q=p.civQ,o=Q.o[+v.slice(3)];FS.proc=null;M.RT.lock=false;M.closeModal();FS.score+=o[1];if(o[1]>0){karma(1,o[2]);S().field.civOk=(S().field.civOk||0)+1}else karma(-2,o[2]);ftoast(`${o[1]>0?'✔':'✖'} ${o[2]} (${o[1]>0?'+':''}${o[1]})`,o[1]>0?'good':'bad');M.sfx(o[1]>0?'win':'fail');p.civ=0;p.fixed=0;FS.civP=null}
function drawCiv(){const p=FS.civP;if(!p)return;const x=Math.round(p.x-vx0),y=Math.round(p.y-vy0)-26+Math.sin(FS.t*4)*2;b.fillStyle='#fff';b.beginPath();b.arc(x,y,7,0,7);b.fill();b.strokeStyle='#0b0d14';b.lineWidth=1.5;b.stroke();b.fillStyle='#e0302a';b.font='bold 10px sans-serif';b.textAlign='center';b.textBaseline='middle';b.fillText('!',x,y+1);b.textBaseline='alphabetic'}

// ===== Self-initiated duties: player freely picks extra police work =====
const DUTY={
 school:{n:'어린이 통학로 교통지도',i:'🚸',d:['school'],t:25,pts:6,msg:'등하교 시간 횡단보도 교통지도 완료 — 학부모 감사 인사'},
 shop:{n:'금은방·편의점 방범 진단',i:'🏪',d:['comm','dept'],t:18,pts:5,msg:'CCTV 사각지대·비상벨 점검, 업주에게 방범 요령 안내'},
 drunk:{n:'유흥가 주취자 보호 순찰',i:'🍺',d:['night'],t:22,pts:6,msg:'주취자 2명 귀가 조치, 시비 예방'},
 lecture:{n:'학교폭력 예방 교육',i:'🎒',d:['school'],t:30,pts:8,msg:'학교전담경찰관(SPO) 예방 교육·상담 완료'},
 elder:{n:'독거노인 안부 확인',i:'👵',d:['home'],t:20,pts:6,msg:'안부 확인·보이스피싱 예방 안내, 복지센터 연계'},
 street:{n:'불법 적치물·노점 계도',i:'🚧',d:['comm','tour'],t:16,pts:4,msg:'보행로 적치물 자진 정리 계도 (강제 철거는 구청 소관)'},
 park:{n:'공원 야간 방범 순찰',i:'🌳',d:['park'],t:20,pts:5,msg:'가로등 고장 2곳 구청 통보, 우범지역 점검'},
 subway:{n:'지하철역 불법촬영 예방 활동',i:'🚇',d:['subway'],t:22,pts:6,msg:'화장실 불법촬영 카메라 탐지 점검 완료'},
 bank:{n:'은행 현금 수송 경계',i:'🏦',d:['bank'],t:18,pts:5,msg:'현금 수송차 경계 근무 이상 무'},
 tour:{n:'관광지 외국인 관광객 안내',i:'🗺',d:['tour','airport'],t:18,pts:5,msg:'관광객 길 안내·분실물 처리, 바가지 요금 단속 안내'},
 fire:{n:'화재 취약 지역 합동 점검',i:'🧯',d:['ind','fire'],t:22,pts:6,msg:'소방서와 합동 점검, 소화기 비치 계도'},
 hosp:{n:'응급실 폭력 예방 순찰',i:'🏥',d:['hosp'],t:18,pts:5,msg:'응급실 난동 예방 순찰, 의료진 비상벨 점검'}};
function dutyMenu(){FS.proc={kind:'duty'};const cur=FS.duty;show(`<h3 class="dh">🗂 자율 업무 선택</h3><p class="mut">신고가 없을 때 직접 골라서 하는 업무예요. 장소에 걸어가서 일정 시간 머물면 완료됩니다.</p>${cur?`<div class="clue">진행 중: ${DUTY[cur.k].i} ${DUTY[cur.k].n} · ${dname(distAt(cur.x,cur.y))}</div>`:''}<div class="lst">${Object.entries(DUTY).map(([k,d])=>opt('du_'+k,`${d.i} ${d.n}`,`${d.t}초 · 평가 +${d.pts}`)).join('')}${cur?opt('du_x','진행 중인 업무 취소',''):''}${opt('close','닫기')}</div>`)}
function dutyFx(v){FS.proc=null;M.RT.lock=false;M.closeModal();if(v==='du_x'){FS.duty=null;FS.target=null;return}const k=v.slice(3),D=DUTY[k];let bl=[];for(const l of D.d){bl=blocksOf(l);if(bl.length)break}if(!bl.length){ftoast('해당 장소가 없습니다','warn');return}
 const [bx,by]=bl.sort((a,b2)=>Math.hypot(a[0]*BW-PL.x,a[1]*BW-PL.y)-Math.hypot(b2[0]*BW-PL.x,b2[1]*BW-PL.y))[0];const q={bx,by,t:rnd(0,960),sp:1,ox:0,oy:0};ringPos(q);
 FS.duty={k,x:q.x,y:q.y,p:0};FS.target={x:q.x,y:q.y,label:D.n};radio(`무무 1호, ${dname(distAt(q.x,q.y))} ${D.n} 나간다.`,'warn','상황실 확인.');ftoast(`${D.i} ${D.n} — 표시된 곳에 걸어가서 머무르세요`,'good')}
function dutyUpdate(dt){const u=FS.duty;if(!u)return;const D=DUTY[u.k];if(!PL.car&&Math.hypot(PL.x-u.x,PL.y-u.y)<50){const p0=Math.floor(u.p/D.t*4);u.p+=dt;const p1=Math.floor(u.p/D.t*4);if(p1>p0&&p1<4)ftoast(`${D.i} ${D.n} 진행 ${p1*25}%`,'good');
  if(u.p>=D.t){FS.duty=null;if(FS.target&&FS.target.label===D.n)FS.target=null;FS.score+=D.pts;karma(1,D.n);earnF('tax',D.pts*12);S().field.duty=(S().field.duty||0)+1;M.sfx('win');radio(`무무 1호, ${D.n} 완료. ${D.msg}.`,'good','상황실 확인. 수고했다.');ftoast(`✔ ${D.n} 완료 (+${D.pts})`,'good')}}}
function drawDuty(){const u=FS.duty;if(!u)return;const D=DUTY[u.k],x=Math.round(u.x-vx0),y=Math.round(u.y-vy0);b.strokeStyle='rgba(120,230,150,.85)';b.lineWidth=2;b.beginPath();b.arc(x,y,16,0,7);b.stroke();if(u.p>0){b.strokeStyle='#7fe08a';b.lineWidth=4;b.beginPath();b.arc(x,y,16,-Math.PI/2,-Math.PI/2+6.283*u.p/D.t);b.stroke()}b.font='12px sans-serif';b.textAlign='center';b.fillText(D.i,x,y+4)}

// ===== Mafia presence: extortion collectors, black sedans =====
function mafiaUpdate(dt){FS.mfT=(FS.mfT??rnd(120,240))-dt;
 if(FS.mfT<=0){FS.mfT=rnd(260,420);if(!FS.extort&&!FS.mi){const bl=blocksOf('night').concat(blocksOf('comm'));if(bl.length){const [bx,by]=pick(bl);const q={bx,by,t:rnd(0,960),sp:1,ox:0,oy:0};ringPos(q);
   const p=spawnPed('thief',q.x,q.y);p.mafia=1;p.col='#16181d';p.sn='마피아 수금책';p.fixed=1;p.majWhy='공갈(보호비 갈취)';FS.extort={p,x:q.x,y:q.y,t:FS.t};
   const v=spawnPed('ped',q.x+12,q.y);v.fixed=1;v.col='#e8e2d0';FS.extort.v=v;
   M.sfx('radio');radio(`상황실에서 무무 1호, ${dname(distAt(q.x,q.y))} 상가 업주 신고 — 검은 정장 남성이 "보호비" 요구하며 협박 중.`,'bad','무무 1호, 출동한다.');FS.target={x:q.x,y:q.y,label:'보호비 갈취 현장'};ftoast('🕴 마피아 보호비 갈취 신고!','warn')}}
  if(Math.random()<.6){const c=FS.cars.find(c=>c.kind==='civ'&&c.state==='drive'&&!c.mafia&&Math.hypot(c.x-PL.x,c.y-PL.y)>300);if(c){c.mafia=1;c.col='#0d0e12';c.body='sedan';c.model='검은 대형 세단 (마피아 차량 첩보)';}}}
 const E=FS.extort;if(E){const p=E.p;if(p.state==='caught'&&!E.done){E.done=1;FS.mafiaEv=(FS.mafiaEv||0)+1;FS.score+=10;if(E.v)E.v.gone=1;FS.target=null;ftoast(`마피아 수금책 검거! 조직 증거 확보 (${FS.mafiaEv}) — 마피아 소탕 수사 시 반영`,'good');radio('무무 1호, 보호비 갈취범 현행범 체포. 장부에 "검은 독수리" 표식 확인.','good','상황실 확인. 광역수사대에 통보한다.');later(5,()=>{FS.extort=null})}
  else if(!E.run&&!PL.car&&Math.hypot(PL.x-p.x,PL.y-p.y)<60){E.run=1;p.fixed=0;if(Math.random()<.5)brawlStart(p,p.sn);else{p.run=1;FS.footSus=p}}
  else if(p.gone&&!E.done){E.done=1;if(E.v)E.v.gone=1;FS.extort=null;FS.target=null}
  else if(FS.t-E.t>240&&!E.run){p.gone=1;if(E.v)E.v.gone=1;FS.extort=null;FS.score-=5;ftoast('갈취범이 사라졌습니다 — 업주 피해','bad')}}}

// ===== Case & wanted board =====
function boardMenu(){FS.proc={kind:'board'};const km=(x,y)=>(Math.hypot(x-PL.x,y-PL.y)/400).toFixed(1)+'km';const H=FS.hot||[],W=(FS.wanted||[]),N=(FS.news||[]).slice(-5).reverse(),m=FS.mi,f=S().field;
 show(`<h3 class="dh">📋 사건·수배 현황판</h3>
 <p class="mut">오늘 검거 ${f.arrests||0} · 판결 ${f.verdicts||0}건 · 마피아 증거 ${FS.mafiaEv||0} · 순찰 구역 ${(FS.flex||[]).filter(q=>q.ok).length}/${(FS.flex||[]).length}</p>
 <div class="lst">
 ${m?opt('bd_mi',`${MIT[m.type].icon} 진행 중: ${MIT[m.type].n}`,`${dname(distAt(m.x,m.y))} · ${km(m.x,m.y)} · 증거 ${m.ev}/4 · 눌러서 이동`):''}
 ${H.map((h,i)=>opt('bd_h'+i,`${h.type==='fug'?'🎯':'⚠'} ${MIT[h.type].n}`,`${dname(distAt(h.x,h.y))} · ${km(h.x,h.y)} · 눌러서 이동`)).join('')}
 ${W.map((w,i)=>opt('bd_w'+i,`🧾 지명수배: ${esc(w.name)} (${esc(w.why)})`,w.known?`은신처 확인 — ${dname(distAt(w.x,w.y))} · 눌러서 이동`:'은신처 수색 중 — 첩보 대기')).join('')}
 ${FS.extort?opt('bd_ex','🕴 보호비 갈취 현장',`${dname(distAt(FS.extort.x,FS.extort.y))} · ${km(FS.extort.x,FS.extort.y)}`):''}
 ${!m&&!H.length&&!W.length&&!FS.extort?'<p class="mut">현재 진행 중인 사건·수배가 없습니다.</p>':''}
 ${opt('close','닫기')}</div>
 ${N.length?`<div class="clue" style="font-size:12px"><b>⚖ 최근 판결</b><br>${N.map(esc).join('<br>')}</div>`:''}`)}
function boardFx(v){FS.proc=null;M.RT.lock=false;M.closeModal();let t=null;
 if(v==='bd_mi'&&FS.mi)t={x:FS.mi.x,y:FS.mi.y,label:MIT[FS.mi.type].n};
 else if(v.startsWith('bd_h')){const h=(FS.hot||[])[+v.slice(4)];if(h)t={x:h.x,y:h.y,label:MIT[h.type].n}}
 else if(v.startsWith('bd_w')){const w=(FS.wanted||[])[+v.slice(4)];if(w&&w.known)t={x:w.x,y:w.y,label:'수배자 은신처'};else{ftoast('아직 은신처 첩보가 없습니다','warn');return}}
 else if(v==='bd_ex'&&FS.extort)t={x:FS.extort.x,y:FS.extort.y,label:'보호비 갈취 현장'};
 if(t){FS.target=t;ftoast(`📍 목적지 설정: ${t.label}`,'good')}}
function drugTip(ft){if(FS.drugOp||FS.raid)return;const g=DRUG(),type=ft||(g.tier>=1&&Math.random()<.6?'meet':'drop');
 let x,y;if(type==='drop'){const [bx,by]=pick(blocksOf('home').length?blocksOf('home'):blocksOf('comm'));x=(bx*BP+10)*TS+8;y=(by*BP+16)*TS}else{const [bx,by]=pick(blocksOf('park').length?blocksOf('park'):blocksOf('comm'));x=bx*BW+304;y=by*BW+304}
 FS.drugOp={type,x,y,phase:'brief',t:0,sus:0,pts:[],tier:Math.min(2,g.tier),ppl:[]};const D=FS.drugOp;
 radio(type==='drop'?`마약수사대: 텔레그램 판매방 잠입 첩보. ${dname(distAt(x,y))} 빌라 가스계량기함에 '던지기' 예정. 수거하러 오는 ${DTIER[D.tier]}를 현장에서 잡아라.`:`마약수사대: ${dname(distAt(x,y))} 공원에서 대면 거래 첩보. 판매책과 ${DTIER[D.tier]} 접선 예정.`,'bad','무무 1호, 작전 브리핑 받겠다.');
 FS.target={x,y,label:'마약 거래 첩보 — 브리핑'};if(AD.on&&ADO('adDrug')){FS.proc={kind:'drug'};drugFx('d_watch')}else drugBrief()}
function drugAuto(p){const D=FS.drugOp;if(!D)return;p.script=0;p.state='caught';p.run=0;p.gone=1;p.taken=1;M.sfx('cuff');
 D.pts.push(p.has?['현행범 체포 — 마약 소지 현장',14]:['도주 용의자 검거',10]);D.pts.push(['미란다 고지·압수물 봉인·간이시약·국과수 감정 의뢰',11]);if(p.has)D.got=(D.got||0)+1;
 for(const q of D.ppl)if(q!==p&&!q.gone&&!q.taken&&q.script){q.script=0;q.run=1;q.fixed=0;FS.footSus=q}
 if(!FS.custody&&p.has){FS.custody={name:'마약 피의자',why:'마약류관리법 위반'};FS.target={x:STN.x+96,y:STN.y+150,label:'경찰서로 호송'}}
 if(D.phase==='deal')D.phase='done';radio('무무 1호, 마약 현행범 검거. 압수물 봉인 완료.','good');drugCheck()}
function drugBrief(){const D=FS.drugOp;FS.proc={kind:'drug'};show(`<h3 class="dh">마약 거래 검거 작전</h3><p class="mut">${D.type==='drop'?'던지기(숨겨 두고 찾아가게 하는 비대면 거래) · 결제는 가상화폐':'공원 벤치 대면 거래 · 현금·가상화폐'} · 대상: ${DTIER[D.tier]}</p>
 <div class="clue">수사 방법을 정하세요. 함정수사는 <b>범행 기회만 제공</b>하는 방식만 적법합니다.</div>
 <div class="lst">${opt('d_watch',D.type==='drop'?'잠복 — 들키지 않게 지켜보다가 물건을 집는 순간 현행범 체포':'잠복 — 물건과 돈이 오가는 순간 덮치기','적법 · 현행범 체포')}${opt('d_bait','구매자로 위장해 이미 팔던 판매책에게 주문 (기회제공형 함정수사)','적법 — 범의가 이미 있는 자')}${opt('d_induce','평범한 사람에게 계속 졸라 마약을 구해 오게 만든다','위법 — 범의유발형 함정수사')}</div>`)}
function drugFx(v){const D=FS.drugOp;if(!D)return;FS.proc=null;M.RT.lock=false;M.closeModal();
 if(v==='d_induce'){D.pts.push(['범의유발형 함정수사 — 위법, 증거능력 없음',-30]);FS.drugOp=null;FS.target=null;ftoast('위법한 함정수사 — 작전이 취소되고 감찰 조사를 받습니다','bad');return done({title:'마약 수사',pts:D.pts},'<p>범의가 없던 사람을 꾀어 범죄를 저지르게 하면 위법 수사라 증거능력이 없어요 (대법원 판례).</p>')}
 D.pts.push(v==='d_bait'?['기회제공형 위장 구매 — 적법',12]:['잠복 계획 수립',8]);D.phase='watch';D.t=0;D.wait=AD.on?rnd(30,40):rnd(9,16);
 FS.target={x:D.x,y:D.y,label:'잠복 — 들키지 않게 40~140m 거리 유지'};ftoast('잠복 시작 — 너무 가까이 가거나 경광등 순찰차로 다가가면 눈치챕니다','warn')}
function drugPed(x,y,col){const p=spawnPed('thief',x,y);p.script=1;p.fixed=0;p.sp=0;p.col=col;p.hair=pick(M.HAIR);p.drugB=1;p.majWhy='마약류관리법 위반';FS.drugOp.ppl.push(p);return p}
function drugUpdate(dt){const D=FS.drugOp;if(!D||D.phase==='brief'||D.phase==='done'||D.phase==='end')return;D.t+=dt;
 const me=PL.car||PL,d=Math.hypot(me.x-D.x,me.y-D.y),marked=PL.car&&PL.car.kind==='police'&&PL.car.vt!=='unmark';
 if(D.phase==='watch'||D.phase==='deal'){let inc=0;if(d<40)inc=40;else if(d<70&&marked)inc=30;else if(PL.car&&PL.car.siren&&d<220)inc=50;D.sus=clamp(D.sus+(inc-6)*dt,0,100);
  FS.target.label=`잠복 — 거리 ${Math.round(d)} · 의심 ${Math.round(D.sus)}%`;
  if(D.sus>=100){D.phase='done';for(const p of D.ppl){p.script=0;p.run=1;p.fixed=0}D.pts.push(['잠복 노출 — 거래 무산, 용의자 도주',-15]);radio('무무 1호, 잠복 노출. 용의자 달아난다!','bad');ftoast('들켰어요! 용의자가 달아납니다 — 쫓아서 잡으세요','bad');if(D.ppl[0])FS.footSus=D.ppl[0];else drugEnd();return}}
 if(D.phase==='watch'&&D.t>D.wait){D.phase='deal';D.t=0;
  if(D.type==='drop'){const p=drugPed(D.x,D.y+150,'#4a4f5a');p.tx=D.x;p.ty=D.y;p.step='in';ftoast('후드티 남성이 빌라 쪽으로 걸어옵니다…','warn')}
  else{const a=drugPed(D.x-120,D.y,'#2a2a33'),b=drugPed(D.x+120,D.y,'#6b5a44');a.tx=D.x-8;a.ty=D.y;b.tx=D.x+8;b.ty=D.y;a.step=b.step='in';a.seller=1;ftoast('두 사람이 벤치 쪽으로 다가옵니다…','warn')}}
 for(const p of D.ppl){if(!p.script||p.gone)continue;const dx=p.tx-p.x,dy=p.ty-p.y,m=Math.hypot(dx,dy);
  if(m>2){const st=(p.step==='out'?(AD.on?18:34):26)*dt;p.x+=dx/m*Math.min(st,m);p.y+=dy/m*Math.min(st,m);p.ang=Math.atan2(dx,-dy);p.ph+=dt*6}
  else if(p.step==='in'){p.step='pick';p.pt=0}
  if(p.step==='pick'){p.pt+=dt;if(p.pt>(D.type==='drop'?3:4)){p.step='out';p.has=1;p.tx=p.x+(D.type==='drop'?0:(p.seller?-1:1)*(AD.on?440:260));p.ty=p.y+(D.type==='drop'?(AD.on?440:260):40);if(!D.said){D.said=1;ftoast(D.type==='drop'?'계량기함에서 뭔가 꺼냈어요 — 지금이 현행범 체포 시점!':'봉투와 돈이 오갔어요 — 덮치세요!','bad')}}}
  if(p.step==='out'&&Math.hypot(p.x-D.x,p.y-D.y)>(AD.on?420:250)){p.gone=1;D.pts.push(['용의자를 놓침',-12]);ftoast('용의자가 시야에서 사라졌어요','bad');drugCheck()}}
 for(const p of D.ppl)if(!p.script&&!p.gone&&!p.taken&&p.run&&Math.hypot(p.x-D.x,p.y-D.y)>520){p.gone=1;D.pts.push(['도주 용의자 놓침 — 지명수배',-10]);drugCheck()}}
function drugNear(){const D=FS.drugOp;if(!D||PL.car)return null;for(const p of D.ppl){if(p.gone||p.taken)continue;if(Math.hypot(p.x-PL.x,p.y-PL.y)<34)return p}return null}
function drugGrab(p){const D=FS.drugOp;if(!p.has){D.pts.push(['거래 전 성급한 체포 — 현행범 아님, 증거 부족',-15]);p.weak=1}
 else D.pts.push(['현행범 체포 — 마약 소지 현장',18]);p.script=0;p.state='caught';p.run=0;
 for(const q of D.ppl)if(q!==p&&!q.gone&&!q.taken&&D.type==='meet'){q.script=0;q.run=1;q.fixed=0;FS.footSus=q;ftoast('다른 한 명이 달아납니다! 쫓으세요','bad')}
 if(D.phase==='deal')D.phase='done';startArrestPed(p)}
function drugAfter(p){const D=FS.drugOp;if(!D)return;FS.proc={kind:'drugev',p};show(`<h3 class="dh">압수·검사</h3><p class="mut">${p.has?'지퍼백 속 흰색 결정체 약 '+(D.tier===2?'1.2kg':D.tier===1?'48g':'2g')+' 발견':'몸에서 아무것도 나오지 않음'}</p><div class="lst">${opt('e_ok','현장 사진 촬영 → 압수물 봉인·서명 → 간이시약 검사(소변) → 국과수 감정 의뢰','증거 연속성 유지')}${opt('e_quick','그냥 주머니에 넣어 서로 가져간다','봉인·기록 없음 — 증거능력 다툼')}${p.has?opt('e_bribe','“이 돈 가지고 못 본 걸로 해 주쇼” — 돈다발을 받고 풀어 준다','청렴도 크게 −'):''}</div>`)}
function drugEvFx(v){const D=FS.drugOp,P=FS.proc,p=P.p;FS.proc=null;M.RT.lock=false;M.closeModal();if(!D)return;
 if(v==='e_bribe'){earnF('tax',800+D.tier*1500);karma(-20,'마약 사범에게 돈 받고 석방');S().field.bribes=(S().field.bribes||0)+1;p.has=0;D.pts.push(['피의자 석방 (기록 없음)',0]);return drugCheck()}
 D.pts.push(v==='e_ok'?['압수물 봉인·촬영·간이시약 양성·국과수 감정 의뢰',14]:['압수물 관리 소홀 — 증거능력 다툼',-14]);if(p.has)D.got=(D.got||0)+1;
 if(!FS.custody&&p.has){FS.custody={name:p.dn||'피의자',why:'마약류관리법 위반'};FS.target={x:STN.x+96,y:STN.y+150,label:'경찰서로 호송'}}
 drugCheck()}
function drugCheck(){const D=FS.drugOp;if(!D||!D.ppl.length)return;if(D.ppl.some(p=>!p.gone&&!p.taken))return;drugEnd()}
function drugEnd(){const D=FS.drugOp;if(!D||D.phase==='end')return;D.phase='end';const g=DRUG(),ok=(D.got||0)>0;
 if(ok){g.busts++;S().field.arrests+=D.got;const was=D.tier;if(g.tier<2)g.tier++;else g.tier=0;earnF('tax',600+was*900);M.addXP(30+was*40);
  D.pts.push([`${DTIER[was]} 검거`,15+was*10]);if(was<2)D.pts.push([`진술·휴대폰 포렌식 → 윗선 ‘${DTIER[was+1]}’ 추적 시작`,6]);else D.pts.push(['총책 검거 — 판매 조직 일망타진',30]);
  radio(was<2?`마약수사대: 압수 휴대폰 분석 결과 윗선 ${DTIER[was+1]} 단서 확보. 다음 첩보 대기.`:'마약수사대: 총책 검거, 텔레그램 판매방 폐쇄. 수고했다!','good','무무 1호 수신.')}
 FS.drugOp=null;if(FS.target&&FS.target.x===D.x&&FS.target.y===D.y)FS.target=null;
 later(.6,()=>done({title:'마약 거래 검거',pts:D.pts},`<p class="mut">첩보 → 적법한 수사 방법 선택 → 잠복 → 거래 순간 현행범 체포·미란다 고지 → 압수물 봉인·간이시약·국과수 감정 → 유치장 → 조사 → 구속 송치. 적용: 마약류관리법 제60조·제61조. ${ok?`다음 단계: <b>${DTIER[g.tier]}</b>`:''}</p>`))}
/* ---------- 조직폭력배 소탕 (흑룡파) ---------- */
const GHQ={bx:5,by:2};function ghqPos(){return [(GHQ.bx*BP+13+1.5)*TS,(GHQ.by*BP+13+4)*TS+10]}
function GANG(){const f=S().field;f.gang=f.gang||{intel:0,busted:0};return f.gang}
function gangIntel(n){const g=GANG();if(g.ready||F0().gangDeal===1)return;g.intel=Math.min(100,g.intel+n);ftoast(`흑룡파 첩보 +${n} (${g.intel}/100)`,'good');
 if(g.intel>=100){g.ready=1;const [x,y]=ghqPos();FS.target={x,y,label:'흑룡파 사무실'};M.sfx('radio');radio('조직범죄수사대: 흑룡파 사무실 압수수색·체포영장 발부. 소탕 작전 개시 가능. 현장 집결 바람.','bad','무무 1호, 현장으로 이동.')}}
function raidStart(){const g=GANG(),[x,y]=ghqPos();if(FS.raid)return;const silent=AD.on;
 FS.raid={t0:FS.t,cord:0,in:0,caught:0,run:[],got:[],pts:[],men:[],done:0,esc:0};const R=FS.raid;
 for(let i=0;i<10;i++){const a=Math.PI*(.05+i*.1);R.men.push({x:x-90,y:y,tx:x-66+i*14+(i>4?20:0),ty:y-3+(i%2)*6,ph:0})}
 const bus=mkCar({x:x-60,y:y+30,ang:Math.PI/2,state:'parked',kind:'civ',vt:'rbus',l:40});bus.col='#1d2433';bus.model='경찰특공대 차량';bus.plate='특공';FS.cars.push(bus);R.bus=bus;
 radio('조직범죄수사대·경찰특공대 현장 도착. 무무 1호 지휘 하에 작전 대기.','warn','무무 1호, 작전 지휘한다.');if(!silent)raidMenu()}
function raidMenu(){const R=FS.raid;FS.proc={kind:'raid'};
 show(`<h3 class="dh">흑룡파 소탕 작전</h3><p class="mut">조직범죄수사대 형사 12명 · 경찰특공대 10명 · 압수수색·체포영장 집행</p>
 <div class="clue">포위망 ${R.cord?'구축 완료':'미구축'} · 진입 ${R.in?'완료':'대기'} · 도주 조직원 검거 ${R.caught}/${R.run.length}</div>
 <div class="lst">${R.cord?'':opt('r_cord','건물 출입구·뒷골목·차량 도주로 포위','도주 조직원 수가 줄어듦')}${R.in?opt('r_enter','사무실 안으로 (검거·압수 계속)'):opt('r_go','영장 제시 후 경찰특공대 선두로 동시 진입','적법 절차 — 영장 제시·고지')+opt('r_bad','영장 제시 없이 문을 부수고 진입','위법 수색 — 증거능력 문제')}${opt('close','닫기')}</div>`)}
function raidFx(v){const R=FS.raid,[x,y]=ghqPos();FS.proc=null;M.RT.lock=false;M.closeModal();
 if(v==='r_cord'){R.cord=1;R.pts.push(['포위망 구축 — 도주로 차단',12]);R.men.forEach((m,i)=>{m.tx=x-110+i*24+(i>4?12:0);m.ty=y-3+(i%2)*6});ftoast('포위망 구축 완료','good');return}
 if(v==='r_go'||v==='r_bad'){R.in=1;R.pts.push(v==='r_go'?['영장 제시·고지 후 진입',15]:['영장 제시 없이 진입 — 위법 수색',-25]);M.sfx('thud');
  const n=R.cord?1:3;for(let i=0;i<n;i++){const p=spawnPed('thief',x+rnd(-12,12),y+rnd(-2,3));p.col='#1a1a1f';p.hair='#111';p.gangR=1;p.run=1;p.fixed=0;R.run.push(p);if(i===0)FS.footSus=p}
  radio(`경찰특공대 진입! 조직원 ${n}명 ${R.cord?'포위망 쪽으로':'뒷골목으로'} 도주 중!`,'bad','무무 1호, 추격과 내부 검거 병행.');ftoast(`조직원 ${n}명 도주 — 쫓거나, 안으로 들어가 검거하세요`,'warn');return}
 if(v==='r_enter'){inEnter('gang');FS.inside.gdone=FS.inside.gdone||R.gdone||(R.gdone={})}}
function raidAct(h,k){const R=FS.raid,I=FS.inside,key=h.x+','+h.y;if(!R)return;I.gdone=R.gdone;if(R.gdone[key])return ftoast('이미 처리했습니다');
 if(k==='gy'){FS.proc={kind:'raidboss',key};show(`<h3 class="dh">두목 검거</h3>${say('흑룡파 두목','…내가 누군지 알고 이러는 거야? 변호사 불러.')}<p>두목이 책상 서랍 쪽으로 손을 뻗습니다.</p><div class="lst">${opt('b1','“손 보이게!” 경고 → 테이저 겨냥 → 엎드리게 해 수갑, 미란다 고지','단계적 물리력·권리 고지')}${opt('b2','바로 권총을 겨누고 발포 경고','과잉 대응 — 흉기 확인 안 됨')}${opt('b3','서랍을 열게 두고 대화로 설득','위험 — 흉기 가능성')}</div>`);return}
 R.gdone[key]=1;if(k!=='gm'){const ch=I.D.m[h.y][h.x];I.D.m.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]===ch)R.gdone[x+','+y]=1})}M.sfx(k==='gm'?'cuff':'shutter');
 if(k==='gm'){R.pts.push(['조직원 현행범 체포·미란다 고지',6]);R.got.push(pick(['김','이','박','최','정','강'])+'○○');ftoast('조직원 검거','good')}
 if(k==='gz'){if(!AD.on){FS.proc={kind:'gsafe'};show(`<h3 class="dh">금고 — 현금 3억 원</h3><p class="mut">아무도 보고 있지 않습니다.</p><div class="lst">${opt('z_ok','전액 압수 — 사진 촬영·목록 작성·봉인','범죄수익 몰수·추징')}${opt('z_take','5천만 원을 몰래 챙기고 나머지만 압수','청렴도 크게 −, 감찰 위험')}</div>`);return raidCheck()}R.pts.push(['금고 — 범죄수익 현금 3억 원 압수',10]);ftoast('범죄수익 압수 (몰수·추징 대상)','good')}
 if(k==='gb'){R.pts.push(['장부·대포폰 압수 — 갈취·도박 수익 기록',12]);ftoast('범죄 장부 확보 — 결정적 증거','good')}
 if(k==='gu'){R.pts.push(['도박 현장 증거(판돈·칩) 압수',6]);ftoast('도박 증거 압수','good')}
 raidCheck()}
function raidAuto(){const R=FS.raid;if(!R)return;const D=INMAP.gang;R.gdone=R.gdone||{};const seen={};
 D.m.forEach((r,y)=>{for(let x=0;x<r.length;x++){const h=D.hs[r[x]];if(!h||R.gdone[x+','+y])continue;R.gdone[x+','+y]=1;const k=h[1];
  if(k==='gm'){R.pts.push(['조직원 현행범 체포·미란다 고지',5]);R.got.push(pick(['김','이','박','최','정','강'])+'○○')}
  else if(k==='gy'){R.pts.push(['두목 체포 — 단계적 물리력·미란다 고지',20]);R.got.push('흑룡파 두목 강○○');R.boss=1}
  else if(!seen[k]){seen[k]=1;R.pts.push([{gz:'금고 — 범죄수익 현금 3억 원 압수',gb:'장부·대포폰 압수 — 갈취·도박 수익 기록',gu:'도박 현장 증거(판돈·칩) 압수'}[k],k==='gb'?10:k==='gz'?8:5])}}});
 M.sfx('cuff');raidEnd()}
function gsafeFx(v){FS.proc=null;M.RT.lock=false;M.closeModal();const R=FS.raid;if(!R)return;if(v==='z_take'){earnF('dirty',5000);const f=F0();f.embz=(f.embz||0)+1;karma(-25,'압수물 착복');R.pts.push(['금고 현금 압수 (2억 5천만 원)',6])}else{R.pts.push(['금고 — 범죄수익 현금 3억 원 전액 압수·목록 작성',12]);karma(3,'압수물 투명 처리')}raidCheck()}
function raidBossFx(v){const R=FS.raid,P=FS.proc;FS.proc=null;M.RT.lock=false;M.closeModal();
 if(v==='b3'&&Math.random()<.6){R.pts.push(['설득 시도 중 흉기 위협 — 동료 부상',-15]);ftoast('서랍에서 칼을 꺼냈어요! 제압했지만 동료가 다쳤습니다','bad')}
 R.gdone[P.key]=1;R.boss=1;M.sfx('cuff');R.pts.push(v==='b1'?['두목 체포 — 단계적 물리력·미란다 고지',25]:v==='b2'?['과잉 대응 — 발포 경고',-10]:['두목 체포',10]);R.got.push('흑룡파 두목 강○○');ftoast('두목 검거!','good');raidCheck()}
function raidCheck(){const R=FS.raid;if(!R||R.done)return;const D=INMAP.gang;let tot=0,dn=0;D.m.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(D.hs[r[x]]&&r[x]!=='u'){tot++;if(R.gdone&&R.gdone[x+','+y])dn++}});
 const runLeft=R.run.filter(p=>!p.gone).length;if(dn>=tot&&runLeft===0)raidEnd()}
function raidUpdate(dt){const R=FS.raid;if(!R||R.done)return;for(const m of R.men){const d=Math.hypot(m.tx-m.x,m.ty-m.y);if(d>1){const k=Math.min(1,dt*50/d);m.x+=(m.tx-m.x)*k;m.y+=(m.ty-m.y)*k;m.ph+=dt*8;m.mv=1}else m.mv=0}
 for(const p of R.run){if(p.gone||p.state==='caught')continue;const [x,y]=ghqPos();if(Math.hypot(p.x-x,p.y-y)>(R.cord?260:420)){p.gone=1;R.esc++;R.pts.push(['조직원 도주 — 지명수배',-8]);ftoast('조직원 한 명이 포위망을 빠져나갔어요 — 지명수배','bad');raidCheck()}}
 if(FS.t-R.t0>420&&!R.done)raidEnd()}
function drawRaid(){const R=FS.raid;if(!R||R.done)return;for(const m of R.men){chib({k:'patrol',s:'#efc39f',h:'#222',f:false,u:'#22252b'},m.x,m.y,Math.PI,m.mv,m.ph);const X=m.x-vx0,Y=m.y-vy0;b.fillStyle='#15171c';b.fillRect(Math.round(X-4),Math.round(Y-18),9,4);b.fillStyle='#f5c518';b.fillRect(Math.round(X-3),Math.round(Y-8),7,1)}}
function raidEnd(){const R=FS.raid;if(!R||R.done)return;R.done=1;const g=GANG(),f=S().field;g.busted++;g.intel=0;g.ready=0;if(R.bus){R.bus.dead=1;R.bus.gone=1}if(FS.inside&&FS.inside.kind==='gang')inExit();
 f.prison=f.prison||[];for(const n of R.got)f.prison.push({name:n,why:'범죄단체 활동·공갈·도박장 개설',day:S().day||1});while(f.prison.length>12)f.prison.shift();
 f.arrests+=R.got.length;f.sent=(f.sent||0)+R.got.length;f.major=(f.major||0)+1;R.pts.push([`검거 ${R.got.length}명 — 구속 송치·구치소 수감`,R.got.length*3]);if(!R.esc)R.pts.push(['도주자 없이 일망타진',20]);
 earnF('tax',2500);M.addXP(150);radio(`조직범죄수사대: 흑룡파 소탕 완료. ${R.got.length}명 검거, 범죄수익 압수. 구속 송치 후 무무 구치소 수감.`,'good','상황실 확인. 수고 많았다!');FS.raid=null;
 done({title:'흑룡파 소탕 작전',pts:R.pts},`<p class="mut">첩보 수집 → 잠복·채증 → 영장 발부 → 포위 → 영장 제시 후 동시 진입 → 검거·압수 → 구속 송치. 적용: 폭력행위처벌법 제4조(범죄단체 활동), 형법 제350조(공갈)·제247조(도박장 개설), 범죄수익은닉규제법(몰수·추징). 검거된 조직원은 무무 구치소에 수감됐어요.</p>`)}
/* ---------- 유치장 입감 · 구치소 이감 ---------- */
function lockupStart(cu){FS.proc={kind:'lock',cu,pts:[],title:'유치장 입감'};show(`<h3 class="dh">유치장 입감 · ${esc(cu.name)}</h3><p class="mut">혐의: ${esc(cu.why)} · 체포 후 48시간 이내 구속영장 신청 또는 석방</p>${say(cu.name,pick(['손목 좀 풀어 주세요…','가족한테 연락은 해 주나요?','(말없이 고개를 숙인다)']))}<div class="lst">${opt('l1','신체검사(위험물) → 소지품 영치 → 건강 확인 → 가족에게 체포 통지 → 입감','유치장 입감 절차')}${opt('l2','수갑만 풀고 바로 유치실에 넣는다','위험물 반입·자해 위험')}${opt('l3','소지품을 그대로 두고 입감','휴대전화·끈 — 증거인멸·자해 위험')}</div>`)}
function lockFx(v){const P=FS.proc,cu=P.cu;P.pts.push(v==='l1'?['입감 절차 준수 (신체검사·영치·건강 확인·체포 통지)',15]:v==='l2'?['신체검사 없이 입감',-15]:['소지품 영치 누락',-10]);M.sfx('cuff');
 done(P,`<p>${esc(cu.name)} — 유치장 입감 완료. 경찰서 1층 <b>조사실</b>에서 조사하세요. 유치장에서 상태를 볼 수 있어요.</p>`)}
function cellPanel(){const L=FS.cells||[];show(`<h3 class="dh">유치장</h3><p class="mut">유치인 ${L.length}/4 · 30분마다 순찰·건강 확인</p>${L.length?L.map(c=>`<div class="clue"><b>${esc(c.name)}</b> · ${esc(c.why)} · ${c.st==='held'?'조사 대기':c.st==='xfer'?'구치소 이감 대기':'처리 완료'}</div>`).join(''):'<p>비어 있습니다.</p>'}<div class="lst">${opt('close','닫기')}</div>`);FS.proc={kind:'result'}}
function cellRelease(cu){FS.cells=(FS.cells||[]).filter(c=>c!==cu);ftoast(`${cu.name} — 불구속, 석방 (출석 요구 예정)`,'good')}
function xferStart(cu){cu.st='xfer';radio(`상황실, 무무 1호. ${cu.name} 구속영장 발부. 구치소 이감 위해 법무부 호송차 요청.`,'warn','상황실 확인. 호송차 경찰서 도착 예정.');
 const sx=STN.x+96,sy=STN.y+214,bus=mkCar({x:sx,y:sy,ang:Math.PI/2,state:'xfer',kind:'civ',vt:'rbus',l:40});bus.col='#2f4a3a';bus.model='법무부 호송차';bus.plate='법무 01';bus.cu=cu;bus.t0=FS.t;bus.ph='load';FS.cars.push(bus);FS.xfer=bus}
function xferUpdate(dt){const c=FS.xfer;if(!c)return;if(c.dead){FS.xfer=null;return}
 if(c.ph==='load'){c.spd=0;c.vx=c.vy=0;if(FS.t-c.t0>6){c.ph='go';c.siren=false;FS.cells=(FS.cells||[]).filter(x=>x!==c.cu);c.pts=trimRoute(drivePath(c.x,c.y,JAIL.x,JAIL.y+30),3000);ftoast(`${c.cu.name} 호송차 탑승 — 구치소로 출발`,'warn');M.sfx('door')}return}
 if(c.ph==='go'){if(routeMove(c,dt,60)||Math.hypot(c.x-JAIL.x,c.y-JAIL.y)<70||FS.t-c.t0>120){c.ph='done';const f=S().field;f.prison=f.prison||[];f.prison.push({name:c.cu.name,why:c.cu.why,day:S().day||1});if(f.prison.length>12)f.prison.shift();
  radio(`법무부 호송차: ${c.cu.name} 무무 구치소 입소 완료.`,'good','상황실 확인. 수고했다.');ftoast(`${c.cu.name} — 구치소 수감 완료 (구치소에 들어가 볼 수 있어요)`,'good');FS.score+=10;M.addXP(10);later(4,()=>{c.dead=1;c.gone=1})}}}
const INM_FILL=[['박○○','사기'],['최○○','절도'],['정○○','마약'],['윤○○','폭행'],['한○○','횡령'],['오○○','강도'],['서○○','음주운전 3회'],['신○○','보이스피싱 인출책'],['권○○','특수절도']];
function inmates(){const real=(S().field.prison||[]).slice(-12);const out=real.map(r=>({...r,real:1}));let i=0;while(out.length<9){const f=INM_FILL[i++];out.push({name:f[0],why:f[1]})}return out.slice(0,12)}
function prisonPanel(){const L=inmates2();show(`<h3 class="dh">무무 구치소 · 수용자 명부</h3><p class="mut">수용 ${L.length}명 · 미결수(재판 대기) 수용 시설 · 지금: ${JACT[jailAct()]}</p>${L.map((c,i)=>`<div class="clue"><b>${i<7?'상층':'하층'} ${(i%7)+1}실</b> · ${esc(c.name)} · ${esc(c.why)}${c.real?` · <b class="ok">무무 경찰서 송치 (${c.day}일차)</b>`:''}</div>`).join('')}<div class="lst">${opt('close','닫기')}</div>`);FS.proc={kind:'result'}}
/* ---------- 현장 자동 근무 (무무 1호 AI) ---------- */
const AD={on:false,st:'',t:0,think:0,hold:0,pause:0,job:null,goal:null};
function adSet(on){AD.on=on;AD.job=null;AD.goal=null;AD.hold=0;AD.st=on?'근무 시작':'';if(!on){apStop()}M.sfx('radio');
 radio(on?'무무 1호, 자동 근무 개시. 순찰·신고 대응·단속 자동 수행.':'무무 1호, 자동 근무 해제. 수동 운용.','good',on?'상황실 확인. 안전 근무 바람.':'상황실 확인.')}
function resolveCall(call,who,mul){const s=S(),sc=call.scene;mul=mul||1;call.ok=1;emo('😄','해결!');
 if(sc){sc.wrecks.forEach(w=>{if(!w.dead&&w.state==='wreck'){w.state='impound';w.lane=w.y;w.pullLane=w.y+12;w.gone=FS.t+8}});sc.peds.forEach(p=>p.gone=1);sc.tri=null}
 finishCall(call);s.stats.solved++;s.today.solved++;S().field.calls++;FS.score+=Math.round(6*mul);earnF('tax',Math.round(60*mul));M.addXP(Math.round(3*mul));
 const dd=s.dist.find(z=>z.id===call.dist);if(dd)dd.sat=clamp(dd.sat+1,0,100);
 radio(`${who}, ${M.CT[call.type].n} 사건 처리 완료. ${sc?'사고 차량 견인, 소통 재개.':'관계자 진술 확보, 현장 종결.'}`,'good','상황실 확인. 수고했다.')}
const AD_WORK={theft:['피해자 진술 청취','주변 CCTV 확인','피해 품목·수법 기록','형사팀 인계'],noise:['소음 측정','당사자 대면 계도','재발 시 처벌 고지'],lost:['습득물 인수','습득 경위 기록','유실물 센터 인계'],
 child:['아이 안심시키기','인상착의·보호자 확인','보호자 인계'],control:['교차로 수신호 배치','우회로 안내','통제 해제'],missing:['신고자 면담','최종 목격 위치 수색','실종 경보 문자 요청','발견·가족 인계'],
 phishing:['피해 경위 청취','지급정지 요청','계좌 정보 기록','수사팀 인계'],fraud:['고소인 진술','증거 자료 확보','수사팀 인계'],disaster:['위험 구역 통제','119와 구조 협조','대피 안내'],
 event:['인파 동선 확인','출입구 통제','안전 방송'],cyber:['피해 화면 채증','접속 기록 확보','사이버수사대 인계']};
function adWorkLines(call){return AD_WORK[call.type]||(call.scene?['경광등·삼각대로 후방 방호','부상자 확인·119 요청','사진 촬영·블랙박스 확보','견인 요청']:['현장 확인','관계자 진술 청취','조치 결과 기록'])}
function adCar(){if(PL.car)return true;const lc=FS.cars.filter(c=>c.kind==='police'&&c.state==='parked'&&!c.dead).sort((a,b)=>Math.hypot(a.x-PL.x,a.y-PL.y)-Math.hypot(b.x-PL.x,b.y-PL.y))[0];
 if(!lc||(ADO('adBoard')&&Math.hypot(lc.x-PL.x,lc.y-PL.y)>500)){if(ADO('adBoard')){boardAny();return !!PL.car}return false}if(Math.hypot(lc.x-PL.x,lc.y-PL.y)<26){apStop();enter(lc);return true}
 if(!AP.on||!AP.dest||Math.hypot(AP.dest[0]-lc.x,AP.dest[1]-lc.y)>30){AD.st='순찰차로 이동';apGo(lc.x+12,lc.y,{onArrive:()=>{if(lc.state==='parked'&&Math.hypot(lc.x-PL.x,lc.y-PL.y)<30)enter(lc)}})}return false}
function adGo(x,y,r,label,walkOk){const d=Math.hypot(x-PL.x,y-PL.y);AD.st=label;if(AD.gl!==label||!AD.gp||Math.hypot(AD.gp[0]-x,AD.gp[1]-y)>40){AD.gl=label;AD.gp=[x,y];AD.gt=FS.t}
 if(d<r||(!PL.car&&d<70&&FS.t-AD.gt>8)){if(AP.on)apStop();return true}
 if(!PL.car&&FS.t-AD.gt>14&&d<200){if(!solid(x,y)){PL.x=x;PL.y=y}return true}
 if(FS.t-(AD.pgS||0)>4){AD.pgS=FS.t;if(AD.pgD!=null&&AD.pgL===label&&AD.pgD-d<25&&d<320)AD.walkL=label+'|'+Math.round(x/40)+'|'+Math.round(y/40);AD.pgD=d;AD.pgL=label}
 const wk=AD.walkL===label+'|'+Math.round(x/40)+'|'+Math.round(y/40);
 if(PL.car&&(d<120||(wk&&walkOk))){if(!adStopCar())return false}
 if(!PL.car&&d>=260){if(!adCar())return false}
 if(!AP.on||!AP.dest||Math.hypot(AP.dest[0]-x,AP.dest[1]-y)>50)apGo(x,y);return false}
function adStopCar(){const c=PL.car;if(!c)return true;if(AP.on)apStop();AD.brk=(AD.brk||0)+.4;if(Math.abs(c.spd)<25||AD.brk>1.6){AD.brk=0;c.spd=0;c.vx=c.vy=0;exitCar();return !PL.car}return false}
function adArrestCar(su){const d=su.drv||(su.drv=genDriver(distAt(su.x,su.y),su)),s=S();M.sfx('cuff');S().field.arrests++;s.stats.solved++;s.today.solved++;
 if(FS.suspect===su)FS.suspect=null;FS.calls=FS.calls.filter(c=>c.car!==su);su.state='impound';su.gone=FS.t+10;su.pullLane=su.lane;
 const why=d.bac>=.03?(d.bac>=.08?'음주운전(취소 수치)·도주':'음주운전·도주'):d.stolen?'차량 절도':'수배·도주';if(d.bac>=.03)cpStat(d.bac>=.08?'rev':'susp');
 FS.score+=12;M.addXP(8);FS.custody={name:d.name,why};FS.target={x:STN.x+96,y:STN.y+150,label:'경찰서로 호송'};
 radio(`무무 1호, 도주 차량 운전자 ${d.name} 검거. 혐의 ${why}. 미란다 원칙 고지, 경찰서로 호송.`,'good','상황실 확인. 유치장 준비하겠다.')}
function adStop(c){const d=c.drv||(c.drv=genDriver(distAt(c.x,c.y),c));FS.pull=null;let msg;
 if(d.stolen||d.lic!=='정상'){c.state='impound';c.gone=FS.t+10;c.pullLane=c.lane;S().field.arrests++;FS.custody={name:d.name,why:d.stolen?'차량 절도':'무면허 운전'};FS.target={x:STN.x+96,y:STN.y+150,label:'경찰서로 호송'};FS.score+=14;msg=`${c.plate} 운전자 ${d.stolen?'도난 차량':'무면허'} 확인. 현행범 체포, 호송.`}
 else if(d.bac>=.03){cpStat('checked');cpStat(d.bac>=.08?'rev':'susp');c.state='impound';c.gone=FS.t+12;c.pullLane=c.lane;FS.score+=d.bac>=.08?8:5;msg=`${c.plate} 감지기 반응, 입 헹굼 후 측정 ${d.bac.toFixed(3)}%. ${d.bac>=.08?'면허취소':'면허정지'}, 대리운전 인계.`}
 else{const t=c.viol?'신호위반 범칙금 6만 원 통고':c.seenSpd?`과속(${c.seenSpd}km/h) 범칙금 통고`:d.belt?'안전띠 미착용 범칙금 3만 원 통고':'면허·서류 이상 없음, 안전운전 당부';if(c.viol||c.seenSpd||d.belt)S().field.tickets=(S().field.tickets||0)+1;FS.score+=c.viol||c.seenSpd||d.belt?4:1;releaseCar(c);msg=`${c.plate} 검문. ${t}.`}
 M.sfx('click');radio('무무 1호, '+msg,'good')}
function adMaj(call){const m=call.maj,D=m.D,n=M.CT[call.type].n;
 const ok=a=>a[3].every(p=>preOk(m,p));
 const next=D.a.find(a=>!m.done[a[0]]&&ok(a));
 const sus=m.sus&&!m.sus.gone&&m.sus.kind==='thief'?m.sus:null;
 if(next&&next[0]==='arr'&&sus&&sus.state!=='caught'){if(!adGo(sus.x,sus.y,10,`${n} · 용의자 접근`,true))return;return}
 if(next){if(PL.car&&call.type!=='hitrun'&&call.type!=='robbery')PL.car.siren=Math.hypot(call.x-PL.x,call.y-PL.y)>200;if(!adGo(call.x,call.y,30,`${n} 출동`))return;if(PL.car&&!adStopCar())return;AD.st=`${n} · ${next[1]}`;if(FS.t-(AD.mjT||0)>3.5){AD.mjT=FS.t;majAct(call,next[0]);m.pts.forEach(p=>{if(!p.ad){p.ad=1;p[1]=Math.round(p[1]*.8)}})}return}
 if(sus&&!m.arrested){if(sus.state==='caught'){if(!adGo(sus.x,sus.y,16,'제압된 용의자에게',true))return;if(PL.car&&!adStopCar())return;if(FS.t-(AD.mjT||0)>2){AD.mjT=FS.t;autoArrestPed(sus,null)}return}if(!adGo(sus.x,sus.y,10,`${n} · 용의자 검거 이동`,true))return;return}
 if(m.car&&!m.arrested){if(!adCar())return;AD.st='뺑소니 차량 추적';if(m.car.state==='drive'&&Math.hypot(m.car.x-PL.x,m.car.y-PL.y)<230)startFlee(m.car,false);PL.car.siren=true;if(!AP.on||AP.follow!==m.car)apGo(m.car.x,m.car.y,{follow:m.car});return}
 AD.st=`${n} · ${m.kcsi&&!m.kcsi.done?'과학수사대 감식 대기':m.fire?'화재 진압 대기':'현장 대기'}`;adGo(call.x,call.y,40,AD.st,true)}
function adUpdate(dt){if(!AD.on)return;AD.think-=dt;if(AD.hold>0){AD.hold-=dt}
 if(FS.proc||FS.t<AD.pause||AD.think>0)return;AD.think=.4;
 const su=FS.suspect,A=AS();
 // 1. 피의자 호송
 const pend=FS.calls.find(c=>c.maj&&c.maj.arrested&&Math.hypot(c.x-PL.x,c.y-PL.y)<400);
 if(FS.custody&&pend)return adMaj(pend);
 if(FS.custody){if(PL.car)PL.car.siren=false;adGo(STN.x+96,STN.y+150,20,'피의자 호송');return}
 // 5z. 실종자 수색
 if(FS.miss){const D=FS.miss,m=D.p;if(PL.car)PL.car.siren=D.ph!=='found';
  if(D.ph==='go'||D.ph==='meet'){if(!adGo(D.rep.x,D.rep.y,24,'실종 신고 · 보호자 면담',true))return;if(PL.car&&!adStopCar())return;if(FS.t-(AD.msT||0)>1.5){AD.msT=FS.t;missMeet()}return}
  if(D.ph==='search'){if(!D.drone){D.drone={x:PL.x,y:PL.y,t:0,ph:'out'};D.pts.push(['드론 열화상 수색',6]);return}
   if(!D.dog&&!PL.car){D.dog={x:PL.x+8,y:PL.y+6,ang:0,ph:0,trail:[]};D.pts.push(['K9 수색견 투입',6]);return}
   const known=D.seen||D.dogHit;const tx=known||D.dog?(D.dog&&!known?D.dog.x:m.x):D.area.x,ty=known||D.dog?(D.dog&&!known?D.dog.y:m.y):D.area.y;
   if(!adGo(tx,ty,known?22:30,known?'실종자 접근':D.dog?'K9 수색견 따라 수색':'수색 구역으로 이동',true))return;if(PL.car&&!adStopCar())return;
   if(Math.hypot(m.x-PL.x,m.y-PL.y)<34&&FS.t-(AD.msT||0)>1.2){AD.msT=FS.t;missFound()}return}
  if(D.ph==='found'){const T=missTasks();if(T.length&&FS.t-(AD.msT||0)>1.5){const o=T[0];if(Math.hypot(o.x-PL.x,o.y-PL.y)>30){adGo(o.x,o.y,24,'실종자 보호 · 인계',true);if(!o.fin||Math.hypot(o.x-PL.x,o.y-PL.y)>30)return}AD.msT=FS.t;o.f();return}
   if(D.esc){if(!adGo(D.rep.x,D.rep.y,26,'보호자에게 인계 이동',true))return}else AD.st='구급대 인계 대기';return}}
 // 6a. 재난 지원
 if(FS.dis){const D=FS.dis;if(D.ph==='go'){if(PL.car)PL.car.siren=true;adGo(D.x,D.y,60,'재난 현장 긴급 출동');return}
  const T=disTasks();if(T.length){const o=T.map(o=>[Math.hypot(o.x-PL.x,o.y-PL.y),o]).sort((a,b)=>a[0]-b[0])[0][1];if(!adGo(o.x,o.y,26,'재난 대응 · '+o.t.replace(/^\S+ /,''),true))return;if(PL.car&&!adStopCar())return;if(FS.t-(AD.dsT||0)>1.6){AD.dsT=FS.t;o.f()}return}
  AD.st='재난 대응 · 119 구조 대기';return}
 // 6b. 마약 작전
 const D=FS.drugOp;if(D&&ADO('adDrug')){if(D.phase==='brief'){drugFx('d_watch');return}
  const tg=D.ppl.find(p=>!p.gone&&!p.taken&&(p.has||(p.run&&!p.script)));
  if(tg){if(!adGo(tg.x,tg.y,30,tg.has?'마약 현행범 검거':'도주 용의자 추격',true))return;if(PL.car&&!adStopCar())return;drugAuto(tg);return}
  const a=Math.atan2(PL.y-D.y,PL.x-D.x)||0;const wx=D.x+Math.cos(a)*100,wy=D.y+Math.sin(a)*100;if(PL.car&&Math.hypot(D.x-PL.x,D.y-PL.y)<380){if(!adStopCar())return}
  adGo(wx,wy,24,`마약 잠복 · 의심 ${Math.round(D.sus)}%`,true);return}
 // 6c. 조폭 소탕
 if(ADO('adGang')&&(FS.raid||GANG().ready)){const [hx,hy]=ghqPos();if(!adGo(hx,hy+20,30,'흑룡파 소탕 작전 지휘',true))return;if(PL.car&&!adStopCar())return;
  if(!FS.raid){raidStart();return}const R=FS.raid;if(!R.cord){raidFx('r_cord');return}if(!R.in){raidFx('r_go');return}
  if(R.run.some(p=>!p.gone)){return}if(FS.t-(R.adT||(R.adT=FS.t))>8)raidAuto();AD.st='사무실 내부 검거·압수 진행';return}
 // 2. 도주 차량 추격
 if(su&&su.state==='flee'){if(!adCar())return;AD.st='도주 차량 추격';PL.car.siren=true;if(!AP.on||AP.follow!==su)apGo(su.x,su.y,{follow:su});return}
 if(su&&su.state==='caught'){if(!adGo(su.x+Math.cos(su.ang)*14,su.y+Math.sin(su.ang)*14,22,'정지 차량 접근'))return;if(!adStopCar())return;AD.st='피의자 체포';if(AD.job!==su){AD.job=su;AD.t=FS.t}if(FS.t-AD.t>2.2){AD.job=null;adArrestCar(su)}return}
 // 3. 도보 도주자
 const th=FS.footSus&&FS.footSus.run?FS.footSus:null;
 if(th&&GR('taser')&&!PL.car&&Math.hypot(th.x-PL.x,th.y-PL.y)<45&&FS.t>=(FS.tzCd||0)){taser(th);return}
 if(th){const dth=Math.hypot(th.x-PL.x,th.y-PL.y);if(PL.car&&dth<(th.tired?110:45)){if(!adStopCar())return}if(!PL.car&&dth>240&&!th.tired){if(!adCar())return}if(PL.car)PL.car.siren=true;AD.st='도보 도주자 추격';if(!PL.car){if(!AP.on||!AP.dest||Math.hypot(AP.dest[0]-th.x,AP.dest[1]-th.y)>20)apGo(th.x,th.y)}else if(!AP.on||!AP.dest||Math.hypot(AP.dest[0]-th.x,AP.dest[1]-th.y)>60)apGo(th.x,th.y);return}
 const tc=FS.peds.find(p=>p.kind==='thief'&&p.state==='caught'&&!p.gone&&Math.hypot(p.x-PL.x,p.y-PL.y)<400);
 if(tc){if(!adGo(tc.x,tc.y,16,'제압된 용의자에게',true))return;if(!adStopCar())return;if(AD.job!==tc){AD.job=tc;AD.t=FS.t}AD.st='수갑 채우는 중';if(FS.t-AD.t>2){AD.job=null;autoArrestPed(tc,null);const call=FS.calls.find(c=>c.thief===tc);if(call)finishCall(call);FS.custody={name:'절도 피의자',why:'절도'};FS.target={x:STN.x+96,y:STN.y+150,label:'경찰서로 호송'}}return}
 // 4. 정차시킨 차량 검문
 const pu=FS.cars.find(c=>c.state==='pulled');
 if(pu){if(!adGo(pu.x+Math.cos(pu.ang)*13,pu.y+Math.sin(pu.ang)*13,20,'정차 차량 검문'))return;if(!adStopCar())return;if(AD.job!==pu){AD.job=pu;AD.t=FS.t;AD.st='면허 확인·음주 감지'}if(FS.t-AD.t>4){AD.job=null;AD.tsT=FS.t+35;adStop(pu)}return}
 const fl=FS.cars.find(c=>c.state==='pull');if(fl&&PL.car){AD.st='정차 유도';PL.car.siren=true;if(!AP.on||AP.follow!==fl)apGo(fl.x,fl.y,{follow:fl});return}
 // 5a. 수배 차량 (교통 단속보다 우선)
 const bo=FS.calls.find(c=>c.type==='bolo'&&c.car&&!c.car.dead);if(bo&&GR('drone')&&FS.t>=(FS.drCd||0))droneUp();if(bo){if(!adCar())return;AD.st='수배 차량 수색';PL.car.siren=Math.hypot(bo.car.x-PL.x,bo.car.y-PL.y)<420;if(!AP.on||AP.follow!==bo.car)apGo(bo.car.x,bo.car.y,{follow:bo.car});return}
 // 5. 교통법규 위반 차량 → 사이렌 정차
 const vi=PL.car&&FS.t>(AD.tsT||0)&&!FS.calls.some(c=>c.type!=='bolo'&&!c.disp)&&FS.cars.find(c=>c.state==='drive'&&(c.viol||c.seenSpd)&&!c.adDone&&c.kind!=='police'&&Math.hypot(c.x-PL.x,c.y-PL.y)<380);
 if(vi){AD.st=`${vi.viol?'신호위반':'과속'} 차량 추적`;PL.car.siren=true;if(!AP.on||AP.follow!==vi)apGo(vi.x,vi.y,{follow:vi});if(!vi.adT)vi.adT=FS.t;if(FS.t-vi.adT>40)vi.adDone=1;return}
 // 6. 음주단속 중 → 현장 지휘
 if(FS.cp){const cp=FS.cp,cx=cp.axis==='v'?cp.road*BW+232:cp.pos,cy=cp.axis==='v'?cp.pos:cp.road*BW+232;if(!adGo(cx,cy,30,'음주단속 지휘',true))return;if(PL.car&&!adStopCar())return;
  const ck=FS.cars.find(c=>c.state==='check'&&!c.crewOn&&Math.hypot(c.x-PL.x,c.y-PL.y)<160);
  if(ck&&!A.crew){if(AD.job!==ck){AD.job=ck;AD.t=FS.t}if(FS.t-AD.t>6){AD.job=null;const d=ck.drv||(ck.drv=genDriver(distAt(ck.x,ck.y),ck));cpStat('checked');if(d.bac>=.03){cpStat(d.bac>=.08?'rev':'susp');ck.state='impound';ck.pullLane=ck.lane;ck.gone=FS.t+12;FS.score+=5;radio(`무무 1호, ${ck.plate} 측정 ${d.bac.toFixed(3)}%. ${d.bac>=.08?'면허취소':'면허정지'}.`,'good')}else releaseCar(ck)}}
  AD.st=A.crew?`음주단속 지휘 · 단속조 ${A.crew}명`:'음주 측정';if(FS.cp.st.checked>=(AD.cpGoal||12)){AD.cpGoal=0;btn('cp');const P=FS.proc;if(P&&P.kind==='cpend')fxh('cpok')}return}
 // 7. 신고 출동
 const calls=FS.calls.filter(c=>c.type!=='bolo'&&!c.disp);
 
 const call=calls.sort((a,b)=>(b.maj?1:0)-(a.maj?1:0)||Math.hypot(a.x-PL.x,a.y-PL.y)-Math.hypot(b.x-PL.x,b.y-PL.y))[0];
 if(call&&call.maj)return adMaj(call);
 if(call){if(PL.car)PL.car.siren=Math.hypot(call.x-PL.x,call.y-PL.y)>200;if(!adGo(call.x,call.y,26,`${M.CT[call.type].n} 출동`))return;if(PL.car&&!adStopCar())return;
  if(AD.job!==call){AD.job=call;AD.t=FS.t;AD.wi=-1;me(`${M.CT[call.type].n} 현장 도착. 조치 중.`)}
  const W=adWorkLines(call),k=Math.min(W.length-1,Math.floor((FS.t-AD.t)/4));AD.st=`${M.CT[call.type].n} · ${W[k]}`;if(k!==AD.wi){AD.wi=k;M.sfx(call.scene&&k===2?'shutter':'click')}
  if(FS.t-AD.t>W.length*4){AD.job=null;resolveCall(call,'무무 1호',.8)}return}
 // 9. 야간 음주단속 자동 설치
 const h=S().min/60;if(A.crew&&(h>=22||h<3)&&!FS.cp&&FS.t>(AD.cpT||60)&&!PL.car){AD.cpT=FS.t+240;btn('cp');if(FS.cp){AD.cpGoal=10+ri(0,6);return}}
 // 9b. 불법주차·불심검문
 if(ADO('adPark')){const ip=FS.cars.filter(c=>c.illegal&&!c.ticket&&!c.dead).sort((a,b)=>Math.hypot(a.x-PL.x,a.y-PL.y)-Math.hypot(b.x-PL.x,b.y-PL.y))[0];if(ip){if(!adGo(ip.x+12,ip.y,22,'불법주차 단속',true))return;if(PL.car&&!adStopCar())return;if(AD.job!==ip){AD.job=ip;AD.t=FS.t}if(FS.t-AD.t>3){AD.job=null;ip.ticket=1;S().field.tickets=(S().field.tickets||0)+1;FS.score+=3;earnF('fine',40);me(`불법주차 ${ip.plate||''} 과태료 스티커 부착.`)}return}}
 if(ADO('adStop')&&!PL.car&&FS.t>(AD.stopT||0)){const pd=FS.peds.find(o=>o.kind==='ped'&&!o.gone&&!o.talked&&Math.hypot(o.x-PL.x,o.y-PL.y)<60);if(pd){AD.stopT=FS.t+45;pd.talked=1;const w=Math.random()<.06;if(w){pd.kind='thief';pd.state='caught';pd.wantedWhy=pick(WANTED);radio(`무무 1호, 불심검문 중 ${pd.wantedWhy} 대상자 확인. 신병 확보.`,'bad')}else{FS.score+=2;me('불심검문 — 동의 받아 신원 확인, 특이사항 없음.')}return}}
 // 10. 순찰
 if(PL.car)PL.car.siren=false;
 if(!AP.on){if(!adCar())return;let k=0,x,y;const hot=ADO('adHot')?S().dist.slice().sort((a,b)=>(b.crime-b.sat*.3)-(a.crime-a.sat*.3))[0]:null,hb=hot?blocksOf(hot.id):[];
  if(hb.length&&Math.random()<.6){const [bx,by]=pick(hb);x=bx*BW+80;y=by*BW+80;AD.hot=hot.id}else do{x=clamp(Math.round((PL.x-80)/BW)+ri(-4,4),0,NB)*BW+80;y=clamp(Math.round((PL.y-80)/BW)+ri(-4,4),0,NB)*BW+80;k++}while(Math.hypot(x-PL.x,y-PL.y)<300&&k<10);
  AD.st=`${dname(distAt(x,y))} 방면 순찰`;apGo(x,y)}}
function autoUpdate(dt){const A=AS();if(!F0().entry&&!FS.proc&&FS.t>1.5){if(!S().set.country)ctryPanel();else entryPanel();return}rankChk();storyTick();if(FS.t>(FS.dlT||0)){FS.dlT=FS.t+1;dailyTick()}
 if(FS.drone){FS.drone.t-=dt;if(FS.drone.t<=0)FS.drone=null}if(FS.tz){FS.tz.t-=dt;if(FS.tz.t<=0)FS.tz=null}
 for(const c of FS.cars)if(c.state==='disp')dispCar(c,dt);
 if(A.cmd&&prank()>=6&&FS.t>(FS.dispT||0)){FS.dispT=FS.t+3;const cl=FS.calls.find(k=>!k.disp&&k.type!=='bolo'&&k!==FS.target);if(cl)dispatchCall(cl)}
 FS.squad=(FS.squad||[]).filter(o=>o.post===F0().post);if(!FS.squad.length&&!FS.pairSaid&&A.squad){FS.pairSaid=1;later(2,()=>{const o=FS.squad[0];if(o)radio((F0().post==='crime'||F0().post==='cid')&&A.squad>=3?`강력팀 ${A.squad}명 집합 완료. 팀장님 지시 대기.`:`${o.name}, 오늘 2인 1조로 같이 근무합니다. 잘 부탁드립니다.`,'good')})}
 while(FS.squad.length<A.squad){const o=mkOfc(PL.x+rnd(-10,10),PL.y+rnd(6,16),'squad');o.in=!!PL.car;FS.squad.push(o)}
 if(FS.squad.length>A.squad)FS.squad.length=A.squad;
 const th=FS.footSus&&FS.footSus.run?FS.footSus:null,fe=FS.fest&&FS.fest.state==='active'?FS.fest:null;
 FS.squad.forEach((o,i)=>{
  if(o.down||o.hosp)return;
  if(FS.rts&&o.rts&&!o.in){rtsStep(o,dt);return}
  if(PL.car&&PL.car.vt==='moto'){if(o.in){o.in=0;o.x=PL.x+(i%2?10:-10);o.y=PL.y+10}if(Math.hypot(o.x-PL.x,o.y-PL.y)>300){o.x=PL.x-Math.sin(PL.car.ang)*30;o.y=PL.y+Math.cos(PL.car.ang)*30}ofcMove(o,PL.x,PL.y,95,dt);return}
  if(PL.car){if(!o.in&&Math.hypot(o.x-PL.x,o.y-PL.y)<40)o.in=1;if(!o.in)ofcMove(o,PL.x,PL.y,90,dt);return}
  if(o.in){o.in=0;const a=PL.ang+(i%2?1.3:-1.3);o.x=PL.x+Math.sin(a)*12;o.y=PL.y-Math.cos(a)*12;if(!ofree(o.x,o.y)){o.x=PL.x;o.y=PL.y}}
  let tx,ty,sp=72;const od=FS.order;
  if(th&&A.arrest&&(i<2||(F0().post==='crime'||F0().post==='cid')&&i<6)){tx=th.x;ty=th.y;sp=80}
  else if(od&&(od.k==='move'||(od.k==='split'&&i%2===1))){const a=i/FS.squad.length*6.28;tx=od.x+Math.sin(a)*14;ty=od.y-Math.cos(a)*14;sp=85;if(solid(tx,ty)){tx=od.x;ty=od.y}}
  else if(od&&od.k==='patrol'){o.wt=(o.wt||0)-dt;if(o.wt<=0||!o.wp){o.wt=rnd(5,9);let k=0;do{o.wp=[od.x+rnd(-230,230),od.y+rnd(-230,230)];k++}while(solid(o.wp[0],o.wp[1])&&k<12)}tx=o.wp[0];ty=o.wp[1];sp=50}
  else if(od&&od.k==='frisk'){if(!o.fk||o.fk.gone||Math.hypot(o.fk.x-o.x,o.fk.y-o.y)>180){o.fk=FS.peds.filter(p=>p.kind==='ped'&&!p.gone&&!p.fixed&&!p.fkd&&Math.hypot(p.x-o.x,p.y-o.y)<160).sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y))[0];o.fkT=0}
   if(o.fk){tx=o.fk.x+8;ty=o.fk.y;sp=70;if(Math.hypot(o.fk.x-o.x,o.fk.y-o.y)<14){o.fkT+=dt;o.fk.fixed=1;if(o.fkT>3){const p=o.fk;p.fkd=1;p.fixed=0;o.fk=null;FS.friskN=(FS.friskN||0)+1;
    const W=(FS.wanted||[])[0];if(W&&Math.random()<.12){FS.wanted.shift();FS.score+=15;S().field.arrests++;p.gone=1;M.sfx('cuff');ftoast(`🚨 불심검문 중 지명수배자 ${W.name} 발견·검거! (+15)`,'good');radio(`${o.name}, 불심검문 중 수배자 신원 일치. 검거했다.`,'good')}
    else if(Math.random()<.08){p.gone=1;FS.score+=6;S().field.arrests++;M.sfx('cuff');ftoast(`🔪 불심검문 — 흉기·장물 소지자 현행범 체포 (+6)`,'good')}
    else{FS.score+=(FS.friskN%6===0?-2:0);if(FS.friskN%6===0)ftoast('⚠ 무분별한 불심검문 민원 — 필요한 경우에만 (-2)','warn')}}}}
   else{tx=PL.x+(i%2?14:-14);ty=PL.y+10}}
  else if(od&&od.k==='hold'){const a=i/FS.squad.length*6.28;tx=od.x+Math.sin(a)*18;ty=od.y-Math.cos(a)*18;if(solid(tx,ty)){tx=od.x;ty=od.y}}
  else if(od&&od.k==='traffic'){const q=[[-6,-6],[102,102],[102,-6],[-6,102],[48,-6],[48,102]][i%6];tx=od.x+q[0];ty=od.y+q[1]}
  else if(od&&od.k==='search'){o.wt=(o.wt||0)-dt;if(o.wt<=0||!o.wp){o.wt=rnd(3,6);let k=0;do{o.wp=[od.x+rnd(-140,140),od.y+rnd(-140,140)];k++}while(solid(o.wp[0],o.wp[1])&&k<12)}tx=o.wp[0];ty=o.wp[1];sp=55}
  else if(fe&&Math.hypot(fe.hx-PL.x,fe.hy-PL.y)<260&&i<3){tx=fe.hx+(i-1)*14;ty=fe.hy+10}
  else{const fx=Math.sin(PL.ang),fy=-Math.cos(PL.ang),rx=Math.cos(PL.ang),ry=Math.sin(PL.ang),back=-(14+Math.floor(i/2)*12),side=(i%2?1:-1)*10;tx=PL.x+fx*back+rx*side;ty=PL.y+fy*back+ry*side;if(solid(tx,ty)){tx=PL.x-fx*10;ty=PL.y-fy*10}}
  if(Math.hypot(o.x-PL.x,o.y-PL.y)>300&&!th&&!od){o.x=PL.x-Math.sin(PL.ang)*14;o.y=PL.y+Math.cos(PL.ang)*14}
  ofcMove(o,tx,ty,sp,dt)});
 if(FS.order&&FS.order.k==='search'&&!th&&FS.t>(FS.order.nx||0)){FS.order.nx=FS.t+rnd(14,24);if(Math.random()<.45&&FS.squad.length){const o=pick(FS.squad);if(!o.in){const p=spawnPed('thief',o.x+rnd(-30,30),o.y+rnd(-30,30));if(solid(p.x,p.y)){p.x=o.x;p.y=o.y}p.run=1;p.fixed=0;FS.footSus=p;M.sfx('whistle');radio(`${o.name}, 수상한 거동자 발견! 불심검문 중 도주. 추격 중!`,'bad')}}}
 teamEquip(dt);
 svcUpdate(dt);xferUpdate(dt);raidUpdate(dt);drugUpdate(dt);wxUpdate(dt);disUpdate(dt);miUpdate(dt);hotUpdate(dt);mafiaUpdate(dt);flexUpdate(dt);dutyUpdate(dt);lookUpdate(dt);civUpdate(dt);FS.miT=(FS.miT??rnd(240,420))-dt;if(FS.miT<=0&&!FS.mi){FS.miT=rnd(520,860);if(!FS.dis&&!FS.raid&&!FS.drugOp&&!FS.miss)miStart()}xingUpdate(dt);missUpdate(dt);bikeUpdate(dt);paAuto();brawlUpdate(dt);FS.missT=(FS.missT??rnd(150,300))-dt;if(FS.missT<=0&&!FS.miss){FS.missT=rnd(380,620);if(!FS.dis&&!FS.raid&&!FS.drugOp&&!(FS.suspect&&FS.suspect.state==='flee'))missStart()}FS.disT=(FS.disT??rnd(260,420))-dt;if(FS.disT<=0&&!FS.dis){FS.disT=rnd(420,700);if(!FS.raid&&!FS.drugOp)disStart()}FS.iaT=(FS.iaT??120)-dt;if(FS.iaT<=0){FS.iaT=rnd(150,260);iaCheck();if(Math.random()<.3)gangOffer()}if(F0().gangDeal===1){FS.gdT=(FS.gdT??300)-dt;if(FS.gdT<=0){FS.gdT=300;earnF('dirty',600);F0().karma=clamp(KAR()-2,-100,100);ftoast('흑룡파 상납금 입금 (+600) — 청렴도 −2','warn')}}FS.ilT=(FS.ilT??5)-dt;if(FS.ilT<=0){FS.ilT=rnd(40,80);if(FS.cars.filter(o=>o.illegal).length<4)spawnIllegal()}if(!FS.drugOp&&(!AD.on||ADO('adDrug'))&&prank()>=1){FS.drugT=(FS.drugT??rnd(240,420))-dt;if(FS.drugT<=0){FS.drugT=rnd(420,720);drugTip()}}
 cpsUpdate(dt);try{nightEv(dt)}catch(e){console.error(e)}unitsUpdate(dt);transitUpdate(dt);cityLife(dt);
 escortUpdate(dt,A);
 for(const c of FS.cars)if(c.state==='sup')supCar(c,dt);
 FS.supO=(FS.supO||[]).filter(o=>o.car&&!o.car.dead&&o.car.state==='sup');
 {const n=FS.supO.length;if(n&&!(FS.supN>0)&&!PL.car&&!FS.rts)rtsSet(true);FS.supN=n}
 FS.supO.forEach((o,i)=>{if(FS.rts&&o.rts){rtsStep(o,dt);return}let tx,ty,sp=70;
  if(th&&A.arrest){tx=th.x;ty=th.y;sp=82}
  else if(fe&&Math.hypot(fe.hx-o.x,fe.hy-o.y)<400){tx=fe.hx+(i-1.5)*16;ty=fe.hy+22}
  else if(FS.order&&['hold','move','search','patrol'].includes(FS.order.k)&&!FS.cp){const od=FS.order;if(od.k==='search'||od.k==='patrol'){o.wt=(o.wt||0)-dt;if(o.wt<=0||!o.wp){o.wt=rnd(4,8);let k=0;do{o.wp=[od.x+rnd(-180,180),od.y+rnd(-180,180)];k++}while(solid(o.wp[0],o.wp[1])&&k<12)}tx=o.wp[0];ty=o.wp[1]}else{const a=(i+.5)/Math.max(1,FS.supO.length)*6.28;tx=od.x+Math.sin(a)*30;ty=od.y-Math.cos(a)*30;if(solid(tx,ty)){tx=od.x;ty=od.y}}}
  else if(FS.cp&&Math.hypot(PL.x-(FS.cp.axis==='v'?FS.cp.road*BW+80:FS.cp.pos),PL.y-(FS.cp.axis==='v'?FS.cp.pos:FS.cp.road*BW+80))<200){const cp=FS.cp,v=cp.axis==='v',a=v?FS.cp.road*BW:0;tx=v?a+(i%2?114:-18):cp.pos+(i%2?60:-60)+(i>1?20:0);ty=v?cp.pos+(i%2?60:-60)+(i>1?20:0):cp.road*BW+(i%2?114:-18)}
  else{const a=i/Math.max(1,FS.supO.length)*Math.PI*2+FS.t*.02;tx=PL.x+Math.sin(a)*34;ty=PL.y-Math.cos(a)*34;if(solid(tx,ty)){tx=o.car.x+(i%2?14:-14);ty=o.car.y}}
  if(Math.hypot(o.x-tx,o.y-ty)>500){o.x=o.car.x;o.y=o.car.y}
  if(ofcMove(o,tx,ty,sp,dt))o.ang=Math.atan2(tx-PL.x,-(ty-PL.y))});
 if(fe){const n=allOfc().filter(o=>Math.hypot(fe.hx-o.x,fe.hy-o.y)<60).length;if(n)fe.hot=Math.max(0,fe.hot-dt*.7*n)}
 crewUpdate(dt,A);
 if(A.chat&&FS.t>(FS.autoChat||25)&&(FS.squad.length||FS.supO.length)){FS.autoChat=FS.t+rnd(70,130);const o=pick(allOfc().length?allOfc():FS.squad);if(o&&!FS.proc)radio(pick([`${o.name}, 도보 순찰 이상 무. 계속 동행 중.`,`${o.name}, 골목 쪽 확인 완료. 특이사항 없음.`,`${o.name}, 주민 1명 길 안내 후 복귀.`,`${o.name}, 불법 주정차 2대 계도 조치.`,`${o.name}, 방범 취약지 확인. 이상 무.`]),'good')}}
function npcSirenStep(dt){const SN=window.SND;if(!SN||!SN.npcSiren)return;if(S().set.sfx<=0){SN.npcSiren(0);SN.crowd(0);return}let best=null,bd=1e9;for(const e of FS.cars){if(!e.siren||e===PL.car||e.state==='parked'||e.state==='block')continue;const d=Math.hypot(e.x-PL.x,e.y-PL.y);if(d<bd){bd=d;best=e}}
 const pv=FS._nsP;let vr=0;if(best&&bd<760){if(pv&&pv.e===best&&dt>0){const vx=(best.x-pv.x)/dt,vy=(best.y-pv.y)/dt,lvx=PL.car?(PL.car.vx||0):0,lvy=PL.car?(PL.car.vy||0):0,ux=(PL.x-best.x)/(bd||1),uy=(PL.y-best.y)/(bd||1);vr=(vx-lvx)*ux+(vy-lvy)*uy;FS._nsV=(FS._nsV||0)*.85+vr*.15}FS._nsP={e:best,x:best.x,y:best.y};SN.npcSiren(Math.max(0,1-bd/760),FS._nsV||0,best.kind)}else{FS._nsP=null;SN.npcSiren(0)}
 FS._crT=(FS._crT||0)-dt;if(FS._crT<=0){FS._crT=.6;let n=0;for(const p of FS.peds){if(!p.gone&&!p.inB&&Math.abs(p.x-PL.x)<220&&Math.abs(p.y-PL.y)<220)n++}for(const l of (FS.life||[])){if(!l.gone&&Math.abs(l.x-PL.x)<220&&Math.abs(l.y-PL.y)<220)n+=2}const ny=window.NY&&NY.crowd&&NY.crowd()?.5:0;SN.crowd(Math.min(1,n/28)+ny)}}
function update(dt){
 const s=S();if(window.REAL&&REAL.on()){const rm=REAL.min();if(rm<s.min-720)s.pendingDays=(s.pendingDays||0)+1;s.min=rm;REAL.fetch()}else{s.min+=dt*2;if(s.min>=1440){s.min-=1440;s.pendingDays=(s.pendingDays||0)+1}}
 FS.t+=dt;
 let [ix,iy]=input();if(FS._tin&&FS._tin[2]>FS.t){ix=FS._tin[0];iy=FS._tin[1]}
 if(FS.inside){inUpdate(dt,ix,iy);if(window.SND){SND.engine(0,0,false);SND.skid(0);SND.npcSiren&&SND.npcSiren(0);SND.crowd&&SND.crowd(.12)}return}
 if(Math.hypot(ix,iy)>.15){if(AP.on)apStop();if(AD.on)AD.pause=FS.t+5}
 adUpdate(dt);try{npcSirenStep(dt)}catch(e){}
 if(AP.on){const r=apStep(dt);if(r){ix=r[0];iy=r[1]}}
 if(PL.boat){boatDrive(dt,ix,iy)}else if(PL.car){const c=PL.car;drive(c,dt,ix,iy);PL.x=c.x;PL.y=c.y;
  const SN=window.SND;if(SN&&S().set.sfx>0){if(c.vt==='heli'){SN.engine(60+Math.abs(c.spd)*.4,.6,true);SN.skid(0);SN.rotor&&SN.rotor(1)}else{SN.rotor&&SN.rotor(0);SN.engine(c.spd,c.thr||0,true);SN.skid((Math.abs(c.lat||0)-35)/110+(iy>.5&&c.spd>60?.5:0))}SN.siren(!!c.siren,FS.suspect&&FS.suspect.state==='flee'?'yelp':'wail')}
  if(c.siren){
   const resp=FS.dis||FS.footSus||(FS.suspect&&FS.suspect.state==='flee')||FS.calls.some(k=>k.type!=='bolo'&&!k.arr&&Math.hypot(k.x-PL.x,k.y-PL.y)>150);
   if(!FS.pull){const fx=Math.sin(c.ang),fy=-Math.cos(c.ang);for(const o of FS.cars){if(resp&&!(o.viol||o.speed||o.spdV||o.wanted||o===AP.follow))continue;if(o.state!=='drive'||o.kind==='bus'||o.kind==='police'||o.kind==='plow'||o.wanted)continue;const dx=o.x-c.x,dy=o.y-c.y,al=dx*fx+dy*fy,lat=Math.abs(dx*fy-dy*fx);
     if(al>15&&al<95&&lat<20){o.po+=dt;if(o.po>1.2){o.state='pull';const rv=DV[(o.dir+1)%4];{const rb=Math.round((o.lane-80)/BW)*BW;o.pullLane=clamp(o.lane+(o.dir%2===1?rv[0]:rv[1])*11,rb+7,rb+153)}FS.pull=o;if(!o.drv)o.drv=genDriver(distAt(o.x,o.y),o);ftoast(`${o.model} ${o.plate}에 정차 신호`);break}}else o.po=Math.max(0,o.po-dt)}}}
 }else{
  if(window.SND)SND.stopLoops();
  const m=Math.hypot(ix,iy),sp=(m>.9?82:58)*(GR('shoes')?1.16:1);let nx=PL.x+ix*sp*dt,ny=PL.y+iy*sp*dt;
  const ok=(x,y)=>!solid(x-3,y-3)&&!solid(x+3,y-3)&&!solid(x-3,y+3)&&!solid(x+3,y+3);
  if(ok(nx,PL.y))PL.x=nx;if(ok(PL.x,ny))PL.y=ny;if(m>.1){PL.ang=Math.atan2(ix,-iy);PL.ph+=dt*sp/6;FS.stepT=(FS.stepT||0)-dt;if(FS.stepT<=0){FS.stepT=m>.9?.27:.36;M.sfx('step')}}
 }
 if(!PL.car){const ch=FS.footSus&&FS.mumuOn&&FS.footSus.run?FS.footSus:null,tx=ch?ch.x:PL.x,ty=ch?ch.y:PL.y;const dx=tx-MU.x,dy=ty-MU.y,d=Math.hypot(dx,dy);if(d>(ch?2:16)){const sp=ch?92:Math.min(110,d*3);MU.x+=dx/d*sp*dt;MU.y+=dy/d*sp*dt;MU.ang=Math.atan2(dx,-dy);MU.ph+=dt*8}}
 for(const c of FS.cars)aiCar(c,dt);
 collide();
 for(const p of FS.peds)pedAI(p,dt);
 autoUpdate(dt);
 majUpdate(dt);
 FS.cars=FS.cars.filter(c=>!c.dead&&!(c.state==='drive'&&!c.wanted&&Math.hypot(c.x-PL.x,c.y-PL.y)>1050));
 FS.peds=FS.peds.filter(p=>!p.gone&&(p.fixed||p.kind==='thief'||p.kind==='crowd'||p.kind==='protest'||Math.hypot(p.x-PL.x,p.y-PL.y)<760));
 for(const c of FS.cars)if(c.state==='block'&&FS.t>c.gone)c.dead=1;
 {const h=jailHour(),rush=(h>=7&&h<9.5)||(h>=17.5&&h<20),tgt=rush?40:(h>=0.5&&h<5.5)?13:26;if(rush!==FS.rush){FS.rush=rush;if(rush)ftoast(h<12?'🚗 출근길 러시아워 — 교통량 증가':'🚗 퇴근길 러시아워 — 교통량 증가','warn')}
  if(FS.cars.filter(c=>c.state==='drive').length<tgt)spawnCiv()}
 {const h=jailHour(),m=(h>=0.5&&h<5.5)?.35:(h>=7&&h<9.5)||(h>=17.5&&h<21)?1.25:(h>=11.5&&h<13.5)?1.15:1;FS.pInit=1;if(FS.peds.filter(p=>!p.fixed).length<Math.round((XMAS()?230:200)*m)){spawnPed();if(FS.peds.length<120)spawnPed()}}
 // backup units
 for(const u of FS.cars){if(u.state!=='unit')continue;const su2=FS.suspect;
  if(!su2||su2.dead||su2.state!=='flee'){u.state='drive';u.siren=false;u.vmax=80;u.dec='';u.turn=-1;continue}
  if(Math.hypot(u.x-su2.x,u.y-su2.y)<22&&FS.t-(u.ram||0)>1.1){u.ram=FS.t;su2.hp-=34;su2.spd*=.4;su2.stopT=.6;u.spd*=.5;M.sfx('thud');ftoast(`${u.call}이(가) 도주 차량을 들이받았습니다`,'good')}}
 // suspect
 const su=FS.suspect;
 if(su){if(su.dead){FS.suspect=null}else{
  const d=Math.hypot(su.x-PL.x,su.y-PL.y);
  if(su.state==='drive'&&d<(PL.car&&PL.car.siren?230:120)&&PL.car){startFlee(su,false)}
  if(su.pitT>0){su.pitT-=dt;su.spinA=(su.spinA||0)+dt*7*su.pitD*Math.max(.2,su.pitT/1.4);su.spd*=1-dt*4;if(su.pitT<=0){su.hp=0}}
  if(su.state==='flee'){if(su.spd<8)su.slow+=dt;else su.slow=0;
   if(su.hp<=0||su.slow>2.2){su.state='caught';su.spd=0;M.sfx('win');ftoast('도주 차량 정지! 내려서 체포하세요','good')}
   su.fleeT=(su.fleeT||0)+dt;if(su.fleeT>40){su.hp-=dt*1.6;if(!su.tiredMsg){su.tiredMsg=1;radio('상황실에서 무무 1호, 도주 차량 연료 경고등·타이어 손상 목격 신고. 곧 멈출 것으로 보임.','warn')}}
   const hw=(FS.helis||[]).some(h=>h.k==='pol'&&h.ref===su&&!h.done);if(AD.on&&d>420&&!hw&&!su.heliAsk){su.heliAsk=1;callHeli('pol',su)}
   if(d>850&&!hw){FS.lost+=dt*.45;if(FS.t>(FS.cctvVT||0)){FS.cctvVT=FS.t+12;FS.cctvSee={x:su.x,y:su.y,t:FS.t};cctvLog(`도주 차량 ${su.plate||''} — ${dname(distAt(su.x,su.y))}`);radio(`CCTV 통합관제센터에서 무무 1호, 도주 차량 ${dname(distAt(su.x,su.y))} 통과 포착. 화면 추적 중.`,'warn')}if(FS.lost>25){radio('도주 차량을 놓쳤습니다','bad');FS.score-=10;wantAdd({dn:su.drv&&su.drv.name},`도주 차량 ${su.plate||''}`);su.wanted=0;su.state='drive';FS.suspect=null;FS.calls=FS.calls.filter(c=>c.car!==su)}}else FS.lost=0}
 }}
 if(FS.timers){const due=FS.timers.filter(x=>FS.t>=x[0]);FS.timers=FS.timers.filter(x=>FS.t<x[0]);due.forEach(x=>x[1]())}
 for(const c of FS.cars)if(c.state==='block'&&c.gone&&FS.t>c.gone)c.dead=1;
 FS.flash=Math.max(0,(FS.flash||0)-dt);
 if(FS.wxSaid!==s.weather+s.day){FS.wxSaid=s.weather+s.day;if(s.weather==='눈')radio('상황실에서 각 순찰차, 강설로 노면 결빙. 감속 운행하고 제동 거리 유의 바람.','warn','무무 1호 알았다.');else if(s.weather==='비')radio('상황실에서 각 순찰차, 강우로 노면이 미끄러우니 안전 운행 바람.','warn','무무 1호 알았다.');else if(s.weather==='안개')radio('상황실에서 각 순찰차, 짙은 안개로 시야 불량. 전조등 켜고 서행 바람.','warn','무무 1호 알았다.')}
 // events
 if(FS.fest)festUpdate(FS.fest,dt);if(FS.rally)rallyUpdate(FS.rally,dt);
 {const h=s.min/60;if(h>=13&&h<17&&FS.rallyDay!==s.day&&!FS.rally&&Math.random()<dt/60){FS.rallyDay=s.day;newRally()}}if(FS.plow)plowUpdate(dt);
 {const h=s.min/60;if(h>=19.5&&h<21&&FS.festDay!==s.day&&!FS.fest){FS.festDay=s.day;newFest()}}
 if(s.weather==='눈'&&!FS.plow){FS.plowT=(FS.plowT??25)-dt;if(FS.plowT<=0){FS.plowT=rnd(70,120);newPlow()}}
 FS.bursts=(FS.bursts||[]).filter(b=>(b.t+=dt)<1.6);
 // radio chatter
 FS.chatT=(FS.chatT??12)-dt;if(FS.chatT<=0){FS.chatT=rnd(22,48);const c=(RL()===UIL&&CTRY()==='kr')?M.chatter():null;if(c){FS.msg.unshift(c[0]);FS.msg=FS.msg.slice(0,8);ftoast('무전: '+c[0])}else if(!c){const q=pick(['상황실에서 전 순찰차, 관내 이상 무. 순찰 강화 바람.','무무 3호, 신호위반 차량 계도 후 순찰 재개.','상황실, 무무 5호 현장 종결, 복귀 중.','무무 7호, 주취자 1명 귀가 조치 완료.','상황실에서 전 순찰차, 미귀가자 인상착의 전파. 발견 시 보고 바람.']);radio(q,'good')}}
 // calls
 FS.callT-=dt;if(FS.callT<=0){FS.callT=rnd(35,70);if(FS.calls.length<3)newCall()}
 for(const c of FS.calls){if(c.type==='bolo'){if(c.car){c.x=c.car.x;c.y=c.car.y}continue}if(c.cv&&!c.esc&&!c.arr&&c.left<c.max*.45){c.esc=1;radio('상황실에서 무무 1호, 재신고. '+CASEV[c.type].esc,'bad','무무 1호, 거의 다 왔다.')}if(c.cv&&!c.arr&&Math.hypot(c.x-PL.x,c.y-PL.y)<60){c.arr=1;c.arrT=c.max-c.left}if(c.scene&&!c.scene.arrived&&Math.hypot(c.x-PL.x,c.y-PL.y)<160){c.scene.arrived=1;me('교통사고 현장 도착. 2차 사고 방지 조치 중.')}if((!c.scene||!c.scene.arrived)&&!(c.maj&&c.maj.arr))c.left-=dt*1.6;if(c.left<=0){radio(`${M.CT[c.type].n} 신고 시간 초과 — 다른 순찰차가 인계`,'bad');FS.score-=5;const dd=s.dist.find(z=>z.id===c.dist);if(dd)dd.sat=clamp(dd.sat-2,0,100);s.stats.expired++;s.today.expired++;c.story=undefined;c.dead=1}}
 for(const c of FS.calls.filter(c=>c.dead))finishCall(c);
 // custody
 if(FS.custody&&inStation(PL.x,PL.y)){const cu=FS.custody;FS.custody=null;FS.target=FS.calls.find(c=>c.type!=='bolo')||null;earnF('tax',300);M.addXP(40);FS.score+=15;me('피의자 인계 완료. 순찰 복귀.');s.stats.solved++;s.today.solved++;M.sfx('fanfare');
  cu.ser=SERIOUS.test(cu.why);cu.st='held';cu.t0=FS.t;(FS.cells=FS.cells||[]).push(cu);if(FS.cells.length>4)FS.cells.shift();
  if(AD.on){ftoast(`호송 완료 · ${cu.name} (${cu.why}) · 유치장 입감`,'good');intgAuto(cu);if(cu.ser)xferStart(cu);else cellRelease(cu)}else if(FS.proc)ftoast(`호송 완료 · ${cu.name} — 유치장 입감`,'good');else lockupStart(cu)}
 if(FS.target&&FS.target.dead)FS.target=null;
 if(!FS.target&&!FS.custody){FS.target=FS.waypoint||FS.calls.find(c=>c.type!=='bolo')||null}
 // district banner
 const dn=distAt(PL.x,PL.y),dg=dongAt(PL.x,PL.y);if(dn!==FS.dist||dg!==FS.dong){FS.dist=dn;FS.dong=dg;FS.distT=1.8}
 FS.distT-=dt;
 s.field.x=PL.x;s.field.y=PL.y;s.field.score=FS.score;
}

/* ================= RENDER ================= */
const cv=document.createElement('canvas'),ctx=cv.getContext('2d'),buf=document.createElement('canvas'),b=buf.getContext('2d'),LC=document.createElement('canvas'),lx=LC.getContext('2d');
let FZ=(()=>{try{return +localStorage.getItem('mumu_fz')||1}catch(e){return 1}})(),W=300,H=300,DPR=1,Z=3,camX=PL.x,camY=PL.y,vx0=0,vy0=0;
const rain=[];for(let i=0;i<90;i++)rain.push([Math.random(),Math.random(),rnd(.6,1.4)]);
const PUDDLES=[];{const R5=mul(5151);for(let ty=0;ty<MT;ty++)for(let tx=0;tx<MT;tx++)if(TT[ti(tx,ty)]===0&&R5()<.06)PUDDLES.push([tx*TS+R5()*16,ty*TS+R5()*16,4+R5()*7])}
const CHV=['s','fq','f','fq','s','bq','b','bq'],CHF=[1,1,0,0,0,0,0,1];
/* Scale3x: 픽셀아트 경계를 매끄럽고 선명하게 3배 확대 */
function sc3(cv){const w=cv.width,h=cv.height,sx=cv.getContext('2d').getImageData(0,0,w,h),S32=new Uint32Array(sx.data.buffer),o=document.createElement('canvas');o.width=w*3;o.height=h*3;const ox=o.getContext('2d'),od=ox.createImageData(w*3,h*3),D32=new Uint32Array(od.data.buffer),W3=w*3;
 const P=(x,y)=>S32[(y<0?0:y>=h?h-1:y)*w+(x<0?0:x>=w?w-1:x)];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const A=P(x-1,y-1),B=P(x,y-1),C=P(x+1,y-1),Dd=P(x-1,y),E=P(x,y),F2=P(x+1,y),G2=P(x-1,y+1),H2=P(x,y+1),I2=P(x+1,y+1);let e0=E,e1=E,e2=E,e3=E,e5=E,e6=E,e7=E,e8=E;
  if(B!==H2&&Dd!==F2){e0=Dd===B?Dd:E;e1=(Dd===B&&E!==C)||(B===F2&&E!==A)?B:E;e2=B===F2?F2:E;e3=(Dd===B&&E!==G2)||(Dd===H2&&E!==A)?Dd:E;e5=(B===F2&&E!==I2)||(H2===F2&&E!==C)?F2:E;e6=Dd===H2?Dd:E;e7=(Dd===H2&&E!==I2)||(H2===F2&&E!==G2)?H2:E;e8=H2===F2?F2:E}
  const b0=(y*3)*W3+x*3;D32[b0]=e0;D32[b0+1]=e1;D32[b0+2]=e2;D32[b0+W3]=e3;D32[b0+W3+1]=E;D32[b0+W3+2]=e5;D32[b0+2*W3]=e6;D32[b0+2*W3+1]=e7;D32[b0+2*W3+2]=e8}
 ox.putImageData(od,0,0);o.dw=w;o.dh=h;return o}
function outl(im){if(im&&im._g&&window.HDof)return window.HDof(im);let o=OLC.get(im);if(o)return o;o=document.createElement('canvas');o.width=IW(im)+2;o.height=IH(im)+2;const x=o.getContext('2d');for(const [dx,dy] of [[0,1],[2,1],[1,0],[1,2],[0,0],[2,2],[0,2],[2,0]])x.drawImage(im,dx,dy);x.globalCompositeOperation='source-in';x.fillStyle='#0b0d14';x.fillRect(0,0,o.width,o.height);x.globalCompositeOperation='source-over';x.drawImage(im,1,1);const o3=sc3(o);OLC.set(im,o3);return o3}
let RING=null;
function chib(L,x,y,a,mv,fr,sc,pose){const d=((Math.round((a||0)/(Math.PI/4))%8)+8)%8;const im0=L==='mumu'?M.mumuSprite(fr|0,CHF[d]===1,2,d>=5&&d<=7):M.sprite(L,CHV[d],(fr|0)%4,pose||(mv?'walk':'idle'),!!CHF[d]);const im=outl(im0);const k=(sc||1)*.95,X=Math.round(x-vx0),Y=Math.round(y-vy0);
 if(RING){b.save();b.strokeStyle=RING;b.lineWidth=1.6;b.globalAlpha=.95;b.beginPath();b.ellipse(X,Y+3,7*k,3*k,0,0,7);b.stroke();b.globalAlpha=.25;b.fillStyle=RING;b.fill();b.restore();RING=null}else{b.fillStyle='rgba(0,0,0,.32)';b.beginPath();b.ellipse(X,Y+3,5*k,2*k,0,0,7);b.fill()}{const iw=im.dw||IW(im),ih=im.dh||IH(im);b.drawImage(im,X-iw*k/2,Y+4-ih*k,iw*k,ih*k)}}
const LKC=new Map();function pedL(p){let L=LKC.get(p);if(!L){const sk=M.SKIN||['#efc39f'];L=p.kind==='riot'?{k:'riot',s:sk[0],h:'#222',f:false}:{k:'cit',s:sk[(p.id||p.t|0)%sk.length]||'#efc39f',h:p.hair,f:Math.random()<.45,u:p.col,p:pick(['#2b3350','#3a3a44','#4a5a7a','#6b5a44'])};LKC.set(p,L)}return L}
function ofcL(o){if(!o._L){const p=o.post,det=p==='crime'||p==='cid';o._L=o.swat?{k:'swat',s:pick(['#efc39f','#dba981']),h:'#111',f:false}:o.col==='#e8e8e8'||p==='csi'?{k:'csi',s:'#f7d6b8',h:'#333',f:false}:o.bike?{k:'moto',s:pick(['#efc39f','#f7d6b8','#dba981']),h:'#1a1a1a',f:false}:p==='traffic'?{k:'traffic',s:pick(['#efc39f','#f7d6b8','#dba981']),h:'#1a1a1a',f:Math.random()<.3}:p==='riot'||p==='mobile'?{k:'riot',s:pick(['#efc39f','#dba981']),h:'#1a1a1a',f:false}:p==='women'?{k:'women',s:'#f7d6b8',h:'#2a1f18',f:Math.random()<.6}:p==='cyber'?{k:'cyber',s:'#efc39f',h:'#2a1f18',f:Math.random()<.3}:det?{k:'det',s:'#efc39f',h:'#2a1f18',f:Math.random()<.3}:o.role==='ff'?{k:'cit',s:'#efc39f',h:'#222',f:false,u:'#3a3a2a',p:'#3a3a2a'}:o.role==='rs'?{k:'cit',s:'#efc39f',h:'#222',f:false,u:'#f07a1a',p:'#e06a10'}:o.role==='emt'?{k:'cit',s:'#efc39f',h:'#222',f:Math.random()<.4,u:'#f2f2f2',p:'#2b6bd6'}:{k:'patrol',s:pick(['#efc39f','#f7d6b8','#dba981']),h:pick(['#1a1a1a','#2a1f18','#3a2a1a']),f:Math.random()<.3}}return o._L}
const MEL0={k:'patrol',s:'#efc39f',h:'#2a1f18',f:false},MELC={};function meL(){const p=F0().post,k=prank()>=6?'chief':{traffic:'traffic',women:'women',crime:'det',cid:'det',csi:'csi',riot:'riot'}[p]||'patrol';return MELC[k]||(MELC[k]=Object.assign({},MEL0,{k}))}
function rot(img,x,y,a,w,h){b.save();b.translate(Math.round(x-vx0),Math.round(y-vy0));b.rotate(a);const dw=w||img.dw||img.width,dh=h||img.dh||img.height;b.drawImage(img,-dw/2|0,-dh/2|0,dw,dh);b.restore()}
function render(){
 if(window.C3DON)return;
 const s=S(),T=FS.t;
 const sp=PL.car?Math.hypot(PL.car.vx,PL.car.vy):0;
 const zt=((W<600?(PL.car?2.3:3.2):(PL.car?3:4))-(PL.car?clamp(sp/240,0,1)*(W<600?.7:.9):0))*FZ;Z+=(zt-Z)*.06;
 const bw=Math.ceil(W/Z),bh=Math.ceil(H/Z),HW=Math.ceil(W*DPR),HH=Math.ceil(H*DPR);if(buf.width!==HW||buf.height!==HH){buf.width=HW;buf.height=HH}if(LC.width!==bw||LC.height!==bh){LC.width=bw;LC.height=bh}b.setTransform(Z*DPR,0,0,Z*DPR,0,0);b.imageSmoothingEnabled=false;
 const lead=PL.car?.45:0;if(FS.camSnap){FS.camSnap=0;camX=PL.x;camY=PL.y}camX+=((PL.x+(PL.car?PL.car.vx*lead:0))-camX)*.12;camY+=((PL.y+(PL.car?PL.car.vy*lead:0))-camY)*.12;
 vx0=Math.round(camX-bw/2);vy0=Math.round(camY-bh/2);if(FS.shake>.2){vx0+=Math.round((Math.random()-.5)*FS.shake);vy0+=Math.round((Math.random()-.5)*FS.shake);FS.shake*=.94}
 b.fillStyle='#2a3a2e';b.fillRect(0,0,bw,bh);
 if(FS.inside){ctx.setTransform(1,0,0,1,0,0);inRenderIso(T);return}
 b.drawImage(G,vx0,vy0,bw,bh,0,0,bw,bh);
 if(s.weather==='눈'){b.fillStyle='rgba(240,245,255,.28)';b.fillRect(0,0,bw,bh)}else if(s.weather==='비'){b.fillStyle='rgba(10,20,50,.16)';b.fillRect(0,0,bw,bh)}
 const S2=(x,y)=>[Math.round(x-vx0),Math.round(y-vy0)];
 // checkpoint
 const cp=FS.cp;
 if(cp){const vert=cp.axis==='v',r0=cp.road*BW;for(let i=0;i<=4;i++){const [x,y]=vert?S2(r0+2+i*15,cp.pos):S2(cp.pos,r0+2+i*15);b.fillStyle='#f07a24';b.fillRect(x-2,y-2,4,4);b.fillStyle='#fff';b.fillRect(x-1,y-1,2,1)}
  const [sx,sy]=vert?S2(r0-10,cp.pos):S2(cp.pos,r0-10);b.fillStyle='#f5c518';b.fillRect(sx-7,sy-5,14,10);b.fillStyle='#c22';b.fillRect(sx-5,sy-3,10,1);b.fillRect(sx-5,sy+1,10,1)}
 for(const cl of FS.calls){const sc=cl.scene;if(!sc||!sc.tri)continue;const [x,y]=S2(sc.tri.x,sc.tri.y);b.fillStyle='#e83030';b.fillRect(x-1,y-4,2,1);b.fillRect(x-2,y-3,4,1);b.fillRect(x-3,y-2,6,1);b.fillRect(x-4,y-1,8,1);b.fillStyle='#ffb0a0';b.fillRect(x-1,y-2,2,1)}
 if(FS.barriers)for(const br of FS.barriers){if(br.crowd||br.rally)continue;for(let i=-2;i<=2;i++){const [x,y]=br.axis==='h'?S2(br.x+i*3,br.y-28+ (i+2)*14):S2(br.x-28+(i+2)*14,br.y);b.fillStyle='#f07a24';b.fillRect(x-2,y-2,4,4);b.fillStyle='#fff';b.fillRect(x-1,y-1,2,1)}const [sx,sy]=S2(br.x,br.y);b.fillStyle='#e9edf5';b.fillRect(sx-8,sy-2,16,4);b.fillStyle='#e03030';for(let i=0;i<4;i++)b.fillRect(sx-8+i*4,sy-2,2,4)}
 if(FS.rally&&FS.rally.state==='active'){const r=FS.rally;const [bx2,by2]=S2(r.x-40,r.lawful?r.by*BW+238:r.by*BW+178);b.fillStyle='#f4f0e6';b.fillRect(bx2,by2,80,7);b.fillStyle='#c33';b.fillRect(bx2+4,by2+2,72,1);b.fillRect(bx2+4,by2+4,60,1);
  r.lp.forEach((q,i)=>{if(r.line[i]){const [x,y]=S2(q[0]-26,q[1]);b.fillStyle='#f5c518';b.fillRect(x,y-1,52,2);b.fillStyle='#111';for(let j=0;j<52;j+=6)b.fillRect(x+j,y-1,3,2)}})}
 if(FS.fest&&FS.fest.state==='active'){const f=FS.fest,[x,y]=S2(f.hx,f.hy),r=10+f.hot/6|0;b.fillStyle=`rgba(255,${200-f.hot*1.6|0},60,${.25+f.hot/250})`;b.fillRect(x-r,y-r,r*2,r*2)}
 // markers
 for(const c of FS.calls){if(c.type==='bolo')continue;const [x,y]=S2(c.x,c.y),r=8+Math.sin(T*5)*2|0;b.strokeStyle='#f5c518';b.lineWidth=2;b.strokeRect(x-r,y-r,r*2,r*2)}
 if(FS.drone)for(const o of FS.drone.list){if(o.gone||o.dead)continue;const [x,y]=S2(o.x,o.y);b.strokeStyle=`rgba(255,80,80,${.5+.5*Math.sin(T*8)})`;b.lineWidth=1;b.strokeRect(x-9,y-9,18,18);b.beginPath();b.moveTo(x-13,y);b.lineTo(x-5,y);b.moveTo(x+5,y);b.lineTo(x+13,y);b.moveTo(x,y-13);b.lineTo(x,y-5);b.moveTo(x,y+5);b.lineTo(x,y+13);b.stroke()}
 if(FS.tz){const [a,c]=S2(PL.x,PL.y),[x,y]=S2(FS.tz.x,FS.tz.y);b.strokeStyle='#ffe95a';b.lineWidth=1;b.beginPath();b.moveTo(a,c);for(let i=1;i<=6;i++){const k=i/6;b.lineTo(a+(x-a)*k+(Math.random()-.5)*4,c+(y-c)*k+(Math.random()-.5)*4)}b.stroke()}
 for(const c of FS.calls){const m=c.maj;if(!m)continue;const [x,y]=S2(c.x,c.y);if(x<-80||y<-80||x>bw+80||y>bh+80)continue;
  if(m.done.line){b.strokeStyle='#f5d300';b.setLineDash([4,3]);b.lineWidth=1;b.strokeRect(x-36,y-28,72,56);b.setLineDash([]);b.fillStyle='#f5d300';b.fillRect(x-37,y-29,3,3);b.fillRect(x+34,y-29,3,3);b.fillRect(x-37,y+26,3,3);b.fillRect(x+34,y+26,3,3)}
  if(m.kcsi&&m.kcsi.done){for(let i=0;i<3;i++){b.fillStyle='#f5d300';b.fillRect(x-14+i*12,y+12-(i%2)*20,4,3);b.fillStyle='#222';b.fillRect(x-13+i*12,y+13-(i%2)*20,2,1)}}
  if(m.fire){for(let i=0;i<16*m.fire;i++){const a=Math.random();b.fillStyle=a<.4?'#ff5a1a':a<.75?'#ffb020':'#fff1a0';b.fillRect(x-10+Math.random()*20|0,y-6-Math.random()*16|0,2,2)}b.fillStyle='rgba(110,110,110,.35)';for(let i=0;i<7;i++)b.fillRect(x-8+Math.sin(T*2+i)*8|0,y-24-i*5,7,4)}}
 if(FS.waypoint){const [x,y]=S2(FS.waypoint.x,FS.waypoint.y);b.fillStyle='#4ab0d9';b.fillRect(x-3,y-3,6,6)}
 if(AP.on&&AP.pts.length){b.fillStyle='rgba(74,176,217,.85)';let px=PL.x,py=PL.y;for(const q of AP.pts){const d=Math.hypot(q[0]-px,q[1]-py),n=Math.floor(d/10);for(let i=1;i<=n;i++){const [x,y]=S2(px+(q[0]-px)*i/n,py+(q[1]-py)*i/n);b.fillRect(x-1,y-1,2,2)}px=q[0];py=q[1]}const L=AP.pts[AP.pts.length-1],[x,y]=S2(L[0],L[1]),r=5+Math.sin(T*6)*1.5|0;b.strokeStyle='#4ab0d9';b.lineWidth=2;b.strokeRect(x-r,y-r,r*2,r*2)}
 drawTransitG(b,S2,bw,bh);
 // peds
 for(const p of FS.peds){const [x,y]=S2(p.x,p.y);if(x<-10||y<-10||x>bw+10||y>bh+10)continue;
  if(p.down>0){b.fillStyle=p.col;b.fillRect(x-4,y-2,8,4);b.fillStyle=p.hair;b.fillRect(x+3,y-1,3,3);continue}
  RING=(p.kind==='thief'||p.state==='flee'||p.wanted||p.jay||p.kind==='leader'||p.sus)?'#ff3b3b':(p.kind==='rep'||p.kind==='trap'||p.miss||p.kind==='evac')?'#3fe07a':null;chib(pedL(p),p.x,p.y,p.fixed?Math.PI/2:p.ang,!p.fixed&&!p.pause&&p.state!=='caught',p.ph,p.kind==='child'?.75:1,p.state==='caught'?'rest':null);
  if(s.weather==='비'&&!p.fixed&&p.kind!=='riot'&&((p.id||p.t|0)%5)<4){const uc=['#2a2a30','#c23a3a','#2f5bb7','#e8e8e8','#3a7a4a'][(((p.t|0)%5)+5)%5];b.fillStyle='rgba(0,0,0,.25)';b.beginPath();b.ellipse(x+2,y-14,9,4,0,0,7);b.fill();b.fillStyle=uc;b.beginPath();b.ellipse(x,y-19,9,5,0,Math.PI,0);b.fill();b.fillStyle=sh(uc,.25);b.fillRect(x-6,y-22,5,1);b.fillStyle='#333';b.fillRect(x,y-19,1,7)}
  if(p.act&&p.kind==='ped'&&!p.gone){const fx2=Math.sin(p.ang||0),fy2=-Math.cos(p.ang||0);if(p.act==='dog'){const dx2=Math.round(x-fx2*9),dy2=Math.round(y-fy2*9);b.fillStyle='#8a5a2a';b.fillRect(dx2-3,dy2-3,6,3);b.fillRect(dx2+(fx2>0?2:-4),dy2-5,2,2);b.fillStyle='#3a2a1a';b.fillRect(dx2-3,dy2,1,1);b.fillRect(dx2+2,dy2,1,1);b.strokeStyle='rgba(30,30,30,.6)';b.lineWidth=1;b.beginPath();b.moveTo(x+2,y-8);b.lineTo(dx2,dy2-3);b.stroke()}else if(p.act==='shop'){b.fillStyle='#f4f0e6';b.fillRect(x+3,y-9,4,5);b.fillStyle='#c03a3a';b.fillRect(x+3,y-9,4,1)}else if(p.act==='phone'){b.fillStyle='#222';b.fillRect(x-1,y-13,3,4);b.fillStyle='rgba(120,190,255,.9)';b.fillRect(x,y-12,1,2)}else if(p.act==='stroll2'){b.fillStyle=p.col2||(p.col2=pick(SHIRTS));b.fillRect(x+6,y-12,4,6);b.fillStyle='#efc39f';b.fillRect(x+6,y-15,4,3)}}
  if(XMAS()&&p.kind==='ped'&&!(s.weather==='비'&&!p.fixed)&&((p.id||(p.x*7|0))%5)===0){b.fillStyle='#d42a2a';b.beginPath();b.moveTo(x-4,y-18);b.lineTo(x+4,y-18);b.lineTo(x+5,y-25);b.closePath();b.fill();b.fillStyle='#f4f4f4';b.fillRect(x-5,y-19,10,2);b.beginPath();b.arc(x+5,y-25,1.6,0,7);b.fill()}
  if(p.kind==='protest'){b.fillStyle='#6b4a2a';b.fillRect(x+4,y-24,1,12);b.fillStyle=p.violent?'#555':'#f4f4f4';b.fillRect(x,y-30,10,7);b.fillStyle=p.violent?'#888':'#d33';b.fillRect(x+1,y-28,8,1);b.fillRect(x+1,y-26,6,1)}
  if(p.kind==='riot'){b.fillStyle='#b9c3d6';b.fillRect(x-4,y+3,9,3);b.fillStyle='#e8edf7';b.fillRect(x-3,y+3,7,1)}
  if(p.kind==='leader'){b.fillStyle='#f5c518';b.fillRect(x-2,y-2,5,4)}}
 paintParked();
 // sun shadows (buildings, trees, lamps) — direction follows the clock
 {const hr=(s.min||480)/60,nt=M.dark();if(nt<.3){const sx=clamp((hr-12)/6,-1.2,1.2)*.9,sy=-.55,al=(s.weather==='맑음'?.36:.16)*(1-nt/.3);
  b.fillStyle=`rgba(10,14,30,${al.toFixed(3)})`;b.beginPath();
  const hull=pts=>{pts.sort((a,c)=>a[0]-c[0]||a[1]-c[1]);const cr=(o,a,c)=>(a[0]-o[0])*(c[1]-o[1])-(a[1]-o[1])*(c[0]-o[0]);const lo=[],up=[];for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(let i=pts.length-1;i>=0;i--){const p=pts[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}up.pop();lo.pop();return lo.concat(up)};
  for(const o of BLD){if(o.x>vx0+bw+200||o.x+o.w<vx0-200||o.y>vy0+bh+200||o.y+o.h<vy0-200)continue;const L=o.H*9,dx=sx*L,dy=sy*L,X=o.x-vx0,Y=o.y-vy0;const h=hull([[X,Y],[X+o.w,Y],[X+o.w,Y+o.h],[X,Y+o.h],[X+dx,Y+dy],[X+o.w+dx,Y+dy],[X+o.w+dx,Y+o.h+dy],[X+dx,Y+o.h+dy]]);b.moveTo(h[0][0],h[0][1]);for(const q of h)b.lineTo(q[0],q[1]);b.closePath()}
  for(const t of TREES){const X=t[0]-vx0,Y=t[1]-vy0;if(X<-40||Y<-40||X>bw+40||Y>bh+40)continue;b.moveTo(X+sx*14+t[2],Y+sy*14);b.ellipse(X+sx*14,Y+sy*14,t[2],t[2]*.8,0,0,7)}
  b.fill();
  b.strokeStyle=`rgba(10,14,30,${al.toFixed(3)})`;b.lineWidth=1;b.beginPath();for(const l of LAMPS){const X=l[0]-vx0,Y=l[1]-vy0;if(X<-40||Y<-40||X>bw+40||Y>bh+40)continue;b.moveTo(X+.5,Y+.5);b.lineTo(X+sx*26+.5,Y+sy*26+.5)}b.stroke()}}
 // cars
 for(const c of FS.cars){const [x,y]=S2(c.x,c.y);if(x<-40||y<-40||x>bw+40||y>bh+40)continue;
  b.fillStyle='rgba(0,0,0,.3)';b.save();b.translate(x+2,y+2);b.rotate(c.ang);b.fillRect(-6,-c.l/2,12,c.l);b.restore();
  {const mk=c===PL.car?'#ffd23a':(c===FS.suspect||c.wanted||c.state==='flee')?'#ff3b3b':null;b.save();b.translate(x,y);b.rotate(c.ang);const hw=c.kind==='moto'?3.5:6.5;if(c.kind!=='moto'&&!JOS){b.strokeStyle='rgba(10,12,18,.9)';b.lineWidth=1;b.strokeRect(-hw,-c.l/2-.5,hw*2,c.l+1)}if(mk){b.strokeStyle=mk;b.lineWidth=1.6;b.globalAlpha=.6+.4*Math.sin(T*6);b.strokeRect(-hw-2,-c.l/2-2.5,hw*2+4,c.l+5)}b.restore()}
  rot(carSpr(c.col,(c.vt||(c.kind==='civ'&&c.body)||c.kind)),c.x,c.y,c.ang+(c.spinA||0));
  if(JOS&&c.siren&&c.kind==='police'){const fl=.5+.5*Math.sin(FS.t*17+c.x),nd=M.dark?M.dark():0;b.save();b.globalCompositeOperation='lighter';const g=b.createRadialGradient(x,y,1,x,y,22+nd*14);g.addColorStop(0,`rgba(255,150,50,${.18+.25*nd*fl})`);g.addColorStop(1,'rgba(255,120,30,0)');b.fillStyle=g;b.beginPath();b.arc(x,y,36,0,7);b.fill();b.restore()}
  if(!JOS&&c.siren&&(c.kind==='police'||c.vt==='swatv'||c.kind==='fire'||c.kind==='amb')){const nd=M.dark?M.dark():0,ph=((FS.t*5+c.x*.01)|0)%2,col=c.kind==='fire'||c.kind==='amb'?(ph?'255,50,40':'255,200,60'):(ph?'255,40,40':'50,110,255'),a=.14+.32*nd,R=26+nd*16;b.save();b.globalCompositeOperation='lighter';const g=b.createRadialGradient(x,y,2,x,y,R);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);b.fillStyle=g;b.beginPath();b.arc(x,y,R,0,7);b.fill();b.restore()}
  {const ps=c._ps??c.spd;c._br=(c.spd<ps-.4||(c.spd<4&&c.state==='drive'))?.35:Math.max(0,(c._br||0)-.016);c._ps=c.spd;if(!JOS&&c._br>0&&c.kind!=='moto'){b.save();b.translate(x,y);b.rotate(c.ang);b.fillStyle='#ff2a2a';b.fillRect(-5,c.l/2-1,3,2);b.fillRect(2,c.l/2-1,3,2);b.fillStyle='rgba(255,40,40,.35)';b.fillRect(-6,c.l/2,12,3);b.restore()}}
  if(!JOS&&c.turn>=0&&c.turn!==c.dir&&c.state==='drive'&&(T*3|0)%2){const rt=c.turn===(c.dir+1)%4?1:-1;b.save();b.translate(x,y);b.rotate(c.ang);b.fillStyle='#ffb020';b.fillRect(rt>0?4:-6,-c.l/2,2,2);b.fillRect(rt>0?4:-6,c.l/2-2,2,2);b.fillStyle='rgba(255,176,32,.3)';b.fillRect(rt>0?5:-8,-c.l/2-1,3,4);b.restore()}
  if(!JOS&&(c.kind==='police'||c.kind==='amb'||c.kind==='fire'||c.kind==='rescue')&&c.siren){const on=(T*8|0)%2;b.save();b.translate(x,y);b.rotate(c.ang);b.fillStyle=on?'#ff3030':'#ffffff';b.fillRect(-4,-1,4,2);b.fillStyle=on?'#ffffff':'#3060ff';b.fillRect(0,-1,4,2);b.restore()}
  if(c.state==='wreck'||c.state==='caught'||c.state==='pulled'||c.state==='check'){if((T*3|0)%2){b.save();b.translate(x,y);b.rotate(c.ang);b.fillStyle='#ffb020';b.fillRect(-6,-c.l/2,2,1);b.fillRect(4,-c.l/2,2,1);b.fillRect(-6,c.l/2-1,2,1);b.fillRect(4,c.l/2-1,2,1);b.restore()}}
 }
 if(!JOS)for(let i=Math.max(0,Math.floor(vx0/BW));i<=Math.min(NB,Math.ceil((vx0+bw)/BW));i++)for(let j=Math.max(0,Math.floor(vy0/BW));j<=Math.min(NB,Math.ceil((vy0+bh)/BW));j++){
  const X0=i*BW,Y0=j*BW,C={g:'#3cf07a',y:'#ffcc33',r:'#ff4040'};
  for(const [x,y,v] of [[X0-5,Y0-5,1],[X0+169,Y0+169,1],[X0+169,Y0-5,0],[X0-5,Y0+169,0]]){const [sx,sy]=S2(x,y);if(sx<-5||sy<-5||sx>bw+5||sy>bh+5)continue;b.fillStyle='#16181e';b.fillRect(sx-1,sy-3,4,8);b.fillStyle=C[sig(i,j,!!v)];b.fillRect(sx,sy+(sig(i,j,!!v)==='g'?2:sig(i,j,!!v)==='y'?0:-2),2,2)}
  for(const [x,y,v] of [[X0-10,Y0-18,1],[X0+190,Y0-18,1],[X0-10,Y0+211,1],[X0+190,Y0+211,1],[X0-18,Y0-10,0],[X0-18,Y0+190,0],[X0+211,Y0-10,0],[X0+211,Y0+190,0]]){const [sx,sy]=S2(x,y);if(sx<-5||sy<-5||sx>bw+5||sy>bh+5)continue;const lf=sigLeft(i,j,!!v),go=lf>0&&(lf>3||(T*4|0)%2);b.fillStyle='#16181e';b.fillRect(sx-2,sy-3,5,7);b.fillStyle=go?'#3cf07a':lf>0?'#16181e':'#ff4040';b.fillRect(sx-1,sy-2,1,1);b.fillRect(sx-1,sy-1,3,2);b.fillRect(sx-1,sy+1,1,2);b.fillRect(sx+1,sy+1,1,2)}}
 // player & mumu
 for(const f of FS.fires||[]){if(f.lvl<=0)continue;const [x,y]=S2(f.x,f.y);if(x<-60||y<-60||x>bw+60||y>bh+60)continue;const n=f.lvl*46;for(let i=0;i<n;i++){const a=Math.random();b.fillStyle=a<.4?'#ff5a1a':a<.75?'#ffb020':'#fff1a0';const r=Math.random();b.fillRect(x-24+Math.random()*48|0,y-2-r*r*34*f.lvl|0,2+(Math.random()<.3),2)}b.fillStyle='rgba(90,90,90,.4)';for(let i=0;i<9;i++)b.fillRect(x-10+Math.sin(T*1.7+i)*12|0,y-26-i*6,8+i,5)}
 if(FS.rally&&FS.rally.sh)drawRiot(FS.rally);drawRaid();
 for(const c of FS.cars)if(c.illegal&&!c.ticket&&!c.dead){const X=Math.round(c.x-vx0),Y=Math.round(c.y-vy0-16);b.fillStyle='#2f5bb7';b.fillRect(X-4,Y-4,9,9);b.fillStyle='#fff';b.fillRect(X-2,Y-2,2,5);b.fillRect(X,Y-2,2,1);b.fillRect(X,Y,2,1);b.fillRect(X+1,Y-1,1,1)}
 if(FS.drugOp&&FS.drugOp.type==='drop'&&FS.drugOp.phase!=='end'){const D=FS.drugOp,X=Math.round(D.x-vx0+6),Y=Math.round(D.y-vy0);b.fillStyle='#8a8f99';b.fillRect(X-3,Y-7,7,8);b.fillStyle='#c9ccd4';b.fillRect(X-2,Y-6,5,3);b.fillStyle='#5a5f68';b.fillRect(X-2,Y-2,5,1)}
 if(FS.drugOp)for(const p of FS.drugOp.ppl){if(p.gone)continue;if(p.step==='pick'||(p.has&&p.script)){const X=Math.round(p.x-vx0),Y=Math.round(p.y-vy0-26);b.fillStyle='#f5c518';b.fillRect(X-1,Y-6,3,6);b.fillRect(X-1,Y+2,3,2)}}
 for(const o of FS.svcO||[]){const [x,y]=S2(o.x,o.y);chib(ofcL(o),o.x,o.y,o.ang,o.mv!==0,o.ph);b.fillStyle=o.role==='ff'?'#f5d300':'#ffffff';b.fillRect(x-4,y-6,9,1);if(o.role==='rs'&&o.dig){const k=(FS.t*10|0)%3;b.fillStyle='#c9ccd4';b.fillRect(x+3,y-2+k,5,1);if(k===0){b.fillStyle='#fff2a0';b.fillRect(x+7,y-3,2,2)}}if(o.spr){const fx=Math.sin(o.ang),fy=-Math.cos(o.ang);b.fillStyle='rgba(150,210,255,.85)';for(let i=0;i<8;i++){const k=4+i*3+Math.random()*2;b.fillRect(x+fx*k+(Math.random()-.5)*3|0,y+fy*k+(Math.random()-.5)*3|0,1,1)}}}
 for(const c of FS.cars){if(c.state!=='svc'||c.kind!=='amb'||!c.loaded)continue;const cr=c.crew;if(cr.length===2){const [a,q]=S2((cr[0].x+cr[1].x)/2,(cr[0].y+cr[1].y)/2);b.fillStyle='#f4f4f4';b.fillRect(a-5,q-2,10,4);b.fillStyle='#e03030';b.fillRect(a-1,q-1,2,2)}}
 for(const o of allOfc()){const [x,y]=S2(o.x,o.y);if(x<-10||y<-10||x>bw+10||y>bh+10)continue;if(o.gone||(o.hosp&&!o.down))continue;if(PL.boat&&isW(o.x,o.y)&&!(o.y>RIV.y0&&o.y<RIV.y1&&!(TT[ti(o.x>>4,o.y>>4)]===5)))continue;if(o.down){b.save();b.translate(Math.round(o.x-vx0),Math.round(o.y-vy0));b.rotate(Math.PI/2);RING=null;b.restore();RING='#ff3030';chib(ofcL(o),o.x,o.y+4,o.ang,false,0,1,'rest');continue}RING='#4aa8ff';chib(ofcL(o),o.x,o.y,o.ang,true,o.ph);
  if(o.role==='crew'){b.fillStyle='#e8ff6a';b.fillRect(x-4,y-6,9,1);if(o.job&&o.st!==undefined){b.fillStyle='#1b1d22';b.fillRect(x-6,y-26,13,3);b.fillStyle=o.st===2?'#ff9a3c':'#5ad16a';b.fillRect(x-5,y-25,Math.min(11,o.t/(o.st===2?8.5:3.2)*11)|0,1)}}
  if(o.role==='sup'){b.fillStyle='#f5c518';b.fillRect(x-1,y-6,3,1)}
  const fx=Math.sin(o.ang),fy=-Math.cos(o.ang),rx=Math.cos(o.ang),ry=Math.sin(o.ang);
  if(o.role==='crew'||o.role==='spk'||(FS.order&&FS.order.k==='traffic'&&o.role==='squad')){const w=Math.sin(T*5+o.id)*.6;b.strokeStyle=`rgba(255,${60+Math.random()*40|0},40,.95)`;b.lineWidth=1;b.beginPath();b.moveTo(x+rx*4,y+ry*4);b.lineTo(x+rx*4+(fx*Math.cos(w)-rx*Math.sin(w))*7,y+ry*4+(fy*Math.cos(w)-ry*Math.sin(w))*7);b.stroke()}
  if(o.role==='squad'&&(GR('shield')||o.post==='riot')){b.fillStyle='rgba(170,200,230,.75)';b.save();b.translate(x+fx*4,y+fy*4);b.rotate(o.ang);b.fillRect(-4,-1,8,2);b.restore()}
  if(o.role==='crew'&&o.job&&o.st){b.fillStyle='#e0e0e0';b.fillRect(x+fx*5-1|0,y+fy*5-1|0,2,3)}}
 for(const k of FS.spikes||[]){const [x,y]=S2(k.x,k.y),rx=Math.cos(k.ang),ry=Math.sin(k.ang);b.strokeStyle=k.used?'#555':'#222';b.lineWidth=3;b.beginPath();b.moveTo(x-rx*14,y-ry*14);b.lineTo(x+rx*14,y+ry*14);b.stroke();b.fillStyle='#ddd';for(let i=-12;i<=12;i+=4)b.fillRect(x+rx*i|0,y+ry*i-1|0,1,1)}
 if(FS.cp&&GR('cone')){const cp=FS.cp,v=cp.axis==='v';for(let i=-3;i<=3;i++){const wx=v?cp.road*BW+80+(i%2?6:-6):cp.pos-60+i*8,wy=v?cp.pos-60+i*8:cp.road*BW+80+(i%2?6:-6);const [x,y]=S2(wx,wy);b.fillStyle='#ff7a1a';b.fillRect(x-1,y-2,3,4);b.fillStyle='#fff';b.fillRect(x-1,y-1,3,1)}}
 for(const z of FS.tzs||[]){const [a,c]=S2(z.x1,z.y1),[x,y]=S2(z.x2,z.y2);b.strokeStyle='#ffe95a';b.lineWidth=1;b.beginPath();b.moveTo(a,c);for(let i=1;i<=6;i++){const k=i/6;b.lineTo(a+(x-a)*k+(Math.random()-.5)*4,c+(y-c)*k+(Math.random()-.5)*4)}b.stroke()}
 if(FS.drone){const tg=FS.target&&FS.target.ref&&!FS.target.ref.gone?FS.target.ref:PL,[x,y]=S2(tg.x+Math.cos(T*1.5)*22,tg.y+Math.sin(T*1.5)*22-18);b.fillStyle='#222';b.fillRect(x-3,y-1,7,3);b.fillStyle='#888';b.fillRect(x-5,y-2,2,1);b.fillRect(x+4,y-2,2,1);b.fillRect(x-5,y+2,2,1);b.fillRect(x+4,y+2,2,1);b.fillStyle=Math.sin(T*10)>0?'#ff3030':'#3060ff';b.fillRect(x,y,1,1)}
 if(FS.order&&FS.order.k!=='follow'){const [x,y]=S2(FS.order.k==='traffic'?FS.order.x+32:FS.order.x,FS.order.k==='traffic'?FS.order.y+32:FS.order.y);b.strokeStyle='rgba(245,197,24,.7)';b.lineWidth=1;const r=FS.order.k==='search'?40:FS.order.k==='traffic'?24:12;b.strokeRect(x-r,y-r,r*2,r*2)}
 if(!PL.car&&!PL.boat){if(FS.mumuOn)chib('mumu',MU.x,MU.y,MU.ang,1,MU.ph);RING='#ffd23a';chib(meL(),PL.x,PL.y,PL.ang,Math.hypot(PL.vx||0,PL.vy||0)>3||joy.x||joy.y,PL.ph,1.05)}
 if(cp){const vert=cp.axis==='v',r0=cp.road*BW;const [x,y]=vert?S2(r0+70,cp.pos+6):S2(cp.pos+6,r0+70);chib({k:'patrol',s:'#efc39f',h:'#222',f:false,u:'#c8e04a'},x+vx0,y+vy0,vert?Math.PI:Math.PI/2,0,0,1,'salute');b.fillStyle=(T*4|0)%2?'#ff4040':'#ff9090';b.fillRect(x+3,y-4,1,4)}
 drawTransitTop(b,S2,bw,bh);
 // buildings
 const K=.016;
 const vis=BLD.filter(o=>o.x<vx0+bw+160&&o.x+o.w>vx0-160&&o.y<vy0+bh+160&&o.y+o.h>vy0-160).sort((a,c)=>a.H-c.H);
 const night=M.dark();
 drawBldShadows(vis,night);
 for(const o of vis){if(JOS){drawHanok(o,night);continue}const k=1+o.H*K*1.0,P=(x,y)=>[Math.round(camX+(x-camX)*k-vx0),Math.round(camY+(y-camY)*k-vy0)],Q=(x,y)=>[Math.round(x-vx0),Math.round(y-vy0)];
  const x0=o.x,y0=o.y,x1=o.x+o.w,y1=o.y+o.h;
  const b0=Q(x0,y0),b1=Q(x1,y0),b2=Q(x1,y1),b3=Q(x0,y1),r0=P(x0,y0),r1=P(x1,y0),r2=P(x1,y1),r3=P(x0,y1);
  const quad=(a,c,d,e,col)=>{b.fillStyle=col;b.beginPath();b.moveTo(a[0],a[1]);b.lineTo(c[0],c[1]);b.lineTo(d[0],d[1]);b.lineTo(e[0],e[1]);b.closePath();b.fill()};
  quad(b0,b1,r1,r0,sh(o.col,-.4));quad(b1,b2,r2,r1,sh(o.col,-.18));quad(b3,b2,r2,r3,sh(o.col,-.05));quad(b0,b3,r3,r0,sh(o.col,-.28));
  const fl=Math.min(8,Math.max(1,Math.round(o.H)));
  for(let i=1;i<fl;i++){const t=i/fl,L=(p,q)=>[Math.round(p[0]+(q[0]-p[0])*t),Math.round(p[1]+(q[1]-p[1])*t)];
   b.strokeStyle=sh(o.col,-.5);b.lineWidth=1;for(const [p1,q1,p2,q2] of [[b3,r3,b2,r2],[b1,r1,b2,r2],[b0,r0,b1,r1],[b0,r0,b3,r3]]){const a=L(p1,q1),c=L(p2,q2);b.beginPath();b.moveTo(a[0]+.5,a[1]+.5);b.lineTo(c[0]+.5,c[1]+.5);b.stroke()}
   if(o.kind!=='house'||i===1){const tm=(i-.5)/fl,Lm=(p,q)=>[Math.round(p[0]+(q[0]-p[0])*tm),Math.round(p[1]+(q[1]-p[1])*tm)];
    for(const [p1,q1,p2,q2] of [[b3,r3,b2,r2],[b1,r1,b2,r2],[b0,r0,b1,r1],[b0,r0,b3,r3]]){const a=Lm(p1,q1),c=Lm(p2,q2),len=Math.hypot(c[0]-a[0],c[1]-a[1]),nw=Math.max(1,Math.floor(len/7));
     for(let j=0;j<nw;j++){const u=(j+.5)/nw,lit=((o.seed*997+i*13+j*7)|0)%3===0,wx=Math.round(a[0]+(c[0]-a[0])*u),wy=Math.round(a[1]+(c[1]-a[1])*u);
      if(night>.1){if(lit){b.fillStyle=`rgba(255,200,110,${.22*night})`;b.fillRect(wx-3,wy-2,7,5)}b.fillStyle=lit?'#ffe39a':'#1c2436';b.fillRect(wx-1,wy-1,3,2)}else{b.fillStyle=o.kind==='house'?'#5a6a80':'#6f90b8';b.fillRect(wx-1,wy-1,3,2);b.fillStyle='rgba(255,255,255,.55)';b.fillRect(wx-1,wy-1,1,1)}}}}}
  if(night>.3&&(o.kind==='night'||o.kind==='dept')){const nc=['#ff3fa8','#3fe0ff','#ffe23f','#9a5bff'][(o.seed*4)|0],on=Math.sin(T*3+o.seed*20)>-.85;if(on){const r0b=P(x0,y0),r2b=P(x1,y1);b.save();b.globalAlpha=.35*night;b.strokeStyle=nc;b.lineWidth=4;b.strokeRect(r0b[0]+1,r0b[1]+1,r2b[0]-r0b[0]-2,r2b[1]-r0b[1]-2);b.globalAlpha=.95*night;b.lineWidth=1.2;b.strokeRect(r0b[0]+1,r0b[1]+1,r2b[0]-r0b[0]-2,r2b[1]-r0b[1]-2);b.restore()}}
  if(['dept','night','tower','bank'].includes(o.kind)){const aw=['#c23a3a','#2f7a4a','#2f5bb7','#d98a1a','#7a3a8a'][(o.seed*5)|0],t=Math.min(.35,1.2/Math.max(1,o.H)),Lt=(p,q)=>[Math.round(p[0]+(q[0]-p[0])*t),Math.round(p[1]+(q[1]-p[1])*t)];
   for(const [p1,q1,p2,q2] of [[b3,r3,b2,r2],[b1,r1,b2,r2]]){const a=Lt(p1,q1),c=Lt(p2,q2);b.strokeStyle=aw;b.lineWidth=2;b.beginPath();b.moveTo(a[0],a[1]);b.lineTo(c[0],c[1]);b.stroke();b.strokeStyle='rgba(255,255,255,.7)';b.lineWidth=1;b.setLineDash([2,2]);b.beginPath();b.moveTo(a[0],a[1]+.5);b.lineTo(c[0],c[1]+.5);b.stroke();b.setLineDash([])}}
  const rw=r2[0]-r0[0],rh=r2[1]-r0[1];b.fillStyle='#14161c';b.fillRect(r0[0]-1,r0[1]-1,rw+2,rh+2);b.fillStyle=sh(o.roof,.18);b.fillRect(r0[0],r0[1],rw,rh);b.fillStyle=o.roof;b.fillRect(r0[0]+1,r0[1]+2,rw-2,rh-3);if(o.w>20&&o.h>20)b.drawImage(roofTex(o),r0[0],r0[1],rw,rh);
  if(o.kind==='police'){b.fillStyle='#f5f7fb';b.fillRect(r0[0]+3,r0[1]+3,rw-6,2);b.fillStyle='#f5c518';const cx=r0[0]+rw/2|0,cy=r0[1]+rh/2|0;b.fillRect(cx-4,cy-4,8,8);b.fillStyle=o.roof;b.fillRect(cx-2,cy-2,4,4);b.fillStyle='#f5f7fb';b.fillRect(cx+12,cy-6,2,12);b.fillRect(cx+20,cy-6,2,12);b.fillRect(cx+12,cy-1,10,2)}
  else if(o.kind==='phosp'){const cx=r0[0]+rw/2|0,cy=r0[1]+rh/2|0;b.fillStyle='#2f5bb7';b.fillRect(r0[0]+2,r0[1]+2,rw-4,3);if(rw>40){b.fillStyle='#fff';b.beginPath();b.arc(cx,cy,12,0,6.3);b.fill();b.fillStyle='#e23b3b';b.fillRect(cx-2,cy-8,5,17);b.fillRect(cx-8,cy-2,17,5);b.strokeStyle='#2f5bb7';b.lineWidth=1.5;b.beginPath();b.arc(cx,cy,12,0,6.3);b.stroke();b.fillStyle='#1e3a7b';b.font='bold 6px sans-serif';b.textAlign='center';b.fillText('경찰병원',cx,r0[1]+rh-5)}}
  else if(o.kind==='hospital'){const cx=r0[0]+rw/2|0,cy=r0[1]+rh/2|0;if(rw>40){b.fillStyle='#e23b3b';b.fillRect(cx-2,cy-8,5,17);b.fillRect(cx-8,cy-2,17,5);b.strokeStyle='#f5c518';b.lineWidth=1;b.beginPath();b.arc(cx+28,cy+8,9,0,7);b.stroke();b.fillStyle='#f5c518';b.fillRect(cx+26,cy+3,1,10);b.fillRect(cx+30,cy+3,1,10);b.fillRect(cx+26,cy+7,5,1)}else{b.fillStyle='#e23b3b';b.fillRect(cx-1,cy-4,3,9);b.fillRect(cx-4,cy-1,9,3)}}
  else if(o.kind==='academy'){const cx=r0[0]+rw/2|0,cy=r0[1]+rh/2|0;b.fillStyle='#f5c518';b.fillRect(cx-6,cy-6,12,12);b.fillStyle='#3a5a8a';b.fillRect(cx-3,cy-3,6,6);b.fillStyle='#fff';b.fillRect(cx-1,cy-1,2,2)}
  else if(o.kind==='fire'){const cx=r0[0]+rw/2|0,cy=r0[1]+rh/2|0;b.fillStyle='#f5f7fb';b.fillRect(r0[0]+3,r0[1]+3,rw-6,2);b.fillStyle='#f5c518';b.fillRect(cx-5,cy-5,10,10);b.fillStyle='#c8382c';b.fillRect(cx-3,cy-3,6,6);b.fillStyle='#fff';b.fillRect(cx-1,cy-2,2,4)}
  else if(o.kind==='tower'){b.fillStyle='#2e3138';b.fillRect(r0[0],r0[1],rw,rh);b.fillStyle=night>.1?'#fff2b0':'#9fc0dc';b.fillRect(r0[0]+2,r0[1]+2,rw-4,rh-4);b.fillStyle='#2e3138';b.fillRect(r0[0]+rw/2-1,r0[1]+1,2,rh-2)}
  else if(o.kind==='prison'){b.fillStyle=sh(o.roof,.18);for(let i=1;i<4;i++)b.fillRect(r0[0]+1,r0[1]+(rh*i/4|0),rw-2,1);b.fillStyle='#f5f7fb';b.fillRect(r0[0]+3,r0[1]+3,10,4);b.fillStyle='#2f4a7a';b.fillRect(r0[0]+4,r0[1]+4,8,2)}
  else if(o.kind==='house'){}
  else if(o.kind==='palace'){b.fillStyle=sh(o.roof,.2);for(let y=r0[1]+2;y<r0[1]+rh-1;y+=3)b.fillRect(r0[0]+1,y,rw-2,1);b.fillStyle='#c9a06a';b.fillRect(r0[0],r0[1]+(rh/2|0),rw,1)}
  else if(o.kind==='night'){b.fillStyle=night>.1?['#ff4fd8','#4fe0ff','#ffe04f'][(o.seed*3)|0]:sh(o.roof,.3);b.fillRect(r0[0],r0[1],rw,1);b.fillRect(r0[0],r0[1]+rh-1,rw,1)}
  else{}
  if(FS.wx&&FS.wx.snow>.15){b.fillStyle=`rgba(248,250,255,${Math.min(.85,FS.wx.snow)})`;b.fillRect(r0[0]+1,r0[1]+1,rw-2,rh-2);b.fillStyle=`rgba(200,210,230,${Math.min(.5,FS.wx.snow*.6)})`;b.fillRect(r0[0]+1,r0[1]+rh-2,rw-2,1)}
 }
 // trees
 for(const t of TREES){if(t[0]<vx0-20||t[0]>vx0+bw+20||t[1]<vy0-20||t[1]>vy0+bh+20)continue;const k=1.1,x=Math.round(camX+(t[0]-camX)*1.03-vx0),y=Math.round(camY+(t[1]-camY)*1.03-vy0),r=t[2]|0;void k;
  const sea=SEAS(),cc=sea==='가을'?['#7a3a14','#b8561c','#e08a2a','#f5b84a']:sea==='겨울'?['#3a4a3a','#5a6a5a','#8a9a8a','#e8eef4']:sea==='봄'?['#2a6a34','#3f8a4a','#7ab866','#f2b8cc']:['#1f5a2c','#2f7a3c','#4f9e52','#8acb6a'];const tw=(t[0]*7+t[1]*3)%5;
  b.fillStyle='rgba(0,0,0,.28)';b.beginPath();b.ellipse(x+3,y+4,r+1,r*.8,0,0,6.3);b.fill();b.fillStyle='#0d1a10';b.beginPath();b.arc(x,y,r+.8,0,6.3);b.fill();b.fillStyle=cc[0];b.beginPath();b.arc(x,y,r,0,6.3);b.fill();b.fillStyle=cc[1];b.beginPath();b.arc(x-r*.18,y-r*.18,r*.78,0,6.3);b.fill();b.fillStyle=cc[2];b.beginPath();b.arc(x-r*.35,y-r*.38,r*.45,0,6.3);b.fill();b.fillStyle=cc[3];b.fillRect(x-r*.5|0,y-r*.55|0,2,2);if(tw<2){b.fillRect(x+r*.2|0,y-r*.1|0,1,1);b.fillRect(x-r*.1|0,y+r*.3|0,1,1)}}
 if(XMAS()){const nd=M.dark?M.dark():0,BC=['#ff4a4a','#ffd23a','#4ae06a','#4aa8ff','#ff8ae0'];
  for(const t of TREES){if(t[0]<vx0-20||t[0]>vx0+bw+20||t[1]<vy0-20||t[1]>vy0+bh+20)continue;const x=Math.round(camX+(t[0]-camX)*1.03-vx0),y=Math.round(camY+(t[1]-camY)*1.03-vy0),r=t[2];
   for(let i=0;i<6;i++){const a=i*1.05+(t[0]%7),on=Math.sin(FS.t*3+i*1.7+t[1])>-.3,bx=Math.round(x+Math.cos(a)*r*.72),by=Math.round(y+Math.sin(a)*r*.6);if(!on)continue;const c=BC[(i+(t[0]|0))%5];if(nd>.15){b.fillStyle=c+'55';b.beginPath();b.arc(bx,by,3,0,7);b.fill()}b.fillStyle=c;b.fillRect(bx,by,1+(nd>.15),1+(nd>.15))}}
  if(!FS.xtree){const bl=blocksOf('park').concat(blocksOf('comm'));if(bl.length){const [bx,by]=bl[0];let best=null;for(let yy=112;yy<=242&&!best;yy+=10)for(let xx=112;xx<=242;xx+=10){const x=bx*BW+xx,y=by*BW+yy;let ok=true;for(let dy=-30;dy<=8&&ok;dy+=6)for(let dx=-22;dx<=22;dx+=6)if(solid(x+dx,y+dy)){ok=false;break}if(ok){best={x,y};break}}FS.xtree=best||{x:bx*BW+238,y:by*BW+388}}}
  const X=FS.xtree;if(X){const x=Math.round(X.x-vx0),y=Math.round(X.y-vy0);if(x>-60&&y>-90&&x<bw+60&&y<bh+60){b.fillStyle='rgba(0,0,0,.3)';b.beginPath();b.ellipse(x+6,y+6,20,8,0,0,7);b.fill();b.fillStyle='#5a3a1a';b.fillRect(x-3,y-4,6,8);
   for(let k=0;k<4;k++){const w=22-k*5,yy=y-4-k*11;b.fillStyle=['#14532a','#1a6a34','#22803e','#2a9648'][k];b.beginPath();b.moveTo(x-w,yy);b.lineTo(x+w,yy);b.lineTo(x,yy-17);b.closePath();b.fill();b.strokeStyle='#0b2a14';b.lineWidth=1;b.stroke()}
   for(let i=0;i<22;i++){const k=i%4,w=(22-k*5)*.8,yy=y-8-k*11-((i*7)%9),xx=x+(((i*37)%21)-10)/10*w*(1-((i*7)%9)/17);const on=Math.sin(FS.t*2.5+i)>-.4;if(on){const c=BC[i%5];if(nd>.15){b.fillStyle=c+'66';b.beginPath();b.arc(xx,yy,3.5,0,7);b.fill()}b.fillStyle=c;b.fillRect(Math.round(xx)-1,Math.round(yy)-1,2,2)}}
   const sy=y-4-3*11-18,gl=.6+.4*Math.sin(FS.t*4);b.fillStyle=`rgba(255,230,120,${.35*gl})`;b.beginPath();b.arc(x,sy,7,0,7);b.fill();b.fillStyle='#ffe066';b.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?2:5;b.lineTo(x+Math.cos(a)*rr,sy+Math.sin(a)*rr)}b.closePath();b.fill();
   b.fillStyle=['#d42a2a','#2f5bb7','#f5c518'][0];b.fillRect(x+8,y-2,5,4);b.fillStyle='#2f5bb7';b.fillRect(x-13,y-1,5,4);b.fillStyle='#f5c518';b.fillRect(x-5,y+1,4,3)}}}
 // street lamps
 for(const l of LAMPS){const X=l[0]-vx0,Y=l[1]-vy0;if(X<-20||Y<-20||X>bw+20||Y>bh+20)continue;const hx=Math.round(camX+(l[0]-camX)*1.05-vx0),hy=Math.round(camY+(l[1]-camY)*1.05-vy0);
  if(JOS){drawLantern(X,Y,hx,hy,night);continue}b.fillStyle='#4a4e57';b.fillRect(X-1,Y-1,3,3);b.strokeStyle='#6a6f7a';b.lineWidth=1;b.beginPath();b.moveTo(X+.5,Y+.5);b.lineTo(hx+.5,hy+.5);b.stroke();b.fillStyle='#2e3138';b.fillRect(hx-2,hy-1,5,3);b.fillStyle=night>.1?'#fff2b0':'#d8dce4';b.fillRect(hx-1,hy,3,1)}
 // weather
 {const w=WX(),k=w.k,wd=w.wind;
  if(['구름조금','흐림','비','폭우','뇌우','태풍','눈','폭설'].includes(k)){const n=k==='구름조금'?3:6;b.fillStyle=`rgba(10,18,40,${k==='구름조금'?.1:.14})`;for(let i=0;i<n;i++){const cx=((i*733+T*(8+wd*30))%(NB*BW+824))-300,cy=((i*457)%(NB*BW)),X=cx-vx0,Y=cy-vy0;if(X<-260||Y<-200||X>bw+260||Y>bh+200)continue;b.beginPath();b.ellipse(X,Y,150+i*20,90+i*12,.3,0,7);b.ellipse(X+90,Y+30,110,70,0,0,7);b.fill()}}
  const dark={'흐림':.08,'비':.14,'폭우':.24,'뇌우':.28,'태풍':.3,'폭설':.1,'황사':0}[k]||0;if(dark){b.fillStyle=`rgba(20,28,48,${dark})`;b.fillRect(0,0,bw,bh)}
  if(w.wet>.05){b.fillStyle=`rgba(120,150,190,${.12*w.wet})`;for(const q of PUDDLES){const X=q[0]-vx0,Y=q[1]-vy0;if(X<-20||Y<-20||X>bw+20||Y>bh+20)continue;b.beginPath();b.ellipse(X,Y,q[2]*w.wet,q[2]*.45*w.wet,0,0,7);b.fill()}}
  if(w.snow>.05){b.fillStyle=`rgba(245,248,255,${.3*w.snow})`;b.fillRect(0,0,bw,bh)}
  if(['비','폭우','뇌우','태풍'].includes(k)){const m=k==='비'?1:2,L=k==='비'?4:7;b.fillStyle=k==='비'?'rgba(170,200,255,.5)':'rgba(190,210,255,.6)';for(let j=0;j<m;j++)for(const r of rain){const x=((r[0]*bw+T*(30+wd*160)*r[2]+j*37)%bw+bw)%bw,y=((r[1]*bh+T*280*r[2]+j*53)%bh);if(Math.abs(wd)>.6){b.fillRect(x|0,y|0,2,1);b.fillRect((x+wd)|0,(y+1)|0,2,1);b.fillRect((x+wd*2)|0,(y+2)|0,1,L-2)}else b.fillRect(x|0,y|0,1,L)}}
  if(k==='눈'||k==='폭설'){b.fillStyle='#fff';const m=k==='폭설'?2:1;for(let j=0;j<m;j++)for(const r of rain){b.fillRect(((r[0]*bw+Math.sin(T+r[1]*9)*8+T*wd*40+j*41)%bw+bw)%bw|0,((r[1]*bh+T*25*r[2]+j*61)%bh)|0,r[2]>1?2:1,r[2]>1?2:1)}}
  if(k==='태풍'){b.fillStyle='rgba(90,120,60,.8)';for(let i=0;i<24;i++){const x=((i*97+T*220*Math.sign(wd))%bw+bw)%bw,y=((i*61+Math.sin(T*3+i)*20+T*40)%bh);b.fillRect(x|0,y|0,2,1)}}
  if((SEAS()==='봄'||SEAS()==='가을')&&(k==='맑음'||k==='구름조금')){b.fillStyle=SEAS()==='봄'?'rgba(255,190,215,.9)':'rgba(230,140,50,.9)';for(let i=0;i<8;i++){const x=((i*131+T*(14+i%5))%bw),y=((i*89+T*(18+i%7))%bh);b.fillRect(x|0,y|0,2,1);b.fillRect((x+1)|0,(y+1)|0,1,1)}}
  if(k==='안개'){const [px,py]=[PL.x-vx0,PL.y-vy0],g=b.createRadialGradient(px,py,40,px,py,Math.max(bw,bh)*.55);g.addColorStop(0,'rgba(220,225,235,.05)');g.addColorStop(1,'rgba(220,225,235,.82)');b.fillStyle=g;b.fillRect(0,0,bw,bh)}
  if(k==='황사'){b.fillStyle='rgba(205,170,95,.26)';b.fillRect(0,0,bw,bh)}
  if(k==='폭염'){b.fillStyle='rgba(255,180,80,.08)';b.fillRect(0,0,bw,bh);b.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<8;i++){const y=((i*53+T*12)%bh)|0;b.fillRect(0,y,bw,1)}}
  if(w.bolt){const X=w.bolt.x-vx0,Y=w.bolt.y-vy0;b.strokeStyle=`rgba(230,240,255,${w.bolt.t*2.5})`;b.lineWidth=2;b.beginPath();let x=X+rnd(-20,20),y=Y-260;b.moveTo(x,y);while(y<Y){x+=rnd(-14,14);y+=rnd(14,30);b.lineTo(x,Math.min(y,Y))}b.stroke()}}
 drawGrade(bw,bh,night);
 drawDis(b,vx0,vy0,bw,bh);drawMiss(b,vx0,vy0,bw,bh);drawBikeRiders();drawBrawl();drawCoins();drawHot();drawCCTV();drawFlex();drawLook();drawCiv();drawDuty();drawCps();
 // night lights
 if(night>0){lx.globalCompositeOperation='source-over';lx.clearRect(0,0,bw,bh);lx.fillStyle=`rgba(4,8,30,${Math.min(.82,night*1.6)})`;lx.fillRect(0,0,bw,bh);lx.globalCompositeOperation='destination-out';
  const hole=(x,y,r,a)=>{x-=vx0;y-=vy0;if(x<-r||y<-r||x>bw+r||y>bh+r)return;const g=lx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');lx.fillStyle=g;lx.fillRect(x-r,y-r,2*r,2*r)};
  for(const l of LAMPS)hole(l[0],l[1],34,.75);
  for(const c of FS.cars){const fx=Math.sin(c.ang),fy=-Math.cos(c.ang);if(c.state==='parked'||c.state==='wreck')continue;if(JOS){if(c.kind==='police'||c.siren)hole(c.x,c.y,26,.7);continue}hole(c.x+fx*24,c.y+fy*24,16,.9);hole(c.x+fx*48,c.y+fy*48,24,.7)}
  if(!PL.car){const fx=Math.sin(PL.ang),fy=-Math.cos(PL.ang);hole(PL.x+fx*20,PL.y+fy*20,26,.8);hole(PL.x,PL.y,14,.6)}
  for(const o of allOfc()){const fx=Math.sin(o.ang),fy=-Math.cos(o.ang);hole(o.x+fx*16,o.y+fy*16,18,.65)}
  for(const h of FS.helis||[]){if(h.k==='pol'&&h.alt>.5){const tg=h.ref&&!h.ref.gone?h.ref:h;hole(tg.x,tg.y,40,1);hole(tg.x,tg.y,20,1)}hole(h.x,h.y,14,.6)}
  for(const f of FS.fires||[])if(f.lvl>0)hole(f.x,f.y-10,50*f.lvl,.9);
  for(const c of FS.cars)if(c.kind==='fire'||c.kind==='amb'){const fx=Math.sin(c.ang),fy=-Math.cos(c.ang);hole(c.x+fx*28,c.y+fy*28,18,.8)}
  if(FS.drone){const tg=FS.target&&FS.target.ref&&!FS.target.ref.gone?FS.target.ref:null;if(tg)hole(tg.x,tg.y,30,.85)}
  if(cp)hole(cp.axis==='v'?cp.road*BW+80:cp.pos,cp.axis==='v'?cp.pos:cp.road*BW+80,70,.9);
  hole(STN.x+96,STN.y+135,60,.8);
  for(const o of BLD)if(o.kind==='tower'){const a=T*.8+o.x;hole(o.x+8+Math.cos(a)*50,o.y+8-30+Math.sin(a)*40,26,.9)}
  b.drawImage(LC,0,0);
  b.globalCompositeOperation='lighter';
  {const na=Math.min(1,night*1.4);
   for(const l of LAMPS){const x=l[0]-vx0,y=l[1]-vy0;if(x<-50||y<-50||x>bw+50||y>bh+50)continue;const g=b.createRadialGradient(x,y,0,x,y,38);g.addColorStop(0,`rgba(255,190,110,${.32*na})`);g.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=g;b.fillRect(x-38,y-38,76,76)}
   for(const c of FS.cars){if(JOS||c.state==='parked'||c.state==='wreck'||c.dead)continue;const x=c.x-vx0,y=c.y-vy0;if(x<-90||y<-90||x>bw+90||y>bh+90)continue;const fx=Math.sin(c.ang),fy=-Math.cos(c.ang),px=-fy,py=fx,L=c.l||24;
    const hx=x+fx*L/2,hy=y+fy*L/2,ex=x+fx*(L/2+56),ey=y+fy*(L/2+56),g=b.createLinearGradient(hx,hy,ex,ey);g.addColorStop(0,`rgba(255,240,200,${.34*na})`);g.addColorStop(1,'rgba(255,240,200,0)');b.fillStyle=g;b.beginPath();b.moveTo(hx+px*4,hy+py*4);b.lineTo(ex+px*20,ey+py*20);b.lineTo(ex-px*20,ey-py*20);b.lineTo(hx-px*4,hy-py*4);b.closePath();b.fill();
    const tx=x-fx*L/2,ty=y-fy*L/2,tg=b.createRadialGradient(tx,ty,0,tx,ty,10);tg.addColorStop(0,`rgba(255,40,30,${.45*na})`);tg.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=tg;b.fillRect(tx-10,ty-10,20,20)}
   for(const o of BLD){if(o.kind==='house'||o.x>vx0+bw+40||o.x+o.w<vx0-40||o.y>vy0+bh+40||o.y+o.h<vy0-40)continue;const x=o.x-vx0+o.w/2,y=o.y-vy0+o.h+4,g=b.createRadialGradient(x,y,0,x,y,o.w*.6);g.addColorStop(0,`rgba(255,210,140,${.14*na})`);g.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=g;b.fillRect(x-o.w*.6,y-o.w*.6,o.w*1.2,o.w*1.2)}}
  for(const c of FS.cars){if(JOS||!((c.kind==='police'||c.kind==='amb'||c.kind==='tow'||c.kind==='fire'||c.kind==='rescue')&&c.siren))continue;const on=(T*8|0)%2,[x,y]=S2(c.x,c.y),g=b.createRadialGradient(x,y,0,x,y,40);g.addColorStop(0,on?'rgba(255,40,40,.5)':'rgba(40,80,255,.5)');g.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=g;b.fillRect(x-40,y-40,80,80)}
  b.globalCompositeOperation='source-over';
 }
 {const hr=(s.min||480)/60,dusk=hr>=16.5&&hr<19.5?Math.sin((hr-16.5)/3*Math.PI):hr>=5&&hr<7.5?Math.sin((hr-5)/2.5*Math.PI)*.7:0;if(dusk>0.02){b.fillStyle=hr>12?`rgba(255,120,40,${.16*dusk})`:`rgba(255,150,170,${.12*dusk})`;b.fillRect(0,0,bw,bh)}
  if(s.weather==='비'){b.fillStyle='rgba(40,70,110,.10)';b.fillRect(0,0,bw,bh);FS.spl=FS.spl||[];if(FS.spl.length<60)FS.spl.push({x:vx0+Math.random()*bw,y:vy0+Math.random()*bh,t:0});b.strokeStyle='rgba(200,225,255,.55)';b.lineWidth=.6;for(const q of FS.spl){q.t+=1/60;const r=q.t*14;b.globalAlpha=Math.max(0,1-q.t*2.5);b.beginPath();b.ellipse(q.x-vx0,q.y-vy0,r,r*.5,0,0,7);b.stroke()}b.globalAlpha=1;FS.spl=FS.spl.filter(q=>q.t<.4)}}
 if(!JOS)drawHelis(b,S2,T);
 ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(buf,0,0);
 if(FS.flash>0){ctx.fillStyle=`rgba(255,255,255,${FS.flash*4})`;ctx.fillRect(0,0,cv.width,cv.height)}
 if(FS.gasEye>0){FS.gasEye=Math.max(0,FS.gasEye-.006);const gg=ctx.createRadialGradient(cv.width/2,cv.height/2,cv.height*.15,cv.width/2,cv.height/2,cv.height*.7);gg.addColorStop(0,`rgba(230,235,210,${FS.gasEye*.15})`);gg.addColorStop(1,`rgba(160,40,40,${FS.gasEye*.45})`);ctx.fillStyle=gg;ctx.fillRect(0,0,cv.width,cv.height)}
 // overlay
 ctx.setTransform(DPR,0,0,DPR,0,0);
 const O=(x,y)=>[(x-vx0)*Z,(y-vy0)*Z];
 if(FS.bursts&&FS.bursts.length){ctx.save();ctx.globalCompositeOperation='lighter';for(const bu of FS.bursts){const [x,y]=O(bu.x,bu.y),r=bu.t*70*Z,a=Math.max(0,1-bu.t/1.6);ctx.fillStyle=bu.c;ctx.globalAlpha=a;for(let i=0;i<bu.n;i++){const an=i/bu.n*6.283,px=x+Math.cos(an)*r,py=y+Math.sin(an)*r+bu.t*bu.t*14;ctx.fillRect(px-2,py-2,4,4);ctx.fillRect(px-Math.cos(an)*8-1,py-Math.sin(an)*8-1,2,2)}if(bu.t<.15){ctx.globalAlpha=1-bu.t/.15;ctx.fillRect(x-6,y-6,12,12)}}ctx.restore()}
 const lab=(x,y,t,bg,fg)=>{ctx.font='13px "Do Hyeon","Noto Sans KR",sans-serif';const w=ctx.measureText(t).width+10;ctx.fillStyle=bg;ctx.fillRect(Math.round(x-w/2),Math.round(y-9),Math.round(w),18);ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,Math.round(x),Math.round(y+1))};
 for(const c of FS.cars){const [x,y]=O(c.x,c.y);if(x<-30||y<-30||x>W+30||y>H+30)continue;
  if(c.state==='check')lab(x,y-26,c.crewOn?'단속조 측정 중':'측정 대기','#f5c518','#1b1400');if(c.state==='pulled')lab(x,y-26,'검문 대기','#f5c518','#1b1400');if(c.state==='caught')lab(x,y-26,'체포 가능','#ef5350','#fff');if(c===FS.suspect&&c.state!=='caught')lab(x,y-26,c.state==='flee'?'도주 중':'수배 차량','#ef5350','#fff');if(c.state==='impound')lab(x,y-26,'견인 대기','#555','#fff');
  if(c.state==='drive'&&c.viol)lab(x,y-26,'신호위반','#f08a24','#fff');
  else if(c.state==='drive'&&c.speeder&&c.spd*M2KM>70&&Math.hypot(c.x-PL.x,c.y-PL.y)<190){const k=Math.round(c.spd*M2KM);c.seenSpd=Math.max(c.seenSpd||0,k);lab(x,y-26,`과속 ${k}km/h`,'#f08a24','#fff')}
  if(c.state==='block'&&c.kind==='police')lab(x,y-26,'도로 봉쇄','#2f5bb7','#fff');{const o=(FS.squad||[])[0];if(o&&!o.in&&c===FS.cars[0]){const [a,q]=O(o.x,o.y);lab(a,q-21*Z,['crime','cid'].includes(F0().post)?'부팀장':'파트너','#2f5bb7','#fff')}}if(c.state==='unit'||c.state==='escort'||c.state==='sup'||c.state==='disp'||(c.ambP&&Math.hypot(c.x-PL.x,c.y-PL.y)<260))lab(x,y-26,c.call+(c.state==='disp'&&c.arr?' 처리 중':''),'#2f5bb7','#fff');if(c.kind==='amb')lab(x,y-26,'119','#e03030','#fff');if(c.kind==='tow')lab(x,y-26,'견인','#e8b020','#1b1400')}
 for(const h of FS.helis||[]){if(h.alt<.3)continue;const [x,y]=O(h.x,h.y);lab(x,y-30,h.k==='pol'?'하늘 1호':'닥터헬기',h.k==='pol'?'#2f5bb7':'#e23b3b','#fff')}
 for(const c of FS.cars){if(c.state==='svc'){const [x,y]=O(c.x,c.y);lab(x,y-26,c.kind==='fire'?'119 펌프차':'119 구급차','#e23b3b','#fff')}if(c.state==='xfer'&&!c.dead){const [x,y]=O(c.x,c.y);lab(x,y-26,'법무부 호송차','#2f4a3a','#fff')}}
 {const [x,y]=O(JAIL.x,JAIL.y-110);lab(x,y,dname('jail'),'#3a3f4a','#fff')}
 {const g=GANG();if(g.ready||FS.raid){const [hx,hy]=ghqPos(),[x,y]=O(hx,hy-70);lab(x,y,FS.raid?'소탕 작전 중':'흑룡파 사무실 (영장 발부)','#1a1a1f','#f5c518')}}
 for(const c of FS.calls){if(c.type==='bolo')continue;const [x,y]=O(c.x,c.y);lab(x,y-30,M.CT[c.type].n,c.maj?'#e53935':'#f5c518',c.maj?'#fff':'#1b1400');const m=c.maj;if(m&&m.sus&&!m.sus.gone&&(m.sus.kind!=='thief'||m.sus.run||m.sus.state==='caught'||FS.target&&FS.target.ref===m.sus)){const [a,q]=O(m.sus.x,m.sus.y);lab(a,q-16,m.sus.state==='caught'?'제압됨':'용의자','#e53935','#fff')}if(m&&m.kcsi&&!m.kcsi.done){lab(x,y+30,`감식 중 ${Math.min(99,Math.round(m.kcsi.t/18*100))}%`,'#f2f2f2','#1b1d22')}}
 if(FS.fest){const f=FS.fest;if(f.state==='call'){const [x,y]=O(f.x,f.y);lab(x,y,'불꽃축제 안전관리','#b06aff','#fff')}else if(f.state==='active'){f.roads.forEach((r,i)=>{if(!f.closed[i]){const [x,y]=O(r[0],r[1]);lab(x,y-14,'통제 필요','#f08a24','#fff')}});const [hx,hy]=O(f.hx,f.hy);lab(hx,hy-20,`인파 밀집 ${Math.round(f.hot)}%`,f.hot>70?'#ef5350':'#f5c518',f.hot>70?'#fff':'#1b1400');if(f.kid&&!f.kidOk){const [kx,ky]=O(f.kid.x,f.kid.y);lab(kx,ky-20*Z,'미아','#f5c518','#1b1400')}}}
 if(FS.rally){const r=FS.rally;if(r.state==='call'){const [x,y]=O(r.x,r.y);lab(x,y,r.lawful?'집회 (신고)':'미신고 집회','#e0574f','#fff')}else if(r.state==='active'){const [x,y]=O(r.x,r.lawful?r.by*BW+238:r.by*BW+178);lab(x,y-12,r.topic.split(' (')[0],'#f4f0e6','#a02020');r.lp.forEach((q,i)=>{if(!r.line[i]){const [a,c]=O(q[0],q[1]);lab(a,c-12,'질서유지선','#f08a24','#fff')}});if(r.leader&&!r.leader.gone){const [a,c]=O(r.leader.x,r.leader.y);lab(a,c-20*Z,'주최자','#f5c518','#1b1400')}for(const p of FS.peds)if(p.violent&&!p.gone){const [a,c]=O(p.x,p.y);lab(a,c-21*Z,p.ev?'채증 완료':'폭력 행위','#ef5350','#fff')}}}
 if(FS.plow){const [x,y]=O(FS.plow.car.x,FS.plow.car.y);lab(x,y-28,`제설차 호위 ${Math.round(FS.plow.t)}/35초`,'#e8b020','#1b1400')}
 if(cp){const [x,y]=cp.axis==='v'?O(cp.road*BW-15,cp.pos):O(cp.pos,cp.road*BW-15);lab(x,y-22,'음주단속','#ef5350','#fff')}
 if(!PL.car&&FS.mumuOn){const [x,y]=O(MU.x,MU.y);lab(x,y-17*Z,'무무','#fff','#d0446a')}
 if(inStation(PL.x,PL.y)||1){const [x,y]=O(STN.x+96,STN.y-4);if(x>-60&&y>-60&&x<W+60&&y<H+60)lab(x,y,'무무 경찰서','#203f8f','#f5c518')}
 const tg=FS.custody?{x:STN.x+96,y:STN.y+150}:FS.suspect&&FS.suspect.state!=='caught'?FS.suspect:FS.rally&&FS.rally.state==='call'?FS.rally:FS.fest&&FS.fest.state==='call'?FS.fest:FS.plow?FS.plow.car:FS.target;
 if(tg){const [x,y]=O(tg.x,tg.y);const m=40;if(x<m||y<m+60||x>W-m||y>H-m-130){const cx=W/2,cy=H/2,a=Math.atan2(y-cy,x-cx),r=Math.min(W/2-36,H/2-110);const ax=cx+Math.cos(a)*r,ay=cy+Math.sin(a)*r;
  ctx.save();ctx.translate(ax,ay);ctx.rotate(a);ctx.fillStyle=FS.suspect&&tg===FS.suspect?'#ef5350':'#f5c518';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-8,-10);ctx.lineTo(-8,10);ctx.closePath();ctx.fill();ctx.restore();
  lab(ax,ay+20,Math.round(Math.hypot(tg.x-PL.x,tg.y-PL.y)*PX2M)+'m','rgba(8,12,30,.85)','#fff')}}
}
function minimap(){
 const c=$('fmm'),x=c.getContext('2d');x.imageSmoothingEnabled=false;const span=48,s=c.width/span,tx=PL.x/16-span/2,ty=PL.y/16-span/2;
 x.fillStyle='#10162e';x.fillRect(0,0,c.width,c.height);x.drawImage(MMc,tx,ty,span,span,0,0,c.width,c.height);
 const dot=(wx,wy,col,r)=>{const px=(wx/16-tx)*s,py=(wy/16-ty)*s;x.fillStyle=col;x.fillRect(Math.round(clamp(px,2,c.width-2)-r),Math.round(clamp(py,2,c.height-2)-r),r*2,r*2)};
 dot(STN.x+96,STN.y+96,'#4a7fe6',3);
 for(const k of FS.calls)if(k.type!=='bolo')dot(k.x,k.y,'#f5c518',2);for(const f of FS.flex||[])if(!f.ok)dot(f.x,f.y,'#4696ff',3);for(const h of FS.hot||[])dot(h.x,h.y,h.type==='fug'?'#ff3b3b':'#ff9f1a',3);if(FS.mi)dot(FS.mi.x,FS.mi.y,'#c86bff',3);
 if(FS.suspect)dot(FS.suspect.x,FS.suspect.y,(FS.t*4|0)%2?'#ef5350':'#fff',2);
 for(const u of FS.cars)if(u.kind==='police'&&u!==PL.car&&u.state!=='parked')dot(u.x,u.y,'#6aa0ff',1.5);
 if(FS.cp)dot(FS.cp.axis==='v'?FS.cp.road*BW+80:FS.cp.pos,FS.cp.axis==='v'?FS.cp.pos:FS.cp.road*BW+80,'#f07a24',2);
 if(FS.waypoint)dot(FS.waypoint.x,FS.waypoint.y,'#4ab0d9',2);
 if(FS.fest)dot(FS.fest.x,FS.fest.y,'#b06aff',3);if(FS.rally)dot(FS.rally.x,FS.rally.y,'#e0574f',3);if(FS.plow)dot(FS.plow.car.x,FS.plow.car.y,'#e8b020',2);
 x.fillStyle='#fff';x.save();x.translate(c.width/2,c.height/2);x.rotate(PL.car?PL.car.ang:PL.ang);x.beginPath();x.moveTo(0,-5);x.lineTo(4,4);x.lineTo(-4,4);x.closePath();x.fill();x.restore();
}
function bigMap(){
 show(`<h3 class="dh">도시 지도</h3><p class="mut">원하는 곳을 누르면 GPS 목적지로 지정돼요. 노란 점 = 신고, 빨강 = 수배 차량, 주황 = 음주단속 지점.</p><canvas id="fbig" width="348" height="348" style="width:100%;image-rendering:pixelated;border-radius:6px;touch-action:none"></canvas><div class="row">${opt('wp-stn','🏢 경찰서')}${window.__INST&&window.__INST.acad?opt('wp-acad','🏫 경찰교육원'):''}${window.__INST&&window.__INST.hosp?opt('wp-hosp','🏥 경찰병원'):''}</div><div class="row">${opt('wpclear','목적지 해제')}${opt('close','닫기')}</div>`);
 FS.proc={kind:'map'};
 const c=$('fbig'),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(MMc,0,0,348,348);const s=348/MPX;
 x.font='bold 11px "Noto Sans KR",sans-serif';x.textAlign='center';
 for(let by=0;by<NB;by++)for(let bx=0;bx<NB;bx++){const k=DMAP[by][bx];if((bx+by)%2&&k!=='X')continue;x.fillStyle='rgba(8,12,30,.65)';const t=dname(DK[k]);const w=x.measureText(t).width+6;x.fillRect((bx*BW+304)*s-w/2,(by*BW+304)*s-8,w,15);x.fillStyle=k==='X'?'#f5c518':'#fff';x.fillText(t,(bx*BW+304)*s,(by*BW+304)*s+3)}
 const dot=(wx,wy,col,r)=>{x.fillStyle=col;x.fillRect(wx*s-r,wy*s-r,r*2,r*2)};
 for(const k of FS.calls)if(k.type!=='bolo')dot(k.x,k.y,'#f5c518',4);if(FS.suspect)dot(FS.suspect.x,FS.suspect.y,'#ef5350',4);if(FS.waypoint)dot(FS.waypoint.x,FS.waypoint.y,'#4ab0d9',4);
 if(FS.cp)dot(FS.cp.axis==='v'?FS.cp.road*BW+80:FS.cp.pos,FS.cp.axis==='v'?FS.cp.pos:FS.cp.road*BW+80,'#f07a24',4);for(const c of FS.cps||[]){const [x,y]=cpCenter(c);dot(x,y,'#f0b424',4)}
 dot(PL.x,PL.y,'#fff',4);{const I=window.__INST;x.font='16px sans-serif';if(I&&I.acad)x.fillText('🏫',I.acad.position.x*s,I.acad.position.z*s+6);if(I&&I.hosp)x.fillText('🏥',I.hosp.position.x*s,I.hosp.position.z*s+6)}
 c.addEventListener('click',e=>{const r=c.getBoundingClientRect(),wx=(e.clientX-r.left)/r.width*MPX,wy=(e.clientY-r.top)/r.height*MPX;FS.waypoint={x:wx,y:wy,label:'목적지'};FS.target=FS.waypoint;FS.proc=null;M.RT.lock=false;M.closeModal();if(apGo(wx,wy))ftoast(`${dname(distAt(wx,wy))}(으)로 ${PL.car?'자동 운전':'이동'} 시작`)});
}
function cmdPanel(){const r=prank(),A=AS(),f=F0(),nx=PTH[r+1],od=(FS.order&&FS.order.k)||'follow';
 const f9=F0(),bar=r<10?clamp(Math.round((1-(f9.next-FS.score)/GAP[r])*100),0,100):100;
 const ord=(k,t,sub,need)=>r>=need?opt('o-'+k,(od===k?'● ':'')+t,sub):`<div class="clue mut">🔒 ${t} — ${PRANK[need]}부터</div>`;
 const calls=FS.calls.filter(c=>c.type!=='bolo');
 const canEx=r<5&&FS.score>=f.next-GAP[r]*.5&&f.examDay!==S().day;
 show(`<h3 class="dh">지휘 · ${PRANK[r]}</h3><p class="mut">${KAR()>=0?'😇':'😈'} 청렴도 <b>${KAR()}</b> · ${ktitle()}</p><p class="mut">${ptitle()} · ${POSTS[f.post].g} ${postN(f.post)} · ${{exam:'순경 공채',univ:'경찰대학',cadet:'간부후보생'}[f.entry]||''} · 평가 ${fmt(FS.score)}${r<10?` · 다음 심사 승진까지 ${fmt(Math.max(0,f.next-FS.score))}`:' · 최고 계급'}</p><div class="bars"><span>승진</span><b>${bar}%</b><span></span></div>
 <div class="lst">${canEx?opt('exam',`승진 시험 응시 → ${PRANK[r+1]}`,'경찰 실무·법령 3문제, 2문제 이상 합격 (하루 1회)'):r<5?`<div class="clue mut">승진 시험: 다음 심사 기준의 50%를 채우면 응시 가능</div>`:''}${opt('posts','보직 변경',`현재 ${postN(f.post)}`)}</div><p class="mut">승진 방법: 심사 승진(평가 누적) · 시험 승진 · 특별 승진(살인범 등 강력범 검거, 경정까지)</p>
 <div class="lst">${opt('dutyp',(AD.on?'■ 자동 근무 해제':'▶ 자동 근무 시작'),'무무 1호가 스스로 순찰·신고 출동·추격·검문·체포·호송·음주단속까지 수행 (자동 처리는 평가 80%)')}</div><p><b>지휘 가능 인원</b> · 동행 ${A.squad}명 · 호위 순찰차 ${A.escort}대 · 단속조 ${A.crew}명 · 지원 ${A.sup}대</p>
 <p><b>분대 명령</b></p><div class="lst">${ord('follow','나를 따르라 (동행)','기본 대형으로 뒤따라 순찰',0)}${ord('hold','현 위치 경계','지금 위치에 원형으로 경계 배치',3)}${ord('search','주변 수색 · 불심검문','반경 150m 수색, 수상한 사람을 찾아 추격',3)}${ord('traffic','교차로 교통 통제','가까운 교차로 네 모서리 배치, 차량 서행',3)}</div>
 <p><b>신고 지휘 출동</b> ${r>=6?`· 출동 중 ${cmdUnits().length}/${CAPS.sup[r]}`:''}</p><div class="lst">${r<6?`<div class="clue mut">🔒 ${PRANK[6]}(경찰서장)부터 — 직접 가지 않고 순찰차를 보내 신고를 처리</div>`:(calls.map(c=>c.disp?`<div class="clue">${M.CT[c.type].n} · ${esc(c.disp.call)} ${c.disp.arr?'처리 중':'출동 중'}</div>`:opt('d'+c.id,`${M.CT[c.type].n} · ${dname(c.dist)}`,'순찰차를 보내 자동 처리')).join('')||'<p class="mut">대기 중인 신고 없음</p>')+opt('acmd',(A.cmd?'☑':'☐')+' 신고 자동 배정','새 신고마다 가용 순찰차를 자동 출동')}
 ${opt('unit','🚓 전문 부서 출동 지시',`형사·마약수사대·과학수사대·교통조사·여성청소년·사이버 — 출동 중 ${(FS.units||[]).filter(u=>!u.done).length}팀`)}${opt('cctv','📹 CCTV 통합관제센터','시내 전 구역 CCTV — 도주자 추적·수배자 얼굴인식')}${opt('board','📋 사건·수배 현황판',`문제 장소 ${(FS.hot||[]).length} · 수배 ${(FS.wanted||[]).length} · 판결 ${(FS.news||[]).length}`)}${opt('duty',FS.duty?`🗂 자율 업무 — ${DUTY[FS.duty.k].n} 진행 중`:'🗂 자율 업무 선택 (12종)','통학로 교통지도·방범 진단·독거노인 안부·학교폭력 예방 등')}${opt('mi',FS.mi?`🗂 중요사건 수사 현황 — ${MIT[FS.mi.type].n}`:'🗂 중요사건 수사 착수 (첩보 요청)','불법 유흥업소·인신매매 — 잠복·탐문→영장→단속→구조')}${opt('swat',FS.swatC&&FS.swatC.state==='sup'?'🛡 경찰특공대 현장 작전 중':'🛡 경찰특공대 지원 요청','무장·집단 난동·대응 불가 시 특공대원 6명이 전술차량으로 출동합니다')}${opt('bike',(FS.bikes||[]).length?`🏍 바이크 순찰대 복귀 (${FS.bikes.length}대 운영 중 · 단속 ${FS.bikeTk||0}건)`:`🏍 바이크 순찰대 출동 (${bikeCap()}대)`,'교통 체증 속에서도 빠르게 — 관내 순찰, 과속·신호위반 단속, 도주 차량 추격 합류')}${opt('sup',`무전 지원 요청 (순찰차 ${A.sup}대)`,'가까운 순찰차가 사이렌을 켜고 달려와 경찰관 2명씩 하차')}${(FS.supC||[]).length?opt('supret','지원 인력 복귀'):''}${opt('auto','자동화 설정')}${opt('close','닫기')}</div>
 <p class="mut">계급: ${PRANK.map((n,i)=>i===r?`<b>${n}</b>`:n).join(' › ')}</p>`);FS.proc={kind:'cmd'}}
function autoPanel(){const a=S().set.auto=Object.assign({},AUTO_D,S().set.auto||{}),r=prank();
 const row=(k,t,u)=>`<div class="row" style="align-items:center;gap:6px"><span style="flex:1">${t} <b>${Math.min(a[k],capOf(k,r))}</b>${u} <small class="mut">(최대 ${capOf(k,r)})</small></span><button class="btn" data-a="fx" data-v="a-${k}">－</button><button class="btn" data-a="fx" data-v="a+${k}">＋</button></div>`;
 const tg=(k,t,sub)=>opt('t-'+k,(a[k]?'☑ ':'☐ ')+t,sub);
 show(`<h3 class="dh">경찰 자동화</h3><p class="mut">계급이 오를수록 지휘할 수 있는 인원이 늘어납니다. 현재 ${PRANK[r]}.</p>
 ${row('squad','동행 경찰관','명')}${row('escort','호위 순찰차','대')}${row('crew','음주단속조','명')}${row('sup','무전 지원 순찰차','대')}
 <div class="lst">${tg('cp','단속조 자동 측정','멈춘 차량을 단속조가 감지→입 헹굼→측정→처분까지 처리')}${tg('arrest','동행 경찰관 추격·체포','도보 도주자를 쫓아 제압하고 수갑까지')}${tg('backup','도주 차량 자동 지원','차량 도주 시 지원 순찰차 자동 출동')}${tg('chat','자동 무전 보고','부대원 보고를 무전 음성으로')}<p><b>자동 근무 범위</b> (무무 1호 AI)</p>${tg('adDrug','마약 잠복·현행범 검거','첩보가 오면 잠복 거리 유지 → 거래 순간 체포 → 압수·검사')}${tg('adGang','조폭 소탕 작전 지휘','영장 발부 시 포위 → 영장 제시 진입 → 검거·압수')}${tg('adPark','불법주차 단속','순찰 중 인도 주차 차량 계도·스티커')}${tg('adStop','순찰 중 불심검문','수상한 행인에게 동의 받고 신원 확인')}${tg('adHot','범죄 다발 지역 우선 순찰','치안 지수가 낮은 구역부터 순찰')}${tg('adBoard','출동 시 자동 탑승','멀리 가야 하면 순찰차를 찾아 타거나 예비 차량 배차')}${opt('cmdp','지휘 화면으로')}${opt('close','닫기')}</div>`);FS.proc={kind:'auto'}}
function radioPanel(){
 const L=FS.calls.map(c=>{const n=c.type==='bolo'?`수배 차량 ${c.car?c.car.plate:''}`:M.CT[c.type].n;const d=Math.round(Math.hypot(c.x-PL.x,c.y-PL.y)*PX2M);return opt('go'+c.id,`${n} · ${dname(c.type==='bolo'?distAt(c.x,c.y):c.dist)}`,`${d}m${c.type!=='bolo'?' · 남은 '+M.tm(c.left):''} — 눌러서 GPS 지정`)}).join('');
 const f=S().field,du=f.dui;
 show(`<h3 class="dh">무전</h3><div class="lst">${L||'<p class="mut">대기 중인 신고가 없습니다. 자유롭게 순찰하세요.</p>'}</div>
 <p><b>최근 무전</b></p>${FS.msg.slice(0,4).map(m=>`<div class="clue">${esc(m)}</div>`).join('')||'<p class="mut">-</p>'}
 <p><b>현장 실적</b> · 평가 ${fmt(FS.score)} · 신고 처리 ${f.calls} · 체포 ${f.arrests} · 송치 ${f.sent||0}</p><p class="mut">음주단속 측정 ${du.checked||0} · 정지 ${du.susp||0} · 취소 ${du.rev||0} · 측정거부 ${du.ref||0} · 놓침 ${du.miss||0}</p>
 <p><b>사운드</b></p><label class="cd">배경음악 <input type="range" min="0" max="1" step=".05" id="vM" value="${S().set.music}"></label><label class="cd">효과음 (엔진·사이렌) <input type="range" min="0" max="1" step=".05" id="vS" value="${S().set.sfx}"></label><label class="cd">환경음 (도시·빗소리) <input type="range" min="0" max="1" step=".05" id="vB" value="${S().set.amb??.5}"></label><label class="pick"><input type="checkbox" id="vT" ${S().set.tts!==false?'checked':''}> 무전 교신 음성 읽기</label><label class="pick"><input type="checkbox" data-a="fbtn" data-v="joy" ${S().set.joy!==false?'checked':''}> 조이스틱 표시 (끄면 화면 터치로만 이동)</label><div class="row"><a class="btn" href="index.html" data-a="golang">한국어</a><a class="btn" href="en.html" data-a="golang">English</a></div>
 <div class="lst">${FS.suspect&&FS.suspect.state==='flee'&&FS.cars.filter(c=>c.state==='unit').length<2?opt('unit','순찰차 지원 요청','동료 순찰차가 도주 차량을 쫓아 들이받습니다'):''}${FS.suspect&&FS.suspect.state==='flee'?opt('block','도로 봉쇄 요청','지원 순찰차가 도주 차량 앞을 막습니다'+(FS.t<(FS.blockCd||0)?` · ${Math.ceil(FS.blockCd-FS.t)}초 후 가능`:'')):''}${FS.rally?'':opt('rally','집회 현장 지원 자원','신고 집회 질서 유지 또는 미신고 집회 대응 (낮 1~5시에도 자동 발생)')}${FS.fest?'':opt('fest','행사 안전관리 지원 자원','관광지·공원 불꽃축제 (밤 7시 반에도 자동 발생)')}${opt('sup',`지원 요청 (순찰차 ${AS().sup}대 출동)`,'현 위치로 순찰차가 출동해 경찰관이 하차·배치됩니다')}${(FS.supC||[]).length?opt('supret','지원 인력 복귀'):''}${FS.calls.some(c=>c.maj)?'':opt('mjlist','강력 사건 자원 출동','살인·강도·가정폭력·폭행·방화·스토킹·마약·뺑소니')}${opt('daily','📋 오늘의 지시 · 훈장 · 장비')}${opt('ctry',`근무 국가: ${CTRY()==='us'?'🇺🇸 미국':'🇰🇷 대한민국'}`,'바꾸기 — 계급·법규·무전 용어·도색')}${opt('rlang',`무전 언어: ${{ko:'한국어',en:'English',auto:'자동'}[S().set.rlang||'auto']} (${RL()==='en'?'English':'한국어'})`,'누를 때마다 한국어 → English → 자동')}${opt('trgo','🎯 경찰 훈련소로 이동','사격·제압·체포 절차·무력 사용 판단 훈련')}${opt('veh','🚓 차량 배정 (차종 선택)','순찰차·SUV·오토바이·암행·기동대 버스·과학수사 차량')}${prank()>=3&&!(FS.helis||[]).some(h=>h.k==='pol')?opt('heli','🚁 경찰 헬기 지원 요청','하늘 1호 — 상공 추적·야간 탐조등 (경위 이상)'):''}${GR('drone')?opt('drone','🚁 드론 띄우기','숨은 용의자·수배 차량 탐색'):''}${opt('cmdp','지휘 · 계급 · 자동화')}${opt('shift','근무 시간 바꾸기 (주간·야간)')}${opt('close','닫기')}</div>`);FS.proc={kind:'radio'};
}
function shiftPanel(){show(`<h3 class="dh">근무 교대</h3><p>음주 운전은 밤 10시~새벽 4시, 유흥가 주변에서 많이 적발됩니다.</p><div class="lst">${opt('sh9','주간 근무 (09:00)')}${opt('sh21','야간 근무 (21:00)')}${opt('sh0','심야 근무 (00:30)')}${opt('close','지금 시각 그대로')}</div>`);FS.proc={kind:'shift'}}

/* ================= UI ================= */
function ftoast(m,k){m=usx(m,UIL);const d=document.createElement('div');d.className='toast '+(k||'');d.textContent=m;const t=$('ftoasts');t.appendChild(d);while(t.children.length>2)t.firstChild.remove();setTimeout(()=>d.remove(),3000)}
const css=document.createElement('style');css.textContent=`
#field{position:fixed;inset:0;z-index:15;background:#10162e;overflow:hidden;touch-action:none}
#field[hidden]{display:none}
#field canvas.main{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
#fhud{position:absolute;left:0;right:0;top:0;display:flex;flex-wrap:wrap;gap:5px;align-items:center;padding:calc(6px + env(safe-area-inset-top)) 8px 6px;background:rgba(10,16,36,.86);border-bottom:2px solid #070b1a}
#fhud .chip{min-height:30px;font-size:16px}
#fmis{cursor:pointer;pointer-events:auto!important;position:absolute;left:8px;top:calc(96px + env(safe-area-inset-top));max-width:min(56%,260px);background:rgba(10,16,36,.9);border:2px solid var(--ln);border-left:5px solid var(--y);border-radius:6px;padding:6px 9px;font-size:13px;pointer-events:none}
#fmis b{font-family:'Do Hyeon';font-size:16px;font-weight:400;display:block}
#fmm{position:absolute;right:8px;top:calc(96px + env(safe-area-inset-top));width:112px;height:112px;border:2px solid var(--ln);border-radius:8px;image-rendering:pixelated;background:#10162e}
#fdist{position:absolute;left:50%;top:150px;transform:translate(-50%,0);font-size:17px;background:rgba(8,12,24,.6);padding:3px 12px;border-radius:12px;color:#fff;text-shadow:0 2px 0 #000,0 0 12px #000;pointer-events:none;transition:opacity .4s}
#fzm{position:absolute;right:8px;top:calc(214px + env(safe-area-inset-top));display:flex;gap:4px}#fzm button{width:54px;height:36px;border-radius:8px;border:2px solid var(--ln);background:rgba(10,16,36,.9);color:#fff;font-size:20px}
#field.inside #fmm,#field.inside #fdist,#field.inside #fmis{display:none!important}#field.inside #fzm{top:calc(140px + env(safe-area-inset-top))}
#ftr{position:absolute;inset:0;z-index:60;background:#111;display:flex;flex-direction:column;align-items:center}#ftr[hidden]{display:none}#ftrc{width:100%;height:100%;object-fit:contain;touch-action:none;background:#111}#ftrh{position:absolute;top:calc(8px + env(safe-area-inset-top));left:8px;right:8px;background:rgba(10,14,24,.85);color:#fff;border-radius:10px;padding:8px 10px;font-size:14px;font-family:'Do Hyeon',sans-serif}#ftrx{position:absolute;right:10px;bottom:calc(12px + env(safe-area-inset-bottom));padding:10px 14px;border-radius:10px;border:2px solid #555;background:#222;color:#fff;font-family:'Do Hyeon'}#ftrr{position:absolute;left:10px;bottom:calc(12px + env(safe-area-inset-bottom));padding:14px 22px;border-radius:12px;border:2px solid #f5c518;background:#2a2a14;color:#f5c518;font-family:'Do Hyeon';font-size:18px}#ftrr[hidden]{display:none}#ftrb{position:absolute;left:12px;right:12px;top:calc(60px + env(safe-area-inset-top));display:flex;flex-direction:column;gap:8px;max-height:75%;overflow:auto}#ftrb button{padding:12px;border-radius:10px;border:2px solid #3a4a6a;background:#1f2a44;color:#fff;font-size:15px;text-align:left;font-family:'Do Hyeon',sans-serif}#ftrb button:disabled{opacity:.5;border-color:#3ccf6a}#ftrb button.bad{border-color:#e33;background:#4a1f1f}.trq{background:rgba(255,255,255,.06);border-radius:10px;padding:10px;color:#fff;font-size:15px;line-height:1.5}
#fjoy{position:absolute;left:18px;bottom:calc(34px + env(safe-area-inset-bottom));width:128px;height:128px;border-radius:50%;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.25);touch-action:none}
#fknob{position:absolute;left:39px;top:39px;width:50px;height:50px;border-radius:50%;background:rgba(245,197,24,.75);border:2px solid #b8920c;pointer-events:none}
#fCase{position:absolute;left:8px;right:8px;bottom:calc(250px + env(safe-area-inset-bottom));max-height:44vh;overflow:auto;background:rgba(10,16,34,.93);border:1px solid #3a5a9a;border-radius:12px;padding:7px;z-index:8;color:#eef;font-size:12px;box-shadow:0 4px 18px rgba(0,0,0,.45)}#fCase .rtHd{display:flex;align-items:center;gap:6px;font-size:13px;margin-bottom:3px}#fCase .rtHd b{flex:1}#fCase .rtX{background:#2a3350;color:#fff;border:0;border-radius:8px;padding:3px 9px;font-weight:700}#fCase .rtSub{opacity:.75;font-size:11px;margin-bottom:3px}#fCase .rtSay{background:#1c2748;border-radius:8px;padding:4px 7px;margin:3px 0;font-size:12px}#fCase .rtSay b{color:#ffd23a;margin-right:4px}#fCase .rtInfo{font-size:11.5px;opacity:.92;margin:3px 0}#fCase .rtInfo p{margin:2px 0}#fCase .rtBtns{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:5px}#fCase .rtBtns button{text-align:left;font-size:12px;line-height:1.2;padding:7px 8px;border-radius:9px;border:1px solid #3a5a9a;background:linear-gradient(#26407a,#152448);color:#fff;font-weight:700}#fCase .rtBtns button small{display:block;font-weight:400;opacity:.72;font-size:10.5px;margin-top:2px}#fCase .rtBtns button.rtC{background:#2a2f3e;border-color:#444}#fRts{position:absolute;left:8px;right:8px;bottom:calc(250px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(7,1fr);gap:4px;z-index:6}#fRts button{font-size:10.5px;line-height:1.15;padding:6px 1px;border-radius:9px;border:1px solid #2a6a8a;background:linear-gradient(#1f3a5a,#0f1f36);color:#eef;font-weight:700}#fRts button.on{background:linear-gradient(#3ad07a,#1a8a4a);color:#062}#fSq{position:absolute;left:8px;right:8px;bottom:calc(250px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(5,1fr);gap:5px;z-index:6}#fSq button{font-size:11px;line-height:1.15;padding:6px 2px;border-radius:9px;border:1px solid #2a6a4a;background:linear-gradient(#1f4a3a,#0f2a20);color:#eef;font-weight:700}#fSq button.on{background:linear-gradient(#3ad07a,#1a8a4a);color:#062}
#fRiot{position:absolute;left:8px;right:8px;bottom:calc(250px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(6,1fr);gap:4px;z-index:6}#fRiot button{font-size:11px;line-height:1.15;padding:6px 2px;border-radius:9px;border:1px solid #3a4a7a;background:linear-gradient(#24305a,#141b36);color:#eef;font-weight:700}#fRiot button.on{background:linear-gradient(#e0a020,#a06a10);color:#111}
#fbtns{position:absolute;right:10px;bottom:calc(30px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(4,52px);gap:6px}
#fbtns button{min-height:48px;background:rgba(10,16,36,.9);border:2px solid var(--ln);border-radius:10px;font-family:'Do Hyeon';font-size:15px;line-height:1.1;padding:2px}
#fbtns button.on{background:#7a1c1c;border-color:var(--r)}
#fAct{grid-column:1/4;background:var(--y)!important;color:#1b1400;border-color:#b8920c!important;font-size:19px!important}
#fAct[hidden]{display:none}
#ftoasts{position:absolute;left:50%;bottom:calc(172px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;flex-direction:column;gap:6px;align-items:center;width:min(92%,420px);pointer-events:none}
#ftoasts .toast{font-size:12.5px;padding:5px 10px;background:rgba(8,12,30,.82);border-width:1.5px;line-height:1.3}
#fAP{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(178px + env(safe-area-inset-bottom));background:#4ab0d9;color:#06213a;border-radius:20px;padding:8px 16px;min-height:40px;font-family:'Do Hyeon';font-size:16px;border:2px solid #2a7fa8}
#fAP[hidden]{display:none}
#fAD{position:absolute;left:10px;right:10px;margin:auto;max-width:330px;top:calc(214px + env(safe-area-inset-top));background:rgba(20,60,30,.92);color:#cfffd8;border:2px solid #3ccf6a;border-radius:12px;padding:6px 12px;font-family:'Do Hyeon';font-size:15px;text-align:left}
#fAD[hidden]{display:none}
#fbtns button.duty{background:#1d5a2c;border-color:#3ccf6a}
#fver{position:absolute;left:0;right:0;bottom:0;font-size:13px;color:#8d97bd;text-align:center;padding:2px 6px env(safe-area-inset-bottom);background:rgba(7,11,26,.8)}
#femo{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%) scale(.3);opacity:0;pointer-events:none;z-index:30;display:flex;flex-direction:column;align-items:center;gap:2px;transition:opacity .2s}#femo b{font-size:42px;line-height:1;filter:drop-shadow(0 3px 0 rgba(0,0,0,.35));background:#fff;border-radius:50%;padding:8px 10px;box-shadow:0 0 0 3px #f5c518}#femo span{font:16px 'Do Hyeon',sans-serif;background:#1d2a55;color:#ffe98a;border-radius:999px;padding:2px 10px;border:2px solid #f5c518}#femo.on{opacity:1;animation:femoP .5s cubic-bezier(.3,1.6,.5,1) forwards}@keyframes femoP{0%{transform:translate(-50%,-30%) scale(.3)}100%{transform:translate(-50%,-50%) scale(1)}}
@media (orientation:landscape) and (max-height:560px){#fhud{padding:calc(3px + env(safe-area-inset-top)) calc(8px + env(safe-area-inset-right)) 3px calc(8px + env(safe-area-inset-left));gap:4px}#fhud .chip{min-height:24px;font-size:13px;padding:2px 8px}#fmis{top:calc(44px + env(safe-area-inset-top));left:calc(8px + env(safe-area-inset-left));max-width:min(32%,280px);font-size:12px;padding:4px 6px}#fmm{top:calc(44px + env(safe-area-inset-top));right:calc(8px + env(safe-area-inset-right));width:92px;height:92px}#fzm{top:calc(140px + env(safe-area-inset-top));right:calc(8px + env(safe-area-inset-right))}#fzm button{width:44px;height:30px;font-size:17px}#fbtns{grid-template-columns:repeat(6,48px);gap:4px;bottom:calc(18px + env(safe-area-inset-bottom));right:calc(8px + env(safe-area-inset-right))}#fbtns button{min-height:40px;font-size:11px;padding:2px}#fjoy{width:108px;height:108px;left:calc(16px + env(safe-area-inset-left));bottom:calc(20px + env(safe-area-inset-bottom))}#fknob{left:29px;top:29px}#ftoasts{bottom:calc(20px + env(safe-area-inset-bottom));width:min(40%,360px)}#fver{font-size:10px;padding:0 6px}#fdist{top:52px}}
.fsb{background:var(--y);color:#1b1400;border-radius:6px;padding:4px 10px;min-height:32px;font-family:'Do Hyeon';font-size:16px}
`;document.head.appendChild(css);
const F=document.createElement('div');F.id='field';F.hidden=true;F.innerHTML=`
<header id="fhud"><button class="fsb" data-a="fbtn" data-v="station" id="fSt">경찰서</button><button class="fsb" data-a="fbtn" data-v="c3d" id="fC3" style="background:#3a7ad8;color:#fff">3D</button><button class="fsb" data-a="fbtn" data-v="c3dcam" id="fCam" style="background:#2a4a8a;color:#fff">🎥</button><div class="chip"><b id="fClk" data-a="fbtn" data-v="wx"></b></div><div class="chip"><i>예산</i><b id="fBud"></b></div><div class="chip" data-a="fbtn" data-v="cmd"><i id="fRk">현장평가</i><b id="fSc"></b></div><div class="chip"><b id="fSpd"></b></div></header>
<div id="fmis" data-a="fbtn" data-v="go"></div><button id="fAP" data-a="fbtn" data-v="apstop" hidden>자동 이동 중 · 멈추기</button><button id="fAD" data-a="fbtn" data-v="duty" hidden></button><canvas id="fmm" width="224" height="224" data-a="fbtn" data-v="map"></canvas><div id="fzm"><button id="fzin" aria-label="확대">+</button><button id="fzout" aria-label="축소">−</button></div><div id="fdist" class="dh"></div>
<div id="fjoy"><div id="fknob"></div></div>
<div id="fCase" hidden></div><div id="fRiot" hidden></div><div id="fRts" hidden></div><div id="fSq" hidden></div><div id="fbtns"><button data-a="fbtn" data-v="act" id="fAct" hidden>상호작용</button><button data-a="fbtn" data-v="car" id="fCar">탑승</button><button data-a="fbtn" data-v="siren" id="fSir">사이렌</button><button data-a="fbtn" data-v="pa" id="fPA" hidden>방송</button><button data-a="fbtn" data-v="cp" id="fCp">단속<br>설치</button><button data-a="fbtn" data-v="radio" id="fRad">무전</button><button data-a="fbtn" data-v="cmd" id="fCmd">지휘</button><button data-a="fbtn" data-v="duty" id="fDuty">자동<br>근무</button><button data-a="fbtn" data-v="map">지도</button><button data-a="fbtn" data-v="mumu" id="fMu">무무<br>동행</button><button data-a="fbtn" data-v="sq" id="fSqB">👮 직접<br>지휘</button></div>
<div id="ftoasts"></div><footer id="fver"></footer>`;
document.body.appendChild(F);cv.className='main';F.prepend(cv);
function resize(){const r=F.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);DPR=Math.min(window.devicePixelRatio||1,3);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR)}
new ResizeObserver(resize).observe(F);
// tap to move
const setFZ=v=>{FZ=clamp(v,.45,1.6);try{localStorage.setItem('mumu_fz',FZ)}catch(e){}};
{const P2=new Map();let pz=null;cv.addEventListener('pointerdown',e=>{P2.set(e.pointerId,[e.clientX,e.clientY]);if(P2.size===2){const [a,c]=[...P2.values()];pz={d:Math.hypot(a[0]-c[0],a[1]-c[1]),z:FZ}}});
 cv.addEventListener('pointermove',e=>{if(!P2.has(e.pointerId))return;P2.set(e.pointerId,[e.clientX,e.clientY]);if(pz&&P2.size===2){const [a,c]=[...P2.values()];setFZ(pz.z*Math.hypot(a[0]-c[0],a[1]-c[1])/pz.d)}});
 const up=e=>{P2.delete(e.pointerId);if(P2.size<2)pz=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();setFZ(FZ*(e.deltaY<0?1.1:1/1.1))},{passive:false});
 $('fzin').onclick=()=>setFZ(FZ*1.2);$('fzout').onclick=()=>setFZ(FZ/1.2);}
{let dn=null;cv.addEventListener('pointerdown',e=>{dn={x:e.clientX,y:e.clientY,t:performance.now(),n:0}});
 cv.addEventListener('pointermove',e=>{if(!dn||!FS.rts||FS.inside||!e.isPrimary)return;const mv=Math.hypot(e.clientX-dn.x,e.clientY-dn.y);if(mv<14)return;const r=cv.getBoundingClientRect();FS.rbox={x0:vx0+(dn.x-r.left)/Z,y0:vy0+(dn.y-r.top)/Z,x1:vx0+(e.clientX-r.left)/Z,y1:vy0+(e.clientY-r.top)/Z}});
 cv.addEventListener('pointerup',e=>{if(!dn||!on)return;const mv=Math.hypot(e.clientX-dn.x,e.clientY-dn.y);dn=null;if(FS.rbox){const B=FS.rbox;FS.rbox=null;if(mv>14){rtsSelBox(B);return}}if(mv>14||!$('modal').hidden)return;const r=cv.getBoundingClientRect();if(FS.inside){inTapScreen(e.clientX-r.left,e.clientY-r.top);return}const wx2=vx0+(e.clientX-r.left)/Z,wy2=vy0+(e.clientY-r.top)/Z;if(FS.sqPick){FS.sqPick=0;if((FS.sqPick2||'').startsWith('unit:')){unitSend(FS.sqPick2.slice(5),wx2,wy2,'지정 지점');return}sqOrder(FS.sqPick2||'move',wx2,wy2);return}tapWorld(wx2,wy2)});}
// joystick
{const jz=$('fjoy'),kn=$('fknob');let id=null;
 const mv=e=>{const r=jz.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=(e.clientX-cx)/50,dy=(e.clientY-cy)/50;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}{const yw=window.C3DON?(window.C3DYAW||0):0;if(yw){const c=Math.cos(yw),sn=Math.sin(yw);joy={x:dx*c+dy*sn,y:-dx*sn+dy*c}}else joy={x:dx,y:dy}};kn.style.transform=`translate(${dx*40}px,${dy*40}px)`};
 jz.addEventListener('pointerdown',e=>{id=e.pointerId;jz.setPointerCapture(id);M.audioInit();mv(e)});
 jz.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});
 const end=e=>{if(e.pointerId!==id)return;id=null;joy={x:0,y:0};kn.style.transform=''};jz.addEventListener('pointerup',end);jz.addEventListener('pointercancel',end);}
addEventListener('keydown',e=>{if(!on)return;const k=e.key.length===1?e.key.toLowerCase():e.key;keys.add(k);if(!$('modal').hidden)return;
 if(k==='e')btn('car');if(k==='q')btn('siren');if(k==='f'||k===' ')btn('act');if(k==='c')btn('cp');if(k==='m')btn('map');if(k==='r')btn('radio');if(k.startsWith('Arrow')||k===' ')e.preventDefault()});
addEventListener('keyup',e=>keys.delete(e.key.length===1?e.key.toLowerCase():e.key));
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||!on)return;if(t.dataset.a==='fbtn')btn(t.dataset.v);if(t.dataset.a==='fx')fxh(t.dataset.v)});
function fxh(v){
 if(FS.rtP&&v==='close'&&!$('fCase').hidden){FS.proc=null;$('fCase').hidden=true;$('fCase').innerHTML='';FS.rtP=null;return}
 const P=FS.proc;
 if(P&&P.kind==='map'){const I=window.__INST,QD={'wp-stn':[STN.x+96,STN.y+150,'경찰서'],'wp-acad':I&&I.acad&&[I.acad.position.x,I.acad.position.z+70,'경찰교육원'],'wp-hosp':I&&I.hosp&&[I.hosp.position.x,I.hosp.position.z+50,'경찰병원']};if(QD[v]){const [wx,wy,lb]=QD[v];FS.waypoint={x:wx,y:wy,label:lb};FS.target=FS.waypoint;FS.proc=null;M.RT.lock=false;M.closeModal();if(apGo(wx,wy))ftoast(`${lb}(으)로 ${PL.car?'자동 운전':'이동'} 시작`);else ftoast(`📍 ${lb} GPS 설정`);return}if(v==='wpclear'){FS.waypoint=null;FS.target=FS.calls.find(c=>c.type!=='bolo')||null}FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(v==='bike'){FS.proc=null;M.RT.lock=false;M.closeModal();bikeDeploy();return}
 if(v==='unit'){FS.proc=null;M.RT.lock=false;M.closeModal();later(.2,unitMenu);return}
 if(v==='cctv'){FS.proc=null;M.RT.lock=false;M.closeModal();later(.2,cctvPanel);return}
 if(v==='board'){FS.proc=null;M.RT.lock=false;M.closeModal();later(.2,boardMenu);return}
 if(v==='duty'){FS.proc=null;M.RT.lock=false;M.closeModal();later(.2,dutyMenu);return}
 if(v==='mi'){FS.proc=null;M.RT.lock=false;M.closeModal();if(FS.mi)later(.2,miMenu);else if(!miStart())ftoast('다른 대형 작전 진행 중이라 착수할 수 없습니다','warn');return}
 if(v==='swat'){FS.proc=null;M.RT.lock=false;M.closeModal();reqSWAT();return}
 if(v==='sup'){FS.proc=null;M.RT.lock=false;M.closeModal();reqSupport();return}
 if(v==='supret'){FS.proc=null;M.RT.lock=false;M.closeModal();supReturn();return}
 if(v==='cmdp')return cmdPanel();
 if(v==='exam')return examPanel();
 if(v==='trm')return trMenu();
 if(v.startsWith('tr-')&&TRN[v.slice(3)])return trOpen(v.slice(3));
 if(v==='trgo'){const a=ACAD[0];FS.waypoint={x:a[0],y:a[1]};FS.proc=null;M.RT.lock=false;M.closeModal();apGo(a[0],a[1]+10);ftoast('훈련소로 이동합니다','good');return}
 if(P&&P.kind==='ctry'&&v.startsWith('ct-')){S().set.country=v.slice(3);F0();M.sfx('fanfare');if(!F0().entry)return entryPanel();FS.proc=null;M.RT.lock=false;M.closeModal();radio(CTRY()==='us'?'Dispatch to all units, new officer on duty. 10-4.':'상황실에서 전 순찰차, 근무 교대 완료.','good');return}
 if(v==='ctry')return ctryPanel();
 if(v==='rlang'){const s9=S().set;s9.rlang=s9.rlang==='ko'?'en':s9.rlang==='en'?'auto':'ko';M.sfx('click');return radioPanel()}
 if(v==='daily')return dailyPanel();
 if(v==='gear')return gearPanel();
 if(P&&P.kind==='gear'&&v.startsWith('gb-')){gearBuy(v.slice(3));return gearPanel()}
 if(v==='veh')return vehPanel();
 if(P&&P.kind==='veh'&&v.startsWith('vt-')){FS.proc=null;M.RT.lock=false;M.closeModal();vehPick(v.slice(3));return}
 if(v==='heli'){FS.proc=null;M.RT.lock=false;M.closeModal();if(FS.t<(FS.heliCd||0)){ftoast(`헬기 정비 중 — ${Math.ceil(FS.heliCd-FS.t)}초`,'warn');return}FS.heliCd=FS.t+200;const tg=(FS.suspect&&FS.suspect.state==='flee'&&FS.suspect)||FS.footSus||(FS.target&&FS.target.ref)||PL;callHeli('pol',tg);return}
 if(v==='drone'){FS.proc=null;M.RT.lock=false;M.closeModal();droneUp();return}
 if(P&&P.kind==='exam'&&v.startsWith('ex')){const E=FS.exam;if(v==='ex0'){E.ok++;M.sfx('coin')}else M.sfx('fail');E.i++;if(E.i<3)return examQ();const f=F0();f.examDay=S().day;
  if(E.ok>=2){FS.proc=null;M.RT.lock=false;M.closeModal();promote(1,'시험 승진')}else{show(`<h3 class="dh">승진 시험 불합격</h3><p>${E.ok}/3 정답. 내일 다시 응시할 수 있어요.</p><div class="lst">${opt('cmdp','지휘 화면으로')}${opt('close','닫기')}</div>`);FS.proc={kind:'result'}}return}
 if(v==='posts'){const f=F0(),r=prank();show(`<h3 class="dh">보직 변경</h3><p class="mut">현재 ${postN(f.post)} · ${PRANK[r]}</p><div class="lst">${Object.entries(POSTS).map(([k,o])=>r>=o.need?opt('po-'+k,(f.post===k?'● ':'')+postN(k),o.d):`<div class="clue mut">🔒 ${postN(k)} — ${PRANK[o.need]}부터 · ${o.d}</div>`).join('')}${opt('cmdp','지휘 화면으로')}</div>`);FS.proc={kind:'posts'};return}
 if(P&&P.kind==='posts'&&v.startsWith('po-')){const f=F0();f.post=v.slice(3);FS.squad=[];FS.pairSaid=0;M.sfx('fanfare');radio(`무무 1호, ${postN(f.post)} 발령. ${ptitle()}(으)로 근무 개시.`,'good','상황실 확인. 발령을 축하한다.');return cmdPanel()}
 if(P&&P.kind==='entry'&&v.startsWith('en-')){const f=F0(),k=v.slice(3);f.entry=k;f.rank=k==='exam'?0:3;f.next=FS.score+GAP[f.rank];f.post=k==='cadet'?'crime':'patrol';FS.squad=[];FS.pairSaid=0;FS.proc=null;M.RT.lock=false;M.closeModal();M.sfx('fanfare');
  radio(k==='exam'?'순경 임용을 환영한다. 오늘부터 지구대 순찰팀, 선배와 2인 1조 근무.':k==='univ'?'경찰대학 졸업, 경위 임용을 환영한다. 지구대 순찰팀장으로 근무.':'간부후보생 수료, 경위 임용. 형사과 강력팀장으로 발령. 형사 10명 지휘.','good','무무 1호, 충성!');return}
 if(v==='mjlist'){show(`<h3 class="dh">강력 사건 자원 출동</h3><p class="mut">상황실에 대기 중인 사건을 맡습니다. 현장 조치 순서와 용의자 검거로 평가됩니다.</p><div class="lst">${Object.keys(MAJ).map(k=>opt('mjn-'+k,M.CT[k].n,M.CT[k].desc)).join('')}${opt('close','닫기')}</div>`);FS.proc={kind:'mjl'};return}
 if(v.startsWith('mjn-')){FS.proc=null;M.RT.lock=false;M.closeModal();newCall(v.slice(4));return}
 if(v==='dutyp'){FS.proc=null;M.RT.lock=false;M.closeModal();adSet(!AD.on);return}
 if(v==='auto')return autoPanel();
 if(P&&P.kind==='intg'&&/^i\d/.test(v))return intgFx(v);
 if(P&&P.kind==='maj'&&v==='mj-enter'){const c=P.call;FS.proc=null;M.RT.lock=false;M.closeModal();inEnter(c.type,c);return}
 if(P&&P.kind==='maj'&&v.startsWith('mj-')){const call=P.call;majAct(call,v.slice(3));if(FS.calls.includes(call)&&FS.proc&&FS.proc.kind==='maj')return majPanel(call);return}
 if(P&&P.kind==='auto'){const a=S().set.auto=Object.assign({},AUTO_D,S().set.auto||{}),r=prank();
  if(v.startsWith('a+')||v.startsWith('a-')){const k=v.slice(2);a[k]=clamp(Math.min(a[k],capOf(k,r))+(v[1]==='+'?1:-1),0,capOf(k,r));M.sfx('click');return autoPanel()}
  if(v.startsWith('t-')){const k=v.slice(2);a[k]=a[k]?0:1;M.sfx('click');return autoPanel()}}
 if(P&&P.kind==='cmd'){
  if(v.startsWith('o-')){const k=v.slice(2),ix=Math.round((PL.x-80)/BW),iy=Math.round((PL.y-80)/BW);FS.order=k==='follow'?null:{k,x:k==='traffic'?ix*BW:PL.x,y:k==='traffic'?iy*BW:PL.y,nx:FS.t+8};M.sfx('whistle');
   radio({follow:'분대 전원, 나를 따르라. 대형 유지.',hold:'분대 전원, 현 위치 경계. 별도 지시 시까지 고정 배치.',search:'분대 전원, 반경 150미터 수색. 수상자 발견 시 불심검문.',traffic:'분대 전원, 교차로 네 모서리 배치. 수신호로 교통 통제.'}[k],'good','분대, 지시 수령.');FS.proc=null;M.RT.lock=false;M.closeModal();return}
  if(v==='acmd'){S().set.auto=Object.assign({},AUTO_D,S().set.auto||{});S().set.auto.cmd=S().set.auto.cmd?0:1;return cmdPanel()}
  if(/^d\d+$/.test(v)){const c=FS.calls.find(k=>'d'+k.id===v);if(c&&!dispatchCall(c))ftoast('출동 가능한 순찰차가 없습니다','warn');return cmdPanel()}}
 if(P&&P.kind==='radio'){if(v.startsWith('go')){const c=FS.calls.find(k=>'go'+k.id===v);if(c){FS.target=c.type==='bolo'?null:c;ftoast('GPS 지정')}}if(v==='shift')return shiftPanel();
  if(v==='fest'&&!FS.fest){newFest()}
  if(v==='rally'&&!FS.rally){newRally()}
  if(v==='unit'){if(!callUnit())ftoast('지금은 지원 가능한 순찰차가 없습니다','warn')}
  if(v==='block'){const su=FS.suspect;if(su&&su.state==='flee'){if(FS.t<(FS.blockCd||0)){ftoast('지원 순찰차 이동 중입니다','warn')}else{const [fx,fy]=DV[su.dir];const bc=mkCar({x:su.x+fx*150,y:su.y+fy*150,ang:DA[su.dir]+Math.PI/2,kind:'police',col:'#f2f4f8',model:'지원 순찰차',plate:'경찰 지원',state:'block',siren:true,gone:FS.t+45});FS.cars.push(bc);FS.blockCd=FS.t+60;radio('지원 순찰차가 전방 도로를 봉쇄합니다','good')}}}FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P&&P.kind==='shift'){if(v.startsWith('sh')){S().min={sh9:540,sh21:1260,sh0:30}[v];ftoast('근무 교대 완료')}FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P&&P.kind==='cpend'){if(v==='cpok'){const st=FS.cp.st,sc=(st.checked||0)*2+(st.susp||0)*5+(st.rev||0)*8;earnF('fine',sc*10);M.addXP(sc);FS.cp=null;FS.cars.forEach(c=>{if(c.state==='check')releaseCar(c)});ftoast(`단속 종료 · 예산 +${sc*10}`,'good')}FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P&&P.kind==='scene')return sceneFx(v);
 if(P&&P.kind==='rally')return rallyFx(v);
 if(P&&P.kind==='lock'&&v[0]==='l')return lockFx(v);
 if(P&&P.kind==='raid'&&v.startsWith('r_'))return raidFx(v);
 if(P&&P.kind==='bribe'&&v.startsWith('br_'))return bribeFx(v);
 if(P&&P.kind==='ia'&&v.startsWith('ia_'))return iaFx(v);
 if(P&&P.kind==='gdeal'&&v.startsWith('gd_'))return gdealFx(v);
 if(P&&P.kind==='gsafe'&&v.startsWith('z_'))return gsafeFx(v);
 if(P&&P.kind==='ped'&&v.startsWith('q_'))return pedFx(v);
 if(P&&P.kind==='park'&&v.startsWith('pk_'))return parkFx(v);
 if(P&&P.kind==='stairs'&&v.startsWith('fl_'))return stairsFx(v);
 if(P&&P.kind==='mi'&&v.startsWith('mi_'))return miFx(v);
 if(P&&P.kind==='civ'&&v.startsWith('cv_'))return civFx(v);
 if(P&&P.kind==='duty'&&v.startsWith('du_'))return dutyFx(v);
 if(P&&P.kind==='board'&&v.startsWith('bd_'))return boardFx(v);
 if(P&&P.kind==='cptype'&&v.startsWith('cpt_'))return cpTypeFx(v);
 if(P&&P.kind==='trans'&&v.startsWith('tx_'))return transFx(v);
 if(P&&P.kind==='region'&&v.startsWith('rg_'))return regionFx(v);
 if(P&&P.kind==='cctv'&&v.startsWith('cc_'))return cctvFx(v);
 if(P&&P.kind==='unit'&&(v.startsWith('un_')||v.startsWith('ut_')))return unitFx(v);
 if(P&&P.kind==='drug'&&v.startsWith('d_'))return drugFx(v);
 if(P&&P.kind==='drugev'&&v.startsWith('e_'))return drugEvFx(v);
 if(P&&P.kind==='raidboss'&&v[0]==='b')return raidBossFx(v);
 if(P&&P.kind==='leave'){if(v==='leave')leave();else{FS.proc=null;M.RT.lock=false;M.closeModal()}return}
 fx(v);
}
function btn(v){
 M.audioInit();
 if(v==='c3d'){c3dToggle();return}
 if(v==='c3dcam'){const md=window.C3DCAM==='chase'?'top':'chase';window.C3DCAM=md;try{localStorage.setItem('mumu_cam',md)}catch(e){}ftoast(md==='chase'?'\uD83C\uDFA5 \uCD94\uACA9 \uCE74\uBA54\uB77C (\uCC28\uB7C9 \uB4A4\uB97C \uB530\uB77C\uAC10)':'\uD83C\uDFA5 \uC704\uC5D0\uC11C \uBCF4\uAE30 (\uBD81\uCABD \uC704)');return}
 if(v==='act'){const c=context();if(c)c.f();return}
 if(v==='car'){if(PL.car)exitCar();else boardAny();return}
 if(v==='wx')return wxPanel();
 if(v==='pa'){paCall(true);return}
 if(v==='sq'){FS.sqOpen=!FS.sqOpen;if(FS.rally&&FS.rally.sh)FS.rFold=FS.sqOpen;return}
 if(v==='siren'){if(PL.boat){PL.boat.siren=!PL.boat.siren;ftoast(PL.boat.siren?'🚨 순찰정 경광등·사이렌 ON':'경광등 OFF');return}if(!PL.car){ftoast('순찰차에 타야 합니다','warn');return}PL.car.siren=!PL.car.siren;FS.sirT=0;if(!PL.car.siren&&FS.pull&&FS.pull.state==='pull')releaseCar(FS.pull);return}
 if(v==='cp'){
  {const ex=(FS.cps||[]).find(c=>{const [x,y]=cpCenter(c);return Math.hypot(PL.x-x,PL.y-y)<130});if(ex){FS.cps=FS.cps.filter(c=>c!==ex);for(const c of FS.cars)if(c.cpRef===ex&&c.state==='check'){c.state='drive';c.cpDone=ex.id}M.sfx('click');ftoast(`🚧 ${ex.nm} 단속 지점 철수 (적발 ${(ex.st.rev||0)+(ex.st.susp||0)}건)`,'good');return}}
  if(FS.cp){const [cx,cy]=cpCenter(FS.cp),v3=Math.hypot(PL.x-cx,PL.y-cy)>220?cpValid():null;if(v3){if((FS.cps||[]).length>=4){ftoast('자동 단속 지점은 최대 4곳까지 — 기존 지점 근처에서 [단속설치]로 철수하세요','warn');return}const old=FS.cp;old.auto=1;old.nm=dname(distAt(cx,cy))+' '+CPT[old.type||'dui'].n;(FS.cps=FS.cps||[]).push(old);for(const c of FS.cars)if(c.cpRef===old&&c.state==='check'){c.cpT=0}FS.crew=[];FS.cp=null;radio(`무무 1호, ${old.nm} 단속조에 인계. 신규 지점 단속 개시.`,'warn');cpTypeMenu(v3,`이전 지점(${old.nm})은 단속조 2명이 자동 운영합니다. `);return}
   const st=FS.cp.st;show(`<h3 class="dh">음주단속 종료</h3><div class="bars"><span>측정 차량</span><b>${st.checked||0}</b><span></span><span>면허정지</span><b>${st.susp||0}</b><span></span><span>면허취소</span><b>${st.rev||0}</b><span></span><span>측정거부</span><b>${st.ref||0}</b><span></span><span>단속 회피 도주</span><b>${st.fled||0}</b><span></span><span>놓친 음주 운전자</span><b class="ng">${st.miss||0}</b><span></span></div><div class="lst">${opt('cpok','단속 종료하고 장비 철수')}${opt('close','계속 단속')}</div>`);FS.proc={kind:'cpend'};return}
  const v2=cpValid();if(!v2){ftoast(PL.car?'차에서 내려 도로 위에 서세요':'교차로가 아닌 도로 한가운데에 서서 설치하세요','warn');return}
  cpTypeMenu(v2,'');return}
 if(v==='go')return apGoTarget();
 if(v==='apstop'){apStop('멈췄어요');if(AD.on)AD.pause=FS.t+8;return}
 if(v==='duty'){adSet(!AD.on);return}
 if(v==='joy'){S().set.joy=!(S().set.joy!==false);$('fjoy').hidden=S().set.joy===false;return}
 if(v==='radio')return radioPanel();
 if(v==='cmd')return cmdPanel();
 if(v==='map')return bigMap();
 if(v==='mumu'){FS.mumuOn=!FS.mumuOn;if(FS.mumuOn){MU.x=PL.x+8;MU.y=PL.y+8;M.sfx('bark')}ftoast(FS.mumuOn?'무무가 함께 순찰합니다 (실종·어린이 신고 보너스)':'무무는 경찰서에서 쉬어요');return}
 if(v==='station'){if(!inStation(PL.x,PL.y)){show(`<h3 class="dh">경찰서로 돌아갈까요?</h3><p>지금 위치에서 바로 경찰서 관리 화면으로 이동합니다. 진행 중인 단속·신고는 그대로 남아요.</p><div class="lst">${opt('leave','경찰서 관리로')}${opt('stay','계속 순찰')}</div>`);FS.proc={kind:'leave'};return}leave()}
}
let hudT=0;
function hud(){$('field').classList.toggle('inside',!!FS.inside);
 const s=S(),h=s.min/60|0,m=s.min%60|0;$('fClk').textContent=`${s.day}일차 ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')} ${WX().k} ${wxTemp()}°${window.REAL&&REAL.on()&&REAL.air&&REAL.pm>35?' 😷'+REAL.air:''}`;
 $('fBud').textContent=fmt(s.budget);$('fSc').textContent=fmt(FS.score);{const f=S().field;if(f&&f.entry){const r=f.rank||0;$('fRk').textContent=`${KAR()>=35?'😇':KAR()<=-30?'😈':''}${'★'.repeat(r<3?1:r<6?2:r<10?3:4)} ${PRANK[r]}`}}
 $('fSpd').textContent=PL.car?`${Math.round(Math.abs(PL.car.spd)*M2KM)} km/h`:'도보';
 rtPanelTick();riotBar();rtsBar();sqBar();$('fSqB').classList.toggle('on',!!FS.sqOpen);if(FS.rally&&FS.rally.sh&&FS.sqOpen&&!FS.rFold)FS.sqOpen=false;$('fCar').textContent=PL.car?'하차':'탑승';$('fSir').classList.toggle('on',!!(PL.car&&PL.car.siren));$('fPA').hidden=!(PL.car&&PL.car.siren);$('fCp').innerHTML=FS.cp?'단속<br>종료':'단속<br>설치';$('fMu').classList.toggle('on',FS.mumuOn);
 const c=context();$('fAct').hidden=!c;if(c)$('fAct').textContent=c.t;
 let mis='';
 const nsc=nearScene();
 if(FS.rally&&FS.rally.state==='active'&&!FS.custody)mis=`<b>집회 관리 · ${FS.rally.lawful?'신고 집회':'미신고 집회'}</b>긴장도 ${Math.round(FS.rally.tension)}% · 질서유지선 ${FS.rally.line[0]+FS.rally.line[1]}/2 · ${FS.rally.step?DSTEP[FS.rally.step]:'대화·질서 유지'}`;
 else if(FS.fest&&FS.fest.state==='active'&&!FS.custody&&!(FS.suspect&&FS.suspect.state==='flee'))mis=`<b>불꽃축제 안전관리 · ${Math.max(0,Math.round(FS.fest.dur-FS.fest.t))}초</b>도로 통제 ${FS.fest.closed.filter(Boolean).length}/4 · 인파 밀집 ${Math.round(FS.fest.hot)}% · 분산 ${FS.fest.eased}회${FS.fest.kid&&!FS.fest.kidOk?' · <span class="ng">미아 수색</span>':''}`;
 else if(FS.plow&&!(FS.suspect&&FS.suspect.state==='flee'))mis=`<b>제설차 호위</b>경광등 켜고 제설차 뒤 가까이 따라가기 · ${Math.round(FS.plow.t)}/35초`;
 else if(nsc&&nsc.arrived&&!FS.custody&&!(FS.suspect&&FS.suspect.state==='flee'))mis=`<b>교통사고 처리</b>${checklist(nsc,false)}`;
 else if(FS.footSus&&FS.footSus.run)mis=`<b>도보 추격!</b>검은 옷 용의자 · 가까이 붙으면 제압 (무무도 쫓아가요)`;
 else if(FS.custody)mis=`<b>호송 중</b>${esc(FS.custody.name)} · ${esc(FS.custody.why)} → 무무 경찰서`;
 else if(FS.suspect&&FS.suspect.state==='flee')mis=`<b>추격 중!</b>${esc(FS.suspect.model)} ${esc(FS.suspect.plate)} · 들이받거나 앞을 막아 세우세요`;
 else if(FS.suspect&&FS.suspect.state==='caught')mis=`<b>도주 차량 정지</b>내려서 다가가 체포하세요`;
 else if(FS.suspect)mis=`<b>수배 차량 수색</b>${esc(FS.suspect.model)} ${esc(FS.suspect.plate)} · 지도에 빨간 점`;
 else if(FS.ac&&(FS.target===FS.ac||FS.ac.fol))mis=FS.ac.type==='lost'?`<b>🧒 무무랜드 미아 ${FS.ac.fol?'보호 중':'수색'}</b>${FS.ac.fol?'미아보호소(안내소)로 데려가세요':'노란 모자 쓴 아이를 찾으세요'} · ${Math.round(Math.hypot((FS.ac.fol?INFO.x:FS.ac.x)-PL.x,(FS.ac.fol?INFO.y:FS.ac.y)-PL.y)*PX2M)}m`:`<b>🛠 ${RIDES[FS.ac.ride].n} 운행 정지</b>현장 접근 후 안전 조치 · ${Math.round(Math.hypot(FS.ac.x-PL.x,FS.ac.y-PL.y)*PX2M)}m`;
 else if(FS.target&&FS.target===FS.wc)mis=`<b>${WCT[FS.wc.type].i} ${WCT[FS.wc.type].n}</b>${PL.boat?'':'해경 부두에서 순찰정 승선 · '}${Math.round(Math.hypot(FS.wc.x-PL.x,FS.wc.y-PL.y)*PX2M)}m · 남은 ${Math.max(0,Math.round(FS.wc.max-(FS.t-FS.wc.t0)))}초${FS.wc.type==='smug'?' · 바짝 붙어 나포':''}`;
 else if(FS.target&&FS.target===FS.mc)mis=`<b>🧗 산악 구조 · ${FS.mc.p.n}</b>등산로 따라 이동 · ${Math.round(Math.hypot(FS.mc.x-PL.x,FS.mc.y-PL.y)*PX2M)}m`;
 else if(FS.target&&FS.target.type)mis=`<b>${M.CT[FS.target.type].n}</b>${dname(FS.target.dist)} · ${Math.round(Math.hypot(FS.target.x-PL.x,FS.target.y-PL.y)*PX2M)}m · 남은 ${M.tm(FS.target.left)}`;
 else if(FS.cp)mis=`<b>음주단속 중</b>측정 ${FS.cp.st.checked||0}대 · 멈춘 차에 다가가 측정하세요`;
 else if(FS.waypoint)mis=`<b>목적지</b>${dname(distAt(FS.waypoint.x,FS.waypoint.y))} · ${Math.round(Math.hypot(FS.waypoint.x-PL.x,FS.waypoint.y-PL.y)*PX2M)}m`;
 else mis=`<b>자유 순찰</b>${dname(distAt(PL.x,PL.y))} · 사이렌을 켜고 앞차를 따라가면 정차 검문`;
 $('fmis').innerHTML=mis+'<small style="display:block;color:var(--y);margin-top:2px">▶ 눌러서 목표로 이동</small>';$('fAP').hidden=!AP.on||AD.on;$('fAD').hidden=!AD.on;if(AD.on)$('fAD').innerHTML=`<b>● 자동 근무</b> · ${esc(AD.st||'대기')}${FS.t<AD.pause?' <small>(수동 조작 중)</small>':''}<small style="display:block;opacity:.75">누르면 자동 근무 해제 · 조이스틱을 움직이면 잠시 수동</small>`;$('fDuty').classList.toggle('duty',AD.on);
 if(window.SND){const nt=s.min>=1200||s.min<360;SND.track((FS.suspect&&FS.suspect.state==='flee')||(FS.footSus&&FS.footSus.run)?'chase':(FS.cp&&nt)?'checkpoint':nt?'night':PL.car?'patrol':'station');SND.amb('city',nt,s.weather)}
 $('fdist').textContent=dongAt(PL.x,PL.y)+' · '+dname(FS.dist);$('fdist').style.opacity=FS.distT>0?1:0;
 minimap();
}
let on=false,lastT=0;
function loop(now){if(!on)return;const dt=Math.min(.05,(now-lastT)/1000);lastT=now;
 const paused=!$('modal').hidden||FS.train;if(!paused)update(dt);else if(window.SND){SND.engine(0,0,!!PL.car);SND.skid(0)}
 hudT-=dt;if(hudT<=0){hudT=.2;hud()}
 try{render()}catch(e){console.error(e)}
 FS.saveT=(FS.saveT||0)+dt;if(FS.saveT>15){FS.saveT=0;M.save()}
 requestAnimationFrame(loop)}
function open(){
 const s=S();if(!s.field)s.field={score:0,dui:{},arrests:0,calls:0};FS.score=s.field.score||0;
 FS.shift={score:FS.score,calls:s.field.calls||0,arr:s.field.arrests||0,acc:s.field.acc||0,tk:s.field.tickets||0,chk:(s.field.dui||{}).checked||0,det:((s.field.dui||{}).susp||0)+((s.field.dui||{}).rev||0),bud:s.budget,min:s.min,day:s.day,rv:(XMAS()&&later(3,()=>radio('상황실에서 전 순찰차, 연말연시 특별방범 기간입니다. 번화가 인파 관리·음주운전 특별단속 강화 바람.','warn','무무 1호, 수신. 특별방범 근무 들어간다.')),Object.assign({tax:0,fine:0,dirty:0},FS.rev||{})),flex:S().field.flexOk||0,civ:S().field.civOk||0,duty:S().field.duty||0};
 if(!FS.cars.length)initCity();
 try{if(localStorage.getItem('mumu_view3')!=='2d'&&location.protocol!=='file:'&&!window.C3DON)setTimeout(()=>c3dToggle(1),250)}catch(e){}
 F.hidden=false;M.RT.field=true;on=true;resize();$('fjoy').hidden=s.set.joy===false;lastT=performance.now();
 $('fver').textContent=$('ver').textContent;
 camX=PL.x;camY=PL.y;requestAnimationFrame(loop);
 if(!s.field.seen){s.field.seen=1;show(`<h3 class="dh">현장 근무 시작</h3><p>무무 경찰서 앞마당입니다. <b>가고 싶은 곳을 화면에서 누르면</b> 길을 찾아 걸어가요. 순찰차를 누르면 걸어가서 탑승하고, 차에 탄 뒤 화면을 누르면 <b>도로를 따라 자동 운전</b>합니다. 왼쪽 위 임무 카드를 누르면 목표까지 자동으로 가요. 조이스틱도 쓸 수 있어요.</p>
 <div class="clue"><b>음주단속</b> 도로 한가운데(교차로 제외)에 서서 <b>단속 설치</b> → 멈춘 차에 다가가 <b>음주 측정</b></div><div class="clue"><b>검문</b> 순찰차로 사이렌을 켜고 앞차 뒤를 1초 따라가면 갓길에 정차</div><div class="clue"><b>추격</b> 도주 차량은 들이받거나 앞을 막아 세운 뒤 내려서 체포·호송. 무전에서 도로 봉쇄도 요청할 수 있어요</div><div class="clue"><b>교통사고</b> 경광등 켠 순찰차로 후방 방호 → 사고 차로 뒤 25~80m에 삼각대 → 부상자 확인·119 → 사방 사진 → 블랙박스 → 진술·음주 → 견인 → 과실 판단</div><div class="clue"><b>집회 관리</b> 신고된 평화 집회는 질서유지선·대화로 보호. 미신고·폭력 집회만 종결선언 요청 → 자진해산 요청 → 해산명령 3회 → 직접 해산 순서로. 폭력 행위자는 채증 후 체포</div><div class="clue"><b>계절 행사</b> 밤 7시 반 불꽃축제: 주변 4방향 도로 통제, 인파 밀집 지점 분산, 미아 찾기. 눈 오는 날엔 제설차를 경광등 켜고 호위</div><div class="clue"><b>교통 단속</b> 신호위반·과속(머리 위 주황 표시) 차량을 사이렌으로 세워 범칙금 통고</div><p class="mut">키보드: WASD/화살표 이동, E 탑승, Q 사이렌, F 상호작용, C 단속, M 지도</p><div class="lst">${opt('close','근무 시작')}</div>`);FS.proc={kind:'result'}}
 else shiftPanel();
}
function leave(){if(window.SND)SND.stopLoops();on=false;F.hidden=true;M.RT.field=false;FS.proc=null;M.RT.lock=false;M.closeModal();M.save();
 const s=S(),f=s.field,h=FS.shift,pend=s.pendingDays||0;M.backToStation();
 if(h&&!pend){const du=f.dui||{},sc=FS.score-h.score,mins=Math.round((s.min-h.min+1440)%1440),g=sc>=120?'S':sc>=60?'A':sc>=20?'B':sc>=0?'C':'D';
  const row=(a,b)=>`<span>${a}</span><b>${b}</b><span></span>`;
  M.openModal(`<h3 class="dh">근무 일지</h3><p class="mut">${s.day}일차 · 현장 근무 ${Math.floor(mins/60)}시간 ${mins%60}분</p><p class="big ${sc>=0?'ok':'ng'}">근무 평가 ${g} · ${sc>=0?'+':''}${sc}점</p>
  <div class="bars">${row('신고 처리',(f.calls||0)-h.calls+'건')}${row('교통사고 처리',(f.acc||0)-h.acc+'건')}${row('체포·호송',(f.arrests||0)-h.arr+'명')}${row('음주 측정',(du.checked||0)-h.chk+'대')}${row('음주 적발 (정지·취소)',((du.susp||0)+(du.rev||0))-h.det+'명')}${row('범칙금 통고',(f.tickets||0)-h.tk+'건')}${(()=>{const r=FS.rev||{},b=h.rv||{},t=(r.tax||0)-(b.tax||0),fi=(r.fine||0)-(b.fine||0),dr=(r.dirty||0)-(b.dirty||0);return row('🔵 탄력순찰 · 🙋 민원 · 🗂 자율업무',`${(S().field.flexOk||0)-(h.flex||0)}곳 · ${(S().field.civOk||0)-(h.civ||0)}건 · ${(S().field.duty||0)-(h.duty||0)}건`)+row('💰 출동 세수 예산','+'+fmt(t))+row('🧾 벌금·범칙금 수입','+'+fmt(fi))+(dr?row('💸 검은돈 (감찰 위험)','+'+fmt(dr)):'')})()}${row('예산 변화',(s.budget-h.bud>=0?'+':'')+fmt(s.budget-h.bud))}</div>
  <p class="mut">현장 평가는 절차를 지킬수록, 시민 안전을 챙길수록 높아집니다.</p><div class="row"><button class="btn pri" data-a="mclose">경찰서로</button></div>`)}
}
function c3dApi(){return {FS,PL,BLD,_G:()=>G,night:()=>Math.min(1,M.dark()/.48),fz:()=>FZ,inside:()=>!!FS.inside,tap:(wx2,wy2)=>{if(FS.inside)return;if(FS.sqPick){FS.sqPick=0;if((FS.sqPick2||'').startsWith('unit:')){unitSend(FS.sqPick2.slice(5),wx2,wy2,'\uC9C0\uC815 \uC9C0\uC810');return}sqOrder(FS.sqPick2||'move',wx2,wy2);return}tapWorld(wx2,wy2)},setFZ:v=>setFZ(v),TT,ti,MT,TS,LAMPS,life:()=>FS.life||[],MU,mumuOn:()=>!!FS.mumuOn,sig,sigLeft:(i,j,v)=>sigLeft(i,j,v),NB,BW,BSTOPS,TSTANDS,MTN,rg:()=>RG,riv:()=>RIV,bridges:()=>BRIDGES,coast:()=>COAST,cpx:CPX,weather:()=>S().weather||'',budget:()=>S().budget,day:()=>(S()&&S().day)||1,solid:(x,y)=>solid(x,y),recInterior:()=>{const I=FS.inside;if(!I)return null;const R={b:[],f:[]};window.__REC=R;ctx.save();try{inRenderIso(FS.t||0)}catch(e){console.error(e)}finally{ctx.restore();window.__REC=null}return R},simTick:dt=>{const I=FS.inside;if(I&&I.D)simTick(I,I.D,dt)},target:()=>{const t=FS.target;if(!t)return null;const r=t.ref&&!t.ref.gone?t.ref:t;return {x:r.x,y:r.y,label:t.label||'',sus:!!t.ref}}}}
function c3dToggle(auto){import('./city3d.js').then(m=>{const on=m.toggle(c3dApi());const b=document.getElementById('fC3');if(b)b.textContent=on?'2D':'3D';if(!auto)try{localStorage.setItem('mumu_view3',on?'3d':'2d')}catch(e){}}).catch(e=>{if(!auto)M.toast&&M.toast('3D: '+e.message)})}
window.FIELD={_res:id=>{const c=FS.calls.find(x=>x.id===id);if(c)resolveCall(c,"무무 1호",1)},mission:(type,uid)=>{try{if(F.hidden)open()}catch(e){console.error(e)}setTimeout(()=>{try{if(!FS.cars.length)initCity();const n0=FS.calls.length;newCall(type);const call=FS.calls[FS.calls.length-1];if(!call||FS.calls.length===n0)return;call.hq=uid;call.left=Math.max(call.left,(M.CT[type].t||120)*2*CSCALE);call.max=call.left;FS.target=call;radio(`상황실에서 무무 1호, 본서 접수 ${M.CT[type].n} 사건 실시간 출동 바람. 지도에 표시.`,'warn','무무 1호, 출동한다!')}catch(e){console.error(e)}},600)},_life:()=>FS.life,_fs:()=>FS,_fz:v=>setFZ(v),_veh:k=>{vehPick(k);const c=FS.cars[FS.cars.length-1];if(c&&c.vt===k){PL.car=c;c.state="drive"}return !!PL.car},_drive:(ix,iy,t)=>{FS._tin=[ix,iy,t]},c3dToggle,_inb:()=>FS.inb,lifeUpdate,transitUpdate,rtsTap,rtsCmd,rtsSet,rtsUnits,rtsSelBox,riotTap,_am:()=>({APX,APY,APW,APH,RIDES,INFO,AGATE}),amuseInit,acDone,context,regionMenu,boardBoat,leaveBoat,dongAt,isW,_mar:()=>({PIERS,MTN,BRIDGES,RIV,SEAY,COAST,DONGS,DCEN,CPX}),_tz:()=>({BSTOPS,TSTANDS,RAIL,TFX}),transitCtx,transMenu,trainUpdate,unitMenu,unitFx,unitSend,_units:()=>FS.units,cpTypeFx,cpResolve,cctvPanel,cctvFx,cpValid,_cps:()=>FS.cps,PUBK,BLD,inEnter,inAct,_inside:()=>FS.inside,sqCmd,sqOrder,_order:()=>FS.order,riotCmd,riotBar,boardMenu,boardFx,mafiaUpdate,_ext:()=>FS.extort,carSpr,startFlee,enter,dutyMenu,dutyFx,_duty:()=>FS.duty,civTask,civFx,_civ:()=>FS.civP,_flex:()=>FS.flex,_look:()=>FS.look,hotTasks,wantAdd,_hot:()=>FS.hot,_want:()=>FS.wanted,miStart,miMenu,miFx,miTasks,miEnd,_mi:()=>FS.mi,earnF,_rev:()=>FS.rev,riotWeapon,riotDeploy,rallyBroadcast,rallyStart,reqSWAT,SWB,escalate,brawlStart,fighters,PH,bikeDeploy,_bikes:()=>FS.bikes,inBFS,missStart,_miss:()=>FS.miss,missTasks,spawnPed,disStart,_dis:()=>FS.dis,disTasks,startCall,karma,KAR,bribeOffer,iaCheck,gangOffer,adSet,_AD:()=>AD,GANG,boardAny,stopPed,spawnIllegal,drugTip,drugFx,_drug:()=>FS.drugOp,drugNear,drugGrab,INMAP,_raidAct:(h,k)=>raidAct(h,k),_sap:p=>startArrestPed(p),raidStart,raidFx,gangIntel,_raid:()=>FS.raid,ghqPos,xferStart,lockupStart,inmates,_cells:()=>FS.cells,rallyFx:(v)=>rallyFx(v),rallyMenu,inEnter,inExit,_in:()=>FS.inside,_tr:()=>TR,trOpen,trEnd,trMenu,trTap:(x,y)=>trTap(x,y),vehPick,vehPanel,svcSpawn,callHeli,addFire,gearBuy,droneUp,taser,dailyPanel,gearPanel,intgStart,F0,promote,entryPanel,fxh,MAJ,majAct,majPanel,AD,adSet,AP,reqSupport,dispatchCall,prank,AS,cmdPanel,autoPanel,apGo,_v:()=>({vx0,vy0,Z}),newRally,newFest,newPlow,open,FS,PL,btn,startDUI,newCall,_dbg:{spawnCiv,cpValid}};
}
