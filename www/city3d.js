// MUMU 3D City — renders the live field simulation (roads, buildings, traffic, pedestrians, player) in 3D with three.js
import * as THREE from './three.module.min.js';
import {makeCop,animCop,faceTex} from './cop3d.js';

let F=null,on=false,ren,scene,cam,raf=0,clock,host,cvs,hemi,sun,ground,gCan,gTex,gO={x:-1e9,y:-1e9},bld=new Map(),facTex=null,roofMats=new Map();
let carBody,carCab,carBar,carWin,pedBody,pedHead,pedLeg,plGrp,plCar,IM={},trees=null,lamps=null,beacon=null,navArrow=null,tgtLabel=null,tgtTxt='';const MAXC=90,MAXP=160,GS=2048;
function IMk(g,m,n){const x=new THREE.InstancedMesh(g,m,n);x.frustumCulled=false;return x}
const tmp=new THREE.Object3D(),col=new THREE.Color(),R_SIDES=[];
const JOS=!!window.JOS;
function facade(){if(facTex)return facTex;const c=document.createElement('canvas');c.width=64;c.height=64;const g=c.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,64,64);
 for(let y=8;y<60;y+=28)for(let x=6;x<60;x+=20){g.fillStyle='#55708e';g.fillRect(x,y,14,16);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(x,y,14,4)}g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,60,64,4);
 facTex=new THREE.CanvasTexture(c);facTex.colorSpace=THREE.SRGBColorSpace;facTex.wrapS=facTex.wrapT=THREE.RepeatWrapping;facTex.anisotropy=4;return facTex}
let facE=null;function facadeEm(){if(facE)return facE;const c=document.createElement('canvas');c.width=64;c.height=64;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,64,64);let k=0;for(let y=8;y<60;y+=28)for(let x=6;x<60;x+=20){if((k++*7)%5<3){g.fillStyle='#ffd98a';g.fillRect(x,y,14,16)}}facE=new THREE.CanvasTexture(c);facE.wrapS=facE.wrapT=THREE.RepeatWrapping;return facE}
function hexCol(s){try{return new THREE.Color(s||'#9aa0aa')}catch(e){return new THREE.Color('#9aa0aa')}}
function roof(c){const k=c.getHexString();let m=roofMats.get(k);if(!m){m=new THREE.MeshStandardMaterial({color:c.clone().multiplyScalar(.62),roughness:.9});roofMats.set(k,m)}return m}

const SHOPS=[['편의점','#1f8f4a','#fff'],['약국','#fff','#1f9a55'],['치킨','#e0402a','#fff'],['카페','#4a2f22','#f3e2c8'],['김밥','#f0a020','#1a1a1a'],['미용실','#c04a9a','#fff'],['공인중개사','#2a4a9a','#fff'],['정형외과','#fff','#2a6ad8'],['영어학원','#2f8a3a','#fff'],['코인노래방','#6a2ac0','#ffe14a'],['PC방','#14141e','#3cf0ff'],['분식','#e86a1a','#fff'],['안경원','#222','#fff'],['세탁소','#3aa0d0','#fff'],['헬스장','#d02a2a','#fff'],['치과','#fff','#1a9ac0'],['베이커리','#c08a3a','#fff'],['국밥','#7a2a1a','#ffd88a'],['내과의원','#fff','#1a5ab0'],['휴대폰','#e8e8ec','#d02a2a'],['수학학원','#1a3a8a','#fff'],['반찬가게','#f4e9c8','#5a3a1a']];
const SPEC={police:['경찰서','#0b2a6b','#fff'],swat:['경찰특공대','#0b2a6b','#fff'],hospital:['종합병원','#fff','#d0282a'],phosp:['보건소','#fff','#2f5bb7'],fire:['소방서','#c8202a','#fff'],bank:['은행','#123a7a','#ffd84a'],school:['초등학교','#2f6a3a','#fff'],academy:['경찰학교','#0b2a6b','#fff'],subway:['지하철역','#2a5ab8','#fff'],dept:['백화점','#1a1a1a','#e8c878'],term:['고속버스터미널','#1a4a8a','#fff'],prison:['교도소','#4a4a4a','#fff'],rail:['기차역','#1a3a6a','#fff'],coast:['해양경찰','#0b2a6b','#fff']};
const NIGHT=[['노래연습장','#2a0a30','#ff5ad0'],['호프','#f0b020','#1a1a1a'],['포장마차','#d02a2a','#fff'],['칵테일 BAR','#101018','#5ae0ff'],['노래주점','#3a0a4a','#ffe14a'],['24시 해장국','#1a1a1a','#ffd84a'],['당구장','#1a6a3a','#fff'],['곱창','#7a1a1a','#fff']];
const SG_LIST=SHOPS.concat(NIGHT,Object.values(SPEC));for(let i=1;i<=12;i++)SG_LIST.push([(100+i)+'동','#f2f2ee','#3a4a6a']);
let SGA=null,ROOFM=null;function signAtlas(){if(SGA)return SGA;const N=SG_LIST.length,RH=64,c=document.createElement('canvas');c.width=256;c.height=N*RH;const g=c.getContext('2d');
 SG_LIST.forEach(([t,bg,fg],i)=>{const y=i*RH;g.fillStyle=bg;g.fillRect(0,y,256,RH);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=4;g.strokeRect(2,y+2,252,RH-4);g.fillStyle=fg;g.font='900 '+(t.length>5?26:36)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,128,y+RH/2+2,232);
  if(t==='약국'||t==='보건소'||t==='종합병원'){g.fillStyle=fg;g.fillRect(8,y+20,24,24);g.fillStyle=bg;g.fillRect(17,y+23,6,18);g.fillRect(11,y+29,18,6)}});
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;const m=new THREE.MeshStandardMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:0,roughness:.5,side:THREE.DoubleSide});R_SIDES.push(m);SGA={m,N};return SGA}
function addSigns(g,o,h){const A=signAtlas(),P=[],U=[],sp=SPEC[o.kind],K=o.kind,apt=K==='house'&&h>=50,LST=K==='night'?NIGHT:SHOPS,LOFF=K==='night'?SHOPS.length:0,sd=((o.seed||.5)*9973)|0;
 const quad=(cx,cy,cz,nx,nz,w,hh,r)=>{const ax=nz?1:0,az=nx?1:0,x0=cx-ax*w/2,x1=cx+ax*w/2,z0=cz-az*w/2,z1=cz+az*w/2,y0=cy-hh/2,y1=cy+hh/2,v0=1-(r+1)/A.N,v1=1-r/A.N;
  P.push(x0,y0,z0,x1,y0,z1,x1,y1,z1,x0,y0,z0,x1,y1,z1,x0,y1,z0);const fl=(nz<0||nx>0);const ua=fl?1:0,ub=fl?0:1;U.push(ua,v0,ub,v0,ub,v1,ua,v0,ub,v1,ua,v1)};
 const sides=[[o.x+o.w/2,o.y-.35,0,-1,o.w],[o.x+o.w/2,o.y+o.h+.35,0,1,o.w],[o.x-.35,o.y+o.h/2,-1,0,o.h],[o.x+o.w+.35,o.y+o.h/2,1,0,o.h]];
 sides.forEach(([cx,cz,nx,nz,Ls],k)=>{if(Ls<26||K==='factory'||K==='palace')return;if(sp){if(k>1&&o.w>=26)return;const r=SHOPS.length+NIGHT.length+Object.keys(SPEC).indexOf(o.kind),w=Math.min(Ls*.6,64),hh=w/4;quad(cx,Math.max(h-hh/2-2,hh),cz,nx,nz,w,hh,r)}
  else{const shop=K!=='house'||apt||(sd+k)%4===0;if(shop){const ns=K==='house'?1:Math.max(1,Math.floor(Ls/32)),sg=K==='house'?Math.min(Ls,32):Ls/ns,ux=nz?1:0,uz=nx?1:0;for(let q=0;q<ns;q++){const off=(q-(ns-1)/2)*sg,w=sg*.9;quad(cx+ux*off,Math.min(h-2.5,10),cz+uz*off,nx,nz,w,Math.min(w/4,7.5),LOFF+(sd+k*7+q*3)%LST.length)}
   if(K!=='house'&&h>=34){const n2=Math.max(1,Math.floor(Ls/48));for(let q=0;q<n2;q++){const off=(q-(n2-1)/2)*(Ls/n2),w=Math.min(Ls/n2*.7,30);quad(cx+ux*off,Math.min(h-7,20.5),cz+uz*off,nx,nz,w,w/4,LOFF+(sd*3+k*5+q*7+3)%LST.length)}}}
   if(apt&&k>=2)quad(cx,h-8,cz,nx,nz,28,7,SG_LIST.length-12+sd%12)}});
 if(P.length){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));geo.computeVertexNormals();g.add(new THREE.Mesh(geo,A.m))}
 if(!sp&&K!=='palace'&&o.w>=26&&o.h>=26){if(!ROOFM)ROOFM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:.2});const parts=[],add=(geo,x,y,z,c)=>{geo=geo.toNonIndexed();geo.translate(x,y,z);const cl=new THREE.Color(c),n=geo.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=cl.r;a[i*3+1]=cl.g;a[i*3+2]=cl.b}geo.setAttribute('color',new THREE.BufferAttribute(a,3));geo.deleteAttribute('uv');parts.push(geo)};
  const tx=o.x+o.w*(.25+(sd%3)*.08),tz=o.y+o.h*.7;add(new THREE.CylinderGeometry(3.4,3.4,6,14),tx,h+3.6,tz,sd%2?'#3c78c0':'#4a9a5a');add(new THREE.BoxGeometry(5,1.2,5),tx,h+.6,tz,'#8a8e96');
  for(let i=0;i<1+sd%3;i++)add(new THREE.BoxGeometry(4.4,3.2,3),o.x+o.w*.65+i*5.2,h+1.6,o.y+o.h*.25,'#d8dade');
  add(new THREE.BoxGeometry(o.w,1.4,.8),o.x+o.w/2,h+.7,o.y+.4,'#9aa0a8');add(new THREE.BoxGeometry(o.w,1.4,.8),o.x+o.w/2,h+.7,o.y+o.h-.4,'#9aa0a8');
  let n=0;for(const q of parts)n+=q.attributes.position.count;const pos=new Float32Array(n*3),nor=new Float32Array(n*3),cc=new Float32Array(n*3);let off=0;for(const q of parts){pos.set(q.attributes.position.array,off);nor.set(q.attributes.normal.array,off);cc.set(q.attributes.color.array,off);off+=q.attributes.position.count*3;q.dispose()}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));geo.setAttribute('color',new THREE.BufferAttribute(cc,3));const m=new THREE.Mesh(geo,ROOFM);m.castShadow=true;g.add(m)}}
function makeBld(o){const g=new THREE.Group(),c=hexCol(o.col),h=JOS?(o.kind==='police'?34:18):Math.max(14,(o.H||3)*10);
 const t=facade().clone();t.needsUpdate=true;t.repeat.set(Math.max(1,o.w/22),Math.max(1,h/18));const side=new THREE.MeshStandardMaterial({color:JOS?new THREE.Color('#d8ccae'):c,map:JOS?null:t,roughness:.85,emissive:0xffc870,emissiveMap:JOS?null:(()=>{const e=facadeEm().clone();e.needsUpdate=true;e.repeat.copy(t.repeat);return e})(),emissiveIntensity:0});(R_SIDES.push(side));
 const m=new THREE.Mesh(new THREE.BoxGeometry(o.w,h,o.h),[side,side,JOS?side:roof(c),side,side,side]);m.position.set(o.x+o.w/2,h/2,o.y+o.h/2);m.castShadow=m.receiveShadow=true;g.add(m);
 if(JOS){const r=new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT1_2,1,4,1),new THREE.MeshStandardMaterial({color:o.kind==='house'&&o.seed<.55?0xc39a50:0x3e4552,roughness:.9}));r.rotation.y=Math.PI/4;r.scale.set(o.w+14,Math.min(o.w,o.h)*.35+10,o.h+14);r.position.set(o.x+o.w/2,h+r.scale.y/2,o.y+o.h/2);r.castShadow=true;g.add(r)}
 else if(o.H>6){const p=new THREE.Mesh(new THREE.BoxGeometry(o.w*.3,8,o.h*.3),roof(c));p.position.set(o.x+o.w*.62,h+4,o.y+o.h*.4);p.castShadow=true;g.add(p)}
 if(!JOS)addSigns(g,o,h);
 scene.add(g);return g}
