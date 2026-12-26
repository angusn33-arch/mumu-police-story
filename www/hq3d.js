// MUMU 3D HQ — low-poly 3D view of the police HQ operations pipeline (three.js)
import * as THREE from './three.module.min.js';

let R=null,scene,cam,ren,clock,raf=0,root,ui,api,rooms=[],agents=[],cars=[],pops=[],t=0,spawnT=0,carT=0,lastLv='';
const COL={floor:0xe9e4d8,wall:0xf4f1ea,trim:0x2c3f86,grass:0x7cc46a,road:0x4a4e57,walk:0xc9c3b6,navy:0x23336e,cap:0x1a2350,skin:0xf0c8a0,orange:0xff8a2a};
const RL=[ // room layout (x,z centre, w,d) — front row then back row
 {id:'call',x:-14,z:6,w:12,d:10,fl:0xdfe8f5},{id:'inv',x:0,z:6,w:12,d:10,fl:0xe8e0d0},{id:'csi',x:14,z:6,w:12,d:10,fl:0xe2f2ec},
 {id:'arr',x:-14,z:-6,w:12,d:10,fl:0xb9bcc4},{id:'cell',x:0,z:-6,w:12,d:10,fl:0xcfcfd4},{id:'intr',x:14,z:-6,w:12,d:10,fl:0xd8d2e6}];
const M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.82,metalness:.02});
const MC=new Map();const mat=c=>{let m=MC.get(c);if(!m){m=M(c);MC.set(c,m)}return m};
function box(w,h,d,c,x=0,y=0,z=0,p=root){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y+h/2,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}
function cyl(r,h,c,x=0,y=0,z=0,p=root,seg=12){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg),mat(c));m.position.set(x,y+h/2,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}
function label(text,sub,color){const c=document.createElement('canvas');c.width=512;c.height=160;const g=c.getContext('2d');g.fillStyle='rgba(16,24,60,.88)';const r=36;g.beginPath();g.roundRect(8,8,496,144,r);g.fill();g.lineWidth=6;g.strokeStyle=color||'#f5c518';g.stroke();
 g.fillStyle='#fff';g.font='bold 54px "Do Hyeon",sans-serif';g.textAlign='center';g.fillText(text,256,74);g.fillStyle='#ffe066';g.font='bold 40px "Do Hyeon",sans-serif';g.fillText(sub||'',256,128);
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false}));s.scale.set(7.2,2.25,1);s.renderOrder=10;return s}
function person(kind,col){const g=new THREE.Group();const body=kind==='crim'?COL.orange:kind==='pol'?COL.navy:col;
 const legL=box(.32,.7,.34,kind==='crim'?COL.orange:0x2a2d36,-.2,0,0,g),legR=box(.32,.7,.34,kind==='crim'?COL.orange:0x2a2d36,.2,0,0,g);
 const torso=box(.85,.9,.5,body,0,.7,0,g);box(.22,.75,.3,body,-.55,.8,0,g);box(.22,.75,.3,body,.55,.8,0,g);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.38,14,10),mat(COL.skin));head.position.y=1.95;head.castShadow=true;g.add(head);
 if(kind==='pol'){box(.8,.18,.8,COL.cap,0,2.22,0,g);box(.5,.06,.3,0x111111,0,2.2,.42,g);box(.18,.18,.04,0xf5c518,0,2.3,.4,g);box(.2,.2,.04,0xf5c518,-.2,1.35,.26,g)}
 else if(kind==='crim'){box(.86,.12,.52,0x222222,0,1.15,0,g)}else{const hc=[0x2a1f18,0x5a3a20,0x111111,0x8a6a40][Math.random()*4|0];const h=new THREE.Mesh(new THREE.SphereGeometry(.4,12,8,0,Math.PI*2,0,Math.PI*.55),mat(hc));h.position.y=2.0;g.add(h)}
 g.userData={legL,legR,torso,ph:Math.random()*6};root.add(g);return g}
