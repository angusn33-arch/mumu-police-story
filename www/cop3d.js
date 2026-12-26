// Detailed Korean police officer model (three.js) — uniform, cap, hi-vis vest, duty belt and gear.
// Built in "HQ units" (height ≈ 2.4); scale the returned group for other scenes.
import * as THREE from './three.module.min.js';
const MC=new Map();
function mat(c,o={}){const k=c+JSON.stringify(o);let m=MC.get(k);if(!m){m=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.75,metalness:.05},o));MC.set(k,m)}return m}
let VT=null,BT=null;
function vestTex(){if(VT)return VT;const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
 g.fillStyle='#c6e83c';g.fillRect(0,0,256,128);g.fillStyle='#d8dde4';g.fillRect(0,78,256,14);g.fillStyle='#eef2f6';g.fillRect(0,81,256,8);
 g.fillStyle='#1d2a55';g.fillRect(70,18,116,40);g.fillStyle='#ffffff';g.font='bold 30px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('POLICE',128,39);
 g.fillStyle='#1d2a55';g.font='bold 16px sans-serif';g.fillText('\uACBD\uCC30',128,106);
 VT=new THREE.CanvasTexture(c);VT.colorSpace=THREE.SRGBColorSpace;return VT}
function badgeTex(){if(BT)return BT;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#d8a828';g.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,r=i%2?13:30;g.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r)}g.closePath();g.fill();g.fillStyle='#1d2a55';g.beginPath();g.arc(32,32,9,0,7);g.fill();g.fillStyle='#d8a828';g.beginPath();g.arc(32,32,4,0,7);g.fill();BT=new THREE.CanvasTexture(c);BT.colorSpace=THREE.SRGBColorSpace;return BT}
function B(p,w,h,d,c,x,y,z,o){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='object'?c:mat(c,o));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m}
function C(p,r1,r2,h,c,x,y,z,seg=10,o){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg),mat(c,o));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m}
// opts: {vest:true, role:'patrol'|'traffic'|'swat'|'det'|'chief'|'riot', female:false, joseon:false}
export function makeCop(opts={}){const g=new THREE.Group(),role=opts.role||'patrol',jos=!!opts.joseon;
 const NAVY=jos?0x2b2f3a:role==='swat'?0x1a1c20:0x1f2a48,PANT=jos?0x2b2f3a:role==='swat'?0x1a1c20:0x1a2340,SKIN=0xf0c8a0;
 // legs with hip pivots
 const mkLeg=x=>{const pv=new THREE.Group();pv.position.set(x,.92,0);g.add(pv);B(pv,.3,.5,.32,PANT,0,-.25,0);B(pv,.28,.4,.3,PANT,0,-.66,0);
  B(pv,.32,.16,.44,0x101010,0,-.9,.05,{roughness:.35,metalness:.2});B(pv,.33,.04,.45,0x2a2a2a,0,-.98,.05);return pv};
 const legL=mkLeg(-.17),legR=mkLeg(.17);
 // torso
 const torso=new THREE.Group();torso.position.y=.92;g.add(torso);
 B(torso,.82,.86,.46,NAVY,0,.45,0);
 B(torso,.86,.12,.5,0x111111,0,.04,0,{roughness:.4,metalness:.3}); // duty belt
 B(torso,.16,.1,.06,0xc8c8c8,0,.04,.26,{metalness:.8,roughness:.25}); // buckle
 // holster + pistol (right), cuffs pouch, baton, flashlight, radio pouch
 B(torso,.14,.3,.16,0x0c0c0c,.46,-.08,.02);B(torso,.1,.12,.16,0x2a2a2a,.46,.1,.0);
 B(torso,.16,.12,.1,0x111111,-.22,.02,.28);B(torso,.06,.36,.06,0x151515,-.46,-.12,-.06);C(torso,.035,.035,.22,0x3a3f4a,-.36,-.04,.24,8,{metalness:.6,roughness:.3});
 B(torso,.12,.16,.1,0x111111,.22,.02,.28);
 if(opts.vest!==false&&role!=='det'&&role!=='chief'&&!jos){const vm=new THREE.MeshStandardMaterial({map:vestTex(),roughness:.6});const vest=B(torso,.88,.62,.52,vm,0,.55,0);
  B(torso,.89,.06,.53,0xe8eef4,0,.38,0,{emissive:0x666666,emissiveIntensity:.2})}
 if(role==='swat'){B(torso,.9,.66,.56,0x2a2c30,0,.52,0);for(let k=0;k<3;k++)B(torso,.18,.2,.08,0x1a1a1a,-.26+k*.26,.44,.3)}
 // chest gear: badge, name tag, body cam
 const bm=new THREE.MeshStandardMaterial({map:badgeTex(),transparent:true,metalness:.6,roughness:.3});const bd=new THREE.Mesh(new THREE.PlaneGeometry(.18,.18),bm);bd.position.set(-.26,.82,.275);bd.scale.setScalar(.75);torso.add(bd);
 B(torso,.18,.05,.02,0xffffff,.26,.84,.275);B(torso,.1,.12,.07,0x111111,.06,.82,.29);B(torso,.03,.03,.02,0xff2020,.08,.85,.33,{emissive:0xff0000,emissiveIntensity:.6});
 // shoulder radio mic + epaulettes
 B(torso,.1,.14,.08,0x1a1a1a,-.32,.86,.18);B(torso,.22,.04,.28,NAVY,-.38,.9,0);B(torso,.22,.04,.28,NAVY,.38,.9,0);
 B(torso,.12,.03,.1,0xd8a828,-.38,.925,0,{metalness:.7,roughness:.3});B(torso,.12,.03,.1,0xd8a828,.38,.925,0,{metalness:.7,roughness:.3});
 // arms with shoulder pivots
 const mkArm=s=>{const pv=new THREE.Group();pv.position.set(s*.52,1.78,0);g.add(pv);B(pv,.22,.42,.26,NAVY,0,-.2,0);B(pv,.2,.36,.24,NAVY,0,-.56,0);
  B(pv,.06,.2,.2,0xd8202a,s*.11,-.18,0);B(pv,.02,.12,.12,0xffffff,s*.12,-.12,0);
  B(pv,.18,.16,.2,role==='swat'?0x111111:SKIN,0,-.8,0);return pv};
 const armL=mkArm(-1),armR=mkArm(1);
 // neck/head
 C(g,.13,.14,.14,SKIN,0,1.86,0);const head=new THREE.Mesh(new THREE.SphereGeometry(.3,16,12),mat(SKIN));head.position.y=2.1;head.scale.set(1,1.08,1);head.castShadow=true;g.add(head);
 B(g,.07,.05,.02,0x1a1a1a,-.1,2.14,.28);B(g,.07,.05,.02,0x1a1a1a,.1,2.14,.28);B(g,.12,.03,.02,0xb86a5a,0,1.98,.29);
 B(g,.08,.14,.12,SKIN,-.3,2.1,0);B(g,.08,.14,.12,SKIN,.3,2.1,0);
 if(opts.female){B(g,.5,.34,.18,0x2a1f18,0,2.0,-.22)}else B(g,.6,.14,.5,0x1a1410,0,2.26,-.04);
 // cap / helmet
 if(jos){const brim=C(g,.62,.62,.04,0x141414,0,2.36,0,20);C(g,.26,.3,.3,0x141414,0,2.52,0,14);C(g,.06,.06,.12,0xc8281e,0,2.72,0,8)}
 else if(role==='swat'||role==='riot'){const h=new THREE.Mesh(new THREE.SphereGeometry(.36,16,10,0,Math.PI*2,0,Math.PI*.55),mat(role==='riot'?0x2a3a6a:0x15171b,{roughness:.4,metalness:.2}));h.position.y=2.14;h.castShadow=true;g.add(h);if(role==='riot'){const v=new THREE.Mesh(new THREE.BoxGeometry(.56,.22,.04),new THREE.MeshStandardMaterial({color:0x9ad0ff,transparent:true,opacity:.45}));v.position.set(0,2.12,.33);g.add(v)}}
 else if(role==='det'){B(g,.62,.12,.5,0x2a1f18,0,2.3,-.02)}
 else{C(g,.33,.31,.24,role==='traffic'?0xffffff:0x1d2a55,0,2.38,0,16);C(g,.34,.34,.05,0x111111,0,2.27,0,16);B(g,.5,.04,.26,0x0c0c0c,0,2.27,.3,{roughness:.3,metalness:.3});
  const cb=new THREE.Mesh(new THREE.PlaneGeometry(.18,.18),bm);cb.position.set(0,2.4,.325);g.add(cb);B(g,.66,.04,.04,0xd8a828,0,2.3,.32,{metalness:.7,roughness:.3})}
 if(role==='chief'){B(torso,.84,.88,.48,0x1d2a55,0,.45,0);B(torso,.5,.5,.02,0xffffff,0,.62,.245);B(torso,.1,.4,.03,0xd02030,0,.55,.255);for(let k=0;k<4;k++)B(torso,.05,.05,.02,0xd8a828,-.2,.42+k*.1,.26)}
 g.userData={legL,legR,armL,armR,torso,ph:Math.random()*6};return g}
// standard walk animation for makeCop() figures
export function animCop(g,ph,moving){const u=g.userData,a=moving?Math.sin(ph)*.55:0;u.legL.rotation.x=a;u.legR.rotation.x=-a;u.armL.rotation.x=-a*.8;u.armR.rotation.x=a*.8;u.torso.position.y=.92+(moving?Math.abs(Math.sin(ph))*.03:0)}
