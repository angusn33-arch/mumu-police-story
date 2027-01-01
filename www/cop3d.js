// Detailed Korean police officer model (three.js) — uniform, cap, hi-vis vest, duty belt and gear.
// Built in "HQ units" (height ≈ 2.4); scale the returned group for other scenes.
import * as THREE from './three.module.min.js';
const MC=new Map();
function mat(c,o={}){const k=c+JSON.stringify(o);let m=MC.get(k);if(!m){m=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.75,metalness:.05},o));MC.set(k,m)}return m}
let VT=null,BT=null;
function vestTex(){if(VT)return VT;const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
 g.fillStyle='#1a2548';g.fillRect(0,0,256,128);g.fillStyle='#24315a';for(let y=8;y<120;y+=16)g.fillRect(0,y,256,3);g.fillStyle='#141c38';g.fillRect(40,62,60,40);g.fillRect(156,62,60,40);
 g.fillStyle='#ffffff';g.font='bold 34px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('POLICE',128,36);
 g.fillStyle='#d8a828';g.font='bold 15px sans-serif';g.fillText('\uACBD\uCC30',128,112);
 VT=new THREE.CanvasTexture(c);VT.colorSpace=THREE.SRGBColorSpace;return VT}
function badgeTex(){if(BT)return BT;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#d8a828';g.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,r=i%2?13:30;g.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r)}g.closePath();g.fill();g.fillStyle='#1d2a55';g.beginPath();g.arc(32,32,9,0,7);g.fill();g.fillStyle='#d8a828';g.beginPath();g.arc(32,32,4,0,7);g.fill();BT=new THREE.CanvasTexture(c);BT.colorSpace=THREE.SRGBColorSpace;return BT}

const FT=new Map();
// face texture for a SphereGeometry head: front (+z) is u=.25 → canvas x=W/4
export function faceTex(skin='#ffffff',fem=false,tint=false,closed=false,mood=''){const k=skin+fem+tint+'c'+closed+mood;if(mood&&mood!=='blink')closed=mood==='happy'||mood==='sleepy';if(FT.has(k))return FT.get(k);const W=512,H=256,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),cx=W/4;
 g.fillStyle=skin;g.fillRect(0,0,W,H);
 // big rosy cheeks
 for(const s of [-1,1]){const gr=g.createRadialGradient(cx+s*36,150,1,cx+s*36,150,17);gr.addColorStop(0,fem?'rgba(255,120,140,.6)':'rgba(255,130,130,.45)');gr.addColorStop(1,'rgba(255,130,130,0)');g.fillStyle=gr;g.beginPath();g.ellipse(cx+s*36,150,18,12,0,0,7);g.fill()}
 // soft short brows
 g.strokeStyle='#3a2416';g.lineCap='round';g.lineWidth=fem?3:4;for(const s of [-1,1]){g.beginPath();if(mood==='angry'){g.moveTo(cx+s*12,104);g.lineTo(cx+s*35,92)}else if(mood==='sad'||mood==='cry'){g.moveTo(cx+s*12,93);g.lineTo(cx+s*34,101)}else if(mood==='surprise'){g.moveTo(cx+s*15,86);g.quadraticCurveTo(cx+s*25,78,cx+s*35,85)}else{g.moveTo(cx+s*16,98);g.quadraticCurveTo(cx+s*25,93,cx+s*34,97)}g.stroke()}
 // big glossy eyes (or happy closed arcs for blinking)
 if(closed){g.strokeStyle='#1a0f0a';g.lineWidth=3.4;g.lineCap='round';for(const s of [-1,1]){g.beginPath();if(mood==='sleepy'){g.moveTo(cx+s*15,130);g.quadraticCurveTo(cx+s*25,135,cx+s*35,130)}else if(mood==='happy'){g.lineWidth=4.2;g.arc(cx+s*25,132,10,Math.PI*1.08,Math.PI*1.92)}else g.arc(cx+s*25,128,10,Math.PI*1.12,Math.PI*1.88);g.stroke()}}
 for(const s of (closed?[]:[-1,1])){const ex=cx+s*25,ey=124;
  if(!tint){g.fillStyle='#ffffff';g.beginPath();g.ellipse(ex,ey,12,15,0,0,7);g.fill()}
  if(mood==='surprise'){g.fillStyle='#0a0604';g.beginPath();g.arc(ex,ey+1,4.5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(ex+1.5,ey-1,1.6,0,7);g.fill();g.strokeStyle='#1a0f0a';g.lineWidth=2.4;g.beginPath();g.ellipse(ex,ey,12.5,15.5,0,0,7);g.stroke();continue}
  const ig=g.createLinearGradient(0,ey-14,0,ey+14);ig.addColorStop(0,'#1a0f0a');ig.addColorStop(.6,'#4a2a18');ig.addColorStop(1,'#8a5a30');g.fillStyle=ig;g.beginPath();g.ellipse(ex,ey+1,10,13.5,0,0,7);g.fill();
  g.fillStyle='#0a0604';g.beginPath();g.ellipse(ex,ey+1,5,7,0,0,7);g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.ellipse(ex+3.5,ey-5,3.6,4.4,0,0,7);g.fill();g.beginPath();g.arc(ex-4,ey+6,1.8,0,7);g.fill();
  g.strokeStyle='#1a0f0a';g.lineWidth=fem?3.2:2.4;g.beginPath();g.ellipse(ex,ey,12.5,15.5,0,Math.PI*1.1,Math.PI*1.9);g.stroke();
  if(fem){g.lineWidth=2;for(let q=0;q<3;q++){g.beginPath();g.moveTo(ex+s*(7+q*2.6),ey-11+q*2);g.lineTo(ex+s*(11+q*3),ey-15+q*2);g.stroke()}}}
 // tiny nose dot + small smile
 g.fillStyle='rgba(180,100,80,.45)';g.beginPath();g.ellipse(cx,146,2.4,1.6,0,0,7);g.fill();
 g.strokeStyle='#8a3a30';g.lineWidth=2.6;g.lineCap='round';
 if(mood==='happy'){g.fillStyle='#7a2a28';g.beginPath();g.moveTo(cx-10,157);g.quadraticCurveTo(cx,176,cx+10,157);g.closePath();g.fill();g.fillStyle='#ff8a90';g.beginPath();g.ellipse(cx,166,5,3,0,0,7);g.fill()}
 else if(mood==='surprise'){g.fillStyle='#6a2424';g.beginPath();g.ellipse(cx,165,5,7,0,0,7);g.fill()}
 else if(mood==='angry'){g.beginPath();g.moveTo(cx-8,166);g.quadraticCurveTo(cx,158,cx+8,166);g.stroke();g.strokeStyle='#e0303a';g.lineWidth=3;const vx=cx+44,vy=78;for(const [a,b,c2,d] of [[-6,-2,-2,-6],[2,-6,6,-2],[6,2,2,6],[-2,6,-6,2]]){g.beginPath();g.moveTo(vx+a,vy+b);g.quadraticCurveTo(vx,vy,vx+c2,vy+d);g.stroke()}}
 else if(mood==='sad'||mood==='cry'){g.beginPath();g.moveTo(cx-7,166);g.quadraticCurveTo(cx,159,cx+7,166);g.stroke();if(mood==='cry'){g.fillStyle='rgba(90,170,255,.85)';for(const s2 of [-1,1]){g.beginPath();g.moveTo(cx+s2*22,138);g.quadraticCurveTo(cx+s2*28,160,cx+s2*24,182);g.lineTo(cx+s2*18,182);g.quadraticCurveTo(cx+s2*16,160,cx+s2*22,138);g.fill()}}}
 else if(mood==='sleepy'){g.fillStyle='#6a2424';g.beginPath();g.ellipse(cx,163,3.5,4.5,0,0,7);g.fill()}
 else{g.beginPath();g.moveTo(cx-6,160);g.quadraticCurveTo(cx,166,cx+6,160);g.stroke()}
 if(mood==='angry'){g.fillStyle='rgba(255,60,60,.18)';g.fillRect(0,60,W/2,40)}
 if(fem){g.fillStyle='rgba(230,90,110,.5)';g.beginPath();g.ellipse(cx,162,3.5,2,0,0,7);g.fill()}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;FT.set(k,t);return t}
let NT=null;function nameTex(){if(NT)return NT;const c=document.createElement('canvas');c.width=128;c.height=32;const g=c.getContext('2d');g.fillStyle='#f4f4f0';g.fillRect(0,0,128,32);g.fillStyle='#1d2a55';g.fillRect(0,0,22,32);g.fillStyle='#d8a828';g.beginPath();g.arc(11,16,6,0,7);g.fill();g.fillStyle='#111';g.font='bold 18px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('\uACBD\uCC30 \uBB34\uBB34',76,17);NT=new THREE.CanvasTexture(c);NT.colorSpace=THREE.SRGBColorSpace;return NT}
function B(p,w,h,d,c,x,y,z,o){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='object'?c:mat(c,o));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m}
function C(p,r1,r2,h,c,x,y,z,seg=10,o){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg),mat(c,o));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m}