function initPools(){
 const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);const std=c=>new THREE.MeshStandardMaterial({color:c,roughness:.6,metalness:.1});
 carBody=IMk(box(12,6,1),std(0xffffff),MAXC);carCab=IMk(box(10,5,1),std(0xffffff),MAXC);carWin=IMk(box(10.4,2.6,1),new THREE.MeshStandardMaterial({color:0x1e2a40,roughness:.1,metalness:.5,transparent:true,opacity:.62}),MAXC);
 carBar=IMk(box(7,1.6,2.4),new THREE.MeshBasicMaterial({color:0xffffff}),MAXC);
 for(const m of [carBody,carCab,carWin,carBar]){m.castShadow=true;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m)}
 const mk=(k,geo,mat,n)=>{const m=IMk(geo,mat,n);m.castShadow=true;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);IM[k]=m;return m};
 mk('wheel',new THREE.CylinderGeometry(2.4,2.4,1.8,10).rotateZ(Math.PI/2),std(0x15161a),MAXC*6);
 mk('busWin',box(12.3,3.4,1),new THREE.MeshStandardMaterial({color:0x22324a,roughness:.15,metalness:.5}),24);
 mk('truckBox',box(12.4,12,1),std(0xe8e8ea),30);mk('stripe',box(12.6,1.4,1),std(0x2a50c8),MAXC);mk('taxi',box(4,2.2,2.4),new THREE.MeshBasicMaterial({color:0xffd23a}),MAXC);
 mk('light',box(9,1.2,1.4),new THREE.MeshBasicMaterial({color:0xfff6c8}),MAXC);mk('tail',box(9,1.2,1.4),new THREE.MeshBasicMaterial({color:0xc81e1e}),MAXC);
 mk('rider',new THREE.CylinderGeometry(2.2,2.4,7,8),std(0x2a2d36),40);
 mk('bump',box(12.8,2,1.6),std(0x2a2c32),MAXC*2);mk('plate',box(4.6,1.6,.5),new THREE.MeshStandardMaterial({color:0xf2f2ee,roughness:.4}),MAXC*2);mk('mirror',box(1.4,1.2,2),std(0xffffff),MAXC*2);mk('roofc',box(10,1,1),std(0xffffff),MAXC);mk('drvH',new THREE.SphereGeometry(1.45,12,8),std(0xffffff),MAXC*2);mk('drvR',new THREE.SphereGeometry(1.55,12,6,0,Math.PI*2,0,Math.PI*.5),std(0xffffff),MAXC*2);mk('drvB',box(3.2,2.4,2.2),std(0xffffff),MAXC*2);
 mk('hub',new THREE.CylinderGeometry(1.3,1.3,2.1,8).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:0xc8ccd4,metalness:.8,roughness:.25}),MAXC*6);
 {const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,256,64);g.fillStyle='#1d3a9a';g.fillRect(0,40,256,10);g.fillStyle='#f5c518';g.fillRect(0,50,256,4);g.fillStyle='#1d3a9a';g.font='bold 30px Arial';g.textAlign='center';g.fillText('POLICE  112',128,30);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;mk('decal',new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:t,transparent:true,side:THREE.DoubleSide}),MAXC*2);IM.decal.castShadow=false}mk('helmet',new THREE.SphereGeometry(2.4,10,8),std(0xffffff),40);
 pedBody=IMk(new THREE.CylinderGeometry(2.6,2.9,8,8),std(0xffffff),MAXP);pedHead=IMk(new THREE.SphereGeometry(2.4,10,8),std(0xf0c8a0),MAXP);pedLeg=IMk(box(4.6,5,2.4),std(0x2a2d36),MAXP);
 for(const m of [pedBody,pedHead,pedLeg]){m.castShadow=true;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m)}
 plGrp=new THREE.Group();const cop=makeCop({role:'patrol',joseon:JOS});cop.scale.setScalar(7.4);plGrp.add(cop);plGrp.userData.cop=cop;const ring=new THREE.Mesh(new THREE.RingGeometry(7,8.6,28),new THREE.MeshBasicMaterial({color:0xffd23a,transparent:true,opacity:.8}));ring.rotation.x=-Math.PI/2;ring.position.y=.6;plGrp.add(ring);scene.add(plGrp)}
function groundUpdate(px,py){const G=F._G(),MP=G.width;if(Math.abs(px-(gO.x+GS/2))<520&&Math.abs(py-(gO.y+GS/2))<520&&gTex)return;
 gO.x=Math.max(0,Math.min(MP-GS,Math.round(px-GS/2)));gO.y=Math.max(0,Math.min(MP-GS,Math.round(py-GS/2)));
 const g=gCan.getContext('2d');g.fillStyle='#3d6b48';g.fillRect(0,0,GS,GS);g.drawImage(G,gO.x,gO.y,GS,GS,0,0,GS,GS);gTex.needsUpdate=true;ground.position.set(gO.x+GS/2,0,gO.y+GS/2);buildProps();buildWater()}
function buildProps(){if(!trees){const tg=new THREE.CylinderGeometry(1.4,1.8,9,6),fg=new THREE.IcosahedronGeometry(9,0);trees={t:IMk(tg,new THREE.MeshStandardMaterial({color:0x7a5232,roughness:.9}),900),f:IMk(fg,new THREE.MeshStandardMaterial({color:0x4f9a4a,roughness:.85,flatShading:true}),900)};
  for(const m of [trees.t,trees.f]){m.castShadow=true;m.receiveShadow=true;scene.add(m)}
  lamps={p:IMk(new THREE.CylinderGeometry(.7,.9,30,6),new THREE.MeshStandardMaterial({color:JOS?0x5a3a22:0x3a3f4a}),500),h:IMk(new THREE.BoxGeometry(JOS?5:8,JOS?6:1.6,JOS?5:3),new THREE.MeshBasicMaterial({color:JOS?0xe8402a:0xfff0c0}),500)};for(const m of [lamps.p,lamps.h]){m.castShadow=true;scene.add(m)}}
 const TT=F.TT,ti=F.ti,TS=F.TS||16,MT=F.MT;let n=0;const x0=Math.max(0,gO.x/TS|0),y0=Math.max(0,gO.y/TS|0),x1=Math.min(MT-1,(gO.x+GS)/TS|0),y1=Math.min(MT-1,(gO.y+GS)/TS|0);
 for(let ty=y0;ty<=y1&&n<900;ty++)for(let tx=x0;tx<=x1&&n<900;tx++){const t=TT[ti(tx,ty)];if(t!==2&&t!==10)continue;const h=((tx*73856093)^(ty*19349663))>>>0;if((h%100)>(t===10?55:9))continue;
  const x=tx*TS+8+((h>>8)%7)-3,z=ty*TS+8+((h>>12)%7)-3,sc=.75+((h>>16)%40)/80;tmp.position.set(x,4.5*sc,z);tmp.rotation.set(0,(h%6),0);tmp.scale.set(sc,sc,sc);tmp.updateMatrix();trees.t.setMatrixAt(n,tmp.matrix);
  tmp.position.set(x,15*sc,z);tmp.scale.set(sc,sc*1.1,sc);tmp.updateMatrix();trees.f.setMatrixAt(n,tmp.matrix);col.setHSL(.28+((h>>4)%10)/100,.45,.34+((h>>6)%10)/100);trees.f.setColorAt(n,col);n++}
 trees.t.count=trees.f.count=n;trees.t.instanceMatrix.needsUpdate=trees.f.instanceMatrix.needsUpdate=true;if(trees.f.instanceColor)trees.f.instanceColor.needsUpdate=true;
 let m=0;for(const l of F.LAMPS||[]){if(m>=500)break;if(l[0]<gO.x||l[1]<gO.y||l[0]>gO.x+GS||l[1]>gO.y+GS)continue;tmp.position.set(l[0],15,l[1]);tmp.rotation.set(0,0,0);tmp.scale.set(1,1,1);tmp.updateMatrix();lamps.p.setMatrixAt(m,tmp.matrix);tmp.position.set(l[0],30.5,l[1]);tmp.updateMatrix();lamps.h.setMatrixAt(m,tmp.matrix);m++}
 lamps.p.count=lamps.h.count=m;lamps.p.instanceMatrix.needsUpdate=lamps.h.instanceMatrix.needsUpdate=true;buildStreet()}
