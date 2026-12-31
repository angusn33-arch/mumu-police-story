// MUMU 3D City — renders the live field simulation (roads, buildings, traffic, pedestrians, player) in 3D with three.js
import * as THREE from './three.module.min.js';
import {makeCop,animCop,faceTex,setMood} from './cop3d.js';
import {makeFest,makeTree,treeStep,bubble as fBub} from './fest.js';
// rounded box: all edges bevelled (r), optional z squash so instance z-scale restores proportions
function rbox(w,h,d,r,zs){r=Math.min(r,w/2-.01,h/2-.01,d/2-.01);const sh=new THREE.Shape(),x=-w/2+r,y=-h/2+r,W=w-2*r,H=h-2*r;sh.moveTo(x,y-r);sh.lineTo(x+W,y-r);sh.quadraticCurveTo(x+W+r,y-r,x+W+r,y);sh.lineTo(x+W+r,y+H);sh.quadraticCurveTo(x+W+r,y+H+r,x+W,y+H+r);sh.lineTo(x,y+H+r);sh.quadraticCurveTo(x-r,y+H+r,x-r,y+H);sh.lineTo(x-r,y);sh.quadraticCurveTo(x-r,y-r,x,y-r);
 const g=new THREE.ExtrudeGeometry(sh,{depth:Math.max(.01,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r*.999,bevelSegments:3,curveSegments:3});g.translate(0,0,-(d-2*r)/2);g.computeVertexNormals();if(zs)g.scale(1,1,zs);return g}

const GU={uWet:{value:0},uSnow:{value:0}};
function groundMat(tex){const m=new THREE.MeshStandardMaterial({map:tex,roughness:.95});if(JOS)return m;
 m.onBeforeCompile=sh=>{sh.uniforms.uWet=GU.uWet;sh.uniforms.uSnow=GU.uSnow;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvWP=(modelMatrix*vec4(transformed,1.0)).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vWP;uniform float uWet;uniform float uSnow;float gIsRoad=0.;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`)
  .replace('#include <map_fragment>',`#include <map_fragment>
{vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sat=mx-mn,lum=dot(c,vec3(.3,.59,.11));vec2 w=vWP.xz;
 if(sat<.06&&lum<.2){gIsRoad=1.;float g=.86+.22*h21(floor(w*2.2))+.10*(vn(w*.08)-.5);c*=g;}
 else if(sat<.07&&lum<.75){float row=floor(w.y/4.);float bx=fract((w.x+row*4.)/8.),by=fract(w.y/4.);float mortar=max(step(.93,bx),step(.88,by));c*=(.93+.12*h21(vec2(floor((w.x+row*4.)/8.),row)))*(1.-.22*mortar);}
 else if(c.g>c.r&&c.g>c.b&&sat>.08){c*=.85+.3*vn(w*.35)+.08*h21(floor(w*3.));}
 c*=1.-uWet*.28*(gIsRoad>.5?1.:.6);
 float snowy=uSnow*(gIsRoad>.5?.45:.85)*smoothstep(.25,.75,vn(w*.12)*.6+.5);c=mix(c,vec3(.93,.95,.98),snowy);
 diffuseColor.rgb=c;}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,gIsRoad>.5?.16:.4,uWet);')};
 return m}
function makeEnv(ren){try{const pm=new THREE.PMREMGenerator(ren),es=new THREE.Scene(),geo=new THREE.SphereGeometry(100,32,16),c=[],P=geo.attributes.position,top=new THREE.Color(0x6aa8e8),hor=new THREE.Color(0xe8f0f8),gnd=new THREE.Color(0x5a5e60),t=new THREE.Color();
 for(let i=0;i<P.count;i++){const y=P.getY(i)/100;if(y>0)t.copy(hor).lerp(top,Math.pow(y,.6));else t.copy(hor).lerp(gnd,Math.min(1,-y*4));c.push(t.r,t.g,t.b)}geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
 es.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));const sun=new THREE.Mesh(new THREE.SphereGeometry(6,12,8),new THREE.MeshBasicMaterial({color:0xffffff}));sun.material.color.multiplyScalar(18);sun.position.set(50,60,30);es.add(sun);
 for(let k=0;k<6;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(14,30+k*8,14),new THREE.MeshBasicMaterial({color:0x7a8290}));const a=k/6*Math.PI*2;b.position.set(Math.cos(a)*80,0,Math.sin(a)*80);es.add(b)}
 const tex=pm.fromScene(es,.02).texture;pm.dispose();return tex}catch(e){return null}}

let F=null,on=false,ren,scene,cam,raf=0,clock,host,cvs,hemi,sun,ground,gCan,gTex,gO={x:-1e9,y:-1e9},bld=new Map(),facTex=null,roofMats=new Map();
let carBody,carCab,carBar,carWin,pedBody,pedHead,pedLeg,plGrp,plCar,IM={},trees=null,lamps=null,beacon=null,navArrow=null,tgtLabel=null,tgtTxt='';const MAXC=90,MAXP=320,GS=2048;
function IMk(g,m,n){const x=new THREE.InstancedMesh(g,m,n);x.frustumCulled=false;return x}
const tmp=new THREE.Object3D(),col=new THREE.Color(),R_SIDES=[];
const JOS=!!window.JOS;

// realistic facade variants (same window grid as facadeEm so night lights line up): brick, tile, glass, concrete
const FACV={};function facadeV(v){if(FACV[v])return FACV[v];const S=128,c=document.createElement('canvas');c.width=S;c.height=S;const g=c.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a);
 if(v==='brick'){g.fillStyle='#c9c2b8';g.fillRect(0,0,S,S);for(let y=0;y<S;y+=6)for(let x=-12;x<S;x+=16){const ox=(y/6)%2?8:0;g.fillStyle=`hsl(${R(8,18)},${R(38,52)}%,${R(30,40)}%)`;g.fillRect(x+ox+1,y+1,14,4.5)}}
 else if(v==='tile'){g.fillStyle='#d8cfbd';g.fillRect(0,0,S,S);for(let y=0;y<S;y+=8)for(let x=0;x<S;x+=8){g.fillStyle=`hsl(38,${R(18,28)}%,${R(76,84)}%)`;g.fillRect(x+.6,y+.6,6.8,6.8)}}
 else if(v==='glass'){const gr=g.createLinearGradient(0,0,S,S);gr.addColorStop(0,'#5d7a94');gr.addColorStop(.5,'#8fb0c8');gr.addColorStop(1,'#4c6680');g.fillStyle=gr;g.fillRect(0,0,S,S);g.fillStyle='rgba(30,38,48,.9)';for(let x=0;x<S;x+=20)g.fillRect(x+6,0,2,S);for(let y=0;y<S;y+=28)g.fillRect(0,y+6,S,2.4);g.fillStyle='rgba(255,255,255,.12)';for(let x=0;x<S;x+=40)g.fillRect(x+12,0,6,S);}
 else{g.fillStyle='#d4d4d0';g.fillRect(0,0,S,S);for(let i=0;i<500;i++){g.fillStyle=`rgba(0,0,0,${R(.01,.05)})`;g.fillRect(R(0,S),R(0,S),R(1,4),R(1,4))}g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=1;for(let y=0;y<S;y+=28){g.beginPath();g.moveTo(0,y+.5);g.lineTo(S,y+.5);g.stroke()}for(let x=0;x<S;x+=40){g.beginPath();g.moveTo(x+.5,0);g.lineTo(x+.5,S);g.stroke()}}
 if(v!=='glass')for(let y=8;y<60;y+=28)for(let x=6;x<60;x+=20){const X=x*2,Y=y*2;g.fillStyle=v==='brick'?'#f2f0ea':'#e8e8e4';g.fillRect(X-2,Y-2,32,36);const gw=g.createLinearGradient(X,Y,X+28,Y+32);gw.addColorStop(0,'#40566e');gw.addColorStop(.55,'#7d98b0');gw.addColorStop(1,'#34485c');g.fillStyle=gw;g.fillRect(X,Y,28,32);g.fillStyle='#e8e8e4';g.fillRect(X+13,Y,2,32);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(X-3,Y+34,34,3);
  if(v==='brick'&&((x+y)%3===0)){g.fillStyle='rgba(40,40,44,.75)';for(let k=0;k<6;k++)g.fillRect(X+2+k*5,Y,1.2,32)}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;FACV[v]=t;return t}