// merge static meshes that share a material inside one group (cuts draw calls ~5x)
let VCM=null;
export function mergeKids(grp,skip){const plain=[],by=new Map();for(const m of [...grp.children]){if(!m.isMesh||m.children.length||(skip&&skip.has(m)))continue;const ma=m.material;
  if(!ma.map&&!ma.transparent&&!(ma.emissiveIntensity>0&&ma.emissive&&ma.emissive.getHex()))plain.push(m);else{const k=ma.uuid;if(!by.has(k))by.set(k,[]);by.get(k).push(m)}}
 const build=(arr,vc)=>{const parts=arr.map(m=>{m.updateMatrix();let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrix);if(vc){const c=m.material.color,n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new THREE.BufferAttribute(a,3))}return g});
  let n=0;for(const q of parts)n+=q.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),Cc=vc?new Float32Array(n*3):null;let o=0,ou=0;
  for(const q of parts){P.set(q.attributes.position.array,o);N.set(q.attributes.normal.array,o);if(q.attributes.uv)U.set(q.attributes.uv.array,ou);if(vc)Cc.set(q.attributes.color.array,o);o+=q.attributes.position.count*3;ou+=q.attributes.position.count*2;q.dispose()}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setAttribute('normal',new THREE.BufferAttribute(N,3));geo.setAttribute('uv',new THREE.BufferAttribute(U,2));if(vc)geo.setAttribute('color',new THREE.BufferAttribute(Cc,3));
  if(vc&&!VCM)VCM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:.12});const mm=new THREE.Mesh(geo,vc?VCM:arr[0].material);mm.castShadow=true;for(const m of arr){grp.remove(m);m.geometry.dispose()}grp.add(mm)};
 if(plain.length>1)build(plain,true);for(const [k,arr] of by)if(arr.length>1)build(arr,false)}

// cute (chibi) proportions: head x1.5, shorter legs, slightly chubbier body
const HEADK=1.5,LEGK=.74,DROP=.92*(1-LEGK);
function chibiCop(g,torso,legL,legR,armL,armR){const hg=new THREE.Group();hg.position.set(0,1.86-DROP+.14,0);g.add(hg);
 for(const m of [...g.children]){if(m===hg||m===torso||m===legL||m===legR||m===armL||m===armR)continue;if(m.position.y>1.84){g.remove(m);m.position.y-=1.86;hg.add(m)}}
 hg.scale.setScalar(HEADK);for(const l of [legL,legR]){l.scale.y=LEGK;l.position.y-=DROP}torso.position.y-=DROP;torso.scale.set(1.08,1,1.08);for(const a of [armL,armR]){a.position.y-=DROP;a.position.x*=1.06}g.userData.hg=hg;g.userData.tb=torso.position.y}