function car(){const g=new THREE.Group();box(2.2,.7,4.2,0xffffff,0,.35,0,g);box(2.24,.12,4.24,COL.navy,0,.75,0,g);box(1.9,.7,2.2,0x1d2a55,0,1.05,-.2,g);box(1.92,.08,2.22,0xffffff,0,1.75,-.2,g);
 const bar=box(1.1,.22,.35,0x222222,0,1.83,-.2,g);const lr=box(.5,.2,.36,0xff2a2a,-.3,1.85,-.2,g),lb=box(.5,.2,.36,0x2a5aff,.3,1.85,-.2,g);
 for(const[x,z]of[[-1.05,1.3],[1.05,1.3],[-1.05,-1.3],[1.05,-1.3]])cyl(.42,.36,0x111111,x,.05,z,g).rotation.z=Math.PI/2;
 box(1.6,.2,.05,0xfff3b0,0,.55,2.11,g);g.userData={lr,lb};root.add(g);return g}
function buildStatic(){
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(220,220),mat(COL.grass));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;root.add(gr);
 box(220,.06,14,COL.road,0,0,24);for(let x=-100;x<100;x+=8)box(4,.07,.35,0xf5f0d0,x,0,24);box(220,.12,4,COL.walk,0,0,15.5);
 box(48,.25,26,0xd6d0c4,0,0,0);
 // outer walls (low cutaway)
 const W=COL.wall;box(46,1.6,.5,W,0,0,-12.75);box(.5,1.6,26,W,-23,0,0);box(.5,1.6,26,W,23,0,0);box(17,1.6,.5,W,-14.5,0,12.75);box(17,1.6,.5,W,14.5,0,12.75);
 // lobby + entrance
 box(10,.27,6,0xf2ead8,0,0,15.5-4.2);box(3,.6,1.2,0x8a5a34,0,.27,11.2);
 const sign=box(12,1.6,.4,COL.trim,0,1.6,12.9);const tx=label('POLICE','MUMU HQ','#5aa0ff');tx.position.set(0,3.6,13.2);tx.scale.set(8,2.5,1);root.add(tx);
 for(const r of RL){const fl=box(r.w-.4,.28,r.d-.4,r.fl,r.x,0,r.z);r.g=new THREE.Group();root.add(r.g);
  box(r.w,1.2,.3,W,r.x,0,r.z-r.d/2);box(.3,1.2,r.d,W,r.x-r.w/2,0,r.z);}
 // garage door to road
 box(6,.29,8,0x9a9ea8,-14,0,-6);
 // trees and lamp posts
 for(let i=0;i<10;i++){const x=-34+i*7.5,z=19.2;if(Math.abs(x)<4)continue;cyl(.25,1.4,0x7a5232,x,0,z);const c=new THREE.Mesh(new THREE.IcosahedronGeometry(1.3,0),mat(0x4f9a4a));c.position.set(x,2.4,z);c.castShadow=true;root.add(c)}
 for(const[x,z]of[[-30,-18],[30,-18],[-32,4],[32,4],[-30,30],[34,32]]){cyl(.3,1.6,0x7a5232,x,0,z);const c=new THREE.Mesh(new THREE.IcosahedronGeometry(1.8,0),mat(0x5aa856));c.position.set(x,2.8,z);c.castShadow=true;root.add(c)}
 for(let x=-40;x<=40;x+=20){cyl(.12,4.2,0x3a3f4a,x,0,17.6);box(1.2,.14,.3,0x3a3f4a,x+.5,4.2,17.6);const l=new THREE.PointLight(0xffd9a0,0,14,1.6);l.position.set(x+1,4,17.6);root.add(l);(R.lamps=R.lamps||[]).push(l)}
 // neighbour buildings for depth
 for(const[x,z,w,d,h,c]of[[-44,-8,14,18,7,0xd8c8b0],[44,-8,14,18,9,0xc8d0dc],[-46,40,16,12,5,0xe0d4c0],[0,44,24,10,8,0xd0c4d8],[46,40,14,12,6,0xc8dcd0]]){box(w,h,d,c,x,0,z);box(w+.4,.4,d+.4,0x8a8f99,x,h,z);for(let k=1;k<h;k+=2)box(w+.05,.6,d*.8,0x9ab8d8,x,k,z)}
}
function furnish(r,lv,w){r.g.clear();const g=r.g,x0=r.x,z0=r.z,n=Math.min(8,Math.max(1,w));
 const desk=(x,z,mon)=>{box(1.6,.75,.9,0xb8895a,x,.28,z,g);if(mon){box(.9,.6,.08,0x1b2440,x,1.03,z-.25,g);box(.82,.5,.02,0x5aa0ff,x,1.08,z-.2,g)}box(.6,.5,.6,0x2c3f86,x,.28,z+.8,g)};
 if(r.id==='call'){for(let i=0;i<n;i++)desk(x0-4+(i%4)*2.6,z0-2.2+(i>>2)*3.2,1);box(5,2,.2,0x1b2440,x0,1.2,z0-4.6,g);box(4.6,1.6,.05,0x2a5aff,x0,1.4,z0-4.5,g)}
 if(r.id==='inv'){for(let i=0;i<n;i++)desk(x0-4+(i%4)*2.6,z0-1.6+(i>>2)*3.2,i%2===0);const bd=box(4,2.2,.15,0xf2efe6,x0,1.1,z0-4.6,g);for(let k=0;k<6;k++)box(.5,.4,.04,0xffe066,x0-1.6+k*.65,1.5+(k%2)*.7,z0-4.5,g);box(3.4,.04,.04,0xff3030,x0,2.1,z0-4.48,g)}
 if(r.id==='csi'){for(let i=0;i<n;i++){const x=x0-4+(i%4)*2.6,z=z0-1.8+(i>>2)*3.2;box(1.8,.9,.9,0xe8edf2,x,.28,z,g);cyl(.12,.4,0x4ad8a0,x-.4,1.18,z,g);cyl(.1,.5,0xd04ad8,x+.3,1.18,z,g)}box(1.2,2.2,1,0xc8d0d8,x0+4.6,.28,z0-3.8,g)}
 if(r.id==='arr'){for(let i=0;i<Math.min(3,1+Math.floor(lv/2));i++){box(.12,.02,4.6,0xffffff,x0-4.2+i*3,.3,z0,g)}box(1.4,1.6,.8,0x8a8f99,x0+4.6,.28,z0-4,g)}
 if(r.id==='cell'){const cells=Math.min(4,1+Math.floor((lv+w)/3));for(let i=0;i<cells;i++){const x=x0-4.5+i*3;box(.1,1.6,3,0x8a8f99,x-1.4,.28,z0-3,g);for(let k=0;k<7;k++)cyl(.04,1.6,0x6a6f7a,x-1.2+k*.4,.28,z0-1.5,g,6);box(1.2,.35,.6,0x8a6a4a,x,.28,z0-4,g)}}
 if(r.id==='intr'){box(2,.75,1.1,0x6a6f7a,x0,.28,z0-1,g);box(.6,.5,.6,0x2c3f86,x0,.28,z0-2.1,g);box(.6,.5,.6,0x555555,x0,.28,z0+.1,g);const gl=new THREE.Mesh(new THREE.BoxGeometry(5,1.6,.1),new THREE.MeshStandardMaterial({color:0x6ab0ff,transparent:true,opacity:.35}));gl.position.set(x0,1.1,z0+3);g.add(gl);const lamp=new THREE.PointLight(0xfff0c0,6,8,1.5);lamp.position.set(x0,3,z0-1);g.add(lamp)}
 const q=api.ops().st[r.id];if(q.bu&&Date.now()<q.bu){for(let k=0;k<4;k++){cyl(.25,.8,0xff7a1a,x0-4+k*2.6,.28,z0+3.8,g,8)}box(r.w-1,.12,.12,0xffd23a,x0,1.6,z0+4.3,g)}
 const d=api.OSTG.find(s=>s.id===r.id);if(r.lab)root.remove(r.lab);r.lab=label(`${d.e} ${d.n}`,`Lv.${q.lv} · ${api.rate(r.id)}/h`);r.lab.position.set(x0,4.4,z0);root.add(r.lab);
 r.workers=r.workers||[];while(r.workers.length<n){const p=person('pol');p.position.set(x0+(Math.random()-.5)*8,.28,z0+(Math.random()-.5)*6);p.userData.home=r;p.userData.tgt=null;p.userData.wait=Math.random()*3;r.workers.push(p);agents.push(p)}
 while(r.workers.length>n){const p=r.workers.pop();root.remove(p);agents.splice(agents.indexOf(p),1)}}