let SP=null,sigList=[];
let WIRES=null;
function buildStreet(){const std=c=>new THREE.MeshStandardMaterial({color:c,roughness:.7});
 if(!SP){const mk=(geo,mat,n)=>{const m=IMk(geo,mat,n);m.castShadow=true;m.count=0;scene.add(m);return m};
  SP={pole:mk(new THREE.CylinderGeometry(.6,.7,24,6),std(0x3a3f4a),400),head:mk(new THREE.BoxGeometry(10,3.4,3),std(0x16181e),400),lamp:mk(new THREE.BoxGeometry(2.2,2.2,3.4),new THREE.MeshBasicMaterial({color:0xffffff}),400),
   roof:mk(new THREE.BoxGeometry(26,1.2,9),std(0x2a62c9),60),glass:mk(new THREE.BoxGeometry(24,10,.6),new THREE.MeshStandardMaterial({color:0x9ad0ff,transparent:true,opacity:.45,roughness:.1}),60),post:mk(new THREE.BoxGeometry(1,12,1),std(0xb8bcc4),240),
   bench:mk(new THREE.BoxGeometry(12,1.2,4),std(0x8a5a34),400),leg:mk(new THREE.BoxGeometry(11,3,1),std(0x3a3f4a),400),hyd:mk(new THREE.CylinderGeometry(1.6,1.8,5,8),std(0xd03030),300),
   sign:mk(new THREE.BoxGeometry(8,4,.6),std(0x2a50a8),200),tot:mk(new THREE.CylinderGeometry(2.2,2.6,20,8),std(0x8a6038),120),well:mk(new THREE.CylinderGeometry(6,6.4,4,12,1,true),std(0x8a8478),80),
   upole:mk(new THREE.CylinderGeometry(.75,1.05,38,8),std(0xb9b5ab),700),uarm:mk(new THREE.BoxGeometry(12,.8,.8),std(0x6a6e76),700),utr:mk(new THREE.CylinderGeometry(1.9,1.9,5,10),std(0x8a9098),300),uins:mk(new THREE.BoxGeometry(.6,1.2,.6),std(0xe8e8e0),2100)}}
 const put2=(m,i,x,y,z,ry,sx=1,sy=1,sz=1,c)=>{tmp.position.set(x,y,z);tmp.rotation.set(0,ry,0);tmp.scale.set(sx,sy,sz);tmp.updateMatrix();m.setMatrixAt(i,tmp.matrix);if(c!==undefined){col.set(c);m.setColorAt(i,col)}};
 const inR=(x,y)=>x>=gO.x&&y>=gO.y&&x<=gO.x+GS&&y<=gO.y+GS;const BW=F.BW,NB=F.NB;let np=0,nh=0,nr=0,ng=0,npo=0,nb=0,nl=0,ny=0,ns=0,nt=0,nw=0;sigList=[];let nup=0,nui=0,nut=0;const WV=[];if(WIRES){scene.remove(WIRES);WIRES.geometry.dispose();WIRES=null}
 if(!JOS){for(let i=0;i<=NB;i++)for(let j=0;j<=NB;j++){const X0=i*BW,Y0=j*BW;for(const [x,y,v] of [[X0-5,Y0-5,1],[X0+169,Y0+169,1],[X0+169,Y0-5,0],[X0-5,Y0+169,0]]){if(!inR(x,y)||np>=400)continue;put2(SP.pole,np,x,12,y,0);put2(SP.head,np,x,26,y,v?0:Math.PI/2);put2(SP.lamp,np,x,26,y,v?0:Math.PI/2,1,1,1,'#333');sigList.push([np,i,j,!!v,x,y]);np++}
   for(const ax of [0,1]){let prev=null;for(let k=0;k<5;k++){const px=ax?X0+163:X0+200+k*55,pz=ax?Y0+200+k*55:Y0+163,tt=F.TT[F.ti(px/(F.TS||16)|0,pz/(F.TS||16)|0)];if(!inR(px,pz)||nup>=700||tt!==1){prev=null;continue}
     const ry=ax?0:Math.PI/2;put2(SP.upole,nup,px,19,pz,0);put2(SP.uarm,nup,px,35,pz,ry);for(const o of [-5,0,5]){if(nui<2100)put2(SP.uins,nui++,px+(ax?o:0),36,pz+(ax?0:o),0)}if((i*3+j*5+k+ax)%3===0&&nut<300)put2(SP.utr,nut++,px+(ax?-2.6:0),28,pz+(ax?0:2.6),0);nup++;
     if(prev){for(const o of [-5,0,5]){const ax0=prev[0]+(ax?o:0),az0=prev[1]+(ax?0:o),ax1=px+(ax?o:0),az1=pz+(ax?0:o);let lx=ax0,ly=36.6,lz=az0;for(let t=1;t<=4;t++){const f=t/4,x=ax0+(ax1-ax0)*f,z=az0+(az1-az0)*f,y=36.6-Math.sin(f*Math.PI)*2.4;WV.push(lx,ly,lz,x,y,z);lx=x;ly=y;lz=z}}}prev=[px,pz]}}
   if(ns<200&&inR(X0+190,Y0+190)){put2(SP.post,npo++,X0+192,6,Y0+192,0,.6,1.6,.6);put2(SP.sign,ns++,X0+192,19,Y0+192,Math.PI/4,1,1,1,['#2a50a8','#2a8a4a','#d8a020'][(i+j)%3])}}
  for(const st of F.BSTOPS||[]){if(nr>=60||!inR(st.sx,st.sy))continue;const ry=st.axis==='v'?Math.PI/2:0,ox=st.axis==='v'?(st.dir===0||st.dir===3?6:-6):0,oy=st.axis==='v'?0:(st.dir===0||st.dir===3?6:-6);
   put2(SP.roof,nr,st.sx,13,st.sy,ry);put2(SP.glass,ng++,st.sx+ox*.6,6.5,st.sy+oy*.6,ry);for(const k of [-1,1]){const dx=st.axis==='v'?0:k*11.5,dy=st.axis==='v'?k*11.5:0;put2(SP.post,npo++,st.sx+dx,6,st.sy+dy,0)}put2(SP.bench,nb++,st.sx+ox*.2,3.2,st.sy+oy*.2,ry);put2(SP.leg,nl++,st.sx+ox*.2,1.5,st.sy+oy*.2,ry);nr++}}
 const TT=F.TT,ti=F.ti,TS=F.TS||16,MT=F.MT;const x0=Math.max(0,gO.x/TS|0),y0=Math.max(0,gO.y/TS|0),x1=Math.min(MT-1,(gO.x+GS)/TS|0),y1=Math.min(MT-1,(gO.y+GS)/TS|0);
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const t=TT[ti(tx,ty)],h=((tx*2654435761)^(ty*40503))>>>0,x=tx*TS+8,z=ty*TS+8;
  if((t===2||t===4)&&h%100<3&&nb<400){put2(SP.bench,nb++,x,3.2,z,(h>>8)%2?0:Math.PI/2,1,1,1,JOS?'#7a5432':'#8a5a34');put2(SP.leg,nl++,x,1.5,z,(h>>8)%2?0:Math.PI/2)}
  else if(t===1&&h%1000<9&&ny<300&&!JOS)put2(SP.hyd,ny++,x+((h>>4)%8)-4,2.5,z,0);
  else if(JOS&&t===1&&h%1000<6&&nt<120){put2(SP.tot,nt++,x,10,z,(h%6),1,1,1,(h>>3)%2?'#8a6038':'#9a3a2a')}
  else if(JOS&&(t===6||t===3)&&h%1000<10&&nw<80)put2(SP.well,nw++,x,2,z,0)}
 const fin=(m,n)=>{m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true};
 fin(SP.pole,np);fin(SP.head,np);fin(SP.lamp,np);fin(SP.roof,nr);fin(SP.glass,ng);fin(SP.post,npo);fin(SP.bench,nb);fin(SP.leg,nl);fin(SP.hyd,ny);fin(SP.sign,ns);fin(SP.tot,nt);fin(SP.well,nw);fin(SP.upole,nup);fin(SP.uarm,nup);fin(SP.uins,nui);fin(SP.utr,nut);
 if(WV.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(WV,3));WIRES=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x1a1c20,transparent:true,opacity:.85}));WIRES.frustumCulled=false;scene.add(WIRES)}}
/* ---------- water, mountains, boats, weather ---------- */
let WT=null,wTex=null,RK=null,MTM=null,BO=null,RAIN=null,SNOW=null,flash=0;
function buildWater(){const TT=F.TT,ti=F.ti,TS=F.TS||16,MT=F.MT;
 if(!WT){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#3a7ab8';g.fillRect(0,0,128,128);for(let i=0;i<60;i++){g.strokeStyle=`rgba(255,255,255,${.08+Math.random()*.18})`;g.lineWidth=1.5;g.beginPath();const x=Math.random()*128,y=Math.random()*128;g.moveTo(x,y);g.quadraticCurveTo(x+6,y-3,x+12,y);g.stroke()}
  wTex=new THREE.CanvasTexture(c);wTex.wrapS=wTex.wrapT=THREE.RepeatWrapping;wTex.colorSpace=THREE.SRGBColorSpace;wTex.repeat.set(1/8,1/8);
  WT=IMk(new THREE.PlaneGeometry(16,16).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:wTex,transparent:true,opacity:.62,roughness:.15,metalness:.25,depthWrite:false}),9000);WT.renderOrder=1;scene.add(WT);
  RK=IMk(new THREE.DodecahedronGeometry(6,0),new THREE.MeshStandardMaterial({color:0x8a8478,roughness:.95,flatShading:true}),1500);RK.castShadow=RK.receiveShadow=true;scene.add(RK)}
 const x0=Math.max(0,gO.x/TS|0),y0=Math.max(0,gO.y/TS|0),x1=Math.min(MT-1,(gO.x+GS)/TS|0),y1=Math.min(MT-1,(gO.y+GS)/TS|0);let n=0,r=0;
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const t=TT[ti(tx,ty)];if(t===5&&n<9000){tmp.position.set(tx*TS+8,.9,ty*TS+8);tmp.rotation.set(0,0,0);tmp.scale.set(1,1,1);tmp.updateMatrix();WT.setMatrixAt(n++,tmp.matrix)}
  else if((t===14||t===13)&&r<1500){const h=((tx*73856093)^(ty*19349663))>>>0;if(h%100<(t===14?45:8)){const sc=.6+((h>>8)%60)/50;tmp.position.set(tx*TS+8+((h>>4)%9)-4,2*sc,ty*TS+8+((h>>12)%9)-4);tmp.rotation.set(h%3,h%5,0);tmp.scale.set(sc,sc*.8,sc);tmp.updateMatrix();RK.setMatrixAt(r++,tmp.matrix)}}}
 WT.count=n;RK.count=r;WT.instanceMatrix.needsUpdate=RK.instanceMatrix.needsUpdate=true;
 if(!MTM&&F.MTN&&F.MTN.length){MTM=new THREE.Group();for(const m of F.MTN){const R0=(m.s||10)*TS*1.6,H=(m.h||1)*R0*.9;const cone=new THREE.Mesh(new THREE.ConeGeometry(R0,H,9,4),new THREE.MeshStandardMaterial({color:0x5a7a4a,roughness:1,flatShading:true}));cone.position.set(m.x*TS,H/2-6,m.y*TS);cone.castShadow=cone.receiveShadow=true;MTM.add(cone);
  const cap=new THREE.Mesh(new THREE.ConeGeometry(R0*.32,H*.32,9,1),new THREE.MeshStandardMaterial({color:0xe8e8ee,roughness:.8,flatShading:true}));cap.position.set(m.x*TS,H-H*.16-6,m.y*TS);MTM.add(cap)}scene.add(MTM)}}
function syncBoats(px,py,T){const L=(F.FS.boats||[]).slice();if(F.PL.boat&&!L.includes(F.PL.boat))L.push(F.PL.boat);
 if(!BO){const std=c=>new THREE.MeshStandardMaterial({color:c,roughness:.5});BO={hull:IMk(new THREE.BoxGeometry(1,1,1),std(0xffffff),40),deck:IMk(new THREE.BoxGeometry(1,1,1),std(0xffffff),40),cab:IMk(new THREE.BoxGeometry(1,1,1),std(0xffffff),40),bar:IMk(new THREE.BoxGeometry(5,1.4,2),new THREE.MeshBasicMaterial({color:0xffffff}),40)};for(const k in BO){BO[k].castShadow=true;scene.add(BO[k])}}
 let n=0;for(const b of L){if(n>=40||b.dead)continue;if(Math.abs(b.x-px)>800||Math.abs(b.y-py)>800)continue;const D=b.D||{L:30,W:10,c:'#fff',c2:'#36c'},a=-(b.ang||0),bob=Math.sin(T*2+b.x*.01)*.8,fx=Math.sin(b.ang||0),fy=-Math.cos(b.ang||0);
  const put3=(m,x,y,z,sx,sy,sz,c)=>{tmp.position.set(x,y,z);tmp.rotation.set(Math.sin(T*1.6+b.y*.01)*.04,a,Math.sin(T*1.3+b.x*.01)*.05);tmp.scale.set(sx,sy,sz);tmp.updateMatrix();m.setMatrixAt(n,tmp.matrix);if(c){col.set(c);m.setColorAt(n,col)}};
  put3(BO.hull,b.x,2.5+bob,b.y,D.W,5,D.L,D.c2);put3(BO.deck,b.x,5.2+bob,b.y,D.W*.92,.8,D.L*.94,D.c);put3(BO.cab,b.x-fx*D.L*.12,8.5+bob,b.y-fy*D.L*.12,D.W*.6,5,D.L*.3,D.c);
  const pol=b.k==='pboat'||b.k==='cg';put3(BO.bar,b.x-fx*D.L*.12,11.8+bob,b.y-fy*D.L*.12,pol?1:0,pol?1:0,pol?1:0,pol?((T*8|0)%2?'#ff2a2a':'#2a5aff'):'#333');n++}
 for(const k in BO){BO[k].count=n;BO[k].instanceMatrix.needsUpdate=true;if(BO[k].instanceColor)BO[k].instanceColor.needsUpdate=true}}
