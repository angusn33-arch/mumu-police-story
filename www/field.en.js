/* 무무 경찰청 스토리 — 현장 근무 모드 (탑다운 자유 순찰) */
{
const M=window.MUMU;
const $=i=>document.getElementById(i);
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(v,a,b)=>v<a?a:v>b?b:v;
const fmt=n=>Math.round(n).toLocaleString('ko-KR'),esc=M.esc,sh=M.sh;
const S=()=>M.S();
const TS=16,BP=14,NB=8,BW=BP*TS,MT=NB*BP+4,MPX=MT*TS;
const DV=[[1,0],[0,1],[-1,0],[0,-1]],DA=[Math.PI/2,Math.PI,-Math.PI/2,0];
function mul(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R=mul(20261218),rr=(a,b)=>a+R()*(b-a),rp=a=>a[Math.floor(R()*a.length)];
const DMAP=['HHKCCDDA','HHSCCDDA','HPPBCNNA','HPPXSNNA','HHPKCNTT','IHHSCCTT','IIHHCBPT','IIIHHPPT'];
const DK={H:'home',C:'comm',D:'dept',A:'airport',S:'subway',P:'park',B:'bank',N:'night',X:'station',K:'school',T:'tour',I:'ind'};
const dname=id=>id==='station'?'Mumu Police Station':((S().dist.find(d=>d.id===id)||{}).n||id);
const distAt=(x,y)=>DK[DMAP[clamp(Math.floor(y/BW),0,NB-1)][clamp(Math.floor(x/BW),0,NB-1)]];
const M2KM=0.68,PX2M=.19;

/* ================= CITY ================= */
const TT=new Uint8Array(MT*MT),SOL=new Uint8Array(MT*MT),ti=(x,y)=>y*MT+x;
const rx=t=>t>=NB*BP?t-NB*BP:t%BP;
const isRoadT=(tx,ty)=>rx(tx)<4||rx(ty)<4;
const BLD=[],TREES=[],LAMPS=[],PLANES=[];
for(let ty=0;ty<MT;ty++)for(let tx=0;tx<MT;tx++){
 if(isRoadT(tx,ty)){TT[ti(tx,ty)]=0;continue}
 const lx=tx%BP,ly=ty%BP;TT[ti(tx,ty)]=(lx===4||lx===13||ly===4||ly===13)?1:2;
}
function setT(bx,by,x,y,w,h,t){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){TT[ti(bx*BP+5+i,by*BP+5+j)]=t;if(t===5)SOL[ti(bx*BP+5+i,by*BP+5+j)]=1}}
function addB(bx,by,x,y,w,h,H,col,roof,kind){
 for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)SOL[ti(bx*BP+5+i,by*BP+5+j)]=1;
 BLD.push({x:(bx*BP+5+x)*TS,y:(by*BP+5+y)*TS,w:w*TS,h:h*TS,H,col,roof,kind:kind||'',seed:R(),d:DK[DMAP[by][bx]]});
}
for(let by=0;by<NB;by++)for(let bx=0;bx<NB;bx++){
 const k=DMAP[by][bx];
 if(k==='H'){setT(bx,by,0,0,8,8,2);for(const [x,y] of [[0,0],[4,0],[0,4],[4,4]]){if(R()<.85)addB(bx,by,x+(R()<.5?0:1),y+(R()<.5?0:1),3,3,rr(1,2.4),'#e6dcc8',rp(['#b5523b','#7a4a3a','#4f6d4a','#5a5f7a','#a8743a','#c26a3c']),'house')}}
 if(k==='C'){setT(bx,by,0,0,8,8,4);addB(bx,by,0,0,4,8,rr(6,10),'#6f88aa',rp(['#56657a','#4a5566','#606a78']),'tower');addB(bx,by,5,0,3,rr(3,6)|0,rr(4,7),'#8c95a3','#6a7280','tower')}
 if(k==='D'){setT(bx,by,0,0,8,8,4);addB(bx,by,0,0,8,6,6.5,'#cdb88c','#a3916a','dept')}
 if(k==='A'){setT(bx,by,0,0,8,8,7);addB(bx,by,0,0,8,2,2,'#d9dde6','#9aa7bd','term');PLANES.push([(bx*BP+9)*TS,(by*BP+10)*TS])}
 if(k==='S'){setT(bx,by,0,0,8,8,4);addB(bx,by,3,3,2,2,1,'#2f8a5a','#256d48','subway')}
 if(k==='P'){setT(bx,by,0,0,8,8,2);setT(bx,by,2,2,4,3,5)}
 if(k==='B'){setT(bx,by,0,0,8,8,4);addB(bx,by,1,1,6,4,4,'#e6dcc0','#b8a77a','bank')}
 if(k==='N'){setT(bx,by,0,0,8,8,4);addB(bx,by,0,0,3,4,3,'#6a5a7a','#7a3a8a','night');addB(bx,by,4,0,4,3,4,'#5a5a72','#a33a6a','night');addB(bx,by,0,5,4,3,2,'#6a6a78','#3a3a9a','night');addB(bx,by,5,4,3,4,3,'#705a6a','#9a3a5a','night')}
 if(k==='K'){setT(bx,by,0,0,8,8,6);addB(bx,by,0,0,8,3,3,'#e3c9a0','#9a6a4a','school')}
 if(k==='T'){setT(bx,by,0,0,8,8,4);addB(bx,by,1,1,6,4,2,'#c9a06a','#2f5a5a','palace');addB(bx,by,3,6,2,1,1,'#b0503a','#2f5a5a','palace')}
 if(k==='I'){setT(bx,by,0,0,8,8,3);addB(bx,by,0,0,5,5,3,'#9a9ea6','#7d828c','factory');addB(bx,by,6,0,2,6,2,'#a6a08a','#8a846a','factory')}
 if(k==='X'){setT(bx,by,0,0,8,8,3);addB(bx,by,0,0,8,3,3,'#e9edf5','#2f5bb7','police')}
}
for(let ty=0;ty<MT;ty++)for(let tx=0;tx<MT;tx++){const t=TT[ti(tx,ty)];if(SOL[ti(tx,ty)])continue;
 const d=distAt(tx*TS,ty*TS);if((t===2&&R()<(d==='park'?.35:.12))||(t===4&&R()<.06))TREES.push([tx*TS+8+rr(-3,3),ty*TS+8+rr(-3,3),rr(6,9)])}
for(let by=0;by<NB;by++)for(let bx=0;bx<NB;bx++)for(const [x,y] of [[72,72],[216,72],[72,216],[216,216],[144,72],[144,216],[72,144],[216,144]])LAMPS.push([bx*BW+x,by*BW+y]);
const STN={x:3*BW+80,y:3*BW+80,w:128,h:128};
const inStation=(x,y)=>x>STN.x-14&&x<STN.x+STN.w+14&&y>STN.y+40&&y<STN.y+STN.h+14;
function solid(x,y){if(x<0||y<0||x>=MPX||y>=MPX)return true;return SOL[ti(x>>4,y>>4)]===1}

/* ground prerender */
const G=document.createElement('canvas');G.width=G.height=MPX;
const MMc=document.createElement('canvas');MMc.width=MMc.height=MT;
(function(){
 const g=G.getContext('2d'),m=MMc.getContext('2d');
 const COL=['#3a3d44','#a39e95','#3d7a45','#565a62','#b9b09f','#2d69a3','#bf8455','#474a52'];
 const MMC=['#2a2c33','#8f8a82','#3f7546','#4a4d55','#a8a090','#2d69a3','#a8744a','#3e4148'];
 for(let ty=0;ty<MT;ty++)for(let tx=0;tx<MT;tx++){
  const t=TT[ti(tx,ty)],px=tx*TS,py=ty*TS;g.fillStyle=COL[t];g.fillRect(px,py,TS,TS);m.fillStyle=SOL[ti(tx,ty)]&&t!==5?'#c9c4ba':MMC[t];m.fillRect(tx,ty,1,1);
  if(t===0){const vx=rx(tx),vy=rx(ty),inV=vx<4,inH=vy<4;
   if(inV&&!inH){g.fillStyle='#e2c23a';if(vx===1)g.fillRect(px+14,py,1,TS);if(vx===2)g.fillRect(px+1,py,1,TS);
    if(vy===4||vy===13){g.fillStyle='#d8d8d8';g.fillRect(px+2,py+2,4,12);g.fillRect(px+10,py+2,4,12)}
    else if(vx===0||vx===3){g.fillStyle='#6b6e75';if(ty%2)g.fillRect(vx?px+14:px+1,py+2,1,10)}}
   if(inH&&!inV){g.fillStyle='#e2c23a';if(vy===1)g.fillRect(px,py+14,TS,1);if(vy===2)g.fillRect(px,py+1,TS,1);
    if(vx===4||vx===13){g.fillStyle='#d8d8d8';g.fillRect(px+2,py+2,12,4);g.fillRect(px+2,py+10,12,4)}
    else if(vy===0||vy===3){g.fillStyle='#6b6e75';if(tx%2)g.fillRect(px+2,vy?py+14:py+1,10,1)}}
   if(inH&&inV){g.fillStyle='#363940';if((tx+ty)%2)g.fillRect(px,py,TS,TS)}
  }
  if(t===1){g.fillStyle='#8f8a82';g.fillRect(px,py,TS,1);g.fillRect(px,py,1,TS);g.fillRect(px+8,py,1,TS);
   g.fillStyle='#6e6a64';if(tx>0&&TT[ti(tx-1,ty)]===0)g.fillRect(px,py,2,TS);if(tx<MT-1&&TT[ti(tx+1,ty)]===0)g.fillRect(px+14,py,2,TS);if(ty>0&&TT[ti(tx,ty-1)]===0)g.fillRect(px,py,TS,2);if(ty<MT-1&&TT[ti(tx,ty+1)]===0)g.fillRect(px,py+14,TS,2)}
  if(t===2){for(let i=0;i<6;i++){g.fillStyle=R()<.5?'#34703d':'#4a8a50';g.fillRect(px+(R()*15|0),py+(R()*15|0),1,2)}}
  if(t===3){g.fillStyle='#d8d8d8';g.fillRect(px,py+2,1,12)}
  if(t===4){g.fillStyle='#ada492';if((tx+ty)%2)g.fillRect(px,py,8,8),g.fillRect(px+8,py+8,8,8)}
  if(t===5){g.fillStyle='#4a86bd';g.fillRect(px+3+(R()*6|0),py+5,5,1);g.fillRect(px+1+(R()*6|0),py+11,4,1)}
  if(t===6){g.fillStyle='#e8dcc8';if(tx%BP===5||tx%BP===12)g.fillRect(px+7,py,1,TS);if(ty%BP===8||ty%BP===12)g.fillRect(px,py+7,TS,1)}
  if(t===7){g.fillStyle='#d8b830';if(ty%BP===8)g.fillRect(px+2,py+7,8,2)}
 }
 for(const [x,y] of PLANES){g.fillStyle='#eef1f6';g.fillRect(x-3,y-26,6,52);g.fillRect(x-28,y-6,56,8);g.fillRect(x-10,y+18,20,4);g.fillStyle='#2f5bb7';g.fillRect(x-3,y-26,6,4)}
 for(const b of BLD){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(b.x+3,b.y+3,b.w,b.h)}
 g.fillStyle='#e9edf5';g.font='bold 14px sans-serif';g.textAlign='center';g.fillText('POLICE',STN.x+64,STN.y+122);
 for(let i=0;i<4;i++){g.fillStyle='#f5f5f5';g.fillRect(STN.x+14+i*28,STN.y+60,1,30)}
})();

