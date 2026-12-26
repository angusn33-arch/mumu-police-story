// MUMU 3D City — renders the live field simulation (roads, buildings, traffic, pedestrians, player) in 3D with three.js
import * as THREE from './three.module.min.js';

let F=null,on=false,ren,scene,cam,raf=0,clock,host,cvs,hemi,sun,ground,gCan,gTex,gO={x:-1e9,y:-1e9},bld=new Map(),facTex=null,roofMats=new Map();
let carBody,carCab,carBar,carWin,pedBody,pedHead,pedLeg,plGrp,plCar;const MAXC=90,MAXP=160,GS=2048;
const tmp=new THREE.Object3D(),col=new THREE.Color();
const JOS=!!window.JOS;
function facade(){if(facTex)return facTex;const c=document.createElement('canvas');c.width=64;c.height=64;const g=c.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,64,64);
 for(let y=8;y<60;y+=28)for(let x=6;x<60;x+=20){g.fillStyle='#55708e';g.fillRect(x,y,14,16);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(x,y,14,4)}g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,60,64,4);
 facTex=new THREE.CanvasTexture(c);facTex.colorSpace=THREE.SRGBColorSpace;facTex.wrapS=facTex.wrapT=THREE.RepeatWrapping;facTex.anisotropy=4;return facTex}
function hexCol(s){try{return new THREE.Color(s||'#9aa0aa')}catch(e){return new THREE.Color('#9aa0aa')}}
function roof(c){const k=c.getHexString();let m=roofMats.get(k);if(!m){m=new THREE.MeshStandardMaterial({color:c.clone().multiplyScalar(.62),roughness:.9});roofMats.set(k,m)}return m}
function makeBld(o){const g=new THREE.Group(),c=hexCol(o.col),h=JOS?(o.kind==='police'?34:18):Math.max(14,(o.H||3)*10);
 const t=facade().clone();t.needsUpdate=true;t.repeat.set(Math.max(1,o.w/22),Math.max(1,h/18));const side=new THREE.MeshStandardMaterial({color:JOS?new THREE.Color('#d8ccae'):c,map:JOS?null:t,roughness:.85});
 const m=new THREE.Mesh(new THREE.BoxGeometry(o.w,h,o.h),[side,side,JOS?side:roof(c),side,side,side]);m.position.set(o.x+o.w/2,h/2,o.y+o.h/2);m.castShadow=m.receiveShadow=true;g.add(m);
 if(JOS){const r=new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT1_2,1,4,1),new THREE.MeshStandardMaterial({color:o.kind==='house'&&o.seed<.55?0xc39a50:0x3e4552,roughness:.9}));r.rotation.y=Math.PI/4;r.scale.set(o.w+14,Math.min(o.w,o.h)*.35+10,o.h+14);r.position.set(o.x+o.w/2,h+r.scale.y/2,o.y+o.h/2);r.castShadow=true;g.add(r)}
 else if(o.H>6){const p=new THREE.Mesh(new THREE.BoxGeometry(o.w*.3,8,o.h*.3),roof(c));p.position.set(o.x+o.w*.62,h+4,o.y+o.h*.4);p.castShadow=true;g.add(p)}
 scene.add(g);return g}
function initPools(){
 const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);const std=c=>new THREE.MeshStandardMaterial({color:c,roughness:.6,metalness:.1});
 carBody=new THREE.InstancedMesh(box(12,6,1),std(0xffffff),MAXC);carCab=new THREE.InstancedMesh(box(10,5,1),std(0xffffff),MAXC);carWin=new THREE.InstancedMesh(box(10.4,2.6,1),new THREE.MeshStandardMaterial({color:0x1e2a40,roughness:.15,metalness:.6}),MAXC);
 carBar=new THREE.InstancedMesh(box(7,1.6,2.4),new THREE.MeshBasicMaterial({color:0xffffff}),MAXC);
 for(const m of [carBody,carCab,carWin,carBar]){m.castShadow=true;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m)}
 pedBody=new THREE.InstancedMesh(new THREE.CylinderGeometry(2.6,2.9,8,8),std(0xffffff),MAXP);pedHead=new THREE.InstancedMesh(new THREE.SphereGeometry(2.4,10,8),std(0xf0c8a0),MAXP);pedLeg=new THREE.InstancedMesh(box(4.6,5,2.4),std(0x2a2d36),MAXP);
 for(const m of [pedBody,pedHead,pedLeg]){m.castShadow=true;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m)}
 plGrp=new THREE.Group();const nb=new THREE.MeshStandardMaterial({color:0x23336e,roughness:.6});const b=new THREE.Mesh(new THREE.CylinderGeometry(3,3.2,9,10),nb);b.position.y=8;const lg=new THREE.Mesh(box(5,5,2.6),new THREE.MeshStandardMaterial({color:0x1c2650}));lg.position.y=2.5;
 const hd=new THREE.Mesh(new THREE.SphereGeometry(2.6,12,10),new THREE.MeshStandardMaterial({color:0xf0c8a0}));hd.position.y=15;const cp=new THREE.Mesh(box(5.6,1.6,5.6),new THREE.MeshStandardMaterial({color:JOS?0x111111:0x1a2350}));cp.position.y=17.4;
 const vest=new THREE.Mesh(new THREE.CylinderGeometry(3.15,3.3,4,10),new THREE.MeshStandardMaterial({color:JOS?0x2b2f3a:0xc8e04a}));vest.position.y=10;const ring=new THREE.Mesh(new THREE.RingGeometry(6,7.5,24),new THREE.MeshBasicMaterial({color:0xffd23a,transparent:true,opacity:.8}));ring.rotation.x=-Math.PI/2;ring.position.y=.6;
 for(const m of [b,lg,hd,cp,vest]){m.castShadow=true;plGrp.add(m)}plGrp.add(ring);scene.add(plGrp)}
