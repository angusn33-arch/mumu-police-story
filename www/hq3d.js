// MUMU 3D HQ — low-poly 3D view of the police HQ operations pipeline (three.js)
import * as THREE from './three.module.min.js';
import {makeCop,makeCiv,mergeKids,blinkStep,setMood} from './cop3d.js';
import {makeFest,makeTree,treeStep,makeGarland,garlandStep,banner,makeSun} from './fest.js';

let R=null,scene,cam,ren,clock,raf=0,root,ui,api,rooms=[],agents=[],cars=[],pops=[],t=0,spawnT=0,carT=0,lastLv='';
const COL={floor:0xe9e4d8,wall:0xf4f1ea,trim:0x2c3f86,grass:0x7cc46a,road:0x4a4e57,walk:0xc9c3b6,navy:0x23336e,cap:0x1a2350,skin:0xf0c8a0,orange:0xff8a2a};
const RL=[ // room layout (x,z centre, w,d) — front row then back row
 {id:'call',x:-14,z:6,w:12,d:10,fl:0xdfe8f5},{id:'inv',x:0,z:6,w:12,d:10,fl:0xe8e0d0},{id:'csi',x:14,z:6,w:12,d:10,fl:0xe2f2ec},
 {id:'arr',x:-14,z:-6,w:12,d:10,fl:0xb9bcc4},{id:'cell',x:0,z:-6,w:12,d:10,fl:0xcfcfd4},{id:'intr',x:14,z:-6,w:12,d:10,fl:0xd8d2e6}];
const XL=[{id:'chief',x:-16,z:-18,w:14,d:8,n:2},{id:'meet',x:0,z:-18,w:14,d:8,n:4},{id:'admin',x:16,z:-18,w:14,d:8,n:5},
 {id:'rest',x:-17,z:-27,w:12,d:8,n:3},{id:'armory',x:-6.5,z:-27,w:8,d:8,n:1},{id:'safe',x:4,z:-27,w:12,d:8,n:5},{id:'traf',x:16.5,z:-27,w:12,d:8,n:4},{id:'youth',x:-29,z:-22.5,w:10,d:17,n:4},{id:'civil',x:-30,z:4,w:12,d:14,n:2}];
const M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.82,metalness:.02});
const TXC=new Map();function ctex(key,w,h,draw,rx=1,ry=1){let t=TXC.get(key);if(t)return t;const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;TXC.set(key,t);return t}
function tmat(key,w,h,draw,rx,ry,rough=.85){return new THREE.MeshStandardMaterial({map:ctex(key,w,h,draw,rx,ry),roughness:rough})}
const noise=(g,w,h,cols,n)=>{for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.fillRect(Math.random()*w|0,Math.random()*h|0,1+(Math.random()*2|0),1+(Math.random()*2|0))}};
const TX={grass:()=>tmat('grass',128,128,(g,w,h)=>{g.fillStyle='#78c266';g.fillRect(0,0,w,h);noise(g,w,h,['#6ab458','#86d072','#5ea24e','#92d880'],900);for(let i=0;i<10;i++){g.fillStyle=['#fff','#ffe066','#ff9ac0'][i%3];g.fillRect(Math.random()*w|0,Math.random()*h|0,2,2)}},40,40),
 road:()=>tmat('road',128,128,(g,w,h)=>{g.fillStyle='#50545e';g.fillRect(0,0,w,h);noise(g,w,h,['#5a5e68','#464a52','#61656f'],1400)},30,2,.95),
 walk:()=>tmat('walk',64,64,(g,w,h)=>{g.fillStyle='#cfc8ba';g.fillRect(0,0,w,h);g.strokeStyle='#b4ac9c';g.lineWidth=2;for(let x=0;x<=w;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let y=0;y<=h;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}},110,2),
 tile:(c1,c2,k)=>tmat('tile'+k,256,256,(g,w,h)=>{for(let y=0;y<2;y++)for(let x=0;x<2;x++){g.fillStyle=(x+y)%2?c1:c2;g.fillRect(x*128,y*128,128,128);for(let v=0;v<5;v++){g.strokeStyle=`rgba(${90+Math.random()*60|0},${90+Math.random()*60|0},${100+Math.random()*60|0},${.06+Math.random()*.08})`;g.lineWidth=.6+Math.random()*1.4;g.beginPath();let px=x*128+Math.random()*128,py=y*128;g.moveTo(px,py);for(let q=0;q<6;q++){px+=(Math.random()-.5)*50;py+=22;g.lineTo(px,py)}g.stroke()}}noise(g,w,h,['rgba(0,0,0,.04)','rgba(255,255,255,.06)'],1600);g.fillStyle='rgba(60,60,70,.35)';g.fillRect(0,0,w,3);g.fillRect(0,0,3,h);g.fillRect(0,127,w,3);g.fillRect(127,0,3,h)},6,5,.22),
 wood:()=>tmat('wood',256,128,(g,w,h)=>{for(let y=0;y<h;y+=16){const L=60+Math.random()*30;g.fillStyle=`hsl(${28+Math.random()*6},${42+Math.random()*10}%,${L*.6}%)`;g.fillRect(0,y,w,16);for(let k=0;k<14;k++){g.strokeStyle=`rgba(70,40,15,${.08+Math.random()*.14})`;g.lineWidth=.7;g.beginPath();const yy=y+1+Math.random()*14;g.moveTo(0,yy);for(let x=0;x<=w;x+=32)g.lineTo(x,yy+(Math.random()-.5)*2.2);g.stroke()}g.fillStyle='rgba(50,30,10,.55)';g.fillRect(0,y+15,w,1);g.fillRect(((y*53)%w),y,1.5,16);g.fillRect(((y*53+128)%w),y,1.5,16)}},4,4,.45),
 facade:(c,k)=>tmat('fac'+k,64,128,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let y=10;y<h-6;y+=22)for(let x=6;x<w-6;x+=20){g.fillStyle='#4a6a8a';g.fillRect(x,y,14,14);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x,y,14,3)}},2,2)};
const MC=new Map();const mat=c=>{let m=MC.get(c);if(!m){m=M(c);MC.set(c,m)}return m};
const RBC=new Map();function rbx(w,h,d){const mn=Math.min(w,h,d);if(mn<.06||w*d>40||h>3.2||w>12||d>12)return new THREE.BoxGeometry(w,h,d);const r=Math.min(.12,mn*.22),k=[w,h,d].map(v=>v.toFixed(2)).join(',');let g=RBC.get(k);if(g)return g;
 const sh=new THREE.Shape(),x=-w/2+r,y=-h/2+r,W=w-2*r,H=h-2*r;sh.moveTo(x,y-r);sh.lineTo(x+W,y-r);sh.quadraticCurveTo(x+W+r,y-r,x+W+r,y);sh.lineTo(x+W+r,y+H);sh.quadraticCurveTo(x+W+r,y+H+r,x+W,y+H+r);sh.lineTo(x,y+H+r);sh.quadraticCurveTo(x-r,y+H+r,x-r,y+H);sh.lineTo(x-r,y);sh.quadraticCurveTo(x-r,y-r,x,y-r);
 g=new THREE.ExtrudeGeometry(sh,{depth:Math.max(.005,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r*.999,bevelSegments:2,curveSegments:3});g.translate(0,0,-(d-2*r)/2);g.computeVertexNormals();RBC.set(k,g);return g}
function box(w,h,d,c,x=0,y=0,z=0,p=root){const m=new THREE.Mesh(rbx(w,h,d),mat(c));m.position.set(x,y+h/2,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}
function cyl(r,h,c,x=0,y=0,z=0,p=root,seg=12){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg),mat(c));m.position.set(x,y+h/2,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}
function label(text,sub,color){const c=document.createElement('canvas');c.width=512;c.height=160;const g=c.getContext('2d');g.fillStyle='rgba(16,24,60,.88)';const r=36;g.beginPath();g.roundRect(8,8,496,144,r);g.fill();g.lineWidth=6;g.strokeStyle=color||'#f5c518';g.stroke();
 g.fillStyle='#fff';g.font='bold 54px "Do Hyeon",sans-serif';g.textAlign='center';g.fillText(text,256,74);g.fillStyle='#ffe066';g.font='bold 40px "Do Hyeon",sans-serif';g.fillText(sub||'',256,128);
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false}));s.scale.set(7.2,2.25,1);s.renderOrder=10;return s}
function shadowLite(c){c.traverse(m=>{if(m.isMesh)m.castShadow=false});const t=c.userData.torso;if(t)t.children.forEach(m=>{if(m.isMesh)m.castShadow=true});return c}
function person(kind,col,role){if(kind==='pol'){const c=shadowLite(makeCop({role:role||'patrol',vest:role!=='desk',female:Math.random()<.3,joseon:!!window.JOS}));root.add(c);return c}if(window.JOS&&kind!=='pol'){const R0=a=>a[Math.random()*a.length|0],fem=Math.random()<.5;const c=makeCiv({joseon:true,female:fem,crim:kind==='crim',shirt:fem?R0([0xf8e08a,0xf8c0d0,0xc8e8b0,0xfff6e8,0xc8d8f8]):R0([0xefeadc,0xe4ddc8,0xd8e0e8,0xc8d0c0]),pants:fem?R0([0xd8303a,0x2a3a8a,0xe86aa0,0x3a8a6a,0x8a3ab0]):0xf2eee2,gor:R0([0xd8303a,0x8a3ab0,0x2a3a8a]),hair:0x141414,skin:R0([0xf0c8a0,0xe8b890,0xf4d4b0])});shadowLite(c);root.add(c);return c}if(!window.JOS){const R0=a=>a[Math.random()*a.length|0];const gang=kind==='crim'&&Math.random()<.3;const c=makeCiv({crim:kind==='crim'&&!gang,suit:gang,shades:gang,hat:gang?'':kind==='crim'?(Math.random()<.7?'beanie':''):(Math.random()<.22?'cap':''),hatc:R0([0x5a8ad0,0xe05a5a,0x3a8a5a,0xf0c040,0x2a2a2a]),shirt:gang?0x141418:col,pants:gang?0x141418:R0([0x2a2d36,0x3a4a6a,0x5a4a3a,0x1e1e22,0x6a6a70]),hair:R0([0x2a1f18,0x5a3a20,0x111111,0x8a6a40]),skin:R0([0xf0c8a0,0xe8b890,0xd8a878,0xf4d4b0]),female:Math.random()<.45,bag:kind==='cit'&&Math.random()<.35?R0([0x8a5a34,0x2a2a2a,0xc8402a]):0});shadowLite(c);root.add(c);return c}const g=new THREE.Group();const body=kind==='crim'?COL.orange:kind==='pol'?COL.navy:col,pants=kind==='crim'?COL.orange:kind==='pol'?0x1c2650:[0x2a2d36,0x3a4a6a,0x5a4a3a,0x1e1e22][Math.random()*4|0];
 const legL=box(.32,.7,.34,pants,-.2,0,0,g),legR=box(.32,.7,.34,pants,.2,0,0,g);box(.34,.14,.42,0x1a1a1a,-.2,0,.04,g);box(.34,.14,.42,0x1a1a1a,.2,0,.04,g);
 const torso=box(.85,.9,.5,body,0,.7,0,g);const armL=box(.22,.75,.3,body,-.55,.8,0,g),armR=box(.22,.75,.3,body,.55,.8,0,g);box(.2,.2,.26,COL.skin,-.55,.62,0,g);box(.2,.2,.26,COL.skin,.55,.62,0,g);
 if(kind==='pol'){box(.88,.42,.53,0xc8e04a,0,1.02,0,g);box(.9,.06,.54,0xdddddd,0,1.12,0,g);box(.88,.1,.54,0x111111,0,.7,0,g)}
 if(kind==='crim'){box(.5,.08,.2,0xaaaaaa,0,.95,.3,g)}
 if(kind==='cit'&&Math.random()<.35){box(.5,.6,.2,[0x8a5a34,0x2a2a2a,0xc8402a][Math.random()*3|0],0,.85,-.35,g)}
 const head=new THREE.Mesh(new THREE.SphereGeometry(.38,14,10),mat(COL.skin));head.position.y=1.95;head.castShadow=true;g.add(head);
 if(kind==='pol'){box(.8,.18,.8,COL.cap,0,2.22,0,g);box(.5,.06,.3,0x111111,0,2.2,.42,g);box(.18,.18,.04,0xf5c518,0,2.3,.4,g);box(.2,.2,.04,0xf5c518,-.2,1.35,.26,g)}
 else if(kind==='crim'){box(.86,.12,.52,0x222222,0,1.15,0,g)}else{const hc=[0x2a1f18,0x5a3a20,0x111111,0x8a6a40][Math.random()*4|0];const h=new THREE.Mesh(new THREE.SphereGeometry(.4,12,8,0,Math.PI*2,0,Math.PI*.55),mat(hc));h.position.y=2.0;g.add(h)}
 g.userData={legL,legR,armL,armR,torso,ph:Math.random()*6};root.add(g);return g}
function car(par){const g=new THREE.Group();g.scale.set(1,1.15,.86);box(2.2,.7,4.2,0xffffff,0,.35,0,g);box(2.24,.12,4.24,COL.navy,0,.75,0,g);box(1.9,.7,2.2,0x1d2a55,0,1.05,-.2,g);box(1.92,.08,2.22,0xffffff,0,1.75,-.2,g);
 const bar=box(1.1,.22,.35,0x222222,0,1.83,-.2,g);const lr=box(.5,.2,.36,0xff2a2a,-.3,1.85,-.2,g),lb=box(.5,.2,.36,0x2a5aff,.3,1.85,-.2,g);
 for(const[x,z]of[[-1.05,1.3],[1.05,1.3],[-1.05,-1.3],[1.05,-1.3]])cyl(.42,.36,0x111111,x,.05,z,g).rotation.z=Math.PI/2;
 box(1.6,.2,.05,0xfff3b0,0,.55,2.11,g);g.userData={lr,lb};(par||root).add(g);return g}

function makeEnv(ren){try{const pm=new THREE.PMREMGenerator(ren),es=new THREE.Scene(),geo=new THREE.SphereGeometry(100,32,16),c=[],P=geo.attributes.position,top=new THREE.Color(0x6aa8e8),hor=new THREE.Color(0xe8f0f8),gnd=new THREE.Color(0x5a5e60),t=new THREE.Color();
 for(let i=0;i<P.count;i++){const y=P.getY(i)/100;if(y>0)t.copy(hor).lerp(top,Math.pow(y,.6));else t.copy(hor).lerp(gnd,Math.min(1,-y*4));c.push(t.r,t.g,t.b)}geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
 es.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));const sun=new THREE.Mesh(new THREE.SphereGeometry(6,12,8),new THREE.MeshBasicMaterial({color:0xffffff}));sun.material.color.multiplyScalar(18);sun.position.set(50,60,30);es.add(sun);
 const tex=pm.fromScene(es,.02).texture;pm.dispose();return tex}catch(e){return null}}