function syncWeather(tx,ty,dt){const w=F.weather?F.weather():'';const rain=/비|폭우|태풍|뇌우|rain|storm|typhoon|thunder|shower/i.test(w),snow=/눈|폭설|snow/i.test(w),fog=/안개|fog|mist/i.test(w),storm=/태풍|뇌우|폭우|storm|typhoon|thunder|heavy/i.test(w);
 if(!RAIN){const N=2400,pos=new Float32Array(N*6);for(let i=0;i<N;i++){const x=(Math.random()-.5)*900,y=Math.random()*420,z=(Math.random()-.5)*900;pos.set([x,y,z,x-1.5,y-14,z],i*6)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));RAIN=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xaac8ee,transparent:true,opacity:.55}));RAIN.frustumCulled=false;scene.add(RAIN);
  const M2=1800,sp=new Float32Array(M2*3);for(let i=0;i<M2;i++)sp.set([(Math.random()-.5)*900,Math.random()*420,(Math.random()-.5)*900],i*3);const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));SNOW=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:3.2,transparent:true,opacity:.9}));SNOW.frustumCulled=false;scene.add(SNOW)}
 RAIN.visible=rain;SNOW.visible=snow;
 if(rain){const a=RAIN.geometry.attributes.position.array,sp=(storm?620:460)*dt;for(let i=0;i<a.length;i+=6){a[i+1]-=sp;a[i+4]-=sp;if(a[i+4]<0){const y=380+Math.random()*60;a[i+1]=y;a[i+4]=y-14}}RAIN.geometry.attributes.position.needsUpdate=true;RAIN.position.set(tx,0,ty)}
 if(snow){const a=SNOW.geometry.attributes.position.array,t2=performance.now()/1000;for(let i=0;i<a.length;i+=3){a[i+1]-=38*dt;a[i]+=Math.sin(t2+i)*.25;if(a[i+1]<0)a[i+1]=400}SNOW.geometry.attributes.position.needsUpdate=true;SNOW.position.set(tx,0,ty)}
 const fn=fog?280:rain?520:snow?600:700,ff=fog?720:rain?1150:1500;scene.fog.near+=(fn-scene.fog.near)*.05;scene.fog.far+=(ff-scene.fog.far)*.05;
 if(storm&&Math.random()<dt*.12)flash=1;flash=Math.max(0,flash-dt*3.5);return {rain,snow,fog,cloudy:/흐림|cloud|overcast/i.test(w)||rain||snow||fog}}
/* ---------- light pools, glows, particles ---------- */
let GL=null,HALO=null,PT=null,ptI=0,lastBud=null,caught=new WeakSet(),pops3=[];const PTN=700;
function glowTex(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
function fxInit(){const gt=glowTex();const am=()=>new THREE.MeshBasicMaterial({map:gt,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});
 GL=IMk(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),am(),700);GL.renderOrder=2;scene.add(GL);HALO=IMk(new THREE.PlaneGeometry(1,1),am(),200);HALO.renderOrder=3;scene.add(HALO);
 PT=IMk(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:gt,transparent:true,depthWrite:false}),PTN);PT.renderOrder=4;PT.count=PTN;scene.add(PT);PT.userData.p=[];for(let i=0;i<PTN;i++)PT.userData.p.push({life:0});
 for(let i=0;i<PTN;i++){tmp.position.set(0,-99,0);tmp.scale.set(0,0,0);tmp.updateMatrix();PT.setMatrixAt(i,tmp.matrix);col.set('#fff');PT.setColorAt(i,col)}}
