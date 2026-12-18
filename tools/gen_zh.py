import sherpa_onnx, json, os, glob, numpy as np, lameenc, time
OUT='/home/user/repo-bhtt/audio'
os.makedirs(OUT+'/zh',exist_ok=True); os.makedirs(OUT+'/vi',exist_ok=True)
T=json.load(open('texts.json'))
hexn=lambda t:'-'.join(format(ord(c),'x') for c in t)
d='vits-zh-hf-fanchen-C/'
zh=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=d+'vits-zh-hf-fanchen-C.onnx',lexicon=d+'lexicon.txt',tokens=d+'tokens.txt',dict_dir=d+'dict'),num_threads=4),rule_fsts=f'{d}phone.fst,{d}date.fst,{d}number.fst,{d}new_heteronym.fst'))
v='vits-piper-vi_VN-vais1000-medium/'
vi=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=glob.glob(v+'*.onnx')[0],tokens=v+'tokens.txt',data_dir=v+'espeak-ng-data'),num_threads=4)))
def mp3(samples,sr,path):
    x=np.asarray(samples,dtype=np.float32); pk=float(np.max(np.abs(x))) or 1.0; x=x*(0.9/pk)
    pad=lambda s:np.zeros(int(sr*s),dtype=np.float32)
    x=np.concatenate([pad(0.08),x,pad(0.12)])
    e=lameenc.Encoder(); e.set_bit_rate(64); e.set_in_sample_rate(sr); e.set_channels(1); e.set_quality(2)
    open(path,'wb').write(e.encode((x*32767).astype(np.int16).tobytes())+e.flush())
idx={'zh':[],'slow':[],'vi':[]}; t0=time.time(); bad=[]
for t in T['zh']:
    a=zh.generate(t if t[-1] in '！。？' else t+'。',sid=51,speed=0.85)
    if len(a.samples)==0: bad.append(t); continue
    mp3(a.samples,a.sample_rate,f'{OUT}/zh/{hexn(t)}.mp3'); idx['zh'].append(hexn(t))
json.dump(idx,open('index.json','w'))
print('done',{k:len(x) for k,x in idx.items()},'bad',bad,round(time.time()-t0),'s')