function buildStatic(){
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(220,220),TX.grass());gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;root.add(gr);
 {const rd=new THREE.Mesh(new THREE.BoxGeometry(220,.06,14),TX.road());rd.position.set(0,.03,24);rd.receiveShadow=true;root.add(rd)}for(let x=-8;x<=8;x+=1.6)box(1,.075,4,0xf8f8f8,x,0,19.6+2.2);for(let x=-100;x<100;x+=8)box(4,.07,.35,0xf5f0d0,x,0,24);{const wk=new THREE.Mesh(new THREE.BoxGeometry(220,.12,4),TX.walk());wk.position.set(0,.06,15.5);wk.receiveShadow=true;root.add(wk)}
 box(48,.25,26,0xd6d0c4,0,0,0);
 // outer walls (low cutaway)
 const W=COL.wall;box(17,1.6,.5,W,-14.5,0,-12.75);box(17,1.6,.5,W,14.5,0,-12.75);box(58,.25,20,0xd6d0c4,-5,0,-22);box(58,1.6,.5,W,-5,0,-31.75);box(.5,1.6,20,W,-34,0,-22);box(.5,1.6,7,W,23,0,-16);box(.5,1.6,9,W,23,0,-27.5);box(11,1.6,.5,W,-28.5,0,-12.75);box(.5,1.6,26,W,-23,0,0);box(.5,1.6,26,W,23,0,0);box(17,1.6,.5,W,-14.5,0,12.75);box(17,1.6,.5,W,14.5,0,12.75);
 // lobby + entrance
 box(10,.27,6,0xf2ead8,0,0,15.5-4.2);box(3,.6,1.2,0x8a5a34,0,.27,11.2);
 const sign=box(12,1.6,.4,COL.trim,0,1.6,12.9);const tx=label('POLICE','MUMU HQ','#5aa0ff');tx.position.set(0,3.6,13.2);tx.scale.set(8,2.5,1);root.add(tx);
 const FT={call:TX.tile('#dfe8f5','#cfdcee','c'),inv:TX.wood(),csi:TX.tile('#e8f6f0','#d4ece2','s'),arr:TX.tile('#b9bcc4','#aeb1b9','a'),cell:TX.tile('#d2d2d8','#c4c4cc','j'),intr:TX.tile('#ddd6ea','#cec6de','i')};
 for(const r of RL){const fl=new THREE.Mesh(new THREE.BoxGeometry(r.w-.4,.28,r.d-.4),FT[r.id]);fl.position.set(r.x,.14,r.z);fl.receiveShadow=true;root.add(fl);r.g=new THREE.Group();root.add(r.g);
  for(let k=0;k<2;k++){const pn=new THREE.Mesh(new THREE.BoxGeometry(2.4,.06,1),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff4d8,emissiveIntensity:.0}));pn.position.set(r.x-2.5+k*5,3.4,r.z);root.add(pn);(R.panels=R.panels||[]).push(pn)}
  box(r.w,1.2,.3,W,r.x,0,r.z-r.d/2);box(.3,1.2,r.d,W,r.x-r.w/2,0,r.z);}
 const XFT={chief:TX.wood(),meet:TX.wood(),admin:TX.tile('#e6e2d6','#dad5c8','x'),rest:TX.tile('#f0e6d6','#e4d8c4','r'),armory:TX.tile('#b4b8c0','#a8acb4','m'),safe:TX.tile('#dfe8f5','#cfdcee','c'),traf:TX.tile('#e2f2ec','#d4ece2','s'),youth:TX.tile('#f2e4ee','#e8d6e2','y'),civil:TX.tile('#eef0f2','#e2e6ea','v')};
 for(const r of XL){const fl=new THREE.Mesh(new THREE.BoxGeometry(r.w-.4,.28,r.d-.4),XFT[r.id]);fl.position.set(r.x,.14,r.z);fl.receiveShadow=true;root.add(fl);r.g=new THREE.Group();root.add(r.g);r.xr=1;
  const pn=new THREE.Mesh(new THREE.BoxGeometry(2.4,.06,1),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff4d8,emissiveIntensity:0}));pn.position.set(r.x,3.4,r.z);root.add(pn);(R.panels=R.panels||[]).push(pn);
  box(r.w*.36,1.2,.25,W,r.x-r.w*.32,0,r.z+r.d/2);box(r.w*.36,1.2,.25,W,r.x+r.w*.32,0,r.z+r.d/2);box(.25,1.2,r.d,W,r.x-r.w/2,0,r.z);furnishX(r)}
 for(const r of RL)wallDecor({x:r.x,z:r.z,w:r.w||12,d:r.d||10,id:r.id},null);
 for(const [x,z,w,rt] of [[-24,-31.5,4,0],[-12,-31.5,4,0],[0,-31.5,4,0],[12,-31.5,4,0],[-33.8,-26,3.5,Math.PI/2],[-33.8,-18,3.5,Math.PI/2],[22.8,-27,3,-Math.PI/2],[-23.2,6,3,Math.PI/2],[-23.2,-6,3,Math.PI/2],[23.2,6,3,-Math.PI/2],[23.2,-6,3,-Math.PI/2]])blinds(x,z,w,rt);
 // civil-affairs annex shell (glass front facing the yard) + parking lot
 {box(.5,1.6,14,W,-36,0,4);box(12.5,.25,14.4,0xd6d0c4,-30,0,4);box(12,1.6,.5,W,-30,0,-3.25);const gl=new THREE.Mesh(new THREE.BoxGeometry(4.6,1.4,.12),new THREE.MeshStandardMaterial({color:0x8ab8d8,metalness:.5,roughness:.08,transparent:true,opacity:.45}));gl.position.set(-33.4,.98,11.1);root.add(gl);const gl2=gl.clone();gl2.position.x=-26.6;root.add(gl2);
  box(.4,.03,3,0x2a2a2a,-30,.3,13.2);const sg=label('🎫 '+((api.XR.find(q=>q.id==='civil')||{}).n||''),'');sg.position.set(-30,2.6,11.6);sg.scale.set(4.6,1.4,1);root.add(sg)}
 {box(15,.2,24,0x3e4248,32,0,0);for(let k=0;k<7;k++){box(.12,.02,4.4,0xf0f0f0,25.6,.21,-10.5+k*3.6);box(.12,.02,4.4,0xf0f0f0,38.4,.21,-10.5+k*3.6)}for(let k=0;k<6;k++){box(4.4,.02,.12,0xf0f0f0,27.8,.21,-8.7+k*3.6);box(4.4,.02,.12,0xf0f0f0,36.2,.21,-8.7+k*3.6)}
  const pc=[0xf2f2f2,0x2a2a2e,0x8a8e96,0x1d3a6a,0x8a2020,0xf2f2f2,0x3a3a3a,0xb8bcc4];for(let k=0;k<9;k++){const side=k%2,slot=k>>1;if(k===8)break;const x=side?36.3:27.7,z=-10.5+slot*3.6+1.8;if(k<2){const c=car(root);c.position.set(x,.3,z);c.rotation.y=Math.PI/2*(side?-1:1)}else{const g=new THREE.Group();const cc=pc[k];box(4.2,.7,1.9,cc,0,.55,0,g);box(2.4,.62,1.7,cc,-.2,1.2,0,g);box(2.42,.46,1.72,0x1e2a3a,-.2,1.18,0,g);for(const wx of [-1.3,1.3])for(const wz of [-.85,.85]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.24,12),mat(0x111111));w.rotation.x=Math.PI/2;w.position.set(wx,.36,wz);g.add(w)}g.position.set(x,.22,z);g.rotation.y=side?Math.PI:0;g.scale.set(.86,1.15,1);mergeKids(g);root.add(g)}}
  const ps=label('🅿️','');ps.position.set(32,3,13);ps.scale.set(2,2,1);root.add(ps)}
 // corridor runner + water cooler + notice board
 {const cr=new THREE.Mesh(new THREE.BoxGeometry(44,.02,1.4),mat(0x7a2a2a));cr.position.set(0,.29,-12.1);root.add(cr);box(.5,1.3,.5,0xe8eef4,-23.2,.28,-13.4);cyl(.2,.35,0x8ac8ff,-23.2,1.58,-13.4);box(3,1.6,.08,0x8a6a4a,9,1,-13.1);for(let k=0;k<5;k++)box(.45,.55,.02,[0xffffff,0xffe066,0x9ad0ff][k%3],7.9+k*.55,1.4,-13.05)}
 // garage door to road
 box(6,.29,8,0x9a9ea8,-14,0,-6);
 // trees and lamp posts
 for(let i=0;i<10;i++){const x=-34+i*7.5,z=19.2;if(Math.abs(x)<4)continue;cyl(.25,1.4,0x7a5232,x,0,z);const c=new THREE.Mesh(new THREE.IcosahedronGeometry(1.3,0),mat(0x4f9a4a));c.position.set(x,2.4,z);c.castShadow=true;root.add(c)}
 for(const[x,z]of[[-42,-36],[30,-18],[-32,4],[32,4],[-30,30],[34,32]]){cyl(.3,1.6,0x7a5232,x,0,z);const c=new THREE.Mesh(new THREE.IcosahedronGeometry(1.8,0),mat(0x5aa856));c.position.set(x,2.8,z);c.castShadow=true;root.add(c)}
 for(let x=-40;x<=40;x+=20){cyl(.12,4.2,0x3a3f4a,x,0,17.6);box(1.2,.14,.3,0x3a3f4a,x+.5,4.2,17.6);const l=new THREE.PointLight(0xffd9a0,0,14,1.6);l.position.set(x+1,4,17.6);root.add(l);(R.lamps=R.lamps||[]).push(l)}
 // neighbour buildings for depth
 for(const[x,z,w,d,h,c,k]of[[-52,-8,14,18,7,'#d8c8b0',1],[54,-8,14,18,9,'#c8d0dc',2],[-46,40,16,12,5,'#e0d4c0',3],[0,44,24,10,8,'#d0c4d8',4],[46,40,14,12,6,'#c8dcd0',5],[-70,10,16,16,12,'#e4d8c8',6],[70,12,16,16,14,'#d4dce8',7]]){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),TX.facade(c,k));m.position.set(x,h/2,z);{const wc=document.createElement('canvas');wc.width=128;wc.height=128;const wg=wc.getContext('2d');for(let yy=6;yy<128;yy+=20)for(let xx=6;xx<128;xx+=18)if(Math.random()<.45){wg.fillStyle=Math.random()<.2?'rgba(170,210,255,.95)':'rgba(255,214,150,.95)';wg.fillRect(xx,yy,10,11)}const wt=new THREE.CanvasTexture(wc);wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(Math.max(1,w/9),Math.max(1,h/7));const wm=new THREE.Mesh(new THREE.BoxGeometry(w+.08,h-1,d+.08),new THREE.MeshBasicMaterial({map:wt,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));wm.position.set(x,h/2+.4,z);root.add(wm);(R.nwin=R.nwin||[]).push(wm)}m.castShadow=m.receiveShadow=true;root.add(m);box(w+.4,.4,d+.4,0x8a8f99,x,h,z);box(w*.3,1,d*.3,0xa0a4ac,x+w*.2,h+.4,z)}
 // outer windows on walls, plants, water cooler, flag
 for(let x=-20;x<=20;x+=5){if(Math.abs(x)<3)continue;const gl=new THREE.Mesh(new THREE.BoxGeometry(3,.9,.08),new THREE.MeshStandardMaterial({color:0x9ad0ff,roughness:.1,metalness:.3,transparent:true,opacity:.7}));gl.position.set(x,1.1,-12.95);root.add(gl)}
 for(const[x,z]of[[-4.5,10.5],[4.5,10.5],[-21.5,11],[21.5,11],[-21.5,-11],[21.5,-11]]){cyl(.45,.6,0xb8895a,x,.27,z);const c=new THREE.Mesh(new THREE.IcosahedronGeometry(.7,0),mat(0x3f8f4a));c.position.set(x,1.4,z);c.castShadow=true;root.add(c)}
 cyl(.08,7,0xdddddd,7,0,17.2);const fl=box(2.4,1.5,.05,0xffffff,8.25,5.2,17.2);box(.7,.7,.06,0xd03030,8,5.6,17.2);box(.7,.7,.06,0x2a50c0,8,5.0,17.2);R.flag=fl;
 box(3.2,.9,1.4,0x8a5a34,0,.27,9.4);box(3.2,.12,1.5,0xe8dcc0,0,1.17,9.4);{const rc=person('pol');rc.position.set(0,.27,8.3);rc.rotation.y=Math.PI;R.rc=rc}
 mergeKids(root,new Set([R.flag,...(R.panels||[])]));for(const r of XL)mergeKids(r.g);try{buildWelfare()}catch(e){console.error(e)}
}


// ---- office detail props: desk clutter, wall clock with live hands, frames, agency flag, whiteboard memos, window blinds
function deskClutter(g,x,z,k){const r=n=>((k*9301+n*49297)%233280)/233280;
 for(let i=0;i<1+(r(1)*3|0);i++)box(.42,.025,.3,0xf6f6f2,x-.5+r(2)*.15,1.05+i*.03,z+.12+r(3)*.05,g);
 if(r(4)<.8){cyl(.07,.16,[0xffffff,0xd84a4a,0x3a7ad8,0x2a2a2a][(r(5)*4)|0],x+.55,1.04,z+.15,g,10);const hd=new THREE.Mesh(new THREE.TorusGeometry(.04,.012,5,10),mat(0xffffff));hd.position.set(x+.63,1.12,z+.15);hd.rotation.y=Math.PI/2;g.add(hd)}
 if(r(6)<.6){box(.24,.06,.18,0x1a1a1a,x+.5,1.04,z-.15,g);box(.22,.05,.06,0x2a2a2a,x+.5,1.1,z-.2,g)}
 if(r(7)<.5){cyl(.04,.12,0x5a5a5a,x-.62,1.04,z-.2,g,8);for(let q=0;q<3;q++)cyl(.008,.12,[0xd83030,0x3050d8,0x111111][q],x-.62+(q-1)*.015,1.14,z-.2,g,4)}
 if(r(8)<.35){box(.14,.18,.02,0x8a6a4a,x-.3,1.13,z-.3,g);box(.11,.14,.01,0xb8d8f0,x-.3,1.13,z-.29,g)}
 if(r(9)<.3)box(.3,.02,.22,0xf2e8a0,x+.1,1.045,z+.25,g)}
function wallDecor(r,g){const x0=r.x,z0=r.z,bz=z0-r.d/2+.2,k=Math.abs((x0*7+z0*13)|0);
 // wall clock (hands updated every frame from the game clock)
 {const cx=x0+r.w/2-1.4,cy=2.3;const f=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.06,24),mat(0xffffff));f.rotation.x=Math.PI/2;f.position.set(cx,cy,bz);root.add(f);const rim=new THREE.Mesh(new THREE.TorusGeometry(.42,.04,6,24),mat(0x2a2a2a));rim.position.set(cx,cy,bz+.02);root.add(rim);
  for(let q=0;q<12;q++){const a=q/12*Math.PI*2;box(.03,.07,.01,0x222222,cx+Math.sin(a)*.34,cy+Math.cos(a)*.34-.035,bz+.04,root)}
  const hh=new THREE.Group(),mh=new THREE.Group();hh.position.set(cx,cy,bz+.05);mh.position.set(cx,cy,bz+.06);box(.04,.22,.01,0x111111,0,0,0,hh).position.y=.11;box(.025,.32,.01,0x111111,0,0,0,mh).position.y=.16;root.add(hh,mh);(R.clocks=R.clocks||[]).push([hh,mh])}
 // frames
 for(let q=0;q<2;q++){const fx=x0-r.w/2+1.4+q*1.3;box(.9,.66,.05,0x6a4a2a,fx,1.9,bz,root);box(.78,.54,.02,[0x8ab8e0,0xc8e0a0,0xe8c8a0,0xb0a0d8][(k+q)%4],fx,1.96,bz+.03,root)}
 // agency flag on a stand (blue field + emblem)
 if(['chief','meet','admin','safe'].includes(r.id)){const fx=x0-r.w/2+.7,fz=bz+.5;cyl(.03,2.1,0xd8c070,fx,.28,fz,root,6);const fl=new THREE.Mesh(new THREE.PlaneGeometry(.9,.6,6,1),new THREE.MeshStandardMaterial({color:0x1d3a8a,side:THREE.DoubleSide}));fl.position.set(fx+.46,2.05,fz);root.add(fl);const em=new THREE.Mesh(new THREE.CircleGeometry(.14,16),new THREE.MeshStandardMaterial({color:0xf0c030,side:THREE.DoubleSide}));em.position.set(fx+.46,2.05,fz+.01);root.add(em);(R.flags=R.flags||[]).push(fl)}
 // whiteboard with sticky memos in work rooms
 if(!['rest','armory','chief'].includes(r.id)){const wx=x0+(r.w>10?-1.2:0),wy=1.75;box(2.2,1.1,.05,0xf6f6f2,wx,wy-.55,bz,root);box(2.3,.06,.12,0x9aa0a8,wx,wy-.62,bz+.06,root);
  for(let q=0;q<7;q++){const nx=wx-.85+(q%4)*.55+((k+q)%3)*.05,ny=wy+.25-(q>>2)*.45;box(.3,.3,.01,[0xffe066,0xff9ab0,0x9ad8ff,0xa8f0a0][(k+q)%4],nx,ny-.15,bz+.04,root)}
  for(let q=0;q<3;q++)box(.7,.02,.01,[0x2a4ad8,0xd83030,0x111111][q],wx+.4,wy-.15-q*.18,bz+.04,root)}}
