import json, base64, subprocess, os, re, unicodedata, sys
from concurrent.futures import ThreadPoolExecutor
OUT='./audio/zh'
T=json.load(open('texts.json'))['zh']
# pinyin of single characters from data.js
node=r'''global.window={};eval(require('fs').readFileSync('./data.js','utf8'));
const m={};const D=window.GAME_DATA;for(const k in D.TOK)m[k]=D.TOK[k][0];
for(const t of D.TOPICS)for(const s of t.stages)for(const w of s)m[w.zh]=w.py;
console.log(JSON.stringify(m));'''
PYM=json.loads(subprocess.run(['node','-e',node],capture_output=True,text=True).stdout)
TONE={'ā':('a',1),'á':('a',2),'ǎ':('a',3),'à':('a',4),'ē':('e',1),'é':('e',2),'ě':('e',3),'è':('e',4),'ī':('i',1),'í':('i',2),'ǐ':('i',3),'ì':('i',4),'ō':('o',1),'ó':('o',2),'ǒ':('o',3),'ò':('o',4),'ū':('u',1),'ú':('u',2),'ǔ':('u',3),'ù':('u',4),'ǖ':('v',1),'ǘ':('v',2),'ǚ':('v',3),'ǜ':('v',4)}
def num(p):
    t=0;o=''
    for c in p:
        if c in TONE: b,t=TONE[c]; o+=b
        else: o+=c
    return o.replace('ü','v')+str(t) if t else None
hexn=lambda t:'-'.join(format(ord(c),'x') for c in t)
def call(inp):
    body={'input':inp,'voice':{'languageCode':'cmn-CN','name':'cmn-CN-Wavenet-A'},'audioConfig':{'audioEncoding':'MP3','speakingRate':0.85}}
    for _ in range(4):
        r=subprocess.run(['curl','-s','-m','40','-X','POST','https://texttospeech.googleapis.com/v1/text:synthesize','-H','Content-Type: application/json','-d',json.dumps(body)],capture_output=True,text=True)
        try: j=json.loads(r.stdout)
        except Exception: continue
        if 'audioContent' in j: return base64.b64decode(j['audioContent'])
        if j.get('error',{}).get('code')==400: raise Exception(r.stdout[:300])
    raise Exception('failed '+r.stdout[:200])
def one(t):
    inp={'text':t}
    if len(t)==1 and t in PYM:
        n=num(PYM[t])
        if n: inp={'ssml':f'<speak><phoneme alphabet="pinyin" ph="{n}">{t}</phoneme></speak>'}
    data=call(inp); open(f'{OUT}/{hexn(t)}.mp3','wb').write(data); return t
os.makedirs(OUT,exist_ok=True)
ones=[t for t in T if len(t)==1]; print('single',len(ones),{t:num(PYM.get(t,'')) for t in ones},flush=True)
with ThreadPoolExecutor(6) as ex:
    list(ex.map(one,T))
print('done',len(T))