function refresh(force){const o=api.ops(),key=JSON.stringify(o.st)+'|'+o.dist;if(!force&&key===lastLv)return;lastLv=key;for(const r of RL){const q=o.st[r.id];furnish(r,q.lv,q.w)}}
function walk(p,tx,tz,sp,dt){const dx=tx-p.position.x,dz=tz-p.position.z,d=Math.hypot(dx,dz);const u=p.userData;if(d<.15){u.legL.rotation.x=u.legR.rotation.x=0;return true}
 const s=Math.min(d,sp*dt);p.position.x+=dx/d*s;p.position.z+=dz/d*s;p.rotation.y=Math.atan2(dx,dz);u.ph+=dt*sp*2.2;const a=Math.sin(u.ph)*.6;u.legL.rotation.x=a;u.legR.rotation.x=-a;u.torso.position.y=.7+Math.abs(Math.sin(u.ph))*.05;return false}
const room=id=>RL.find(r=>r.id===id);
function spawnCitizen(){const cols=[0xe05a5a,0x5aa0e0,0x7ad05a,0xe0c05a,0xb05ad0,0x5ad0c0,0xf08a3a];const p=person('cit',cols[Math.random()*cols.length|0]);p.position.set(-40+Math.random()*80,.12,15.5);p.userData.path=[[0,15],[0,11.8],[room('call').x+2,room('call').z+3],[0,11.8],[0,15],[Math.random()<.5?-45:45,15.5]];p.userData.pi=0;p.userData.cit=1;agents.push(p)}
function spawnCarRun(){const c=car();c.position.set(-14,.3,-6);c.rotation.y=0;c.userData.st='out';c.userData.path=[[-14,4],[-14,22],[50,22]];c.userData.pi=0;cars.push(c)}
function coin(x,z,txt){const c=document.createElement('canvas');c.width=256;c.height=96;const g=c.getContext('2d');g.font='bold 60px "Do Hyeon",sans-serif';g.textAlign='center';g.lineWidth=8;g.strokeStyle='#6a4a00';g.strokeText(txt,128,70);g.fillStyle='#ffe066';g.fillText(txt,128,70);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true}));s.scale.set(3.6,1.35,1);s.position.set(x,3,z);s.renderOrder=11;root.add(s);pops.push({s,t:0})}
function step(dt){t+=dt;const f=api.flow();
 spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.6,6-f.mn/40);if(agents.filter(a=>a.userData.cit).length<14)spawnCitizen()}
 carT-=dt;if(carT<=0){carT=Math.max(4,18-f.r[3]/12);if(cars.length<4)spawnCarRun()}
 for(let i=agents.length-1;i>=0;i--){const p=agents[i],u=p.userData;
  if(u.cit||u.crim){const w=u.path[u.pi];if(walk(p,w[0],w[1],u.crim?2.2:3,dt)){u.pi++;if(u.cit&&u.pi===3){coin(p.position.x,p.position.z,'📁')}if(u.pi>=u.path.length){root.remove(p);agents.splice(i,1)}}continue}
  if(u.home){if(u.wait>0){u.wait-=dt;continue}if(!u.tgt){const r=u.home;u.tgt=[r.x+(Math.random()-.5)*(r.w-3),r.z+(Math.random()-.5)*(r.d-3)];if(Math.random()<.18){const o=RL[(RL.indexOf(r)+1)%RL.length];u.tgt=[o.x+(Math.random()-.5)*4,o.z+(Math.random()-.5)*3];u.vis=1}}
   if(walk(p,u.tgt[0],u.tgt[1],2.6,dt)){u.wait=1+Math.random()*4;if(u.vis){u.vis=0;u.tgt=null;u.back=1}else u.tgt=null}}}
 for(let i=cars.length-1;i>=0;i--){const c=cars[i],u=c.userData,w=u.path[u.pi];const dx=w[0]-c.position.x,dz=w[1]-c.position.z,d=Math.hypot(dx,dz),sp=u.st==='out'?14:12;
  const on=(t*6|0)%2;u.lr.material=mat(on?0xff2a2a:0x551111);u.lb.material=mat(on?0x112255:0x2a5aff);
  if(d<.3){u.pi++;if(u.pi>=u.path.length){if(u.st==='out'){u.st='back';u.path=[[-50,22],[-14,22],[-14,4],[-14,-6]];u.pi=0;c.position.set(-60,.3,22)}else{const p=person('crim');p.position.set(-12,.28,-6);const cr=room('cell');p.userData.crim=1;p.userData.path=[[-8,-6],[cr.x-3+Math.random()*6,cr.z-2],[room('intr').x,room('intr').z+.1],[room('intr').x+3,room('intr').z+2],[20,11.5],[0,11.8],[0,15],[45,15.5]];p.userData.pi=0;agents.push(p);coin(-14,-6,'+'+Math.round(f.val));root.remove(c);cars.splice(i,1)}}continue}
  c.position.x+=dx/d*Math.min(d,sp*dt);c.position.z+=dz/d*Math.min(d,sp*dt);c.rotation.y=Math.atan2(dx,dz)}
 for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.t+=dt;q.s.position.y=3+q.t*2;q.s.material.opacity=Math.max(0,1-q.t/1.6);if(q.t>1.6){root.remove(q.s);pops.splice(i,1)}}
 if((t*2|0)!==((t-dt)*2|0))refresh(false);
 if((t|0)!==((t-dt)|0)){for(const r of RL){const q=api.ops().st[r.id];if(r.lab&&r._r!==api.rate(r.id)+'_'+q.lv){r._r=api.rate(r.id)+'_'+q.lv;root.remove(r.lab);const d=api.OSTG.find(s=>s.id===r.id);r.lab=label(`${d.e} ${d.n}`,`Lv.${q.lv} · ${api.rate(r.id)}/h`,f.bi===RL.indexOf(r)?'#ff5a4a':'#f5c518');r.lab.position.set(r.x,4.4,r.z);root.add(r.lab)}}
  const hdr=ui.querySelector('#hq3hdr');if(hdr)hdr.textContent=api.hdr()}
 const S=api.S(),h=(S.min||480)/60,night=h>=20||h<5.5?1:h>=18?(h-18)/2:h<7?(7-h)/1.5:0;R.sun.intensity=2.6*(1-night*.8);R.hemi.intensity=1.1*(1-night*.55);for(const l of R.lamps)l.intensity=night*30;scene.background.setHSL(.58,.55,.72-night*.55)}