function blinds(x,z,w,rot){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;root.add(g);box(w,1.15,.06,0x8a9098,0,.42,0,g);for(let q=0;q<8;q++){const sl=box(w-.1,.04,.12,0xf0f0ea,0,.5+q*.13,.05,g);sl.rotation.x=.5}mergeKids(g)}
function furnishX(r){const g=r.g,x0=r.x,z0=r.z,S=r.seats=[],P=r.poi=[];
 const desk=(x,z,rot=0,mon=1)=>{box(1.6,.75,.9,0xb8895a,x,.28,z,g);deskClutter(g,x,z,(x*31+z*17)|0);if(mon){box(.9,.6,.08,0x1b2440,x,1.03,z-.25,g);{const sm=box(.82,.5,.02,0x5aa0ff,x,1.08,z-.2,g);sm.material=SCRM()}box(.5,.03,.18,0x222222,x,1.04,z+.1,g)}box(.55,.08,.55,0x2c3f86,x,.75,z+.8,g);box(.55,.6,.08,0x2c3f86,x,.83,z+1.05,g);cyl(.05,.45,0x333333,x,.28,z+.8,g,6);S.push({x,z:z+.82,ry:Math.PI,desk:1})};
 const cab=(x,z)=>{box(.6,1.4,.6,0x9aa0aa,x,.28,z,g);for(let k=0;k<3;k++)box(.5,.02,.02,0x333333,x,.6+k*.42,z+.31,g);P.push({x,z:z+.8,ry:Math.PI,act:'file'})};
 const plant=(x,z)=>{cyl(.3,.42,0xc8784a,x,.28,z,g,8);const pl=new THREE.Mesh(new THREE.IcosahedronGeometry(.46,1),mat(0x3f9a4a));pl.position.set(x,1.1,z);pl.castShadow=true;g.add(pl)};
 if(r.id==='chief'){box(2.6,.8,1.2,0x5a3a20,x0,.28,z0-1.6,g);box(.9,.6,.08,0x1b2440,x0+.6,1.08,z0-2,g);box(.7,1.1,.7,0x3a2a1a,x0,.28,z0-2.8,g);S.push({x:x0,z:z0-2.75,ry:0,desk:1,chief:1});box(2.4,.5,.9,0x2a2a2a,x0-3.8,.28,z0+1.8,g);box(2.4,.5,.25,0x2a2a2a,x0-3.8,.78,z0+2.3,g);box(1.4,.4,.8,0x7a5a3a,x0-3.8,.28,z0+.6,g);S.push({x:x0-4.5,z:z0+1.8,ry:Math.PI},{x:x0-3.1,z:z0+1.8,ry:Math.PI});
  cyl(.06,2.2,0xdddddd,x0+5.6,.28,z0-3.2,g);box(.9,.6,.04,0xffffff,x0+6.1,2,z0-3.2,g);box(.3,.3,.05,0xd03030,x0+6,2.1,z0-3.17,g);box(3,1.2,.1,0x6a4a2a,x0,1.1,z0-3.7,g);for(let k=0;k<4;k++)box(.5,.6,.05,0xd8c070,x0-1.1+k*.75,1.4,z0-3.62,g);plant(x0+5.8,z0+3);plant(x0-6,z0-3)}
 if(r.id==='meet'){box(6,.08,2.2,0x6a4a2a,x0,1,z0,g);box(5.6,.72,.3,0x5a3a20,x0,.28,z0,g);for(let i=0;i<4;i++)for(const sd of [-1,1]){const x=x0-2.25+i*1.5,z=z0+sd*1.6;box(.55,.08,.55,0x222a44,x,.75,z,g);box(.55,.6,.08,0x222a44,x,.83,z+sd*.26,g);S.push({x,z,ry:sd>0?Math.PI:0,meet:1})}
  box(4,2.2,.1,0xf4f4f0,x0,1.1,z0-3.7,g);box(3.6,1.6,.02,0x2a5aff,x0,1.3,z0-3.64,g);box(.8,.5,.6,0x333333,x0,1.25,z0+.2,g);plant(x0-6,z0+3);plant(x0+6,z0+3)}
 if(r.id==='admin'||r.id==='safe'||r.id==='traf'||r.id==='youth'){const nx=r.w>11?3:2,nz=r.d>10?4:2;let k=0;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){if(k++>=r.n+1)break;desk(x0-(nx-1)*1.4+i*2.8,z0-r.d/2+1.6+j*2.6)}
  for(let i=0;i<3;i++)cab(x0+r.w/2-.7,z0-r.d/2+1+i*.8);box(.9,.9,.7,0xe8e8ec,x0-r.w/2+.8,.28,z0-r.d/2+1,g);box(.7,.12,.5,0x333333,x0-r.w/2+.8,1.18,z0-r.d/2+1,g);P.push({x:x0-r.w/2+.8,z:z0-r.d/2+1.8,ry:Math.PI,act:'print'});
  if(r.id==='traf'){box(3,1.6,.08,0x1b2440,x0,1.2,z0-r.d/2+.2,g);for(let k=0;k<6;k++)box(.4,.25,.02,[0x3cf07a,0xffcc33,0xff4040][k%3],x0-1+k*.4,1.6,z0-r.d/2+.25,g);for(let k=0;k<4;k++){const c=cyl(.22,.7,0xff6a1a,x0+r.w/2-1+(k%2)*.5,.28,z0+r.d/2-1-(k>>1)*.5,g,8);box(.5,.06,.5,0x111111,c.position.x,.28,c.position.z,g)}}
  if(r.id==='youth'){box(2.2,.45,.8,0xd890b0,x0,.28,z0+r.d/2-2,g);box(2.2,.5,.2,0xd890b0,x0,.73,z0+r.d/2-1.65,g);box(1,.3,.6,0xffe066,x0,.28,z0+r.d/2-3.2,g)}
  if(r.id==='safe'){box(2.4,1.8,.08,0xf2efe6,x0,1,z0-r.d/2+.2,g);for(let k=0;k<5;k++)box(.4,.4,.02,0xffe066,x0-.9+k*.45,1.4+(k%2)*.4,z0-r.d/2+.25,g)}
  plant(x0-r.w/2+.7,z0+r.d/2-.8)}
 if(r.id==='rest'){box(2.4,.45,.9,0x3a6a8a,x0-3,.28,z0+1.8,g);box(2.4,.5,.25,0x3a6a8a,x0-3,.73,z0+2.25,g);box(1.4,.4,.8,0xb8895a,x0-3,.28,z0+.5,g);S.push({x:x0-3.6,z:z0+1.8,ry:Math.PI,sofa:1},{x:x0-2.4,z:z0+1.8,ry:Math.PI,sofa:1});
  box(3.6,.9,.6,0xe8e4dc,x0+2.6,.28,z0-3.4,g);box(.5,.6,.45,0x2a2a2a,x0+1.6,1.18,z0-3.4,g);box(.7,1.6,.6,0xf0f0f0,x0+4.6,.28,z0-3.4,g);box(.6,.5,.4,0xd0d0d0,x0+3.2,1.18,z0-3.4,g);P.push({x:x0+1.6,z:z0-2.6,ry:Math.PI,act:'coffee'},{x:x0+3.6,z:z0-2.6,ry:Math.PI,act:'coffee'});
  cyl(.5,.05,0xb8895a,x0+2.6,1,z0+1,g,16);cyl(.06,.72,0x333333,x0+2.6,.28,z0+1,g);for(const a of [0,2.1,4.2]){S.push({x:x0+2.6+Math.cos(a)*1,z:z0+1+Math.sin(a)*1,ry:-a-Math.PI/2+Math.PI,cafe:1});box(.45,.45,.45,0xc8402a,x0+2.6+Math.cos(a)*1,.28,z0+1+Math.sin(a)*1,g)}
  box(1.2,.75,.05,0x111111,x0-3,1.6,z0+2.45,g);{const tv=new THREE.Mesh(new THREE.BoxGeometry(1.1,.65,.02),new THREE.MeshStandardMaterial({color:0x223355,emissive:0x5588ff,emissiveIntensity:.8}));tv.position.set(x0-3,1.6,z0+2.42);root.add(tv);(R.tvs=R.tvs||[]).push(tv)}plant(x0+5,z0+3)}
 if(r.id==='civil'){for(let k=0;k<2;k++){const x=x0-3+k*6;box(4.4,1,.7,0xe8e4dc,x,.28,z0-4.6,g);box(4.4,.06,.9,0xb8895a,x,1.28,z0-4.5,g);box(.7,.5,.06,0x1b2440,x,1.6,z0-4.75,g);box(.5,.3,.02,0xff3030,x,2.2,z0-5.2,g);S.push({x,z:z0-5.4,ry:0,desk:1});P.push({x,z:z0-3.7,ry:Math.PI,act:'counter',ix:k})}
  box(.6,1.3,.5,0xd8dce2,x0+4.8,.28,z0+4.2,g);box(.4,.3,.04,0x5aa0ff,x0+4.8,1.3,z0+4.46,g);P.push({x:x0+4.8,z:z0+5,ry:Math.PI,act:'ticket'});
  r.wait=[];for(let j=0;j<3;j++)for(let i=0;i<5;i++){const x=x0-3.6+i*1.5,z=z0-.6+j*1.7;box(.55,.08,.55,0x3a6aa8,x,.62,z,g);box(.55,.5,.08,0x3a6aa8,x,.66,z+.26,g);box(.08,.62,.08,0x888888,x,.28,z,g);r.wait.push({x,z,ry:Math.PI})}
  box(1.6,1,.06,0x111111,x0,2.2,z0-6.7,g);box(1.4,.6,.02,0x1a3a1a,x0,2.2,z0-6.66,g);plant(x0-5.3,z0+5.6);plant(x0+5.3,z0-5.6)}
 if(r.id==='armory'){for(let k=0;k<3;k++){box(.5,2,1.6,0x4a4e56,x0-3.2,.28,z0-2.2+k*1.9,g);for(let q=0;q<4;q++)box(.08,1,.1,0x1a1a1a,x0-2.9,1.1,z0-2.8+k*1.9+q*.35,g)}box(2.2,.9,.8,0x6a6e76,x0+1.5,.28,z0-3.2,g);box(1.8,.06,.6,0x2a2a2a,x0+1.5,1.18,z0-3.2,g);P.push({x:x0+1.5,z:z0-2.3,ry:Math.PI,act:'gun'});box(.8,1.8,.6,0x2a2a2a,x0+3.2,.28,z0+2.8,g);box(.1,.1,.02,0x3cf07a,x0+3,1.6,z0+3.11,g)}
 wallDecor(r,g);
 const lab=label(`${(api.XR.find(q=>q.id===r.id)||{}).e||''} ${(api.XR.find(q=>q.id===r.id)||{}).n||r.id}`,'');lab.position.set(x0,4,z0);lab.scale.set(5.4,1.7,1);root.add(lab);
 r.workers=[];const roles={chief:'chief',meet:'det',admin:'cyber',rest:'patrol',safe:'patrol',traf:'traffic',armory:'swat',youth:'desk',civil:'desk'};
 for(let i=0;i<r.n;i++){const p=person('pol',null,roles[r.id]);p.position.set(x0+(Math.random()-.5)*(r.w-3),.28,z0+(Math.random()-.5)*(r.d-3));p.userData.home=r;p.userData.wait=Math.random()*3;p.userData.wk=1;r.workers.push(p);agents.push(p)}}
let SCR=null;const SCRM=()=>SCR||(SCR=new THREE.MeshStandardMaterial({color:0x4a8ae0,emissive:0x5aa8ff,emissiveIntensity:.4,roughness:.2}));
const XPOI=()=>XL.flatMap(r=>(r.poi||[]).map(q=>({...q,r})));
function setPose(p,kind,tt){const u=p.userData;if(!u.legL)return;const k=u.legL.userData.k,kr=u.legR.userData.k,el=u.armL.userData.e,er=u.armR.userData.e;
 if(kind==='sit'){u.legL.rotation.x=u.legR.rotation.x=-1.45;if(k){k.rotation.x=kr.rotation.x=1.45}p.position.y=.1;u.armL.rotation.x=u.armR.rotation.x=-.55+(u.typing?Math.sin(tt*14)*.05:0);if(el){el.rotation.x=-.9+(u.typing?Math.sin(tt*16+1)*.08:0);er.rotation.x=-.9+(u.typing?Math.sin(tt*15)*.08:0)}}
 else if(kind==='use'){u.legL.rotation.x=u.legR.rotation.x=0;if(k)k.rotation.x=kr.rotation.x=0;p.position.y=.28;u.armL.rotation.x=-.7+Math.sin(tt*3)*.15;u.armR.rotation.x=-.9+Math.sin(tt*3.3)*.18;if(el){el.rotation.x=-.6;er.rotation.x=-.8}}
 else if(kind==='talk'){u.legL.rotation.x=u.legR.rotation.x=0;if(k)k.rotation.x=kr.rotation.x=0;p.position.y=.28;u.armR.rotation.x=-.4+Math.sin(tt*4)*.35;u.armL.rotation.x=0;if(er)er.rotation.x=-.9}
 else{p.position.y=.28}}
// autonomous work cycle: seat (work/typing) -> walk to POI (file, print, coffee, gun) or colleague -> back

// daily routine from game clock (real clock when real-time mode is on): roll call, lunch, evening shift change, night shift
function sched(){const S=api.S&&api.S();const m=S?S.min%1440:600;return m>=530&&m<550?'roll':m>=720&&m<780?'lunch':(m>=1320||m<360)?'night':'day'}
let SLOT=0;
function schedStep(p,dt,md){const u=p.userData,h=(u.hh??=(Math.random()*1000)|0);
 if(md!==u.md){const was=u.md;u.md=md;if(u.seat){u.seat.busy=0;u.seat=null}u.tgt=null;u.st=null;u.wait=0;u.typing=0;setPose(p,'stand');wfRelease(p);if(was==='lunch'&&u.out){p.visible=true;p.position.set(1.5,.28,23);u.out=0}if(was==='night'&&u.off){p.visible=true;u.off=0}u.slot=null}
 if(md==='night'&&h%100<45&&u.home&&u.home.id!=='call'){if(!u.off){u.off=1;p.visible=false}return true}
 if(md==='roll'){if(u.slot==null){u.slot=SLOT++;}const k=u.slot%48,row=k/12|0,col=k%12;const tx=-7.7+col*1.4,tz=16.2+row*1.4;if(walk(p,tx,tz,4.2,dt)){p.rotation.y=Math.PI;setPose(p,'stand')}return true}
 if(md==='day'&&u.home&&u.home.id!=='call'&&wfBreak(p,dt))return true;
 if(md==='lunch'){if(h%100>=15&&h%100<55&&R.wf&&p.visible&&!u.out)return wfLunch(p,dt);if(h%100<15){if(u.out)return true;if(!u.tgt)u.tgt=[1.5,15];if(walk(p,u.tgt[0],u.tgt[1],2.6,dt)){if(u.tgt[1]<20)u.tgt=[1.5,24];else{u.out=1;p.visible=false}}return true}
  if(!u.seat&&!u.st){const seats=XL.filter(r=>r.id==='rest'||r.id==='meet').flatMap(r=>r.seats||[]).filter(s=>!s.busy);if(seats.length){const st=seats[h%seats.length];st.busy=1;u.seat=st;u.tgt=[st.x,st.z]}}
  if(u.seat&&u.tgt){if(walk(p,u.tgt[0],u.tgt[1],2.4,dt)){u.tgt=null;u.st='sit';u.wait=999;p.rotation.y=u.seat.ry;p.position.x=u.seat.x;p.position.z=u.seat.z}return true}
  if(u.st==='sit'){u.tt=(u.tt||0)+dt;setPose(p,'sit',u.tt);u.armR.rotation.x=-.9+Math.sin(u.tt*2.2)*.35;return true}}
 return false}
function workStep(p,dt){const u=p.userData,r=u.home;u.tt=(u.tt||0)+dt;if(!window.JOS&&schedStep(p,dt,sched()))return;
 if(u.st==='sit'||u.st==='use'||u.st==='talk'){u.wait-=dt;setPose(p,u.st,u.tt);if(u.st==='sit'&&!window.JOS&&sched()==='night'){if(!u.yawn&&Math.random()<dt*.04)u.yawn=2.2;if(u.yawn>0){u.yawn-=dt;u.armL.rotation.x=u.armR.rotation.x=-2.9;if(u.yawn<=0)u.yawn=0}}if(u.wait<=0){if(u.seat){u.seat.busy=0;u.seat=null}u.typing=0;setPose(p,'stand');u.st=null}return}
 if(!u.tgt){const seats=(r.seats||[]).filter(s=>!s.busy),pois=Math.random()<.35?XPOI():(r.poi||[]),roll=Math.random();
  if(seats.length&&roll<.55){const s=seats[Math.random()*seats.length|0];s.busy=1;u.seat=s;u.tgt=[s.x,s.z];u.next={st:'sit',ry:s.ry,w:6+Math.random()*12,typing:!!s.desk}}
  else if(pois.length&&roll<.85){const q=pois[Math.random()*pois.length|0];u.tgt=[q.x,q.z];u.next={st:'use',ry:q.ry,w:2.5+Math.random()*4,act:q.act}}
  else{const o=agents.filter(a=>a!==p&&a.userData.home&&!a.userData.cit)[Math.random()*agents.length|0];if(o){u.tgt=[o.position.x+.9,o.position.z+.4];u.next={st:'talk',ry:null,face:o,w:2+Math.random()*3}}else{u.tgt=[r.x+(Math.random()-.5)*(r.w-3),r.z+(Math.random()-.5)*(r.d-3)];u.next={st:'talk',w:1.5}}}}
 if(walk(p,u.tgt[0],u.tgt[1],2.4,dt)){const n=u.next;u.tgt=null;u.st=n.st;u.wait=n.w;u.typing=n.typing;if(n.ry!=null)p.rotation.y=n.ry;else if(n.face)p.rotation.y=Math.atan2(n.face.position.x-p.position.x,n.face.position.z-p.position.z);if(u.seat){p.position.x=u.seat.x;p.position.z=u.seat.z}}}
function furnish(r,lv,w){r.g.clear();const g=r.g,x0=r.x,z0=r.z,n=Math.min(8,Math.max(1,w));
 r.seats=[];r.poi=[];const desk=(x,z,mon)=>{box(1.6,.75,.9,0xb8895a,x,.28,z,g);deskClutter(g,x,z,(x*31+z*17)|0);if(mon){box(.9,.6,.08,0x1b2440,x,1.03,z-.25,g);{const sm=box(.82,.5,.02,0x5aa0ff,x,1.08,z-.2,g);sm.material=SCRM()}box(.5,.03,.18,0x222222,x,1.04,z+.1,g)}box(.55,.08,.55,0x2c3f86,x,.75,z+.8,g);box(.55,.6,.08,0x2c3f86,x,.83,z+1.05,g);r.seats.push({x,z:z+.82,ry:Math.PI,desk:1})};
 if(r.id==='call'){for(let i=0;i<n;i++)desk(x0-4+(i%4)*2.6,z0-2.2+(i>>2)*3.2,1);box(5,2,.2,0x1b2440,x0,1.2,z0-4.6,g);box(4.6,1.6,.05,0x2a5aff,x0,1.4,z0-4.5,g)}
 if(r.id==='inv'){for(let i=0;i<n;i++)desk(x0-4+(i%4)*2.6,z0-1.6+(i>>2)*3.2,i%2===0);const bd=box(4,2.2,.15,0xf2efe6,x0,1.1,z0-4.6,g);for(let k=0;k<6;k++)box(.5,.4,.04,0xffe066,x0-1.6+k*.65,1.5+(k%2)*.7,z0-4.5,g);box(3.4,.04,.04,0xff3030,x0,2.1,z0-4.48,g)}
 if(r.id==='csi'){for(let i=0;i<n;i++){const x=x0-4+(i%4)*2.6,z=z0-1.8+(i>>2)*3.2;box(1.8,.9,.9,0xe8edf2,x,.28,z,g);cyl(.12,.4,0x4ad8a0,x-.4,1.18,z,g);cyl(.1,.5,0xd04ad8,x+.3,1.18,z,g)}box(1.2,2.2,1,0xc8d0d8,x0+4.6,.28,z0-3.8,g)}
 if(r.id==='arr'){const nb=Math.min(3,1+Math.floor(lv/2));for(let i=0;i<=nb;i++)box(.12,.02,4.6,0xffffff,x0-4.2+i*3,.3,z0,g);for(let i=0;i<nb;i++){const c=car(g);c.position.set(x0-2.7+i*3,.3,z0+.2);c.rotation.y=Math.PI;c.userData.parked=1}box(1.4,1.6,.8,0x8a8f99,x0+4.6,.28,z0-4,g);box(1.4,2.2,.6,0x2a3a5a,x0+4.6,.28,z0-2.6,g);for(let k=0;k<3;k++)box(.2,.9,.12,0x222222,x0+4.2+k*.35,1.2,z0-2.25,g)}
 if(r.id==='cell'){const cells=Math.min(4,1+Math.floor((lv+w)/3));for(let i=0;i<cells;i++){const x=x0-4.5+i*3;box(.1,1.6,3,0x8a8f99,x-1.4,.28,z0-3,g);for(let k=0;k<7;k++)cyl(.04,1.6,0x6a6f7a,x-1.2+k*.4,.28,z0-1.5,g,6);box(1.2,.35,.6,0x8a6a4a,x,.28,z0-4,g)}}
 if(r.id==='intr'){box(2,.75,1.1,0x6a6f7a,x0,.28,z0-1,g);box(.6,.5,.6,0x2c3f86,x0,.28,z0-2.1,g);box(.6,.5,.6,0x555555,x0,.28,z0+.1,g);const gl=new THREE.Mesh(new THREE.BoxGeometry(5,1.6,.1),new THREE.MeshStandardMaterial({color:0x6ab0ff,transparent:true,opacity:.35}));gl.position.set(x0,1.1,z0+3);g.add(gl);const lamp=new THREE.PointLight(0xfff0c0,6,8,1.5);lamp.position.set(x0,3,z0-1);g.add(lamp)}
 // shared props: wall clock, plants, extras
 {const ck=cyl(.45,.08,0xffffff,x0+r.w/2-1.5,2.2,z0-r.d/2+.25,g,16);ck.rotation.x=Math.PI/2;box(.06,.32,.04,0x111111,x0+r.w/2-1.5,2.25,z0-r.d/2+.32,g);
  for(const [dx,dz] of [[-r.w/2+.8,-r.d/2+.8],[r.w/2-.8,r.d/2-.9]]){cyl(.32,.45,0xc8784a,x0+dx,.28,z0+dz,g,8);const pl=new THREE.Mesh(new THREE.IcosahedronGeometry(.48,0),mat(0x3f9a4a));pl.position.set(x0+dx,1.15,z0+dz);pl.castShadow=true;g.add(pl)}
  if(r.id==='call'){box(.7,1.4,.6,0x3a3f4a,x0+r.w/2-1,.28,z0+r.d/2-1.4,g);box(.5,.3,.05,0xff3030,x0+r.w/2-1,1.3,z0+r.d/2-1.08,g)}
  if(r.id==='csi'){box(1.2,2,1,0xf2f4f8,x0-4.6,.28,z0-3.8,g);box(1,.1,.05,0x4ad8a0,x0-4.6,1.8,z0-3.28,g)}
  if(r.id==='cell'){box(3,.45,.7,0x8a6a4a,x0,.28,z0+3.6,g)}
  if(r.id==='intr'){box(.3,1.8,.3,0x222222,x0-4.5,.28,z0-3.5,g);const cam=box(.5,.3,.4,0x111111,x0-4.5,2.1,z0-3.5,g);box(.12,.12,.12,0xff2020,x0-4.5,2.25,z0-3.28,g)}}
 const q=api.ops().st[r.id];if(q.bu&&Date.now()<q.bu){for(let k=0;k<4;k++){cyl(.25,.8,0xff7a1a,x0-4+k*2.6,.28,z0+3.8,g,8)}box(r.w-1,.12,.12,0xffd23a,x0,1.6,z0+4.3,g)}
 const d=api.OSTG.find(s=>s.id===r.id);if(r.lab)root.remove(r.lab);r.lab=label(`${d.e} ${d.n}`,`Lv.${q.lv} · ${api.rate(r.id)}/h`);r.lab.position.set(x0,4.4,z0);root.add(r.lab);
 r.workers=r.workers||[];while(r.workers.length<n){const p=person('pol',null,{call:'desk',inv:'det',csi:'forensic',arr:'patrol',cell:'patrol',intr:'det'}[r.id]);p.position.set(x0+(Math.random()-.5)*8,.28,z0+(Math.random()-.5)*6);p.userData.home=r;p.userData.tgt=null;p.userData.wait=Math.random()*3;r.workers.push(p);agents.push(p)}
 while(r.workers.length>n){const p=r.workers.pop();root.remove(p);agents.splice(agents.indexOf(p),1)}mergeKids(r.g)}
