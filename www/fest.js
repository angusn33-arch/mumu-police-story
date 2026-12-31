// 새해·연말 축제 공용 모듈: 불꽃놀이 파티클, 귀여운 트리, 전구줄, 말풍선, 해돋이
import * as THREE from './three.module.min.js';
const PAL=[[1,.32,.42],[1,.82,.3],[.42,.78,1],[.55,1,.5],[1,.52,.95],[1,1,1],[.72,.5,1],[1,.6,.18],[.3,1,.9]];
const R=Math.random,pick=a=>a[R()*a.length|0];
let DOT=null;function dot(){if(DOT)return DOT;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
 r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.85)');r.addColorStop(.6,'rgba(255,255,255,.18)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);DOT=new THREE.CanvasTexture(c);return DOT}
const TXC={};function textPts(str,n){const key=str+'|'+n;if(TXC[key])return TXC[key];const c=document.createElement('canvas');c.width=320;c.height=110;const g=c.getContext('2d');g.fillStyle='#fff';g.font='bold 92px "Do Hyeon",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(str,160,58);
 const d=g.getImageData(0,0,320,110).data,out=[];for(let y=0;y<110;y+=3)for(let x=0;x<320;x+=3)if(d[(y*320+x)*4+3]>140)out.push([(x-160)/80,(55-y)/80]);
 for(let i=out.length-1;i>0;i--){const j=R()*(i+1)|0;[out[i],out[j]]=[out[j],out[i]]}return TXC[key]=out.slice(0,n)}
