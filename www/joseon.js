/* 무무 포도청 스토리 — 조선시대 모드: 화면 글자를 조선 용어로 바꿔 줍니다 */
(function(){
if(!window.JOS)return;
const EN=/en\.html/.test(location.pathname);
const KO=[
 ['무무 경찰청 스토리','무무 포도청 스토리'],['MUMU POLICE STORY','MUMU PODOCHEONG STORY'],
 ['대한민국 최고의 경찰청','조선 제일의 포도청'],['작은 파출소에서','작은 순라청에서'],
 ['경찰청장','포도대장'],['경찰서장','포도대장'],['경찰청','포도청'],['경찰서','포도청'],['파출소','순라청'],['지구대','순라청'],['치안센터','순라막'],
 ['경찰관','포졸'],['경찰병원','혜민서'],['경찰학교','무과 수련원'],['경찰차','군마'],['경찰 승합차','포도청 수레'],['경찰','포졸'],
 ['치안총감','영의정'],['치안정감','병조판서'],['치안감','병조참판'],['경무관','포도대장'],['총경','종사관'],['순경','포졸'],
 ['순찰차','군마'],['순찰','순라'],['자동차','수레'],['승용차','수레'],['차량','수레'],['택시','가마'],['버스킹','풍물 놀이'],['버스커','광대'],['고속버스','역마차'],['시외버스','역마차'],['버스','달구지'],['트럭','짐수레'],['오토바이','파발마'],['헬기','파발꾼'],['드론','매'],
 ['지하철역','역참'],['지하철','나룻배'],['KTX','파발마'],['기차','파발'],['열차','파발'],['공항','나루'],
 ['사이렌','징'],['무전기','호각'],['무전','파발'],['112 신고','신문고'],['112','신문고'],['신고','고발'],['출동','출두'],
 ['체포','포박'],['수갑','오랏줄'],['테이저건','육모방망이'],['테이저','육모방망이'],['권총','환도'],['방패','등패'],['물대포','물동이'],['최루탄','매운 연기'],
 ['교도소','전옥서'],['구치소','전옥서'],['유치장','옥사'],['감옥','옥사'],['수감','하옥'],['법원','형조'],['검찰','의금부'],['판사','형조판서'],['영장','포박 교지'],
 ['벌금','속전'],['범칙금','속전'],['과태료','속전'],['음주운전','음주 말몰이'],['음주단속','주막 단속'],['운전면허','마패'],['면허증','호패'],['면허','마패'],['신분증','호패'],['주민등록증','호패'],['운전자','마부'],['운전','말몰이'],
 ['마약','아편'],['마피아','검계'],['조직폭력배','검계'],['조폭','왈패'],['깡패','왈패'],['폭력배','왈패'],['갱단','검계'],
 ['시위대','격쟁 무리'],['시위','격쟁'],['집회','상소 모임'],['CCTV','잠복 포교'],['과학수사대','검시청'],['과학수사','검시'],['형사','포교'],['특공대','별기군'],['SWAT','별기군'],['기동대','어영청'],
 ['병원','혜민서'],['의사','의원'],['구급차','들것 수레'],['소방차','멸화군 수레'],['소방서','멸화군'],['소방관','멸화군'],['119','멸화군'],
 ['은행','전당포'],['편의점','잡화전'],['마트','시전'],['백화점','육의전'],['카페','다방'],['술집','주막'],['호프','주막'],['클럽','기방'],['노래방','기방'],['대학교','성균관'],['학교','서당'],['놀이공원','남사당 놀이판'],['놀이동산','남사당 놀이판'],['무무랜드','남사당 놀이판'],
 ['아파트','기와집'],['신호등','장승'],['횡단보도','건널목'],['주차장','마구간'],['주유소','마방'],['휴대폰','서찰'],['스마트폰','서찰'],['전화','서찰'],
 ['대한민국','조선'],['서울','한양'],['시민','백성'],['탑승','승마'],['하차','하마'],['현장 근무','순라 근무'],['자동근무','자동 순라']];
const ENL=[['MUMU POLICE STORY','MUMU PODOCHEONG STORY'],['Police Station','Podocheong'],['police station','Podocheong'],['Police HQ','Podocheong'],['Officers','Constables'],['officers','constables'],['Officer','Constable'],['officer','constable'],
 ['Patrol car','War horse'],['patrol car','war horse'],['Siren','Gong'],['siren','gong'],['Taxi','Palanquin'],['taxi','palanquin'],['Bus','Ox cart'],['Helicopter','Courier'],['Prison','Jeonokseo'],['prison','Jeonokseo'],['Jail','Oksa jail'],
 ['Korea','Joseon'],['Seoul','Hanyang'],['Citizens','Commoners'],['citizens','commoners'],['Citizen','Commoner'],['citizen','commoner'],['Mafia','Geomgye'],['Hospital','Hyeminseo'],['Handcuff','Rope-bind'],['handcuff','rope-bind'],['Arrest','Bind'],['Radio','Courier']];
const PAIRS=(EN?ENL:KO).slice().sort((a,b)=>b[0].length-a[0].length),MAP=new Map(PAIRS);
const pat=PAIRS.map(p=>p[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),RT=new RegExp(pat),RG=new RegExp(pat,'g');
const tr=s=>typeof s==='string'&&RT.test(s)?s.replace(RG,m=>MAP.get(m)):s;
window.JTR=tr;
const C=new Map(),trc=s=>{if(typeof s!=='string')return s;let v=C.get(s);if(v===undefined){v=tr(s);if(C.size>6000)C.clear();C.set(s,v)}return v};
const P=CanvasRenderingContext2D.prototype,F=P.fillText,ST=P.strokeText,MS=P.measureText;
P.fillText=function(t,...a){return F.call(this,trc(t),...a)};P.strokeText=function(t,...a){return ST.call(this,trc(t),...a)};P.measureText=function(t){return MS.call(this,trc(t))};
function walk(n){if(!n)return;if(n.nodeType===3){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}if(n.nodeType!==1||n.tagName==='SCRIPT'||n.tagName==='STYLE')return;
 if(n.placeholder){const v=tr(n.placeholder);if(v!==n.placeholder)n.placeholder=v}if(n.title){const v=tr(n.title);if(v!==n.title)n.title=v}
 const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let t;while((t=w.nextNode())){const v=tr(t.nodeValue);if(v!==t.nodeValue)t.nodeValue=v}}
function start(){document.title=tr(document.title);walk(document.body);
 new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')walk(m.target);else for(const n of m.addedNodes)walk(n)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
 document.documentElement.classList.add('joseon')}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