let SHOPG=null;let ENVT=null;
function floorMat(tex){const m=new THREE.MeshStandardMaterial({map:tex,roughness:.35});m.onBeforeCompile=sh=>{
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvWP=(modelMatrix*vec4(transformed,1.0)).xyz;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vWP;float fWood=0.;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`)
 .replace('#include <map_fragment>',`#include <map_fragment>
{vec3 c=diffuseColor.rgb;float sat=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));vec2 w=vWP.xz;
 if(c.r>c.g&&c.g>c.b&&sat>.12){fWood=1.;float row=floor(w.y/4.);float px=(w.x+h21(vec2(row,3.))*40.)/40.;float seam=max(step(.97,fract(px)),step(.9,fract(w.y/4.)));float grain=vn(vec2(w.x*.15,w.y*2.5+row*7.));c*=(.82+.3*grain+.1*h21(vec2(floor(px),row)))*(1.-.35*seam);}
 else{vec2 tc=floor(w/16.);float mar=vn(w*.18+tc*3.1)*.6+vn(w*.6)*.4;c*=.9+.16*mar+.05*h21(tc);vec2 f=fract(w/16.);float grout=max(step(.96,f.x),step(.96,f.y));c=mix(c,c*.7,grout);}
 diffuseColor.rgb=c;}`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=fWood>.5?.5:.18;')};return m}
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
  add(new THREE.BoxGeometry(o.w,1.4,.8),o.x+o.w/2,h+.7,o.y+.4,'#9aa0a8');
  if(K==='house'||K==='tower'){const fl=Math.min(14,Math.floor(h/10));for(let f=1;f<fl;f++){const fy=f*10;if(K==='house'){const nb=Math.max(1,Math.floor(o.w/22));for(let q=0;q<nb;q++){const bx=o.x+(q+.5)*o.w/nb;add(new THREE.BoxGeometry(o.w/nb*.72,.6,3),bx,fy,o.y+o.h+1.5,'#d8d4cc');add(new THREE.BoxGeometry(o.w/nb*.72,2.6,.25),bx,fy+1.5,o.y+o.h+2.9,'#5a6068');if((q+f+sd)%2===0)add(new THREE.BoxGeometry(3.4,2.4,1.6),bx+o.w/nb*.22,fy+1.6,o.y+o.h+2,'#e4e6e8')}}
   if((f+sd)%2===0)add(new THREE.BoxGeometry(1.6,2.4,3.4),o.x+o.w+.9,fy+3,o.y+o.h*(.3+((f*7+sd)%5)*.1),'#e4e6e8')}}add(new THREE.BoxGeometry(o.w,1.4,.8),o.x+o.w/2,h+.7,o.y+o.h-.4,'#9aa0a8');
  let n=0;for(const q of parts)n+=q.attributes.position.count;const pos=new Float32Array(n*3),nor=new Float32Array(n*3),cc=new Float32Array(n*3);let off=0;for(const q of parts){pos.set(q.attributes.position.array,off);nor.set(q.attributes.normal.array,off);cc.set(q.attributes.color.array,off);off+=q.attributes.position.count*3;q.dispose()}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));geo.setAttribute('color',new THREE.BufferAttribute(cc,3));const m=new THREE.Mesh(geo,ROOFM);m.castShadow=true;g.add(m)}}
function makeBld(o){const g=new THREE.Group(),c=hexCol(o.col),h=JOS?(o.kind==='police'?34:18):Math.max(14,(o.H||3)*10);
 const K0=o.kind||'',FV=JOS?'':(K0==='tower'||K0==='bank'||K0==='dept'||K0==='term')?'glass':K0==='house'?((o.seed||.5)<.6?'brick':'tile'):'concrete';const t=(FV?facadeV(FV):facade()).clone();t.needsUpdate=true;t.repeat.set(Math.max(1,o.w/22),Math.max(1,h/18));const side=new THREE.MeshStandardMaterial({color:JOS?new THREE.Color('#d8ccae'):FV==='glass'?new THREE.Color('#e6eef6'):FV==='brick'?new THREE.Color('#ffffff').lerp(c,.15):FV==='tile'?new THREE.Color('#ffffff').lerp(c,.35):c,map:JOS?null:t,roughness:FV==='glass'?.12:.85,metalness:FV==='glass'?.65:0,emissive:0xffc870,emissiveMap:JOS?null:(()=>{const e=facadeEm().clone();e.needsUpdate=true;e.repeat.copy(t.repeat);return e})(),emissiveIntensity:0});(R_SIDES.push(side));
 const m=new THREE.Mesh(new THREE.BoxGeometry(o.w,h,o.h),[side,side,JOS?side:roof(c),side,side,side]);m.position.set(o.x+o.w/2,h/2,o.y+o.h/2);m.castShadow=m.receiveShadow=true;g.add(m);
 if(JOS){const r=new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT1_2,1,4,1),new THREE.MeshStandardMaterial({color:o.kind==='house'&&o.seed<.55?0xc39a50:0x3e4552,roughness:.9}));r.rotation.y=Math.PI/4;r.scale.set(o.w+14,Math.min(o.w,o.h)*.35+10,o.h+14);r.position.set(o.x+o.w/2,h+r.scale.y/2,o.y+o.h/2);r.castShadow=true;g.add(r)}
 else if(o.H>6){const p=new THREE.Mesh(new THREE.BoxGeometry(o.w*.3,8,o.h*.3),roof(c));p.position.set(o.x+o.w*.62,h+4,o.y+o.h*.4);p.castShadow=true;g.add(p)}
 if(!JOS&&!/^(house|police|prison|factory|palace|swat|academy|school|hospital|phosp|fire)$/.test(K0)&&o.w>=26){if(!SHOPG){SHOPG=new THREE.MeshStandardMaterial({color:0x1c2834,metalness:.6,roughness:.1,emissive:0xffdcaa,emissiveIntensity:0});R_SIDES.push(SHOPG)}const sf=new THREE.Mesh(new THREE.BoxGeometry(o.w+.6,7.6,o.h+.6),SHOPG);sf.position.set(o.x+o.w/2,3.9,o.y+o.h/2);sf.receiveShadow=true;g.add(sf)}
 if(!JOS)addSigns(g,o,h);
 scene.add(g);return g}
function initPools(){
 
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);const std=c=>new THREE.MeshStandardMaterial({color:c,roughness:.6,metalness:.1});
 carBody=IMk(rbox(12,6,24,2.6,1/24),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.32,metalness:.4,clearcoat:1,clearcoatRoughness:.06}),MAXC);carCab=IMk(rbox(10,5,24,2.3,1/24),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.32,metalness:.4,clearcoat:1,clearcoatRoughness:.06}),MAXC);carWin=IMk(rbox(10.4,2.6,24,1.2,1/24),new THREE.MeshPhysicalMaterial({color:0x16202e,roughness:.04,metalness:.2,transparent:true,opacity:.58,clearcoat:1,clearcoatRoughness:0}),MAXC);
 carBar=IMk(box(7,1.6,2.4),new THREE.MeshBasicMaterial({color:0xffffff}),MAXC);
 for(const m of [carBody,carCab,carWin,carBar]){m.castShadow=true;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m)}
 const mk=(k,geo,mat,n)=>{const m=IMk(geo,mat,n);m.castShadow=true;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);IM[k]=m;return m};
 mk('wheel',new THREE.CylinderGeometry(2.4,2.4,1.8,10).rotateZ(Math.PI/2),std(0x15161a),MAXC*6);
 mk('busWin',box(12.3,3.4,1),new THREE.MeshStandardMaterial({color:0x22324a,roughness:.15,metalness:.5}),24);
 mk('truckBox',box(12.4,12,1),std(0xe8e8ea),30);mk('stripe',box(12.6,1.4,1),std(0x2a50c8),MAXC);mk('taxi',box(4,2.2,2.4),new THREE.MeshBasicMaterial({color:0xffd23a}),MAXC);
 mk('light',new THREE.CylinderGeometry(1.35,1.35,.8,16).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:0xfff6c8}),MAXC*2);mk('tail',new THREE.CylinderGeometry(1.05,1.05,.7,14).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:0xc81e1e}),MAXC*2);
 mk('rider',new THREE.CylinderGeometry(2.2,2.4,7,8),std(0x2a2d36),40);
 mk('bump',box(12.8,2,1.6),std(0x2a2c32),MAXC*2);{const pc=document.createElement('canvas');pc.width=128;pc.height=44;const pg=pc.getContext('2d');pg.fillStyle='#ffffff';pg.fillRect(0,0,128,44);pg.strokeStyle='#222';pg.lineWidth=3;pg.strokeRect(2,2,124,40);pg.fillStyle='#1a1a1a';pg.font='bold 26px sans-serif';pg.textAlign='center';pg.textBaseline='middle';pg.fillText('12\uAC00 3456',64,24);const pt=new THREE.CanvasTexture(pc);pt.colorSpace=THREE.SRGBColorSpace;mk('plate',box(4.6,1.6,.5),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.4,map:pt}),MAXC*2)}mk('mirror',box(1.4,1.2,2),std(0xffffff),MAXC*2);mk('roofc',rbox(10,1,24,.45,1/24),new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.32,metalness:.4,clearcoat:1,clearcoatRoughness:.06}),MAXC);mk('dbox',box(5.4,4.8,4.6),std(0xffffff),40);mk('drvH',new THREE.SphereGeometry(1.45,12,8),std(0xffffff),MAXC*2);mk('drvR',new THREE.SphereGeometry(1.55,12,6,0,Math.PI*2,0,Math.PI*.5),std(0xffffff),MAXC*2);mk('drvB',box(3.2,2.4,2.2),std(0xffffff),MAXC*2);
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
  const se=JOS?1:SEA,fs=se===3?.62:1;tmp.position.set(x,(se===3?13.5:15)*sc,z);tmp.scale.set(sc*fs,sc*1.1*fs,sc*fs);tmp.updateMatrix();trees.f.setMatrixAt(n,tmp.matrix);const hv=(h>>4)%10;
  if(se===0){if(hv<5)col.setHSL(.93+hv/200,.55,.82);else col.setHSL(.27,.5,.5)}else if(se===1)col.setHSL(.29+hv/100,.5,.28+((h>>6)%10)/100);else if(se===2){if(hv<5)col.setHSL(.13,.85,.52);else if(hv<8)col.setHSL(.03,.75,.45);else col.setHSL(.08,.7,.42)}else{if(WXR)col.setHSL(.55,.15,.88);else col.setHSL(.07,.18,.32+hv/100)}trees.f.setColorAt(n,col);n++}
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
 const inR=(x,y)=>x>=gO.x&&y>=gO.y&&x<=gO.x+GS&&y<=gO.y+GS;const BW=F.BW,NB=F.NB;let np=0,nh=0,nr=0,ng=0,npo=0,nb=0,nl=0,ny=0,ns=0,nt=0,nw=0;sigList=[];PSL=[];PSV++;let nup=0,nui=0,nut=0;const WV=[];if(WIRES){scene.remove(WIRES);WIRES.geometry.dispose();WIRES=null}
 if(!JOS){for(let i=0;i<=NB;i++)for(let j=0;j<=NB;j++){const X0=i*BW,Y0=j*BW;for(const [x,y,v] of [[X0-5,Y0-5,1],[X0+169,Y0+169,1],[X0+169,Y0-5,0],[X0-5,Y0+169,0]]){if(!inR(x,y)||np>=400)continue;put2(SP.pole,np,x,12,y,0);put2(SP.head,np,x,26,y,v?0:Math.PI/2);put2(SP.lamp,np,x,26,y,v?0:Math.PI/2,1,1,1,'#333');sigList.push([np,i,j,!!v,x,y]);np++}
   for(const [cx,cy] of [[X0-13,Y0-13],[X0+173,Y0-13],[X0-13,Y0+173],[X0+173,Y0+173]]){if(!inR(cx,cy)||PSL.length>=640)continue;const ex=cx<X0+80?1:-1,ey=cy<Y0+80?1:-1;PSL.push([i,j,true,cx,cy,ex>0?Math.PI/2:-Math.PI/2,ex*1.6,0]);PSL.push([i,j,false,cx,cy,ey>0?0:Math.PI,0,ey*1.6])}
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
let DUST=0;const DUSTC=new THREE.Color(0xc9bea2);let WXR=false,SEA=3,SEAW=null;const seaNow=()=>window.__SEA!=null?window.__SEA:window.SEAI?window.SEAI():F&&F.day?(((F.day()-1)/7|0)%4):3;
function syncWeather(tx,ty,dt){const w=window.__WX||(F.weather?F.weather():'');const rain=/비|폭우|태풍|뇌우|rain|storm|typhoon|thunder|shower/i.test(w),snow=/눈|폭설|snow/i.test(w),fog=/안개|fog|mist/i.test(w),storm=/태풍|뇌우|폭우|storm|typhoon|thunder|heavy/i.test(w);WXR=rain||snow;GU.uWet.value+=((rain?1:0)-GU.uWet.value)*Math.min(1,dt*.25);GU.uSnow.value+=((snow?1:(SEA===3&&GU.uSnow.value>.02?GU.uSnow.value:0))-GU.uSnow.value)*Math.min(1,dt*.08);{const sn=seaNow(),key=sn+'|'+(sn===3&&WXR);if(key!==SEAW){const first=SEAW===null;SEAW=key;SEA=sn;if(!first&&trees)buildProps()}}
 if(!RAIN){const N=2400,pos=new Float32Array(N*6);for(let i=0;i<N;i++){const x=(Math.random()-.5)*900,y=Math.random()*420,z=(Math.random()-.5)*900;pos.set([x,y,z,x-1.5,y-14,z],i*6)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));RAIN=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xaac8ee,transparent:true,opacity:.55}));RAIN.frustumCulled=false;scene.add(RAIN);
  const M2=1800,sp=new Float32Array(M2*3);for(let i=0;i<M2;i++)sp.set([(Math.random()-.5)*900,Math.random()*420,(Math.random()-.5)*900],i*3);const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));SNOW=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:3.2,transparent:true,opacity:.9}));SNOW.frustumCulled=false;scene.add(SNOW)}
 RAIN.visible=rain;SNOW.visible=snow;
 if(rain){const a=RAIN.geometry.attributes.position.array,sp=(storm?620:460)*dt;for(let i=0;i<a.length;i+=6){a[i+1]-=sp;a[i+4]-=sp;if(a[i+4]<0){const y=380+Math.random()*60;a[i+1]=y;a[i+4]=y-14}}RAIN.geometry.attributes.position.needsUpdate=true;RAIN.position.set(tx,0,ty)}
 if(snow){const a=SNOW.geometry.attributes.position.array,t2=performance.now()/1000;for(let i=0;i<a.length;i+=3){a[i+1]-=38*dt;a[i]+=Math.sin(t2+i)*.25;if(a[i+1]<0)a[i+1]=400}SNOW.geometry.attributes.position.needsUpdate=true;SNOW.position.set(tx,0,ty)}
 const pm=window.__PM!=null?window.__PM:(window.REAL&&REAL.on()&&REAL.pm!=null?REAL.pm:0);DUST=pm;const fn=fog?280:pm>75?300:pm>35?380:rain?520:snow?600:700,ff=fog?720:pm>75?760:pm>35?950:rain?1150:1500;if(pm>35&&scene.fog.color)scene.fog.color.lerp(DUSTC,pm>75?.06:.03);scene.fog.near+=(fn-scene.fog.near)*.05;scene.fog.far+=(ff-scene.fog.far)*.05;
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
  if(!JOS&&(c.yo||c.state==='pulled'||c.state==='wreck')&&((T*2.6)|0)%2){for(const sd of [-1,1])for(const fb of [-1,1])add(c.x+fx*fb*(L/2-1)-fy*sd*7,c.y+fy*fb*(L/2-1)+fx*sd*7,14,14,0,'#ffb020',.85)}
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
// 보행자 신호등(걷는 사람 초록 / 서있는 사람 빨강)
let PSL=[],PSV=0,PSG=null,PSB=-1;
function psIcon(walk){const c=document.createElement('canvas');c.width=64;c.height=96;const g=c.getContext('2d');g.fillStyle='#111';g.fillRect(0,0,64,96);g.fillStyle='#fff';g.beginPath();g.arc(32,18,9,0,6.283);g.fill();g.lineCap='round';g.strokeStyle='#fff';g.lineWidth=9;
 if(walk){g.beginPath();g.moveTo(32,32);g.lineTo(29,58);g.lineTo(16,84);g.moveTo(29,58);g.lineTo(46,82);g.moveTo(31,38);g.lineTo(14,52);g.moveTo(31,38);g.lineTo(48,50);g.stroke()}else{g.beginPath();g.moveTo(32,32);g.lineTo(32,60);g.moveTo(25,60);g.lineTo(25,86);g.moveTo(39,60);g.lineTo(39,86);g.moveTo(32,36);g.lineTo(20,58);g.moveTo(32,36);g.lineTo(44,58);g.stroke()}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function syncPedSig(T){if(JOS||!F.sigLeft)return;if(!PSG){const mk=(g,m,n)=>{const x=IMk(g,m,n);scene.add(x);return x};PSG={pole:mk(new THREE.CylinderGeometry(.45,.55,18,6),new THREE.MeshStandardMaterial({color:0x5a6068}),700),box:mk(new THREE.BoxGeometry(3.2,4.6,1.6),new THREE.MeshStandardMaterial({color:0x2a2e34}),700),walk:mk(new THREE.BoxGeometry(2.6,3.9,1.75),new THREE.MeshBasicMaterial({map:psIcon(1)}),700),stand:mk(new THREE.BoxGeometry(2.6,3.9,1.75),new THREE.MeshBasicMaterial({map:psIcon(0)}),700)}}
 const G=PSG,blink=((T||0)*2.4|0)%2;let np=0,nw=0,ns=0;
 if(PSB!==PSV){PSB=PSV;const seen={};for(const q of PSL){const k=q[3]+','+q[4];if(seen[k])continue;seen[k]=1;put(G.pole,np++,q[3],9,q[4],0,1,1,1)}hide(G.pole,np)}
 let nb=0;for(const q of PSL){const [i,j,v,x,z,yaw,ox,oz]=q,l=F.sigLeft(i,j,v),hx=x+ox,hz=z+oz,hy=v?16.5:23;put(G.box,nb++,hx,hy,hz,yaw,1.4,1.4,1.4);
  if(l>=4.5||(l>0&&blink)){put(G.walk,nw++,hx,hy,hz,yaw,1.4,1.4,1.4,'#3cff8a')}else if(l<=0){put(G.stand,ns++,hx,hy,hz,yaw,1.4,1.4,1.4,'#ff4a4a')}}
 hide(G.box,nb);hide(G.walk,nw);hide(G.stand,ns)}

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
{const seen=new Set();for(const o of [...Object.values(CARV),...Object.values(CARP)]){if(seen.has(o))continue;seen.add(o);o.ch*=1.2;o.h*=1.06;o.c=Math.min(.9,o.c*1.08)}}

function syncCars(px,py,T){const FS=F.FS;{const sir=FS.cars.filter(c=>c.siren&&!c.gone&&(c.kind==='police'||c.kind==='suv'||c.kind==='swatv'));for(const c of FS.cars){const dx=c.x-(c._hx0??c.x),dy=c.y-(c._hy0??c.y),d=Math.hypot(dx,dy);if(d>.05&&d<40){c._hx=dx/d;c._hy=dy/d}c._hx0=c.x;c._hy0=c.y}
 for(const q of FS.cars){if(q.siren||q.gone||!q._hx){q._yo=(q._yo||0)*.9;continue}let tg=0;for(const pc of sir){if(!pc._hx)continue;const rx=q.x-pc.x,ry=q.y-pc.y,ah=rx*pc._hx+ry*pc._hy,lat=Math.abs(rx*pc._hy-ry*pc._hx);if(ah>0&&ah<110&&lat<14&&(q._hx*pc._hx+q._hy*pc._hy)>.5){tg=6;break}}q._yo=(q._yo||0)+(tg-(q._yo||0))*.08;q._yx=-q._hy*q._yo;q._yy=q._hx*q._yo;q.x+=q._yx;q.y+=q._yy;q._shift=1}}for(const c of FS.cars){const d=Math.hypot(c.x-(c._lx??c.x),c.y-(c._ly??c.y));c._lx=c.x;c._ly=c.y;if(d<40)c._wr=((c._wr||0)+d/2.7)%6.283}let n=0,w=0,bw=0,tb=0,st=0,tx=0,li=0,ri=0,bm=0,mr=0,dc=0,dv=0,rfi=0,db=0;const list=FS.cars.slice();if(F.PL.car&&!list.includes(F.PL.car))list.push(F.PL.car);const night=F.night?F.night():0;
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
  else if(moto){put(carCab,n,c.x,6,c.y,a,.4,.6,L*.4,cc);put(carWin,n,c.x,0,c.y,a,0,0,0);if(ri<40){put(IM.rider,ri,c.x-fx*1,10,c.y-fy*1,a,1,1,1,pc?'#23336e':'#2a2d36');put(IM.helmet,ri,c.x-fx*.6,15,c.y-fy*.6,a,1,1,1,pc?'#ffffff':'#d03030');if(!pc&&!JOS&&db<40){put(IM.dbox,db++,c.x-fx*4.6,10.4,c.y-fy*4.6,a,1,1,1,['#e83a2a','#f0f0f0','#2a7ad0','#f0b020'][(c.id||0)%4])}ri++}}
  else if(P.pk){const o=L*.2;put(carCab,n,c.x+fx*o,cabY,c.y+fy*o,a,.95,P.ch,L*.46,cc);put(carWin,n,c.x+fx*o,cabY+.3,c.y+fy*o,a,.99,.95*P.ch,L*.4);if(tb<30)put(IM.truckBox,tb++,c.x-fx*L*.27,2.2+P.h+.8,c.y-fy*L*.27,a,.96,.14,L*.42,cc)}
  else{const cab=-L*P.o;const ccab=pc&&!JOS?'#ffffff':cc,lo=Math.max(.4,2.5*P.ch-.95),rf=Math.max(.35,2.5*P.ch-1.55);put(carCab,n,c.x-fx*cab,cabY-2.5*P.ch+lo/2,c.y-fy*cab,a,.95*P.w,lo/5,L*P.c,ccab);if(rfi<MAXC)put(IM.roofc,rfi++,c.x-fx*cab,roof-rf/2,c.y-fy*cab,a,.95*P.w,rf,L*P.c*.94,ccab);put(carWin,n,c.x-fx*cab,cabY+.3,c.y-fy*cab,a,.97*P.w,1,L*P.c*.97)}
  if(!moto){const half=L/2-4.5,ww=W/2+.2;for(const s1 of [-1,1])for(const s2 of bus||truck?[-1,0,1]:[-1,1]){if(w<MAXC*6){tmp.rotation.order='YXZ';tmp.position.set(c.x+fx*half*s2+rx*ww*s1,2.6,c.y+fy*half*s2+ry*ww*s1);tmp.rotation.set(c._wr||0,a,0);tmp.scale.set(1.12,1.12,1.12);tmp.updateMatrix();IM.wheel.setMatrixAt(w,tmp.matrix);tmp.rotation.order='XYZ';put(IM.hub,w,c.x+fx*half*s2+rx*(ww+.2)*s1,2.4,c.y+fy*half*s2+ry*(ww+.2)*s1,a,1,1,1);w++}}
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
  if(!JOS&&li<MAXC&&c.state!=='parked'&&c.state!=='wreck'){for(const sd of [-1,1]){const lx=rx*W*.3*sd,lz=ry*W*.3*sd;put(IM.light,li,c.x+fx*(L/2+.2)+lx,4.9,c.y+fy*(L/2+.2)+lz,a,1,1,1,night>.2?'#fff6c8':'#e8eef4');put(IM.tail,li,c.x-fx*(L/2+.2)+lx,4.9,c.y-fy*(L/2+.2)+lz,a,1,1,1,(c._br>0)?'#ff3030':'#b82020');li++}}
  n++}
 for(const m of [carBody,carCab,carWin,carBar])hide(m,n);hide(IM.wheel,w);hide(IM.hub,w);hide(IM.bump,bm);hide(IM.plate,bm);hide(IM.mirror,mr);hide(IM.drvH,dv);hide(IM.roofc,rfi);hide(IM.dbox,db);for(const q of F.FS.cars)if(q._shift){q.x-=q._yx;q.y-=q._yy;q._shift=0}hide(IM.drvR,dv);hide(IM.drvB,dv);hide(IM.decal,dc);hide(IM.busWin,bw);hide(IM.truckBox,tb);hide(IM.stripe,st);hide(IM.taxi,tx);hide(IM.light,li);hide(IM.tail,li);hide(IM.rider,ri);hide(IM.helmet,ri)}
const SKINS=['#f0c8a0','#e8b890','#d8a070','#f4d4b0','#c88a5a'],HAIRS=['#1a1410','#2a1f18','#5a3a20','#111111','#8a6a40','#c8c8c8'],PANTS=['#2a2d36','#3a4a6a','#5a4a3a','#1e1e22','#6a6a72','#2a3a5a','#8a7a5a'];
let PX=null;function pedInit(){const std=c=>new THREE.MeshStandardMaterial({color:c,roughness:.7});const mk=(geo,c,nn)=>{const m=IMk(geo,std(c),nn||MAXP);m.castShadow=true;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);return m};
 PX={torso:mk(rbox(5.4,6.4,3.2,1.25),0xffffff),legs:mk(new THREE.CapsuleGeometry(1.2,1.0,4,10),0xffffff,MAXP*2),shin:mk(new THREE.CapsuleGeometry(1.0,1.2,4,10),0xffffff,MAXP*2),knee:mk(new THREE.SphereGeometry(1.08,10,8),0xffffff,MAXP*2),arms:mk(new THREE.CapsuleGeometry(.8,1.3,4,8),0xffffff,MAXP*2),fore:mk(new THREE.CapsuleGeometry(.68,1.3,4,8),0xffffff,MAXP*2),hand:mk(new THREE.SphereGeometry(.72,10,8),0xffffff,MAXP*2),head:mk(new THREE.SphereGeometry(2.5,20,14),0xffffff),ear:mk(new THREE.SphereGeometry(.55,8,6),0xffffff,MAXP*2),umb:mk(new THREE.ConeGeometry(7.5,2.6,10,1,true),0xffffff),coat:mk(rbox(6.2,7.4,4.2,1.7),0xffffff),mask:mk(rbox(2.9,1.6,.9,.4),0xffffff),ush:mk(new THREE.CylinderGeometry(.18,.18,9,5),0x2a2a2a),nose:mk(new THREE.ConeGeometry(.42,1,4),0xffffff),hair:mk(new THREE.SphereGeometry(2.65,12,8,0,Math.PI*2,0,Math.PI*.5),0xffffff),shoe:mk(rbox(2.4,1.2,3.6,.55),0x151515,MAXP*2),bag:mk(rbox(3,3.6,1.4,.5),0xffffff),chima:mk(new THREE.CylinderGeometry(2.7,4.9,9.4,16),0xffffff),gor:mk(rbox(.9,3.2,.4,.3),0xffffff),gatb:mk(new THREE.CylinderGeometry(6.2,6.2,.3,20),0x1a1a1a),gatc:mk(new THREE.CylinderGeometry(2.1,2.4,2.8,14),0x1a1a1a),bun:mk(new THREE.SphereGeometry(1.3,10,8),0xffffff),pin:mk(new THREE.CylinderGeometry(.22,.22,4.4,6),0xffffff)};PX.head.material.map=faceTex('#ffffff',false,true);PX.umb.material.side=THREE.DoubleSide;PX.umb.material.transparent=true;PX.umb.material.opacity=.88;PX.head.material.needsUpdate=true;PX.nose.geometry.rotateX(Math.PI/2);PX.nose.geometry.rotateZ(Math.PI/4)}

// ===== street life in 3D: groups from the field sim (bench, chat, vendor, busk, photo, flyer, smoke, picnic, kids, exercise, sweep, dogs) + dogs + phones
const DOGQ=[],PHQ=[];let LQ=null;
function mkLQ(){const MX=260,mkI=(g,c,k,mat)=>{const m=IMk(g,mat||new THREE.MeshStandardMaterial({color:c,roughness:.7}),MX*(k||1));m.castShadow=true;scene.add(m);return m};
 const Q={torso:mkI(rbox(5.4,6.4,3.2,1.25),0xffffff),head:mkI(new THREE.SphereGeometry(2.5,20,14),0xffffff),hair:mkI(new THREE.SphereGeometry(2.65,14,8,0,Math.PI*2,0,Math.PI*.55),0xffffff),ear:mkI(new THREE.SphereGeometry(.55,8,6),0xffffff,2),
  legs:mkI(new THREE.CapsuleGeometry(1.2,1.0,4,10),0xffffff,2),shin:mkI(new THREE.CapsuleGeometry(1.0,1.2,4,10),0xffffff,2),arms:mkI(new THREE.CapsuleGeometry(.8,1.3,4,8),0xffffff,2),fore:mkI(new THREE.CapsuleGeometry(.68,1.3,4,8),0xffffff,2),hand:mkI(new THREE.SphereGeometry(.72,10,8),0xffffff,2),shoe:mkI(rbox(2.4,1.2,3.6,.55),0x151515,2),
  bench:mkI(rbox(18,1.2,5,.5),0x8a5a34,.15),benchL:mkI(rbox(1,4.6,4,.3),0x3a3a3a,.3),cart:mkI(rbox(12,7,7,1),0xffffff,.1),umb:mkI(new THREE.ConeGeometry(9,3,12,1,true),0xffffff,.1),pole:mkI(new THREE.CylinderGeometry(.3,.3,12,6),0x444444,.1),
  gtr:mkI(rbox(3.2,4.4,1.2,.8),0xb8702a,.1),neck:mkI(new THREE.BoxGeometry(.7,5,.5),0x3a2410,.1),cam:mkI(rbox(2.4,1.6,1.4,.4),0x1a1a1a,.1),mat:mkI(new THREE.BoxGeometry(22,.3,16),0xffffff,.1),broom:mkI(new THREE.CylinderGeometry(.25,.25,13,5),0xb88a4a,.1),bristle:mkI(rbox(3.4,1.6,1.2,.4),0xd8c070,.1),paper:mkI(new THREE.BoxGeometry(1.8,2.4,.15),0xffffff,.2),case:mkI(rbox(6,1,2.4,.4),0x2a2a2a,.1),
  dbody:mkI(new THREE.CapsuleGeometry(1.5,2.8,4,10),0xffffff,1),dhead:mkI(new THREE.SphereGeometry(1.5,12,10),0xffffff,1),dsnout:mkI(new THREE.SphereGeometry(.8,10,8),0xffffff,1),dear:mkI(new THREE.SphereGeometry(.6,8,6),0xffffff,2),dleg:mkI(new THREE.CapsuleGeometry(.42,1.2,3,6),0xffffff,4),dtail:mkI(new THREE.CapsuleGeometry(.3,1.6,3,6),0xffffff,1),collar:mkI(new THREE.TorusGeometry(1.05,.28,6,12),0xffffff,1),leash:mkI(new THREE.BoxGeometry(.22,.22,1),0xffffff,1),dnose:mkI(new THREE.SphereGeometry(.32,8,6),0x111111,1),
  phone:mkI(rbox(1,1.8,.3,.15),0x1a1a1e,1),door:mkI(rbox(4.6,8,.4,.3),0x9ac0dc,.2,new THREE.MeshStandardMaterial({color:0x9ac0dc,metalness:.5,roughness:.1,transparent:true,opacity:.55})),
  pbody:mkI(new THREE.SphereGeometry(1.1,10,8),0xffffff,.5),phead:mkI(new THREE.SphereGeometry(.6,8,6),0x5a5e6a,.5),pwing:mkI(new THREE.BoxGeometry(1.8,.15,1),0x7a7e8a,1),
  cbody:mkI(new THREE.CapsuleGeometry(1.4,2.4,4,10),0xffffff,.1),chead:mkI(new THREE.SphereGeometry(1.4,12,10),0xffffff,.1),cear:mkI(new THREE.ConeGeometry(.5,1,4),0xffffff,.1),ctail:mkI(new THREE.CapsuleGeometry(.3,2.6,3,6),0xffffff,.1)};
 Q.head.material.map=faceTex('#ffffff',false,true);Q.head.material.needsUpdate=true;Q.umb.material.side=THREE.DoubleSide;Q.dbody.geometry.rotateX(Math.PI/2);Q.cbody.geometry.rotateZ(Math.PI/2);Q.pbody.geometry.scale(1.3,.9,1);Q.dtail.geometry.rotateX(-.8);return Q}

// ===== incident scenes: police tape ring once a unit is on scene, flashing beacons; siren flares above patrol cars
let SCN=null;
function syncScene(T){if(JOS)return;const FS=F.FS;if(!SCN){const tc=document.createElement('canvas');tc.width=128;tc.height=16;const g=tc.getContext('2d');for(let x=0;x<128;x+=32){g.fillStyle='#ffd400';g.fillRect(x,0,16,16);g.fillStyle='#111';g.fillRect(x+16,0,16,16)}g.fillStyle='#111';g.font='bold 11px sans-serif';g.fillText('POLICE LINE',30,12);
  const tt=new THREE.CanvasTexture(tc);tt.wrapS=THREE.RepeatWrapping;tt.colorSpace=THREE.SRGBColorSpace;
  SCN={post:IMk(new THREE.CylinderGeometry(.5,.6,9,8),new THREE.MeshStandardMaterial({color:0xff7a1a,roughness:.5}),120),tape:IMk(new THREE.BoxGeometry(1,1.2,.15),new THREE.MeshStandardMaterial({map:tt,roughness:.6,side:THREE.DoubleSide}),120),flare:[]};scene.add(SCN.post,SCN.tape);
  for(let i=0;i<14;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xff3030,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));sp.scale.set(16,16,1);scene.add(sp);SCN.flare.push(sp)}}
 let np=0,nt=0;const units=[...(FS.squad||[]),...(FS.cars||[]).filter(c=>c.kind==='police'),F.PL];
 for(const c of (FS.calls||[])){if(c.type==='bolo'||c.x==null||np>110)continue;if(Math.hypot(c.x-F.PL.x,c.y-F.PL.y)>QR*.8)continue;if(!units.some(u=>u&&Math.hypot(u.x-c.x,u.y-c.y)<80))continue;
  const N=10,R=26,pts=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2+.2,x=c.x+Math.cos(a)*R,z=c.y+Math.sin(a)*R;if(solidAt(x,z))continue;pts.push([x,z])}
  for(const [x,z] of pts){tmp.position.set(x,4.5,z);tmp.rotation.set(0,0,0);tmp.scale.set(1,1,1);tmp.updateMatrix();SCN.post.setMatrixAt(np++,tmp.matrix)}
  for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L>R*1.4||nt>=118)continue;const sag=Math.sin(T*2+i)*.2;tmp.position.set((a[0]+b[0])/2,7.4+sag,(a[1]+b[1])/2);tmp.rotation.set(0,Math.atan2(a[0]-b[0],a[1]-b[1])+Math.PI/2,0);tmp.scale.set(L,1,1);tmp.updateMatrix();SCN.tape.setMatrixAt(nt++,tmp.matrix)}}
 SCN.post.count=np;SCN.tape.count=nt;SCN.post.instanceMatrix.needsUpdate=true;SCN.tape.instanceMatrix.needsUpdate=true;
 const night=F.night?F.night():0;let k=0;for(const c of (FS.cars||[])){if(k>=SCN.flare.length)break;if(!c.siren||c.gone||Math.hypot(c.x-F.PL.x,c.y-F.PL.y)>QR*.7)continue;for(const sd of [0,1]){const sp=SCN.flare[k++];if(!sp)break;const on=((T*8|0)+sd)%2;sp.material.color.set(sd?0x3060ff:0xff2a2a);sp.material.opacity=(on?.95:.15)*(.45+.55*night);sp.position.set(c.x+(sd?2:-2),15,c.y);sp.visible=true}}
 for(;k<SCN.flare.length;k++)SCN.flare[k].visible=false}
function solidAt(x,z){try{return F.solid?F.solid(x,z):false}catch(e){return false}}
function drawLife(T){if(JOS)return;if(!LQ)LQ=mkLQ();const Q=LQ,FS=F.FS,cnt={};const C=k=>cnt[k]=(cnt[k]||0);
 const P=(m,x,y,z,yaw,pitch,sx,sy,sz,c)=>{const i=cnt[m]=(cnt[m]||0);const M=Q[m];if(i>=M.instanceMatrix.count)return;tmp.position.set(x,y,z);tmp.rotation.set(pitch||0,yaw,0);tmp.scale.set(sx,sy??sx,sz??sx);tmp.updateMatrix();M.setMatrixAt(i,tmp.matrix);if(c){col.set(c);M.setColorAt(i,col)}cnt[m]=i+1};
 tmp.rotation.order='YXZ';
 // person: pose = walk|stand|sit|floor|talk|phone|camera|guitar|jump|cheer|flyer|sweep
 const person=(x,z,yaw,o)=>{const nyo=NYP&&!/sit|floor|guitar|sweep|flyer/.test(o.pose||'');if(nyo)yaw=Math.atan2(NYX-x,NYZ-z);if(NYP&&NYPP.length<80)NYPP.push([x,z,o.sc||1]);const sc=o.sc||1,fx=Math.sin(yaw),fy=Math.cos(yaw),rx=fy,ry=-fx,ph=o.ph||0,pose=nyo?(NYP==='sun'?'stand':NYPOSE[(Math.abs(x*7+z*13)|0)%NYPOSE.length]):(o.pose||'stand');const sit=pose==='sit'||pose==='floor',jump=pose==='jump'?Math.abs(Math.sin(ph*2))*3:0,yo=(pose==='floor'?-5.4:pose==='sit'?-.6:0)+jump;
  P('torso',x,9.2*sc+yo,z,yaw,0,sc,sc,sc,o.shirt);P('head',x,16.4*sc+yo,z,yaw,0,sc*1.45,sc*1.45,sc*1.45,o.skin);P('hair',x-fx*.45,17*sc+yo,z-fy*.45,yaw,-.15,sc*1.45,sc*1.45,sc*1.45,o.hair);
  for(const sd of [-1,1]){P('ear',x+rx*3.55*sd*sc,16.4*sc+yo,z+ry*3.55*sd*sc,yaw,0,.7*sc,1.4*sc,1.1*sc,o.skin);
   const mv=pose==='walk'||pose==='sweep',ang=sit?Math.PI/2*.95:mv?Math.sin(ph*6+(sd>0?Math.PI:0))*.5:pose==='jump'?Math.sin(ph*2)*.25*sd:0,bend=sit?Math.PI/2*.95:.06+Math.max(0,-ang)*1.5,a2=ang-bend,lx=x+rx*1.3*sd*sc,lz=z+ry*1.3*sd*sc,kf=3*Math.sin(ang),ky=6-3*Math.cos(ang),ff=kf+3*Math.sin(a2),fy2=ky-3*Math.cos(a2);
   P('legs',lx+fx*1.5*Math.sin(ang)*sc,(6-1.5*Math.cos(ang))*sc+yo,lz+fy*1.5*Math.sin(ang)*sc,yaw,-ang,sc,sc,sc,o.pant);P('shin',lx+fx*(kf+1.5*Math.sin(a2))*sc,(ky-1.5*Math.cos(a2))*sc+yo,lz+fy*(kf+1.5*Math.sin(a2))*sc,yaw,-a2,sc,sc,sc,o.pant);P('shoe',lx+fx*(ff+.5)*sc,(fy2-.35)*sc+yo,lz+fy*(ff+.5)*sc,yaw,0,sc);
   let aa=mv?-Math.sin(ph*6+(sd>0?Math.PI:0))*.4:.05,el=.3;
   if(pose==='talk'&&sd>0){aa=.6+Math.sin(ph*3)*.35;el=1}if(pose==='phone'&&sd>0){aa=.2;el=2.75}if(pose==='camera'){aa=1.3;el=1.1}if(pose==='guitar'){aa=sd>0?.5+Math.sin(ph*10)*.15:.9;el=sd>0?1.3:1.4}
   if(pose==='jump'||pose==='cheer'){aa=2.7+Math.sin(ph*(pose==='jump'?2:5))*.3;el=.2}if(pose==='flyer'&&sd>0){aa=1.45;el=.1}if(sit){aa=.45;el=.7}if(pose==='sweep'){aa=1.1;el=.6}
   const ax=x+rx*3.3*sd*sc,az=z+ry*3.3*sd*sc,ea=aa+el,ef=2.9*Math.sin(aa),ey=12-2.9*Math.cos(aa),hf=ef+2.7*Math.sin(ea),hy=ey-2.7*Math.cos(ea);
   P('arms',ax+fx*1.45*Math.sin(aa)*sc,(12-1.45*Math.cos(aa))*sc+yo,az+fy*1.45*Math.sin(aa)*sc,yaw,-aa,sc,sc,sc,o.shirt);P('fore',ax+fx*(ef+1.35*Math.sin(ea))*sc,(ey-1.35*Math.cos(ea))*sc+yo,az+fy*(ef+1.35*Math.sin(ea))*sc,yaw,-ea,sc,sc,sc,o.shirt);
   const hx=ax+fx*(hf+.3*Math.sin(ea))*sc,hz=az+fy*(hf+.3*Math.sin(ea))*sc,hyy=(hy-.35)*sc+yo;P('hand',hx,hyy,hz,yaw,0,sc,sc,sc,o.skin);
   if(pose==='phone'&&sd>0)P('phone',hx-rx*.6,hyy+.6,hz-ry*.6,yaw,0,sc);if(pose==='flyer'&&sd>0)P('paper',hx+fx*.8,hyy,hz+fy*.8,yaw,0,sc)}
  if(pose==='camera')P('cam',x+fx*5*sc,14.6*sc+yo,z+fy*5*sc,yaw,0,sc);if(pose==='guitar'){P('gtr',x+fx*2.6*sc-rx*.5,8.6*sc+yo,z+fy*2.6*sc-ry*.5,yaw+.2,0,sc);P('neck',x+fx*2.4*sc-rx*4,10.8*sc+yo,z+fy*2.4*sc-ry*4,yaw,0,sc)}
  if(pose==='sweep'){P('broom',x+fx*4*sc+rx*1.5,6*sc,z+fy*4*sc+ry*1.5,yaw,.5,sc);P('bristle',x+fx*7.6*sc+rx*1.5,.8,z+fy*7.6*sc+ry*1.5,yaw,0,sc)}};
 const dog=(x,z,yaw,ci,ph,lh)=>{const DC=['#c8a070','#f4f0e8','#2a2420','#8a5a30','#e8d8b0'][ci],K=[1,.72,1.08,1.28,.86][ci],fx=Math.sin(yaw),fy=Math.cos(yaw),rx=fy,ry=-fx,b=Math.abs(Math.sin(ph*8))*.4*K;
  P('dbody',x,4.6*K+b,z,yaw,0,K,K,K,DC);P('dhead',x+fx*4.4*K,6.6*K+b,z+fy*4.4*K,yaw,0,K*1.08,K*1.08,K*1.08,DC);P('dsnout',x+fx*5.8*K,6.1*K+b,z+fy*5.8*K,yaw,0,K,K,K,ci===1?'#f8f4ee':DC);P('dnose',x+fx*6.5*K,6.3*K+b,z+fy*6.5*K,yaw,0,K);
  for(const sd of [-1,1])P('dear',x+fx*4.2*K+rx*1.2*sd*K,(ci===2?8.6:8)*K+b,z+fy*4.2*K+ry*1.2*sd*K,yaw,0,.8*K,(ci===2?1.7:1.3)*K,.6*K,ci===1?'#e8c8a0':ci===4?'#c8a070':DC);P('dtail',x-fx*3.4*K,6*K+b,z-fy*3.4*K,yaw+Math.sin(ph*14)*.6,0,K,K,K,DC);
  let k=0;for(const sf of [-1,1])for(const sd of [-1,1]){const sw=Math.sin(ph*8+(k++)*1.6)*.5;P('dleg',x+fx*2*sf*K+rx*1*sd*K,2.2*K,z+fy*2*sf*K+ry*1*sd*K,yaw,sw,K,K,K,DC)}
  P('collar',x+fx*3.6*K,5.9*K+b,z+fy*3.6*K,yaw,0,K,K,K,['#e83a4a','#2a7ae8','#f0b020','#e85ab0','#3ac870'][ci]);
  if(lh){const ax=lh[0],ay=lh[1],az=lh[2],bx=x+fx*3.6*K,by=6.2*K+b,bz=z+fy*3.6*K,dx=bx-ax,dy=by-ay,dz=bz-az,h=Math.hypot(dx,dz),L=Math.hypot(h,dy);P('leash',(ax+bx)/2,(ay+by)/2-.4,(az+bz)/2,Math.atan2(dx,dz),Math.atan2(-dy,h),1,1,L,['#e83a4a','#2a7ae8','#f0b020','#e85ab0','#3ac870'][ci])}};
 const pal=(l,i)=>({shirt:l.cols[i%7],skin:SKINS[(i*3+(l.ph*10|0))%SKINS.length],hair:HAIRS[(i*5+(l.ph*7|0))%HAIRS.length],pant:PANTS[(i*2+(l.ph*5|0))%PANTS.length]});
 const t=T||0;
 for(const l of (FS.life||[])){if(Math.hypot(l.x-F.PL.x,l.y-F.PL.y)>QR*.8)continue;const x=l.x,z=l.y,b=l.ph,ph=t+b;
  switch(l.k){
   case 'bench':{const yw=b;P('bench',x,5.2,z,yw,0,1);for(const sd of [-1,1])P('benchL',x+Math.cos(yw)*7*sd,2.6,z-Math.sin(yw)*7*sd,yw,0,1);for(let i=0;i<2;i++){const ox=(i?4:-4);person(x+Math.cos(yw)*ox,z-Math.sin(yw)*ox,yw,{...pal(l,i),pose:Math.sin(ph+i)>.6&&i?'talk':'sit',ph})}break}
   case 'chat':for(let i=0;i<l.n;i++){const a=b+i*Math.PI*2/l.n,px=x+Math.cos(a)*8,pz=z+Math.sin(a)*8;person(px,pz,Math.atan2(x-px,z-pz),{...pal(l,i),pose:((ph*.5|0)+i)%l.n===0?'talk':i===1&&Math.sin(ph*.3)>.5?'phone':'stand',ph:ph+i})}break;
   case 'vendor':{P('cart',x,6,z,b,0,1,1,1,['#e8402a','#2a8ae8','#f0b020'][(b*3|0)%3]);P('pole',x,13,z,0,0,1);P('umb',x,19,z,0,0,1,1,1,['#ffffff','#ffd84a','#e83a3a'][(b*5|0)%3]);person(x-Math.sin(b)*-8,z-Math.cos(b)*-8,b+Math.PI,{...pal(l,0),pose:'talk',ph});person(x+Math.sin(b)*10,z+Math.cos(b)*10,b+Math.PI,{...pal(l,1),pose:'stand',ph});break}
   case 'busk':{person(x,z,b,{...pal(l,0),pose:'guitar',ph});P('case',x+Math.sin(b)*7,.6,z+Math.cos(b)*7,b,0,1);for(let i=1;i<l.n;i++){const a=b-1+(i/(l.n))*2,px=x+Math.sin(a)*22,pz=z+Math.cos(a)*22;person(px,pz,Math.atan2(x-px,z-pz),{...pal(l,i),pose:Math.sin(ph*.7+i)>.3?'cheer':'stand',ph:ph+i})}break}
   case 'photo':{const px=x+Math.sin(b)*10,pz=z+Math.cos(b)*10;person(px,pz,b+Math.PI,{...pal(l,0),pose:'cheer',ph:ph*.2});person(x-Math.sin(b)*10,z-Math.cos(b)*10,b,{...pal(l,1),pose:'camera',ph});break}
   case 'flyer':person(x,z,b+Math.sin(ph*.5)*.8,{...pal(l,0),pose:'flyer',ph});break;
   case 'smoke':person(x-4,z,Math.PI/2,{...pal(l,0),pose:'phone',ph});person(x+4,z,-Math.PI/2,{...pal(l,1),pose:'talk',ph:ph+1});break;
   case 'picnic':{P('mat',x,.3,z,b,0,1,1,1,['#e84a4a','#4a8ae8','#f0d040'][(b*4|0)%3]);for(let i=0;i<l.n;i++){const a=b+i*Math.PI*2/l.n,px=x+Math.cos(a)*6,pz=z+Math.sin(a)*5;person(px,pz,Math.atan2(x-px,z-pz),{...pal(l,i),pose:'floor',ph})}break}
   case 'kids':for(let i=0;i<l.n;i++){const a=ph*1.6+i*Math.PI*2/l.n,px=x+Math.cos(a)*12,pz=z+Math.sin(a)*12;person(px,pz,a+Math.PI,{...pal(l,i),pose:'walk',ph:ph*1.8+i,sc:.62})}break;
   case 'exercise':for(let i=0;i<l.n;i++)person(x+(i-(l.n-1)/2)*10,z,b,{...pal(l,i),pose:'jump',ph:ph+i*.3});break;
   case 'sweep':person(x,z,l.vx>0?Math.PI/2:-Math.PI/2,{shirt:'#f08a1a',skin:SKINS[1],hair:HAIRS[0],pant:'#3a4a6a',pose:'sweep',ph});break;
   case 'dogs':for(let i=0;i<2;i++){const a=ph*.4+i*Math.PI,px=x+Math.cos(a)*14,pz=z+Math.sin(a)*14,yw=a+Math.PI/2*(i?-1:1)+Math.PI;person(px,pz,-a,{...pal(l,i),pose:'walk',ph:ph+i});dog(px+Math.cos(a)*5,pz+Math.sin(a)*5,-a,(i+(b*3|0))%5,ph+i)}break}}
 for(const st of (F.BSTOPS||[])){if(Math.hypot(st.sx-F.PL.x,st.sy-F.PL.y)>QR*.7)continue;const v=st.axis==='v',face=v?(st.x>st.sx?Math.PI/2:-Math.PI/2):(st.y>st.sy?0:Math.PI),bus=(F.FS.cars||[]).find(b=>b.bsAt===st&&b.stopT>0);
  for(let i=0;i<Math.min(6,st.wait||0);i++){let px=st.sx+(v?0:(i-1.5)*7),pz=st.sy+(v?(i-1.5)*7:0),pose=i%3===1?'phone':'stand',yw=face;
   if(bus&&i===0){const k2=Math.min(1,(4-bus.stopT)/2.5);if(k2>0){px+=(bus.x-px)*k2;pz+=(bus.y-pz)*k2;pose='walk';yw=Math.atan2(bus.x-st.sx,bus.y-st.sy);if(k2>.9)continue}}
   const sd=st.id*7+i;person(px,pz,yw,{shirt:['#e05a5a','#5a8ad0','#7ac05a','#e0c05a','#2a2a2a','#f2f2f2'][sd%6],skin:SKINS[sd%SKINS.length],hair:HAIRS[(sd*3)%HAIRS.length],pant:PANTS[(sd*5)%PANTS.length],pose,ph:t+i})}}

 // shoppers: walk from the sidewalk to a shop door, auto doors slide open, go in, come back out later
 {const SHX=/^(house|police|prison|factory|palace|swat|academy|school|hospital|phosp|fire)$/;let k=0;
  for(const o of (F.BLD||[])){if(k>=18)break;if(SHX.test(o.kind||'')||o.w<26)continue;const cx=o.x+o.w/2,cz=o.y+o.h+.4;if(Math.hypot(cx-F.PL.x,cz-F.PL.y)>QR*.55)continue;k++;
   const seed=((o.x*13+o.y*7)|0)%997,cyc=(t*.08+seed*.013)%1,sx=cx+((seed%5)-2)*9,sz=cz+20;let px,pz,pose='walk',yw,vis=true,open=0;
   if(cyc<.3){const f=cyc/.3;px=sx+(cx-sx)*f;pz=sz+(cz+2-sz)*f;yw=Math.atan2(cx-sx,cz-sz)}else if(cyc<.36){px=cx;pz=cz+2;yw=Math.PI;open=1;if(cyc>.33)vis=false}
   else if(cyc<.62){vis=false;open=0}else if(cyc<.68){px=cx;pz=cz+2;yw=0;open=1;vis=cyc>.64}else{const f=(cyc-.68)/.32;px=cx+(sx+14-cx)*f;pz=cz+2+(sz-cz-2)*f;yw=Math.atan2(sx+14-cx,sz-cz-2)}
   const op=open?Math.min(1,open*2):0;P('door',cx-2.4-op*2.3,4.2,cz,0,0,1);P('door',cx+2.4+op*2.3,4.2,cz,0,0,1);P('mat',cx,.25,cz+3,0,0,.3,1,.25,'#3a3a44');
   if(vis&&px!=null){const sd=seed;person(px,pz,yw,{shirt:['#e05a5a','#5a8ad0','#7ac05a','#e0c05a','#b05ad0','#f2f2f2'][sd%6],skin:SKINS[sd%SKINS.length],hair:HAIRS[(sd*3)%HAIRS.length],pant:PANTS[(sd*5)%PANTS.length],pose,ph:t+sd});if(cyc>.6)P('paper',px+Math.cos(yw)*3,7,pz-Math.sin(yw)*3,yw,0,1.6,1.4,1.2,['#e8402a','#2a8ae8','#f2f2f2'][sd%3])}}}
 // pigeons pecking on plazas/sidewalks; scatter and fly up when the player walks close
 {let k=0;for(const l of (F.FS.life||[])){if(k>=8)break;if(Math.hypot(l.x-F.PL.x,l.y-F.PL.y)>QR*.5)continue;k++;const bx=l.x+30,bz=l.y+18;const nd=Math.hypot(bx-F.PL.x,bz-F.PL.y),fly=Math.max(0,1-nd/45);
  for(let i=0;i<6;i++){const a=i*1.1+l.ph*5,r=3+i*1.3,px=bx+Math.cos(a)*r,pz=bz+Math.sin(a)*r,peck=Math.max(0,Math.sin(t*6+i*2))*.5,fy=fly*(12+i*3+Math.sin(t*8+i)*2);
   P('pbody',px,1.6+fy,pz,a,peck,1,1,1,['#8a8e9a','#6a6e7a','#a8acb4'][i%3]);P('phead',px+Math.cos(a)*1.3,2.6+fy-peck*1.4,pz-Math.sin(a)*1.3,a,0,1);if(fly>.2)for(const sd of [-1,1])P('pwing',px+Math.sin(a)*1.3*sd,2+fy,pz+Math.cos(a)*1.3*sd,a,Math.sin(t*30+i)*.9*sd,1)}}}
 // cats lounging on benches / walls, tail swishing, occasional stretch
 {let k=0;for(const l of (F.FS.life||[])){if(l.k!=='bench'&&l.k!=='smoke')continue;if(k>=5||Math.hypot(l.x-F.PL.x,l.y-F.PL.y)>QR*.5)continue;k++;const cx=l.x-16,cz=l.y+10,c=['#f0a040','#2a2420','#f4f0e8','#9a9aa0'][k%4],st=Math.max(0,Math.sin(t*.4+k))>.95;
  P('cbody',cx,2.6,cz,l.ph,0,1,st?.8:1,st?1.25:1,c);P('chead',cx+Math.cos(l.ph)*3,4+(st?-.6:0),cz-Math.sin(l.ph)*3,l.ph,0,1,1,1,c);for(const sd of [-1,1])P('cear',cx+Math.cos(l.ph)*3+Math.sin(l.ph)*.8*sd,5.3,cz-Math.sin(l.ph)*3+Math.cos(l.ph)*.8*sd,l.ph,0,1,1,1,c);
  P('ctail',cx-Math.cos(l.ph)*3,3.6,cz+Math.sin(l.ph)*3,l.ph+Math.sin(t*2+k)*.7,-.6,1,1,1,c)}}
 for(const d of DOGQ)dog(d[0],d[1],d[2],d[3],d[4],d[5]);for(const q of PHQ)P('phone',q[0],q[1],q[2],q[3],0,1);
 for(const k in Q){const m=Q[k];m.count=Math.min(cnt[k]||0,m.instanceMatrix.count);m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
 if(NYP&&NYS){const COLS=['#e85a5a','#5aa0e8','#7ad05a','#f0c040','#b05ad0','#5ad0c0','#f08a3a'];for(const sp of NYS){if(Math.hypot(sp.x-F.PL.x,sp.z-F.PL.y)>QR*.8)continue;const l={cols:COLS,ph:sp.ph};const n=sp.n;for(let i=0;i<n;i++){const ring=i<6?0:1,a=sp.ph*6+i*(ring?0.52:1.05),r=ring?17:9,px=sp.x+Math.cos(a)*r,pz=sp.z+Math.sin(a)*r;person(px,pz,0,{...pal(l,i),pose:'stand',ph:t+i,sc:i%5===4?.75:1})}}}
}
function syncPeds(px,py,T){if(!PX)pedInit();pedBody.count=pedHead.count=pedLeg.count=0;const FS=F.FS;let n=0,nl=0,na=0,nb=0,ne=0,nu=0,nc=0,nm=0,ndg=0,nch=0,ngo=0,ngt=0,nbn=0;DOGQ.length=0;PHQ.length=0;tmp.rotation.order='YXZ';
 const put=(m,i,x,y,z,yaw,pitch,sc,c)=>{tmp.position.set(x,y,z);tmp.rotation.set(pitch,yaw,0);tmp.scale.set(sc,sc,sc);tmp.updateMatrix();m.setMatrixAt(i,tmp.matrix);if(c){col.set(c);m.setColorAt(i,col)}};
 for(const p of FS.peds){if(n>=Math.min(MAXP,QP))break;if(p.gone||p.inB)continue;if(Math.abs(p.x-px)>620||Math.abs(p.y-py)>620)continue;
  const sc=p.kind==='child'?.72:1,a=-(p.ang||0),yaw=Math.PI+a,fx=Math.sin(p.ang||0),fy=-Math.cos(p.ang||0),rx=-fy,ry=fx,h=((p.x*7+p.y*13)|0)>>>0,hid=(p._h??=(Math.random()*1e6)|0);
  const jf=JOS&&((hid>>1)&1)===0,shirt=JOS?(jf?['#f8e08a','#f8c0d0','#c8e8b0','#fff6e8','#c8d8f8'][hid%5]:['#efeadc','#e4ddc8','#d8e0e8','#c8d0c0'][hid%4]):(p.kind==='thief'||p.kind==='crim'?'#ff8a2a':(p.col||'#5a8ad0')),pant=JOS?'#e2dccc':(p.kind==='thief'||p.kind==='crim'?'#ff8a2a':PANTS[hid%PANTS.length]),skin=SKINS[hid%SKINS.length],hair=JOS&&(hid%2)?'#141414':HAIRS[(hid>>3)%HAIRS.length];
  const down=p.down>0;
  if(down){put(PX.torso,n,p.x,2,p.y,yaw,Math.PI/2,sc,shirt);put(PX.head,n,p.x+fx*7*sc,2.4,p.y+fy*7*sc,yaw,0,sc,skin);put(PX.hair,n,p.x+fx*7.4*sc,2.6,p.y+fy*7.4*sc,yaw,Math.PI/2,sc,hair);put(PX.nose,n,p.x,-50,p.y,0,0,.001);n++;continue}
  const sw=!p.fixed&&!p.pause?Math.sin((p.ph||0)*2)*.6:0;
  put(PX.torso,n,p.x,9.2*sc,p.y,yaw,0,sc,shirt);if(JOS&&nch<MAXP){if(jf){put(PX.chima,nch++,p.x,5.6*sc,p.y,yaw,0,sc,['#d8303a','#2a3a8a','#e86aa0','#3a8a6a','#8a3ab0'][(hid>>3)%5]);put(PX.gor,ngo++,p.x+fx*2.9*sc+rx*.6*sc,10.8*sc,p.y+fy*2.9*sc+ry*.6*sc,yaw,0,sc,['#d8303a','#8a3ab0','#2a3a8a'][hid%3]);put(PX.bun,nbn,p.x-fx*3.2*sc,17.6*sc,p.y-fy*3.2*sc,yaw,0,sc*1.3,'#141414');tmp.position.set(p.x-fx*3.4*sc,17.6*sc,p.y-fy*3.4*sc);tmp.rotation.set(0,yaw,Math.PI/2);tmp.scale.setScalar(sc*1.3);tmp.updateMatrix();PX.pin.setMatrixAt(nbn,tmp.matrix);col.set('#e8c040');PX.pin.setColorAt(nbn,col);nbn++}else if(p.kind!=='child'&&hid%3!==1){put(PX.gatb,ngt,p.x,20.6*sc,p.y,yaw,0,sc,'#1a1a1a');put(PX.gatc,ngt,p.x,22.1*sc,p.y,yaw,0,sc,'#1a1a1a');ngt++}}if(p.act==='dog'&&!JOS&&ndg<160){const dx=p.x+rx*6*sc+fx*3,dz=p.y+ry*6*sc+fy*3;DOGQ.push([dx,dz,yaw,(p._h>>3)%5,(p.walkPh||p.t||0),[p.x+rx*3.4*sc,6.6*sc,p.y+ry*3.4*sc]])}if(p.act==='phone'&&!JOS)PHQ.push([p.x+fx*2.6*sc+rx*3.2*sc,15.2*sc,p.y+fy*2.6*sc+ry*3.2*sc,yaw]);if(!JOS&&SEA===3&&nc<MAXP&&!p.kid&&(hid%5)<4){put(PX.coat,nc++,p.x,(hid%5<2?5.2:7)*sc,p.y,yaw,0,sc,shirt)}put(PX.head,n,p.x,16.4*sc,p.y,yaw,0,sc*1.45,skin);put(PX.hair,n,p.x-fx*.45,17*sc,p.y-fy*.45,yaw,-.15,sc*1.45,hair);if(ne<MAXP*2-1){for(const sd of [-1,1]){tmp.scale.set(.7*sc,1.4*sc,1.1*sc);tmp.position.set(p.x+rx*3.55*sd*sc,16.4*sc,p.y+ry*3.55*sd*sc);tmp.rotation.set(0,yaw,0);tmp.updateMatrix();PX.ear.setMatrixAt(ne,tmp.matrix);col.set(skin);PX.ear.setColorAt(ne,col);ne++}put(PX.nose,n,p.x+fx*3.5*sc,16*sc,p.y+fy*3.5*sc,yaw,0,sc*.7,skin)}if(!JOS&&nm<MAXP&&((hid>>2)%10)<(DUST>75?9:DUST>35?6:SEA===3?2:0)){put(PX.mask,nm++,p.x+fx*3.3*sc,15.3*sc,p.y+fy*3.3*sc,yaw,0,sc*1.4,(hid>>6)%4?'#f4f6f8':'#1a1a1e')}if(WXR&&nu<MAXP&&!p.kid){const uh=(p._h>>5)%6,ux=p.x+fx*1.2*sc+rx*1.6*sc,uz=p.y+fy*1.2*sc+ry*1.6*sc;put(PX.ush,nu,ux,16*sc,uz,yaw,0,sc,'#2a2a2a');put(PX.umb,nu,ux,23*sc,uz,yaw,0,sc,['#eef3f6','#eef3f6','#1a1a1e','#1d2a55','#c03a4a','#e8b020'][uh]);nu++}
  for(const sd of [-1,1]){const lx=p.x+rx*1.4*sd*sc,lz=p.y+ry*1.4*sd*sc,ang=sw*sd;if(nl<MAXP*2-1){const bend=.06+Math.max(0,-ang)*1.5,a2=ang-bend,kf=3*Math.sin(ang),ky=6-3*Math.cos(ang),ff=kf+3*Math.sin(a2),fy2=Math.max(.9,ky-3*Math.cos(a2));put(PX.legs,nl,lx+fx*1.5*Math.sin(ang)*sc,(6-1.5*Math.cos(ang))*sc,lz+fy*1.5*Math.sin(ang)*sc,yaw,-ang,sc,pant);put(PX.knee,nl,lx+fx*kf*sc,ky*sc,lz+fy*kf*sc,yaw,0,sc,pant);put(PX.shin,nl,lx+fx*(kf+1.5*Math.sin(a2))*sc,(ky-1.5*Math.cos(a2))*sc,lz+fy*(kf+1.5*Math.sin(a2))*sc,yaw,-a2,sc,pant);put(PX.shoe,nl,lx+fx*(ff+.5)*sc,(fy2-.35)*sc,lz+fy*(ff+.5)*sc,yaw,Math.min(.5,bend*.4),sc);nl++}
   const ax=p.x+rx*3.5*sd*sc,az=p.y+ry*3.5*sd*sc,ph1=p.act==='phone'&&sd>0,aa=ph1?.2:-sw*sd*(p.act==='jog'?1.3:.8);if(na<MAXP*2-1){const sl=!JOS&&SEA===1&&(hid%3),el=ph1?2.75:p.act==='jog'?1.5:.3+Math.max(0,aa)*.9,a2=aa+el,ef=2.9*Math.sin(aa),ey=12-2.9*Math.cos(aa),hf=ef+2.7*Math.sin(a2),hy=ey-2.7*Math.cos(a2);put(PX.arms,na,ax+fx*1.45*Math.sin(aa)*sc,(12-1.45*Math.cos(aa))*sc,az+fy*1.45*Math.sin(aa)*sc,yaw,-aa,sc,sl?skin:shirt);put(PX.fore,na,ax+fx*(ef+1.35*Math.sin(a2))*sc,(ey-1.35*Math.cos(a2))*sc,az+fy*(ef+1.35*Math.sin(a2))*sc,yaw,-a2,sc,sl?skin:shirt);put(PX.hand,na,ax+fx*(hf+.3*Math.sin(a2))*sc,(hy-.35)*sc,az+fy*(hf+.3*Math.sin(a2))*sc,yaw,0,sc,skin);na++}}
  if(!JOS&&(hid%5===0)&&nb<MAXP)put(PX.bag,nb++,p.x-fx*2.2*sc,9.4*sc,p.y-fy*2.2*sc,yaw,0,sc,['#8a5a34','#2a2a2a','#c8402a','#3a6a9a'][hid%4]);
  n++}
 tmp.rotation.order='XYZ';
 const fin=(m,c)=>{m.count=c;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true};fin(PX.torso,n);fin(PX.head,n);fin(PX.hair,n);fin(PX.ear,ne);fin(PX.nose,n);fin(PX.umb,nu);fin(PX.coat,nc);fin(PX.chima,nch);fin(PX.gor,ngo);fin(PX.gatb,ngt);fin(PX.gatc,ngt);fin(PX.bun,nbn);fin(PX.pin,nbn);fin(PX.mask,nm);fin(PX.ush,nu);fin(PX.legs,nl);fin(PX.shin,nl);fin(PX.knee,nl);fin(PX.shoe,nl);fin(PX.arms,na);fin(PX.fore,na);fin(PX.hand,na);fin(PX.bag,nb);syncCops(px,py)}
/* ---------- 3D interiors ---------- */
const ICOL={'#':'#5a606e',X:'#6b4a2a',D:'#a8784e',b:'#e8e8f0',t:'#8a5a3a',k:'#9aa0aa',S:'#7a5a3a',c:'#b0b4bc',s:'#5a3a6a',M:'#222630',L:'#5a5e66',R:'#6a4a2a',I:'#777',T:'#3a5a8a',w:'#9fd0ff',E:'#f5c518',P:'#1d2a44',d:'#8a6a44',e:'#4a5a7a',v:'#c8d8e8',f:'#7a8a9a',g:'#3a7a4a',l:'#9a8a6a',F:'#e8e0d0',Q:'#c86a3a',W:'#5a6a8a',p:'#6a8a5a',o:'#d0c8b8',n:'#8a7a6a',u:'#aab0ba',Z:'#d8d8d8',B:'#7a4a2a',A:'#3a6a9a',h:'#6a5a4a',J:'#4a4a52',G:'#8a8a40',Y:'#9a5a5a',N:'#5a5a7a',q:'#2a2a30',V:'#c04040',x:'#6a6a6a',r:'#3a3a40',U:'#7a7a8a',m:'#4a6a7a',H:'#8a8a8a',j:'#5a4a3a',K:'#f0a0c0',C:'#3a8a5a'};
const IH={'#':16,L:20,S:18,k:11,D:9,t:9,d:9,M:14,b:5,c:6,s:7,f:6,h:6,N:6,R:9,T:9,w:16,X:0,E:2,B:12,A:16,J:20,Q:12,v:12,Z:12,q:10,r:9,K:0,C:0};
let iscene=null,iFor=null,iBox=null,iFloor=null,iLight=null,iCam=null;
const COPS=[];function syncCops(px,py){const L=((F.FS.squad||[]).filter(o=>!o.in&&!o.hosp)).concat(F.FS.supO||[]);let n=0;
 for(const o of L){if(n>=16)break;if(Math.abs(o.x-px)>600||Math.abs(o.y-py)>600)continue;const role=o.swat?'swat':o.riot?'riot':(o.det||/형사|감식/.test(o.name||''))?'det':'patrol';let c=COPS[n];
  if(!c||c.userData.role!==role){if(c)scene.remove(c);c=makeCop({role,joseon:JOS,female:Math.random()<.25});c.scale.setScalar(7.4);c.userData.role=role;scene.add(c);COPS[n]=c}
  const mv=Math.hypot(o.x-c.position.x,o.y-c.position.z)>.12;c.visible=true;c.position.set(o.x,0,o.y);c.rotation.set(o.down?-Math.PI/2:0,Math.PI-(o.ang||0),0);if(o.down)c.position.y=2;c.userData.ph+=mv?.32:0;animCop(c,c.userData.ph,mv,.016);cheerPose(c,mv);n++}
 for(let i=n;i<COPS.length;i++)COPS[i].visible=false}

function buildInterior(I){const D=I.D,m=D.m,H=m.length,W=m[0].length,SOLC='#bktSscdevfglFQWpRonuZBMAhLkJGYNKqVxrUmHj';
 if(!iscene){iscene=new THREE.Scene();iscene.background=new THREE.Color(0x10141e);if(ENVT){iscene.environment=ENVT;iscene.environmentIntensity=.45}iscene.add(new THREE.HemisphereLight(0xfff6e8,0x404858,1.2));iLight=new THREE.DirectionalLight(0xffffff,1.4);iLight.castShadow=true;iLight.shadow.mapSize.set(1024,1024);const sc=iLight.shadow.camera;sc.left=-400;sc.right=400;sc.top=400;sc.bottom=-400;sc.near=10;sc.far=900;iLight.shadow.normalBias=.5;iscene.add(iLight);iscene.add(iLight.target)}
 if(iBox){iscene.remove(iBox);iBox.geometry.dispose()}if(iFloor){iscene.remove(iFloor);iFloor.material.map.dispose()}
 const fc=document.createElement('canvas');fc.width=W*16;fc.height=H*16;const g=fc.getContext('2d');const st=I.kind.startsWith('station'),base=st?['#d9dde4','#cdd2da']:I.kind==='bar'||I.kind==='club'?['#3a2a3a','#32243a']:['#e3e1da','#d6d3ca'];
 const REC=F.recInterior?F.recInterior():null;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){g.fillStyle=base[(x+y)&1];g.fillRect(x*16,y*16,16,16);const c=m[y][x];if(c==='X'){g.fillStyle='#8a6a44';g.fillRect(x*16,y*16,16,16)}if(c==='E'){g.fillStyle='rgba(245,197,24,.6)';g.fillRect(x*16+3,y*16+3,10,10)}}
 if(REC)for(const [x,y,cl] of REC.f){g.fillStyle=cl;g.fillRect(x*16,y*16,16,16);g.fillStyle='rgba(0,0,0,.05)';g.fillRect(x*16,y*16+15,16,1);g.fillRect(x*16+15,y*16,1,16)}
 const ft=new THREE.CanvasTexture(fc);ft.colorSpace=THREE.SRGBColorSpace;ft.anisotropy=4;iFloor=new THREE.Mesh(new THREE.PlaneGeometry(W*16,H*16),JOS?new THREE.MeshStandardMaterial({map:ft,roughness:.6}):floorMat(ft));iFloor.rotation.x=-Math.PI/2;iFloor.position.set(W*8,0,H*8);iFloor.receiveShadow=true;iscene.add(iFloor);
 let n=0;const list=[];if(REC&&REC.b.length>20){for(const r of REC.b)list.push(r)}else for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=m[y][x];if(!SOLC.includes(c)&&c!=='w')continue;list.push([x,y,c])}
 iBox=IMk(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({roughness:.55,metalness:.05}),Math.max(1,list.length));iBox.castShadow=iBox.receiveShadow=true;
 for(const it of list){if(it.length>3){const [x,y,z,w,d,h,top,lc]=it;tmp.position.set((x+w/2)*16,(z||0)+Math.max(.5,h)/2,(y+d/2)*16);tmp.rotation.set(0,0,0);tmp.scale.set(Math.max(.3,w*16),Math.max(.5,h),Math.max(.3,d*16));tmp.updateMatrix();iBox.setMatrixAt(n,tmp.matrix);try{col.set(top&&top[0]==='#'?top:lc||'#8a8f99')}catch(e){col.set('#8a8f99')}iBox.setColorAt(n,col);n++;continue}
  const [x,y,c]=it;const h=IH[c]??8,wall=c==='#'||c==='w',inset=wall?0:2;tmp.position.set(x*16+8,h/2,y*16+8);tmp.rotation.set(0,0,0);tmp.scale.set(16-inset,h,16-inset);tmp.updateMatrix();iBox.setMatrixAt(n,tmp.matrix);col.set(ICOL[c]||'#8a8f99');if(wall&&c==='#'&&((x+y)%9===0))col.offsetHSL(0,0,.04);iBox.setColorAt(n,col);n++}
 iBox.count=n;iscene.add(iBox);iFor=I}
let iPed=null,iHead=null;

let IQ=null;const IQM=320;
function drawIAg(ag){if(!IQ){const mk=(g,c,k)=>{const m=IMk(g,new THREE.MeshStandardMaterial({color:c,roughness:.7}),IQM*(k||1));m.castShadow=true;iscene.add(m);return m};
  IQ={torso:mk(rbox(5.4,6.4,3.2,1.25),0xffffff),head:mk(new THREE.SphereGeometry(2.5,20,14),0xffffff),hair:mk(new THREE.SphereGeometry(2.65,14,8,0,Math.PI*2,0,Math.PI*.55),0xffffff),nose:mk(new THREE.ConeGeometry(.42,1,4),0xffffff),ear:mk(new THREE.SphereGeometry(.55,8,6),0xffffff,2),
   legs:mk(new THREE.CapsuleGeometry(1.2,1.0,4,10),0xffffff,2),shin:mk(new THREE.CapsuleGeometry(1.0,1.2,4,10),0xffffff,2),arms:mk(new THREE.CapsuleGeometry(.8,1.3,4,8),0xffffff,2),fore:mk(new THREE.CapsuleGeometry(.68,1.3,4,8),0xffffff,2),hand:mk(new THREE.SphereGeometry(.72,10,8),0xffffff,2),shoe:mk(rbox(2.4,1.2,3.6,.55),0x151515,2),bun:mk(new THREE.SphereGeometry(1.3,10,8),0xffffff)};
  IQ.head.material.map=faceTex('#ffffff',false,true);IQ.head.material.needsUpdate=true;IQ.nose.geometry.rotateX(Math.PI/2);IQ.nose.geometry.rotateZ(Math.PI/4);iPed.visible=iHead.visible=false}
 const put=(m,i,x,y,z,yaw,pitch,sc,c)=>{tmp.position.set(x,y,z);tmp.rotation.set(pitch,yaw,0);tmp.scale.set(sc,sc,sc);tmp.updateMatrix();m.setMatrixAt(i,tmp.matrix);if(c){col.set(c);m.setColorAt(i,col)}};
 tmp.rotation.order='YXZ';let n=0,l=0,e=0,b=0;const now=performance.now()/1000;
 for(const a of ag){if(n>=IQM)break;const x=a.x*16,z=a.y*16,lk=a.lk||{},sc=a.role==='child'?.7:1;const dx=x-(a._px??x),dz=z-(a._pz??z),sp=Math.hypot(dx,dz);a._px=x;a._pz=z;
  if(sp>.02){a._yaw=Math.atan2(dx,dz);a._ph=(a._ph||0)+sp*.45}const yaw=a._yaw??((n*1.7)%6.28),mv=sp>.02,fx=Math.sin(yaw),fy=Math.cos(yaw),rx=fy,ry=-fx,ph=a._ph||0;
  const skin=lk.s||'#efc39f',shirt=lk.u||'#5a8ad0',pant=lk.p||'#2a2d36',hair=lk.h||'#2a1f18';
  put(IQ.torso,n,x,9.2*sc,z,yaw,0,sc,shirt);put(IQ.head,n,x,16.4*sc,z,yaw,0,sc*1.45,skin);put(IQ.hair,n,x-fx*.45,17*sc,z-fy*.45,yaw,-.15,sc*1.45,hair);put(IQ.nose,n,x+fx*3.5*sc,16*sc,z+fy*3.5*sc,yaw,0,sc*.7,skin);
  if(lk.f&&b<IQM)put(IQ.bun,b++,x-fx*3.8*sc,16.8*sc,z-fy*3.8*sc,yaw,0,sc*1.4,hair);
  for(const sd of [-1,1]){tmp.scale.set(.7*sc,1.4*sc,1.1*sc);tmp.position.set(x+rx*3.55*sd*sc,16.4*sc,z+ry*3.55*sd*sc);tmp.rotation.set(0,yaw,0);tmp.updateMatrix();IQ.ear.setMatrixAt(e,tmp.matrix);col.set(skin);IQ.ear.setColorAt(e,col);e++;
   const ang=mv?Math.sin(ph+(sd>0?Math.PI:0))*.5:0,lx=x+rx*1.3*sd*sc,lz=z+ry*1.3*sd*sc;const bend=.06+Math.max(0,-ang)*1.5,a2=ang-bend,kf=3*Math.sin(ang),ky=6-3*Math.cos(ang),ff=kf+3*Math.sin(a2),fy2=Math.max(.9,ky-3*Math.cos(a2));
   put(IQ.legs,l,lx+fx*1.5*Math.sin(ang)*sc,(6-1.5*Math.cos(ang))*sc,lz+fy*1.5*Math.sin(ang)*sc,yaw,-ang,sc,pant);put(IQ.shin,l,lx+fx*(kf+1.5*Math.sin(a2))*sc,(ky-1.5*Math.cos(a2))*sc,lz+fy*(kf+1.5*Math.sin(a2))*sc,yaw,-a2,sc,pant);put(IQ.shoe,l,lx+fx*(ff+.5)*sc,(fy2-.35)*sc,lz+fy*(ff+.5)*sc,yaw,Math.min(.5,bend*.4),sc);
   const phone=a.act==='phone'&&sd>0,aa=phone?1.1:mv?-ang*.8:.05,ax=x+rx*3.3*sd*sc,az=z+ry*3.3*sd*sc,el=phone?1.6:.3+Math.max(0,aa)*.9,ea=aa+el,ef=2.9*Math.sin(aa),ey=12-2.9*Math.cos(aa),hf=ef+2.7*Math.sin(ea),hy=ey-2.7*Math.cos(ea);
   put(IQ.arms,l,ax+fx*1.45*Math.sin(aa)*sc,(12-1.45*Math.cos(aa))*sc,az+fy*1.45*Math.sin(aa)*sc,yaw,-aa,sc,shirt);put(IQ.fore,l,ax+fx*(ef+1.35*Math.sin(ea))*sc,(ey-1.35*Math.cos(ea))*sc,az+fy*(ef+1.35*Math.sin(ea))*sc,yaw,-ea,sc,shirt);put(IQ.hand,l,ax+fx*(hf+.3*Math.sin(ea))*sc,(hy-.35)*sc,az+fy*(hf+.3*Math.sin(ea))*sc,yaw,0,sc,skin);l++}
  n++}
 for(const [k,c] of [['torso',n],['head',n],['hair',n],['nose',n],['bun',b],['ear',e],['legs',l],['shin',l],['arms',l],['fore',l],['hand',l],['shoe',l]]){const m=IQ[k];m.count=c;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}
function drawInterior(PL,T){const I=F.FS.inside;if(iFor!==I)buildInterior(I);if(F.simTick)F.simTick(1/60);
 if(!iPed){iPed=IMk(new THREE.CylinderGeometry(2.6,2.9,8,8),new THREE.MeshStandardMaterial({roughness:.6}),160);iHead=IMk(new THREE.SphereGeometry(2.4,10,8),new THREE.MeshStandardMaterial({color:0xf0c8a0}),160);for(const m of [iPed,iHead]){m.castShadow=true;iscene.add(m)}iscene.add(plGrp.clone(true));iscene.userData.pl=iscene.children[iscene.children.length-1]}
 const ag=(I.sim&&I.sim.ag)||[];let n=0;drawIAg(ag);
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
 for(const p of F.FS.peds){if(p.gone||p.inB)continue;if(Math.abs(p.x-px)>380||Math.abs(p.y-py)>380)continue;if(p.wanted||p.wantedWhy)use(p.x,30,p.y,'🚨',14);else if(p.state==='caught')use(p.x,26,p.y,((T*.7)|0)%2?'😢':'🔗',11);else if(WXR&&!p.umb&&!p.kid&&((p._h||0)%7===0))use(p.x,27,p.y,'💦',9);else if(p.act==='dog'&&((p._h||0)%4===0)&&((T*.4+p.x*.01)%5)<1.6)use(p.x,27,p.y,'🥰',9);else if(p.talk&&Math.hypot(p.x-px,p.y-py)<120)use(p.x,28,p.y,'💬',11)}
 for(const l of (F.life?F.life():[])){if(l.gone||l.done)continue;if(Math.abs(l.x-px)>380||Math.abs(l.y-py)>380)continue;const e=LIFEE[l.k];if(e&&((T*.5+l.x*.01)%4)<2.6)use(l.x,30,l.y,e,12)}
 if(CHT>0){for(const c of COPS)if(c.visible)use(c.position.x,36,c.position.z,((T*3)|0)%2?'🎉':'👏',13);const cu=plGrp&&plGrp.userData.cop;if(cu&&plGrp.visible)use(plGrp.position.x,38,plGrp.position.z,'🎉',15)}
 for(let i=n;i<BUBS.length;i++)BUBS[i].visible=false;
 if(TM&&TM.visible){TM.userData.t+=1/60;TM.scale.setScalar(1+TM.userData.t*1.5);TM.material.opacity=Math.max(0,1-TM.userData.t*1.4);if(TM.userData.t>.8)TM.visible=false}}
let camP=new THREE.Vector3(),camL=new THREE.Vector3(),first=true;
// ===== 새해·연말 축제 (거리) =====
let NYP=0,NYX=0,NYZ=0,NYS=null,NYPP=[],FC=null;const NYPOSE=['cheer','cheer','camera','phone','cheer'];
function nySpots(px,py,need){if(NYS&&NYS.ref&&Math.hypot(NYS.ref[0]-px,NYS.ref[1]-py)<240)return;const out=[];out.ref=[px,py];for(let k=0;k<60&&out.length<need;k++){const a=Math.random()*6.283,r=60+Math.random()*170,x=px+Math.cos(a)*r,z=py+Math.sin(a)*r;let ok=!solidAt(x,z);for(let q=0;q<8&&ok;q++){const b=q*.785;if(solidAt(x+Math.cos(b)*22,z+Math.sin(b)*22))ok=false}if(ok&&out.every(o=>Math.hypot(o.x-x,o.z-z)>70))out.push({x,z,ph:Math.random(),n:10+(Math.random()*6|0)})}NYS=out}
function festCity(tx,ty,dt,night){const NY=window.NY;if(!NY)return;const st=NY.st||NY.state();
 if(!FC){FC={fw:makeFest(scene,{s:3.2,n:gqLv==='low'?1000:2000,size:1.25}),trees:[],bub:[],bubT:1,boomed:false,snd:0,sc:null,hc:null};FC.fw.onBurst=s=>{try{if(s.type==='crackle')SND.sfx('crackle');else if(s.type==='text'||(++FC.snd)%2===0)SND.sfx('fw')}catch(e){}};FC.fw.onLaunch=()=>{try{if(Math.random()<.35)SND.sfx('fwl')}catch(e){}};FC.sc=sun.color.clone();FC.hc=hemi.color.clone()}
 const dir=cam.getWorldDirection(new THREE.Vector3()),cy0=cam.position.y,H=Math.max(28,Math.min(85,cy0*.32)),dd=(cy0-H)/Math.max(.2,-dir.y),upS=new THREE.Vector3(0,1,0).applyQuaternion(cam.quaternion),fx=cam.position.x+dir.x*dd+upS.x*H*.45,fy=cam.position.y+dir.y*dd+upS.y*H*.45,fz=cam.position.z+dir.z*dd+upS.z*H*.45,crowd=NY.crowd(st)&&!JOS;
 NYP=crowd?'ny':(st.ph==='sun'&&!JOS?'sun':0);NYX=fx;NYZ=fz;
 if((st.decor||NYP)&&!JOS)nySpots(tx,ty,gqLv==='low'?2:3);
 // 트리
 const deco=st.decor&&!JOS;while(deco&&FC.trees.length<3){const tr=makeTree(64);scene.add(tr);FC.trees.push(tr)}
 FC.trees.forEach((tr,i)=>{const sp=NYS&&NYS[i];tr.visible=!!(deco&&sp);if(tr.visible){tr.position.set(sp.x,0,sp.z);treeStep(tr,(FS0().t||0)+i,Math.max(.2,night))}});
 // 불꽃
 if(st.ph==='count')FC.boomed=false;
 if(st.ph==='boom'&&st.sinceNY<4&&!FC.boomed){FC.boomed=true;FC.fw.text(fx,fy+10,fz,String(st.ny),cam);for(let i=0;i<10;i++)FC.fw.launch(fx+(Math.random()-.5)*200,fz+(Math.random()-.5)*80,null,fy*(.8+Math.random()*.4))}
 const fl=FC.fw.step(dt,NY.fw(st)*(gqLv==='low'?.5:1),fx,fy,fz,170,cam);
 if(fl>0){hemi.intensity+=fl*.35;scene.background.offsetHSL(0,0,Math.min(.1,fl*.05))}
 // 해돋이 빛
 if(st.ph==='sun'){const w=Math.min(1,Math.max(0,(st.h-6)/3));sun.color.setRGB(1,.62+w*.3,.45+w*.45);hemi.color.setRGB(1,.82+w*.15,.75+w*.2);scene.background.lerp(new THREE.Color(1,.6,.45),.35*(1-w))}else{sun.color.copy(FC.sc);hemi.color.copy(FC.hc)}
 scene.fog.color.copy(scene.background);
 // 인사 말풍선
 const talk=NYP||st.ph==='day1';for(let i=FC.bub.length-1;i>=0;i--){const b=FC.bub[i];b.userData.l-=dt;b.material.opacity=Math.min(1,b.userData.l*2);b.position.y+=dt*2;if(b.userData.l<=0){scene.remove(b);b.material.map.dispose();b.material.dispose();FC.bub.splice(i,1)}}
 if(talk&&NYPP.length){FC.bubT-=dt;if(FC.bubT<=0&&FC.bub.length<5){FC.bubT=st.ph==='boom'?.7:1.6;const T=NY.T,L=st.ph==='boom'?(Math.random()<.5?T.greet:T.cheer):st.ph==='sun'?T.sun:st.ph==='day1'?T.greet:st.ph==='count'&&st.left<15?T.cnt:T.eve;const q=NYPP[Math.random()*NYPP.length|0];const b=fBub(NY.tx(L[Math.random()*L.length|0],st),11);b.position.set(q[0],30*q[2],q[1]);b.userData.l=2.8;scene.add(b);FC.bub.push(b)}}
 NYPP.length=0}
function FS0(){return (F&&F.FS)||{}}
export function _fest(){return FC?{fw:FC.fw.busy(),bursts:FC.fw.bursts,trees:FC.trees.filter(x=>x.visible).length,spots:NYS?NYS.length:0,bub:FC.bub.length,np:NYP}:null}

// ===== 감정: 사건 해결 시 경찰 환호 =====
let CHT=0,CHS=-1;
function cheerCheck(dt){try{const st=window.MUMU&&MUMU.S&&MUMU.S(),v=st&&st.today?st.today.solved|0:0;if(CHS>=0&&v>CHS){CHT=3.4;try{window.SND&&SND.sfx('cheer')}catch(e){}}CHS=v}catch(e){}if(CHT>0)CHT-=dt}
function cheerPose(c,mv){const u=c.userData;if(CHT<=0){u.chm=0;return}if(!u.chm){u.chm=1;try{setMood(c,'happy',3.4)}catch(e){}}if(u.armL){const w=Math.sin(performance.now()/110+(u.ph||0))*.35;u.armL.rotation.x=-2.75+w;u.armR.rotation.x=-2.75-w;const eL=u.armL.userData&&u.armL.userData.e,eR=u.armR.userData&&u.armR.userData.e;if(eL)eL.rotation.x=-.1;if(eR)eR.rotation.x=-.1}}
export function _cheer(){CHT=3.4}

function frame(){raf=requestAnimationFrame(frame);if(!on)return;if(host.hidden||document.hidden)return;const FS=F.FS,PL=F.PL,T=FS.t||0;cheerCheck(.016);if(F.inside&&F.inside()){try{drawInterior(PL,T)}catch(e){console.error(e)}return}
 const GQq=gqApply(ren,[sun,iLight]);gqTick(clock?clock.getDelta():1/60);QR=GQq.rad;QP=GQq.peds;const tx=PL.car?PL.car.x:PL.x,ty=PL.car?PL.car.y:PL.y;groundUpdate(tx,ty);syncBld(tx,ty);syncCars(tx,ty,T);syncPeds(tx,ty,T);try{syncScene(T)}catch(e){}try{drawLife(T)}catch(e){if(!window.__LE){window.__LE=1;console.error(e)}}syncTarget(tx,ty,T);syncDog();syncBubbles(tx,ty,T);syncBoats(tx,ty,T);const WXS=syncWeather(tx,ty,1/60);if(wTex){wTex.offset.x=(T*.012)%1;wTex.offset.y=(T*.007)%1}if(((T*10)|0)%3===0){syncSignals();try{syncPedSig(T)}catch(e){if(!window.__PSE){window.__PSE=1;console.error(e)}}}if(lamps){const nt=F.night?F.night():0;lamps.h.material.color.set(nt>.15?(JOS?0xff9a4a:0xfff0c0):(JOS?0xa83a2a:0x9a9a8a))}
 plGrp.visible=!PL.car&&!PL.boat;{const lx=plGrp.position.x,lz=plGrp.position.z,mv=Math.hypot(PL.x-lx,PL.y-lz)>.15;plGrp.position.set(PL.x,0,PL.y);plGrp.rotation.y=Math.PI-(PL.ang||0);const cu=plGrp.userData.cop;if(cu){cu.userData.ph+=mv?.32:0;animCop(cu,cu.userData.ph,mv,.016);cheerPose(cu,mv)}}
 const fz=F.fz?F.fz():1,sp=PL.car?Math.hypot(PL.car.vx||0,PL.car.vy||0):0,dist=(PL.car?330+Math.min(180,sp*.5):270)/fz;
 if(window.C3DCAM===undefined){try{window.C3DCAM=localStorage.getItem('mumu_cam')||'top'}catch(e){window.C3DCAM='top'}}
 if(window.C3DCAM==='chase'&&PL.car&&!gest.n){let ty2=-(PL.car.ang||0),d=ty2-camYaw;d=Math.atan2(Math.sin(d),Math.cos(d));camYaw+=d*.06}else if(window.C3DCAM==='top'&&!gest.n&&!gest.manual){camYaw*=.92}
 window.C3DYAW=camYaw;const hz=dist*.78*(window.C3DCAM==='chase'&&PL.car?1.25:1),vt=dist*1.05*camTilt*(window.C3DCAM==='chase'&&PL.car?.55:1);
 const want=new THREE.Vector3(tx+Math.sin(camYaw)*hz,vt,ty+Math.cos(camYaw)*hz),look=new THREE.Vector3(tx-Math.sin(camYaw)*dist*.05,0,ty-Math.cos(camYaw)*dist*.05);if(first){camP.copy(want);camL.copy(look);first=false}camP.lerp(want,.1);camL.lerp(look,.14);cam.position.copy(camP);cam.lookAt(camL);
 sun.position.set(tx+180,320,ty+120);sun.target.position.set(tx,0,ty);sun.target.updateMatrixWorld();
 try{syncFx(tx,ty,T,1/60,F.night?F.night():0)}catch(e){console.error(e)}
 const night=F.night?F.night():0;ren.toneMappingExposure=1-.42*night;if(scene.environment)scene.environmentIntensity=.75-.62*night;sun.intensity=2.4*(1-night*.85)*(WXS.cloudy?.45:1)+flash*6;if(Math.abs((frame._n||0)-night)>.02){frame._n=night;for(const m of R_SIDES)m.emissiveIntensity=JOS?0:night*1.2}hemi.intensity=1.15*(1-night*.78)*(WXS.cloudy?.85:1)+flash*3;scene.background.setRGB(.6*(1-night*.85)+.03,.78*(1-night*.85)+.04,.93*(1-night*.8)+.1);if(WXS.cloudy)scene.background.lerp(new THREE.Color(.5*(1-night*.8)+.05,.53*(1-night*.8)+.05,.58*(1-night*.8)+.08),.7);scene.fog.color.copy(scene.background);
 try{const pn=performance.now(),fdt=Math.min(.1,Math.max(.005,(pn-(frame._fp||pn))/1000));frame._fp=pn;festCity(tx,ty,fdt,night)}catch(e){if(!window.__FCE){window.__FCE=1;console.error(e)}}
 ren.render(scene,cam)}
function resize(){if(!ren)return;const w=host.clientWidth,h=host.clientHeight;ren.setSize(w,h,false);cam.aspect=w/Math.max(1,h);cam.updateProjectionMatrix()}
function start(){host=document.getElementById('field');const cv2=host.querySelector('canvas.main');
 if(!ren){scene=new THREE.Scene();scene.background=new THREE.Color(0x9ccbee);scene.fog=new THREE.Fog(0x9ccbee,700,1500);cam=new THREE.PerspectiveCamera(45,1,2,3000);
  ren=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});try{ENVT=makeEnv(ren);scene.environment=ENVT;scene.environmentIntensity=.75}catch(e){}ren.setPixelRatio(Math.min(2,devicePixelRatio||1));ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.outputColorSpace=THREE.SRGBColorSpace;
  cvs=ren.domElement;cvs.id='c3d';cvs.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none';
  hemi=new THREE.HemisphereLight(0xe2f0ff,0x5a6a4a,1.15);scene.add(hemi);sun=new THREE.DirectionalLight(0xfff0d8,2.4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-420;sc.right=420;sc.top=420;sc.bottom=-420;sc.near=20;sc.far=900;sun.shadow.bias=-.0005;sun.shadow.normalBias=.6;scene.add(sun);scene.add(sun.target);
  gCan=document.createElement('canvas');gCan.width=gCan.height=GS;gTex=new THREE.CanvasTexture(gCan);gTex.colorSpace=THREE.SRGBColorSpace;gTex.anisotropy=8;gTex.magFilter=THREE.LinearFilter;
  ground=new THREE.Mesh(new THREE.PlaneGeometry(GS,GS),groundMat(gTex));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
  const far=new THREE.Mesh(new THREE.PlaneGeometry(20000,20000),new THREE.MeshStandardMaterial({color:0x4a7a52,roughness:1}));far.rotation.x=-Math.PI/2;far.position.y=-.5;scene.add(far);
  initPools();clock=new THREE.Clock();new ResizeObserver(resize).observe(host)}
 if(cv2){cv2.style.visibility='hidden';cv2.insertAdjacentElement('afterend',cvs)}on=true;window.C3DON=1;first=true;gO.x=-1e9;resize();if(!raf)frame();
 if(!cvs._g){cvs._g=1;bindGest(cvs)}}
function stop(){on=false;window.C3DON=0;if(raf){cancelAnimationFrame(raf);raf=0}const cv2=host&&host.querySelector('canvas.main');if(cv2)cv2.style.visibility='';if(cvs&&cvs.parentNode)cvs.remove()}
export function toggle(api){F=api;if(on)stop();else start();return on}
export function isOn(){return on}
export function stats(){return ren?{calls:ren.info.render.calls,tris:ren.info.render.triangles,bld:bld.size,cars:carBody.count,peds:pedBody.count}:null}