let drag=null,pinch=0,camT={x:0,z:4,dist:58,az:.72};
function camApply(){const hd=camT.dist*.83;cam.position.set(camT.x+Math.sin(camT.az)*hd,camT.dist*.78,camT.z+Math.cos(camT.az)*hd);cam.lookAt(camT.x,0,camT.z)}
function pick(ev){const r=ren.domElement.getBoundingClientRect(),v=new THREE.Vector2((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);const rc=new THREE.Raycaster();rc.setFromCamera(v,cam);const pl=new THREE.Plane(new THREE.Vector3(0,1,0),0),p=new THREE.Vector3();rc.ray.intersectPlane(pl,p);if(!p)return;
 const r0=RL.find(r=>Math.abs(p.x-r.x)<r.w/2&&Math.abs(p.z-r.z)<r.d/2);if(r0)api.dept(r0.id)}
function bindInput(el){const pts=new Map();let moved=0;
 el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;if(pts.size===2){const a=[...pts.values()];pinch=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}});
 el.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId),dx=e.clientX-p.x,dy=e.clientY-p.y;
  if(pts.size===1){moved+=Math.abs(dx)+Math.abs(dy);const k=camT.dist/560,ca=Math.cos(camT.az),sa=Math.sin(camT.az);camT.x=Math.max(-40,Math.min(40,camT.x-ca*dx*k-sa*dy*k*1.3));camT.z=Math.max(-25,Math.min(35,camT.z+sa*dx*k-ca*dy*k*1.3));camApply()}
  p.x=e.clientX;p.y=e.clientY;if(pts.size===2){moved=99;const a=[...pts.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);camT.dist=Math.max(22,Math.min(110,camT.dist*pinch/d));pinch=d;camApply()}});
 const up=e=>{if(pts.size===1&&moved<8)pick(e);pts.delete(e.pointerId)};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',e=>pts.delete(e.pointerId));
 el.addEventListener('wheel',e=>{e.preventDefault();camT.dist=Math.max(22,Math.min(110,camT.dist*(e.deltaY>0?1.1:.9)));camApply()},{passive:false})}