const prevS={};let lastBoss=-1;const sparks=[];
function burst(x,z,colr,n=26,txt){for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.22,.22,.22),new THREE.MeshBasicMaterial({color:colr||[0xffd23a,0xffffff,0x5aa0ff,0xff5a8a][i%4]}));m.position.set(x,1,z);root.add(m);const a=Math.random()*6.28,v=3+Math.random()*4;sparks.push({m,vx:Math.cos(a)*v*.5,vy:4+Math.random()*5,vz:Math.sin(a)*v*.5,t:0})}
 const rg=new THREE.Mesh(new THREE.RingGeometry(.5,1,32),new THREE.MeshBasicMaterial({color:colr||0xffd23a,transparent:true,opacity:.9,side:THREE.DoubleSide}));rg.rotation.x=-Math.PI/2;rg.position.set(x,.35,z);root.add(rg);sparks.push({m:rg,ring:1,t:0});if(txt)coin(x,z,txt)}
function refresh(force){const o=api.ops(),key=JSON.stringify(o.st)+'|'+o.dist;if(!force&&key===lastLv)return;lastLv=key;for(const r of RL){const q=o.st[r.id],p=prevS[r.id];furnish(r,q.lv,q.w);if(p&&!force){if(q.lv>p.lv)burst(r.x,r.z,null,40,'LV UP!');else if(q.w>p.w)burst(r.x,r.z,0x8ff0b0,14,'+1');else if(q.bu&&!p.bu)burst(r.x,r.z,0xff9a2a,10,'🏗')}prevS[r.id]={lv:q.lv,w:q.w,bu:q.bu}}}
function bossShow(n){const B=person('crim');B.userData.legL.material=mat(0x111111);B.userData.torso.material=mat(0x151515);B.position.set(-14,.28,-6);const tie=box(.16,.6,.05,0xd02020,0,1.15,.27,B);const lab=label('🚨 BOSS','#'+n,'#ff3a3a');lab.position.set(0,4.2,0);B.add(lab);B.userData.crim=1;B.userData.boss=1;const cr=room('cell');B.userData.path=[[-14,0],[-6,0],[cr.x,cr.z-1.5]];B.userData.pi=0;agents.push(B);burst(-14,-6,0xff3a3a,60);
 for(let k=0;k<2;k++){const e=person('pol');e.position.set(-15+k*2,.28,-5);e.userData.crim=1;e.userData.path=[[-15+k*2,0],[-7+k*2,0],[cr.x-1+k*2,cr.z-1],[cr.x-1+k*2,cr.z+2],[0,11.8],[room('call').x,room('call').z]];e.userData.pi=0;agents.push(e)}
 setTimeout(()=>{burst(room('cell').x,room('cell').z,null,70,'🎉')},5200)}
let dog=null;function mkDog(){const g=new THREE.Group(),w=mat(0xf6f6f2),k=mat(0x2a2a2a);const b=box(.7,.55,1.1,0xf6f6f2,0,.3,0,g),h=box(.7,.6,.6,0xf6f6f2,0,.65,.65,g);box(.16,.3,.14,0x2a2a2a,-.25,1.2,.6,g);box(.16,.3,.14,0x2a2a2a,.25,1.2,.6,g);box(.14,.12,.08,0x111111,0,.85,.98,g);box(.74,.12,.12,0x2a5aff,0,.8,.38,g);
 const tl=box(.12,.12,.45,0xf6f6f2,0,.7,-.7,g);tl.rotation.x=.6;for(const p of [-.22,.22])for(const q of [-.35,.35])box(.16,.3,.16,0xf6f6f2,p,0,q,g);g.userData={tl,tgt:null,w:0};root.add(g);return g}
function walk(p,tx,tz,sp,dt){const dx=tx-p.position.x,dz=tz-p.position.z,d=Math.hypot(dx,dz);const u=p.userData;if(d<.15){u.legL.rotation.x=u.legR.rotation.x=0;if(u.legL.userData.k)u.legL.userData.k.rotation.x=u.legR.userData.k.rotation.x=0;if(u.armL)u.armL.rotation.x=u.armR.rotation.x=0;return true}
 const s=Math.min(d,sp*dt);p.position.x+=dx/d*s;p.position.z+=dz/d*s;p.rotation.y=Math.atan2(dx,dz);u.ph+=dt*sp*2.2;const a=Math.sin(u.ph)*.6;u.legL.rotation.x=a;u.legR.rotation.x=-a;if(u.armL){u.armL.rotation.x=-a*.8;u.armR.rotation.x=a*.8}if(u.legL.userData.k){u.legL.userData.k.rotation.x=.08+Math.max(0,a)*1.3;u.legR.userData.k.rotation.x=.08+Math.max(0,-a)*1.3;u.armL.userData.e.rotation.x=-.18-Math.max(0,a)*.7;u.armR.userData.e.rotation.x=-.18-Math.max(0,-a)*.7}u.torso.position.y=(u.tb||.7)+Math.abs(Math.sin(u.ph))*.05;return false}
const room=id=>RL.find(r=>r.id===id);

// civil-affairs visitors: road -> annex door -> ticket -> waiting seat -> counter -> leave
let visT=2;function visRate(){const m=((api.S&&api.S())||{min:600}).min%1440;return m<540||m>=1080?0:(m>=720&&m<780)?.4:1}
function spawnVisitor(){const r=XL.find(q=>q.id==='civil');if(!r||!r.wait)return;const cols=[0xe05a5a,0x5aa0e0,0x7ad05a,0xe0c05a,0xb05ad0,0x5ad0c0,0xf08a3a,0x2a2a2a,0xf2f2f2];const p=person('cit',cols[Math.random()*cols.length|0]);const sx=Math.random()<.5?-48:10;p.position.set(sx,.12,23);p.userData.vis={st:0,r};p.userData.cit=1;agents.push(p)}
function visStep(p,dt){const u=p.userData,v=u.vis,r=v.r;u.tt=(u.tt||0)+dt;const go=(x,z,sp=2.2)=>walk(p,x,z,sp,dt);
 switch(v.st){case 0:if(go(-30,15))v.st=1;break;case 1:if(go(-30,10.4))v.st=2;break;
  case 2:{const t=r.poi.find(q=>q.act==='ticket');if(go(t.x,t.z)){p.rotation.y=Math.PI;v.w=1.5;v.st=3}break}
  case 3:setPose(p,'use',u.tt);if((v.w-=dt)<=0){setPose(p,'stand');const s=r.wait.filter(q=>!q.busy);if(s.length){v.seat=s[Math.random()*s.length|0];v.seat.busy=1;v.st=4}else{v.st=6}}break;
  case 4:if(go(v.seat.x,v.seat.z)){p.position.x=v.seat.x;p.position.z=v.seat.z;p.rotation.y=Math.PI;v.w=5+Math.random()*9;v.st=5}break;
  case 5:setPose(p,'sit',u.tt);if(Math.random()<dt*.2)u.armR.rotation.x=-1.2;if((v.w-=dt)<=0){setPose(p,'stand');v.seat.busy=0;v.st=6}break;
  case 6:{const c=r.poi.filter(q=>q.act==='counter');v.c=v.c||c[Math.random()*c.length|0];if(go(v.c.x,v.c.z)){p.rotation.y=Math.PI;v.w=3+Math.random()*4;v.st=7}break}
  case 7:setPose(p,'talk',u.tt);if((v.w-=dt)<=0){setPose(p,'stand');v.st=8}break;
  case 8:if(go(-30,10.4))v.st=9;break;case 9:if(go(-30,16))v.st=10;break;
  case 10:if(go(p.position.x<-20?-50:12,23)){root.remove(p);agents.splice(agents.indexOf(p),1);return}break}}
function spawnCitizen(){const cols=[0xe05a5a,0x5aa0e0,0x7ad05a,0xe0c05a,0xb05ad0,0x5ad0c0,0xf08a3a];const p=person('cit',cols[Math.random()*cols.length|0]);p.position.set(-40+Math.random()*80,.12,15.5);p.userData.path=[[0,15],[0,11.2],[0,10.6],[room('call').x+3,room('call').z+3.5],[0,11.8],[0,15],[Math.random()<.5?-45:45,15.5]];p.userData.pi=0;p.userData.cit=1;agents.push(p)}
function spawnCarRun(){const c=car();c.position.set(-14,.3,-6);c.rotation.y=0;c.userData.st='out';c.userData.path=[[-14,4],[-14,22],[50,22]];c.userData.pi=0;cars.push(c)}
function coin(x,z,txt){const c=document.createElement('canvas');c.width=256;c.height=96;const g=c.getContext('2d');g.font='bold 60px "Do Hyeon",sans-serif';g.textAlign='center';g.lineWidth=8;g.strokeStyle='#6a4a00';g.strokeText(txt,128,70);g.fillStyle='#ffe066';g.fillText(txt,128,70);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true}));s.scale.set(3.6,1.35,1);s.position.set(x,3,z);s.renderOrder=11;root.add(s);pops.push({s,t:0})}

// weather in the HQ view (follows game weather; real weather when real-time mode is on)
let WX=null,SHF=0;function wxInit(){const N=900,P=new Float32Array(N*6);for(let i=0;i<N;i++){const x=-60+Math.random()*120,y=Math.random()*40,z=-45+Math.random()*80;P.set([x,y,z,x-.15,y-1.4,z],i*6)}
 const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(P,3));const rain=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0xaac4e0,transparent:true,opacity:.55}));rain.frustumCulled=false;rain.visible=false;scene.add(rain);
 const M=1400,Q=new Float32Array(M*3);for(let i=0;i<M;i++)Q.set([-60+Math.random()*120,Math.random()*40,-45+Math.random()*80],i*3);const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(Q,3));
 const snow=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.35,transparent:true,opacity:.9,depthWrite:false}));snow.frustumCulled=false;snow.visible=false;scene.add(snow);
 const cover=new THREE.Mesh(new THREE.PlaneGeometry(170,130),new THREE.MeshStandardMaterial({color:0xf4f8fc,roughness:.9,transparent:true,opacity:0,depthWrite:false}));cover.rotation.x=-Math.PI/2;cover.position.set(0,.06,-5);cover.renderOrder=1;scene.add(cover);
 WX={rain,snow,cover,snowAmt:0,wet:0,flash:0}}
function wxStep(dt,night){if(!WX)wxInit();const S=api.S()||{},w=((window.REAL&&REAL.on&&REAL.on()&&REAL.ok&&REAL.wx)||S.weather||'')+'';
 const rain=/비|폭우|뇌우|rain|storm|thunder|shower/i.test(w),snow=/눈|폭설|snow/i.test(w),fog=/안개|fog/i.test(w),heavy=/폭우|폭설|뇌우|storm|heavy/i.test(w),thunder=/뇌우|thunder/i.test(w);
 WX.rain.visible=rain;WX.snow.visible=snow;
 if(rain){const P=WX.rain.geometry.attributes.position,a=P.array,sp=(heavy?70:50)*dt;for(let i=0;i<a.length;i+=6){a[i+1]-=sp;a[i+4]-=sp;if(a[i+4]<0){const y=36+Math.random()*6;a[i+1]=y;a[i+4]=y-1.4}}P.needsUpdate=true;WX.rain.material.opacity=heavy?.7:.45}
 if(snow){const P=WX.snow.geometry.attributes.position,a=P.array;for(let i=0;i<a.length;i+=3){a[i+1]-=(heavy?7:4)*dt;a[i]+=Math.sin(t*.8+i)*dt*.6;if(a[i+1]<0)a[i+1]=38+Math.random()*4}P.needsUpdate=true}
 WX.snowAmt+=((snow?1:(WX.snowAmt>.02&&/겨울|winter/i.test(String((window.SEAI?['봄','여름','가을','겨울'][window.SEAI()]:''))) ?WX.snowAmt:0))-WX.snowAmt)*Math.min(1,dt*.05);WX.cover.material.opacity=WX.snowAmt*.62;WX.cover.visible=WX.snowAmt>.01;
 WX.wet+=((rain?1:0)-WX.wet)*Math.min(1,dt*.2);
 const dim=rain||snow?(heavy?.45:.62):fog?.7:1;R.sun.intensity*=dim;R.hemi.intensity*=(.75+.25*dim);
 if(thunder){WX.flash-=dt;if(WX.flash<-3-Math.random()*8){WX.flash=.18}if(WX.flash>0){R.hemi.intensity+=3.5;scene.background.setRGB(.85,.88,.95)}}
 const fn=fog?30:heavy?50:rain||snow?70:90,ff=fog?95:heavy?130:rain||snow?160:190;scene.fog.near+=(fn-scene.fog.near)*Math.min(1,dt);scene.fog.far+=(ff-scene.fog.far)*Math.min(1,dt);
 if(dim<1){const c=scene.background;c.lerp(new THREE.Color(night>.5?0x1a1e26:0x8a96a4),.5*(1-dim)*2>1?1:(1-dim)*2*.5)}scene.fog.color.copy(scene.background);
 for(const p of agents){const u=p.userData;if(!(u.cit||u.vis))continue;if(rain&&!u.umb){const ug=new THREE.Group(),cl=[0xeef3f6,0x1a1a1e,0x1d2a55,0xc03a4a,0xe8b020][Math.random()*5|0];const cn=new THREE.Mesh(new THREE.ConeGeometry(.95,.35,10,1,true),new THREE.MeshStandardMaterial({color:cl,side:THREE.DoubleSide,transparent:cl===0xeef3f6,opacity:cl===0xeef3f6?.6:1}));cn.position.y=2.75;ug.add(cn);const sh=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.1,5),mat(0x333333));sh.position.y=2.2;ug.add(sh);ug.position.set(.3,0,.1);p.add(ug);u.umb=ug}
  if(u.umb)u.umb.visible=rain&&p.position.z>12.6}}

// ---- night atmosphere: floor light pools, lamp halos, siren glow on the ground, headlight beams, stars & moon, lit signage
let NX=null;const glowTex=(()=>{let T=null;return()=>{if(T)return T;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);T=new THREE.CanvasTexture(c);return T}})();
function glowPlane(w,d,col){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:glowTex(),color:col,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;m.renderOrder=2;return m}
function nightInit(){NX={pools:[],halos:[],beams:[],sir:[]};
 const rooms=[...RL.map(r=>({x:r.x,z:r.z,w:r.w||12,d:r.d||10})),...XL];
 for(const r of rooms){const nx=Math.max(1,Math.round(r.w/7)),nz=Math.max(1,Math.round(r.d/7));for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const p=glowPlane(7.5,7.5,0xfff0d0);p.position.set(r.x-r.w/2+(i+.5)*r.w/nx,.31,r.z-r.d/2+(j+.5)*r.d/nz);root.add(p);NX.pools.push(p)}}
 for(const l of (R.lamps||[])){const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffd9a0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));h.position.copy(l.position);h.scale.set(3,3,1);root.add(h);NX.halos.push(h);const gp=glowPlane(10,10,0xffc880);gp.position.set(l.position.x,.08,l.position.z);root.add(gp);NX.pools.push(gp)}
 // yard + parking extra lamps
 for(const [x,z] of [[26,-12],[38,-12],[26,12],[38,12],[-36,13],[-24,13]]){cyl(.1,4,0x3a3f4a,x,0,z);const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xe8f0ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));h.position.set(x,4.1,z);h.scale.set(2.6,2.6,1);root.add(h);NX.halos.push(h);const gp=glowPlane(11,11,0xd8e4ff);gp.position.set(x,.23,z);root.add(gp);NX.pools.push(gp)}
 // stars + moon
 const N=500,P=new Float32Array(N*3);for(let i=0;i<N;i++){const a=Math.random()*Math.PI*2,e=.15+Math.random()*1.2,r=260;P.set([Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r],i*3)}const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(P,3));
 NX.stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:1.4,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));scene.add(NX.stars);
 NX.moon=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xfff8e0,transparent:true,opacity:0,fog:false,depthWrite:false}));NX.moon.position.set(-120,140,-160);NX.moon.scale.set(30,30,1);scene.add(NX.moon);
 // lit POLICE sign glow
 NX.sign=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0x5aa0ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));NX.sign.position.set(-23.6,2.6,11);NX.sign.scale.set(9,4,1);root.add(NX.sign)}
function nightStep(dt,night){if(!NX)nightInit();const k=gqLv==='low'?0:Math.max(0,Math.min(1,night));
 if(R.nwin)for(const w of R.nwin){w.material.opacity=k*.75;w.visible=k>.02}if(SCR)SCR.emissiveIntensity=.35+k*1.1+Math.sin(t*9)*.03;
 if(R.tvs)for(const tv of R.tvs){tv.material.emissive.setHSL((t*.07)%1,.6,.55);tv.material.emissiveIntensity=.7+Math.sin(t*3.1)*.25+k*.6}
 // night patrol runs (no case needed): leave with lights, loop the block, come back quietly
 if(!window.JOS&&sched()==='night'){NX.pt=(NX.pt??20)-dt;if(NX.pt<=0&&cars.length<3){NX.pt=35+Math.random()*45;const c=car();c.position.set(-14,.3,-6);c.rotation.y=0;c.userData.st='out';c.userData.patrol=1;c.userData.path=[[-14,4],[-14,22],[-60,22]];c.userData.pi=0;cars.push(c);coin(-14,-2,'🚓')}}
 const on=k>.02;for(const p of NX.pools){p.material.opacity=k*.55;p.visible=on}for(const h of NX.halos){h.material.opacity=k*.9;h.visible=on}NX.stars.visible=NX.moon.visible=NX.sign.visible=on;NX.stars.material.opacity=k*.9*(WX&&(WX.rain.visible||WX.snow.visible)?.15:1);NX.moon.material.opacity=k*.85*(WX&&(WX.rain.visible||WX.snow.visible)?.1:1);NX.sign.material.opacity=k*.7;
 // patrol car siren light on the ground + headlight beams
 while(NX.sir.length<cars.length){const a=glowPlane(9,9,0xff3030),b=glowPlane(9,9,0x3060ff),hb=glowPlane(5,9,0xfff4c8);root.add(a,b,hb);NX.sir.push({a,b,hb})}
 NX.sir.forEach((q,i)=>{const c=cars[i];if(!c){q.a.material.opacity=q.b.material.opacity=q.hb.material.opacity=0;return}const on=(t*6|0)%2,ry=c.rotation.y,fx=Math.sin(ry),fz=Math.cos(ry);
  q.a.position.set(c.position.x-fz*.8,.32,c.position.z+fx*.8);q.b.position.set(c.position.x+fz*.8,.32,c.position.z-fx*.8);const qt=c.userData.patrol&&c.userData.st==='back';q.a.material.opacity=qt?0:(on?.85:.15)*(.35+.65*k);q.b.material.opacity=qt?0:(on?.15:.85)*(.35+.65*k);
  q.hb.position.set(c.position.x+fx*5.5,.32,c.position.z+fz*5.5);q.hb.rotation.z=-ry;q.hb.material.opacity=k*.7;q.hb.visible=k>.02});for(let i=cars.length;i<NX.sir.length;i++){const q=NX.sir[i];q.a.visible=q.b.visible=q.hb.visible=false}for(let i=0;i<Math.min(cars.length,NX.sir.length);i++){NX.sir[i].a.visible=NX.sir[i].b.visible=!(cars[i].userData.patrol&&cars[i].userData.st==='back')}}