export function makeFest(scene,o={}){const S=o.s||1,N=o.n||1800,BR=o.br||1.7;
 const pos=new Float32Array(N*3),col=new Float32Array(N*3),P=[];for(let i=0;i<N;i++)P.push({l:0,ml:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,r:0,g:0,b:0,dr:1,gr:0,tw:0});
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));
 const mat=new THREE.PointsMaterial({size:(o.size||1.2)*S,map:dot(),vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,sizeAttenuation:true});
 const pts=new THREE.Points(geo,mat);pts.frustumCulled=false;pts.renderOrder=30;scene.add(pts);
 let i0=0,acc=0,live=0,any=false;const shells=[],F={pts,flash:0,count:0,bursts:0,onBurst:null};
 const sp=(x,y,z,vx,vy,vz,life,c,dr,gr,tw)=>{any=true;const p=P[i0];i0=(i0+1)%N;p.x=x;p.y=y;p.z=z;p.vx=vx;p.vy=vy;p.vz=vz;p.l=p.ml=life;p.r=c[0];p.g=c[1];p.b=c[2];p.dr=dr;p.gr=gr;p.tw=tw||0};
 F.launch=function(x,z,type,hy){hy=hy||30*S;if(F.onLaunch)try{F.onLaunch()}catch(e){}shells.push({x,y:(o.y0||0),z,vx:(R()-.5)*2*S,vz:(R()-.5)*2*S,vy:Math.sqrt(30*S*hy+25*S*S)*(.92+R()*.16),type:type||pick(['peony','peony','ring','willow','double','crackle','heart','palm']),c:pick(PAL),c2:pick(PAL),txt:null})};
 F.text=function(x,y,z,str,cam){burst({x,y,z,type:'text',c:[1,.85,.4],c2:[1,1,1],txt:str},cam)};
 const tmpR=new THREE.Vector3(),tmpU=new THREE.Vector3(0,1,0);
 function burst(s,cam){F.flash=Math.min(1.4,F.flash+(s.type==='text'?1:.55));F.bursts++;if(F.onBurst)try{F.onBurst(s)}catch(e){}
  const v=S*17*(o.spd||1);if(cam){tmpR.set(1,0,0).applyQuaternion(cam.quaternion);tmpU.set(0,1,0).applyQuaternion(cam.quaternion)}else{tmpR.set(1,0,0);tmpU.set(0,1,0)}
  const sph=(n,spd,c,life,dr,gr,tw)=>{for(let i=0;i<n;i++){const u=R()*2-1,a=R()*6.283,q=Math.sqrt(1-u*u),k=spd*(.85+R()*.3);sp(s.x,s.y,s.z,q*Math.cos(a)*k,u*k,q*Math.sin(a)*k,life*(.8+R()*.4),c,dr,gr,tw)}};
  switch(s.type){
   case 'ring':{const ax=R()*1.2-.6,az=R()*1.2-.6;for(let i=0;i<72;i++){const a=i/72*6.283,cx=Math.cos(a),cy=Math.sin(a);let vx=cx,vy=cy*Math.cos(ax),vz=cy*Math.sin(ax);const t2=vx*Math.cos(az)-vy*Math.sin(az);vy=vx*Math.sin(az)+vy*Math.cos(az);vx=t2;sp(s.x,s.y,s.z,vx*v,vy*v,vz*v,1.6,s.c,1.5,S*5)}sph(30,v*.45,s.c2,1.2,1.6,S*5);break}
   case 'willow':sph(110,v*.95,[1,.72,.32],3.2,2.3,S*4.2,1);break;
   case 'double':sph(70,v,s.c,1.6,1.5,S*6);sph(50,v*.5,s.c2,1.4,1.5,S*6);break;
   case 'crackle':sph(80,v,s.c,1.4,1.5,S*6);for(let i=0;i<70;i++){const u=R()*2-1,a=R()*6.283,q=Math.sqrt(1-u*u),k=v*.8*R();sp(s.x,s.y,s.z,q*Math.cos(a)*k,u*k,q*Math.sin(a)*k,1.9+R()*.6,[1,1,.85],1.8,S*5,1)}break;
   case 'palm':for(let a=0;a<7;a++){const an=a/7*6.283;for(let i=0;i<14;i++){const k=v*(.4+i/14*.75);sp(s.x,s.y,s.z,Math.cos(an)*k,k*.35,Math.sin(an)*k,2.2,[1,.78,.36],1.6,S*6,1)}}sph(24,v*.3,s.c,1.2,1.5,S*5);break;
   case 'heart':for(let i=0;i<90;i++){const t=i/90*6.283,hx=16*Math.pow(Math.sin(t),3)/16,hy=(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16,k=v*.9;sp(s.x,s.y,s.z,(tmpR.x*hx+tmpU.x*hy)*k,(tmpR.y*hx+tmpU.y*hy)*k,(tmpR.z*hx+tmpU.z*hy)*k,1.9,[1,.38,.6],2.2,S*1.2)}break;
   case 'text':{const L=textPts(s.txt||'2027',420);for(const [hx,hy] of L){const k=v*1.35;sp(s.x,s.y,s.z,(tmpR.x*hx+tmpU.x*hy)*k,(tmpR.y*hx+tmpU.y*hy)*k,(tmpR.z*hx+tmpU.z*hy)*k,3.4+R()*.5,R()<.8?s.c:s.c2,2.6,S*.35,R()<.25?1:0)}break}
   default:sph(100,v,s.c,1.7,1.5,S*6)}}
 F.burst=burst;
 F.step=function(dt,rate,cx,cy,cz,spread,cam){if(rate>0){acc+=dt*rate;while(acc>1){acc-=1;F.launch(cx+(R()-.5)*spread,cz+(R()-.5)*spread*.6,null,cy*(.8+R()*.4))}}
  for(let i=shells.length-1;i>=0;i--){const s=shells[i];s.x+=s.vx*dt;s.z+=s.vz*dt;s.y+=s.vy*dt;s.vy-=S*15*dt;if(R()<.9)sp(s.x,s.y,s.z,(R()-.5)*S,-S*2,(R()-.5)*S,.45,[1,.7,.35],2,S*3);if(s.vy<S*5){burst(s,cam);shells.splice(i,1)}}
  if(!any&&!shells.length&&!live){F.count=0;F.flash=Math.max(0,F.flash-dt*2.2);pts.visible=false;return F.flash}any=false;
  live=0;const ed=Math.exp;for(let i=0;i<N;i++){const p=P[i],j=i*3;if(p.l<=0){if(col[j]||col[j+1]||col[j+2]){col[j]=col[j+1]=col[j+2]=0}continue}live++;p.l-=dt;const d=ed(-p.dr*dt);p.vx*=d;p.vy=p.vy*d-p.gr*dt;p.vz*=d;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
   const rr=Math.max(0,p.l/p.ml);let f=(rr<.3?rr/.3:1)*(.55+.45*rr);if(p.tw&&R()<.45)f*=.15;pos[j]=p.x;pos[j+1]=p.y;pos[j+2]=p.z;f*=BR;col[j]=p.r*f;col[j+1]=p.g*f;col[j+2]=p.b*f}
  F.count=live+shells.length;geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true;F.flash=Math.max(0,F.flash-dt*2.2);pts.visible=F.count>0;return F.flash};
 F.busy=()=>F.count;return F}