function groundUpdate(px,py){const G=F._G(),MP=G.width;if(Math.abs(px-(gO.x+GS/2))<520&&Math.abs(py-(gO.y+GS/2))<520&&gTex)return;
 gO.x=Math.max(0,Math.min(MP-GS,Math.round(px-GS/2)));gO.y=Math.max(0,Math.min(MP-GS,Math.round(py-GS/2)));
 const g=gCan.getContext('2d');g.fillStyle='#3d6b48';g.fillRect(0,0,GS,GS);g.drawImage(G,gO.x,gO.y,GS,GS,0,0,GS,GS);gTex.needsUpdate=true;ground.position.set(gO.x+GS/2,0,gO.y+GS/2)}
function syncBld(px,py){const R2=1100*1100;for(const o of F.BLD){const cx=o.x+o.w/2,cy=o.y+o.h/2,d=(cx-px)**2+(cy-py)**2,has=bld.get(o);
  if(d<R2){if(!has)bld.set(o,makeBld(o))}else if(has&&d>1300*1300){scene.remove(has);has.traverse(m=>{if(m.geometry)m.geometry.dispose()});bld.delete(o)}}}
function syncCars(px,py,T){const FS=F.FS;let n=0;const list=FS.cars.slice();if(F.PL.car&&!list.includes(F.PL.car))list.push(F.PL.car);
 for(const c of list){if(n>=MAXC)break;if(c.gone||c.dead)continue;if(Math.abs(c.x-px)>760||Math.abs(c.y-py)>760)continue;const L=c.l||(c.kind==='bus'||c.kind==='rbus'?40:c.kind==='truck'?30:c.kind==='moto'?12:24),W=c.kind==='moto'?5:12,a=-(c.ang||0);
  tmp.position.set(c.x,3.6,c.y);tmp.rotation.set(0,a,0);tmp.scale.set(W/12,1,L);tmp.updateMatrix();carBody.setMatrixAt(n,tmp.matrix);
  const pc=c.kind==='police'||c.kind==='suv'||c.kind==='uspol'||c.kind==='ussuv';col.set(JOS?'#7a5432':(c.col||'#9aa0aa'));if(c.state==='wreck')col.multiplyScalar(.35);carBody.setColorAt(n,col);
  const fx=Math.sin(c.ang||0),fy=-Math.cos(c.ang||0),cabOff=c.kind==='bus'||c.kind==='rbus'?0:L*.06;tmp.position.set(c.x-fx*cabOff,8.6,c.y-fy*cabOff);tmp.scale.set(W/12*.95,1,c.kind==='bus'||c.kind==='rbus'?L*.96:L*.5);tmp.updateMatrix();carCab.setMatrixAt(n,tmp.matrix);
  col.set(pc&&!JOS?'#1d2a55':(c.col||'#9aa0aa'));carCab.setColorAt(n,col);tmp.position.y=8.9;tmp.scale.x*=1.04;tmp.scale.z*=.9;tmp.updateMatrix();carWin.setMatrixAt(n,tmp.matrix);
  if((pc||c.kind==='amb'||c.kind==='fire')&&!JOS){tmp.position.set(c.x-fx*cabOff,12,c.y-fy*cabOff);tmp.scale.set(1,1,1);tmp.updateMatrix();carBar.setMatrixAt(n,tmp.matrix);const on=c.siren&&((T*8|0)%2);col.set(on?(c.kind==='fire'||c.kind==='amb'?'#ff2020':'#ff2a2a'):c.siren?'#2a5aff':'#3a3a40');carBar.setColorAt(n,col)}
  else{tmp.scale.set(0,0,0);tmp.updateMatrix();carBar.setMatrixAt(n,tmp.matrix)}n++}
 for(const m of [carBody,carCab,carWin,carBar]){m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}
function syncPeds(px,py,T){const FS=F.FS;let n=0;
 for(const p of FS.peds){if(n>=MAXP)break;if(p.gone||p.inB)continue;if(Math.abs(p.x-px)>620||Math.abs(p.y-py)>620)continue;const down=p.down>0||p.state==='caught'&&p.down,a=-(p.ang||0),sc=p.kind==='child'?.72:1;
  const walk=!p.fixed&&!p.pause?Math.sin((p.ph||0)*2):0;
  if(down){tmp.position.set(p.x,2.6,p.y);tmp.rotation.set(Math.PI/2,a,0);tmp.scale.set(sc,sc,sc)}else{tmp.position.set(p.x,(5+4)*sc+Math.abs(walk)*.5,p.y);tmp.rotation.set(0,a,0);tmp.scale.set(sc,sc,sc)}tmp.updateMatrix();pedBody.setMatrixAt(n,tmp.matrix);
  col.set(JOS?(p.kind==='ped'?'#efeadc':'#d8c8a0'):(p.col||'#5a8ad0'));if(p.kind==='thief'||p.kind==='crim')col.set('#ff8a2a');pedBody.setColorAt(n,col);
  if(down){tmp.position.set(p.x+Math.sin(p.ang||0)*9,2.4,p.y-Math.cos(p.ang||0)*9)}else tmp.position.set(p.x,15.4*sc,p.y);tmp.rotation.set(0,a,0);tmp.updateMatrix();pedHead.setMatrixAt(n,tmp.matrix);
  if(down){tmp.scale.set(0,0,0)}else{tmp.position.set(p.x,2.5*sc,p.y);tmp.rotation.set(walk*.5,a,0);tmp.scale.set(sc,sc,sc)}tmp.updateMatrix();pedLeg.setMatrixAt(n,tmp.matrix);n++}
 for(const m of [pedBody,pedHead,pedLeg]){m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}
let camP=new THREE.Vector3(),camL=new THREE.Vector3(),first=true;
function frame(){raf=requestAnimationFrame(frame);if(!on)return;if(host.hidden)return;const FS=F.FS,PL=F.PL,T=FS.t||0;const cv2=host.querySelector('canvas.main');if(F.inside&&F.inside()){if(cvs.style.display!=='none'){cvs.style.display='none';if(cv2)cv2.style.visibility=''}return}else if(cvs.style.display==='none'){cvs.style.display='block';if(cv2)cv2.style.visibility='hidden'}
 const tx=PL.car?PL.car.x:PL.x,ty=PL.car?PL.car.y:PL.y;groundUpdate(tx,ty);syncBld(tx,ty);syncCars(tx,ty,T);syncPeds(tx,ty,T);
 plGrp.visible=!PL.car&&!PL.boat;plGrp.position.set(PL.x,0,PL.y);plGrp.rotation.y=-(PL.ang||0);
 const fz=F.fz?F.fz():1,sp=PL.car?Math.hypot(PL.car.vx||0,PL.car.vy||0):0,dist=(PL.car?330+Math.min(180,sp*.5):270)/fz;
 const want=new THREE.Vector3(tx,dist*1.05,ty+dist*.78),look=new THREE.Vector3(tx,0,ty-dist*.05);if(first){camP.copy(want);camL.copy(look);first=false}camP.lerp(want,.1);camL.lerp(look,.14);cam.position.copy(camP);cam.lookAt(camL);
 sun.position.set(tx+180,320,ty+120);sun.target.position.set(tx,0,ty);sun.target.updateMatrixWorld();
 const night=F.night?F.night():0;sun.intensity=2.4*(1-night*.85);hemi.intensity=1.15*(1-night*.6);scene.background.setRGB(.6*(1-night*.85)+.03,.78*(1-night*.85)+.04,.93*(1-night*.8)+.1);scene.fog.color.copy(scene.background);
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
 cvs.onpointerdown=e=>{if(F.tap){const r=cvs.getBoundingClientRect(),v=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),rc=new THREE.Raycaster();rc.setFromCamera(v,cam);const p=new THREE.Vector3();if(rc.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),p))F.tap(p.x,p.z)}}}
function stop(){on=false;window.C3DON=0;if(raf){cancelAnimationFrame(raf);raf=0}const cv2=host&&host.querySelector('canvas.main');if(cv2)cv2.style.visibility='';if(cvs&&cvs.parentNode)cvs.remove()}
export function toggle(api){F=api;if(on)stop();else start();return on}
export function isOn(){return on}
export function stats(){return ren?{calls:ren.info.render.calls,tris:ren.info.render.triangles,bld:bld.size,cars:carBody.count,peds:pedBody.count}:null}