// ---- road traffic in front of the station (both directions), headlights/taillights at night, buses & taxis
let TR=null;function civCar(cc,kind){const _g=civCar0(cc,kind);_g.scale.set(.86,1.15,1);mergeKids(_g,new Set([_g.userData.hl,_g.userData.tl]));return _g}
function civCar0(cc,kind){const g=new THREE.Group(),L=kind==='bus'?9:kind==='truck'?6:4.2,H=kind==='bus'?2.6:kind==='truck'?2.2:.7;
 if(kind==='bus'){box(L,.9,2.3,0xf0f0f0,0,.75,0,g);box(L,1.6,2.3,cc,0,2,0,g);box(L-.4,.8,2.34,0x1e2a3a,0,2.1,0,g)}
 else if(kind==='truck'){box(1.8,1.8,2,cc,L/2-.9,1.3,0,g);box(1.7,.8,2.04,0x1e2a3a,L/2-.8,1.8,0,g);box(L-2,1.9,2.1,0xe8e8e8,-1,1.4,0,g)}
 else{box(L,.7,1.9,cc,0,.55,0,g);box(2.4,.62,1.7,cc,-.2,1.2,0,g);box(2.42,.46,1.72,0x1e2a3a,-.2,1.18,0,g);if(kind==='taxi'){box(.7,.3,.4,0xf5c518,-.2,1.65,0,g)}}
 const wz=kind==='bus'?1.05:.85;for(const wx of [-L/2+.9,L/2-.9])for(const z of [-wz,wz]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.24,12),mat(0x111111));w.rotation.x=Math.PI/2;w.position.set(wx,.36,z);g.add(w)}
 const hl=new THREE.Mesh(new THREE.BoxGeometry(.06,.18,1.5),new THREE.MeshStandardMaterial({color:0xfff6d8,emissive:0xfff6d8,emissiveIntensity:0}));hl.position.set(L/2+.02,.7,0);g.add(hl);
 const tl=new THREE.Mesh(new THREE.BoxGeometry(.06,.16,1.5),new THREE.MeshStandardMaterial({color:0x991010,emissive:0xff2020,emissiveIntensity:.2}));tl.position.set(-L/2-.02,.7,0);g.add(tl);g.userData={L,hl,tl};return g}
function trafficStep(dt,night){if(!TR){TR=[];const cols=[0xf2f2f2,0x2a2a2e,0x8a8e96,0x1d3a6a,0x8a2020,0xc0c4cc,0x3a5a3a];for(let i=0;i<10;i++){const kind=i===3?'bus':i===7?'truck':i%4===1?'taxi':'car';const c=civCar(kind==='bus'?[0x2a6ad8,0x3aa04a][i%2]:kind==='taxi'?0xf0f0f0:cols[i%cols.length],kind);const dir=i%2?1:-1;c.userData.dir=dir;c.userData.v=(kind==='bus'?7:9)+Math.random()*5;c.position.set(-70+Math.random()*140,.12,dir>0?21.6:23.6);c.rotation.y=dir>0?0:Math.PI;c.rotation.y=dir>0?Math.PI/2*0:Math.PI;root.add(c);
  const hb=glowPlane(4,9,0xfff4c8);root.add(hb);c.userData.hb=hb;TR.push(c)}}
 const k=Math.max(0,Math.min(1,night));
 for(const c of TR){const u=c.userData;// slow down behind the car ahead in the same lane
  let v=u.v;for(const o of TR){if(o===c||o.userData.dir!==u.dir)continue;const ahead=(o.position.x-c.position.x)*u.dir;if(ahead>0&&ahead<u.L/2+o.userData.L/2+2.5){v=Math.min(v,o.userData.cur||o.userData.v)*.8}}
  for(const pc of cars){if(Math.abs(pc.position.z-c.position.z)<2.5&&Math.abs(pc.position.x-c.position.x-u.dir*5)<4)v*=.2}
  u.cur=v;c.position.x+=u.dir*v*dt;if(c.position.x>75)c.position.x=-75;if(c.position.x<-75)c.position.x=75;c.rotation.y=u.dir>0?0:Math.PI;
  u.hl.material.emissiveIntensity=k*2.2;u.tl.material.emissiveIntensity=.2+k*1.6+(v<u.v*.5?1.2:0);u.hb.position.set(c.position.x+u.dir*(u.L/2+4.2),.2,c.position.z);u.hb.rotation.z=u.dir>0?-Math.PI/2:Math.PI/2;u.hb.material.opacity=k*.6;u.hb.visible=k>.02}}
// ===== 새해·연말 축제 (불꽃놀이·트리·전구·현수막·환호 인파·해돋이) =====
let FST=null,LOST=0;
function hqBub(p,txt,life){const u=p.userData;if(u.bub){p.remove(u.bub);u.bub.material.map.dispose()}const b=bubbleSprite(txt);b.position.set(0,4.2,0);p.add(b);u.bub=b;u.bubT=life||3}
function festStep(dt,night){const NY=window.NY;if(!NY)return;const st=NY.st||NY.state();const JS=!!window.JOS;
 if(!FST){FST={fw:makeFest(scene,{s:.5,n:gqLv==='low'?900:1700,size:1.9,spd:1.45}),trees:[],gar:null,ban:null,banK:'',crowd:[],bubT:1.5,sun:null,snd:0,boomed:false};FST.fw.onBurst=s=>{try{if(s.type==='crackle')SND.sfx('crackle');else if(s.type==='text'||(++FST.snd)%2===0)SND.sfx('fw')}catch(e){}};FST.fw.onLaunch=()=>{try{if(Math.random()<.35)SND.sfx('fwl')}catch(e){}}}
 const F=FST,deco=st.decor&&!JS;
 if(deco&&!F.trees.length){for(const [x,z,h] of [[-7.6,13.5,4.4],[7.6,13.5,4.4],[31.5,13.6,6.8]]){const tr=makeTree(h);tr.position.set(x,.1,z);root.add(tr);F.trees.push(tr)}
  const G=[];for(let x=-24;x<=24;x+=6)G.push([x,3.5,11.5]);F.gar=makeGarland(G,12,.55,.12);root.add(F.gar);
  const bm=new THREE.MeshBasicMaterial({transparent:true,side:THREE.DoubleSide,fog:false});F.ban=new THREE.Mesh(new THREE.PlaneGeometry(8,1.25),bm);F.ban.position.set(0,4.9,11.7);root.add(F.ban)}
 for(const tr of F.trees){tr.visible=deco;if(deco)treeStep(tr,t,Math.max(.25,night))}
 if(F.gar){F.gar.visible=deco;if(deco)garlandStep(F.gar,t,Math.max(.2,night))}
 if(F.ban){F.ban.visible=deco;const k=(st.ph==='boom'||st.ph==='day1'||st.ph==='sun'||st.ph==='count'||st.ph==='eve')?NY.tx(NY.T.banner,st):NY.T.banner2;if(deco&&k!==F.banK){F.banK=k;if(F.ban.material.map)F.ban.material.map.dispose();F.ban.material.map=banner(k);F.ban.material.needsUpdate=true}}
 // 불꽃놀이: 카메라 반대편(경찰서 뒤 하늘)
 const az=camT.az||0,bk=camT.dist*.04,cy=5+camT.dist*.1,cx=camT.x-Math.sin(az)*bk,cz=camT.z-Math.cos(az)*bk;
 if(st.ph==='count')F.boomed=false;
 if(st.ph==='boom'&&st.sinceNY<4&&!F.boomed){F.boomed=true;F.fw.text(cx,cy+2,cz,String(st.ny),cam);for(let i=0;i<8;i++)F.fw.launch(cx+(Math.random()-.5)*50,cz+(Math.random()-.5)*20,null,cy*(.8+Math.random()*.4));try{window.SND&&SND.sfx('fw')}catch(e){}}
 const fl=F.fw.step(dt,NY.fw(st)*(gqLv==='low'?.5:1),cx,cy,cz,40,cam);
 if(fl>0){scene.background.offsetHSL(0,0,Math.min(.12,fl*.06));scene.fog.color.copy(scene.background)}
 // 해돋이
 if(st.ph==='sun'){if(!F.sun){F.sun=makeSun();root.add(F.sun)}const rise=Math.min(1,Math.max(0,(st.h-6)/2+.25));F.sun.visible=true;F.sun.position.set(camT.x-Math.sin(az)*camT.dist*.14,camT.dist*(.04+rise*.07),camT.z-Math.cos(az)*camT.dist*.14);F.sun.scale.setScalar(camT.dist*.5);if(!F.sc0)F.sc0=R.sun.color.clone();R.sun.color.setRGB(1,.66+rise*.25,.48+rise*.35);if(R.hemi)R.hemi.color&&R.hemi.color.setRGB(1,.85,.78);F.warm=1;const wc=new THREE.Color(1,.6,.42);scene.background.lerp(wc,.45*(1-rise*.5));scene.fog.color.copy(scene.background)}else{if(F.sun)F.sun.visible=false;if(F.warm){F.warm=0;R.sun.color.copy(F.sc0);if(R.hemi&&R.hemi.color)R.hemi.color.setHex(0xdfefff)}}
 // 인파: 거리에 모여 하늘 보며 환호
 const sunC=st.ph==='sun';const want=(NY.crowd(st)||sunC)?(gqLv==='low'?8:sunC?10:18):0;
 while(F.crowd.length<want){const cols=[0xe05a5a,0x5aa0e0,0x7ad05a,0xe0c05a,0xb05ad0,0x5ad0c0,0xf08a3a,0xffffff];const p=person('cit',cols[Math.random()*cols.length|0]);const i=F.crowd.length;p.position.set(-20+Math.random()*58,.12,15.8+Math.random()*4.4);try{setMood(p,'happy',9999)}catch(e){}p.userData.nyi=i;p.userData.pose=Math.random()<.65?'cheer':Math.random()<.5?'phone':'clap';F.crowd.push(p)}
 while(F.crowd.length>want){const p=F.crowd.pop();root.remove(p)}
 const fx=sunC&&F.sun?F.sun.position.x:cx,fz=sunC&&F.sun?F.sun.position.z:cz;
 for(const p of F.crowd){const u=p.userData,i=u.nyi;blinkStep(p,dt);p.rotation.y=Math.atan2(fx-p.position.x,fz-p.position.z);if(!u.armL)continue;const e=k=>{const a=k.userData&&k.userData.e;return a||{rotation:{}}};
  if(sunC){u.armL.rotation.x=-.9;u.armR.rotation.x=-.9;e(u.armL).rotation.x=-1.5;e(u.armR).rotation.x=-1.5;p.position.y=.12;continue}
  if(u.pose==='cheer'){const w=Math.sin(t*5+i)*.35;u.armL.rotation.x=-2.75+w;u.armR.rotation.x=-2.75-w;e(u.armL).rotation.x=-.15;e(u.armR).rotation.x=-.15;p.position.y=.12+(st.ph==='boom'?Math.max(0,Math.sin(t*5+i*1.7))*.28:0)}
  else if(u.pose==='phone'){u.armR.rotation.x=-1.5;e(u.armR).rotation.x=-1.2;u.armL.rotation.x=-1.2;e(u.armL).rotation.x=-1.3;p.position.y=.12}
  else{const c=Math.abs(Math.sin(t*9+i))*.5;u.armL.rotation.x=-1.1;u.armR.rotation.x=-1.1;e(u.armL).rotation.x=-.6-c;e(u.armR).rotation.x=-.6-c;p.position.y=.12}
  if(u.bub){u.bubT-=dt;u.bub.material.opacity=Math.min(1,u.bubT*2);if(u.bubT<=0){p.remove(u.bub);u.bub.material.map.dispose();u.bub=null}}}
 // 시무식 현수막 (1/1~3 아침)
 {const hh=(window.MUMU&&MUMU.S&&MUMU.S().min||0)/60,on=NYHQ()&&hh>=7.5&&hh<11;if(on&&!F.sim){const r=XL.find(x=>x.id==='meet')||XL.find(x=>x.id==='chief');if(r){const t=banner(document.documentElement.lang==='en'?'🎍 '+st.ny+' Opening Ceremony':'🎍 '+st.ny+' 시무식 · 새해 복 많이 받으세요','#c8302a');F.sim=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));F.sim.scale.set(12,1.9,1);F.sim.position.set(r.x,5.2,r.z);F.sim.renderOrder=12;root.add(F.sim)}}if(F.sim)F.sim.visible=on}
 // 새해 인사 말풍선
 const talk=st.ph==='boom'||st.ph==='day1'||st.ph==='sun'||(st.ph==='eve'&&st.h>=20)||st.ph==='count';
 if(talk){F.bubT-=dt;if(F.bubT<=0){F.bubT=st.ph==='boom'?.9:st.ph==='day1'?3.5:2;const T=NY.T,L=st.ph==='boom'?(Math.random()<.5?T.greet:T.cheer):st.ph==='sun'?T.sun:st.ph==='day1'?T.greet:st.ph==='count'&&st.left<15?T.cnt:T.eve;
  const pool=F.crowd.length&&Math.random()<.7?F.crowd:agents.filter(a=>a.visible&&!a.userData.bub);const p=pool[Math.random()*pool.length|0];if(p)hqBub(p,NY.tx(L[Math.random()*L.length|0],st),2.8)}}
}
export function _fest(){return FST?{fw:FST.fw.busy(),bursts:FST.fw.bursts,crowd:FST.crowd.length,trees:FST.trees.filter(x=>x.visible).length,sun:!!(FST.sun&&FST.sun.visible),ban:FST.banK}:null}

// ===== 경찰서 반려동물: 마스코트 강아지 무무, 민원실 고양이 치즈, K-9 탐지견 번개 =====
let PETS=null;
function petMesh(kind){const g=new THREE.Group(),M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.75}),sp=(r,c,x,y,z,sx,sy,sz)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),M(c));m.position.set(x,y,z);m.scale.set(sx||1,sy||1,sz||1);m.castShadow=true;g.add(m);return m};
 const cat=kind==='cat',k9=kind==='k9',K=cat?.8:k9?1.25:1,C=cat?0xf0a040:k9?0x8a5a2a:0xfdfdfd,C2=cat?0xffffff:k9?0x2a1e14:0xf2ece4;
 const body=sp(.32*K,C,0,.42*K,0,1,.9,1.45);const head=new THREE.Group();head.position.set(0,.72*K,.42*K);g.add(head);
 const hm=new THREE.Mesh(new THREE.SphereGeometry(.3*K,16,12),M(C));hm.castShadow=true;head.add(hm);
 const sn=new THREE.Mesh(new THREE.SphereGeometry(.14*K,10,8),M(C2===0x2a1e14?0x2a1e14:0xfff6ea));sn.position.set(0,-.07*K,.24*K);sn.scale.set(1.2,.8,1);head.add(sn);
 const nose=new THREE.Mesh(new THREE.SphereGeometry(.045*K,8,6),M(0x1a1a1a));nose.position.set(0,-.03*K,.36*K);head.add(nose);
 for(const sd of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.05*K,8,6),new THREE.MeshBasicMaterial({color:0x111111}));e.position.set(.11*sd*K,.06*K,.25*K);head.add(e);const hl=new THREE.Mesh(new THREE.SphereGeometry(.016*K,6,4),new THREE.MeshBasicMaterial({color:0xffffff}));hl.position.set(.12*sd*K,.08*K,.29*K);head.add(hl);
  const bl=new THREE.Mesh(new THREE.SphereGeometry(.05*K,8,6),new THREE.MeshBasicMaterial({color:0xff9aa8,transparent:true,opacity:.6}));bl.position.set(.19*sd*K,-.06*K,.2*K);bl.scale.set(1,.6,.4);head.add(bl);
  let ear;if(cat){ear=new THREE.Mesh(new THREE.ConeGeometry(.1*K,.2*K,4),M(C));ear.position.set(.17*sd*K,.27*K,0)}else if(k9){ear=new THREE.Mesh(new THREE.ConeGeometry(.09*K,.24*K,4),M(C2));ear.position.set(.16*sd*K,.3*K,-.02*K)}else{ear=new THREE.Mesh(new THREE.SphereGeometry(.12*K,10,8),M(C2));ear.position.set(.26*sd*K,.05*K,-.02*K);ear.scale.set(.55,1.25,.8)}ear.castShadow=true;head.add(ear)}
 if(kind==='mumu'){for(let i=0;i<7;i++){const a=i/7*6.283;const f=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),M(0xffffff));f.position.set(Math.cos(a)*.2,.2+Math.sin(i*2.1)*.03,Math.sin(a)*.18-.02);head.add(f)}for(let i=0;i<6;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.14,10,8),M(0xffffff));f.position.set((i%2?-1:1)*.2,.42+(i>>1)*.02,-.2+(i>>1)*.18);g.add(f)}
  const vc=document.createElement('canvas');vc.width=128;vc.height=64;const vx=vc.getContext('2d');vx.fillStyle='#1d3a7a';vx.fillRect(0,0,128,64);vx.fillStyle='#fff';vx.font='bold 40px "Do Hyeon",sans-serif';vx.textAlign='center';vx.textBaseline='middle';vx.fillText(document.documentElement.lang==='en'?'MUMU':'무무',64,34);const vt=new THREE.CanvasTexture(vc);vt.colorSpace=THREE.SRGBColorSpace;
  const vest=new THREE.Mesh(new THREE.CylinderGeometry(.35,.37,.36,18,1,true),new THREE.MeshStandardMaterial({color:0x1d3a7a,roughness:.7,side:THREE.DoubleSide}));vest.rotation.x=Math.PI/2;vest.position.set(0,.44,0);vest.scale.set(1,1,.92);g.add(vest);const vp=new THREE.Mesh(new THREE.PlaneGeometry(.34,.17),new THREE.MeshBasicMaterial({map:vt}));vp.position.set(0,.76,0);vp.rotation.x=-Math.PI/2;g.add(vp);
  const tg=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),M(0xff7a90));tg.scale.set(1,.5,1.2);tg.position.set(0,-.16,.3);head.add(tg);
  const bdg=new THREE.Mesh(new THREE.CircleGeometry(.055,12),new THREE.MeshStandardMaterial({color:0xffd040,emissive:0x664400,metalness:.6}));bdg.position.set(0,.28,.19);bdg.rotation.x=-.3;head.add(bdg);const cap=new THREE.Mesh(new THREE.SphereGeometry(.2,14,8,0,Math.PI*2,0,Math.PI/2),M(0x1d3a7a));cap.position.set(0,.2,0);cap.scale.set(1,.7,1);head.add(cap);const vz=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.02,14,1,false,-Math.PI/2,Math.PI),M(0x111a33));vz.position.set(0,.21,.08);head.add(vz);const bd=new THREE.Mesh(new THREE.SphereGeometry(.04,8,6),new THREE.MeshStandardMaterial({color:0xffd040,emissive:0x664400}));bd.position.set(0,.29,.13);head.add(bd);
  const sc=new THREE.Mesh(new THREE.TorusGeometry(.2,.05,6,14),M(0x2a7ae8));sc.position.set(0,.6,.32);sc.rotation.x=.4;g.add(sc)}
 if(k9){const v=new THREE.Mesh(new THREE.BoxGeometry(.5,.24,.5),M(0x1a1a22));v.position.set(0,.6*K,0);g.add(v);const t=new THREE.Mesh(new THREE.BoxGeometry(.52,.08,.3),new THREE.MeshStandardMaterial({color:0xffe040,emissive:0x443300}));t.position.set(0,.66*K,0);g.add(t)}
 if(cat){for(let i=0;i<3;i++){const st=new THREE.Mesh(new THREE.BoxGeometry(.5*K,.05,.06),M(0xc86a20));st.position.set(0,.62*K,(-.15+i*.15)*K);g.add(st)}}
 const legs=[];for(const sf of [-1,1])for(const sd of [-1,1]){const l=new THREE.Group();l.position.set(.17*sd*K,.3*K,.24*sf*K);const lm=new THREE.Mesh(new THREE.CapsuleGeometry(.07*K,.18*K,3,6),M(sf>0&&kind==='mumu'?0xfff6ea:C));lm.position.y=-.14*K;lm.castShadow=true;l.add(lm);g.add(l);legs.push(l)}
 const tail=new THREE.Group();tail.position.set(0,.55*K,-.42*K);const tm=new THREE.Mesh(new THREE.CapsuleGeometry(.05*K,(cat?.5:.26)*K,3,6),M(cat?C:C));tm.position.y=(cat?.28:.15)*K;tm.castShadow=true;tail.add(tm);tail.rotation.x=cat?-.3:-.7;g.add(tail);
 g.userData={kind,legs,tail,head,body,K,ph:Math.random()*6,st:'walk',t:0,wait:0};return g}