/* ================= SPRITES ================= */
const SPC=new Map();
function carSpr(col,kind){
 const key=col+kind;let c=SPC.get(key);if(c)return c;
 const L=kind==='bus'?40:kind==='truck'?28:24,W=12;c=document.createElement('canvas');c.width=W;c.height=L;const x=c.getContext('2d');
 const body=kind==='police'?'#f2f4f8':col;
 x.fillStyle='#0e0f14';x.fillRect(0,1,W,L-2);x.fillRect(1,0,W-2,L);
 x.fillStyle=body;x.fillRect(1,1,W-2,L-2);
 x.fillStyle=sh(body,-.22);x.fillRect(1,2,1,L-4);x.fillRect(W-2,2,1,L-4);
 if(kind==='bus'){x.fillStyle='#24344f';x.fillRect(2,2,W-4,3);for(let i=0;i<6;i++){x.fillRect(1,8+i*5,1,3);x.fillRect(W-2,8+i*5,1,3)}x.fillStyle=sh(body,.15);x.fillRect(2,6,W-4,L-8)}
 else if(kind==='truck'){x.fillStyle='#24344f';x.fillRect(2,3,W-4,3);x.fillStyle='#b9bcc4';x.fillRect(1,10,W-2,L-11);x.fillStyle='#8e9199';for(let i=0;i<4;i++)x.fillRect(2,12+i*4,W-4,1)}
 else{x.fillStyle='#24344f';x.fillRect(2,6,W-4,4);x.fillStyle='#2b3d5c';x.fillRect(2,L-8,W-4,3);x.fillStyle=sh(body,.14);x.fillRect(2,10,W-4,L-18)}
 if(kind==='police'){x.fillStyle='#2f5bb7';x.fillRect(1,3,1,L-6);x.fillRect(W-2,3,1,L-6);x.fillStyle='#f5c518';x.fillRect(1,L/2,1,3);x.fillRect(W-2,L/2,1,3);x.fillStyle='#d42';x.fillRect(2,12,4,2);x.fillStyle='#24f';x.fillRect(6,12,4,2)}
 if(kind==='taxi'){x.fillStyle='#ffe066';x.fillRect(4,13,4,2)}
 if(kind==='amb'){x.fillStyle='#f4f4f4';x.fillRect(1,1,W-2,L-2);x.fillStyle='#e03030';x.fillRect(1,8,1,L-10);x.fillRect(W-2,8,1,L-10);x.fillRect(5,12,2,6);x.fillRect(3,14,6,2);x.fillStyle='#24344f';x.fillRect(2,3,W-4,3);x.fillStyle='#d42';x.fillRect(2,7,4,1);x.fillStyle='#24f';x.fillRect(6,7,4,1)}
 if(kind==='plow'){x.fillStyle='#f08a24';x.fillRect(0,0,W,3);x.fillStyle='#24344f';x.fillRect(2,4,W-4,3);x.fillStyle='#e8b020';x.fillRect(1,8,W-2,L-9);x.fillStyle='#5a5d66';for(let i=0;i<4;i++)x.fillRect(2,12+i*4,W-4,2);x.fillStyle='#ffa000';x.fillRect(4,9,4,1)}
 if(kind==='tow'){x.fillStyle='#24344f';x.fillRect(2,3,W-4,3);x.fillStyle='#e8b020';x.fillRect(1,7,W-2,4);x.fillStyle='#5a5d66';x.fillRect(1,11,W-2,L-12);x.fillStyle='#2a2a30';x.fillRect(5,12,2,L-13);x.fillStyle='#ffa000';x.fillRect(3,8,6,1)}
 x.fillStyle='#fff6c0';x.fillRect(2,0,2,1);x.fillRect(W-4,0,2,1);x.fillStyle='#d22';x.fillRect(2,L-1,2,1);x.fillRect(W-4,L-1,2,1);
 SPC.set(key,c);return c;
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
const PL={x:STN.x+64,y:STN.y+62,ang:0,car:null,ph:0,vx:0,vy:0};
const MU={x:PL.x-12,y:PL.y+8,ang:0,ph:0};
const CARS=[['Morning','#e9e9e9'],['Avante','#3a5ba8'],['Sonata','#1c1c22'],['Grandeur','#5a5d66'],['K5','#a8302c'],['Sportage','#2f6a4a'],['Carnival','#d9d9dc'],['Import sedan','#121216'],['Ray','#e8c84a'],['Tucson','#6a4a8a']];
const HANG='ABCDEFGHJKLMNPRSTUVWXYZABCDEFGHJKLMN'.split('');
const plate=()=>`${ri(10,399)}${pick(HANG)} ${ri(1000,9999)}`;
const SUR=["Kim", "Lee", "Park", "Choi", "Jung", "Kang", "Cho", "Yoon", "Jang", "Lim", "Han", "Oh", "Seo", "Shin", "Kwon", "Hwang", "Ahn", "Song", "Ryu", "Hong"],GMN='Minjun,Seojun,Doyun,Hyunwoo,Jiho,Junhyuk,Taeyun,Gunwoo,Sungmin,Donghyun,Jaewon,Seungho,Youngsoo,Sangchul'.split(','),GFN='Seoyeon,Jiwoo,Haeun,Sua,Minseo,Jimin,Yerin,Chaewon,Yujin,Sohee,Dain,Eunbi,Mikyung,Junghee'.split(',');
const JOBS=['Office worker','Shop owner','Student','Delivery rider','Taxi driver','Civil servant','Nurse','Salesperson','Freelancer','Homemaker','Site manager','Restaurant owner'];
const SHIRTS=['#e0574f','#3fcf8e','#f5c518','#9a6ad6','#f08a3c','#e8edf7','#4ab0d9','#555b6e','#d9d0b8'];
function genDriver(dist,car){
 const h=S().min/60,night=h>=22||h<5,morn=h>=5&&h<9;
 let p=dist==='night'?(night?.28:.08):night?.1:morn?.06:.025;
 const drunk=Math.random()<p,g=Math.random()<.3?'f':'m';
 let bac=0;if(drunk)bac=.026+Math.pow(Math.random(),1.5)*.17;else if(Math.random()<.12)bac=rnd(.004,.022);
 bac=Math.round(bac*1000)/1000;
 const pers=bac>=.03?pick(['calm','deny','deny','argue','nervous','refuse']):pick(['calm','calm','nervous','busy','calm']);
 return {name:pick(SUR)+' '+pick(g==='f'?GFN:GMN),g,age:ri(21,68),job:pick(JOBS),car:car.model,col:car.col,plate:car.plate,bac,pers,
  mouthwash:bac<.02&&Math.random()<.07,flee:bac>=.08&&Math.random()<.22,recent:bac>0&&Math.random()<.55,
  lic:Math.random()<.025?'No license':Math.random()<.02?'License suspended':'Valid',belt:Math.random()<.18,phone:Math.random()<.1,hard:Math.random()<.4,
  look:{k:'cit',s:pick(M.SKIN),h:pick(M.HAIR),f:g==='f',u:pick(SHIRTS),p:pick(['#2b3350','#5a4632','#334a3a','#1c1c26'])}};
}
function mkCar(o){const m=pick(CARS);return Object.assign({id:++FS.cid,x:0,y:0,ang:0,spd:0,vx:0,vy:0,kind:'civ',col:m[1],model:m[0],plate:plate(),state:'drive',dir:0,lane:0,dec:'',turn:-1,stopT:0,w:12,l:24,vmax:rnd(70,95),hp:100,siren:false,drv:null,po:0},o)}
function sig(i,j,vert){const t=(FS.t+((i*7+j*3)%15)+15)%15;if(vert)return t<6?'g':t<7.5?'y':'r';return t<7.5?'r':t<13.5?'g':'y'}
function laneOf(dir,road){return road*BW+(dir===1||dir===2?16:48)}

/* ================= SPAWN ================= */
function spawnCiv(cx0,cy0,minD,maxD){
 const CX=cx0??PL.x,CY=cy0??PL.y,MN=minD??330,MX=maxD??700;
 for(let tries=0;tries<16;tries++){
  const vert=Math.random()<.5,dir=vert?pick([1,3]):pick([0,2]);
  const along=vert?CY:CX,cross=vert?CX:CY;
  const road=clamp(Math.round((cross+rnd(-MX,MX)-32)/BW),0,NB),lane=laneOf(dir,road);
  const pos=clamp(along+rnd(-MX,MX),30,MPX-30);
  const x=vert?lane:pos,y=vert?pos:lane;
  if(Math.hypot(x-PL.x,y-PL.y)<330||Math.hypot(x-CX,y-CY)<MN||Math.hypot(x-CX,y-CY)>MX*1.3)continue;
  if(FS.cars.some(c=>Math.hypot(c.x-x,c.y-y)<50))continue;
  const r=Math.random(),kind=cx0===undefined&&r<.035?'police':r<.08?'taxi':r<.12?'bus':r<.17?'truck':'civ';
  const c=mkCar({x,y,dir,lane,ang:DA[dir],kind,spd:40});if(kind==='civ'){c.runner=Math.random()<.07;c.speeder=Math.random()<.08;if(c.speeder)c.vmax=rnd(122,140)}
  if(kind==='taxi'){c.col='#f08a24';c.model='Taxi'}if(kind==='bus'){c.col='#2f9a5a';c.model='City bus';c.l=40}if(kind==='truck'){c.col='#3f6fc0';c.model='Porter truck';c.l=28}if(kind==='police'){c.col='#f2f4f8';c.model='Patrol car';c.plate=`Police ${ri(10,99)}-${ri(10,99)}`;c.call=pick(['Mumu 2','Mumu 4','Mumu 6','Mumu 8']);c.vmax=80}
  FS.cars.push(c);return c;
 }
 return null;
}
function spawnPed(kind,x,y){
 const bx=clamp(Math.floor(PL.x/BW)+ri(-2,2),0,NB-1),by=clamp(Math.floor(PL.y/BW)+ri(-2,2),0,NB-1);
 const p={x:0,y:0,bx,by,t:rnd(0,576),sp:rnd(16,28)*(Math.random()<.5?1:-1),col:pick(SHIRTS),hair:pick(M.HAIR),ph:0,ang:0,ox:0,oy:0,down:0,kind:kind||'ped'};
 if(x!==undefined){p.x=x;p.y=y;p.fixed=1;p.sp=0}else ringPos(p);
 FS.peds.push(p);return p;
}
function thiefAI(p,dt){
 if(p.state==='caught'){return}
 const tg=PL.car||PL,d=Math.hypot(p.x-tg.x,p.y-tg.y);
 if(!p.run&&d<85){p.run=1;p.fixed=0;FS.footSus=p;ftoast('The suspect is running! Chase him','bad');M.sfx('radio')}
 if(!p.run)return;
 let dx=p.x-tg.x,dy=p.y-tg.y;const m=Math.hypot(dx,dy)||1;dx/=m;dy/=m;const st=76*dt;
 p.ck=(p.ck||0)+dt;if(p.ck>.5){p.ck=0;if(Math.hypot(p.x-(p.lx??p.x+9),p.y-(p.ly??p.y))<4){p.ra=Math.random()*Math.PI*2;p.rt=.8}p.lx=p.x;p.ly=p.y}
 if(p.rt>0){p.rt-=dt;const ox=Math.sin(p.ra),oy=-Math.cos(p.ra);dx=dx*.3+ox;dy=dy*.3+oy;const mm=Math.hypot(dx,dy)||1;dx/=mm;dy/=mm}
 const free=(x,y)=>!solid(x-3,y-3)&&!solid(x+3,y-3)&&!solid(x-3,y+3)&&!solid(x+3,y+3);
 for(const a of [Math.sin(FS.t*1.3)*.4,.45,-.45,.9,-.9,1.35,-1.35,1.8,-1.8,2.3,-2.3,2.8]){const c=Math.cos(a),s2=Math.sin(a),vx=dx*c-dy*s2,vy=dx*s2+dy*c;if(free(p.x+vx*st,p.y+vy*st)){p.x+=vx*st;p.y+=vy*st;p.ang=Math.atan2(vx,-vy);break}}
 p.ph+=dt*12;
 const dp=Math.hypot(p.x-PL.x,p.y-PL.y);let by=null;
 if(!PL.car&&dp<10)by='Tackled';else if(PL.car&&dp<18&&Math.hypot(PL.car.vx,PL.car.vy)<70)by='Blocked with the patrol car';else if(FS.mumuOn&&!PL.car&&Math.hypot(p.x-MU.x,p.y-MU.y)<9)by='Mumu blocked the way';
 if(by){p.state='caught';p.run=0;p.fixed=1;FS.footSus=null;M.sfx('win');ftoast(`Suspect ${by}! Go over and arrest`,'good');if(by.startsWith('Mumu'))M.sfx('bark');return}
 if(dp>450){p.lost=(p.lost||0)+dt;if(p.lost>15){p.gone=1;FS.footSus=null;FS.score-=8;radio('Lost the suspect on foot','bad')}}else p.lost=0;
}
function ringPos(p){const x0=p.bx*BW+72,y0=p.by*BW+72,w=144;let t=((p.t%576)+576)%576,x,y,a;
 if(t<w){x=x0+t;y=y0;a=Math.PI/2}else if(t<2*w){x=x0+w;y=y0+t-w;a=Math.PI}else if(t<3*w){x=x0+w-(t-2*w);y=y0+w;a=-Math.PI/2}else{x=x0;y=y0+w-(t-3*w);a=0}
 if(p.sp<0)a+=Math.PI;p.x=x+p.ox;p.y=y+p.oy;p.ang=a}
function initCity(){
 FS.cars=[];FS.peds=[];
 for(let i=0;i<3;i++)FS.cars.push(mkCar({x:STN.x+30+i*34,y:STN.y+98,ang:Math.PI,kind:'police',col:'#f2f4f8',model:'Patrol car',plate:`Police ${ri(10,99)}-${ri(10,99)}`,state:'parked',spd:0}));
 for(let i=0;i<26;i++)spawnCiv();for(let i=0;i<26;i++)spawnPed();
}

/* ================= AI ================= */
function decide(c,kk){
 const vert=c.dir%2===1,road=Math.round((c.lane-32)/BW);
 const Ix=vert?road:kk,Iy=vert?kk:road;
 const can=d=>d===0?Ix<NB:d===2?Ix>0:d===1?Iy<NB:Iy>0;
 const right=(c.dir+1)%4,left=(c.dir+3)%4;
 const op=[[c.dir,c.state==='flee'?.5:.6],[right,.22],[left,.18]].filter(o=>can(o[0]));
 let tot=op.reduce((a,o)=>a+o[1],0),r=Math.random()*tot;c.turn=op.length?op[op.length-1][0]:(c.dir+2)%4;
 for(const o of op){r-=o[1];if(r<=0){c.turn=o[0];break}}c.I=[Ix,Iy];
 if(c.state==='unit'&&FS.suspect&&op.length&&Math.random()<.88){const tx=FS.suspect.x-c.x,ty=FS.suspect.y-c.y;let best=-1e9;for(const o of op){const sc=DV[o[0]][0]*tx+DV[o[0]][1]*ty;if(sc>best){best=sc;c.turn=o[0]}}}
}
function aiCar(c,dt){
 if(c.state==='parked'||c.state==='wreck'||c.state==='caught'||c.state==='check'||c.state==='pulled'||c.state==='block'){c.spd=0;c.vx=c.vy=0;return}
 if(c===PL.car)return;
 if(c.stopT>0){c.stopT-=dt;c.spd=Math.max(0,c.spd-200*dt)}
 const [fx,fy]=DV[c.dir],flee=c.state==='flee'||c.state==='unit',unit=c.state==='unit';
 let gap=999;
 let gob=null;const look=(ox,oy,lw,ob)=>{const dx=ox-c.x,dy=oy-c.y,al=dx*fx+dy*fy,lat=Math.abs(dx*fy-dy*fx);if(al>0&&lat<(lw||11)&&al<gap){gap=al;gob=ob||null}};
 for(const o of FS.cars)if(o!==c&&!(unit&&o===FS.suspect))look(o.x,o.y,0,o);
 let bar=null;if(FS.barriers)for(const br of FS.barriers){const g0=gap;look(br.x,br.y,34,null);if(gap<g0)bar=br}
 if(!PL.car)look(PL.x,PL.y,9);
 const cp=FS.cp;
 if(cp&&c.state==='drive'&&c.kind!=='police'&&c.cpDone!==cp.id){
  const vert=c.dir%2===1;
  if(cp.axis===(vert?'v':'h')&&Math.abs(c.lane-laneOf(c.dir,cp.road))<5){
   const along=vert?c.y:c.x,line=cp.pos+(c.dir===1||c.dir===0?-16:16),d=(line-along)*(c.dir===1||c.dir===0?1:-1);
   if(d>-6){
    if(!c.drv)c.drv=genDriver(distAt(c.x,c.y),c);
    if(d<170&&!c.fleeChk){c.fleeChk=1;if(c.drv.flee){startFlee(c,true);return}}
    if(d+14<gap)gap=d+14;
    if(d<19&&c.spd<8&&!FS.cars.some(o=>o!==c&&o.state==='check'&&o.dir===c.dir)){c.state='check';c.spd=0;M.sfx('click');ftoast(`${c.model} ${c.plate}  stopped · awaiting test`)}
   }
  }
 }
 if(c.state==='drive'){const v2=c.dir%2===1,p2=v2?c.y:c.x;let k2,e2;if(c.dir<2){k2=Math.ceil(p2/BW);e2=k2*BW-p2}else{k2=Math.floor((p2-64)/BW);e2=p2-(k2*BW+64)}
  let L=null;if(k2>=0&&k2<=NB&&e2<110){const rd=Math.round((c.lane-32)/BW);L=sig(v2?rd:k2,v2?k2:rd,v2);
   if(!c.runner&&e2>0&&(L==='r'||(L==='y'&&e2>50))&&e2+2<gap)gap=e2+2}
  if(c.runner&&c.pe>0&&c.pe<25&&e2>c.pe+60&&c.pL==='r'&&!c.viol&&Math.hypot(c.x-PL.x,c.y-PL.y)<320){c.viol=1;ftoast(`Red-light violation witnessed! ${c.model} ${c.plate} — stop it with the siren`,'warn');M.sfx('radio')}
  c.pe=e2;c.pL=L}
 let slow=1;
 for(const cl of FS.calls){const sc=cl.scene;if(!sc||c.state!=='drive')continue;if(sc.tri){const dx=sc.tri.x-c.x,dy=sc.tri.y-c.y,al=dx*fx+dy*fy,lat=Math.abs(dx*fy-dy*fx);if(al>-10&&al<140&&lat<22)slow=.4}
  for(const pc of FS.cars){if(pc.kind==='police'&&pc.siren&&pc.state==='parked'){const dx=pc.x-c.x,dy=pc.y-c.y,al=dx*fx+dy*fy,lat=Math.abs(dx*fy-dy*fx);if(al>0&&al<130&&lat<22)slow=Math.min(slow,.5)}}}
 if(gob&&gob.state==='wreck'&&gob.scene&&!c.sec&&c.spd>48&&gap<42&&c.state==='drive'){c.sec=1;const sc=gob.scene,p=(M.dark()>.2||S().weather!=='Clear')?.5:.25;
  if(Math.random()<p&&sc.wrecks.length<5){c.state='wreck';c.scene=sc;c.spd=0;sc.second++;sc.wrecks.push(c);M.sfx('thud');ftoast('Secondary crash! Protect the rear with a warning triangle and lights','bad');radio('Control to Mumu 1, another rear-end crash behind the accident scene!','bad');return}}
 c.slow=slow;
 if(bar&&c.state==='drive'&&c.spd<3&&gap<60){c.wt=(c.wt||0)+dt;if(c.wt>2.2){c.wt=0;const rd=Math.round((c.lane-32)/BW);c.dir=(c.dir+2)%4;c.lane=laneOf(c.dir,rd);c.dec='';c.turn=-1;c.spd=10}}else if(c.spd>5)c.wt=0;
 if(c.state==='pull'){c.spd=Math.max(0,c.spd-90*dt);c.lane+=(c.pullLane-c.lane)*Math.min(1,dt*3);if(c.spd<2){c.state='pulled';M.sfx('door');ftoast('The car pulled over. Get out and make the stop')}}
 else if(c.state==='impound'){c.spd=Math.max(0,c.spd-120*dt);c.lane+=(c.pullLane-c.lane)*Math.min(1,dt*3);if(FS.t>c.gone)c.dead=1}
 else{
  const wx=S().weather,wf=wx==='Snow'?.68:wx==='Rain'?.86:1;
  const vmax=(flee?(unit?194:175):c.vmax*(c.kind==='bus'?.8:1)*(c.slow||1))*wf;
  let tgt=gap<(flee?18:30)?0:gap<80?vmax*(gap-(flee?18:30))/(flee?62:50):vmax;
  if(c.stopT>0)tgt=0;
  c.spd+=clamp(tgt-c.spd,-220*dt,(flee?140:60)*dt);
  if(c.spd<0)c.spd=0;
 }
 const vert=c.dir%2===1;
 c.x+=fx*c.spd*dt;c.y+=fy*c.spd*dt;
 const su0=unit?FS.suspect:null,dsu=su0?Math.hypot(su0.x-c.x,su0.y-c.y):999;
 if(dsu<85){c.x+=(su0.x-c.x)/dsu*70*dt;c.y+=(su0.y-c.y)/dsu*70*dt}
 else if(vert)c.x+=(c.lane-c.x)*Math.min(1,dt*5);else c.y+=(c.lane-c.y)*Math.min(1,dt*5);
 c.vx=fx*c.spd;c.vy=fy*c.spd;
 if(c.state==='drive'||c.state==='flee'||c.state==='unit'){
  const pos=vert?c.y:c.x,neg=c.dir>=2;let kk,ed;
  if(!neg){kk=Math.ceil(pos/BW);ed=kk*BW-pos}else{kk=Math.floor((pos-64)/BW);ed=pos-(kk*BW+64)}
  if(ed>0&&ed<40&&kk>=0&&kk<=NB&&c.dec!==c.dir+':'+kk){c.dec=c.dir+':'+kk;decide(c,kk)}
  if(c.turn>=0){
   if(c.turn===c.dir){if(ed>60||ed<-70)c.turn=-1}
   else{const nd=c.turn,nv=nd%2===1,lc=nv?laneOf(nd,c.I[0]):laneOf(nd,c.I[1]);
    const cur=nv?c.x:c.y;const hit=nv?((c.dir===0&&c.x>=lc)||(c.dir===2&&c.x<=lc)):((c.dir===1&&c.y>=lc)||(c.dir===3&&c.y<=lc));void cur;
    if(hit){if(nv)c.x=lc;else c.y=lc;c.dir=nd;c.lane=lc;c.turn=-1;c.spd*=.65}}
  }
 }
 let da=DA[c.dir]-c.ang;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;c.ang+=da*Math.min(1,dt*8);
 if(c.x<-40||c.y<-40||c.x>MPX+40||c.y>MPX+40)c.dead=1;
}
function callUnit(){const su=FS.suspect;if(!su||su.state!=='flee')return false;const n=FS.cars.filter(c=>c.state==='unit').length;if(n>=2)return false;
 const rd=Math.round((su.lane-32)/BW),ahead=n===0,dir=ahead?(su.dir+2)%4:su.dir,ln=laneOf(dir,rd),[fx,fy]=DV[su.dir],k=ahead?240:-200,vert=su.dir%2===1;
 let px=clamp(su.x+fx*k,40,MPX-40),py=clamp(su.y+fy*k,40,MPX-40);if(vert)px=ln;else py=ln;
 let c;if(Math.hypot(px-su.x,py-su.y)<320&&!solid(px,py)){c=mkCar({x:px,y:py,dir,lane:ln,ang:DA[dir]});FS.cars.push(c)}else c=spawnCiv(su.x,su.y,180,380);if(!c)return false;c.kind='police';c.col='#f2f4f8';c.model='Backup unit';c.plate=`Police ${ri(10,99)}-${ri(10,99)}`;c.state='unit';c.siren=true;c.l=24;c.call=n?'Mumu 5':'Mumu 3';c.spd=60;c.dec='';
 radio(`${c.call}, backup en route. Heading toward the fleeing car.`,'good','Control copies. Join up with Mumu 1.');return true}
/* ---------- 불꽃축제 인파 관리 ---------- */
function newFest(){const bl=blocksOf('tour').concat(blocksOf('park'));if(!bl.length)return;const [bx,by]=pick(bl),cx=bx*BW+144,cy=by*BW+144;
 FS.fest={bx,by,x:cx,y:cy,state:'call',roads:[[cx,by*BW+32,'h'],[(bx+1)*BW+32,cy,'v'],[cx,(by+1)*BW+32,'h'],[bx*BW+32,cy,'v']],closed:[0,0,0,0],hot:25,hx:bx*BW+72,hy:by*BW+216,inc:0,eased:0,t:0,dur:110,kid:null,kidOk:0,fw:0,cd:0,pts:[]};
 radio(`Control to Mumu 1, ${dname(DK[DMAP[by][bx]])} fireworks festival crowd safety support needed. Large crowd gathering.`,'warn','Mumu 1, en route.');if(!FS.target||!FS.target.type)FS.target={x:cx,y:cy,label:'Fireworks festival'}}
function festStart(f){f.state='active';me('On scene at the fireworks festival. Starting road closures and crowd management.');
 for(let i=0;i<46;i++){let x,y,k=0;do{x=f.bx*BW+rnd(84,204);y=f.by*BW+rnd(84,204);k++}while(solid(x,y)&&k<20);const p=spawnPed('crowd',x,y);p.fixed=0;p.kind='crowd';p.home=[f.bx,f.by];p.ang=rnd(0,6.28)}}
function festUpdate(f,dt){
 if(f.state==='call'){if(Math.hypot(PL.x-f.x,PL.y-f.y)<280)festStart(f);return}
 if(f.state!=='active')return;f.t+=dt;f.cd=Math.max(0,f.cd-dt);
 f.hot+=dt*(2.6+f.closed.filter(c=>!c).length*.5);if(f.hot>=100){f.inc++;f.hot=55;M.sfx('fail');radio('Control to Mumu 1, crowd crush risk at the subway-side exit! Disperse immediately!','bad')}
 if(f.t>32&&!f.kid){f.kid=spawnPed('child',f.hx+rnd(-20,20),f.hy-rnd(30,60));f.kid.fixed=1;radio('Control to Mumu 1, lost child reported at the festival. Boy, 7, yellow hat.','warn','Mumu 1, searching.')}
 if(f.t>14&&f.t<f.dur-4){f.fw-=dt;if(f.fw<=0){f.fw=rnd(.6,1.5);FS.bursts.push({x:f.x+rnd(-90,90),y:f.y+rnd(-90,90),t:0,c:pick(['#ff4f6a','#ffd34f','#4fd8ff','#b06aff','#7dff6a','#ffffff']),n:ri(18,30)});if(Math.random()<.7)M.sfx('firework')}}
 if(f.t>=f.dur)festEnd(f);
}
function festEnd(f){f.state='done';const pts=f.pts;f.closed.forEach((c,i)=>pts.push([`${['North','East','South','West'][i]}road closed`,c?8:-8]));
 if(f.inc)pts.push([`Crowd crush risk ${f.inc}x`,-15*f.inc]);else pts.push(['No crowd incidents',15]);
 pts.push([`Crowd guidance ${f.eased}x`,Math.min(15,f.eased*3)]);
 if(f.kid&&!f.kidOk)pts.push(['Lost child not found',-10]);
 FS.peds.forEach(p=>{if(p.kind==='crowd')p.gone=1});if(f.kid&&!f.kidOk)f.kid.gone=1;FS.barriers=[];FS.fest=null;FS.target=null;
 const s=S();s.stats.solved++;s.today.solved++;s.field.calls++;const d=s.dist.find(z=>z.id===DK[DMAP[f.by][f.bx]]);if(d)d.sat=clamp(d.sat+(f.inc?-2:4),0,100);
 me('Fireworks over. Visitors have gone home, roads reopened.');done({title:'Fireworks festival safety',pts},'<div class="clue">The keys to large-event safety: cut off vehicle routes, spread the crowd across exits, and handle lost children and emergencies.</div>')}
/* ---------- 집회·시위 관리 ---------- */
const DSTEP=['','Ask organizer to declare the end','Request voluntary dispersal (police broadcast)','1st dispersal order','2nd dispersal order','3rd dispersal order','Direct dispersal (riot unit)'];
function newRally(){const bl=blocksOf('subway').concat(blocksOf('comm'),blocksOf('bank'));if(!bl.length)return;const [bx,by]=pick(bl),x=bx*BW+144,lawful=Math.random()<.5;
 FS.rally={bx,by,x,y:by*BW+60,lawful,state:'call',tension:lawful?15:45,t:0,dur:lawful?110:150,line:[0,0],lp:[[x-62,by*BW+40],[x+62,by*BW+40]],riot:0,step:0,talk:0,inc:0,ev:0,arr:0,wrong:0,pts:[],topic:lawful?'Residents’ livelihood rally (reported)':'Rally to halt construction (unreported, blocking road)'};
 radio(`Control to Mumu 1, ${dname(DK[DMAP[by][bx]])} ${lawful?'reported outdoor rally about to start. Maintain order and manage traffic.':'unreported rally blocking the road. Check the scene.'}`,'warn','Mumu 1, en route.')}
function rallyStart(r){r.state='active';me(`On scene at the rally. About ${r.lawful?'60':'80'}.`);
 const n=r.lawful?36:44;for(let i=0;i<n;i++){let x,y,k=0;do{x=r.x+rnd(-60,60);y=r.lawful?r.by*BW+rnd(84,150):r.by*BW+rnd(8,120);k++}while(solid(x,y)&&k<20);const p=spawnPed('protest',x,y);p.kind='protest';p.fixed=0;p.home=[r.x,r.y];p.col=pick(['#e0574f','#f5c518','#e8edf7','#3fcf8e','#4ab0d9'])}
 r.leader=spawnPed('leader',r.x,r.lawful?r.by*BW+80:r.by*BW+52);r.leader.col='#f5c518';
 if(!r.lawful){(FS.barriers=FS.barriers||[]).push({x:r.x-78,y:r.by*BW+32,axis:'h',crowd:1},{x:r.x+78,y:r.by*BW+32,axis:'h',crowd:1})}}
function rallyUpdate(r,dt){
 if(r.state==='call'){if(Math.hypot(PL.x-r.x,PL.y-r.y)<280)rallyStart(r);return}
 if(r.state!=='active')return;r.t+=dt;
 const lineOk=r.line[0]&&r.line[1];r.tension+=dt*((r.lawful?.35:1.1)+(lineOk?-.2:.4));r.tension=clamp(r.tension,0,100);
 if(r.tension>=100){r.inc++;r.tension=70;M.sfx('thud');radio('Control to Mumu 1, scuffle at the rally! Act now!','bad')}
 if(!r.lawful&&r.tension>65&&!r.vio){r.vio=1;const ps=FS.peds.filter(p=>p.kind==='protest');for(let i=0;i<2&&ps.length;i++){const p=ps.splice(ri(0,ps.length-1),1)[0];p.violent=1;p.col='#2a2a33'}radio('Control, Mumu 1. Some participants are pushing the police line with steel pipes.','bad','Control copies. Collect evidence, then arrest in the act.')}
 r.ch=(r.ch||0)-dt;if(r.ch<=0){r.ch=3.2;if(Math.hypot(PL.x-r.x,PL.y-r.y)<320)M.sfx('chant')}
 if(r.lawful&&r.t>=r.dur){rallyEnd(r,'The organizers declared the rally over and dispersed on their own.')}
 if(!r.lawful&&r.t>=r.dur){rallyEnd(r,'Time ran out without dispersal; another unit took over.')}
}
function rallyBroadcast(r,k){const exp=r.step+1;
 if(r.lawful){r.wrong++;r.pts.push([`Peaceful reported rally: '${DSTEP[k]}' — infringes freedom of assembly`,-30]);r.tension=Math.min(100,r.tension+30);M.radioSay('Disperse immediately.');ftoast('A lawful rally is not subject to dispersal!','bad');return}
 if(k===6&&!r.riot){r.pts.push(['Direct dispersal without a riot unit',-10]);ftoast('A riot unit must be deployed first','warn');return}
 if(k!==exp){r.wrong++;r.pts.push([`Procedure out of order: ${DSTEP[k]} (next step: ${DSTEP[exp]})`,-20]);ftoast(`Wrong order. Next step is '${DSTEP[exp]}'`,'bad')}
 r.step=Math.max(r.step,k);
 const say=['','Attention organizers. Please declare this rally over.','This rally was not reported and is occupying the roadway. Please disperse voluntarily.','This is the 1st dispersal order. Disperse immediately.','This is the 2nd dispersal order. Disperse immediately.','This is the 3rd dispersal order. If you do not comply, we will disperse you directly.','We are now beginning direct dispersal. Please move safely.'][k];
 M.radioSay(say);ftoast('Police broadcast: '+say,'warn');
 if(k>=2){const ps=FS.peds.filter(p=>p.kind==='protest'&&!p.violent);const go=Math.ceil(ps.length*(k===6?1:.22));for(let i=0;i<go;i++)ps[i].gone=1}
 if(k===6){r.pts.push(['Lawful procedure followed (end request → voluntary dispersal → 3 orders → direct dispersal)',r.wrong?5:25]);later(4,()=>rallyEnd(r,'The riot unit moved participants to the sidewalk along the police line. Dispersed with no injuries.'))}}
function rallyEnd(r,msg){if(r.state==='done')return;r.state='done';const pts=r.pts;
 if(r.lawful&&!r.wrong)pts.push(['Peaceful rally protected — no dispersal attempt',20]);
 pts.push([`Police line ${r.line[0]+r.line[1]}/2`,(r.line[0]+r.line[1])*6-4]);
 pts.push([r.talk?'Dialogue police engaged':'No contact with organizers',r.talk?10:-8]);
 if(r.inc)pts.push([`Scuffles ${r.inc}x`,-15*r.inc]);else pts.push(['No clashes',12]);
 if(r.vio){const left=FS.peds.filter(p=>p.violent&&!p.gone).length;if(left)pts.push([`Violent offenders not arrested ${left}`,-6*left])}
 FS.peds.forEach(p=>{if(p.kind==='protest'||p.kind==='leader'||p.kind==='riot')p.gone=1});FS.barriers=(FS.barriers||[]).filter(b=>!b.crowd&&!b.rally);FS.rally=null;
 const s=S();s.stats.solved++;s.today.solved++;s.field.calls++;const d=s.dist.find(z=>z.id===DK[DMAP[r.by][r.bx]]);if(d)d.sat=clamp(d.sat+(r.wrong||r.inc?-3:3),0,100);
 me('Reporting end of rally situation.');done({title:r.lawful?'Reported rally kept orderly':'Unreported rally dispersed',pts},`<div class="clue">${esc(msg)}<br>Under the Assembly and Demonstration Act, dispersal is only allowed for rallies that were not reported or can no longer be kept orderly due to violence, and must follow: request to declare the end → request voluntary dispersal → 3+ dispersal orders → direct dispersal. Peaceful rallies must be protected.</div>`)}
function rallyMenu(r){FS.proc={kind:'rally',r,step:'menu'};
 show(`<h3 class="dh">Rally management</h3><p class="mut">${esc(r.topic)} · Tension ${Math.round(r.tension)}% · Left ${Math.max(0,Math.round(r.dur-r.t))}s</p>
 <div class="clue" style="font-size:13px">Police line ${r.line[0]+r.line[1]}/2 · Dialogue ${r.talk?'Done':'not yet'} · Riot unit ${r.riot?'Assign':'Unassigned'} · Current step: ${r.step?DSTEP[r.step]:'none'}</div>
 <div class="lst">${r.riot?'':opt('riot','Request riot unit','Waits behind the police line. Needed for direct dispersal')}${[1,2,3,4,5,6].map(k=>opt('d'+k,'Broadcast: '+DSTEP[k],k===r.step+1?'next step':'')).join('')}${opt('close','Close')}</div>`)}
function rallyFx(v){const P=FS.proc,r=P.r;
 if(v==='close'){FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P.step==='talk'){r.talk=1;if(v==='t1'){r.tension=Math.max(0,r.tension-35);r.pts.push(['Listened to demands, asked for safe cooperation',8])}else if(v==='t2'){r.tension=Math.min(100,r.tension+25);r.pts.push(['Threatening warning raised tension',-12])}else{r.tension=Math.max(0,r.tension-15);r.pts.push(['Explained march route and times',5])}FS.proc=null;M.RT.lock=false;M.closeModal();ftoast(`Tension ${Math.round(r.tension)}%`,v==='t2'?'bad':'good');return}
 if(P.step==='vio'){const p=P.p;if(v==='ev'){p.ev=1;r.ev++;M.sfx('shutter');FS.flash=.18;r.pts.push(['Evidence of violence collected',6]);ftoast('Evidence collected — you can arrest now','good')}else if(v==='arr'){if(!p.ev)r.pts.push(['Arrest without evidence',-6]);M.sfx('cuff');p.gone=1;r.arr++;r.pts.push(['Violent offender arrested in the act (Miranda warning)',12]);S().field.arrests++;r.tension=Math.max(0,r.tension-15);ftoast('Violent offender taken in','good')}FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(v==='riot'){r.riot=1;me('Requesting one riot police platoon.');later(6,()=>{for(let i=0;i<8;i++){const p=spawnPed('riot',r.x-56+i*16,r.by*BW+(r.lawful?66:4));p.kind='riot';p.fixed=1;p.col='#1e2f5c'}ftoast('Riot unit arrived — waiting behind the police line','good')});r.tension=Math.min(100,r.tension+5);FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(v[0]==='d'){FS.proc=null;M.RT.lock=false;M.closeModal();rallyBroadcast(r,+v.slice(1));return}
}
/* ---------- 폭설 제설차 호위 ---------- */
function newPlow(){const c=spawnCiv(PL.x,PL.y,300,520);if(!c)return;c.kind='plow';c.col='#e8b020';c.model='Snowplow';c.plate='Plow 01';c.vmax=42;c.l=28;c.siren=true;FS.plow={car:c,t:0,far:0};radio('Control to Mumu 1, escort the snowplow work zone. Follow behind with your lights on.','warn','Mumu 1, will escort.')}
function plowUpdate(dt){const P=FS.plow,c=P.car;if(c.dead){FS.plow=null;return}const d=Math.hypot(c.x-PL.x,c.y-PL.y);
 if(PL.car&&PL.car.siren&&d<95){P.t+=dt}if(d>650){P.far+=dt;if(P.far>40){radio('Snowplow escort stopped. Another unit takes over.','bad');c.kind='truck';c.siren=false;FS.plow=null;FS.score-=5;return}}else P.far=0;
 if(P.t>=35){FS.plow=null;c.siren=false;const s=S();M.earn(250);M.addXP(30);FS.score+=20;s.field.calls++;s.stats.solved++;s.today.solved++;me('Snowplow zone escort complete. Road reopened.');ftoast('Snowplow escort done! Budget +250 · Rating +20','good');M.sfx('win')}}
function startFlee(c,fromCp){
 c.state='flee';c.wanted=1;if(!c.drv)c.drv=genDriver(distAt(c.x,c.y),c);
 if(fromCp){c.dir=(c.dir+2)%4;c.lane=laneOf(c.dir,Math.round((c.lane-32)/BW));c.dec='';c.turn=-1;c.spd=30;if(FS.cp)FS.cp.st.fled++}
 FS.suspect=c;c.hp=100;c.slow=0;FS.lost=0;later(5,()=>callUnit());
 radio(`Mumu 1, ${c.model} pursuing a fleeing car! Requesting backup!`,'bad','Control copies, nearby units responding.');
}
function pedAI(p,dt){
 if(p.down>0){p.down-=dt;return}
 if(p.kind==='thief')return thiefAI(p,dt);
 if(p.kind==='protest'){p.wt=(p.wt||0)-dt;if(p.wt<=0){p.wt=rnd(.8,2.5);p.ang=rnd(0,6.28)}const nx=p.x+Math.sin(p.ang)*7*dt,ny=p.y-Math.cos(p.ang)*7*dt;if(!solid(nx,ny)&&Math.abs(nx-p.home[0])<64&&Math.abs(ny-p.home[1])<70){p.x=nx;p.y=ny}else p.ang+=Math.PI;p.ph+=dt*(p.violent?8:2);return}
 if(p.kind==='crowd'){p.wt=(p.wt||0)-dt;if(p.wt<=0){p.wt=rnd(1,4);p.ang=rnd(0,6.28);p.mv=Math.random()<.6}if(p.mv){const nx=p.x+Math.sin(p.ang)*12*dt,ny=p.y-Math.cos(p.ang)*12*dt,bx=p.home[0]*BW,by2=p.home[1]*BW;if(!solid(nx,ny)&&nx>bx+70&&nx<bx+218&&ny>by2+70&&ny<by2+218){p.x=nx;p.y=ny;p.ph+=dt*3}else p.ang+=Math.PI}return}
 if(p.fixed){p.ph+=dt*2;return}
 const car=PL.car;
 if(car){const d=Math.hypot(car.x-p.x,car.y-p.y),sp=Math.hypot(car.vx,car.vy);
  if(d<34&&sp>35){const nx=(p.x-car.x)/(d||1),ny=(p.y-car.y)/(d||1);p.ox+=nx*90*dt;p.oy+=ny*90*dt}
  if(d<8&&sp>45&&FS.t-FS.hit>2){FS.hit=FS.t;p.down=2.5;const dd=S().dist.find(z=>z.id===distAt(p.x,p.y));if(dd)dd.sat=clamp(dd.sat-.5,0,100);FS.score-=8;ftoast('You nearly hit a pedestrian! Field score −8','bad');M.sfx('thud')}}
 p.ox*=Math.pow(.4,dt);p.oy*=Math.pow(.4,dt);
 p.t+=p.sp*dt;p.ph+=dt*Math.abs(p.sp)/6;ringPos(p);
}

/* ================= PLAYER ================= */
const keys=new Set();let joy={x:0,y:0};
function input(){let x=joy.x,y=joy.y;if(keys.has('ArrowLeft')||keys.has('a'))x-=1;if(keys.has('ArrowRight')||keys.has('d'))x+=1;if(keys.has('ArrowUp')||keys.has('w'))y-=1;if(keys.has('ArrowDown')||keys.has('s'))y+=1;const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}return [x,y]}
function carHits(c,x,y,a){const fx=Math.sin(a),fy=-Math.cos(a),rx2=Math.cos(a),ry2=Math.sin(a),hl=c.l/2-1,hw=c.w/2-1;
 for(const [u,w] of [[hl,hw],[hl,-hw],[-hl,hw],[-hl,-hw],[0,hw],[0,-hw]])if(solid(x+fx*u+rx2*w,y+fy*u+ry2*w))return true;return false}
function drive(c,dt,ix,iy){
 const a=c.ang,fx=Math.sin(a),fy=-Math.cos(a),rxa=Math.cos(a),rya=Math.sin(a);
 let v=c.vx*fx+c.vy*fy,lat=c.vx*rxa+c.vy*rya;const thr=-iy,wx=S().weather,snow=wx==='Snow',wet=wx==='Rain',MAX=(c.siren?240:195)*(snow?.8:1);
 if(thr>.1){if(v<-5)v+=thr*320*dt;else v+=thr*(snow?105:150)*dt*(1-Math.max(0,v)/MAX*.55)}
 else if(thr<-.1){if(v>5)v+=thr*(snow?170:wet?260:330)*dt;else v+=thr*90*dt}
 else v-=Math.sign(v)*Math.min(Math.abs(v),50*dt);
 v=clamp(v,-70,MAX);
 lat*=Math.pow(snow?(Math.abs(v)>90?.5:.15):wet?(Math.abs(v)>120?.25:.03):(Math.abs(v)>150?.1:.002),dt);
 const pa=c.ang;c.ang+=ix*2.7*clamp(Math.abs(v)/70,0,1)*(v<0?-1:1)*dt;if(carHits(c,c.x,c.y,c.ang)){let fixed=false;for(const [ox,oy] of [[2,0],[-2,0],[0,2],[0,-2],[2,2],[-2,-2],[2,-2],[-2,2]])if(!carHits(c,c.x+ox,c.y+oy,c.ang)){c.x+=ox;c.y+=oy;fixed=true;break}if(!fixed)c.ang=pa}
 const nfx=Math.sin(c.ang),nfy=-Math.cos(c.ang),nrx=Math.cos(c.ang),nry=Math.sin(c.ang);
 c.vx=nfx*v+nrx*lat;c.vy=nfy*v+nry*lat;c.spd=v;c.lat=lat;c.thr=Math.max(0,thr);
 const nx=c.x+c.vx*dt,ny=c.y+c.vy*dt;
 if(!carHits(c,nx,ny,c.ang)){c.x=nx;c.y=ny}
 else{const sp=Math.hypot(c.vx,c.vy);if(!carHits(c,nx,c.y,c.ang)){c.x=nx;c.vy*=-.2}else if(!carHits(c,c.x,ny,c.ang)){c.y=ny;c.vx*=-.2}else{c.vx*=-.3;c.vy*=-.3}
  if(sp>60&&FS.t-FS.thud>.4){FS.thud=FS.t;M.sfx('thud')}}
}
function collide(){
 const dyn=[PL.car,FS.suspect&&FS.suspect.state==='flee'?FS.suspect:null].filter(Boolean);
 for(const d of dyn)for(const o of FS.cars){if(o===d)continue;const dx=o.x-d.x,dy=o.y-d.y,dist=Math.hypot(dx,dy),mn=(d.l+o.l)/2*.62+3;
  if(dist<mn&&dist>0){const nx=dx/dist,ny=dy/dist,ov=mn-dist;
   if(d===PL.car){d.x-=nx*ov;d.y-=ny*ov;if(carHits(d,d.x,d.y,d.ang)){d.x+=nx*ov;d.y+=ny*ov}const imp=Math.max(0,d.vx*nx+d.vy*ny);d.vx-=nx*imp*1.3;d.vy-=ny*imp*1.3;
    if(o===FS.suspect){o.hp-=imp*.45;o.spd*=.45;o.stopT=.5;if(imp>20)M.sfx('thud')}else if(o.state==='drive'){o.stopT=1.4;if(imp>40&&FS.t-FS.thud>.5){FS.thud=FS.t;M.sfx('thud');FS.score-=2;setTimeout(()=>M.sfx('horn'),350)}}}
   else{o.stopT=1;d.spd*=.7}}}
}
function nearest(list,max,fn){let best=null,bd=max;for(const o of list){if(fn&&!fn(o))continue;const d=Math.hypot(o.x-PL.x,o.y-PL.y);if(d<bd){bd=d;best=o}}return best}
function context(){
 if(PL.car)return null;
 const sc=nearScene();if(sc){const r=sceneCtx(sc);if(r)return r}
 const ra=FS.rally;if(ra&&ra.state==='active'){
  const vp=nearest(FS.peds,18,o=>o.violent&&!o.gone);if(vp)return {t:vp.ev?'Arrest violent offender':'Evidence of violence collected',f:()=>{FS.proc={kind:'rally',r:ra,step:'vio',p:vp};show(`<h3 class="dh">Violent offender</h3><p>A participant pushing the police line with a steel pipe.</p><div class="lst">${vp.ev?'':opt('ev','Record video and photos as evidence','Secure evidence first')}${opt('arr','Arrest in the act — state the offense, reason for arrest and right to counsel','')}${opt('close','Close')}</div>`)}};
  if(ra.leader&&!ra.leader.gone&&Math.hypot(ra.leader.x-PL.x,ra.leader.y-PL.y)<20&&!ra.talk)return {t:'Talk to the organizer (dialogue police)',f:()=>{FS.proc={kind:'rally',r:ra,step:'talk'};show(`<h3 class="dh">Talk to the organizer</h3><p class="mut">${esc(ra.topic)}</p>${say('Organizer',ra.lawful?'We reported this and we’ll keep it peaceful. Are the police here to silence us?':'We can’t live with this construction noise! The district office won’t answer, so we came out to the road.')}<div class="lst">${opt('t1','Listen to their demands and ask for help keeping it safe','Dialogue police')}${opt('t3','Explain the march route, end time and use of sidewalks','')}${opt('t2','Warn: “Disperse now or everyone gets arrested”','')}</div>`)}};
  for(let i=0;i<2;i++){const q=ra.lp[i];if(!ra.line[i]&&Math.hypot(q[0]-PL.x,q[1]-PL.y)<34)return {t:`Set up police line (${ra.line[0]+ra.line[1]}/2)`,f:()=>{ra.line[i]=1;(FS.barriers=FS.barriers||[]).push({x:q[0],y:q[1],axis:'h',rally:1});M.sfx('click');ftoast('Police line set up','good')}}}
  if(Math.hypot(ra.x-PL.x,ra.y-PL.y)<110)return {t:'Rally menu',f:()=>rallyMenu(ra)};
 }
 const fe=FS.fest;if(fe&&fe.state==='active'){
  if(fe.kid&&!fe.kidOk&&Math.hypot(fe.kid.x-PL.x,fe.kid.y-PL.y)<20)return {t:'Protect lost child · hand over to guardian',f:()=>{fe.kidOk=1;fe.kid.gone=1;fe.pts.push(['Lost child handed to guardian',FS.mumuOn?20:15]);M.sfx(FS.mumuOn?'bark':'win');me('Lost child handed over to guardian.');ftoast(FS.mumuOn?'Mumu comforted the child. Handed over to the guardian':'Handed over to the guardian','good')}};
  for(let i=0;i<4;i++){const r=fe.roads[i];if(!fe.closed[i]&&Math.hypot(r[0]-PL.x,r[1]-PL.y)<40)return {t:`${['North','East','South','West'][i]} road closure (${fe.closed.filter(Boolean).length}/4)`,f:()=>{fe.closed[i]=1;(FS.barriers=FS.barriers||[]).push({x:r[0],y:r[1],axis:r[2]});M.sfx('click');ftoast(`${['North','East','South','West'][i]} closed to traffic — cars turn back`,'good')}}}
  if(Math.hypot(fe.hx-PL.x,fe.hy-PL.y)<34&&fe.cd<=0)return {t:'Guide the crowd (whistle)',f:()=>{fe.hot=Math.max(0,fe.hot-45);fe.eased++;fe.cd=4;M.sfx('whistle');ftoast('“Move slowly please! Spread out toward this exit!”','good')}};
 }
 const c=nearest(FS.cars,30,o=>o.state==='check');if(c)return {t:'Breath test',f:()=>startDUI(c,'cp')};
 const p=nearest(FS.cars,30,o=>o.state==='pulled');if(p)return {t:'Traffic stop',f:()=>startStop(p)};
 const s=nearest(FS.cars,32,o=>o.state==='caught');if(s)return {t:'Arrest',f:()=>startArrest(s)};
 const th=nearest(FS.peds,24,o=>o.kind==='thief'&&o.state==='caught');if(th)return {t:'Arrest',f:()=>startArrestPed(th)};
 const k=nearest(FS.calls,30,o=>o.type!=='bolo'&&!o.scene);if(k)return {t:'Investigate',f:()=>startCall(k)};
 const pc=nearest(FS.cars,24,o=>o.kind==='police'&&o.state==='parked');if(pc)return {t:'Enter car',f:()=>enter(pc)};
 return null;
}
function enter(c){PL.car=c;c.state='player';c.siren=false;M.sfx('door');if(FS.mumuOn)ftoast('Mumu hopped in too')}
function exitCar(){const c=PL.car;if(!c)return;if(Math.hypot(c.vx,c.vy)>25){ftoast('Stop the car first','warn');return}
 const a=c.ang,lx=c.x-Math.cos(a)*14,ly=c.y-Math.sin(a)*14;PL.x=solid(lx,ly)?c.x+Math.cos(a)*14:lx;PL.y=solid(lx,ly)?c.y+Math.sin(a)*14:ly;
 c.state='parked';c.vx=c.vy=0;c.spd=0;PL.car=null;MU.x=PL.x+6;MU.y=PL.y+6;M.sfx('door')}
function cpValid(){if(PL.car)return null;const tx=PL.x>>4,ty=PL.y>>4;if(tx<0||ty<0||tx>=MT||ty>=MT)return null;const vx=rx(tx),vy=rx(ty);
 if(vx<4&&vy>=4)return {axis:'v',road:Math.round((tx-vx)/BP),pos:PL.y};if(vy<4&&vx>=4)return {axis:'h',road:Math.round((ty-vy)/BP),pos:PL.x};return null}

/* ================= CALLS ================= */
function radio(m,k,reply){FS.msg.unshift(m);if(reply)FS.msg.unshift(reply);FS.msg=FS.msg.slice(0,8);ftoast('Radio: '+m,k||'warn');M.radioSay(m,reply?()=>setTimeout(()=>{M.radioSay(reply);ftoast('Radio: '+reply)},250):null)}
function me(m){radio('Mumu 1, '+m,'good','Control copies. Over.')}
function blocksOf(d){const out=[];for(let by=0;by<NB;by++)for(let bx=0;bx<NB;bx++)if(DK[DMAP[by][bx]]===d)out.push([bx,by]);return out}
function newCall(){
 const s=S();
 if(!FS.suspect&&Math.random()<.28){
  const c=spawnCiv();if(!c)return;if(c.kind==='police'){c.kind='civ';c.col='#5a5d66';c.model='Grandeur';c.plate=plate()}c.wanted=1;c.drv=genDriver(distAt(c.x,c.y),c);c.drv.stolen=Math.random()<.6;c.vmax=90;
  FS.suspect=c;FS.calls.push({id:++FS.cid,type:'bolo',car:c,left:240,x:c.x,y:c.y});
  radio(`Control to all units, wanted vehicle ${c.model} plate ${c.plate}. ${dname(distAt(c.x,c.y))} driving in the area. Apprehend if spotted.`,'warn','Mumu 1, loud and clear.');return;
 }
 const ids=Object.keys(M.CT).filter(id=>M.CT[id].st<=s.stage&&id!=='cyber'&&id!=='event');
 const ws=ids.map(id=>M.caseWeight(id));let tot=ws.reduce((a,b)=>a+b,0),r=Math.random()*tot,id=ids[0];
 for(let i=0;i<ids.length;i++){r-=ws[i];if(r<=0){id=ids[i];break}}
 const T=M.CT[id],dd=pick(T.dist),bl=blocksOf(dd);const [bx,by]=bl.length?pick(bl):[ri(0,7),ri(0,7)];
 let x,y;
 if(id==='accident'||id==='control'){x=bx*BW+rnd(100,190);y=by*BW+(Math.random()<.5?16:48)}
 else{const p={bx,by,t:rnd(0,576),sp:1,ox:0,oy:0};ringPos(p);x=p.x;y=p.y}
 const call={id:++FS.cid,type:id,x,y,dist:dd,left:T.t*1.4,max:T.t*1.4,props:[]};
 if(id==='accident'){const east=(y-by*BW)>32,a=mkCar({x:x-12,y:y+(east?-1:1),ang:east?Math.PI/2+.25:-Math.PI/2-.25,state:'wreck'}),b=mkCar({x:x+12,y:y+(east?5:-5),ang:east?Math.PI/2-.7:-Math.PI/2+.7,state:'wreck'});FS.cars.push(a,b);call.props.push(a,b);
  const Y0=by*BW,dy2=east?Y0+72:Y0-8,da=genDriver(dd,a),db=genDriver(dd,b),pa=spawnPed('rep',x-16,dy2),pb=spawnPed('rep',x+18,dy2);pa.col=da.look.u;pa.hair=da.look.h;pb.col=db.look.u;pb.hair=db.look.h;call.props.push(pa,pb);
  const fault=Math.random()<.2?2:ri(0,1),cause=pick(['Following too closely','Improper lane change','Distracted driving']);
  call.scene={call,x,y,east,lane:y,wrecks:[a,b],drv:[da,db],peds:[pa,pb],fault,cause,injured:Math.random()<.45,severe:Math.random()<.55,photos:{},bb:[0,0],bbHow:[null,null],stmt:[0,0],dui:[0,0],inj:0,amb:0,tow:null,tri:null,second:0,arrived:0,pts:[]};
  a.scene=b.scene=call.scene;a.drv=da;b.drv=db}
 else if(id==='child'){call.props.push(spawnPed('child',x+6,y))}
 else if(id==='theft'){call.props.push(spawnPed('rep',x+6,y));const q={bx,by,t:0,sp:1,ox:0,oy:0};let best=null;for(let t=0;t<576;t+=8){q.t=t;ringPos(q);const dd=Math.hypot(q.x-x,q.y-y);if(dd>55&&dd<80){best=[q.x,q.y];break}}if(best){const th=spawnPed('thief',best[0],best[1]);th.col='#2a2a33';th.hair='#111';call.thief=th;call.props.push(th)}}
 else call.props.push(spawnPed('rep',x+6,y));
 FS.calls.push(call);if(!FS.target)FS.target=call;
 radio(`Control to Mumu 1, ${dname(dd)} ${T.n} call received. Respond.`,'warn','Mumu 1, en route.');
}
function sceneCenter(sc){return [sc.x,sc.y]}
function nearScene(){let best=null,bd=420;for(const c of FS.calls){if(!c.scene)continue;const d=Math.hypot(c.scene.x-PL.x,c.scene.y-PL.y);if(d<bd){bd=d;best=c.scene}}return best}
const SIDE=['North','East','South','West'];
function sideOf(sc){const a=Math.atan2(PL.x-sc.x,-(PL.y-sc.y));return ((Math.round(a/(Math.PI/2))%4)+4)%4}
function sceneCtx(sc){
 if(PL.car)return null;const d=Math.hypot(PL.x-sc.x,PL.y-sc.y);
 for(let i=0;i<2;i++){const w=sc.wrecks[i];if(!w||w.dead)continue;if(!sc.bb[i]&&Math.hypot(PL.x-w.x,PL.y-w.y)<20)return {t:`Secure dashcam (${i?'B':'A'} car)`,f:()=>bbModal(sc,i)}}
 for(let i=0;i<2;i++){const p=sc.peds[i];if(!p||p.gone)continue;if(!sc.stmt[i]&&Math.hypot(PL.x-p.x,PL.y-p.y)<20)return {t:`${i?'B':'A'} car driver statement`,f:()=>drvModal(sc,i)}}
 if(d>24&&d<75&&!sc.photos[sideOf(sc)]&&sc.wrecks.some(w=>!w.dead))return {t:`Take photo · ${SIDE[sideOf(sc)]} side (${Object.keys(sc.photos).length}/4)`,f:()=>photo(sc)};
 if(!sc.tri&&d>60&&d<420&&TT[ti(PL.x>>4,PL.y>>4)]===0)return {t:'Place warning triangle',f:()=>placeTri(sc)};
 if(d<110)return {t:'Accident menu',f:()=>sceneMenu(sc)};
 return null;
}
function photo(sc){const sd=sideOf(sc);sc.photos[sd]=1;M.sfx('shutter');FS.flash=.18;ftoast(`${SIDE[sd]} side scene photo (${Object.keys(sc.photos).length}/4)`,'good')}
function placeTri(sc){sc.tri={x:PL.x,y:PL.y};M.sfx('click');const up=sc.east?sc.x-PL.x:PL.x-sc.x,lane=Math.abs(PL.y-sc.lane)<20,m=Math.round(Math.abs(sc.x-PL.x)*PX2M);
 sc.triOk=lane&&up>0&&m>=25&&m<=80;ftoast(sc.triOk?`Warning triangle placed — behind the crash ${m}m`:`Triangle placed (${up>0?'':'ahead of the crash, '}${lane?'':'wrong lane, '}${m}m) — 25–80 m behind, same lane is best`,sc.triOk?'good':'warn')}
function bbModal(sc,i){const d=sc.drv[i],guilty=sc.fault===i;FS.proc={kind:'scene',sc,step:'bb',i};
 show(`<h3 class="dh">Secure dashcam — ${i?'B':'A'} car</h3><p class="mut">${esc(d.car)} · ${esc(d.plate)} · ${esc(d.name)}</p>${say(d.name,guilty&&Math.random()<.5?'Why do you want my dashcam? It wasn’t my fault…':'Sure, take the footage if you need it.')}
 <div class="lst">${opt('bb1','Voluntary submission with driver consent (sign form)','Lawfully obtained evidence')}${opt('bb2','Pull the memory card without consent','')}${opt('bb3','Get the footage from the insurer later','')}</div>`)}
function drvModal(sc,i){const d=sc.drv[i],guilty=sc.fault===i||sc.fault===2,o=sc.drv[1-i],line=guilty&&Math.random()<.7?`That car ${pick(['cut in suddenly','ran the light','braked suddenly'])}! I was driving normally.`:`I was driving slowly in my lane and that car hit me.`;
 FS.proc={kind:'scene',sc,step:'drv',i};
 show(`<h3 class="dh">${i?'B':'A'} car driver statement</h3><p class="mut">${esc(d.name)} (${d.age}·${d.g==='f'?'F':'M'}) · ${esc(d.job)} · Other car ${esc(o.car)}</p>${say(d.name,line)}${sc.dui[i]?`<p>Alcohol screening: <b class="${d.bac>=.03?'ng':'ok'}">${d.bac>=.03?`detected → test ${d.bac.toFixed(3)}%`:'not detected'}</b></p>`:''}
 <div class="lst">${sc.dui[i]?'':opt('dui','Screen for alcohol with the contactless detector','Always check accident drivers for alcohol')}${opt('stmt','Take a written statement and contact info','')}</div>`)}
function sceneMenu(sc){FS.proc={kind:'scene',sc,step:'menu'};const vehDone=sc.tow!==null;
 show(`<h3 class="dh">Traffic accident</h3><p class="mut">${dname(distAt(sc.x,sc.y))} · two-car crash · ${sc.drv[0].car} ↔ ${sc.drv[1].car}</p>${checklist(sc,true)}
 <div class="lst">${sc.inj?'':opt('inj','Check for injuries','Check drivers and passengers')}${sc.inj&&sc.injured&&!sc.amb?opt('amb','Call 119 ambulance','Transport the injured'):''}
 ${vehDone?'':opt('tow','Call a tow truck','When damage is too heavy to drive away')+opt('move','Have cars moved to the shoulder','Minor crash, after photos')}
 ${opt('fault','Decide fault and close the scene','')}${opt('close','Keep investigating')}</div>`)}
function checklist(sc,full){const g=guardOk(sc);
 if(!full){const c=(b,t)=>`<span class="${b?'ok':'mut'}" style="white-space:nowrap">${b?'✓':'○'}${t}</span>`;return `<span style="display:flex;flex-wrap:wrap;gap:2px 8px;font-size:13px">${c(g,'Lights')}${c(sc.tri,'Triangle')}${c(sc.inj,'Injured')}${c(Object.keys(sc.photos).length>=4,'Photos'+Object.keys(sc.photos).length+'/4')}${c(sc.bb[0]&&sc.bb[1],'Dashcam'+(sc.bb[0]+sc.bb[1])+'/2')}${c(sc.stmt[0]&&sc.stmt[1],'Statements'+(sc.stmt[0]+sc.stmt[1])+'/2')}${c(sc.tow!==null,'Tow/move')}${sc.second?'<span class="ng">2nd crash '+sc.second+'</span>':''}</span>`}
 const ck=(b,t)=>`<span style="display:block">${b?'<i class="ok" style="font-style:normal">✓</i>':'<i class="mut" style="font-style:normal">·</i>'} ${t}</span>`;
 return `<div class="${full?'clue':''}" style="font-size:13px">${ck(g,'Patrol car parked behind with lights on')}${ck(sc.tri,'Place warning triangle'+(sc.tri?(sc.triOk?'':' (bad position)'):''))}${ck(sc.inj,'Check for injuries'+(sc.inj?(sc.injured?(sc.amb?' → 119 transport':' → someone is injured!'):' (none)'):''))}${ck(Object.keys(sc.photos).length>=4,`Scene photos ${Object.keys(sc.photos).length}/4 sides`)}${ck(sc.bb[0]&&sc.bb[1],`Dashcams ${sc.bb[0]+sc.bb[1]}/2`)}${ck(sc.stmt[0]&&sc.stmt[1],`Statements & alcohol check ${sc.stmt[0]+sc.stmt[1]}/2`)}${ck(sc.tow!==null,'Tow or move vehicles')}${sc.second?`<span style="display:block" class="ng">Secondary crash ${sc.second}</span>`:''}</div>`}
function guardOk(sc){return FS.cars.some(c=>c.kind==='police'&&c.siren&&c.state==='parked'&&Math.hypot(c.x-sc.x,c.y-sc.y)<170)}
function later(sec,fn){(FS.timers=FS.timers||[]).push([FS.t+sec,fn])}
function sceneFx(v){const P=FS.proc,sc=P.sc;
 if(v==='close'){FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P.step==='bb'){const i=P.i,d=sc.drv[i];if(v==='bb3'){sc.pts.push([`${i?'B':'A'} car dashcam not secured`,-4]);sc.bb[i]=1;sc.bbHow[i]='later'}else{sc.bb[i]=1;sc.bbHow[i]=v;sc.pts.push([v==='bb1'?`${i?'B':'A'} car dashcam submitted voluntarily`:`${i?'B':'A'} car dashcam taken without consent (illegally obtained evidence)`,v==='bb1'?8:-10]);M.sfx('click')}
  FS.proc=null;M.RT.lock=false;M.closeModal();ftoast(v==='bb3'?'You’ll get the dashcam footage later':'Dashcam footage secured: '+footage(sc,i),'good');void d;return}
 if(P.step==='drv'){const i=P.i,d=sc.drv[i];if(v==='dui'){sc.dui[i]=1;M.sfx('beep');if(d.bac>=.03){sc.pts.push([`${i?'B':'A'} car driver caught drunk (${d.bac.toFixed(3)}%)`,15]);sc.drunk=i}else sc.pts.push([`${i?'B':'A'} car alcohol screening`,4]);return drvModal(sc,i)}
  if(v==='stmt'){sc.stmt[i]=1;sc.pts.push([`${i?'B':'A'} car statement taken`,4]);FS.proc=null;M.RT.lock=false;M.closeModal();return}}
 if(P.step==='menu'){
  if(v==='inj'){sc.inj=1;sc.pts.push(['Check for injuries',4]);ftoast(sc.injured?`${pick(['Car B passenger','Car A driver','Car B driver'])} complains of neck and back pain`:'Nobody is hurt',sc.injured?'bad':'good');return sceneMenu(sc)}
  if(v==='amb'){sc.amb=1;me('Traffic accident scene, 1 injured. Requesting 119.');later(10,()=>{const [fx]=[sc.east?1:-1];const am=mkCar({x:sc.x+fx*40,y:sc.lane+(sc.east?-32:32),ang:sc.east?-Math.PI/2:Math.PI/2,kind:'amb',col:'#f4f4f4',model:'Ambulance',plate:'119',state:'block',siren:true,gone:FS.t+14});FS.cars.push(am);ftoast('119 ambulance arrived — transporting the injured','good')});return sceneMenu(sc)}
  if(v==='tow'||v==='move'){const ph=Object.keys(sc.photos).length;if(ph<4)sc.pts.push(['Moved cars before photos (evidence lost)',-12]);
   if(v==='tow'){sc.tow='tow';sc.pts.push([sc.severe?'Towed (heavy damage)':'Towed (overkill for a minor crash)',sc.severe?10:4]);me('Requesting a tow truck.');later(12,()=>{const tw=mkCar({x:sc.x+(sc.east?-44:44),y:sc.lane,ang:sc.east?Math.PI/2:-Math.PI/2,kind:'tow',col:'#e8b020',model:'Tow truck',plate:'Tow',state:'block',siren:true,gone:FS.t+9,l:28});FS.cars.push(tw);ftoast('Tow truck arrived');later(7,()=>{sc.wrecks.forEach(w=>w.dead=1);ftoast('Crashed cars towed — lane reopened','good')})})}
   else{sc.tow='move';sc.pts.push([sc.severe?'Drove a badly damaged car away':'Moved to shoulder, traffic restored quickly',sc.severe?-8:10]);sc.wrecks.forEach(w=>{w.state='impound';w.pullLane=w.y+(sc.east?12:-12);w.lane=w.y;w.gone=FS.t+10})}
   return sceneMenu(sc)}
  if(v==='fault'){FS.proc={kind:'scene',sc,step:'fault'};const ev=[0,1].map(i=>sc.bbHow[i]&&sc.bbHow[i]!=='later'?`<div class="clue"><b>${i?'B':'A'} car dashcam</b> ${footage(sc,i)}</div>`:'').join('');
   show(`<h3 class="dh">Decide fault</h3>${ev||'<p class="ng">No dashcam footage secured. You’ll have to judge from statements and photos.</p>'}<p class="mut">Photos ${Object.keys(sc.photos).length}/4 sides · Statements ${sc.stmt[0]+sc.stmt[1]}/2</p><div class="lst">${opt('f0',`Car A (${esc(sc.drv[0].car)}) at fault — ${sc.cause}`)}${opt('f1',`Car B (${esc(sc.drv[1].car)}) at fault — ${sc.cause}`)}${opt('f2','Both at fault')}${opt('close','Investigate more')}</div>`);return}}
 if(P.step==='fault'){const f=+v.slice(1),ev=sc.bbHow.some(h=>h==='bb1'||h==='bb2');finishScene(sc,f,ev)}
}
function footage(sc,i){const n=['A','B'];if(sc.fault===2)return 'Both cars change into the same lane at once and touch';const g=n[sc.fault],o=n[1-sc.fault];
 return sc.cause==='Distracted driving'?`${g} car’s driver was looking at a phone and rear-ended the slow ${o} car`:sc.cause==='Following too closely'?`${o} car slowed and the tailgating ${g} car rear-ended it`:`${g} car changed lanes without signaling and sideswiped ${o} car`}
function finishScene(sc,f,ev){const s=S(),pts=sc.pts.slice();
 pts.unshift([guardOk(sc)?'Rear protected by patrol car lights':'No rear protection',guardOk(sc)?10:-6]);
 pts.push([sc.tri?(sc.triOk?'Warning triangle placed correctly':'Triangle badly placed'):'No warning triangle',sc.tri?(sc.triOk?15:3):-15]);
 if(sc.second)pts.push([`Secondary crash ${sc.second}  occurred`,-25*sc.second]);
 if(!sc.inj)pts.push(['Injury check skipped',-12]);else if(sc.injured&&!sc.amb)pts.push(['Injured left untreated (no 119)',-30]);else if(sc.injured)pts.push(['Injured transported via 119',15]);
 const ph=Object.keys(sc.photos).length;pts.push([`Scene photos ${ph}/4 sides`,Math.round(ph*4)-4]);
 for(let i=0;i<2;i++)if(!sc.dui[i])pts.push([`${i?'B':'A'} car alcohol check skipped`,-6]);
 if(sc.tow===null)pts.push(['Crashed cars left in the road (jam continues)',-12]);
 pts.push([f===sc.fault?(ev?'Correct fault decision (dashcam evidence)':'Correct fault decision (weak evidence)'):`Wrong fault decision (answer: ${['Car A','Car B','Both'][sc.fault]})`,f===sc.fault?(ev?25:12):-20]);
 const d=s.dist.find(z=>z.id===distAt(sc.x,sc.y));if(d)d.sat=clamp(d.sat+(f===sc.fault?3:-2),0,100);
 s.stats.solved++;s.today.solved++;S().field.calls++;S().field.acc=(S().field.acc||0)+1;
 sc.wrecks.forEach(w=>{if(!w.dead&&w.state==='wreck'){w.state='impound';w.lane=w.y;w.pullLane=w.y+(sc.east?12:-12);w.gone=FS.t+8}});
 sc.peds.forEach(p=>p.gone=1);sc.tri=null;finishCall(sc.call);me('Traffic accident scene cleared. Traffic flowing.');
 done({title:'Traffic accident',pts},`<div class="clue"><b>What happened</b> ${footage(sc,0)}. ${sc.injured?'1 injured.':'No injuries.'}<br>Order: protect the rear (lights, triangle) → help the injured → preserve evidence with photos and dashcams → statements and alcohol checks → move or tow → decide fault.</div>`)}
function finishCall(call){FS.calls=FS.calls.filter(c=>c!==call);for(const p of call.props||[]){p.dead=1;p.gone=1}if(FS.target===call)FS.target=FS.calls.find(c=>c.type!=='bolo')||null}

/* ================= PROCEDURES ================= */
const PERS_LINES={
 calm:{hi:'Yes, thanks for your work.',ex:'Okay, I’ll get out.',me:'Okay, I’ll blow.',dr:'…I’m sorry. It was my fault.',ok:'Thank you. Have a good one.'},
 deny:{hi:'I didn’t drink a single drop!',ex:'Why? I really didn’t drink.',me:'(reluctantly) Fine, I’ll blow.',dr:'No way. Isn’t your machine broken?',ok:'See? Told you I didn’t drink.'},
 argue:{hi:'I had one drink with dinner, that’s okay, right?',ex:'I only had one glass…',me:'Okay, I’ll try.',dr:'I don’t trust this reading. Please do a blood test.',ok:'Phew, thank goodness.'},
 nervous:{hi:'Ah… yes, yes.',ex:'Yes… (hands trembling)',me:'Yes…',dr:'(hangs head) I was going to call a designated driver…',ok:'Oh, yes. Thank you.'},
 refuse:{hi:'A checkpoint? I’m busy.',ex:'Why should I get out?',me:'I’m not blowing. Why should I?',dr:'…',ok:'…'},
 busy:{hi:'I’m in a hurry, please be quick.',ex:'Ugh, I’m in a rush…',me:'Yes, quickly please.',dr:'…',ok:'Yes, thank you!'}};
function obsList(d){const o=[];
 if((d.bac>=.03&&Math.random()<.8)||d.bac>=.08)o.push('The car smells of alcohol');
 if(d.bac>=.06)o.push('Flushed face and bloodshot eyes');
 if(d.bac>=.1)o.push('Slurred, drawn-out speech');
 if(d.mouthwash)o.push('Strong smell of mouthwash');
 if(d.pers==='nervous')o.push('Hands trembling, avoiding eye contact');
 if(d.belt)o.push('Not wearing a seatbelt');
 if(!o.length)o.push('Nothing unusual is visible');return o}
const cat=v=>v<.03?0:v<.08?1:2;
const CATN=['Under 0.030% — below the legal limit','0.030–0.080% — license suspension (100 points) · criminal charge','0.080% or more — license revocation · criminal charge'];
function head(P){const d=P.d;return `<div class="row"><img class="por" src="${M.thumb(d.look)}" width="40" height="60" alt=""><div style="flex:1"><h3 class="dh" style="font-size:22px">${esc(P.title)}</h3><p class="mut">${esc(d.car)} · <b>${esc(d.plate)}</b> · ${esc(d.name)}(${d.age}·${d.g==='f'?'F':'M'}) · ${esc(d.job)}</p></div></div>`}
const say=(who,t)=>`<div class="say"><div style="flex:1"><div class="who">${esc(who)}</div><div class="bub">${esc(t)}</div></div></div>`;
const opt=(v,t,s)=>`<button class="opt" data-a="fx" data-v="${v}">${t}${s?`<small>${s}</small>`:''}</button>`;
function add(P,label,pts){P.pts.push([label,pts])}
function show(h){M.RT.lock=true;M.openModal(h)}
function startDUI(c,ctx){
 if(!c.drv)c.drv=genDriver(distAt(c.x,c.y),c);
 FS.proc={kind:'dui',car:c,d:c.drv,ctx,step:ctx==='cp'?'greet':'sense',pts:[],ref:0,rinse:null,title:ctx==='cp'?'DUI checkpoint':'Breath test',sensed:0};
 if(ctx==='chase'){FS.proc.step='exit'}
 render2();
}
function startStop(c){if(!c.drv)c.drv=genDriver(distAt(c.x,c.y),c);FS.proc={kind:'stop',car:c,d:c.drv,step:'greet',pts:[],title:'Traffic stop'};render2()}
function startArrest(c){if(!c.drv)c.drv=genDriver(distAt(c.x,c.y),c);FS.proc={kind:'arrest',car:c,d:c.drv,step:'approach',pts:[],title:'Suspect arrest'};render2()}
function startArrestPed(p){const d=genDriver(distAt(p.x,p.y),{model:'Fled on foot',col:'#2a2a33',plate:'—'});d.look.u='#2a2a33';d.why='Theft';FS.proc={kind:'arrest',ped:p,car:null,d,step:'approach',pts:[],title:'Theft suspect arrest'};render2()}
function startCall(call){FS.proc={kind:'call',call,step:'scene',pts:[]};render2()}
function render2(){
 const P=FS.proc;if(!P)return;const d=P.d,L=d?PERS_LINES[d.pers]:null;let h='';
 if(P.kind==='call'){const T=M.CT[P.call.type];
  h=`<h3 class="dh">${T.n}</h3><p class="mut">${dname(P.call.dist)} · Time left ${M.tm(P.call.left)}</p><p>${T.desc}</p>${say('Caller',P.call.type==='child'?'(the child sniffles) I can’t… find my mom…':'Officer, over here!')}
  <p><b>Scene clues</b></p>${T.cl.map(x=>`<div class="clue">${x}</div>`).join('')}<p><b>How will you respond?</b></p><div class="lst">${T.o.map((q,i)=>opt('c'+i,q[0],M.STATN[q[1]]+' focus')).join('')}</div>`;
 }
 else if(P.kind==='dui'){
  h=head(P);
  if(P.step==='greet')h+=`<p>A car has stopped at the checkpoint. You walk up to the driver’s window.</p><div class="lst">${opt('g1','Salute: “This is a DUI checkpoint. Thank you for your cooperation.”','Identify yourself and state the purpose')}${opt('g2','Silently push the detector into the window','Fast but rude')}</div>`;
  if(P.step==='sense'){
   if(!P.sensed){P.sensed=1;P.sensor=d.bac>=.02?Math.random()<.96:(d.mouthwash?true:Math.random()<.03);P.obs=obsList(d)}
   h+=say(d.name,L.hi)+`<p><b>Contactless alcohol detector</b> — <b class="${P.sensor?'ng':'ok'}">${P.sensor?'● Alcohol detected':'● Not detected'}</b></p>${P.obs.map(o=>`<div class="clue">${o}</div>`).join('')}
   <div class="lst">${opt('pass','Pass — “Drive safely”','When nothing is detected and no signs')}${opt('exit','Ask them out → precise breathalyzer test','When detected or there are signs of drinking')}${P.re?'':opt('re','Wait 30 s and screen again','Check for false alarms from mouthwash or hand sanitizer')}${P.lic?'':opt('lic','Ask for and check the driver’s license','')}</div>${P.lic?`<p class="mut">License check: <b>${d.lic}</b></p>`:''}`;
  }
  if(P.step==='exit'){
   if(d.pers==='refuse'&&!P.agreed){h+=say(d.name,L.me)+`<p>The driver refuses the test. Warnings given <b>${P.ref}x</b></p><div class="lst">${opt('notice','Warn “Refusing the test means license revocation and criminal penalty”, then ask again',`${P.ref}/3`)}${opt('refuse','Treat as test refusal (arrest in the act)','')}</div>`}
   else h+=say(d.name,P.agreed?'…Fine. I’ll blow.':L.ex)+`<p>The driver got out of the car. Choose what to do before the test.</p><div class="lst">${opt('rinse','Have them rinse with water, then test','Prevents high readings from alcohol left in the mouth')}${opt('norinse','Have them blow right away','')}</div>`;
  }
  if(P.step==='measure'){
   h+=`<p>You fit a new mouthpiece and tell them to blow long and steady.</p><div class="cd" style="align-items:center"><span class="mut">Breathalyzer</span><span class="big ${P.reading>=.03?'ng':'ok'}">${P.reading.toFixed(3)}%</span></div>`+say(d.name,P.reading>=.03?L.dr:L.ok);
   if(P.reading>=.03&&d.pers==='argue'&&!P.blood)h+=`<div class="lst">${opt('blood','Accept the blood test request and go to the hospital','Driver’s right')}${opt('noblood','“The breath test is enough” — refuse blood test','')}</div>`;
   else h+=`<div class="lst">${opt('tojudge','To the penalty decision')}</div>`;
  }
  if(P.step==='judge'){
   const v=P.final;h+=`<p>Final reading <b>${v.toFixed(3)}%</b>${P.blood?' (blood test result)':''}. Choose the penalty.</p><div class="lst">${opt('j0',CATN[0],'Send home')}${opt('j1',CATN[1],'')}${opt('j2',CATN[2],'')}</div>`;
  }
  if(P.step==='veh')h+=`<p>The driver can’t drive any more. What about the car?</p><div class="lst">${opt('v1','Call a designated driver or hand over to family','')}${opt('v2','Tow it','')}${opt('v3','Tell them to drive home carefully','')}</div>`;
 }
 else if(P.kind==='stop'){
  h=head(P);
  if(P.step==='greet')h+=`<p>You walk up to the driver’s side of the pulled-over car.</p><div class="lst">${opt('s1','Give your unit and name, explain why you stopped them','Notice required by the Police Duties Act')}${opt('s2','Demand the license right away','')}</div>`;
  if(P.step==='check'){if(!P.obs)P.obs=obsList(d);
   h+=say(d.name,PERS_LINES[d.pers].hi)+`<p>License check: <b>${d.lic}</b> · Vehicle check: <b>${d.stolen?'Reported stolen':'Clear'}</b></p>${(P.car.viol||P.car.seenSpd)?`<div class="clue"><b>Grounds</b> ${[P.car.viol?'Witnessed red-light violation':'',P.car.seenSpd?`Speeding ${P.car.seenSpd} km/h measured (limit 60)`:''].filter(Boolean).join(' · ')}</div>`:''}${P.obs.map(o=>`<div class="clue">${o}</div>`).join('')}
   <div class="lst">${opt('sd','Screen for alcohol with the contactless detector','')}${opt('sv','Issue red-light ticket (car ₩60,000)','')}${opt('ss','Issue speeding ticket','')}${opt('sb','Issue seatbelt ticket (₩30,000)','')}${opt('sl','No license / stolen car → arrest in the act','')}${opt('sw','All clear — remind them to drive safely','')}</div>`}
 }
 else if(P.kind==='arrest'){
  h=head(P);
  if(P.step==='approach')h+=P.ped?`<p>You approach the panting suspect.</p><div class="lst">${opt('a1','Order: “Show your hands and sit down right there”','Ensure safety')}${opt('a2','Jump on him and pin him hard to the ground','')}</div>`:`<p>You approach the stopped wanted car. The driver is still inside.</p><div class="lst">${opt('a1','From a distance: “Turn off the engine and step out with your hands visible”','Ensure safety')}${opt('a2','Open the door and drag them out','')}</div>`;
  if(P.step==='miranda')h+=say(d.name,'What are you doing…')+`<div class="lst">${opt('m1','State the alleged offense, reason for arrest, right to counsel and chance to explain','Miranda warning')}${opt('m2','Cuff first, talk later','')}</div>`;
 }
 show(h);
}
function done(P,extra){
 let sc=P.pts.reduce((a,p)=>a+p[1],0);const s=S();FS.score+=sc;
 const reward=Math.max(0,Math.round(sc*4));if(reward)M.earn(reward);M.addXP(Math.max(5,Math.round(sc/2)));
 const g=sc>=50?'S':sc>=30?'A':sc>=10?'B':'C';
 M.save();
 show(`<h3 class="dh">${esc(P.title||'Result')} — report</h3><p class="big ${sc>=10?'ok':'ng'}">Grade ${g} · ${sc>=0?'+':''}${sc}pts</p>
 <div class="bars">${P.pts.map(p=>`<span>${esc(p[0])}</span><span></span><b class="${p[1]>=0?'ok':'ng'}">${p[1]>=0?'+':''}${p[1]}</b>`).join('')}</div>
 ${extra||''}<p class="mut">Budget +${fmt(reward)} · Total field score ${fmt(FS.score)} · Day ${s.day}</p><div class="lst">${opt('close','OK')}</div>`);
 FS.proc={kind:'result'};
}
function fx(v){
 const P=FS.proc;if(!P)return;const s=S();
 if(v==='close'){FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P.kind==='call'){
  const i=+v.slice(1),T=M.CT[P.call.type],fit=T.o[i][2];let p=[.15,.55,.9][fit+1];if(FS.mumuOn&&T.mumu)p+=.1;const ok=Math.random()<p;
  const dd=s.dist.find(z=>z.id===P.call.dist);
  add(P,`Response: ${T.o[i][0]}`,fit===1?20:fit===0?8:-10);
  if(ok){add(P,'Case solved',20);if(FS.mumuOn&&T.mumu)add(P,'Mumu helped search',5);if(dd){dd.sat=clamp(dd.sat+T.s,0,100);dd.crime=clamp(dd.crime-2,0,100)}s.stats.solved++;s.today.solved++;M.earn(T.rw)}
  else{add(P,'Unsolved',-5);if(dd)dd.sat=clamp(dd.sat-T.s/2,0,100);s.stats.failed++;s.today.failed++}
  P.title=T.n;finishCall(P.call);S().field.calls++;done(P,`<p>${ok?'<b class="ok">Case solved</b> · Case reward +'+fmt(T.rw):'<b class="ng">Unsolved</b> — passed on for further investigation.'}</p>`);return;
 }
 if(P.kind==='stop'){const d=P.d;
  if(P.step==='greet'){add(P,v==='s1'?'Gave unit and reason':'Demanded without explanation',v==='s1'?8:-8);P.step='check';return render2()}
  if(v==='sd'){P.kind='dui';P.step='sense';P.title='Breath test';P.ctx='stop';return render2()}
  const viol=d.lic!=='Valid'||d.stolen;
  const traf=P.car.viol||P.car.seenSpd;
  if(v==='sb'){add(P,'Seatbelt ticket',d.belt?12:-10)}
  if(v==='sv'){add(P,P.car.viol?'Red-light ticket':'Red-light ticket without grounds',P.car.viol?15:-12)}
  if(v==='ss'){add(P,P.car.seenSpd?`Speeding ticket (${P.car.seenSpd}km/h)`:'Speeding ticket without a reading',P.car.seenSpd?15:-12)}
  if(v==='sl'){if(viol){add(P,d.stolen?'Stolen car recovered':'Unlicensed driver caught',30);P.car.state='impound';P.car.gone=FS.t+10;P.car.pullLane=P.car.lane;FS.custody={name:d.name,why:d.stolen?'Car theft':'Driving without a license'};FS.target={x:STN.x+64,y:STN.y+100,label:'transport to the station'};S().field.arrests++;return done(P,'<p>The suspect is in your patrol car. <b>transport to the station</b>.</p>')}else add(P,'Arrest attempt without grounds',-30)}
  if(v==='sw'){add(P,'Let go',viol?-25:d.bac>=.03?-25:traf?-4:d.belt?2:8);if(d.bac>=.03)add(P,'Drunk driver missed',-10)}
  if(d.bac>=.03&&v!=='sd')add(P,'No alcohol screening',-5);
  if(v==='sv'||v==='ss'||v==='sb'){S().field.tickets=(S().field.tickets||0)+1}
  releaseCar(P.car);return done(P);
 }
 if(P.kind==='arrest'){const d=P.d;
  if(P.step==='approach'){add(P,v==='a1'?'Kept distance · ordered out':'Excessive force',v==='a1'?12:-12);P.step='miranda';return render2()}
  if(P.step==='miranda'){M.sfx('cuff');add(P,v==='m1'?'Miranda warning given':'No Miranda warning — arrest may be unlawful',v==='m1'?20:-30);
   S().field.arrests++;
   if(P.ped){P.ped.gone=1;const call=FS.calls.find(c=>c.thief===P.ped);if(call)finishCall(call);add(P,'Theft suspect caught',25);me('Theft suspect caught. Transporting.');s.stats.solved++;s.today.solved++;const dd=s.dist.find(z=>z.id===distAt(PL.x,PL.y));if(dd){dd.crime=clamp(dd.crime-3,0,100);dd.sat=clamp(dd.sat+3,0,100)}
    FS.custody={name:d.name,why:'Theft'};FS.target={x:STN.x+64,y:STN.y+100,label:'transport to the station'};return done(P,'<p>Cuffed and taken in. Get in the patrol car and <b>transport to the station</b>.</p>')}
   if(FS.suspect===P.car)FS.suspect=null;FS.calls=FS.calls.filter(c=>c.car!==P.car);P.car.state='impound';P.car.gone=FS.t+10;P.car.pullLane=P.car.lane;
   if(d.bac>=.03){P.kind='dui';P.ctx='chase';P.step='exit';P.ref=0;P.title='Breath test of fleeing driver';return render2()}
   add(P,'Wanted car caught',25);me('Wanted car driver caught. Transporting.');FS.custody={name:d.name,why:d.stolen?'Car theft':'Wanted'};FS.target={x:STN.x+64,y:STN.y+100,label:'transport to the station'};
   return done(P,'<p>The suspect is in your patrol car. <b>transport to the station</b>.</p>')}
 }
 if(P.kind==='dui'){const d=P.d;
  if(P.step==='greet'){add(P,v==='g1'?'Polite notice':'Rude manner',v==='g1'?5:-5);if(v==='g2'){const dd=s.dist.find(z=>z.id===distAt(P.car.x,P.car.y));if(dd)dd.sat=clamp(dd.sat-.5,0,100)}P.step='sense';return render2()}
  if(P.step==='sense'){
   if(v==='re'){P.re=1;P.sensor=d.bac>=.02?Math.random()<.96:Math.random()<.02;M.sfx('beep');return render2()}
   if(v==='lic'){P.lic=1;if(d.lic!=='Valid')add(P,`License check found ${d.lic}  `,10);M.sfx('click');return render2()}
   if(v==='pass'){if(d.bac>=.03){add(P,'Let a drunk driver through',-30);cpStat('miss')}else add(P,'Quick and correct pass',10);if(d.lic!=='Valid'&&!P.lic)add(P,'License check skipped',-5);cpStat('checked');releaseCar(P.car);return done(P)}
   if(v==='exit'){if(!P.sensor&&P.obs.length===1&&P.obs[0].startsWith('Nothing')&&d.bac<.03)add(P,'Precise test without grounds (complaint risk)',-5);P.step='exit';return render2()}
  }
  if(P.step==='exit'){
   if(v==='notice'){P.ref++;M.sfx('radio');if(!d.hard&&Math.random()<.45){P.agreed=1}return render2()}
   if(v==='refuse'){if(P.ref>=3)add(P,'Test refusal handled after 3 warnings',15);else add(P,`Warnings given ${P.ref}x only — refusal may not hold up`,-20);
    cpStat('ref');cpStat('checked');P.final=null;add(P,'Test refusal: license revoked · criminal charge',P.ref>=3?10:0);P.step='veh';P.refused=1;return render2()}
   if(v==='rinse'||v==='norinse'){P.rinse=v==='rinse';add(P,P.rinse?'Tested after mouth rinse':'Rinse skipped — reading may be distorted',P.rinse?10:-10);
    P.reading=Math.max(0,d.bac+(!P.rinse&&d.recent?rnd(.012,.03):0)+rnd(-.002,.002));P.reading=Math.round(P.reading*1000)/1000;P.step='measure';M.sfx('beep');return render2()}
  }
  if(P.step==='measure'){
   if(v==='blood'){P.blood=1;add(P,'Blood test request accepted',10);P.final=Math.round(d.bac*1.03*1000)/1000;S().min+=40;ftoast('Accompanied to hospital for blood test (40 min)');P.step='judge';return render2()}
   if(v==='noblood'){add(P,'Blood test refused — may be unlawful',-25);P.final=P.reading;P.step='judge';return render2()}
   if(v==='tojudge'){P.final=P.reading;P.step='judge';return render2()}
  }
  if(P.step==='judge'){const want=cat(P.final),got=+v.slice(1);
   add(P,got===want?'Correct penalty decision':`Wrong penalty decision (answer: ${['below limit','suspension','revocation'][want]})`,got===want?25:-25);
   if(!P.rinse&&d.recent&&cat(d.bac)!==cat(P.reading))add(P,'Rinse skipped, reading higher than actual',-10);
   cpStat('checked');if(want>=1)cpStat(want===1?'susp':'rev');
   if(got===0||want===0){releaseCar(P.car);if(P.ctx==='chase')FS.custody=null;return done(P,legal(P))}
   P.step='veh';return render2()}
  if(P.step==='veh'){add(P,v==='v1'?'Designated driver / family handover':v==='v2'?'Tow it':'Handed the wheel back to a drunk driver',v==='v1'?10:v==='v2'?8:-30);
   const dd=s.dist.find(z=>z.id===distAt(P.car.x,P.car.y));if(dd&&v!=='v3'){dd.crime=clamp(dd.crime-1,0,100);dd.sat=clamp(dd.sat+.3,0,100)}
   if(v==='v3')releaseCar(P.car);else{P.car.state='impound';P.car.pullLane=P.car.lane;P.car.gone=FS.t+12}
   if(P.ctx==='chase'){FS.custody={name:d.name,why:P.refused?'DUI test refusal · fleeing':'DUI · fleeing'};FS.target={x:STN.x+64,y:STN.y+100,label:'transport to the station'}}
   s.stats.solved++;s.today.solved++;
   return done(P,legal(P)+(P.ctx==='chase'?'<p>The suspect is in your patrol car. <b>transport to the station</b>.</p>':''))}
 }
}
function legal(P){const d=P.d;return `<div class="clue"><b>Actual level ${d.bac.toFixed(3)}%</b>${P.reading!==undefined?` · Measured ${P.reading.toFixed(3)}%`:''}<br>Road Traffic Act: driving at 0.03% or more is banned · 0.03–0.08% license suspension (100 points) · 0.08% or more, or refusal, license revocation. Key steps: mouth rinse before testing, honoring the driver’s blood test request, and warning of the penalty for refusal.</div>`}
function cpStat(k){if(FS.cp)FS.cp.st[k]=(FS.cp.st[k]||0)+1;const f=S().field;f.dui[k]=(f.dui[k]||0)+1}
function releaseCar(c){if(!c||c.dead)return;c.state='drive';c.cpDone=FS.cp?FS.cp.id:-1;c.stopT=.8;if(FS.pull===c)FS.pull=null}

/* ================= UPDATE ================= */
function update(dt){
 const s=S();s.min+=dt*2;if(s.min>=1440){s.min-=1440;s.pendingDays=(s.pendingDays||0)+1}
 FS.t+=dt;
 const [ix,iy]=input();
 if(PL.car){const c=PL.car;drive(c,dt,ix,iy);PL.x=c.x;PL.y=c.y;
  const SN=window.SND;if(SN&&S().set.sfx>0){SN.engine(c.spd,c.thr||0,true);SN.skid((Math.abs(c.lat||0)-35)/110+(iy>.5&&c.spd>60?.5:0));SN.siren(!!c.siren,FS.suspect&&FS.suspect.state==='flee'?'yelp':'wail')}
  if(c.siren){
   if(!FS.pull){const fx=Math.sin(c.ang),fy=-Math.cos(c.ang);for(const o of FS.cars){if(o.state!=='drive'||o.kind==='bus'||o.kind==='police'||o.kind==='plow'||o.wanted)continue;const dx=o.x-c.x,dy=o.y-c.y,al=dx*fx+dy*fy,lat=Math.abs(dx*fy-dy*fx);
     if(al>15&&al<85&&lat<16){o.po+=dt;if(o.po>1.2){o.state='pull';const rv=DV[(o.dir+1)%4];o.pullLane=o.lane+(o.dir%2===1?rv[0]:rv[1])*11;FS.pull=o;if(!o.drv)o.drv=genDriver(distAt(o.x,o.y),o);ftoast(`${o.model} ${o.plate} signaled to pull over`);break}}else o.po=Math.max(0,o.po-dt)}}}
 }else{
  if(window.SND)SND.stopLoops();
  const m=Math.hypot(ix,iy),sp=m>.9?82:58;let nx=PL.x+ix*sp*dt,ny=PL.y+iy*sp*dt;
  const ok=(x,y)=>!solid(x-3,y-3)&&!solid(x+3,y-3)&&!solid(x-3,y+3)&&!solid(x+3,y+3);
  if(ok(nx,PL.y))PL.x=nx;if(ok(PL.x,ny))PL.y=ny;if(m>.1){PL.ang=Math.atan2(ix,-iy);PL.ph+=dt*sp/6;FS.stepT=(FS.stepT||0)-dt;if(FS.stepT<=0){FS.stepT=m>.9?.27:.36;M.sfx('step')}}
 }
 if(!PL.car){const ch=FS.footSus&&FS.mumuOn&&FS.footSus.run?FS.footSus:null,tx=ch?ch.x:PL.x,ty=ch?ch.y:PL.y;const dx=tx-MU.x,dy=ty-MU.y,d=Math.hypot(dx,dy);if(d>(ch?2:16)){const sp=ch?92:Math.min(110,d*3);MU.x+=dx/d*sp*dt;MU.y+=dy/d*sp*dt;MU.ang=Math.atan2(dx,-dy);MU.ph+=dt*8}}
 for(const c of FS.cars)aiCar(c,dt);
 collide();
 for(const p of FS.peds)pedAI(p,dt);
 FS.cars=FS.cars.filter(c=>!c.dead&&!(c.state==='drive'&&!c.wanted&&Math.hypot(c.x-PL.x,c.y-PL.y)>1050));
 FS.peds=FS.peds.filter(p=>!p.gone&&(p.fixed||p.kind==='thief'||p.kind==='crowd'||p.kind==='protest'||Math.hypot(p.x-PL.x,p.y-PL.y)<760));
 for(const c of FS.cars)if(c.state==='block'&&FS.t>c.gone)c.dead=1;
 if(FS.cars.filter(c=>c.state==='drive').length<26)spawnCiv();
 if(FS.peds.filter(p=>!p.fixed).length<26)spawnPed();
 // backup units
 for(const u of FS.cars){if(u.state!=='unit')continue;const su2=FS.suspect;
  if(!su2||su2.dead||su2.state!=='flee'){u.state='drive';u.siren=false;u.vmax=80;u.dec='';u.turn=-1;continue}
  if(Math.hypot(u.x-su2.x,u.y-su2.y)<22&&FS.t-(u.ram||0)>1.1){u.ram=FS.t;su2.hp-=34;su2.spd*=.4;su2.stopT=.6;u.spd*=.5;M.sfx('thud');ftoast(`${u.call} rammed the fleeing car`,'good')}}
 // suspect
 const su=FS.suspect;
 if(su){if(su.dead){FS.suspect=null}else{
  const d=Math.hypot(su.x-PL.x,su.y-PL.y);
  if(su.state==='drive'&&d<120&&PL.car){startFlee(su,false)}
  if(su.state==='flee'){if(su.spd<8)su.slow+=dt;else su.slow=0;
   if(su.hp<=0||su.slow>2.2){su.state='caught';su.spd=0;M.sfx('win');ftoast('Fleeing car stopped! Get out and arrest','good')}
   if(d>850){FS.lost+=dt;if(FS.lost>25){radio('Lost the fleeing car','bad');FS.score-=10;su.wanted=0;su.state='drive';FS.suspect=null;FS.calls=FS.calls.filter(c=>c.car!==su)}}else FS.lost=0}
 }}
 if(FS.timers){const due=FS.timers.filter(x=>FS.t>=x[0]);FS.timers=FS.timers.filter(x=>FS.t<x[0]);due.forEach(x=>x[1]())}
 for(const c of FS.cars)if(c.state==='block'&&c.gone&&FS.t>c.gone)c.dead=1;
 FS.flash=Math.max(0,(FS.flash||0)-dt);
 if(FS.wxSaid!==s.weather+s.day){FS.wxSaid=s.weather+s.day;if(s.weather==='Snow')radio('Control to all units, snow has iced the roads. Slow down and watch your braking distance.','warn','Mumu 1, copy.');else if(s.weather==='Rain')radio('Control to all units, rain has made roads slippery. Drive safely.','warn','Mumu 1, copy.');else if(s.weather==='Fog')radio('Control to all units, thick fog, poor visibility. Headlights on and slow down.','warn','Mumu 1, copy.')}
 // events
 if(FS.fest)festUpdate(FS.fest,dt);if(FS.rally)rallyUpdate(FS.rally,dt);
 {const h=s.min/60;if(h>=13&&h<17&&FS.rallyDay!==s.day&&!FS.rally&&Math.random()<dt/60){FS.rallyDay=s.day;newRally()}}if(FS.plow)plowUpdate(dt);
 {const h=s.min/60;if(h>=19.5&&h<21&&FS.festDay!==s.day&&!FS.fest){FS.festDay=s.day;newFest()}}
 if(s.weather==='Snow'&&!FS.plow){FS.plowT=(FS.plowT??25)-dt;if(FS.plowT<=0){FS.plowT=rnd(70,120);newPlow()}}
 FS.bursts=(FS.bursts||[]).filter(b=>(b.t+=dt)<1.6);
 // radio chatter
 FS.chatT=(FS.chatT??12)-dt;if(FS.chatT<=0){FS.chatT=rnd(22,48);const c=M.chatter();if(c){FS.msg.unshift(c[0]);FS.msg=FS.msg.slice(0,8);ftoast('Radio: '+c[0])}}
 // calls
 FS.callT-=dt;if(FS.callT<=0){FS.callT=rnd(35,70);if(FS.calls.length<3)newCall()}
 for(const c of FS.calls){if(c.type==='bolo'){if(c.car){c.x=c.car.x;c.y=c.car.y}continue}if(c.scene&&!c.scene.arrived&&Math.hypot(c.x-PL.x,c.y-PL.y)<160){c.scene.arrived=1;me('On scene at the traffic accident. Preventing secondary crashes.')}if(!c.scene||!c.scene.arrived)c.left-=dt*2;if(c.left<=0){radio(`${M.CT[c.type].n} call timed out — handed to another unit`,'bad');FS.score-=5;const dd=s.dist.find(z=>z.id===c.dist);if(dd)dd.sat=clamp(dd.sat-2,0,100);s.stats.expired++;s.today.expired++;c.dead=1}}
 for(const c of FS.calls.filter(c=>c.dead))finishCall(c);
 // custody
 if(FS.custody&&inStation(PL.x,PL.y)){const cu=FS.custody;FS.custody=null;FS.target=FS.calls.find(c=>c.type!=='bolo')||null;M.earn(300);M.addXP(40);FS.score+=15;me('Suspect handed over. Back on patrol.');s.stats.solved++;s.today.solved++;M.sfx('fanfare');
  show(`<h3 class="dh">Transport complete</h3><p>${esc(cu.name)} The suspect was handed over for custody. (${esc(cu.why)})</p><p class="big ok">Budget +300 · Field score +15</p><div class="lst">${opt('close','OK')}</div>`);FS.proc={kind:'result'}}
 if(FS.target&&FS.target.dead)FS.target=null;
 if(!FS.target&&!FS.custody){FS.target=FS.waypoint||FS.calls.find(c=>c.type!=='bolo')||null}
 // district banner
 const dn=distAt(PL.x,PL.y);if(dn!==FS.dist){FS.dist=dn;FS.distT=2.5}
 FS.distT-=dt;
 s.field.x=PL.x;s.field.y=PL.y;s.field.score=FS.score;
}

/* ================= RENDER ================= */
const cv=document.createElement('canvas'),ctx=cv.getContext('2d'),buf=document.createElement('canvas'),b=buf.getContext('2d'),LC=document.createElement('canvas'),lx=LC.getContext('2d');
let W=300,H=300,DPR=1,Z=1.6,camX=PL.x,camY=PL.y,vx0=0,vy0=0;
const rain=[];for(let i=0;i<90;i++)rain.push([Math.random(),Math.random(),rnd(.6,1.4)]);
function rot(img,x,y,a,w,h){b.save();b.translate(Math.round(x-vx0),Math.round(y-vy0));b.rotate(a);b.drawImage(img,-(w||img.width)/2|0,-(h||img.height)/2|0);b.restore()}
function render(){
 const s=S(),T=FS.t;
 const sp=PL.car?Math.hypot(PL.car.vx,PL.car.vy):0;
 const zt=(W<600?(PL.car?1.2:1.5):(PL.car?1.8:2.3))-(PL.car?clamp(sp/240,0,1)*(W<600?.3:.5):0);Z+=(zt-Z)*.05;
 const bw=Math.ceil(W/Z),bh=Math.ceil(H/Z);if(buf.width!==bw||buf.height!==bh){buf.width=bw;buf.height=bh;LC.width=bw;LC.height=bh}
 const lead=PL.car?.45:0;camX+=((PL.x+(PL.car?PL.car.vx*lead:0))-camX)*.12;camY+=((PL.y+(PL.car?PL.car.vy*lead:0))-camY)*.12;
 vx0=Math.round(camX-bw/2);vy0=Math.round(camY-bh/2);
 b.fillStyle='#2a3a2e';b.fillRect(0,0,bw,bh);
 b.drawImage(G,vx0,vy0,bw,bh,0,0,bw,bh);
 if(s.weather==='Snow'){b.fillStyle='rgba(240,245,255,.28)';b.fillRect(0,0,bw,bh)}else if(s.weather==='Rain'){b.fillStyle='rgba(10,20,50,.16)';b.fillRect(0,0,bw,bh)}
 const S2=(x,y)=>[Math.round(x-vx0),Math.round(y-vy0)];
 // checkpoint
 const cp=FS.cp;
 if(cp){const vert=cp.axis==='v',r0=cp.road*BW;for(let i=0;i<=4;i++){const [x,y]=vert?S2(r0+2+i*15,cp.pos):S2(cp.pos,r0+2+i*15);b.fillStyle='#f07a24';b.fillRect(x-2,y-2,4,4);b.fillStyle='#fff';b.fillRect(x-1,y-1,2,1)}
  const [sx,sy]=vert?S2(r0-10,cp.pos):S2(cp.pos,r0-10);b.fillStyle='#f5c518';b.fillRect(sx-7,sy-5,14,10);b.fillStyle='#c22';b.fillRect(sx-5,sy-3,10,1);b.fillRect(sx-5,sy+1,10,1)}
 for(const cl of FS.calls){const sc=cl.scene;if(!sc||!sc.tri)continue;const [x,y]=S2(sc.tri.x,sc.tri.y);b.fillStyle='#e83030';b.fillRect(x-1,y-4,2,1);b.fillRect(x-2,y-3,4,1);b.fillRect(x-3,y-2,6,1);b.fillRect(x-4,y-1,8,1);b.fillStyle='#ffb0a0';b.fillRect(x-1,y-2,2,1)}
 if(FS.barriers)for(const br of FS.barriers){if(br.crowd||br.rally)continue;for(let i=-2;i<=2;i++){const [x,y]=br.axis==='h'?S2(br.x+i*3,br.y-28+ (i+2)*14):S2(br.x-28+(i+2)*14,br.y);b.fillStyle='#f07a24';b.fillRect(x-2,y-2,4,4);b.fillStyle='#fff';b.fillRect(x-1,y-1,2,1)}const [sx,sy]=S2(br.x,br.y);b.fillStyle='#e9edf5';b.fillRect(sx-8,sy-2,16,4);b.fillStyle='#e03030';for(let i=0;i<4;i++)b.fillRect(sx-8+i*4,sy-2,2,4)}
 if(FS.rally&&FS.rally.state==='active'){const r=FS.rally;const [bx2,by2]=S2(r.x-40,r.lawful?r.by*BW+100:r.by*BW+70);b.fillStyle='#f4f0e6';b.fillRect(bx2,by2,80,7);b.fillStyle='#c33';b.fillRect(bx2+4,by2+2,72,1);b.fillRect(bx2+4,by2+4,60,1);
  r.lp.forEach((q,i)=>{if(r.line[i]){const [x,y]=S2(q[0]-26,q[1]);b.fillStyle='#f5c518';b.fillRect(x,y-1,52,2);b.fillStyle='#111';for(let j=0;j<52;j+=6)b.fillRect(x+j,y-1,3,2)}})}
 if(FS.fest&&FS.fest.state==='active'){const f=FS.fest,[x,y]=S2(f.hx,f.hy),r=10+f.hot/6|0;b.fillStyle=`rgba(255,${200-f.hot*1.6|0},60,${.25+f.hot/250})`;b.fillRect(x-r,y-r,r*2,r*2)}
 // markers
 for(const c of FS.calls){if(c.type==='bolo')continue;const [x,y]=S2(c.x,c.y),r=8+Math.sin(T*5)*2|0;b.strokeStyle='#f5c518';b.lineWidth=2;b.strokeRect(x-r,y-r,r*2,r*2)}
 if(FS.waypoint){const [x,y]=S2(FS.waypoint.x,FS.waypoint.y);b.fillStyle='#4ab0d9';b.fillRect(x-3,y-3,6,6)}
 // peds
 for(const p of FS.peds){const [x,y]=S2(p.x,p.y);if(x<-10||y<-10||x>bw+10||y>bh+10)continue;
  if(p.down>0){b.fillStyle=p.col;b.fillRect(x-4,y-2,8,4);b.fillStyle=p.hair;b.fillRect(x+3,y-1,3,3);continue}
  const k=p.kind==='child'?'child':p.kind==='riot'?'cop':'ped';rot(pedSpr(p.col,p.hair,p.ph|0,k),p.x,p.y,p.fixed?Math.PI:p.ang);
  if(p.kind==='protest'){b.fillStyle=p.violent?'#555':'#f4f4f4';b.fillRect(x-3,y-9,7,5);b.fillStyle=p.violent?'#888':'#d33';b.fillRect(x-2,y-7,5,1);b.fillStyle='#6b4a2a';b.fillRect(x,y-4,1,3)}
  if(p.kind==='riot'){b.fillStyle='#b9c3d6';b.fillRect(x-4,y+3,9,3);b.fillStyle='#e8edf7';b.fillRect(x-3,y+3,7,1)}
  if(p.kind==='leader'){b.fillStyle='#f5c518';b.fillRect(x-2,y-2,5,4)}}
 // cars
 for(const c of FS.cars){const [x,y]=S2(c.x,c.y);if(x<-40||y<-40||x>bw+40||y>bh+40)continue;
  b.fillStyle='rgba(0,0,0,.3)';b.save();b.translate(x+2,y+2);b.rotate(c.ang);b.fillRect(-6,-c.l/2,12,c.l);b.restore();
  rot(carSpr(c.col,c.kind),c.x,c.y,c.ang);
  if((c.kind==='police'||c.kind==='amb')&&c.siren){const on=(T*8|0)%2;b.save();b.translate(x,y);b.rotate(c.ang);b.fillStyle=on?'#ff3030':'#ffffff';b.fillRect(-4,-1,4,2);b.fillStyle=on?'#ffffff':'#3060ff';b.fillRect(0,-1,4,2);b.restore()}
  if(c.state==='wreck'||c.state==='caught'||c.state==='pulled'||c.state==='check'){if((T*3|0)%2){b.save();b.translate(x,y);b.rotate(c.ang);b.fillStyle='#ffb020';b.fillRect(-6,-c.l/2,2,1);b.fillRect(4,-c.l/2,2,1);b.fillRect(-6,c.l/2-1,2,1);b.fillRect(4,c.l/2-1,2,1);b.restore()}}
 }
 for(let i=Math.max(0,Math.floor(vx0/BW));i<=Math.min(NB,Math.ceil((vx0+bw)/BW));i++)for(let j=Math.max(0,Math.floor(vy0/BW));j<=Math.min(NB,Math.ceil((vy0+bh)/BW));j++){
  const X0=i*BW,Y0=j*BW,C={g:'#3cf07a',y:'#ffcc33',r:'#ff4040'};
  for(const [x,y,v] of [[X0-5,Y0-5,1],[X0+67,Y0+67,1],[X0+67,Y0-5,0],[X0-5,Y0+67,0]]){const [sx,sy]=S2(x,y);if(sx<-5||sy<-5||sx>bw+5||sy>bh+5)continue;b.fillStyle='#16181e';b.fillRect(sx-1,sy-3,4,8);b.fillStyle=C[sig(i,j,!!v)];b.fillRect(sx,sy+(sig(i,j,!!v)==='g'?2:sig(i,j,!!v)==='y'?0:-2),2,2)}}
 // player & mumu
 if(!PL.car){if(FS.mumuOn)rot(pedSpr('#fff','#fff',MU.ph|0,'mumu'),MU.x,MU.y,MU.ang);rot(pedSpr('#2f5bb7','#222',PL.ph|0,'cop'),PL.x,PL.y,PL.ang)}
 if(cp){const vert=cp.axis==='v',r0=cp.road*BW;const [x,y]=vert?S2(r0+70,cp.pos+6):S2(cp.pos+6,r0+70);rot(pedSpr('#c8e04a','#222',0,'cop'),x+vx0,y+vy0,vert?-Math.PI/2:0);b.fillStyle=(T*4|0)%2?'#ff4040':'#ff9090';b.fillRect(x+3,y-4,1,4)}
 // buildings
 const K=.016;
 const vis=BLD.filter(o=>o.x<vx0+bw+160&&o.x+o.w>vx0-160&&o.y<vy0+bh+160&&o.y+o.h>vy0-160).sort((a,c)=>a.H-c.H);
 const night=M.dark();
 for(const o of vis){const k=1+o.H*K*1.0,P=(x,y)=>[Math.round(camX+(x-camX)*k-vx0),Math.round(camY+(y-camY)*k-vy0)],Q=(x,y)=>[Math.round(x-vx0),Math.round(y-vy0)];
  const x0=o.x,y0=o.y,x1=o.x+o.w,y1=o.y+o.h;
  const b0=Q(x0,y0),b1=Q(x1,y0),b2=Q(x1,y1),b3=Q(x0,y1),r0=P(x0,y0),r1=P(x1,y0),r2=P(x1,y1),r3=P(x0,y1);
  const quad=(a,c,d,e,col)=>{b.fillStyle=col;b.beginPath();b.moveTo(a[0],a[1]);b.lineTo(c[0],c[1]);b.lineTo(d[0],d[1]);b.lineTo(e[0],e[1]);b.closePath();b.fill()};
  quad(b0,b1,r1,r0,sh(o.col,-.4));quad(b1,b2,r2,r1,sh(o.col,-.18));quad(b3,b2,r2,r3,sh(o.col,-.05));quad(b0,b3,r3,r0,sh(o.col,-.28));
  const fl=Math.min(8,Math.max(1,Math.round(o.H)));
  for(let i=1;i<fl;i++){const t=i/fl,L=(p,q)=>[Math.round(p[0]+(q[0]-p[0])*t),Math.round(p[1]+(q[1]-p[1])*t)];
   b.strokeStyle=sh(o.col,-.5);b.lineWidth=1;for(const [p1,q1,p2,q2] of [[b3,r3,b2,r2],[b1,r1,b2,r2],[b0,r0,b1,r1],[b0,r0,b3,r3]]){const a=L(p1,q1),c=L(p2,q2);b.beginPath();b.moveTo(a[0]+.5,a[1]+.5);b.lineTo(c[0]+.5,c[1]+.5);b.stroke()}
   if(night>.1){for(const [p1,q1,p2,q2] of [[b3,r3,b2,r2],[b1,r1,b2,r2]]){const a=L(p1,q1),c=L(p2,q2);for(let j=1;j<6;j++){if(((o.seed*97+i*13+j*7)|0)%3)continue;const u=j/6;b.fillStyle='#ffd77a';b.fillRect(Math.round(a[0]+(c[0]-a[0])*u),Math.round(a[1]+(c[1]-a[1])*u)-1,2,1)}}}}
  const rw=r2[0]-r0[0],rh=r2[1]-r0[1];b.fillStyle=sh(o.roof,-.25);b.fillRect(r0[0],r0[1],rw,rh);b.fillStyle=o.roof;b.fillRect(r0[0]+1,r0[1]+1,rw-2,rh-2);
  if(o.kind==='police'){b.fillStyle='#f5f7fb';b.fillRect(r0[0]+3,r0[1]+3,rw-6,2);b.fillStyle='#f5c518';const cx=r0[0]+rw/2|0,cy=r0[1]+rh/2|0;b.fillRect(cx-4,cy-4,8,8);b.fillStyle=o.roof;b.fillRect(cx-2,cy-2,4,4);b.fillStyle='#f5f7fb';b.fillRect(cx+12,cy-6,2,12);b.fillRect(cx+20,cy-6,2,12);b.fillRect(cx+12,cy-1,10,2)}
  else if(o.kind==='house'){b.fillStyle=sh(o.roof,.15);b.fillRect(r0[0]+1,r0[1]+1,rw-2,Math.max(1,rh/2|0));b.fillStyle=sh(o.roof,-.3);b.fillRect(r0[0]+1,r0[1]+(rh/2|0),rw-2,1)}
  else if(o.kind==='palace'){b.fillStyle=sh(o.roof,.2);for(let y=r0[1]+2;y<r0[1]+rh-1;y+=3)b.fillRect(r0[0]+1,y,rw-2,1);b.fillStyle='#c9a06a';b.fillRect(r0[0],r0[1]+(rh/2|0),rw,1)}
  else if(o.kind==='night'){b.fillStyle=night>.1?['#ff4fd8','#4fe0ff','#ffe04f'][(o.seed*3)|0]:sh(o.roof,.3);b.fillRect(r0[0],r0[1],rw,1);b.fillRect(r0[0],r0[1]+rh-1,rw,1)}
  else{const n=((o.seed*5)|0)+1;for(let i=0;i<n;i++){const ax=r0[0]+3+((o.seed*(i+3)*131)%1*(rw-10)|0),ay=r0[1]+3+((o.seed*(i+7)*71)%1*(rh-10)|0);b.fillStyle=sh(o.roof,-.35);b.fillRect(ax+1,ay+1,5,4);b.fillStyle=sh(o.roof,.25);b.fillRect(ax,ay,5,4)}}
 }
 // trees
 for(const t of TREES){if(t[0]<vx0-20||t[0]>vx0+bw+20||t[1]<vy0-20||t[1]>vy0+bh+20)continue;const k=1.1,x=Math.round(camX+(t[0]-camX)*1.03-vx0),y=Math.round(camY+(t[1]-camY)*1.03-vy0),r=t[2]|0;void k;
  b.fillStyle='rgba(0,0,0,.25)';b.fillRect(x-r+3,y-r+3,r*2,r*2);b.fillStyle='#2b6a36';b.fillRect(x-r,y-r+2,r*2,r*2-4);b.fillRect(x-r+2,y-r,r*2-4,r*2);b.fillStyle='#3f8a4a';b.fillRect(x-r+2,y-r+2,r-1,r-1);b.fillStyle='#5aa860';b.fillRect(x-r+3,y-r+3,2,2)}
 // weather
 if(s.weather==='Rain'){b.fillStyle='rgba(170,200,255,.5)';for(const r of rain){b.fillRect(((r[0]*bw+T*30*r[2])%bw)|0,((r[1]*bh+T*280*r[2])%bh)|0,1,4)}}
 if(s.weather==='Snow'){b.fillStyle='#fff';for(const r of rain){b.fillRect(((r[0]*bw+Math.sin(T+r[1]*9)*8+bw)%bw)|0,((r[1]*bh+T*25*r[2])%bh)|0,r[2]>1?2:1,r[2]>1?2:1)}}
 if(s.weather==='Fog'){b.fillStyle='rgba(220,225,235,.25)';b.fillRect(0,0,bw,bh)}
 // night lights
 if(night>0){lx.globalCompositeOperation='source-over';lx.clearRect(0,0,bw,bh);lx.fillStyle=`rgba(4,8,30,${Math.min(.82,night*1.6)})`;lx.fillRect(0,0,bw,bh);lx.globalCompositeOperation='destination-out';
  const hole=(x,y,r,a)=>{x-=vx0;y-=vy0;if(x<-r||y<-r||x>bw+r||y>bh+r)return;const g=lx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');lx.fillStyle=g;lx.fillRect(x-r,y-r,2*r,2*r)};
  for(const l of LAMPS)hole(l[0],l[1],34,.75);
  for(const c of FS.cars){const fx=Math.sin(c.ang),fy=-Math.cos(c.ang);if(c.state==='parked'||c.state==='wreck')continue;hole(c.x+fx*24,c.y+fy*24,16,.9);hole(c.x+fx*48,c.y+fy*48,24,.7)}
  if(!PL.car){const fx=Math.sin(PL.ang),fy=-Math.cos(PL.ang);hole(PL.x+fx*20,PL.y+fy*20,26,.8);hole(PL.x,PL.y,14,.6)}
  if(cp)hole(cp.axis==='v'?cp.road*BW+32:cp.pos,cp.axis==='v'?cp.pos:cp.road*BW+32,70,.9);
  hole(STN.x+64,STN.y+90,60,.8);
  b.drawImage(LC,0,0);
  b.globalCompositeOperation='lighter';
  for(const c of FS.cars){if(!((c.kind==='police'||c.kind==='amb'||c.kind==='tow')&&c.siren))continue;const on=(T*8|0)%2,[x,y]=S2(c.x,c.y),g=b.createRadialGradient(x,y,0,x,y,40);g.addColorStop(0,on?'rgba(255,40,40,.5)':'rgba(40,80,255,.5)');g.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=g;b.fillRect(x-40,y-40,80,80)}
  b.globalCompositeOperation='source-over';
 }
 ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(buf,0,0,bw,bh,0,0,bw*Z*DPR,bh*Z*DPR);
 if(FS.flash>0){ctx.fillStyle=`rgba(255,255,255,${FS.flash*4})`;ctx.fillRect(0,0,cv.width,cv.height)}
 // overlay
 ctx.setTransform(DPR,0,0,DPR,0,0);
 const O=(x,y)=>[(x-vx0)*Z,(y-vy0)*Z];
 if(FS.bursts&&FS.bursts.length){ctx.save();ctx.globalCompositeOperation='lighter';for(const bu of FS.bursts){const [x,y]=O(bu.x,bu.y),r=bu.t*70*Z,a=Math.max(0,1-bu.t/1.6);ctx.fillStyle=bu.c;ctx.globalAlpha=a;for(let i=0;i<bu.n;i++){const an=i/bu.n*6.283,px=x+Math.cos(an)*r,py=y+Math.sin(an)*r+bu.t*bu.t*14;ctx.fillRect(px-2,py-2,4,4);ctx.fillRect(px-Math.cos(an)*8-1,py-Math.sin(an)*8-1,2,2)}if(bu.t<.15){ctx.globalAlpha=1-bu.t/.15;ctx.fillRect(x-6,y-6,12,12)}}ctx.restore()}
 const lab=(x,y,t,bg,fg)=>{ctx.font='13px "Do Hyeon","Noto Sans KR",sans-serif';const w=ctx.measureText(t).width+10;ctx.fillStyle=bg;ctx.fillRect(Math.round(x-w/2),Math.round(y-9),Math.round(w),18);ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,Math.round(x),Math.round(y+1))};
 for(const c of FS.cars){const [x,y]=O(c.x,c.y);if(x<-30||y<-30||x>W+30||y>H+30)continue;
  if(c.state==='check')lab(x,y-26,'Awaiting test','#f5c518','#1b1400');if(c.state==='pulled')lab(x,y-26,'Pulled over','#f5c518','#1b1400');if(c.state==='caught')lab(x,y-26,'Can arrest','#ef5350','#fff');if(c===FS.suspect&&c.state!=='caught')lab(x,y-26,c.state==='flee'?'Fleeing':'Wanted car','#ef5350','#fff');if(c.state==='impound')lab(x,y-26,'Awaiting tow','#555','#fff');
  if(c.state==='drive'&&c.viol)lab(x,y-26,'Ran red','#f08a24','#fff');
  else if(c.state==='drive'&&c.speeder&&c.spd*M2KM>70&&Math.hypot(c.x-PL.x,c.y-PL.y)<190){const k=Math.round(c.spd*M2KM);c.seenSpd=Math.max(c.seenSpd||0,k);lab(x,y-26,`Speeding ${k}km/h`,'#f08a24','#fff')}
  if(c.state==='block'&&c.kind==='police')lab(x,y-26,'Roadblock','#2f5bb7','#fff');if(c.state==='unit')lab(x,y-26,c.call,'#2f5bb7','#fff');if(c.kind==='amb')lab(x,y-26,'119','#e03030','#fff');if(c.kind==='tow')lab(x,y-26,'Tow','#e8b020','#1b1400')}
 for(const c of FS.calls){if(c.type==='bolo')continue;const [x,y]=O(c.x,c.y);lab(x,y-30,M.CT[c.type].n,'#f5c518','#1b1400')}
 if(FS.fest){const f=FS.fest;if(f.state==='call'){const [x,y]=O(f.x,f.y);lab(x,y,'Fireworks festival safety','#b06aff','#fff')}else if(f.state==='active'){f.roads.forEach((r,i)=>{if(!f.closed[i]){const [x,y]=O(r[0],r[1]);lab(x,y-14,'Close road','#f08a24','#fff')}});const [hx,hy]=O(f.hx,f.hy);lab(hx,hy-20,`Crowd ${Math.round(f.hot)}%`,f.hot>70?'#ef5350':'#f5c518',f.hot>70?'#fff':'#1b1400');if(f.kid&&!f.kidOk){const [kx,ky]=O(f.kid.x,f.kid.y);lab(kx,ky-16,'Lost child','#f5c518','#1b1400')}}}
 if(FS.rally){const r=FS.rally;if(r.state==='call'){const [x,y]=O(r.x,r.y);lab(x,y,r.lawful?'Rally (reported)':'Unreported rally','#e0574f','#fff')}else if(r.state==='active'){const [x,y]=O(r.x,r.lawful?r.by*BW+100:r.by*BW+70);lab(x,y-12,r.topic.split(' (')[0],'#f4f0e6','#a02020');r.lp.forEach((q,i)=>{if(!r.line[i]){const [a,c]=O(q[0],q[1]);lab(a,c-12,'Police line','#f08a24','#fff')}});if(r.leader&&!r.leader.gone){const [a,c]=O(r.leader.x,r.leader.y);lab(a,c-16,'Organizer','#f5c518','#1b1400')}for(const p of FS.peds)if(p.violent&&!p.gone){const [a,c]=O(p.x,p.y);lab(a,c-16,p.ev?'Evidence taken':'Violent','#ef5350','#fff')}}}
 if(FS.plow){const [x,y]=O(FS.plow.car.x,FS.plow.car.y);lab(x,y-28,`Snowplow escort ${Math.round(FS.plow.t)}/35s`,'#e8b020','#1b1400')}
 if(cp){const [x,y]=cp.axis==='v'?O(cp.road*BW-10,cp.pos):O(cp.pos,cp.road*BW-10);lab(x,y-22,'DUI checkpoint','#ef5350','#fff')}
 if(!PL.car&&FS.mumuOn){const [x,y]=O(MU.x,MU.y);lab(x,y-16,'Mumu','#fff','#d0446a')}
 if(inStation(PL.x,PL.y)||1){const [x,y]=O(STN.x+64,STN.y-4);if(x>-60&&y>-60&&x<W+60&&y<H+60)lab(x,y,'Mumu Police Station','#203f8f','#f5c518')}
 const tg=FS.custody?{x:STN.x+64,y:STN.y+100}:FS.suspect&&FS.suspect.state!=='caught'?FS.suspect:FS.rally&&FS.rally.state==='call'?FS.rally:FS.fest&&FS.fest.state==='call'?FS.fest:FS.plow?FS.plow.car:FS.target;
 if(tg){const [x,y]=O(tg.x,tg.y);const m=40;if(x<m||y<m+60||x>W-m||y>H-m-130){const cx=W/2,cy=H/2,a=Math.atan2(y-cy,x-cx),r=Math.min(W/2-36,H/2-110);const ax=cx+Math.cos(a)*r,ay=cy+Math.sin(a)*r;
  ctx.save();ctx.translate(ax,ay);ctx.rotate(a);ctx.fillStyle=FS.suspect&&tg===FS.suspect?'#ef5350':'#f5c518';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-8,-10);ctx.lineTo(-8,10);ctx.closePath();ctx.fill();ctx.restore();
  lab(ax,ay+20,Math.round(Math.hypot(tg.x-PL.x,tg.y-PL.y)*PX2M)+'m','rgba(8,12,30,.85)','#fff')}}
}
function minimap(){
 const c=$('fmm'),x=c.getContext('2d');x.imageSmoothingEnabled=false;const span=48,s=c.width/span,tx=PL.x/16-span/2,ty=PL.y/16-span/2;
 x.fillStyle='#10162e';x.fillRect(0,0,c.width,c.height);x.drawImage(MMc,tx,ty,span,span,0,0,c.width,c.height);
 const dot=(wx,wy,col,r)=>{const px=(wx/16-tx)*s,py=(wy/16-ty)*s;x.fillStyle=col;x.fillRect(Math.round(clamp(px,2,c.width-2)-r),Math.round(clamp(py,2,c.height-2)-r),r*2,r*2)};
 dot(STN.x+64,STN.y+64,'#4a7fe6',3);
 for(const k of FS.calls)if(k.type!=='bolo')dot(k.x,k.y,'#f5c518',2);
 if(FS.suspect)dot(FS.suspect.x,FS.suspect.y,(FS.t*4|0)%2?'#ef5350':'#fff',2);
 for(const u of FS.cars)if(u.kind==='police'&&u!==PL.car&&u.state!=='parked')dot(u.x,u.y,'#6aa0ff',1.5);
 if(FS.cp)dot(FS.cp.axis==='v'?FS.cp.road*BW+32:FS.cp.pos,FS.cp.axis==='v'?FS.cp.pos:FS.cp.road*BW+32,'#f07a24',2);
 if(FS.waypoint)dot(FS.waypoint.x,FS.waypoint.y,'#4ab0d9',2);
 if(FS.fest)dot(FS.fest.x,FS.fest.y,'#b06aff',3);if(FS.rally)dot(FS.rally.x,FS.rally.y,'#e0574f',3);if(FS.plow)dot(FS.plow.car.x,FS.plow.car.y,'#e8b020',2);
 x.fillStyle='#fff';x.save();x.translate(c.width/2,c.height/2);x.rotate(PL.car?PL.car.ang:PL.ang);x.beginPath();x.moveTo(0,-5);x.lineTo(4,4);x.lineTo(-4,4);x.closePath();x.fill();x.restore();
}
function bigMap(){
 show(`<h3 class="dh">City map</h3><p class="mut">Tap anywhere to set a GPS destination. Yellow = calls, red = wanted car, orange = DUI checkpoint.</p><canvas id="fbig" width="348" height="348" style="width:100%;image-rendering:pixelated;border-radius:6px;touch-action:none"></canvas><div class="row">${opt('wpclear','Clear destination')}${opt('close','Close')}</div>`);
 FS.proc={kind:'map'};
 const c=$('fbig'),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(MMc,0,0,348,348);const s=348/MPX;
 x.font='bold 11px "Noto Sans KR",sans-serif';x.textAlign='center';
 for(let by=0;by<NB;by++)for(let bx=0;bx<NB;bx++){const k=DMAP[by][bx];if((bx+by)%2&&k!=='X')continue;x.fillStyle='rgba(8,12,30,.65)';const t=dname(DK[k]);const w=x.measureText(t).width+6;x.fillRect((bx*BW+144)*s-w/2,(by*BW+144)*s-8,w,15);x.fillStyle=k==='X'?'#f5c518':'#fff';x.fillText(t,(bx*BW+144)*s,(by*BW+144)*s+3)}
 const dot=(wx,wy,col,r)=>{x.fillStyle=col;x.fillRect(wx*s-r,wy*s-r,r*2,r*2)};
 for(const k of FS.calls)if(k.type!=='bolo')dot(k.x,k.y,'#f5c518',4);if(FS.suspect)dot(FS.suspect.x,FS.suspect.y,'#ef5350',4);if(FS.waypoint)dot(FS.waypoint.x,FS.waypoint.y,'#4ab0d9',4);
 if(FS.cp)dot(FS.cp.axis==='v'?FS.cp.road*BW+32:FS.cp.pos,FS.cp.axis==='v'?FS.cp.pos:FS.cp.road*BW+32,'#f07a24',4);
 dot(PL.x,PL.y,'#fff',4);
 c.addEventListener('click',e=>{const r=c.getBoundingClientRect(),wx=(e.clientX-r.left)/r.width*MPX,wy=(e.clientY-r.top)/r.height*MPX;FS.waypoint={x:wx,y:wy,label:'Destination'};FS.target=FS.waypoint;ftoast(`${dname(distAt(wx,wy))} set as destination`);FS.proc=null;M.RT.lock=false;M.closeModal()});
}
function radioPanel(){
 const L=FS.calls.map(c=>{const n=c.type==='bolo'?`Wanted car ${c.car?c.car.plate:''}`:M.CT[c.type].n;const d=Math.round(Math.hypot(c.x-PL.x,c.y-PL.y)*PX2M);return opt('go'+c.id,`${n} · ${dname(c.type==='bolo'?distAt(c.x,c.y):c.dist)}`,`${d}m${c.type!=='bolo'?' · Left '+M.tm(c.left):''} — tap to set GPS`)}).join('');
 const f=S().field,du=f.dui;
 show(`<h3 class="dh">Radio</h3><div class="lst">${L||'<p class="mut">No pending calls. Patrol freely.</p>'}</div>
 <p><b>Recent radio</b></p>${FS.msg.slice(0,4).map(m=>`<div class="clue">${esc(m)}</div>`).join('')||'<p class="mut">-</p>'}
 <p><b>Field record</b> · Rating ${fmt(FS.score)} · Calls handled ${f.calls} · Arrests ${f.arrests}</p><p class="mut">DUI tests ${du.checked||0} · Suspended ${du.susp||0} · Revoked ${du.rev||0} · Refused ${du.ref||0} · Missed ${du.miss||0}</p>
 <p><b>Sound</b></p><label class="cd">Music <input type="range" min="0" max="1" step=".05" id="vM" value="${S().set.music}"></label><label class="cd">Sound effects (engine, siren) <input type="range" min="0" max="1" step=".05" id="vS" value="${S().set.sfx}"></label><label class="cd">Ambience (city, rain) <input type="range" min="0" max="1" step=".05" id="vB" value="${S().set.amb??.5}"></label><label class="pick"><input type="checkbox" id="vT" ${S().set.tts!==false?'checked':''}> Read radio aloud</label><div class="row"><a class="btn" href="index.html" data-a="golang">한국어</a><a class="btn" href="en.html" data-a="golang">English</a></div>
 <div class="lst">${FS.suspect&&FS.suspect.state==='flee'&&FS.cars.filter(c=>c.state==='unit').length<2?opt('unit','Request backup unit','A fellow patrol car chases and rams the fleeing car'):''}${FS.suspect&&FS.suspect.state==='flee'?opt('block','Request roadblock','A backup car blocks the road ahead of the fleeing car'+(FS.t<(FS.blockCd||0)?` · ${Math.ceil(FS.blockCd-FS.t)}s until available`:'')):''}${FS.rally?'':opt('rally','Volunteer for rally duty','Keep a reported rally orderly or respond to an unreported one (also happens automatically 1–5 PM)')}${FS.fest?'':opt('fest','Volunteer for event safety','Fireworks festival at tourist area/park (also happens automatically at 7:30 PM)')}${opt('shift','Change shift (day/night)')}${opt('close','Close')}</div>`);FS.proc={kind:'radio'};
}
function shiftPanel(){show(`<h3 class="dh">Shift change</h3><p>Drunk drivers are caught most often 10 PM–4 AM around the nightlife district.</p><div class="lst">${opt('sh9','Day shift (09:00)')}${opt('sh21','Night shift (21:00)')}${opt('sh0','Late-night shift (00:30)')}${opt('close','Keep the current time')}</div>`);FS.proc={kind:'shift'}}

/* ================= UI ================= */
function ftoast(m,k){const d=document.createElement('div');d.className='toast '+(k||'');d.textContent=m;const t=$('ftoasts');t.appendChild(d);while(t.children.length>3)t.firstChild.remove();setTimeout(()=>d.remove(),3200)}
const css=document.createElement('style');css.textContent=`
#field{position:fixed;inset:0;z-index:15;background:#10162e;overflow:hidden;touch-action:none}
#field[hidden]{display:none}
#field canvas.main{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
#fhud{position:absolute;left:0;right:0;top:0;display:flex;flex-wrap:wrap;gap:5px;align-items:center;padding:calc(6px + env(safe-area-inset-top)) 8px 6px;background:rgba(10,16,36,.86);border-bottom:2px solid #070b1a}
#fhud .chip{min-height:30px;font-size:16px}
#fmis{position:absolute;left:8px;top:calc(96px + env(safe-area-inset-top));max-width:min(56%,260px);background:rgba(10,16,36,.9);border:2px solid var(--ln);border-left:5px solid var(--y);border-radius:6px;padding:6px 9px;font-size:13px;pointer-events:none}
#fmis b{font-family:'Do Hyeon';font-size:16px;font-weight:400;display:block}
#fmm{position:absolute;right:8px;top:calc(96px + env(safe-area-inset-top));width:112px;height:112px;border:2px solid var(--ln);border-radius:8px;image-rendering:pixelated;background:#10162e}
#fdist{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-size:30px;color:#fff;text-shadow:0 2px 0 #000,0 0 12px #000;pointer-events:none;transition:opacity .4s}
#fjoy{position:absolute;left:18px;bottom:calc(34px + env(safe-area-inset-bottom));width:128px;height:128px;border-radius:50%;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.25);touch-action:none}
#fknob{position:absolute;left:39px;top:39px;width:50px;height:50px;border-radius:50%;background:rgba(245,197,24,.75);border:2px solid #b8920c;pointer-events:none}
#fbtns{position:absolute;right:10px;bottom:calc(30px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(3,56px);gap:7px}
#fbtns button{min-height:50px;background:rgba(10,16,36,.9);border:2px solid var(--ln);border-radius:10px;font-family:'Do Hyeon';font-size:15px;line-height:1.1;padding:2px}
#fbtns button.on{background:#7a1c1c;border-color:var(--r)}
#fAct{grid-column:1/4;background:var(--y)!important;color:#1b1400;border-color:#b8920c!important;font-size:19px!important}
#fAct[hidden]{display:none}
#ftoasts{position:absolute;left:50%;bottom:calc(200px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;flex-direction:column;gap:6px;align-items:center;width:min(92%,420px);pointer-events:none}
#fver{position:absolute;left:0;right:0;bottom:0;font-size:13px;color:#8d97bd;text-align:center;padding:2px 6px env(safe-area-inset-bottom);background:rgba(7,11,26,.8)}
.fsb{background:var(--y);color:#1b1400;border-radius:6px;padding:4px 10px;min-height:32px;font-family:'Do Hyeon';font-size:16px}
`;document.head.appendChild(css);
const F=document.createElement('div');F.id='field';F.hidden=true;F.innerHTML=`
<header id="fhud"><button class="fsb" data-a="fbtn" data-v="station" id="fSt">Station</button><div class="chip"><b id="fClk"></b></div><div class="chip"><i>Budget</i><b id="fBud"></b></div><div class="chip"><i>Field score</i><b id="fSc"></b></div><div class="chip"><b id="fSpd"></b></div></header>
<div id="fmis"></div><canvas id="fmm" width="224" height="224" data-a="fbtn" data-v="map"></canvas><div id="fdist" class="dh"></div>
<div id="fjoy"><div id="fknob"></div></div>
<div id="fbtns"><button data-a="fbtn" data-v="act" id="fAct" hidden>Interact</button><button data-a="fbtn" data-v="car" id="fCar">Enter car</button><button data-a="fbtn" data-v="siren" id="fSir">Siren</button><button data-a="fbtn" data-v="cp" id="fCp">DUI<br>check</button><button data-a="fbtn" data-v="radio" id="fRad">Radio</button><button data-a="fbtn" data-v="map">Map</button><button data-a="fbtn" data-v="mumu" id="fMu">Mumu<br>buddy</button></div>
<div id="ftoasts"></div><footer id="fver"></footer>`;
document.body.appendChild(F);cv.className='main';F.prepend(cv);
function resize(){const r=F.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);DPR=Math.min(window.devicePixelRatio||1,3);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR)}
new ResizeObserver(resize).observe(F);
// joystick
{const jz=$('fjoy'),kn=$('fknob');let id=null;
 const mv=e=>{const r=jz.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=(e.clientX-cx)/50,dy=(e.clientY-cy)/50;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}joy={x:dx,y:dy};kn.style.transform=`translate(${dx*40}px,${dy*40}px)`};
 jz.addEventListener('pointerdown',e=>{id=e.pointerId;jz.setPointerCapture(id);M.audioInit();mv(e)});
 jz.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});
 const end=e=>{if(e.pointerId!==id)return;id=null;joy={x:0,y:0};kn.style.transform=''};jz.addEventListener('pointerup',end);jz.addEventListener('pointercancel',end);}