function emit(x,y,z,vx,vy,vz,life,size,c,grow=0,grav=0){const p=PT.userData.p[ptI];ptI=(ptI+1)%PTN;Object.assign(p,{x,y,z,vx,vy,vz,life,ml:life,size,c,grow,grav})}
function smoke(x,z,k=1){emit(x+(Math.random()-.5)*6,4,z+(Math.random()-.5)*6,(Math.random()-.5)*6,14+Math.random()*10,(Math.random()-.5)*6,2.4,6*k,'#5a5a60',10*k)}
function flame(x,z,k=1){emit(x+(Math.random()-.5)*10*k,2,z+(Math.random()-.5)*10*k,(Math.random()-.5)*4,22+Math.random()*16,(Math.random()-.5)*4,.7,7*k,Math.random()<.5?'#ff7a1a':'#ffd23a',-4)}
function stars(x,z,c){for(let i=0;i<26;i++){const a=Math.random()*6.28,v=20+Math.random()*30;emit(x,12,z,Math.cos(a)*v,30+Math.random()*30,Math.sin(a)*v,1,3.2,c||(i%2?'#5aa0ff':'#ffffff'),0,60)}}
function popTxt(x,z,txt,c){const cv=document.createElement('canvas');cv.width=256;cv.height=96;const g=cv.getContext('2d');g.font='bold 60px "Do Hyeon",sans-serif';g.textAlign='center';g.lineWidth=8;g.strokeStyle='#5a3a00';g.strokeText(txt,128,70);g.fillStyle=c||'#ffe066';g.fillText(txt,128,70);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),depthTest:false,transparent:true}));sp.scale.set(64,24,1);sp.position.set(x,40,z);sp.renderOrder=30;scene.add(sp);pops3.push({sp,t:0})}
function syncFx(px,py,T,dt,night){if(!GL)fxInit();const cam2=cam;let g=0,h=0;const add=(x,z,sx,sz,ry,c,k)=>{if(g>=700)return;tmp.position.set(x,.7+g*.0005,z);tmp.rotation.set(0,ry,0);tmp.scale.set(sx,1,sz);tmp.updateMatrix();GL.setMatrixAt(g,tmp.matrix);col.set(c).multiplyScalar(k);GL.setColorAt(g,col);g++};
 const halo=(x,y,z,s,c,k)=>{if(h>=200)return;tmp.position.set(x,y,z);tmp.quaternion.copy(cam2.quaternion);tmp.scale.set(s,s,s);tmp.updateMatrix();HALO.setMatrixAt(h,tmp.matrix);col.set(c).multiplyScalar(k);HALO.setColorAt(h,col);h++;tmp.rotation.set(0,0,0)};
 if(night>.1){for(const l of F.LAMPS||[]){if(Math.abs(l[0]-px)>700||Math.abs(l[1]-py)>700)continue;add(l[0],l[1],60,60,0,JOS?'#ff9a4a':'#ffd9a0',.55*night);halo(l[0],31,l[1],14,JOS?'#ff8a3a':'#fff0c0',.6*night)}}
 for(const c of F.FS.cars){if(c.dead||c.gone||c.state==='parked')continue;if(Math.abs(c.x-px)>700||Math.abs(c.y-py)>700)continue;const fx=Math.sin(c.ang||0),fy=-Math.cos(c.ang||0),L=c.l||24,a=-(c.ang||0);
  if(night>.15&&c.state!=='wreck'&&!JOS)add(c.x+fx*(L/2+26),c.y+fy*(L/2+26),26,52,a,'#fff2c8',.5*night);
  if(c.siren&&!JOS){const on=(T*8|0)%2,k=.35+night*.75;add(c.x,c.y,70,70,0,on?'#ff2a2a':'#2a5aff',k);halo(c.x,13,c.y,16,on?'#ff3030':'#3060ff',.5+night*.6)}
  if(JOS&&c.siren&&c.kind==='police'){add(c.x,c.y,60,60,0,'#ff8a2a',.3+night*.6);halo(c.x,16,c.y,10,'#ffb040',.5+night*.6);if(Math.random()<.3)flame(c.x,c.y,.3)}
  if(c.state==='wreck'&&Math.random()<dt*6)smoke(c.x,c.y)}
 for(let i=g;i<GL.count;i++){tmp.scale.set(0,0,0);tmp.updateMatrix();GL.setMatrixAt(i,tmp.matrix)}GL.count=g;HALO.count=h;for(const m of [GL,HALO]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
 const t=F.target?F.target():null;if(t&&/화재|불|Fire|fire|blaze/.test(t.label)){for(let k=0;k<3;k++)flame(t.x,t.y,1.4);if(Math.random()<.5)smoke(t.x,t.y,1.6);add(t.x,t.y,90,90,0,'#ff7a1a',.5+night*.5)}
 const D=F.FS.dis;if(D&&D.x){if(Math.random()<.6)smoke(D.x,D.y,2);if(Math.random()<.4)flame(D.x,D.y,1.2)}
 for(const p of F.FS.peds){if(p.state==='caught'&&!caught.has(p)){caught.add(p);if(Math.abs(p.x-px)<700&&Math.abs(p.y-py)<700){stars(p.x,p.y);popTxt(p.x,p.y,'🚔 ✔','#8ff0ff')}}}
 try{const b=F.budget?F.budget():null;if(b!==null){if(lastBud!==null&&b>lastBud+19){popTxt(F.PL.x,F.PL.y,'+'+Math.round(b-lastBud).toLocaleString());stars(F.PL.x,F.PL.y,'#ffd23a')}lastBud=b}}catch(e){}
 const P=PT.userData.p;for(let i=0;i<PTN;i++){const p=P[i];if(p.life<=0){if(p.vis){tmp.position.set(0,-99,0);tmp.scale.set(0,0,0);tmp.updateMatrix();PT.setMatrixAt(i,tmp.matrix);p.vis=0}continue}
  p.life-=dt;p.vy-=(p.grav||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.size+=p.grow*dt;const k=Math.max(0,p.life/p.ml);tmp.position.set(p.x,p.y,p.z);tmp.quaternion.copy(cam2.quaternion);const s=Math.max(.1,p.size);tmp.scale.set(s,s,s);tmp.updateMatrix();PT.setMatrixAt(i,tmp.matrix);col.set(p.c).multiplyScalar(.4+k*.6);PT.setColorAt(i,col);p.vis=1}
 tmp.rotation.set(0,0,0);PT.instanceMatrix.needsUpdate=true;if(PT.instanceColor)PT.instanceColor.needsUpdate=true;
 for(let i=pops3.length-1;i>=0;i--){const q=pops3[i];q.t+=dt;q.sp.position.y=40+q.t*30;q.sp.material.opacity=Math.max(0,1-q.t/1.6);if(q.t>1.6){scene.remove(q.sp);q.sp.material.map.dispose();pops3.splice(i,1)}}}
function syncSignals(){if(!SP||!sigList.length||!F.sig)return;const C={g:'#3cf07a',y:'#ffcc33',r:'#ff4040'},O={r:-3.3,y:0,g:3.3};for(const [k,i,j,v,x,z] of sigList){const s=F.sig(i,j,v);tmp.position.set(x+(v?O[s]:0),26,z-(v?0:O[s]));tmp.rotation.set(0,v?0:Math.PI/2,0);tmp.scale.set(1,1,1);tmp.updateMatrix();SP.lamp.setMatrixAt(k,tmp.matrix);col.set(C[s]);SP.lamp.setColorAt(k,col)}SP.lamp.instanceMatrix.needsUpdate=true;if(SP.lamp.instanceColor)SP.lamp.instanceColor.needsUpdate=true}
function txtSprite(text,bg){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.font='bold 56px "Do Hyeon",sans-serif';const w=Math.min(500,g.measureText(text).width+60);g.fillStyle=bg||'rgba(16,24,60,.9)';g.beginPath();g.roundRect((512-w)/2,14,w,100,40);g.fill();g.strokeStyle='#f5c518';g.lineWidth=6;g.stroke();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(text,256,66);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.renderOrder=20;s.scale.set(96,24,1);return s}
function syncTarget(tx,ty,T){const t=F.target?F.target():null;if(!beacon){beacon=new THREE.Group();const beam=new THREE.Mesh(new THREE.CylinderGeometry(9,9,260,16,1,true),new THREE.MeshBasicMaterial({color:0xffd23a,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}));beam.position.y=130;beacon.add(beam);
  const cone=new THREE.Mesh(new THREE.ConeGeometry(7,14,4),new THREE.MeshBasicMaterial({color:0xffd23a}));cone.rotation.x=Math.PI;cone.name='cone';beacon.add(cone);const ring=new THREE.Mesh(new THREE.RingGeometry(14,18,32),new THREE.MeshBasicMaterial({color:0xffd23a,transparent:true,opacity:.75,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.8;ring.name='ring';beacon.add(ring);scene.add(beacon);
  navArrow=new THREE.Mesh(new THREE.ConeGeometry(5,16,3),new THREE.MeshBasicMaterial({color:0xffd23a,transparent:true,opacity:.9}));navArrow.rotation.x=-Math.PI/2;const ag=new THREE.Group();ag.add(navArrow);navArrow=ag;scene.add(ag)}
 if(!t){beacon.visible=navArrow.visible=false;if(tgtLabel)tgtLabel.visible=false;return}
 const red=t.sus;beacon.visible=true;beacon.position.set(t.x,0,t.y);const cone=beacon.getObjectByName('cone');cone.position.y=(red?30:44)+Math.sin(T*4)*4;cone.rotation.y=T*2;cone.material.color.set(red?0xff3a3a:0xffd23a);beacon.children[0].material.color.set(red?0xff3a3a:0xffd23a);beacon.children[0].visible=!red;const ring=beacon.getObjectByName('ring');ring.scale.setScalar(1+.15*Math.sin(T*5));ring.material.color.set(red?0xff3a3a:0xffd23a);
 const dx=t.x-tx,dz=t.y-ty,d=Math.hypot(dx,dz);navArrow.visible=d>80;navArrow.position.set(tx+dx/d*34,3,ty+dz/d*34);navArrow.rotation.y=Math.atan2(dx,dz);
 if(t.label){if(tgtTxt!==t.label){tgtTxt=t.label;if(tgtLabel)scene.remove(tgtLabel);tgtLabel=txtSprite(t.label)}tgtLabel.visible=true;tgtLabel.position.set(t.x,70,t.y)}else if(tgtLabel)tgtLabel.visible=false}
let QR=1100,QP=160;function syncBld(px,py){const R2=QR*QR;for(const o of F.BLD){const cx=o.x+o.w/2,cy=o.y+o.h/2,d=(cx-px)**2+(cy-py)**2,has=bld.get(o);
  if(d<R2){if(!has)bld.set(o,makeBld(o))}else if(has&&d>(QR+200)*(QR+200)){scene.remove(has);has.traverse(m=>{if(m.geometry)m.geometry.dispose()});bld.delete(o)}}}
function hide(m,n){m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
function put(m,i,x,y,z,ry,sx,sy,sz,c){tmp.position.set(x,y,z);tmp.rotation.set(0,ry,0);tmp.scale.set(sx,sy,sz);tmp.updateMatrix();m.setMatrixAt(i,tmp.matrix);if(c!==undefined){col.set(c);m.setColorAt(i,col)}}
const CARV={kei:{h:5,c:.62,o:-.05,ch:1.18,w:.92},hatch:{h:5.2,c:.58,o:-.12,ch:1,w:.98},sedan:{h:5.1,c:.46,o:-.04,ch:.95,w:1},fast:{h:5,c:.52,o:-.08,ch:.88,w:1.02},large:{h:5.3,c:.48,o:-.05,ch:.95,w:1.06},suv:{h:6.4,c:.62,o:-.1,ch:1.08,w:1.06},suvL:{h:6.9,c:.64,o:-.1,ch:1.12,w:1.12},van:{h:6.4,c:.8,o:-.05,ch:1.28,w:1.08},sport:{h:4.3,c:.36,o:-.08,ch:.74,w:1.06}};
const CARP={'\uBAA8\uB2DD':CARV.kei,'\uB808\uC774':{h:5,c:.8,o:-.06,ch:1.5,w:.92},'\uCE90\uC2A4\uD37C':{h:5.6,c:.62,o:-.08,ch:1.12,w:.94},'\uC544\uBC18\uB5BC':CARV.sedan,'\uC3D8\uB098\uD0C0':CARV.sedan,'K5':CARV.fast,'\uADF8\uB79C\uC800':CARV.large,'\uC218\uC785 \uC138\uB2E8':CARV.large,'\uC2A4\uD3EC\uD2F0\uC9C0':CARV.suv,'\uD22C\uC2FC':CARV.suv,'GV80':CARV.suvL,'\uCE74\uB2C8\uBC1C':CARV.van,'\uC2A4\uD0C0\uB9AC\uC544':{h:6.6,c:.9,o:.01,ch:1.4,w:1.1},'i30':CARV.hatch,'\uC544\uC774\uC624\uB2C9 5':{h:5.8,c:.66,o:-.06,ch:1,w:1.04,ev:1},'\uB809\uC2A4\uD134 \uC2A4\uD3EC\uCE20':{h:6.4,c:.46,o:.2,ch:1.1,w:1.08,pk:1},'\uC218\uC785 \uC2A4\uD3EC\uCE20\uCE74':CARV.sport};
function syncCars(px,py,T){const FS=F.FS;let n=0,w=0,bw=0,tb=0,st=0,tx=0,li=0,ri=0,bm=0,mr=0,dc=0,dv=0,rfi=0;const list=FS.cars.slice();if(F.PL.car&&!list.includes(F.PL.car))list.push(F.PL.car);const night=F.night?F.night():0;
 for(const c of list){if(n>=MAXC)break;if(c.gone||c.dead)continue;if(Math.abs(c.x-px)>760||Math.abs(c.y-py)>760)continue;
  const k0=c.kind||'',k=(k0==='civ'||!k0)?(c.vt||c.body||k0):k0,MPc=JOS?null:CARP[c.model],bus=!MPc&&(k==='bus'||k==='rbus'),truck=!MPc&&/truck|dlv|mixer|tow|plow|wcan|fire/.test(k),moto=!MPc&&(k==='moto'||k==='scoot'),pc=k==='police'||k==='suv'||k==='uspol'||k==='ussuv'||k==='swatv';
  const P=MPc||(pc?(k==='suv'||k==='ussuv'||k==='swatv'?CARV.suv:CARV.sedan):k==='unmark'?CARV.large:k==='sport'?CARV.sport:k==='van'?CARV.van:k==='mini'?CARV.kei:k==='hatch'?CARV.hatch:k==='suvc'?CARV.suv:CARV.sedan),cabY=2.2+P.h-.7+2.5*P.ch,roof=cabY+2.5*P.ch;
  const L=c.l||(bus?40:truck?30:moto?12:24),W=moto?5:12*(P.w||1),a=-(c.ang||0),fx=Math.sin(c.ang||0),fy=-Math.cos(c.ang||0),rx=-fy,ry=fx;let cc=JOS?'#7a5432':(c.col||'#9aa0aa');if(c.state==='wreck')cc='#3a3a3a';
  if(JOS){if(pc||k==='sport'||moto||k==='unmark'){put(carBody,n,c.x,7,c.y,a,.5,1.1,L*.75,'#6a4a2a');put(carCab,n,c.x+fx*L*.4,11,c.y+fy*L*.4,a,.32,.9,L*.22,'#4a3018');put(carWin,n,c.x,0,c.y,a,0,0,0);put(carBar,n,c.x,0,c.y,a,0,0,0);
    if(ri<40){put(IM.rider,ri,c.x-fx*1.5,14,c.y-fy*1.5,a,1,1,1,pc?'#2b2f3a':'#efeadc');put(IM.helmet,ri,c.x-fx*1.5,19,c.y-fy*1.5,a,1.7,.45,1.7,'#141414');ri++}n++;continue}
   put(carBody,n,c.x+fx*L*.32,6.5,c.y+fy*L*.32,a,.55,1.1,L*.3,'#8a5a2e');put(carCab,n,c.x-fx*L*.14,5.5,c.y-fy*L*.14,a,.95,.6,L*.56,'#9a6a3a');put(carWin,n,c.x,0,c.y,a,0,0,0);put(carBar,n,c.x,0,c.y,a,0,0,0);
   if(tb<30)put(IM.truckBox,tb++,c.x-fx*L*.14,8.5,c.y-fy*L*.14,a,.8,.35,L*.44,k==='taxi'?'#9a2b1f':'#d2b060');
   for(const s1 of [-1,1])if(w<MAXC*6)put(IM.wheel,w++,c.x-fx*L*.14+rx*(W/2+.6)*s1,3.6,c.y-fy*L*.14+ry*(W/2+.6)*s1,a,1.5,1.5,1.5);n++;continue}
  const cbus=bus&&k0==='bus'&&!JOS,rcol=cbus?['#2a6ad8','#3aa04a','#d0302a','#2a6ad8','#3aa04a','#f0b020'][(c.id||0)%6]:cc;const bodyH=bus?7:truck?6:moto?4:P.h;put(carBody,n,c.x,bodyH/2+2.2,c.y,a,W/12,bodyH/6,L,cbus?'#eef0f2':cc);
  if(bus){put(carCab,n,c.x,10.6,c.y,a,.98,1.3,L*.97,rcol);if(bw<24){put(IM.busWin,bw++,c.x,11.4,c.y,a,1,1,L*.9)}put(carWin,n,c.x+fx*L*.47,9.5,c.y+fy*L*.47,a,.95,1.1,1.2)}
  else if(truck){put(carCab,n,c.x+fx*L*.33,8.4,c.y+fy*L*.33,a,1,1.25,L*.3,cc);put(carWin,n,c.x+fx*L*.47,9.6,c.y+fy*L*.47,a,.95,1,1.2);if(tb<30)put(IM.truckBox,tb++,c.x-fx*L*.14,10.2,c.y-fy*L*.14,a,1,1,L*.66,k==='fire'?'#c82828':'#e8e8ea')}
  else if(moto){put(carCab,n,c.x,6,c.y,a,.4,.6,L*.4,cc);put(carWin,n,c.x,0,c.y,a,0,0,0);if(ri<40){put(IM.rider,ri,c.x-fx*1,10,c.y-fy*1,a,1,1,1,pc?'#23336e':'#2a2d36');put(IM.helmet,ri,c.x-fx*.6,15,c.y-fy*.6,a,1,1,1,pc?'#ffffff':'#d03030');ri++}}
  else if(P.pk){const o=L*.2;put(carCab,n,c.x+fx*o,cabY,c.y+fy*o,a,.95,P.ch,L*.46,cc);put(carWin,n,c.x+fx*o,cabY+.3,c.y+fy*o,a,.99,.95*P.ch,L*.4);if(tb<30)put(IM.truckBox,tb++,c.x-fx*L*.27,2.2+P.h+.8,c.y-fy*L*.27,a,.96,.14,L*.42,cc)}
  else{const cab=-L*P.o;const ccab=pc&&!JOS?'#ffffff':cc,lo=Math.max(.4,2.5*P.ch-.95),rf=Math.max(.35,2.5*P.ch-1.55);put(carCab,n,c.x-fx*cab,cabY-2.5*P.ch+lo/2,c.y-fy*cab,a,.95*P.w,lo/5,L*P.c,ccab);if(rfi<MAXC)put(IM.roofc,rfi++,c.x-fx*cab,roof-rf/2,c.y-fy*cab,a,.95*P.w,rf,L*P.c*.94,ccab);put(carWin,n,c.x-fx*cab,cabY+.3,c.y-fy*cab,a,.97*P.w,1,L*P.c*.97)}
  if(!moto){const half=L/2-4.5,ww=W/2+.2;for(const s1 of [-1,1])for(const s2 of bus||truck?[-1,0,1]:[-1,1]){if(w<MAXC*6){put(IM.wheel,w,c.x+fx*half*s2+rx*ww*s1,2.4,c.y+fy*half*s2+ry*ww*s1,a,1,1,1);put(IM.hub,w,c.x+fx*half*s2+rx*(ww+.2)*s1,2.4,c.y+fy*half*s2+ry*(ww+.2)*s1,a,1,1,1);w++}}
   if(bm<MAXC*2-1){for(const sd of [1,-1]){put(IM.bump,bm,c.x+fx*(L/2-.4)*sd,2.6,c.y+fy*(L/2-.4)*sd,a,W/12,1,1);put(IM.plate,bm,c.x+fx*(L/2+.5)*sd,3.2,c.y+fy*(L/2+.5)*sd,a,1,1,1,k==='taxi'||bus?'#f5d020':P.ev?'#5b9be0':'#f2f2ee');bm++}}
   if(!bus&&!truck&&!moto&&!JOS&&c.state!=='parked'&&!c.empty&&dv<MAXC*2-2){const hid=(c._dh??=(Math.random()*1e6)|0),cz=L*(P.pk?.2:P.o)+L*(P.pk?.46:P.c)*.1;const seats=hid%3===0||pc?[-1,1]:[-1];
    for(const sd of seats){const sx=c.x+fx*cz+rx*W*.21*sd,sz=c.y+fy*cz+ry*W*.21*sd,shirt=pc?'#1d2a55':['#2a2f3a','#e8e8e8','#5a7ab0','#8a3a3a','#3a5a3a','#c8b8a0'][(hid>>(sd>0?4:2))%6];
     put(IM.drvB,dv,sx,cabY-.6,sz,a,1,1,1,shirt);put(IM.drvH,dv,sx,cabY+.9,sz,a,1,1,1,SKINS[(hid+(sd>0?3:0))%SKINS.length]);put(IM.drvR,dv,sx-fx*.15,cabY+1.15,sz-fy*.15,a,1,1,1,pc?'#1d2a55':HAIRS[(hid>>3)%HAIRS.length]);dv++}}
   if(!bus&&!truck&&mr<MAXC*2-1){const my=L*.1;for(const sd of [-1,1])put(IM.mirror,mr++,c.x+fx*my+rx*(W/2+.8)*sd,2.2+P.h,c.y+fy*my+ry*(W/2+.8)*sd,a,1,1,1,pc&&!JOS?'#1d2a55':cc)}
   if(pc&&!JOS&&dc<MAXC*2-1){for(const sd of [-1,1]){tmp.position.set(c.x+rx*(W/2+.12)*sd,5.2,c.y+ry*(W/2+.12)*sd);tmp.rotation.set(0,a+Math.PI/2*sd,0);tmp.scale.set(L*.62,3.4,1);tmp.updateMatrix();IM.decal.setMatrixAt(dc++,tmp.matrix)}}}
  if(pc&&!JOS&&!moto){put(IM.stripe,st++,c.x,4.6,c.y,a,1,1,L*.9,'#2a50c8');put(carBar,n,c.x-fx*L*.06,roof+.8,c.y-fy*L*.06,a,1,1,1,c.siren&&((T*8|0)%2)?'#ff2a2a':c.siren?'#2a5aff':'#3a3a40')}
  else if((k==='amb'||k==='fire')&&!JOS){put(carBar,n,c.x+fx*L*.2,bus||truck?14:12.6,c.y+fy*L*.2,a,1,1,1,c.siren&&((T*8|0)%2)?'#ff2020':'#ffffff')}
  else put(carBar,n,c.x,0,c.y,a,0,0,0);
  if(k==='taxi'&&!JOS)put(IM.taxi,tx++,c.x,roof+1.1,c.y,a,1,1,1);
  if(!JOS&&li<MAXC&&c.state!=='parked'&&c.state!=='wreck'){put(IM.light,li,c.x+fx*(L/2+.1),4.6,c.y+fy*(L/2+.1),a,1,1,1,night>.2?'#fff6c8':'#d8d8d0');put(IM.tail,li,c.x-fx*(L/2+.1),4.6,c.y-fy*(L/2+.1),a,1,1,1,(c._br>0)?'#ff3030':'#8a1818');li++}
  n++}
 for(const m of [carBody,carCab,carWin,carBar])hide(m,n);hide(IM.wheel,w);hide(IM.hub,w);hide(IM.bump,bm);hide(IM.plate,bm);hide(IM.mirror,mr);hide(IM.drvH,dv);hide(IM.roofc,rfi);hide(IM.drvR,dv);hide(IM.drvB,dv);hide(IM.decal,dc);hide(IM.busWin,bw);hide(IM.truckBox,tb);hide(IM.stripe,st);hide(IM.taxi,tx);hide(IM.light,li);hide(IM.tail,li);hide(IM.rider,ri);hide(IM.helmet,ri)}
const SKINS=['#f0c8a0','#e8b890','#d8a070','#f4d4b0','#c88a5a'],HAIRS=['#1a1410','#2a1f18','#5a3a20','#111111','#8a6a40','#c8c8c8'],PANTS=['#2a2d36','#3a4a6a','#5a4a3a','#1e1e22','#6a6a72','#2a3a5a','#8a7a5a'];
let PX=null;function pedInit(){const std=c=>new THREE.MeshStandardMaterial({color:c,roughness:.7});const mk=(geo,c)=>{const m=IMk(geo,std(c),MAXP);m.castShadow=true;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);return m};
 PX={torso:mk(new THREE.BoxGeometry(5.4,6.4,3.2),0xffffff),legs:mk(new THREE.BoxGeometry(2.3,6,2.5),0xffffff),arms:mk(new THREE.BoxGeometry(1.5,5.6,1.7),0xffffff),head:mk(new THREE.SphereGeometry(2.5,20,14),0xffffff),ear:mk(new THREE.SphereGeometry(.55,8,6),0xffffff),nose:mk(new THREE.ConeGeometry(.42,1,4),0xffffff),hair:mk(new THREE.SphereGeometry(2.65,12,8,0,Math.PI*2,0,Math.PI*.5),0xffffff),shoe:mk(new THREE.BoxGeometry(2.4,1.2,3.2),0x151515),bag:mk(new THREE.BoxGeometry(3,3.6,1.4),0xffffff)};PX.head.material.map=faceTex('#ffffff',false,true);PX.head.material.needsUpdate=true;PX.nose.geometry.rotateX(Math.PI/2);PX.nose.geometry.rotateZ(Math.PI/4)}
function syncPeds(px,py,T){if(!PX)pedInit();pedBody.count=pedHead.count=pedLeg.count=0;const FS=F.FS;let n=0,nl=0,na=0,nb=0,ne=0;tmp.rotation.order='YXZ';
 const put=(m,i,x,y,z,yaw,pitch,sc,c)=>{tmp.position.set(x,y,z);tmp.rotation.set(pitch,yaw,0);tmp.scale.set(sc,sc,sc);tmp.updateMatrix();m.setMatrixAt(i,tmp.matrix);if(c){col.set(c);m.setColorAt(i,col)}};
 for(const p of FS.peds){if(n>=Math.min(MAXP,QP))break;if(p.gone||p.inB)continue;if(Math.abs(p.x-px)>620||Math.abs(p.y-py)>620)continue;
  const sc=p.kind==='child'?.72:1,a=-(p.ang||0),yaw=Math.PI+a,fx=Math.sin(p.ang||0),fy=-Math.cos(p.ang||0),rx=-fy,ry=fx,h=((p.x*7+p.y*13)|0)>>>0,hid=(p._h??=(Math.random()*1e6)|0);
  const shirt=JOS?(p.kind==='ped'?'#efeadc':'#d8c8a0'):(p.kind==='thief'||p.kind==='crim'?'#ff8a2a':(p.col||'#5a8ad0')),pant=JOS?'#e2dccc':(p.kind==='thief'||p.kind==='crim'?'#ff8a2a':PANTS[hid%PANTS.length]),skin=SKINS[hid%SKINS.length],hair=JOS&&(hid%2)?'#141414':HAIRS[(hid>>3)%HAIRS.length];
  const down=p.down>0;
  if(down){put(PX.torso,n,p.x,2,p.y,yaw,Math.PI/2,sc,shirt);put(PX.head,n,p.x+fx*7*sc,2.4,p.y+fy*7*sc,yaw,0,sc,skin);put(PX.hair,n,p.x+fx*7.4*sc,2.6,p.y+fy*7.4*sc,yaw,Math.PI/2,sc,hair);put(PX.nose,n,p.x,-50,p.y,0,0,.001);n++;continue}
  const sw=!p.fixed&&!p.pause?Math.sin((p.ph||0)*2)*.6:0;
  put(PX.torso,n,p.x,9.2*sc,p.y,yaw,0,sc,shirt);put(PX.head,n,p.x,15.2*sc,p.y,yaw,0,sc,skin);put(PX.hair,n,p.x-fx*.3,15.6*sc,p.y-fy*.3,yaw,-.15,sc,hair);if(ne<MAXP*2-1){for(const sd of [-1,1]){tmp.scale.set(.5*sc,sc,.8*sc);tmp.position.set(p.x+rx*2.45*sd*sc,15.2*sc,p.y+ry*2.45*sd*sc);tmp.rotation.set(0,yaw,0);tmp.updateMatrix();PX.ear.setMatrixAt(ne,tmp.matrix);col.set(skin);PX.ear.setColorAt(ne,col);ne++}put(PX.nose,n,p.x+fx*2.5*sc,14.9*sc,p.y+fy*2.5*sc,yaw,0,sc,skin)}
  for(const sd of [-1,1]){const lx=p.x+rx*1.4*sd*sc,lz=p.y+ry*1.4*sd*sc,ang=sw*sd;if(nl<MAXP*2-1){put(PX.legs,nl,lx+fx*3*Math.sin(ang)*sc,(6-3*Math.cos(ang))*sc,lz+fy*3*Math.sin(ang)*sc,yaw,-ang,sc,pant);put(PX.shoe,nl,lx+fx*(6*Math.sin(ang)+.6)*sc,.6*sc,lz+fy*(6*Math.sin(ang)+.6)*sc,yaw,0,sc);nl++}
   const ax=p.x+rx*3.5*sd*sc,az=p.y+ry*3.5*sd*sc,aa=-sw*sd*.8;if(na<MAXP*2-1){put(PX.arms,na,ax+fx*2.8*Math.sin(aa)*sc,(12-2.8*Math.cos(aa))*sc,az+fy*2.8*Math.sin(aa)*sc,yaw,-aa,sc,shirt);na++}}
  if(!JOS&&(hid%5===0)&&nb<MAXP)put(PX.bag,nb++,p.x-fx*2.2*sc,9.4*sc,p.y-fy*2.2*sc,yaw,0,sc,['#8a5a34','#2a2a2a','#c8402a','#3a6a9a'][hid%4]);
  n++}
 tmp.rotation.order='XYZ';
 const fin=(m,c)=>{m.count=c;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true};fin(PX.torso,n);fin(PX.head,n);fin(PX.hair,n);fin(PX.ear,ne);fin(PX.nose,n);fin(PX.legs,nl);fin(PX.shoe,nl);fin(PX.arms,na);fin(PX.bag,nb);syncCops(px,py)}
/* ---------- 3D interiors ---------- */
const ICOL={'#':'#5a606e',X:'#6b4a2a',D:'#a8784e',b:'#e8e8f0',t:'#8a5a3a',k:'#9aa0aa',S:'#7a5a3a',c:'#b0b4bc',s:'#5a3a6a',M:'#222630',L:'#5a5e66',R:'#6a4a2a',I:'#777',T:'#3a5a8a',w:'#9fd0ff',E:'#f5c518',P:'#1d2a44',d:'#8a6a44',e:'#4a5a7a',v:'#c8d8e8',f:'#7a8a9a',g:'#3a7a4a',l:'#9a8a6a',F:'#e8e0d0',Q:'#c86a3a',W:'#5a6a8a',p:'#6a8a5a',o:'#d0c8b8',n:'#8a7a6a',u:'#aab0ba',Z:'#d8d8d8',B:'#7a4a2a',A:'#3a6a9a',h:'#6a5a4a',J:'#4a4a52',G:'#8a8a40',Y:'#9a5a5a',N:'#5a5a7a',q:'#2a2a30',V:'#c04040',x:'#6a6a6a',r:'#3a3a40',U:'#7a7a8a',m:'#4a6a7a',H:'#8a8a8a',j:'#5a4a3a',K:'#f0a0c0',C:'#3a8a5a'};
const IH={'#':16,L:20,S:18,k:11,D:9,t:9,d:9,M:14,b:5,c:6,s:7,f:6,h:6,N:6,R:9,T:9,w:16,X:0,E:2,B:12,A:16,J:20,Q:12,v:12,Z:12,q:10,r:9,K:0,C:0};
let iscene=null,iFor=null,iBox=null,iFloor=null,iLight=null,iCam=null;
const COPS=[];function syncCops(px,py){const L=((F.FS.squad||[]).filter(o=>!o.in&&!o.hosp)).concat(F.FS.supO||[]);let n=0;
 for(const o of L){if(n>=16)break;if(Math.abs(o.x-px)>600||Math.abs(o.y-py)>600)continue;const role=o.swat?'swat':o.riot?'riot':(o.det||/형사|감식/.test(o.name||''))?'det':'patrol';let c=COPS[n];
  if(!c||c.userData.role!==role){if(c)scene.remove(c);c=makeCop({role,joseon:JOS,female:Math.random()<.25});c.scale.setScalar(7.4);c.userData.role=role;scene.add(c);COPS[n]=c}
  const mv=Math.hypot(o.x-c.position.x,o.y-c.position.z)>.12;c.visible=true;c.position.set(o.x,0,o.y);c.rotation.set(o.down?-Math.PI/2:0,Math.PI-(o.ang||0),0);if(o.down)c.position.y=2;c.userData.ph+=mv?.32:0;animCop(c,c.userData.ph,mv);n++}
 for(let i=n;i<COPS.length;i++)COPS[i].visible=false}

function buildInterior(I){const D=I.D,m=D.m,H=m.length,W=m[0].length,SOLC='#bktSscdevfglFQWpRonuZBMAhLkJGYNKqVxrUmHj';
 if(!iscene){iscene=new THREE.Scene();iscene.background=new THREE.Color(0x10141e);iscene.add(new THREE.HemisphereLight(0xfff6e8,0x404858,1.2));iLight=new THREE.DirectionalLight(0xffffff,1.4);iLight.castShadow=true;iLight.shadow.mapSize.set(1024,1024);const sc=iLight.shadow.camera;sc.left=-400;sc.right=400;sc.top=400;sc.bottom=-400;sc.near=10;sc.far=900;iLight.shadow.normalBias=.5;iscene.add(iLight);iscene.add(iLight.target)}
 if(iBox){iscene.remove(iBox);iBox.geometry.dispose()}if(iFloor){iscene.remove(iFloor);iFloor.material.map.dispose()}
 const fc=document.createElement('canvas');fc.width=W*16;fc.height=H*16;const g=fc.getContext('2d');const st=I.kind.startsWith('station'),base=st?['#d9dde4','#cdd2da']:I.kind==='bar'||I.kind==='club'?['#3a2a3a','#32243a']:['#e3e1da','#d6d3ca'];
 const REC=F.recInterior?F.recInterior():null;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){g.fillStyle=base[(x+y)&1];g.fillRect(x*16,y*16,16,16);const c=m[y][x];if(c==='X'){g.fillStyle='#8a6a44';g.fillRect(x*16,y*16,16,16)}if(c==='E'){g.fillStyle='rgba(245,197,24,.6)';g.fillRect(x*16+3,y*16+3,10,10)}}
 if(REC)for(const [x,y,cl] of REC.f){g.fillStyle=cl;g.fillRect(x*16,y*16,16,16);g.fillStyle='rgba(0,0,0,.05)';g.fillRect(x*16,y*16+15,16,1);g.fillRect(x*16+15,y*16,1,16)}
 const ft=new THREE.CanvasTexture(fc);ft.colorSpace=THREE.SRGBColorSpace;ft.anisotropy=4;iFloor=new THREE.Mesh(new THREE.PlaneGeometry(W*16,H*16),new THREE.MeshStandardMaterial({map:ft,roughness:.6}));iFloor.rotation.x=-Math.PI/2;iFloor.position.set(W*8,0,H*8);iFloor.receiveShadow=true;iscene.add(iFloor);
 let n=0;const list=[];if(REC&&REC.b.length>20){for(const r of REC.b)list.push(r)}else for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=m[y][x];if(!SOLC.includes(c)&&c!=='w')continue;list.push([x,y,c])}
 iBox=IMk(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({roughness:.7}),Math.max(1,list.length));iBox.castShadow=iBox.receiveShadow=true;
 for(const it of list){if(it.length>3){const [x,y,z,w,d,h,top,lc]=it;tmp.position.set((x+w/2)*16,(z||0)+Math.max(.5,h)/2,(y+d/2)*16);tmp.rotation.set(0,0,0);tmp.scale.set(Math.max(.3,w*16),Math.max(.5,h),Math.max(.3,d*16));tmp.updateMatrix();iBox.setMatrixAt(n,tmp.matrix);try{col.set(top&&top[0]==='#'?top:lc||'#8a8f99')}catch(e){col.set('#8a8f99')}iBox.setColorAt(n,col);n++;continue}
  const [x,y,c]=it;const h=IH[c]??8,wall=c==='#'||c==='w',inset=wall?0:2;tmp.position.set(x*16+8,h/2,y*16+8);tmp.rotation.set(0,0,0);tmp.scale.set(16-inset,h,16-inset);tmp.updateMatrix();iBox.setMatrixAt(n,tmp.matrix);col.set(ICOL[c]||'#8a8f99');if(wall&&c==='#'&&((x+y)%9===0))col.offsetHSL(0,0,.04);iBox.setColorAt(n,col);n++}
 iBox.count=n;iscene.add(iBox);iFor=I}
let iPed=null,iHead=null;
function drawInterior(PL,T){const I=F.FS.inside;if(iFor!==I)buildInterior(I);if(F.simTick)F.simTick(1/60);
 if(!iPed){iPed=IMk(new THREE.CylinderGeometry(2.6,2.9,8,8),new THREE.MeshStandardMaterial({roughness:.6}),160);iHead=IMk(new THREE.SphereGeometry(2.4,10,8),new THREE.MeshStandardMaterial({color:0xf0c8a0}),160);for(const m of [iPed,iHead]){m.castShadow=true;iscene.add(m)}iscene.add(plGrp.clone(true));iscene.userData.pl=iscene.children[iscene.children.length-1]}
 const ag=(I.sim&&I.sim.ag)||[];let n=0;for(const a of ag){if(n>=160)break;const x=a.x*16,z=a.y*16;tmp.position.set(x,9,z);tmp.rotation.set(0,0,0);tmp.scale.set(1,1,1);tmp.updateMatrix();iPed.setMatrixAt(n,tmp.matrix);col.set((a.lk&&a.lk.u)||'#5a8ad0');iPed.setColorAt(n,col);tmp.position.y=15.4;tmp.updateMatrix();iHead.setMatrixAt(n,tmp.matrix);n++}
 iPed.count=iHead.count=n;iPed.instanceMatrix.needsUpdate=iHead.instanceMatrix.needsUpdate=true;if(iPed.instanceColor)iPed.instanceColor.needsUpdate=true;
 const pl=iscene.userData.pl;pl.position.set(PL.x,0,PL.y);pl.rotation.y=-(PL.ang||0);
 const fz=F.fz?F.fz():1,dist=230/fz;const want=new THREE.Vector3(PL.x,dist*1.25,PL.y+dist*.42),look=new THREE.Vector3(PL.x,0,PL.y-6);if(!drawInterior.c||drawInterior.I!==I){drawInterior.c=want.clone();drawInterior.l=look.clone();drawInterior.I=I}drawInterior.c.lerp(want,.12);drawInterior.l.lerp(look,.15);cam.position.copy(drawInterior.c);cam.lookAt(drawInterior.l);
 iLight.position.set(PL.x+120,300,PL.y+80);iLight.target.position.set(PL.x,0,PL.y);iLight.target.updateMatrixWorld();ren.render(iscene,cam)}
/* ---------- Mumu dog ---------- */
let dog=null;function syncDog(){if(!dog){dog=new THREE.Group();const w=new THREE.MeshStandardMaterial({color:0xf6f6f2,roughness:.7}),k=new THREE.MeshStandardMaterial({color:0x2a2a2a});
  const b=new THREE.Mesh(new THREE.BoxGeometry(6,5,9),w);b.position.y=5;const h=new THREE.Mesh(new THREE.BoxGeometry(6.4,6,6),w);h.position.set(0,9,-5.5);const e1=new THREE.Mesh(new THREE.BoxGeometry(1.6,3,1.4),k);e1.position.set(-2.4,13,-5.5);const e2=e1.clone();e2.position.x=2.4;
  const ns=new THREE.Mesh(new THREE.BoxGeometry(1.4,1.2,1),k);ns.position.set(0,8.4,-8.6);const tl=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.2,4),w);tl.position.set(0,7,5.5);tl.rotation.x=-.6;tl.name='tail';const cl=new THREE.Mesh(new THREE.BoxGeometry(6.6,1.2,1.2),new THREE.MeshStandardMaterial({color:0x2a5aff}));cl.position.set(0,7,-2.6);
  for(const p of [-2,2])for(const q of [-3,3]){const l=new THREE.Mesh(new THREE.BoxGeometry(1.6,3,1.6),w);l.position.set(p,1.5,q);dog.add(l)}
  for(const m of [b,h,e1,e2,ns,tl,cl]){m.castShadow=true;dog.add(m)}scene.add(dog)}
 const on=F.mumuOn&&F.mumuOn()&&!F.PL.car;dog.visible=!!on;if(!on)return;const MU=F.MU;dog.position.set(MU.x,0,MU.y);dog.rotation.y=-(MU.ang||0);const tl=dog.getObjectByName('tail');tl.rotation.y=Math.sin((F.FS.t||0)*14)*.6}

const GQP={low:{pr:1,sh:0,rad:700,peds:70},mid:{pr:1.5,sh:1024,rad:950,peds:120},high:{pr:2,sh:2048,rad:1100,peds:160}};let gqVer=-1,gqLv='',fpsAcc=0,fpsN=0,fpsT=0,upT=0;
function gqApply(ren,lights){const G=window.GQ;if(!G)return GQP.high;const lv=G.lv||'high';if(G.ver===gqVer&&lv===gqLv)return GQP[lv];gqVer=G.ver;gqLv=lv;const q=GQP[lv]||GQP.high;
 ren.setPixelRatio(Math.min(q.pr,devicePixelRatio||1));ren.shadowMap.enabled=!!q.sh;for(const l of lights){if(!l)continue;l.castShadow=!!q.sh;if(q.sh&&l.shadow.mapSize.x!==q.sh){l.shadow.mapSize.set(q.sh,q.sh);if(l.shadow.map){l.shadow.map.dispose();l.shadow.map=null}}}
 ren.shadowMap.needsUpdate=true;scene.traverse(o=>{if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms)m.needsUpdate=true}});return q}