function petAnim(g,dt,mv,mode){const u=g.userData;u.ph+=dt*(mv?11:3);for(let i=0;i<4;i++){const l=u.legs[i];l.rotation.x=mv?Math.sin(u.ph+(i===0||i===3?0:Math.PI))*.7:0}
 const wag=u.kind==='cat'?Math.sin(u.ph*.5)*.35:Math.sin(u.ph*(mode==='happy'?3:1.6))*(mode==='happy'?.9:.5);u.tail.rotation.z=wag;
 if(mode==='sit'){u.body.rotation.x=-.35;u.legs[0].rotation.x=u.legs[1].rotation.x=-1.3;u.head.position.y=.8*u.K;u.body.position.y=.36*u.K}
 else if(mode==='sleep'){u.body.rotation.x=0;u.body.position.y=.24*u.K;u.head.position.y=.4*u.K;u.head.rotation.z=.35;for(const l of u.legs)l.rotation.x=1.45;u.tail.rotation.x=-1.4}
 else{u.body.rotation.x=0;u.body.position.y=.42*u.K;u.head.position.y=.72*u.K;u.head.rotation.z=0;u.tail.rotation.x=u.kind==='cat'?-.3:-.7;u.head.rotation.y=Math.sin(u.ph*.3)*.25}
 g.position.y=.12+(mv?Math.abs(Math.sin(u.ph))*.04:0)}
function petGo(g,tx,tz,sp,dt){const dx=tx-g.position.x,dz=tz-g.position.z,d=Math.hypot(dx,dz);if(d<.12)return true;const st=Math.min(d,sp*dt);g.position.x+=dx/d*st;g.position.z+=dz/d*st;const a=Math.atan2(dx,dz);let da=a-g.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));g.rotation.y+=da*Math.min(1,dt*8);return false}
function petStep(dt){if(!PETS){PETS=[];const mu=petMesh('mumu');mu.position.set(2,.12,9);root.add(mu);PETS.push(mu);const ct=petMesh('cat');{const cr=XL.find(r=>r.id==='civil')||XL.find(r=>r.id==='rest');if(cr)ct.position.set(cr.x,.12,cr.z);else ct.position.set(-27,.12,9.6)}root.add(ct);PETS.push(ct);
  const k9=petMesh('k9');k9.position.set(24,.12,-13);root.add(k9);PETS.push(k9);const hd=person('pol',0,'patrol');hd.position.set(23,.12,-13);k9.userData.hd=hd;k9.userData.wp=[[23,-13.5],[41,-13.5],[41,13.5],[23,13.5]];k9.userData.wi=1}
 const md=sched(),HTp=(HT().pet)||{};
 for(const g of PETS){const u=g.userData;
  if(u.bub){u.bubT-=dt;u.bub.material.opacity=Math.min(1,u.bubT*2);if(u.bubT<=0){g.remove(u.bub);u.bub.material.map.dispose();u.bub=null}}
  if(u.kind==='mumu'){if(md==='night'){if(petGo(g,-12,-9,2.4,dt)){petAnim(g,dt,0,'sleep');if(!u.bub&&Math.random()<dt*.15)petBub(g,'zzZ💤')}else petAnim(g,dt,1);continue}
   if(u.wait>0){u.wait-=dt;petAnim(g,dt,0,u.mode||'sit');if(u.fol&&u.fol.parent){g.rotation.y=Math.atan2(u.fol.position.x-g.position.x,u.fol.position.z-g.position.z)}continue}
   if(!u.fol||!u.fol.parent||u.t<=0){const L=agents.filter(a=>a.visible&&a.userData.home);u.fol=L[Math.random()*L.length|0];u.t=14+Math.random()*16}
   u.t-=dt;if(!u.fol){petAnim(g,dt,0,'sit');continue}const f=u.fol,a=f.rotation.y,bx=f.position.x-Math.sin(a)*.9+Math.cos(a)*.5,bz=f.position.z-Math.cos(a)*.9-Math.sin(a)*.5,dd=Math.hypot(bx-g.position.x,bz-g.position.z);
   if(dd>.35){petGo(g,bx,bz,Math.min(5.5,1.6+dd*1.8),dt);petAnim(g,dt,1,dd<1.4?'':'happy')}else{petAnim(g,dt,0,'sit');g.rotation.y=Math.atan2(f.position.x-g.position.x,f.position.z-g.position.z);if(Math.random()<dt*.12){u.wait=2+Math.random()*3;u.mode='sit';if(Math.random()<.5)petBub(g,pickL(HTp.bark))}}}
  else if(u.kind==='cat'){if(u.wait>0){u.wait-=dt;petAnim(g,dt,0,u.mode);continue}const cr=XL.find(r=>r.id==='civil')||XL.find(r=>r.id==='rest'),S0=cr?[0,1,2,3].map(()=>[cr.x+(Math.random()-.5)*cr.w*.7,cr.z+(Math.random()-.5)*cr.d*.7]):[[-27,9.6],[-20,9.5]];if(!u.tg){u.tg=S0[Math.random()*S0.length|0]}if(petGo(g,u.tg[0],u.tg[1],.9,dt)){u.tg=null;u.wait=10+Math.random()*18;u.mode=Math.random()<.55?'sleep':'sit';if(u.mode==='sleep'&&Math.random()<.5)petBub(g,'zzz')}else petAnim(g,dt,1)}
  else{const hd=u.hd,w=u.wp[u.wi];if(walk(hd,w[0],w[1],2.2,dt))u.wi=(u.wi+1)%u.wp.length;blinkStep(hd,dt);const a=hd.rotation.y,bx=hd.position.x+Math.cos(a)*.75+Math.sin(a)*.3,bz=hd.position.z-Math.sin(a)*.75+Math.cos(a)*.3;petGo(g,bx,bz,3.4,dt);petAnim(g,dt,Math.hypot(bx-g.position.x,bz-g.position.z)>.05,'');
   if(!u.ln){u.ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0xd83a2a}));root.add(u.ln)}const P=u.ln.geometry.attributes.position;P.setXYZ(0,hd.position.x+Math.cos(a)*.35,.95,hd.position.z-Math.sin(a)*.35);P.setXYZ(1,g.position.x+Math.sin(g.rotation.y)*.4,.7,g.position.z+Math.cos(g.rotation.y)*.4);P.needsUpdate=true}}}
function pickL(a){a=a||['🐾'];return a[Math.random()*a.length|0]}
function petBub(g,txt){const u=g.userData;if(u.bub){g.remove(u.bub);u.bub.material.map.dispose()}const b=bubbleSprite(txt);b.position.set(0,1.7,0);b.userData.m=.8;g.add(b);u.bub=b;u.bubT=2.6}
function tapPet(g){try{window.SND&&SND.sfx(g.userData.kind==='cat'?'meow':'woof')}catch(e){}const u=g.userData,h=(HT().pet)||{},k=u.kind;petBub(g,pickL(k==='cat'?h.meow:h.bark));u.wait=Math.max(u.wait||0,2.5);u.mode='happy';
 if(SELR){SEL=g;}showCard(`<div style="display:flex;gap:12px;align-items:center"><div style="font-size:38px">${k==='cat'?'🐱':k==='k9'?'🐕‍🦺':'🐶'}</div><div><div style="font-weight:800;font-size:17px">${h[k]||k}</div><div style="font-size:13px;color:#667">${h[k+'D']||''}</div></div></div>`)}

// ===== 표정·감정 시스템 (얼굴 표정 + 머리 위 이모티콘) =====
const EMC=new Map();function emoTex(ch){if(EMC.has(ch))return EMC.get(ch);const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.arc(66,68,52,0,6.283);g.fill();g.fillStyle='#fff';g.strokeStyle='#ffd0e0';g.lineWidth=6;g.beginPath();g.arc(62,62,52,0,6.283);g.fill();g.stroke();g.font='64px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,62,66);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;EMC.set(ch,t);return t}
function setEmo(p,ch,dur){const u=p.userData;if(!u.emo){u.emo=new THREE.Sprite(new THREE.SpriteMaterial({map:emoTex(ch),depthTest:false,transparent:true}));u.emo.renderOrder=11;p.add(u.emo)}else u.emo.material.map=emoTex(ch);u.emo.position.set(.75,3.35,0);u.emo.scale.set(.05,.05,1);u.emoT=dur||2.5;u.emoA=0}
function emoStep(p,dt){const u=p.userData;if(!u.emo)return;u.emoT-=dt;u.emoA=Math.min(1,u.emoA+dt*5);const k=u.emoA<1?(1-Math.pow(1-u.emoA,3))*(1+Math.sin(u.emoA*Math.PI)*.3):1,f=u.emoT<.3?Math.max(0,u.emoT/.3):1;u.emo.scale.set(1.3*k*f,1.3*k*f,1);u.emo.position.y=3.35+Math.sin(t*4+(u.ph||0))*.08;if(u.emoT<=0){p.remove(u.emo);u.emo.material.dispose();u.emo=null}}
let WIN=0;function NYHQ(){try{const d=window.NY.now();return d.getMonth()===0&&d.getDate()<=3&&!window.JOS}catch(e){return false}}
function moodStep(dt){const md=sched();if(WIN>0)WIN-=dt;
 for(const p of agents){if(!p.visible)continue;const u=p.userData;emoStep(p,dt);
  if(u.cheerT>0){u.cheerT-=dt;if(u.armL&&u.st!=='sit'){const w=Math.sin(t*9+(u.ph||0))*.35;u.armL.rotation.x=-2.75+w;u.armR.rotation.x=-2.75-w}else if(u.armL){u.armL.rotation.x=-2.2;u.armR.rotation.x=-2.2}}
  if(u.tapM){u.tapM-=dt;if(u.tapM<=0){u.tapM=0;setMood(p,'happy',2.4)}}
  u.mdT=(u.mdT??Math.random()*6)-dt;if(u.mdT>0||u.mood)continue;u.mdT=5+Math.random()*8;
  let w;try{w=who(p)}catch(e){continue}const r=Math.random();let m=null,e=null;
  if(u.crim){if(u.drunk){m=r<.5?'sleepy':'angry';e=m==='angry'?'💢':'🍺'}else{m=r<.65?'sad':'cry';e=m==='cry'?'😭':'😢'}}
  else if(u.vis){if(w.act==='wait'){u.wt=(u.wt||0)+6;if(u.wt>30&&r<.55){m='angry';e='💢'}else if(r<.35){m='sleepy';e='⌛'}}else if(w.act==='counter'){if(r<.5){m='happy';e='🙏'}}else if(r<.2){m='surprise';e='❓'}}
  else if(NYHQ()&&w.act==='roll'){m='happy';e=r<.5?'🙇':'🎍';if(r<.25&&!u.bub)try{hqBub(p,NY.tx(NY.T.greet[(Math.random()*NY.T.greet.length)|0]),2.6)}catch(x){}}else if(NYHQ()&&w.act==='lunch'){m='happy';e='🥣'}else{if(md==='night'&&r<.5){m='sleepy';e='💤'}else if(w.act==='coffee'){m='happy';e='☕'}else if(w.act==='lunch'){m='happy';e='😋'}else if(w.act==='talk'&&r<.6){m='happy';e=r<.3?'😄':'💬'}else if(w.act==='sit'&&r<.14){m='sleepy';e='💦'}else if(w.act==='gun'&&r<.4){m='angry';e='🎯'}else if(w.act==='print'&&r<.3){m='surprise';e='📄'}else if(r<.07){m='surprise';e='❗'}else if(r<.22){m='happy';e='🎵'}}
  if(m){setMood(p,m,3+Math.random()*2.5);if(e&&Math.random()<.8)setEmo(p,e,2.8)}}}
export function mood(kind){const staff=agents.filter(a=>a.visible&&!a.userData.vis&&!a.userData.crim);for(let i=staff.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[staff[i],staff[j]]=[staff[j],staff[i]]}
 const L=staff.slice(0,kind==='win'?14:8);for(const p of L){const u=p.userData;if(kind==='win'){setMood(p,'happy',3.5);setEmo(p,Math.random()<.5?'🎉':'👏',3.2);u.cheerT=3.2}else{setMood(p,Math.random()<.5?'sad':'surprise',3);setEmo(p,Math.random()<.5?'😓':'💦',2.8)}}
 for(const p of agents)if(p.visible&&p.userData.crim&&kind==='win'){setMood(p,'cry',3.5);setEmo(p,'😭',3)}WIN=3.5;try{window.SND&&SND.sfx(kind==='win'?'cheer':'aww')}catch(e){}return L.length}

function step(dt){try{wfStep(dt);cmStep(dt)}catch(e){}t+=dt;try{tapStep(dt)}catch(e){}const f=api.flow();{const S0=api.S&&api.S(),m=S0?S0.min%1440:600;if(R.clocks)for(const [h,mm] of R.clocks){h.rotation.z=-(m/720)*Math.PI*2;mm.rotation.z=-(m%60/60)*Math.PI*2}if(R.flags&&gqLv!=='low')for(const fl of R.flags){const P=fl.geometry.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i)+.45;P.setZ(i,Math.sin(t*3+x*5)*.05*x)}P.needsUpdate=true}}{const md=sched();if(md!=='roll')SLOT=0}
 spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.6,6-f.mn/40);if(agents.filter(a=>a.userData.cit).length<14)spawnCitizen()}
 carT-=dt;if(carT<=0){carT=Math.max(4,18-f.r[3]/12);if(cars.length<4)spawnCarRun()}
 if(!window.JOS){visT-=dt*visRate();if(visT<=0&&agents.filter(a=>a.userData.vis).length<14){visT=2.5+Math.random()*3.5;spawnVisitor()}}
