# packs the travelling frames of each character: 8 frames, 4 across, with the same dark outline as the standing art
import os,sys
from PIL import Image,ImageFilter
B='/tmp/bake/wf_';A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','p/');W,H=288,300;T=0
for f in sorted(os.listdir('/tmp/bake')):
  if not f.startswith('wf_'):continue
  a=Image.open('/tmp/bake/'+f).convert('RGBA');o=Image.new('RGBA',(W*4,H*2))
  for i in range(8):
    c=a.crop((i*W,0,i*W+W,H));m=c.split()[3].point(lambda v:255 if v>60 else 0).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(.9))
    e=max(m.crop(q).getextrema()[1] for q in[(0,0,W,1),(0,0,1,H),(W-1,0,W,H),(0,H-1,W,H)])
    if e>40:print('touches the edge:',f,i,e)
    k=Image.new('RGBA',(W,H),(28,18,54,255));k.putalpha(m);k.alpha_composite(c);o.paste(k,(i%4*W,i//4*H))
  n=A+('w2_' if f[3:-4] in('possum','guac','sloth') else 'w3_' if f[3:-4]=='cactus' else 'w_')+f[3:-4]+'.webp';o.save(n,quality=84,alpha_quality=88,method=6);T+=os.path.getsize(n)
print('total',T//1024,'KB')