function gqTick(dt){const G=window.GQ;if(!G)return;fpsAcc+=dt;fpsN++;if(fpsAcc>=3){const fps=fpsN/fpsAcc;G.fps=fps;fpsAcc=0;fpsN=0;if(G.get()!=='auto')return;const order=['low','mid','high'],i=order.indexOf(G.lv||'high');
 if(fps<38&&i>0){G.lv=order[i-1];G.ver++;upT=0}else if(fps>56&&i<2){upT+=3;if(upT>=15){G.lv=order[i+1];G.ver++;upT=0}}else upT=0}}
let camYaw=0,camTilt=1;const gest={n:0,manual:0,p:new Map(),a0:0,d0:0,y0:0,yaw0:0,fz0:1,tilt0:1,dn:null};
function bindGest(el){const P=gest.p;
 el.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1)gest.dn={x:e.clientX,y:e.clientY,t:performance.now()};if(P.size===2){const [a,b]=[...P.values()];gest.a0=Math.atan2(b[1]-a[1],b[0]-a[0]);gest.d0=Math.hypot(b[0]-a[0],b[1]-a[1]);gest.y0=(a[1]+b[1])/2;gest.yaw0=camYaw;gest.fz0=F.fz?F.fz():1;gest.tilt0=camTilt;gest.n=2;gest.dn=null}});
 el.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){const [a,b]=[...P.values()],an=Math.atan2(b[1]-a[1],b[0]-a[0]),d=Math.hypot(b[0]-a[0],b[1]-a[1]),my=(a[1]+b[1])/2;
  camYaw=gest.yaw0+(an-gest.a0);gest.manual=1;if(F.setFZ)F.setFZ(gest.fz0*d/Math.max(20,gest.d0));camTilt=Math.max(.3,Math.min(1.7,gest.tilt0+(my-gest.y0)/260))}});
 const up=e=>{const was=P.size;P.delete(e.pointerId);if(P.size<2)gest.n=0;if(was===1&&gest.dn){const dx=e.clientX-gest.dn.x,dy=e.clientY-gest.dn.y;if(Math.hypot(dx,dy)<12&&performance.now()-gest.dn.t<500&&F.tap){const m=document.getElementById('modal');if(m&&!m.hidden)return;const r=el.getBoundingClientRect(),v=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),rc=new THREE.Raycaster();rc.setFromCamera(v,cam);const p=new THREE.Vector3();if(rc.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),p)){F.tap(p.x,p.z);tapMark(p.x,p.z)}}}gest.dn=null};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('dblclick',()=>{camYaw=0;camTilt=1;gest.manual=0})}