for(let i=agents.length-1;i>=0;i--){const p=agents[i],u=p.userData;blinkStep(p,dt);if(u.vis){visStep(p,dt);continue}
  if(u.cit||u.crim){const w=u.path[u.pi];if(u.drunk){p.rotation.z=Math.sin(t*2.6+p.id)*.16;p.position.x+=Math.sin(t*1.7+p.id)*dt*.8}if(walk(p,w[0],w[1],u.crim?(u.drunk?1.3:2.2):3,dt)){u.pi++;if(u.cit&&u.pi===4){coin(p.position.x,p.position.z,'📁')}if(u.pi>=u.path.length){root.remove(p);agents.splice(i,1)}}continue}
  if(u.home&&(u.wk||!window.JOS)){if(!u.st&&u.wait>0){u.wait-=dt;continue}workStep(p,dt);continue}
  if(u.home){if(u.wait>0){u.wait-=dt;continue}if(!u.tgt){const r=u.home;u.tgt=[r.x+(Math.random()-.5)*(r.w-3),r.z+(Math.random()-.5)*(r.d-3)];if(Math.random()<.18){const o=RL[(RL.indexOf(r)+1)%RL.length];u.tgt=[o.x+(Math.random()-.5)*4,o.z+(Math.random()-.5)*3];u.vis=1}}
   if(walk(p,u.tgt[0],u.tgt[1],2.6,dt)){u.wait=1+Math.random()*4;if(u.vis){u.vis=0;u.tgt=null;u.back=1}else u.tgt=null}}}
 for(let i=cars.length-1;i>=0;i--){const c=cars[i],u=c.userData,w=u.path[u.pi];const dx=w[0]-c.position.x,dz=w[1]-c.position.z,d=Math.hypot(dx,dz),sp=u.st==='out'?14:12;
  const on=(u.patrol&&u.st==='back')?-1:(t*6|0)%2;u.lr.material=mat(on===1?0xff2a2a:0x551111);u.lb.material=mat(on===0?0x2a5aff:0x112255);
  if(d<.3){u.pi++;if(u.pi>=u.path.length){if(u.st==='out'){u.st='back';u.path=[[-50,22],[-14,22],[-14,4],[-14,-6]];u.pi=0;c.position.set(-60,.3,22)}else if(u.patrol){root.remove(c);cars.splice(i,1)}else{const drunk=!window.JOS&&sched()==='night'&&Math.random()<.55;const p=drunk?person('cit',[0x8a3a3a,0x3a5a8a,0x5a5a5a][Math.random()*3|0]):person('crim');if(drunk){p.userData.drunk=1;coin(-12,-6,'🍺')}p.position.set(-12,.28,-6);const cr=room('cell');p.userData.crim=1;p.userData.path=[[-8,-6],[cr.x-3+Math.random()*6,cr.z-2],[room('intr').x,room('intr').z+.1],[room('intr').x+3,room('intr').z+2],[20,11.5],[0,11.8],[0,15],[45,15.5]];p.userData.pi=0;agents.push(p);coin(-14,-6,'+'+Math.round(f.val));root.remove(c);cars.splice(i,1)}}continue}
  c.position.x+=dx/d*Math.min(d,sp*dt);c.position.z+=dz/d*Math.min(d,sp*dt);c.rotation.y=Math.atan2(dx,dz)}
 for(let i=sparks.length-1;i>=0;i--){const q=sparks[i];q.t+=dt;if(q.ring){q.m.scale.setScalar(1+q.t*9);q.m.material.opacity=Math.max(0,.9-q.t*1.1)}else{q.vy-=14*dt;q.m.position.x+=q.vx*dt;q.m.position.y=Math.max(.3,q.m.position.y+q.vy*dt);q.m.position.z+=q.vz*dt;q.m.rotation.x+=dt*8;q.m.rotation.y+=dt*6}if(q.t>1.4){root.remove(q.m);sparks.splice(i,1)}}
 {const o=api.ops();if(lastBoss<0)lastBoss=o.boss;else if(o.boss>lastBoss){lastBoss=o.boss;bossShow(o.boss)}}
 if(!dog){dog=mkDog();dog.position.set(2,.27,11.5)}{const u=dog.userData;u.tl.rotation.y=Math.sin(t*14)*.7;if(u.w>0)u.w-=dt;else{if(!u.tgt)u.tgt=[(Math.random()-.5)*16,9.5+Math.random()*3];const dx=u.tgt[0]-dog.position.x,dz=u.tgt[1]-dog.position.z,d=Math.hypot(dx,dz);if(d<.2){u.tgt=null;u.w=1+Math.random()*3}else{dog.position.x+=dx/d*Math.min(d,2.4*dt);dog.position.z+=dz/d*Math.min(d,2.4*dt);dog.rotation.y=Math.atan2(dx,dz);dog.position.y=.27+Math.abs(Math.sin(t*12))*.06}}}
 for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.t+=dt;q.s.position.y=3+q.t*2;q.s.material.opacity=Math.max(0,1-q.t/1.6);if(q.t>1.6){root.remove(q.s);pops.splice(i,1)}}
 if((t*2|0)!==((t-dt)*2|0))refresh(false);
 if((t|0)!==((t-dt)|0)){for(const r of RL){const q=api.ops().st[r.id];if(r.lab&&r._r!==api.rate(r.id)+'_'+q.lv){r._r=api.rate(r.id)+'_'+q.lv;root.remove(r.lab);const d=api.OSTG.find(s=>s.id===r.id);r.lab=label(`${d.e} ${d.n}`,`Lv.${q.lv} · ${api.rate(r.id)}/h`,f.bi===RL.indexOf(r)?'#ff5a4a':'#f5c518');r.lab.position.set(r.x,4.4,r.z);root.add(r.lab)}}
  const hdr=ui.querySelector('#hq3hdr');if(hdr)hdr.textContent=api.hdr()}
 const S=api.S(),h=(S.min||480)/60,night=h>=20||h<5.5?1:h>=18?(h-18)/2:h<7?(7-h)/1.5:0;R.sun.intensity=2.6*(1-night*.8);if(scene.environment)scene.environmentIntensity=.6-.45*night;R.hemi.intensity=1.1*(1-night*.55);for(const l of R.lamps)l.intensity=night*30;if(R.panels)for(const p of R.panels)p.material.emissiveIntensity=.3+night*1.4;if(R.flag)R.flag.rotation.y=Math.sin(t*2)*.12;scene.background.setHSL(.58,.55,.72-night*.55);try{wxStep(dt,night)}catch(e){}try{nightStep(dt,night)}catch(e){}try{moodStep(dt)}catch(e){if(!window.__MDE){window.__MDE=1;console.error(e)}}try{petStep(dt)}catch(e){if(!window.__PTE){window.__PTE=1;console.error(e)}}try{festStep(dt,night)}catch(e){if(!window.__FE){window.__FE=1;console.error(e)}}if(!window.JOS)try{trafficStep(dt,night)}catch(e){}}

const GQP={low:{pr:1,sh:0,rad:700,peds:70},mid:{pr:1.5,sh:1024,rad:950,peds:120},high:{pr:2,sh:2048,rad:1100,peds:160}};let gqVer=-1,gqLv='',fpsAcc=0,fpsN=0,fpsT=0,upT=0;
function gqApply(ren,lights){const G=window.GQ;if(!G)return GQP.high;const lv=G.lv||'high';if(G.ver===gqVer&&lv===gqLv)return GQP[lv];gqVer=G.ver;gqLv=lv;const q=GQP[lv]||GQP.high;
 ren.setPixelRatio(Math.min(q.pr,devicePixelRatio||1));ren.shadowMap.enabled=!!q.sh;for(const l of lights){if(!l)continue;l.castShadow=!!q.sh;if(q.sh&&l.shadow.mapSize.x!==q.sh){l.shadow.mapSize.set(q.sh,q.sh);if(l.shadow.map){l.shadow.map.dispose();l.shadow.map=null}}}
 ren.shadowMap.needsUpdate=true;scene.traverse(o=>{if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms)m.needsUpdate=true}});return q}
function gqTick(dt){const G=window.GQ;if(!G)return;fpsAcc+=dt;fpsN++;if(fpsAcc>=3){const fps=fpsN/fpsAcc;G.fps=fps;fpsAcc=0;fpsN=0;if(G.get()!=='auto')return;const order=['low','mid','high'],i=order.indexOf(G.lv||'high');
 if(fps<38&&i>0){G.lv=order[i-1];G.ver++;upT=0}else if(fps>56&&i<2){upT+=3;if(upT>=15){G.lv=order[i+1];G.ver++;upT=0}}else upT=0}}

// ---- tap interaction: pick a person (cute speech bubble + info card) or a room (room card)
let CARD=null,SEL=null,SELR=null;const HT=()=>api.HT||{ranks:[''],surn:[''],act:{},bub:{}};
function bubbleSprite(txt){const c=document.createElement('canvas');c.width=512;c.height=170;const g=c.getContext('2d');g.font='bold 46px "Do Hyeon",sans-serif';const w=Math.min(486,g.measureText(txt).width+70);
 const PAL=[['#ff8fb1','#fff0f5'],['#7ac8ff','#f0f8ff'],['#ffc94a','#fffaf0'],['#8ee08a','#f4fff2'],['#c49aff','#f8f2ff']],[oc,bg]=PAL[(txt.length*7+txt.charCodeAt(0))%PAL.length];const x=(512-w)/2;
 g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.roundRect(x+4,18,w,100,50);g.fill();
 g.fillStyle=bg;g.strokeStyle=oc;g.lineWidth=8;g.beginPath();g.roundRect(x,10,w,100,50);g.fill();g.stroke();
 g.beginPath();g.moveTo(232,106);g.quadraticCurveTo(250,130,244,156);g.quadraticCurveTo(266,136,282,106);g.closePath();g.fill();g.stroke();g.fillStyle=bg;g.fillRect(234,96,46,14);
 g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.ellipse(x+34,34,14,7,-.5,0,6.283);g.fill();
 g.fillStyle='#3a2a3a';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,62,w-44);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));sp.scale.set(.1,.03,1);sp.renderOrder=10;
 const t0=performance.now(),SX=4.2,SY=1.4;sp.onBeforeRender=()=>{const k=Math.min(1,(performance.now()-t0)/260),e=k<1?1+Math.sin(k*Math.PI)*.25*(1-k)+(k-1)*0:1,f=k<1?(1-Math.pow(1-k,3))*e:1;sp.scale.set(SX*sp.userData.m*f||SX*f,SY*sp.userData.m*f||SY*f,1)};sp.userData.m=1;return sp}
function who(p){const u=p.userData,h=HT();if(!u.nm){const sn=h.surn[(Math.random()*h.surn.length)|0]||'',rk=u.home&&u.home.id==='chief'?(h.ranks[6]||''):(h.ranks[(Math.random()*Math.min(5,h.ranks.length))|0]||'');u.nm=/^[A-Za-z]/.test(rk)?rk+' '+sn:sn+' '+rk}
 let kind=u.vis?h.vis:u.crim?(u.drunk?h.drunk:h.sus):h.staff;let act=u.vis?(u.vis.st===5?'wait':u.vis.st===3?'ticket':u.vis.st===7?'counter':'walk'):u.crim?'escort':u.md==='roll'?'roll':u.md==='lunch'?'lunch':u.st==='sit'?'sit':u.st==='use'?((u.next&&u.next.act)||'file'):u.st==='talk'?'talk':u.tgt?'walk':'idle';
 if(u.st==='use'&&u.seat==null){const near=XL.flatMap(r=>r.poi||[]).find(q=>Math.hypot(q.x-p.position.x,q.z-p.position.z)<1.2);if(near)act=near.act==='ticket'?'ticket':near.act}
 const room=u.home?((api.XR||[]).find(q=>q.id===u.home.id)||(api.OSTG||[]).find(q=>q.id===u.home.id)||{}):{};return{kind,act,room,nm:u.vis||u.crim?'':u.nm}}
function showCard(html){if(!CARD){CARD=document.createElement('div');CARD.style.cssText='position:absolute;left:50%;bottom:96px;transform:translateX(-50%);min-width:230px;max-width:86%;background:#fff;border-radius:20px;box-shadow:0 8px 24px rgba(20,30,70,.28);padding:12px 16px;font:600 14px/1.45 sans-serif;color:#1a2440;z-index:30;border:3px solid #ffd84a;pointer-events:auto;transition:opacity .25s';CARD.onclick=()=>{CARD.style.opacity=0;setTimeout(()=>CARD.style.display='none',250)};ren.domElement.parentElement.appendChild(CARD)}
 CARD.innerHTML=html;CARD.style.display='block';CARD.style.opacity=1;clearTimeout(CARD._t);CARD._t=setTimeout(()=>{CARD.style.opacity=0;setTimeout(()=>CARD.style.display='none',250)},5000)}
function tapPerson(p){try{window.SND&&SND.sfx('boop')}catch(e){}try{setMood(p,'surprise',.9);p.userData.tapM=.9;setEmo(p,'❗',1.2)}catch(e){}const w=who(p),h=HT(),lines=(h.bub||{})[w.act]||['🙂'];const u=p.userData;if(u.bub){p.remove(u.bub);u.bub.material.map.dispose()}const b=bubbleSprite(lines[(Math.random()*lines.length)|0]);b.position.set(0,4.2,0);p.add(b);u.bub=b;u.bubT=3.2;
 if(!SELR){SELR=glowPlane(2.6,2.6,0xffd84a);root.add(SELR)}SEL=p;
 const em=u.vis?'🙋':u.crim?(u.drunk?'🥴':'😣'):u.home&&u.home.id==='chief'?'⭐':'👮';
 showCard(`<div style="display:flex;gap:10px;align-items:center"><div style="font-size:34px">${em}</div><div><div style="font-size:16px">${w.nm||w.kind}</div><div style="color:#5a6a9a;font-size:12px">${w.kind}${w.room.n?' · '+(w.room.e||'')+' '+w.room.n:''}</div><div style="margin-top:3px">📌 ${(h.act||{})[w.act]||w.act}</div></div></div>`)}
function tapRoom(r){const x=(api.XR||[]).find(q=>q.id===r.id)||{},d=(api.XD||{})[r.id]||'',n=agents.filter(a=>a.userData.home===r&&a.visible).length;showCard(`<div style="display:flex;gap:10px;align-items:center"><div style="font-size:34px">${x.e||'🏢'}</div><div><div style="font-size:16px">${x.n||r.id}</div><div style="color:#5a6a9a;font-size:12px">${d}</div><div style="margin-top:3px">👮 ${n}</div></div></div>`)}
function tapStep(dt){if(SEL&&SELR){SELR.position.set(SEL.position.x,.33,SEL.position.z);SELR.material.opacity=.6+Math.sin(t*6)*.25;SELR.visible=SEL.visible&&!!SEL.parent}for(const p of agents){const u=p.userData;if(u.bub){u.bubT-=dt;u.bub.material.opacity=Math.min(1,u.bubT*2);if(u.bubT<=0){p.remove(u.bub);u.bub.material.map.dispose();u.bub=null}}}}
// ===== staff welfare wing: cafeteria, gym, table tennis (behind the rear row) =====
const WZ=-40;
function buildWelfare(){const g=new THREE.Group();root.add(g);const en=document.documentElement.lang==='en';const W=R.wf={cs:[],sl:[],cooks:[],ball:null,trays:[]};const WALL=0xf4f1ea;
 box(46,.28,12.4,0xd6d0c4,0,0,WZ,g);box(4,.28,3,0xd6d0c4,0,0,-32.6,g);
 box(46,1.6,.4,WALL,0,.28,WZ-6.2,g);box(.4,1.6,12.4,WALL,-23,.28,WZ,g);box(.4,1.6,12.4,WALL,23,.28,WZ,g);for(const x of [-4,10]){box(.3,1.2,7,WALL,x,.28,WZ-2.6,g)}
 box(18.6,.02,12,0xf6e8cc,-13.5,.28,WZ,g);box(13.6,.02,12,0xd6e2f2,3,.28,WZ,g);box(12.6,.02,12,0xd8ecd6,16.5,.28,WZ,g);
 for(const [t,x] of [[en?'🍱 Cafeteria':'🍱 구내식당',-13.5],[en?'🏋 Gym':'🏋 체력단련실',3],[en?'🏓 Table Tennis':'🏓 탁구장',16.5]]){const l=label(t,'',  '#f5c518');l.position.set(x,4.2,WZ-5);l.scale.set(5.4,1.7,1);root.add(l)}
 // cafeteria: serving line + steam trays, cooks, long tables
 box(13,1,1.1,0xc9ccd4,-13.5,.28,WZ-4.4,g);box(13.2,.08,1.3,0xeef0f4,-13.5,1.28,WZ-4.4,g);const FC=[0xffffff,0xff8a2a,0xd8302a,0x5ab848,0xf0c040,0x8a5a3a];for(let i=0;i<6;i++){box(1.6,.18,.8,0xb8bcc6,-19+i*2.2,1.3,WZ-4.4,g);box(1.4,.08,.6,FC[i],-19+i*2.2,1.44,WZ-4.4,g)}
 box(1.2,1.6,.8,0xdfe3ea,-21.4,.28,WZ-4.4,g);for(let i=0;i<5;i++)box(1,.05,.7,0x4a8ad0,-21.4,1.88+i*.06,WZ-4.4,g);
 for(let i=0;i<2;i++){const c=person('cit',0xffffff);c.position.set(-16+i*5,.28,WZ-5.5);c.rotation.y=0;const hat=new THREE.Mesh(new THREE.CylinderGeometry(.26,.22,.42,12),mat(0xffffff));hat.position.set(0,2.42,0);c.add(hat);const hp=new THREE.Mesh(new THREE.SphereGeometry(.3,12,8),mat(0xffffff));hp.position.set(0,2.66,0);c.add(hp);c.userData.wfcook=1;W.cooks.push(c)}
 for(let t=0;t<3;t++){const tx=-19+t*5.2;box(1.3,.72,5,0xfff6e6,tx,.28,WZ+2.2,g);for(let k=0;k<3;k++)for(const sd of [-1,1]){const sx=tx+sd*1.05,sz=WZ+.6+k*1.6;box(.5,.42,.5,[0xff9ab8,0x7ad0c0,0xf0c040][t],sx,.28,sz,g);W.cs.push({x:sx,z:sz,ry:sd<0?Math.PI/2:-Math.PI/2,tx:tx+sd*.35,busy:0})}}
 W.line=[-8.5,-19];
 // gym
 box(12.8,.9,.1,0x9ad0ff,3,.9,WZ-5.9,g);
 for(const x of [-2.4,.2]){box(.9,.18,2,0x2a2d36,x,.28,WZ-3.6,g);box(.9,.04,1.6,0x3a3d46,x,.46,WZ-3.6,g);box(.1,1.1,.1,0x2a2d36,x-.4,.46,WZ-4.5,g);box(.1,1.1,.1,0x2a2d36,x+.4,.46,WZ-4.5,g);box(.9,.3,.1,0x1b2440,x,1.45,WZ-4.5,g);W.sl.push({k:'tm',x,z:WZ-3.4,ry:Math.PI,busy:0})}
 box(.5,.45,1.9,0x2a2d36,4.2,.28,WZ-3.4,g);for(const sd of [-1,1])box(.1,1.3,.1,0x8a8f99,4.2+sd*.6,.28,WZ-4.2,g);W.bar=box(1.8,.08,.08,0x8a8f99,4.2,1.5,WZ-4.2,g);for(const sd of [-1,1])cyl(.22,.16,0x1a1a1a,4.2+sd*.8,1.42,WZ-4.2,g).rotation.z=Math.PI/2;W.sl.push({k:'bench',x:4.2,z:WZ-3.2,ry:Math.PI,busy:0});
 cyl(.04,1.4,0x3a3a3a,7.6,2.6,WZ-1.5,g);W.bag=cyl(.32,1.3,0xd03a3a,7.6,1.3,WZ-1.5,g);W.sl.push({k:'bag',x:7.6,z:WZ-.6,ry:Math.PI,busy:0});
 for(let i=0;i<5;i++){cyl(.12,.5,0x2a2d36,-2.5+i*.5,.9,WZ+4.6,g).rotation.z=Math.PI/2}box(3,.7,.5,0x8a8f99,-1.5,.28,WZ+4.6,g);box(1.6,.03,.7,0x7a5ad0,6,.28,WZ+3.2,g);box(1.6,.03,.7,0x3ac8a0,6,.28,WZ+4.2,g);
 // table tennis
 box(2.8,.72,1.5,0x2a7a4a,14.6,.28,WZ-1,g);box(2.82,.03,.05,0xffffff,14.6,1.0,WZ-1,g);box(.04,.16,1.6,0xeeeeee,14.6,1.0,WZ-1,g);
 W.sl.push({k:'pp',x:12.5,z:WZ-1,ry:Math.PI/2,busy:0,side:0},{k:'pp',x:16.7,z:WZ-1,ry:-Math.PI/2,busy:0,side:1});
 const ball=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:.3}));ball.visible=false;root.add(ball);W.ball=ball;
 box(2.6,.5,.9,0x5a7ad0,19.6,.28,WZ+3.6,g);box(2.6,.6,.25,0x4a6ac0,19.6,.78,WZ+4,g);box(.6,.9,.6,0xe8e4dc,17.6,.28,WZ+4.4,g);box(.5,.6,.5,0x3a8ad0,17.6,1.18,WZ+4.4,g);
 W.sl.push({k:'sofa',x:19.1,z:WZ+3.5,ry:Math.PI,busy:0},{k:'sofa',x:20.1,z:WZ+3.5,ry:Math.PI,busy:0});
 box(1.6,.9,.08,0x111111,19.6,1.5,WZ+1.2,g);{const tv=new THREE.Mesh(new THREE.BoxGeometry(1.5,.8,.02),new THREE.MeshStandardMaterial({color:0x223355,emissive:0x5588ff,emissiveIntensity:.8}));tv.position.set(19.6,1.95,WZ+1.25);tv.rotation.y=Math.PI;root.add(tv);(R.tvs=R.tvs||[]).push(tv)}
}
// day breaks + cafeteria lunch (called from schedStep)
function pick2(a){return a[(Math.random()*a.length)|0]}
function wfSay(p,t){try{const en=document.documentElement.lang==='en';hqBub(p,en&&WFEN[t]?WFEN[t]:t,2.4)}catch(e){}}
const WFEN={'오늘 메뉴 뭐예요?':"What's for lunch?",'제육볶음이다!':'Spicy pork today!','국 많이 주세요~':'Extra soup please~','잘 먹겠습니다!':'Thanks for the food!','맛있다!':'Yummy!','오후에 순찰 나가요?':'Patrol this afternoon?','밥이 꿀맛이네':'This rice is so good','디저트는 귤!':'Tangerines for dessert!','달리기 한 판!':'Time for a run!','체력검정 대비!':'Training for the fitness test!','탁구 한 게임?':'Ping-pong match?','스매시 간다!':'Smash incoming!','오늘은 가슴 운동':'Chest day today','한 세트만 더!':'One more set!','스트레스 해소!':'Stress relief!','잽! 잽!':'Jab! Jab!','뉴스 좀 볼까':'Let\'s watch the news','잠깐 쉬었다 할게요':'Taking a short break'};
function wfRelease(p){const u=p.userData;if(u.brk){u.brk.busy=0;u.brk=null}u.brkAt=0;if(u.cseat){u.cseat.busy=0;u.cseat=null}u.cf=null;if(u.tray)u.tray.visible=false}
function wfTray(p){const u=p.userData;if(!u.tray){const t=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.6,.04,.42),mat(0x4a8ad0));t.add(b);for(const [x,c] of [[-.16,0xffffff],[.14,0xff8a2a],[0,0x5ab848]]){const m=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.06,10),mat(c));m.position.set(x,.05,x===0?.12:-.06);t.add(m)}t.position.set(0,1.05,.42);p.add(t);u.tray=t}u.tray.visible=true}
function wfLunch(p,dt){const W=R&&R.wf,u=p.userData;if(!W)return false;const h=u.hh;
 if(u.cf==null){u.cf=0;u.cfx=W.line[0]-(h%5)*.7}
 if(u.cf===0){if(walk(p,u.cfx,WZ-3.2,3.6,dt)){u.cf=1;wfTray(p)}return true}
 if(u.cf===1){p.rotation.y=-Math.PI/2;if(walk(p,W.line[1],WZ-3.2,1.8,dt)){const fr=W.cs.filter(q=>!q.busy);if(!fr.length){u.cf=4;return true}const q=fr[h%fr.length];q.busy=1;u.cseat=q;u.cf=2}if(Math.random()<dt*.15)wfSay(p,pick2(['오늘 메뉴 뭐예요?','제육볶음이다!','국 많이 주세요~','잘 먹겠습니다!']));return true}
 if(u.cf===2){if(walk(p,u.cseat.x,u.cseat.z,3,dt)){u.cf=3;p.position.set(u.cseat.x,.28,u.cseat.z);p.rotation.y=u.cseat.ry;if(u.tray){u.tray.position.set(0,.98,.55)}}return true}
 if(u.cf===3){u.tt=(u.tt||0)+dt;setPose(p,'sit',u.tt);p.rotation.y=u.cseat.ry;u.armR.rotation.x=-1.1+Math.sin(u.tt*3)*.4;if(Math.random()<dt*.03)wfSay(p,pick2(['맛있다!','오후에 순찰 나가요?','밥이 꿀맛이네','디저트는 귤!']));return true}
 if(u.cf===4){u.tt=(u.tt||0)+dt;setPose(p,'stand');return true}
 return true}
