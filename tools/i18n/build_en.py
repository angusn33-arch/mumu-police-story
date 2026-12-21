import re,json,sys
fr=json.load(open('/tmp/frags.json'))
T={}
for f in ['en1.tsv','en2.tsv','en3.tsv']:
    for line in open('/home/claude/tr/'+f,encoding='utf-8'):
        line=line.rstrip('\n')
        if not line: continue
        i,e=(line.split('\t',1)+[' '])[:2] if '\t' in line else (line.strip(),' ')
        T[fr[int(i)]]=e
T['한글판']='한국어'
T.update({', 최대 계급':', max rank','Day 31 도달':'Reach day 31','Day 8 도달':'Reach day 8','s 후 가능':'s until available','x뿐 — 측정거부 성립 다툼':'x only — refusal may not hold up','· 멈춘 차에 다가가 측정하세요':'· walk up to stopped cars to test','· 무무 팬미팅: 시민들이 몰려와 기부금 +300':'· Mumu fan meeting: citizens flocked in, donations +300','· 현장 근무':'· field duty','발생':' occurred','오늘 (Day':'Today (Day','운영 보고':' daily report'})
T.update(json.load(open('/home/claude/tr/en4.json',encoding='utf-8')))
T.update(json.load(open('/home/claude/tr/en5.json',encoding='utf-8')))
T.update(json.load(open('/home/claude/tr/en6.json',encoding='utf-8')))
T.update(json.load(open('/home/claude/tr/en7.json',encoding='utf-8')))
T.update(json.load(open('/home/claude/tr/en8.json',encoding='utf-8')))
T.update(json.load(open('/home/claude/tr/en9.json',encoding='utf-8')))
T.update(json.load(open('/home/claude/tr/en10.json',encoding='utf-8')))
T.update(json.load(open('/home/claude/tr/en11.json',encoding='utf-8')))
T.update(json.load(open('/home/claude/tr/en12.json',encoding='utf-8')))
T['언어 · Language']='Language · 언어'
def smart(e):
    e=e.replace("'","’")
    out='';op=True
    for ch in e:
        if ch=='"':out+='“' if op else '”';op=not op
        else: out+=ch
    return out
T={k:smart(v) for k,v in T.items()}
PAT=re.compile(r"[^'\"`<>{}$\n]*[가-힣][^'\"`<>{}$\n]*")
SUR=['Kim','Lee','Park','Choi','Jung','Kang','Cho','Yoon','Jang','Lim','Han','Oh','Seo','Shin','Kwon','Hwang','Ahn','Song','Ryu','Hong']
SURK='김이박최정강조윤장임한오서신권황안송류홍'
GK='민준,서준,도윤,현우,지호,준혁,태윤,건우,성민,동현,재원,승호,영수,상철,서연,지우,하은,수아,민서,지민,예린,채원,유진,소희,다인,은비,미경,정희'.split(',')
GE='Minjun,Seojun,Doyun,Hyunwoo,Jiho,Junhyuk,Taeyun,Gunwoo,Sungmin,Donghyun,Jaewon,Seungho,Youngsoo,Sangchul,Seoyeon,Jiwoo,Haeun,Sua,Minseo,Jimin,Yerin,Chaewon,Yujin,Sohee,Dain,Eunbi,Mikyung,Junghee'.split(',')
def esc(t):return ''.join('\\u%04X'%ord(c) for c in t)
def pre(s):
    s=s.replace("['북','동','남','서']","['North','East','South','West']")
    s=s.replace("const SIDE=['북','동','남','서'];","const SIDE=['North','East','South','West'];")
    s=s.replace('최근 ${H.length}일','Last ${H.length} days')
    s=re.sub(r"\$\{([^{}]+)\}일차",r"Day ${\1}",s)
    s=re.sub(r"(\d+)일차",r"Day \1",s)
    s=s.replace("${d.pop}만","${d.pop*10}k")
    s=re.sub(r"\$\{([^{}]+)\}(명|건|대)",r"${\1}",s)
    s=re.sub(r"\$\{([^{}]+)\}회",r"${\1}x",s)
    s=re.sub(r"\$\{([^{}]+)\}시간",r"${\1}h",s)
    s=re.sub(r"\$\{([^{}]+)\}분",r"${\1} min",s)
    s=re.sub(r"\$\{([^{}]+)\}초",r"${\1}s",s)
    s=re.sub(r"\$\{([^{}]+)\}일\b",r"D${\1}",s)
    return s