// 귀여운 크리스마스(연말) 트리: 둥근 원뿔 3단 + 별 + 오너먼트 + 반짝 전구
export function makeTree(h){const g=new THREE.Group(),k=h/10;const std=(c,e)=>new THREE.MeshStandardMaterial({color:c,roughness:.6,emissive:e||0});
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.5*k,.7*k,1.6*k,10),std(0x7a4a2a));trunk.position.y=.8*k;g.add(trunk);
 const pot=new THREE.Mesh(new THREE.CylinderGeometry(1.4*k,1.1*k,1.4*k,14),std(0xd8443a));pot.position.y=.7*k;g.add(pot);
 const gm=std(0x3fae5a);[[4.2,3.6,2.6],[3.3,3.2,4.6],[2.3,2.8,6.5]].forEach(([r,hh,y])=>{const c=new THREE.Mesh(new THREE.ConeGeometry(r*k,hh*k,16),gm);c.position.y=y*k;c.scale.z=1;g.add(c);const rim=new THREE.Mesh(new THREE.TorusGeometry(r*k*.92,.22*k,6,20),std(0x58c872));rim.rotation.x=Math.PI/2;rim.position.y=(y-hh/2+.2)*k;g.add(rim)});
 const star=new THREE.Mesh(new THREE.OctahedronGeometry(.75*k,0),new THREE.MeshStandardMaterial({color:0xffd84a,emissive:0xffc020,emissiveIntensity:.8}));star.position.y=8.4*k;star.scale.set(1,1,.5);g.add(star);
 const OC=[0xff4a5a,0xffd040,0x4ab0ff,0xff8ad8,0xffffff,0x9a6aff],n=26,bg=new THREE.SphereGeometry(.32*k,10,8);const om=new THREE.MeshStandardMaterial({roughness:.25,metalness:.2,emissive:0xffffff,emissiveIntensity:0});
 const orn=new THREE.InstancedMesh(bg,om,n);const m=new THREE.Object3D(),c=new THREE.Color();for(let i=0;i<n;i++){const y=1.4+R()*5.6,rr=(4.2-(y-1.4)*.62)*k*.95,a=i*2.4;m.position.set(Math.cos(a)*rr,(y+.6)*k,Math.sin(a)*rr);m.updateMatrix();orn.setMatrixAt(i,m.matrix);orn.setColorAt(i,c.setHex(OC[i%OC.length]))}g.add(orn);
 const lg=new THREE.SphereGeometry(.16*k,6,5),lm=new THREE.MeshBasicMaterial({color:0xffffff}),L=48,lit=new THREE.InstancedMesh(lg,lm,L);for(let i=0;i<L;i++){const f=i/L,y=1.5+f*6.3,rr=(4.25-(y-1.5)*.6)*k,a=f*6.283*4.2;m.position.set(Math.cos(a)*rr,(y+.4)*k,Math.sin(a)*rr);m.updateMatrix();lit.setMatrixAt(i,m.matrix);lit.setColorAt(i,c.setHex(0xfff2a0))}g.add(lit);
 g.userData={star,lit,orn,L};g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