let TM=null;function tapMark(x,z){if(!TM){TM=new THREE.Mesh(new THREE.RingGeometry(5,8,24),new THREE.MeshBasicMaterial({color:0x5aff9a,transparent:true,side:THREE.DoubleSide}));TM.rotation.x=-Math.PI/2;scene.add(TM)}TM.position.set(x,1,z);TM.userData.t=0;TM.visible=true}
/* emoji bubbles */
const EMO=new Map();function emoSprite(e){let m=EMO.get(e);if(!m){const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.roundRect(6,6,84,70,22);g.fill();g.beginPath();g.moveTo(38,74);g.lineTo(48,92);g.lineTo(58,74);g.fill();g.font='48px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(e,48,42);m=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true});EMO.set(e,m)}return m}
const BUBS=[];const LIFEE={bench:'😌',chat:'💬',vendor:'🛒',busk:'🎸',sweep:'🧹',photo:'📸',flyer:'📄',smoke:'🚬',kids:'⚽',exercise:'💪',picnic:'🧺',dogs:'🐕'};
function syncBubbles(px,py,T){let n=0;const use=(x,y,z,e,s=13)=>{if(n>=28)return;let sp=BUBS[n];if(!sp){sp=new THREE.Sprite(emoSprite(e));sp.renderOrder=25;scene.add(sp);BUBS.push(sp)}sp.material=emoSprite(e);sp.visible=true;sp.position.set(x,y+Math.sin(T*3+x)*1.2,z);sp.scale.set(s,s,1);n++};
 for(const p of F.FS.peds){if(p.gone||p.inB)continue;if(Math.abs(p.x-px)>380||Math.abs(p.y-py)>380)continue;if(p.wanted||p.wantedWhy)use(p.x,30,p.y,'🚨',14);else if(p.state==='caught')use(p.x,26,p.y,'🔗',11);else if(p.talk&&Math.hypot(p.x-px,p.y-py)<120)use(p.x,28,p.y,'💬',11)}
 for(const l of (F.life?F.life():[])){if(l.gone||l.done)continue;if(Math.abs(l.x-px)>380||Math.abs(l.y-py)>380)continue;const e=LIFEE[l.k];if(e&&((T*.5+l.x*.01)%4)<2.6)use(l.x,30,l.y,e,12)}
 for(let i=n;i<BUBS.length;i++)BUBS[i].visible=false;
 if(TM&&TM.visible){TM.userData.t+=1/60;TM.scale.setScalar(1+TM.userData.t*1.5);TM.material.opacity=Math.max(0,1-TM.userData.t*1.4);if(TM.userData.t>.8)TM.visible=false}}
let camP=new THREE.Vector3(),camL=new THREE.Vector3(),first=true;
function frame(){raf=requestAnimationFrame(frame);if(!on)return;if(host.hidden)return;const FS=F.FS,PL=F.PL,T=FS.t||0;if(F.inside&&F.inside()){try{drawInterior(PL,T)}catch(e){console.error(e)}return}
 const GQq=gqApply(ren,[sun,iLight]);gqTick(clock?clock.getDelta():1/60);QR=GQq.rad;QP=GQq.peds;const tx=PL.car?PL.car.x:PL.x,ty=PL.car?PL.car.y:PL.y;groundUpdate(tx,ty);syncBld(tx,ty);syncCars(tx,ty,T);syncPeds(tx,ty,T);syncTarget(tx,ty,T);syncDog();syncBubbles(tx,ty,T);syncBoats(tx,ty,T);const WXS=syncWeather(tx,ty,1/60);if(wTex){wTex.offset.x=(T*.012)%1;wTex.offset.y=(T*.007)%1}if(((T*10)|0)%3===0)syncSignals();if(lamps){const nt=F.night?F.night():0;lamps.h.material.color.set(nt>.15?(JOS?0xff9a4a:0xfff0c0):(JOS?0xa83a2a:0x9a9a8a))}
 plGrp.visible=!PL.car&&!PL.boat;{const lx=plGrp.position.x,lz=plGrp.position.z,mv=Math.hypot(PL.x-lx,PL.y-lz)>.15;plGrp.position.set(PL.x,0,PL.y);plGrp.rotation.y=Math.PI-(PL.ang||0);const cu=plGrp.userData.cop;if(cu){cu.userData.ph+=mv?.32:0;animCop(cu,cu.userData.ph,mv)}}
 const fz=F.fz?F.fz():1,sp=PL.car?Math.hypot(PL.car.vx||0,PL.car.vy||0):0,dist=(PL.car?330+Math.min(180,sp*.5):270)/fz;
 if(window.C3DCAM===undefined){try{window.C3DCAM=localStorage.getItem('mumu_cam')||'top'}catch(e){window.C3DCAM='top'}}
 if(window.C3DCAM==='chase'&&PL.car&&!gest.n){let ty2=-(PL.car.ang||0),d=ty2-camYaw;d=Math.atan2(Math.sin(d),Math.cos(d));camYaw+=d*.06}else if(window.C3DCAM==='top'&&!gest.n&&!gest.manual){camYaw*=.92}
 window.C3DYAW=camYaw;const hz=dist*.78*(window.C3DCAM==='chase'&&PL.car?1.25:1),vt=dist*1.05*camTilt*(window.C3DCAM==='chase'&&PL.car?.55:1);
 const want=new THREE.Vector3(tx+Math.sin(camYaw)*hz,vt,ty+Math.cos(camYaw)*hz),look=new THREE.Vector3(tx-Math.sin(camYaw)*dist*.05,0,ty-Math.cos(camYaw)*dist*.05);if(first){camP.copy(want);camL.copy(look);first=false}camP.lerp(want,.1);camL.lerp(look,.14);cam.position.copy(camP);cam.lookAt(camL);
 sun.position.set(tx+180,320,ty+120);sun.target.position.set(tx,0,ty);sun.target.updateMatrixWorld();
 try{syncFx(tx,ty,T,1/60,F.night?F.night():0)}catch(e){console.error(e)}
 const night=F.night?F.night():0;ren.toneMappingExposure=1-.42*night;sun.intensity=2.4*(1-night*.85)*(WXS.cloudy?.45:1)+flash*6;if(Math.abs((frame._n||0)-night)>.02){frame._n=night;for(const m of R_SIDES)m.emissiveIntensity=JOS?0:night*1.2}hemi.intensity=1.15*(1-night*.78)*(WXS.cloudy?.85:1)+flash*3;scene.background.setRGB(.6*(1-night*.85)+.03,.78*(1-night*.85)+.04,.93*(1-night*.8)+.1);if(WXS.cloudy)scene.background.lerp(new THREE.Color(.5*(1-night*.8)+.05,.53*(1-night*.8)+.05,.58*(1-night*.8)+.08),.7);scene.fog.color.copy(scene.background);
 ren.render(scene,cam)}
function resize(){if(!ren)return;const w=host.clientWidth,h=host.clientHeight;ren.setSize(w,h,false);cam.aspect=w/Math.max(1,h);cam.updateProjectionMatrix()}
function start(){host=document.getElementById('field');const cv2=host.querySelector('canvas.main');
 if(!ren){scene=new THREE.Scene();scene.background=new THREE.Color(0x9ccbee);scene.fog=new THREE.Fog(0x9ccbee,700,1500);cam=new THREE.PerspectiveCamera(45,1,2,3000);
  ren=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(2,devicePixelRatio||1));ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.outputColorSpace=THREE.SRGBColorSpace;
  cvs=ren.domElement;cvs.id='c3d';cvs.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none';
  hemi=new THREE.HemisphereLight(0xe2f0ff,0x5a6a4a,1.15);scene.add(hemi);sun=new THREE.DirectionalLight(0xfff0d8,2.4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-420;sc.right=420;sc.top=420;sc.bottom=-420;sc.near=20;sc.far=900;sun.shadow.bias=-.0005;sun.shadow.normalBias=.6;scene.add(sun);scene.add(sun.target);
  gCan=document.createElement('canvas');gCan.width=gCan.height=GS;gTex=new THREE.CanvasTexture(gCan);gTex.colorSpace=THREE.SRGBColorSpace;gTex.anisotropy=8;gTex.magFilter=THREE.LinearFilter;
  ground=new THREE.Mesh(new THREE.PlaneGeometry(GS,GS),new THREE.MeshStandardMaterial({map:gTex,roughness:.95}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
  const far=new THREE.Mesh(new THREE.PlaneGeometry(20000,20000),new THREE.MeshStandardMaterial({color:0x4a7a52,roughness:1}));far.rotation.x=-Math.PI/2;far.position.y=-.5;scene.add(far);
  initPools();clock=new THREE.Clock();new ResizeObserver(resize).observe(host)}
 if(cv2){cv2.style.visibility='hidden';cv2.insertAdjacentElement('afterend',cvs)}on=true;window.C3DON=1;first=true;gO.x=-1e9;resize();if(!raf)frame();
 if(!cvs._g){cvs._g=1;bindGest(cvs)}}
function stop(){on=false;window.C3DON=0;if(raf){cancelAnimationFrame(raf);raf=0}const cv2=host&&host.querySelector('canvas.main');if(cv2)cv2.style.visibility='';if(cvs&&cvs.parentNode)cvs.remove()}
export function toggle(api){F=api;if(on)stop();else start();return on}
export function isOn(){return on}
export function stats(){return ren?{calls:ren.info.render.calls,tris:ren.info.render.triangles,bld:bld.size,cars:carBody.count,peds:pedBody.count}:null}