function chibiCiv(g,torso,legL,legR,armL,armR){const hg=new THREE.Group();hg.position.set(0,1.08,0);torso.add(hg);
 for(const m of [...torso.children]){if(m===hg)continue;if(m.position.y>.93){torso.remove(m);m.position.y-=.94;hg.add(m)}}
 hg.scale.setScalar(HEADK);for(const l of [legL,legR]){l.scale.y=LEGK;l.position.y-=DROP}torso.position.y-=DROP;torso.scale.set(1.08,1,1.08);for(const a of [armL,armR])a.position.y-=DROP;g.userData.hg=hg}
// opts: {vest:true, role:'patrol'|'traffic'|'swat'|'det'|'chief'|'riot', female:false, joseon:false}
export function makeCop(opts={}){const g=new THREE.Group(),role=opts.role||'patrol',jos=!!opts.joseon;
 const NAVY=jos?0x2b2f3a:role==='swat'?0x1a1c20:role==='det'?0x1c1c22:role==='forensic'?0xf2f4f6:0x1f2a48,PANT=jos?0x2b2f3a:role==='swat'?0x1a1c20:role==='det'?0x1c1c22:role==='forensic'?0xf2f4f6:0x1a2340,SKIN=opts.mumu?0xfbfbfb:0xf0c8a0,GEAR=!['forensic','cyber','det','chief'].includes(role)||jos;
 // legs with hip pivots
 const CAP=(par,r,l,c,x,y,z,o)=>{const m=new THREE.Mesh(new THREE.CapsuleGeometry(r,l,4,12),mat(c,o));m.position.set(x,y,z);m.castShadow=true;par.add(m);return m};
 const mkLeg=x=>{const pv=new THREE.Group();pv.position.set(x,.92,0);g.add(pv);CAP(pv,.155,.26,PANT,0,-.22,0);const kn=new THREE.Group();kn.position.y=-.46;pv.add(kn);pv.userData.k=kn;
  CAP(kn,.14,.24,PANT,0,-.2,0);CAP(kn,.142,.0,PANT,0,0,0);
  {const bt=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.2,6,12),mat(0x101010,{roughness:.35,metalness:.2}));bt.rotation.x=Math.PI/2;bt.scale.set(1.05,1,.85);bt.position.set(0,-.46,.06);kn.add(bt)}B(kn,.28,.035,.42,0x2a2a2a,0,-.56,.06);B(kn,.24,.12,.06,0x101010,0,-.36,.22,{roughness:.3,metalness:.3});return pv};
 const legL=mkLeg(-.17),legR=mkLeg(.17);
 // torso
 const torso=new THREE.Group();torso.position.y=.92;g.add(torso);
 {const fem=!!opts.female,bw=fem?.74:.84,sh=new THREE.Mesh(new THREE.CapsuleGeometry(.36,.36,8,18),mat(NAVY));sh.scale.set(bw/.72,1,(fem?.44:.48)/.72);sh.position.y=.47;sh.castShadow=true;torso.add(sh);
  // shoulders, collar (light blue shirt), tie, chest seam, back yoke
  for(const sd of [-1,1]){const so=new THREE.Mesh(new THREE.SphereGeometry(.17,12,10),mat(NAVY));so.scale.set(1.15,.85,1.2);so.position.set(sd*(bw/2-.06),.82,0);torso.add(so)}
  if(role!=='swat'&&role!=='riot'){const sc=0xbcd4ec;B(torso,.3,.12,.06,sc,0,.88,.2);for(const sd of [-1,1]){const cl=B(torso,.16,.1,.04,sc,sd*.08,.86,.235);cl.rotation.z=sd*.5}
   if(role==='chief'||role==='det'||role==='desk'){B(torso,.08,.34,.02,0x16244a,0,.64,.245);B(torso,.1,.07,.03,0x16244a,0,.82,.246)}}
  B(torso,.012,.6,.01,0x0c1630,0,.5,.24);B(torso,bw*.86,.06,.01,0x0c1630,0,.78,-.24);
  // sleeve cuffs & rank stripe on chief
  if(role==='chief'){for(let k=0;k<3;k++)B(torso,.05,.05,.01,0xd8a828,-.16+k*.06,.74,.246,{metalness:.8,roughness:.3})}}
 B(torso,.86,.12,.5,0x111111,0,.04,0,{roughness:.4,metalness:.3}); // duty belt
 B(torso,.16,.1,.06,0xc8c8c8,0,.04,.26,{metalness:.8,roughness:.25}); // buckle
 if(GEAR){// holster + pistol (right), cuffs pouch, baton, flashlight, radio pouch
 B(torso,.14,.3,.16,0x0c0c0c,.46,-.08,.02);B(torso,.1,.12,.16,0x2a2a2a,.46,.1,.0);
 B(torso,.16,.12,.1,0x111111,-.22,.02,.28);B(torso,.06,.36,.06,0x151515,-.46,-.12,-.06);C(torso,.035,.035,.22,0x3a3f4a,-.36,-.04,.24,8,{metalness:.6,roughness:.3});
 B(torso,.12,.16,.1,0x111111,.22,.02,.28);}
 if(opts.vest!==false&&role!=='det'&&role!=='chief'&&role!=='forensic'&&role!=='cyber'&&role!=='traffic'&&!jos){const vm=new THREE.MeshStandardMaterial({map:vestTex(),roughness:.6});const vest=B(torso,.88,.62,.52,vm,0,.55,0);
  B(torso,.89,.06,.53,0xe8eef4,0,.38,0,{emissive:0x666666,emissiveIntensity:.2})}
 if(role==='swat'){B(torso,.9,.66,.56,0x2a2c30,0,.52,0);for(let k=0;k<3;k++)B(torso,.18,.2,.08,0x1a1a1a,-.26+k*.26,.44,.3)}
 // chest gear: badge, name tag, body cam
 const bm=new THREE.MeshStandardMaterial({map:badgeTex(),transparent:true,metalness:.6,roughness:.3});const bd=new THREE.Mesh(new THREE.PlaneGeometry(.18,.18),bm);bd.position.set(-.26,.82,.275);bd.scale.setScalar(.75);torso.add(bd);
 B(torso,.18,.05,.02,0xffffff,.26,.84,.275);B(torso,.1,.12,.07,0x111111,.06,.82,.29);B(torso,.03,.03,.02,0xff2020,.08,.85,.33,{emissive:0xff0000,emissiveIntensity:.6});
 // detailed duty gear
 const MET={metalness:.85,roughness:.25};if(GEAR){
 for(const x of [-.36,-.12,.12,.36])B(torso,.05,.14,.53,0x0a0a0a,x,.04,0); // belt keepers
 B(torso,.07,.08,.1,0x2a2a2a,.46,.2,.04,MET);B(torso,.04,.06,.2,0x6a6e74,.46,.24,.02,MET);B(torso,.15,.04,.17,0x111111,.46,.13,.02); // pistol grip, slide, retention strap
 B(torso,.03,.03,.03,0xb0b4b8,.53,.13,.06,MET);
 B(torso,.2,.13,.07,0x0e0e0e,-.08,.0,.27);B(torso,.09,.02,.075,0x1a1a1a,-.12,.075,.27);B(torso,.09,.02,.075,0x1a1a1a,-.03,.075,.27); // double mag pouch
 const tz=B(torso,.08,.2,.12,0xe8c418,-.38,-.06,.16);B(torso,.06,.06,.1,0x1a1a1a,-.38,.06,.16); // taser (yellow) in holster
 C(torso,.028,.03,.42,0x2a2c30,-.46,-.14,-.12,8,MET);C(torso,.034,.034,.08,0x111111,-.46,.1,-.12,8); // baton + grip
 for(const sd of [-1,1]){const r=new THREE.Mesh(new THREE.TorusGeometry(.05,.012,6,16),mat(0xc0c4c8,MET));r.position.set(sd*.05,-.02,-.27);torso.add(r)}B(torso,.04,.02,.02,0xc0c4c8,0,-.02,-.27,MET); // handcuffs on back
 B(torso,.1,.2,.06,0x151515,.28,.0,-.2);C(torso,.008,.008,.18,0x111111,.3,.18,-.2,6); // radio + antenna
 const cord=new THREE.CatmullRomCurve3([new THREE.Vector3(.27,.1,-.18),new THREE.Vector3(.36,.4,-.1),new THREE.Vector3(.3,.65,.05),new THREE.Vector3(-.2,.8,.2),new THREE.Vector3(-.3,.82,.2)]);torso.add(new THREE.Mesh(new THREE.TubeGeometry(cord,24,.01,5),mat(0x111111)));
 C(torso,.022,.022,.2,0x2a2a2a,.36,-.1,.2,8,MET);C(torso,.03,.03,.04,0xe8f0ff,.36,.01,.2,8,{emissive:0x8899aa,emissiveIntensity:.3}); // flashlight
 }
 // role outfits (캐릭터 디자인 시트)
 if(role==='traffic'&&!jos){const nv=mat(0xc8f03a,{emissive:0x4a6a00,emissiveIntensity:.35});const v=B(torso,.88,.62,.52,nv,0,.55,0);for(const y of [.4,.62])B(torso,.89,.05,.53,0xe8eef4,0,y,0,{emissive:0x888888,emissiveIntensity:.4});const pc=document.createElement('canvas');pc.width=128;pc.height=40;const x=pc.getContext('2d');x.fillStyle='#1d2a55';x.font='bold 28px sans-serif';x.textAlign='center';x.fillText('POLICE',64,30);const pm=new THREE.Mesh(new THREE.PlaneGeometry(.36,.11),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(pc),transparent:true}));pm.position.set(0,.5,-.265);pm.rotation.y=Math.PI;torso.add(pm)}
 if(role==='det'&&!jos){B(torso,.3,.16,.05,0xf6f6f6,0,.82,.235);B(torso,.07,.38,.02,0x8a1a2a,0,.62,.262);B(torso,.09,.07,.03,0x8a1a2a,0,.8,.262);for(const sd of [-1,1]){const lp=B(torso,.1,.34,.02,0x141418,sd*.11,.7,.262);lp.rotation.z=sd*.35}B(torso,.1,.13,.02,0xd8a828,-.24,.62,.262,{metalness:.8,roughness:.25})}
 if(role==='forensic'&&!jos){for(const y of [.2,.5])B(torso,.86,.02,.5,0xdde2e8,0,y,0);B(torso,.02,.6,.01,0xc8ccd2,0,.5,.262)}
 if(role==='cyber'&&!jos){const lap=new THREE.Group();lap.position.set(0,.5,.42);const base=new THREE.Mesh(new THREE.BoxGeometry(.5,.03,.34),mat(0x3a3f4a,{metalness:.5,roughness:.3}));lap.add(base);const scr=new THREE.Mesh(new THREE.BoxGeometry(.5,.32,.02),mat(0x2a2e36));scr.position.set(0,.16,-.17);scr.rotation.x=-.25;lap.add(scr);const gl=new THREE.Mesh(new THREE.PlaneGeometry(.44,.26),new THREE.MeshBasicMaterial({color:0x6ad0ff}));gl.position.set(0,.16,-.158);gl.rotation.x=-.25;lap.add(gl);torso.add(lap)}
 const nt=new THREE.Mesh(new THREE.PlaneGeometry(.2,.05),new THREE.MeshStandardMaterial({map:nameTex(),roughness:.5}));nt.position.set(.26,.86,.282);torso.add(nt);
 for(let k=0;k<3;k++)B(torso,.035,.035,.01,0xd8a828,.2+k*.045,.92,.282,MET); // rank insignia
 for(let k=0;k<4;k++)B(torso,.025,.025,.01,0xe0e0e0,0,.22+k*.17,.236); // shirt buttons
 for(const sd of [-1,1]){B(torso,.2,.18,.012,NAVY,sd*.22,.66,.236);B(torso,.21,.06,.016,NAVY,sd*.22,.74,.24)} // pockets + flaps
 const wh=new THREE.CatmullRomCurve3([new THREE.Vector3(-.36,.86,.21),new THREE.Vector3(-.3,.74,.25),new THREE.Vector3(-.24,.7,.25)]);torso.add(new THREE.Mesh(new THREE.TubeGeometry(wh,10,.006,4),mat(0xc0c4c8,MET))); // whistle chain
 // shoulder radio mic + epaulettes
 B(torso,.1,.14,.08,0x1a1a1a,-.32,.86,.18);B(torso,.22,.04,.28,NAVY,-.38,.9,0);B(torso,.22,.04,.28,NAVY,.38,.9,0);
 B(torso,.12,.03,.1,0xd8a828,-.38,.925,0,{metalness:.7,roughness:.3});B(torso,.12,.03,.1,0xd8a828,.38,.925,0,{metalness:.7,roughness:.3});
 // arms with shoulder pivots
 const mkArm=s=>{const pv=new THREE.Group();pv.position.set(s*.52,1.78,0);g.add(pv);CAP(pv,.12,.22,NAVY,0,-.19,0);const el=new THREE.Group();el.position.y=-.4;el.rotation.x=-.18;pv.add(el);pv.userData.e=el;
  CAP(el,.105,.2,NAVY,0,-.16,0);CAP(el,.11,0,NAVY,0,0,0);B(el,.2,.05,.2,NAVY,0,-.32,0);
  B(pv,.06,.2,.2,0xd8202a,s*.125,-.18,0);B(pv,.02,.12,.12,0xffffff,s*.135,-.12,0);
  const HC=role==='swat'?0x111111:role==='traffic'||role==='forensic'?0xf4f4f4:SKIN;B(el,.16,.15,.19,HC,0,-.42,0);for(let f=0;f<4;f++){B(el,.035,.075,.045,HC,-.055+f*.037,-.53,.05);B(el,.032,.05,.04,HC,-.055+f*.037,-.6,.07)}B(el,.04,.09,.05,HC,s*-.09,-.44,.08);
  if(role==='traffic'&&s>0){C(el,.04,.04,.12,0x111111,0,-.55,.08,8);C(el,.05,.05,.5,0xff2a2a,0,-.55,.38,10,{emissive:0xff1010,emissiveIntensity:1.4}).rotation.x=Math.PI/2}
  return pv};
 const armL=mkArm(-1),armR=mkArm(1);
 // neck/head
 C(g,.13,.14,.14,SKIN,0,1.86,0);const FSK=opts.mumu?'#fbfbfb':'#f0c8a0',FO=faceTex(FSK,!!opts.female),FC=faceTex(FSK,!!opts.female,false,true),FM=new THREE.MeshStandardMaterial({map:FO,roughness:.7});g.userData.fm=FM;g.userData.fsk=FSK;g.userData.ffm=!!opts.female;g.userData.fo=FO;g.userData.fc=FC;const head=new THREE.Mesh(new THREE.SphereGeometry(.3,32,20),FM);head.position.y=2.1;head.scale.set(1,1.08,1);head.castShadow=true;g.add(head);
 
 for(const sd of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),mat(SKIN));e.scale.set(.45,1,.8);e.position.set(sd*.3,2.1,-.01);g.add(e);const ei=new THREE.Mesh(new THREE.SphereGeometry(.04,8,6),mat(0xc8946e));ei.scale.set(.3,1,.7);ei.position.set(sd*.325,2.1,0);g.add(ei)}
 const HC=opts.mumu?0xffffff:role==='chief'?0xb8b8bc:opts.female?0x2a1f18:0x15110d;if(opts.mumu){const W=mat(0xffffff,{roughness:.95});const sn=new THREE.Mesh(new THREE.SphereGeometry(.13,16,12),W);sn.scale.set(1.25,.78,.85);sn.position.set(0,2.0,.26);g.add(sn);const ns=new THREE.Mesh(new THREE.SphereGeometry(.055,12,10),mat(0x141414,{roughness:.3}));ns.scale.set(1.2,.85,.9);ns.position.set(0,2.05,.37);g.add(ns);const tg=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),mat(0xff7a90));tg.scale.set(1,.5,1.2);tg.position.set(0,1.92,.31);g.add(tg);for(const sd of [-1,1]){const ear=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),mat(0xf6f1ea,{roughness:.95}));ear.scale.set(.55,1.35,.8);ear.position.set(sd*.31,2.02,-.02);ear.rotation.z=sd*.25;g.add(ear);const ck=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),new THREE.MeshStandardMaterial({color:0xff9aa8,transparent:true,opacity:.75}));ck.scale.set(1,.6,.4);ck.position.set(sd*.19,2.04,.24);g.add(ck)}for(let k=0;k<6;k++){const a=k/6*6.283;const f=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),W);f.position.set(Math.cos(a)*.16,2.36+Math.sin(k*1.9)*.02,Math.sin(a)*.14-.03);g.add(f)}const tl=new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),W);tl.position.set(0,1.0,-.3);g.add(tl);const nc=document.createElement('canvas');nc.width=128;nc.height=48;const nx=nc.getContext('2d');nx.fillStyle='#1d2a55';nx.fillRect(0,0,128,48);nx.fillStyle='#fff';nx.font='bold 30px "Do Hyeon",sans-serif';nx.textAlign='center';nx.textBaseline='middle';nx.fillText(document.documentElement.lang==='en'?'MUMU':'무무',64,26);const np=new THREE.Mesh(new THREE.PlaneGeometry(.2,.075),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(nc)}));np.position.set(-.2,1.5,.36);np.scale.setScalar(1.3);g.add(np)}if(role==='chief'){for(const sd of [-1,1]){const gl=new THREE.Mesh(new THREE.TorusGeometry(.075,.012,6,16),mat(0x2a2a2a,{metalness:.6}));gl.position.set(sd*.11,2.12,.3);g.add(gl)}B(g,.08,.012,.012,0x2a2a2a,0,2.13,.3)}const hairM=mat(HC,{roughness:.9});const hc=new THREE.Mesh(new THREE.SphereGeometry(.315,24,12,0,Math.PI*2,0,Math.PI*.42),hairM);hc.position.set(0,2.12,-.02);hc.scale.set(1,1.1,1.04);g.add(hc);
 const bk=new THREE.Mesh(new THREE.SphereGeometry(.31,20,10,Math.PI*.15,Math.PI*.7,Math.PI*.3,Math.PI*.4),hairM);bk.rotation.y=Math.PI;bk.position.set(0,2.1,-.01);bk.scale.set(1.02,1.08,1.04);g.add(bk);
 for(const sd of [-1,1]){const pf=new THREE.Mesh(new THREE.SphereGeometry(.065,12,10),hairM);pf.scale.set(.55,1.2,.8);pf.position.set(sd*.275,2.16,.08);g.add(pf)}{const bg=new THREE.Mesh(new THREE.SphereGeometry(.318,24,10,Math.PI*.15,Math.PI*.7,Math.PI*.22,Math.PI*.16),hairM);bg.position.set(0,2.12,-.01);bg.scale.set(1,1.1,1.05);g.add(bg)}
 if(opts.female){const bun=new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),hairM);bun.position.set(0,2.08,-.33);g.add(bun);B(g,.16,.03,.03,0x1d2a55,0,2.1,-.26)}
 // cap / helmet
 if(jos){const brim=C(g,.5,.5,.04,0x141414,0,2.36,0,24);C(g,.27,.31,.32,0x141414,0,2.53,0,16);const ts=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),mat(0xe0302a));ts.position.set(0,2.74,0);g.add(ts);for(const sd of [-1,1]){const tl=new THREE.Mesh(new THREE.ConeGeometry(.08,.3,8),mat(0xe0302a));tl.position.set(sd*.36,2.26,0);tl.rotation.z=sd*.25;g.add(tl)};C(g,.32,.32,.04,0xe8c040,0,2.39,0,20)
  {const kz=new THREE.Mesh(new THREE.CylinderGeometry(.4,.53,1.02,16),mat(0x2a3a7a));kz.position.y=.38;torso.add(kz);B(torso,.05,1.0,.02,0xd8303a,0,.38,.46);const pc=document.createElement('canvas');pc.width=pc.height=64;const px=pc.getContext('2d');px.fillStyle='#fff6e0';px.beginPath();px.arc(32,32,30,0,6.283);px.fill();px.strokeStyle='#d8303a';px.lineWidth=4;px.stroke();px.fillStyle='#d8303a';px.font='bold 40px serif';px.textAlign='center';px.textBaseline='middle';px.fillText('捕',32,34);const pt=new THREE.CanvasTexture(pc);pt.colorSpace=THREE.SRGBColorSpace;for(const zs of [1,-1]){const pm=new THREE.Mesh(new THREE.CircleGeometry(.17,20),new THREE.MeshStandardMaterial({map:pt,transparent:true,roughness:.7}));pm.position.set(0,.58,.47*zs);if(zs<0)pm.rotation.y=Math.PI;torso.add(pm)}}}
 else if(role==='swat'||role==='riot'){const h=new THREE.Mesh(new THREE.SphereGeometry(.36,16,10,0,Math.PI*2,0,Math.PI*.55),mat(role==='riot'?0x2a3a6a:0x15171b,{roughness:.4,metalness:.2}));h.position.y=2.14;h.castShadow=true;g.add(h);if(role==='riot'){const v=new THREE.Mesh(new THREE.BoxGeometry(.56,.22,.04),new THREE.MeshStandardMaterial({color:0x9ad0ff,transparent:true,opacity:.45}));v.position.set(0,2.12,.33);g.add(v)}}
 else if(role==='chief'){}
 else if(role==='det'){B(g,.62,.12,.5,0x2a1f18,0,2.3,-.02)}
 else if(role==='forensic'){const hd=new THREE.Mesh(new THREE.SphereGeometry(.37,22,14,0,Math.PI*2,0,Math.PI*.62),mat(0xf6f8fa,{roughness:.8}));hd.position.set(0,2.15,-.15);hd.scale.set(1.06,1.1,.92);g.add(hd);const rim=new THREE.Mesh(new THREE.TorusGeometry(.27,.035,8,20),mat(0xe8ecf0));rim.position.set(0,2.08,.22);g.add(rim);const mk=new THREE.Mesh(new THREE.SphereGeometry(.13,12,8),mat(0xffffff));mk.scale.set(1,.55,.45);mk.position.set(0,1.97,.28);g.add(mk);const cam=new THREE.Group();cam.position.set(.16,1.55,.42);const cb2=new THREE.Mesh(new THREE.BoxGeometry(.26,.17,.12),mat(0x1a1a1e));cam.add(cb2);const ln=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,.12,14),mat(0x2a2a30,{metalness:.5}));ln.rotation.x=Math.PI/2;ln.position.z=.1;cam.add(ln);const fl=new THREE.Mesh(new THREE.BoxGeometry(.08,.05,.05),mat(0xffffff,{emissive:0xffffff,emissiveIntensity:.4}));fl.position.set(-.08,.11,0);cam.add(fl);g.add(cam)}
 else if(role==='cyber'){const band=new THREE.Mesh(new THREE.TorusGeometry(.33,.03,6,20,Math.PI),mat(0x2a2e36));band.position.set(0,2.15,0);band.rotation.set(0,Math.PI/2,0);g.add(band);for(const sd of [-1,1]){const cup=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.08,14),mat(0x1a1d24));cup.rotation.z=Math.PI/2;cup.position.set(sd*.33,2.1,0);g.add(cup)}const mic=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.22,6),mat(0x1a1d24));mic.rotation.set(Math.PI/2,0,.5);mic.position.set(-.26,1.98,.14);g.add(mic)}
 else{const CC=role==='traffic'?0xffffff:0x1d2a55;const cr=new THREE.Mesh(new THREE.SphereGeometry(.37,22,12,0,Math.PI*2,0,Math.PI*.5),mat(CC));cr.scale.set(1,.62,1.04);cr.position.set(0,2.33,-.02);cr.castShadow=true;g.add(cr);C(g,.345,.345,.1,0x111111,0,2.3,0,22);{const vz=new THREE.Mesh(new THREE.CylinderGeometry(.27,.27,.035,22,1,false,-Math.PI/2,Math.PI),mat(0x0c0c0c,{roughness:.3,metalness:.3}));vz.position.set(0,2.26,.2);vz.rotation.x=.12;g.add(vz)}
  const cb=new THREE.Mesh(new THREE.PlaneGeometry(.22,.22),bm);cb.position.set(0,2.42,.33);cb.rotation.x=-.25;g.add(cb);B(g,.6,.035,.035,0xd8a828,0,2.33,.345,{metalness:.7,roughness:.3})}
 if(role==='chief'){{const jk=new THREE.Mesh(new THREE.CapsuleGeometry(.37,.38,8,18),mat(0x1d2a55));jk.scale.set(1.2,1,.7);jk.position.y=.47;torso.add(jk)}B(torso,.5,.5,.02,0xffffff,0,.62,.245);B(torso,.1,.4,.03,0xd02030,0,.55,.255);for(let k=0;k<4;k++)B(torso,.05,.05,.02,0xd8a828,-.2,.42+k*.1,.26)}
 chibiCop(g,torso,legL,legR,armL,armR);{const bs=.93+Math.random()*.14,ch=.94+Math.random()*.16;g.scale.setScalar(bs);torso.scale.x*=ch;torso.scale.z*=ch}
 for(const q of [g,torso,legL,legR,armL,armR,legL.userData.k,legR.userData.k,armL.userData.e,armR.userData.e,g.userData.hg])mergeKids(q);
 g.userData={...g.userData,legL,legR,armL,armR,torso,ph:Math.random()*6};return g}