const LC=[0xff4a5a,0xffd84a,0x4ab8ff,0x6aff8a,0xff8ae0,0xffffff];
export function treeStep(g,t,night){const u=g.userData;u.star.rotation.y=t*.9;u.star.material.emissiveIntensity=.6+night*1.6+Math.sin(t*4)*.3;const c=new THREE.Color();for(let i=0;i<u.L;i++){const on=((t*3|0)+i)%3!==0;c.setHex(LC[(i+(t*1.5|0))%LC.length]);if(!on)c.multiplyScalar(.25);else c.multiplyScalar(.6+night*.8);u.lit.setColorAt(i,c)}u.lit.instanceColor.needsUpdate=true}
// 처지는 전구줄: pts=[[x,y,z],...] 사이를 늘어뜨림
export function makeGarland(pts,per,sag,r){const L=(pts.length-1)*per,im=new THREE.InstancedMesh(new THREE.SphereGeometry(r||.12,6,5),new THREE.MeshBasicMaterial({color:0xffffff}),L),m=new THREE.Object3D(),c=new THREE.Color();let i=0;
 for(let s=0;s<pts.length-1;s++){const a=pts[s],b=pts[s+1];for(let k=0;k<per;k++){const f=k/per;m.position.set(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-Math.sin(f*Math.PI)*sag,a[2]+(b[2]-a[2])*f);m.updateMatrix();im.setMatrixAt(i,m.matrix);im.setColorAt(i,c.setHex(LC[i%LC.length]));i++}}
 im.userData.L=L;return im}
export function garlandStep(im,t,night){const c=new THREE.Color(),L=im.userData.L;for(let i=0;i<L;i++){c.setHex(LC[(i+(t*2|0))%LC.length]);c.multiplyScalar(((t*4|0)+i)%4===0?.2:.45+night*.9);im.setColorAt(i,c)}im.instanceColor.needsUpdate=true}
// 말풍선 스프라이트
export function bubble(txt,sc){const c=document.createElement('canvas');c.width=512;c.height=150;const g=c.getContext('2d');g.font='bold 46px "Do Hyeon",sans-serif';const w=Math.min(500,g.measureText(txt).width+60);
 g.fillStyle='#fff';g.strokeStyle='#ffb020';g.lineWidth=7;const x=256-w/2;g.beginPath();g.roundRect(x,8,w,96,40);g.fill();g.stroke();g.beginPath();g.moveTo(240,102);g.lineTo(256,136);g.lineTo(272,102);g.closePath();g.fill();g.beginPath();g.moveTo(240,104);g.lineTo(256,136);g.lineTo(272,104);g.stroke();
 g.fillStyle='#3a2a1a';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,58);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false,fog:false}));s.scale.set(3.4*(sc||1),1*(sc||1),1);s.renderOrder=40;return s}
// 해돋이: 붉은 해 + 노을 빛 스프라이트
export function makeSun(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=g.createRadialGradient(128,128,0,128,128,128);
 r.addColorStop(0,'rgba(255,250,220,1)');r.addColorStop(.18,'rgba(255,190,90,1)');r.addColorStop(.24,'rgba(255,130,60,.75)');r.addColorStop(.55,'rgba(255,110,80,.22)');r.addColorStop(1,'rgba(255,90,90,0)');g.fillStyle=r;g.fillRect(0,0,256,256);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));s.renderOrder=2;return s}
// 현수막 텍스처
export function banner(txt,bg,fg){const c=document.createElement('canvas');c.width=1024;c.height=160;const g=c.getContext('2d');g.fillStyle=bg||'#d8303a';g.beginPath();g.roundRect(4,4,1016,152,30);g.fill();g.strokeStyle='#ffd84a';g.lineWidth=8;g.stroke();
 g.fillStyle=fg||'#fff8e0';g.font='bold 84px "Do Hyeon",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,512,84);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