function loop(){raf=requestAnimationFrame(loop);const dt=Math.min(.05,clock.getDelta());try{step(dt)}catch(e){console.error(e)}ren.render(scene,cam)}
function resize(){if(!ren)return;const w=ui.clientWidth,h=ui.clientHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
export function openHQ(a){api=a;ui=document.getElementById('hq3');ui.hidden=false;
 if(!R){R={};scene=new THREE.Scene();scene.background=new THREE.Color(0x9ccbee);scene.fog=new THREE.Fog(0x9ccbee,90,190);
  cam=new THREE.PerspectiveCamera(40,1,.5,400);ren=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(2,devicePixelRatio||1));ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;ren.outputColorSpace=THREE.SRGBColorSpace;
  ui.querySelector('#hq3c').appendChild(ren.domElement);ren.domElement.style.cssText='width:100%;height:100%;display:block;touch-action:none';
  R.hemi=new THREE.HemisphereLight(0xdfefff,0x6a8a5a,1.1);scene.add(R.hemi);R.sun=new THREE.DirectionalLight(0xfff2dd,2.6);R.sun.position.set(30,55,25);R.sun.castShadow=true;R.sun.shadow.mapSize.set(2048,2048);const sc=R.sun.shadow.camera;sc.left=-50;sc.right=50;sc.top=50;sc.bottom=-50;sc.near=10;sc.far=140;R.sun.shadow.bias=-.0006;R.sun.shadow.normalBias=.04;scene.add(R.sun);
  root=new THREE.Group();scene.add(root);clock=new THREE.Clock();buildStatic();refresh(true);bindInput(ren.domElement);addEventListener('resize',resize);if(ui.clientWidth<ui.clientHeight){camT.dist=70;camT.az=1.32;camT.x=0;camT.z=1}camApply()}
 resize();if(!raf){clock.getDelta();loop()}}
export function closeHQ(){if(ui)ui.hidden=true;if(raf){cancelAnimationFrame(raf);raf=0}}
export function hqStats(){return {agents:agents.length,cars:cars.length,calls:ren?ren.info.render.calls:0,tris:ren?ren.info.render.triangles:0}}