addEventListener('keydown',e=>{if(!on)return;const k=e.key.length===1?e.key.toLowerCase():e.key;keys.add(k);if(!$('modal').hidden)return;
 if(k==='e')btn('car');if(k==='q')btn('siren');if(k==='f'||k===' ')btn('act');if(k==='c')btn('cp');if(k==='m')btn('map');if(k==='r')btn('radio');if(k.startsWith('Arrow')||k===' ')e.preventDefault()});
addEventListener('keyup',e=>keys.delete(e.key.length===1?e.key.toLowerCase():e.key));
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||!on)return;if(t.dataset.a==='fbtn')btn(t.dataset.v);if(t.dataset.a==='fx')fxh(t.dataset.v)});
function fxh(v){
 const P=FS.proc;
 if(P&&P.kind==='map'){if(v==='wpclear'){FS.waypoint=null;FS.target=FS.calls.find(c=>c.type!=='bolo')||null}FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P&&P.kind==='radio'){if(v.startsWith('go')){const c=FS.calls.find(k=>'go'+k.id===v);if(c){FS.target=c.type==='bolo'?null:c;ftoast('GPS set')}}if(v==='shift')return shiftPanel();
  if(v==='fest'&&!FS.fest){newFest()}
  if(v==='rally'&&!FS.rally){newRally()}
  if(v==='unit'){if(!callUnit())ftoast('No backup units available right now','warn')}
  if(v==='block'){const su=FS.suspect;if(su&&su.state==='flee'){if(FS.t<(FS.blockCd||0)){ftoast('Backup unit is on its way','warn')}else{const [fx,fy]=DV[su.dir];const bc=mkCar({x:su.x+fx*150,y:su.y+fy*150,ang:DA[su.dir]+Math.PI/2,kind:'police',col:'#f2f4f8',model:'Backup unit',plate:'Police backup',state:'block',siren:true,gone:FS.t+45});FS.cars.push(bc);FS.blockCd=FS.t+60;radio('A backup car is blocking the road ahead','good')}}}FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P&&P.kind==='shift'){if(v.startsWith('sh')){S().min={sh9:540,sh21:1260,sh0:30}[v];ftoast('Shift changed')}FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P&&P.kind==='cpend'){if(v==='cpok'){const st=FS.cp.st,sc=(st.checked||0)*2+(st.susp||0)*5+(st.rev||0)*8;M.earn(sc*10);M.addXP(sc);FS.cp=null;FS.cars.forEach(c=>{if(c.state==='check')releaseCar(c)});ftoast(`Checkpoint closed · Budget +${sc*10}`,'good')}FS.proc=null;M.RT.lock=false;M.closeModal();return}
 if(P&&P.kind==='scene')return sceneFx(v);
 if(P&&P.kind==='rally')return rallyFx(v);
 if(P&&P.kind==='leave'){if(v==='leave')leave();else{FS.proc=null;M.RT.lock=false;M.closeModal()}return}
 fx(v);
}
function btn(v){
 M.audioInit();
 if(v==='act'){const c=context();if(c)c.f();return}
 if(v==='car'){if(PL.car)exitCar();else{const pc=nearest(FS.cars,30,o=>o.kind==='police'&&o.state==='parked');if(pc)enter(pc);else ftoast('No patrol car nearby','warn')}return}
 if(v==='siren'){if(!PL.car){ftoast('You need to be in a patrol car','warn');return}PL.car.siren=!PL.car.siren;FS.sirT=0;if(!PL.car.siren&&FS.pull&&FS.pull.state==='pull')releaseCar(FS.pull);return}
 if(v==='cp'){
  if(FS.cp){const st=FS.cp.st;show(`<h3 class="dh">End DUI checkpoint</h3><div class="bars"><span>Cars tested</span><b>${st.checked||0}</b><span></span><span>suspension</span><b>${st.susp||0}</b><span></span><span>revocation</span><b>${st.rev||0}</b><span></span><span>Refusals</span><b>${st.ref||0}</b><span></span><span>Fled the checkpoint</span><b>${st.fled||0}</b><span></span><span>Drunk drivers missed</span><b class="ng">${st.miss||0}</b><span></span></div><div class="lst">${opt('cpok','End checkpoint and pack up')}${opt('close','Keep checking')}</div>`);FS.proc={kind:'cpend'};return}
  const v2=cpValid();if(!v2){ftoast(PL.car?'Get out and stand on the road':'Stand in the middle of a road (not an intersection) to set up','warn');return}
  FS.cp={id:++FS.cid,...v2,st:{}};M.sfx('coin');me(`${dname(distAt(PL.x,PL.y))} DUI checkpoint started.`);ftoast(`${dname(distAt(PL.x,PL.y))} DUI checkpoint set! Traffic stops in both directions`,'good');return}
 if(v==='radio')return radioPanel();
 if(v==='map')return bigMap();
 if(v==='mumu'){FS.mumuOn=!FS.mumuOn;if(FS.mumuOn){MU.x=PL.x+8;MU.y=PL.y+8;M.sfx('bark')}ftoast(FS.mumuOn?'Mumu patrols with you (bonus on missing/child calls)':'Mumu rests at the station');return}
 if(v==='station'){if(!inStation(PL.x,PL.y)){show(`<h3 class="dh">Return to the station?</h3><p>Go straight to station management from here. Ongoing checkpoints and calls stay as they are.</p><div class="lst">${opt('leave','To station management')}${opt('stay','Keep patrolling')}</div>`);FS.proc={kind:'leave'};return}leave()}
}
let hudT=0;
function hud(){
 const s=S(),h=s.min/60|0,m=s.min%60|0;$('fClk').textContent=`Day ${s.day} ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')} ${s.weather}`;
 $('fBud').textContent=fmt(s.budget);$('fSc').textContent=fmt(FS.score);
 $('fSpd').textContent=PL.car?`${Math.round(Math.abs(PL.car.spd)*M2KM)} km/h`:'On foot';
 $('fCar').textContent=PL.car?'Exit car':'Enter car';$('fSir').classList.toggle('on',!!(PL.car&&PL.car.siren));$('fCp').innerHTML=FS.cp?'DUI<br>end':'DUI<br>check';$('fMu').classList.toggle('on',FS.mumuOn);
 const c=context();$('fAct').hidden=!c;if(c)$('fAct').textContent=c.t;
 let mis='';
 const nsc=nearScene();
 if(FS.rally&&FS.rally.state==='active'&&!FS.custody)mis=`<b>Rally · ${FS.rally.lawful?'Reported rally':'Unreported rally'}</b>Tension ${Math.round(FS.rally.tension)}% · Police line ${FS.rally.line[0]+FS.rally.line[1]}/2 · ${FS.rally.step?DSTEP[FS.rally.step]:'Dialogue & order'}`;
 else if(FS.fest&&FS.fest.state==='active'&&!FS.custody&&!(FS.suspect&&FS.suspect.state==='flee'))mis=`<b>Fireworks safety · ${Math.max(0,Math.round(FS.fest.dur-FS.fest.t))}s</b>Road closures ${FS.fest.closed.filter(Boolean).length}/4 · Crowd ${Math.round(FS.fest.hot)}% · Guided ${FS.fest.eased}x${FS.fest.kid&&!FS.fest.kidOk?' · <span class="ng">Find the lost child</span>':''}`;
 else if(FS.plow&&!(FS.suspect&&FS.suspect.state==='flee'))mis=`<b>Snowplow escort</b>Lights on, follow close behind the snowplow · ${Math.round(FS.plow.t)}/35s`;
 else if(nsc&&nsc.arrived&&!FS.custody&&!(FS.suspect&&FS.suspect.state==='flee'))mis=`<b>Traffic accident</b>${checklist(nsc,false)}`;
 else if(FS.footSus&&FS.footSus.run)mis=`<b>Foot chase!</b>Suspect in black · get close to tackle (Mumu chases too)`;
 else if(FS.custody)mis=`<b>Transporting</b>${esc(FS.custody.name)} · ${esc(FS.custody.why)} → Mumu Police Station`;
 else if(FS.suspect&&FS.suspect.state==='flee')mis=`<b>Pursuit!</b>${esc(FS.suspect.model)} ${esc(FS.suspect.plate)} · ram it or block it to stop it`;
 else if(FS.suspect&&FS.suspect.state==='caught')mis=`<b>Fleeing car stopped</b>Get out, walk up and arrest`;
 else if(FS.suspect)mis=`<b>Searching for wanted car</b>${esc(FS.suspect.model)} ${esc(FS.suspect.plate)} · red dot on the map`;
 else if(FS.target&&FS.target.type)mis=`<b>${M.CT[FS.target.type].n}</b>${dname(FS.target.dist)} · ${Math.round(Math.hypot(FS.target.x-PL.x,FS.target.y-PL.y)*PX2M)}m · Left ${M.tm(FS.target.left)}`;
 else if(FS.cp)mis=`<b>DUI checkpoint</b>Tested ${FS.cp.st.checked||0} · walk up to stopped cars to test`;
 else if(FS.waypoint)mis=`<b>Destination</b>${dname(distAt(FS.waypoint.x,FS.waypoint.y))} · ${Math.round(Math.hypot(FS.waypoint.x-PL.x,FS.waypoint.y-PL.y)*PX2M)}m`;
 else mis=`<b>Free patrol</b>${dname(distAt(PL.x,PL.y))} · turn on the siren and follow a car to pull it over`;
 $('fmis').innerHTML=mis;
 if(window.SND){const nt=s.min>=1200||s.min<360;SND.track((FS.suspect&&FS.suspect.state==='flee')||(FS.footSus&&FS.footSus.run)?'chase':(FS.cp&&nt)?'checkpoint':nt?'night':PL.car?'patrol':'station');SND.amb('city',nt,s.weather)}
 $('fdist').textContent=dname(FS.dist);$('fdist').style.opacity=FS.distT>0?1:0;
 minimap();
}
let on=false,lastT=0;
function loop(now){if(!on)return;const dt=Math.min(.05,(now-lastT)/1000);lastT=now;
 const paused=!$('modal').hidden;if(!paused)update(dt);else if(window.SND){SND.engine(0,0,!!PL.car);SND.skid(0)}
 hudT-=dt;if(hudT<=0){hudT=.2;hud()}
 try{render()}catch(e){console.error(e)}
 FS.saveT=(FS.saveT||0)+dt;if(FS.saveT>15){FS.saveT=0;M.save()}
 requestAnimationFrame(loop)}