function wfBreak(p,dt){const W=R&&R.wf,u=p.userData;if(!W||!p.visible)return false;const h=u.hh,T=performance.now()/1000,ph=(T+h*3.7)%140,on=(h%4===1)&&ph<34;
 if(!on){if(u.brk){wfRelease(p);setPose(p,'stand');u.st=null;u.tgt=null}return false}
 if(!u.brk){const order=['tm','pp','bench','bag','sofa','tm','pp'].slice(h%5);const sl=order.map(k=>W.sl.find(q=>q.k===k&&!q.busy)).find(Boolean);if(!sl)return false;if(u.seat){u.seat.busy=0;u.seat=null}u.st=null;u.tgt=null;u.wait=0;sl.busy=p;u.brk=sl;u.brkAt=0;if(Math.random()<.5)wfSay(p,pick2({tm:['달리기 한 판!','체력검정 대비!'],pp:['탁구 한 게임?','스매시 간다!'],bench:['오늘은 가슴 운동','한 세트만 더!'],bag:['스트레스 해소!','잽! 잽!'],sofa:['뉴스 좀 볼까','잠깐 쉬었다 할게요']}[sl.k]))}
 const sl=u.brk;if(!u.brkAt){if(walk(p,sl.x,sl.z,3.6,dt)){u.brkAt=1;p.position.set(sl.x,.28,sl.z);p.rotation.y=sl.ry}return true}
 u.tt=(u.tt||0)+dt;const t=u.tt;p.rotation.y=sl.ry;
 if(sl.k==='tm'){p.position.y=.46;const a=Math.sin(t*9)*.7;u.legL.rotation.x=a;u.legR.rotation.x=-a;u.armL.rotation.x=-a*.8;u.armR.rotation.x=a*.8}
 else if(sl.k==='bench'){setPose(p,'sit',t);const a=-2.7+Math.sin(t*2.6)*.45;u.armL.rotation.x=u.armR.rotation.x=a;if(W.bar)W.bar.position.y=1.54+Math.sin(t*2.6)*.18}
 else if(sl.k==='bag'){setPose(p,'stand');const a=Math.sin(t*7);u.armL.rotation.x=-1.5+Math.max(0,a)*.9;u.armR.rotation.x=-1.5+Math.max(0,-a)*.9;if(W.bag)W.bag.rotation.x=Math.sin(t*7)*.08}
 else if(sl.k==='pp'){setPose(p,'stand');u.armR.rotation.x=-.9+Math.sin(t*4+(sl.side?Math.PI:0))*.7}
 else if(sl.k==='sofa'){setPose(p,'sit',t);p.position.y=.35}
 return true}
function wfStep(dt){const W=R&&R.wf;if(!W)return;const T=performance.now()/1000;for(const c of W.cooks){const u=c.userData;if(u.armR)u.armR.rotation.x=-1+Math.sin(T*3+c.position.x)*.5}
 const a=W.sl.filter(q=>q.k==='pp'&&q.busy&&q.busy.userData&&q.busy.userData.brkAt);if(a.length===2){const f=(T*.9)%2,k=f<1?f:2-f;W.ball.visible=true;W.ball.position.set(12.9+k*3.4,1.1+Math.sin(k*Math.PI)*.55,WZ-1+Math.sin(T*1.7)*.35)}else W.ball.visible=false}
// commute car procession (08:00 arrive, 18:00 leave)
const CMC=[];function cmStep(dt){const S=api.S&&api.S();const m=S?S.min%1440:600;const arr=m>=470&&m<530,lv=m>=1080&&m<1140;NX.cm=(NX.cm??0)-dt;
 if((arr||lv)&&NX.cm<=0&&CMC.length<6){NX.cm=2.6+Math.random()*2;const g=new THREE.Group();const cc=[0xf2f2f2,0x2a2a2e,0x8a8e96,0x1d3a6a,0x8a2020,0xe8c040,0x3a8a5a,0xff9ab8][(Math.random()*8)|0];box(4.2,.7,1.9,cc,0,.55,0,g);box(2.4,.62,1.7,cc,-.2,1.2,0,g);box(2.42,.46,1.72,0x1e2a3a,-.2,1.18,0,g);for(const wx of [-1.3,1.3])for(const wz of [-.85,.85]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.24,12),mat(0x111111));w.rotation.x=Math.PI/2;w.position.set(wx,.36,wz);g.add(w)}for(const sd of [-1,1]){const hl=new THREE.Mesh(new THREE.BoxGeometry(.08,.2,.4),new THREE.MeshStandardMaterial({color:0xfff4c8,emissive:0xfff4c8,emissiveIntensity:.9}));hl.position.set(2.12,.7,sd*.6);g.add(hl)}g.scale.set(.86,1.15,1);root.add(g);
  const west=Math.random()<.5,ex=west?-62:62;g.userData.path=arr?[[ex,22.6],[32,22.6],[32,14],[32,7]]:[[32,7],[32,14],[32,22.6],[ex,22.6]];g.userData.pi=1;g.position.set(g.userData.path[0][0],.22,g.userData.path[0][1]);CMC.push(g);if(Math.random()<.35){const lb=label(arr?(document.documentElement.lang==='en'?'Morning!':'출근했습니다!'):(document.documentElement.lang==='en'?'See you tomorrow!':'퇴근합니다~'),'','#7ad0ff');lb.scale.set(3.6,1.1,1);lb.position.set(0,3.2,0);g.add(lb);setTimeout(()=>{g.remove(lb)},2600)}}
 for(let i=CMC.length-1;i>=0;i--){const g=CMC[i],u=g.userData,q=u.path[u.pi],dx=q[0]-g.position.x,dz=q[1]-g.position.z,d=Math.hypot(dx,dz),sp=9*dt;let blocked=false;for(const o of CMC){if(o===g)continue;const ox=o.position.x-g.position.x,oz=o.position.z-g.position.z;if(Math.hypot(ox,oz)<5.2&&(ox*dx+oz*dz)>0){blocked=true;break}}if(blocked)continue;if(d<=sp){g.position.x=q[0];g.position.z=q[1];u.pi++;if(u.pi>=u.path.length){root.remove(g);CMC.splice(i,1)}continue}g.position.x+=dx/d*sp;g.position.z+=dz/d*sp;g.rotation.y=Math.atan2(-dz,dx)}}
let drag=null,pinch=0,camT={x:-3,z:-6,dist:70,az:.72};
function camApply(){const hd=camT.dist*.83;cam.position.set(camT.x+Math.sin(camT.az)*hd,camT.dist*.78,camT.z+Math.cos(camT.az)*hd);cam.lookAt(camT.x,0,camT.z)}
function pick(ev){const r=ren.domElement.getBoundingClientRect(),v=new THREE.Vector2((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);const rc=new THREE.Raycaster();rc.setFromCamera(v,cam);
 if(PETS){const ph=rc.intersectObjects(PETS,true)[0];if(ph){let o=ph.object;while(o&&!PETS.includes(o))o=o.parent;if(o){tapPet(o);return}}}
 const vis=agents.filter(a=>a.visible&&a.parent);const hit=rc.intersectObjects(vis,true)[0];if(hit){let o=hit.object;while(o&&!vis.includes(o))o=o.parent;if(o){tapPerson(o);return}}
 // forgiving pick: nearest person to the tap ray on the ground
 const pl=new THREE.Plane(new THREE.Vector3(0,1,0),0),p=new THREE.Vector3();rc.ray.intersectPlane(pl,p);if(!p)return;let best=null,bd=1.6;if(PETS)for(const g of PETS){if(Math.hypot(g.position.x-p.x,g.position.z-p.z)<1.1){tapPet(g);return}}for(const a of vis){const d=Math.hypot(a.position.x-p.x,a.position.z-p.z);if(d<bd){bd=d;best=a}}if(best){tapPerson(best);return}
 const r0=RL.find(r=>Math.abs(p.x-r.x)<r.w/2&&Math.abs(p.z-r.z)<r.d/2);if(r0){api.dept(r0.id);return}const x0=XL.find(r=>Math.abs(p.x-r.x)<r.w/2&&Math.abs(p.z-r.z)<r.d/2);if(x0)tapRoom(x0)}
function bindInput(el){const pts=new Map();let moved=0;
 el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;if(pts.size===2){const a=[...pts.values()];pinch=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}});
 el.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId),dx=e.clientX-p.x,dy=e.clientY-p.y;
  if(pts.size===1){moved+=Math.abs(dx)+Math.abs(dy);const k=camT.dist/560,ca=Math.cos(camT.az),sa=Math.sin(camT.az);camT.x=Math.max(-46,Math.min(40,camT.x-ca*dx*k-sa*dy*k*1.3));camT.z=Math.max(-44,Math.min(35,camT.z+sa*dx*k-ca*dy*k*1.3));camApply()}
  p.x=e.clientX;p.y=e.clientY;if(pts.size===2){moved=99;const a=[...pts.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);camT.dist=Math.max(22,Math.min(110,camT.dist*pinch/d));pinch=d;camApply()}});
 const up=e=>{if(pts.size===1&&moved<8)pick(e);pts.delete(e.pointerId)};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',e=>pts.delete(e.pointerId));
 el.addEventListener('wheel',e=>{e.preventDefault();camT.dist=Math.max(22,Math.min(110,camT.dist*(e.deltaY>0?1.1:.9)));camApply()},{passive:false})}
let FE=null;function loop(){raf=requestAnimationFrame(loop);if(document.hidden||(window.MUMU&&MUMU.RT&&MUMU.RT.field)||LOST){clock.getDelta();return}const dt=Math.min(.05,clock.getDelta());gqApply(ren,[R.sun]);gqTick(dt);FE=FE||document.getElementById('field');if(FE&&!FE.hidden&&FE.style.display!=='none'&&FE.offsetWidth>0)return;if(ui.clientWidth<2)return;try{step(dt)}catch(e){console.error(e)}(SHF=(SHF+1)%(gqLv==='low'?6:gqLv==='mid'?3:2),SHF===0&&(ren.shadowMap.needsUpdate=true)),ren.render(scene,cam)}
function resize(){if(!ren)return;const w=ui.clientWidth,h=ui.clientHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
export function openHQ(a){api=a;ui=document.getElementById('hq3');ui.hidden=false;
 if(!R){R={};scene=new THREE.Scene();scene.background=new THREE.Color(0x9ccbee);scene.fog=new THREE.Fog(0x9ccbee,90,190);
  cam=new THREE.PerspectiveCamera(40,1,.5,400);ren=new THREE.WebGLRenderer({antialias:true,powerPreference:'default'});try{ren.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();LOST=1;console.warn('HQ webgl lost');try{window.MUMU&&MUMU.hq3Lost&&MUMU.hq3Lost()}catch(x){}},false);ren.domElement.addEventListener('webglcontextrestored',()=>{LOST=0},false)}catch(e){}ren.setPixelRatio(Math.min(2,devicePixelRatio||1));ren.shadowMap.enabled=true;ren.shadowMap.autoUpdate=false;ren.shadowMap.needsUpdate=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;ren.outputColorSpace=THREE.SRGBColorSpace;
  ui.querySelector('#hq3c').appendChild(ren.domElement);ren.domElement.style.cssText='width:100%;height:100%;display:block;touch-action:none';
  R.hemi=new THREE.HemisphereLight(0xdfefff,0x6a8a5a,1.1);scene.add(R.hemi);R.sun=new THREE.DirectionalLight(0xfff2dd,2.6);R.sun.position.set(30,55,25);R.sun.castShadow=true;R.sun.shadow.mapSize.set(2048,2048);const sc=R.sun.shadow.camera;sc.left=-50;sc.right=50;sc.top=50;sc.bottom=-50;sc.near=10;sc.far=140;R.sun.shadow.bias=-.0006;R.sun.shadow.normalBias=.04;scene.add(R.sun);
  try{scene.environment=makeEnv(ren);scene.environmentIntensity=.6}catch(e){}root=new THREE.Group();scene.add(root);clock=new THREE.Clock();buildStatic();refresh(true);bindInput(ren.domElement);addEventListener('resize',resize);if(ui.clientWidth<ui.clientHeight){camT.dist=92;camT.az=1.32;camT.x=-2;camT.z=-8}camApply()}
 resize();if(!raf){clock.getDelta();loop()}}
export function _cam(x,z,d,az){camT.x=x;camT.z=z;if(d)camT.dist=d;if(az!=null)camT.az=az;camApply()}
export function _wfTp(){for(const a of agents){const u=a.userData;if(u.cf===0)a.position.set(u.cfx,.28,WZ-3.2);else if(u.cf===1&&R.wf)a.position.set(R.wf.line[1],.28,WZ-3.2);if(u.cf===2&&u.cseat)a.position.set(u.cseat.x,.28,u.cseat.z);if(u.brk&&!u.brkAt)a.position.set(u.brk.x,.28,u.brk.z)}}
export function _wf(){const W=R&&R.wf;return W?{cf:agents.filter(a=>a.userData.cf!=null).map(a=>a.userData.cf+':'+a.position.x.toFixed(0)+','+a.position.z.toFixed(0)).slice(0,8),md:agents.filter(a=>a.userData.md).map(a=>a.userData.md).slice(0,5),cs:W.cs.filter(q=>q.busy).length,sl:W.sl.filter(q=>q.busy).map(q=>q.k),cm:CMC.length,ball:W.ball.visible}:null}
export function zoom(k){camT.dist=Math.max(22,Math.min(110,camT.dist*k));camApply()}
export function closeHQ(){if(ui)ui.hidden=true;if(raf){cancelAnimationFrame(raf);raf=0}}
export function hqStats(){return {agents:agents.length,cars:cars.length,calls:ren?ren.info.render.calls:0,tris:ren?ren.info.render.triangles:0}}
export function _tapAgent(i){const a=agents.filter(x=>x.visible)[i||0];if(a)tapPerson(a);return !!a}
export function _pets(){return PETS?PETS.map(g=>[g.userData.kind,+g.position.x.toFixed(1),+g.position.z.toFixed(1)]):null}
export function _tapPet(i){if(PETS&&PETS[i]){tapPet(PETS[i]);return true}return false}
export function _focusPet(i,d){const g=PETS&&PETS[i];if(!g)return;camT.x=g.position.x;camT.z=g.position.z;camT.dist=d||24;camApply()}