// standard walk animation for makeCop() figures
export function animCop(g,ph,moving,dt){if(dt)blinkStep(g,dt);const u=g.userData,a=moving?Math.sin(ph)*.55:0;u.legL.rotation.x=a;u.legR.rotation.x=-a;u.armL.rotation.x=-a*.8;u.armR.rotation.x=a*.8;const kb=v=>moving?.08+Math.max(0,v)*1.3:0;u.legL.userData.k.rotation.x=kb(a);u.legR.userData.k.rotation.x=kb(-a);u.armL.userData.e.rotation.x=-.18-(moving?Math.max(0,a)*.7:0);u.armR.userData.e.rotation.x=-.18-(moving?Math.max(0,-a)*.7:0);u.torso.position.y=.92+(moving?Math.abs(Math.sin(ph))*.03:0)}

// civilian / suspect model with the same rig as makeCop (face, hair, jointed limbs). opts: {shirt,pants,hair,skin,female,crim,bag}
export function makeCiv(o={}){const g=new THREE.Group(),SK=o.skin||0xf0c8a0,SH=o.crim?0xff7a1a:(o.shirt??0x5a8ad0),PA=o.crim?0xff7a1a:(o.pants??0x2a2d36),HC=o.hair??0x2a1f18;
 const CAP=(par,r,l,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.CapsuleGeometry(r,l,4,12),mat(c));m.position.set(x,y,z);m.castShadow=true;par.add(m);return m};
 const mkLeg=x=>{const pv=new THREE.Group();pv.position.set(x,.92,0);g.add(pv);CAP(pv,.15,.26,PA,0,-.22,0);const kn=new THREE.Group();kn.position.y=-.46;pv.add(kn);pv.userData.k=kn;CAP(kn,.135,.24,PA,0,-.2,0);CAP(kn,.138,0,PA,0,0,0);
  const sh=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.22,4,8),mat(o.crim?0xdddddd:0x1a1a1a));sh.rotation.x=Math.PI/2;sh.position.set(0,-.47,.06);kn.add(sh);return pv};
 const legL=mkLeg(-.17),legR=mkLeg(.17);
 const torso=new THREE.Group();torso.position.y=.92;g.add(torso);
 const body=new THREE.Mesh(new THREE.CapsuleGeometry(.36,.42,6,14),mat(SH));body.scale.set(1.08,1,.66);body.position.y=.45;body.castShadow=true;torso.add(body);
 if(o.crim){B(torso,.5,.08,.2,0xaaaaaa,0,.12,.28,{metalness:.8,roughness:.25})}else if(o.female&&!o.joseon){const sk=new THREE.Mesh(new THREE.CylinderGeometry(.34,.44,.42,14),mat(PA));sk.position.y=-.08;torso.add(sk)}
 if(o.bag){B(torso,.46,.56,.18,o.bag,0,.5,-.3);B(torso,.06,.5,.06,0x222222,-.2,.75,-.12)}
 C(torso,.13,.14,.14,SK,0,.94,0);
 const FO=faceTex('#f0c8a0',!!o.female),FC=faceTex('#f0c8a0',!!o.female,false,true),FM=new THREE.MeshStandardMaterial({map:FO,roughness:.7});g.userData.fm=FM;g.userData.fsk='#f0c8a0';g.userData.ffm=!!o.female;g.userData.fo=FO;g.userData.fc=FC;const head=new THREE.Mesh(new THREE.SphereGeometry(.3,32,20),FM);head.position.y=1.18;head.scale.set(1,1.08,1);head.castShadow=true;torso.add(head);
 
 for(const sd of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),mat(SK));e.scale.set(.45,1,.8);e.position.set(sd*.3,1.18,-.01);torso.add(e)}
 const hm=mat(HC,{roughness:.9}),hc=new THREE.Mesh(new THREE.SphereGeometry(.315,24,12,0,Math.PI*2,0,Math.PI*(o.crim?.3:.45)),hm);hc.position.set(0,1.2,-.02);hc.scale.set(1,1.1,1.04);torso.add(hc);
 if(o.female&&!o.joseon){const lh=new THREE.Mesh(new THREE.CylinderGeometry(.3,.34,.55,16,1,true,Math.PI*.3,Math.PI*1.4),hm);lh.position.set(0,1.0,-.04);torso.add(lh)}
 if(o.joseon){if(o.female){const ch=new THREE.Mesh(new THREE.CylinderGeometry(.31,.64,1.42,18),mat(PA));ch.position.y=-.2;ch.castShadow=true;torso.add(ch);const hem=new THREE.Mesh(new THREE.TorusGeometry(.63,.025,6,24),mat(0xffffff));hem.rotation.x=Math.PI/2;hem.position.y=-.9;torso.add(hem);
   const gc=o.gor??0xd8303a;B(torso,.07,.34,.03,gc,.09,.56,.27);B(torso,.07,.26,.03,gc,.16,.6,.26);const kn=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),mat(gc));kn.position.set(.11,.72,.27);torso.add(kn);
   const bun=new THREE.Mesh(new THREE.SphereGeometry(.13,12,10),hm);bun.position.set(0,1.14,-.31);torso.add(bun);const pin=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.42,6),mat(0xe8c040,{metalness:.6,roughness:.3}));pin.rotation.z=Math.PI/2;pin.position.set(0,1.14,-.33);torso.add(pin);
   const fl=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),mat(0xff7aa8));fl.position.set(.14,1.18,-.3);torso.add(fl)}
  else{const bb=new THREE.Mesh(new THREE.TorusGeometry(.37,.03,6,20),mat(0xf6f2e8));bb.rotation.x=Math.PI/2;bb.position.y=.1;torso.add(bb);B(torso,.06,.24,.03,0xc8b890,.1,.6,.26);
   if(!o.child){C(torso,.46,.46,.022,0x161616,0,1.43,0,26);C(torso,.19,.23,.26,0x161616,0,1.57,0,16);const st=new THREE.Mesh(new THREE.TorusGeometry(.23,.012,4,16,Math.PI),mat(0x222222));st.position.set(0,1.18,.0);st.rotation.set(0,Math.PI/2,Math.PI);torso.add(st)}
   else{const tk=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),hm);tk.position.set(0,1.5,-.05);torso.add(tk)}}
  B(torso,.34,.05,.04,0xffffff,0,.86,.22)}
 if(o.hat==='cap'){const cr=new THREE.Mesh(new THREE.SphereGeometry(.33,18,10,0,Math.PI*2,0,Math.PI*.5),mat(o.hatc??0x5a8ad0));cr.scale.set(1,.7,1);cr.position.set(0,1.44,0);torso.add(cr);const br=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.03,16,1,false,-Math.PI/2,Math.PI),mat(o.hatc??0x5a8ad0));br.position.set(0,1.42,.2);torso.add(br)}
 if(o.hat==='beanie'){const bn=new THREE.Mesh(new THREE.SphereGeometry(.34,18,12,0,Math.PI*2,0,Math.PI*.55),mat(0x3a3a3e,{roughness:1}));bn.scale.set(1,.85,1);bn.position.set(0,1.38,0);torso.add(bn);const rb=new THREE.Mesh(new THREE.TorusGeometry(.31,.05,6,20),mat(0x2a2a2e,{roughness:1}));rb.rotation.x=Math.PI/2;rb.position.y=1.3;torso.add(rb)}
 if(o.shades){const sm=mat(0x0a0a0a,{metalness:.6,roughness:.15});for(const sd of [-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(.18,.09,.03),sm);l.position.set(sd*.11,1.15,.31);torso.add(l)}B(torso,.08,.02,.02,0x0a0a0a,0,1.17,.31)}
 if(o.suit){B(torso,.3,.14,.05,0xf6f6f6,0,.82,.232);B(torso,.06,.36,.02,0x1a1a1a,0,.62,.258)}
 const mkArm=s=>{const pv=new THREE.Group();pv.position.set(s*.44,.92+.78,0);g.add(pv);CAP(pv,.105,.22,SH,0,-.19,0);const el=new THREE.Group();el.position.y=-.4;el.rotation.x=-.18;pv.add(el);pv.userData.e=el;
  CAP(el,.095,.2,o.crim?SH:SK===SH?SK:SH,0,-.16,0);const hd=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),mat(SK));hd.scale.set(.9,1.2,.8);hd.position.y=-.36;el.add(hd);return pv};
 const armL=mkArm(-1),armR=mkArm(1);
 chibiCiv(g,torso,legL,legR,armL,armR);{const bs=.9+Math.random()*.18,ch=.92+Math.random()*.22;g.scale.setScalar(bs);torso.scale.x*=ch;torso.scale.z*=ch}
 for(const q of [g,torso,legL,legR,armL,armR,legL.userData.k,legR.userData.k,armL.userData.e,armR.userData.e,g.userData.hg])mergeKids(q);
 g.userData={...g.userData,legL,legR,armL,armR,torso,ph:Math.random()*6,tb:torso.position.y};return g}

// call every frame: occasional blink by swapping the face texture
export function setMood(g,mood,dur){const u=g.userData;if(!u.fm)return;if(!mood){u.mood=null;u.fm.map=u.fo;return}const fo=u.fo;u.mood=mood;u.mt=dur||3;u.fm.map=faceTex(u.fsk||'#f0c8a0',!!u.ffm,!!u.ftn,false,mood);u.fm.needsUpdate=true}
export function blinkStep(g,dt){const u=g.userData;if(!u.fm)return;if(u.mood){u.mt-=dt;if(u.mt>0)return;u.mood=null;u.fm.map=u.fo;u.bk=1+Math.random()*3}u.bk=(u.bk??(1+Math.random()*4))-dt;if(u.bk<=0){if(u.fm.map!==u.fc){u.fm.map=u.fc;u.bk=.13}else{u.fm.map=u.fo;u.bk=2+Math.random()*4}}}