missing=set()
def tr(s):
    def f(m):
        raw=m.group(0);t=raw.strip()
        if t in T:
            lead=raw[:len(raw)-len(raw.lstrip())];trail=raw[len(raw.rstrip()):]
            return lead+T[t]+trail
        if re.search('[가-힣]',t): missing.add(t)
        return raw
    return PAT.sub(f,s)
def post(s):
    s=re.sub(r"const SUR='[^']*'\.split\(''\)","const SUR="+json.dumps(SUR),s)
    s=s.replace("name:pick(SUR)+pick(","name:pick(SUR)+' '+pick(")
    s=s.replace("const LANG='ko';","const LANG='en';")
    s=s.replace('<html lang="ko">','<html lang="en">')
    s=s.replace('<div class="en">MUMU POLICE STORY</div>','<div class="en">무무 경찰청 스토리</div>')
    s=s.replace('<script src="field.js"></script>','<script src="field.en.js"></script>')
    rom="function fixName(n){if(!/[\\uAC00-\\uD7A3]/.test(n))return n;const S={"+",".join("'%s':'%s'"%(esc(k),v) for k,v in zip(SURK,SUR))+"},G={"+",".join("'%s':'%s'"%(esc(k),v) for k,v in zip(GK,GE))+"};return (S[n[0]]||n[0])+' '+(G[n.slice(1)]||n.slice(1))}"
    s=s.replace("function fixName(n){return n}",rom)
    return s
src=re.sub(r'(?m)^function fixName\(n\)\{.*$','function fixName(n){return n}',open('/home/claude/mumu/index.html',encoding='utf-8').read())
en=post(tr(pre(src)))
open('/home/claude/mumu/en.html','w',encoding='utf-8').write(en)
fsrc=open('/home/claude/mumu/field.js',encoding='utf-8').read()
fen=post(tr(pre(fsrc)))
open('/home/claude/mumu/field.en.js','w',encoding='utf-8').write(fen)
# korean build: reverse name fixer
ko=src
rev="function fixName(n){if(/[\\uAC00-\\uD7A3]/.test(n))return n;const p=n.split(' ');const S={"+",".join("'%s':'%s'"%(v,k) for k,v in zip(SURK,SUR))+"},G={"+",".join("'%s':'%s'"%(v,k) for k,v in zip(GK,GE))+"};return p.length===2&&S[p[0]]?S[p[0]]+(G[p[1]]||p[1]):n}"
ko=ko.replace("function fixName(n){return n}",rev)
open('/home/claude/mumu/index.html','w',encoding='utf-8').write(ko)
print('missing',len(missing))
for m in sorted(missing): print(repr(m))
# leftover hangul outside comments
for name,txt in [('en.html',en),('field.en.js',fen)]:
    t=re.sub(r"/\*.*?\*/","",txt,flags=re.S)
    left=re.findall(r"[가-힣][^\n]{0,30}",t)
    print(name,'hangul left:',len(left),left[:8])
# ---- radio dictionary (ko<->en) for dual-language radio ----
import re as _re
_H=_re.compile('[가-힣]')
pairs=[(k,v.strip()) for k,v in T.items() if _H.search(k) and v and v.strip() and len(k.strip())>=2 and not k.strip().startswith(('/*','//','const ','function')) and len(k)<220]
pairs.sort(key=lambda p:-len(p[0]))
open('/home/claude/mumu/rdict.js','w',encoding='utf-8').write('window.RDICT='+json.dumps(pairs,ensure_ascii=False,separators=(',',':'))+';')
print('rdict',len(pairs))