function open(){
 const s=S();if(!s.field)s.field={score:0,dui:{},arrests:0,calls:0};FS.score=s.field.score||0;
 FS.shift={score:FS.score,calls:s.field.calls||0,arr:s.field.arrests||0,acc:s.field.acc||0,tk:s.field.tickets||0,chk:(s.field.dui||{}).checked||0,det:((s.field.dui||{}).susp||0)+((s.field.dui||{}).rev||0),bud:s.budget,min:s.min,day:s.day};
 if(!FS.cars.length)initCity();
 F.hidden=false;M.RT.field=true;on=true;resize();lastT=performance.now();
 $('fver').textContent=$('ver').textContent;
 camX=PL.x;camY=PL.y;requestAnimationFrame(loop);
 if(!s.field.seen){s.field.seen=1;show(`<h3 class="dh">Field duty begins</h3><p>This is the yard of Mumu Police Station. Move with the left joystick, and next to a patrol car press <b>Enter car</b>.</p>
 <div class="clue"><b>DUI checkpoint</b> Stand in the middle of a road (not an intersection) and press <b>DUI check</b> → walk up to stopped cars for a <b>Breath test</b></div><div class="clue"><b>Traffic stop</b> Siren on in your patrol car and follow a car for 1 second to pull it over</div><div class="clue"><b>Pursuit</b> Ram or block fleeing cars, then get out to arrest and transport. You can also request a roadblock on the radio</div><div class="clue"><b>Traffic accident</b> Protect the rear with your patrol car lights → triangle 25–80 m behind in the crash lane → check injuries/119 → photos from all sides → dashcams → statements/alcohol → tow → decide fault</div><div class="clue"><b>Rallies</b> Protect peaceful reported rallies with a police line and dialogue. Only unreported or violent rallies: request end → request voluntary dispersal → 3 dispersal orders → direct dispersal. Collect evidence before arresting violent offenders</div><div class="clue"><b>Seasonal events</b> 7:30 PM fireworks festival: close roads on 4 sides, disperse the crowd hotspot, find the lost child. On snowy days, escort the snowplow with lights on</div><div class="clue"><b>Traffic enforcement</b> Pull over red-light runners and speeders (orange tag overhead) with the siren and issue tickets</div><p class="mut">Keyboard: WASD/arrows move, E car, Q siren, F interact, C checkpoint, M map</p><div class="lst">${opt('close','Start shift')}</div>`);FS.proc={kind:'result'}}
 else shiftPanel();
}
function leave(){if(window.SND)SND.stopLoops();on=false;F.hidden=true;M.RT.field=false;FS.proc=null;M.RT.lock=false;M.closeModal();M.save();
 const s=S(),f=s.field,h=FS.shift,pend=s.pendingDays||0;M.backToStation();
 if(h&&!pend){const du=f.dui||{},sc=FS.score-h.score,mins=Math.round((s.min-h.min+1440)%1440),g=sc>=120?'S':sc>=60?'A':sc>=20?'B':sc>=0?'C':'D';
  const row=(a,b)=>`<span>${a}</span><b>${b}</b><span></span>`;
  M.openModal(`<h3 class="dh">Shift log</h3><p class="mut">Day ${s.day} · field duty ${Math.floor(mins/60)}h ${mins%60} min</p><p class="big ${sc>=0?'ok':'ng'}">Shift rating ${g} · ${sc>=0?'+':''}${sc}pts</p>
  <div class="bars">${row('Calls handled',(f.calls||0)-h.calls+' ')}${row('Traffic accident',(f.acc||0)-h.acc+' ')}${row('Arrests & transport',(f.arrests||0)-h.arr+' ')}${row('Breath test',(du.checked||0)-h.chk+' ')}${row('DUI caught (suspension/revocation)',((du.susp||0)+(du.rev||0))-h.det+' ')}${row('Tickets issued',(f.tickets||0)-h.tk+' ')}${row('Budget change',(s.budget-h.bud>=0?'+':'')+fmt(s.budget-h.bud))}</div>
  <p class="mut">Your field score rises the more you follow procedure and look after public safety.</p><div class="row"><button class="btn pri" data-a="mclose">To the station</button></div>`)}
}
window.FIELD={newRally,newFest,newPlow,open,FS,PL,btn,startDUI,newCall,_dbg:{spawnCiv,cpValid}};
}
