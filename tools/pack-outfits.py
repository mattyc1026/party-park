# packs every outfit: four standing poses (c_) and eight travelling frames (w_), with the same dark outline as the rest of the cast
import os,sys
from PIL import Image,ImageFilter
B='/tmp/bake/';A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','p/');W,H=288,300;T=0;N=0
def cell(c,name):
  m=c.split()[3].point(lambda v:255 if v>60 else 0).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(.9))
  e=max(m.crop(q).getextrema()[1] for q in[(0,0,W,1),(0,0,1,H),(W-1,0,W,H),(0,H-1,W,H)])
  if e>40:print('touches the edge:',name,e)
  k=Image.new('RGBA',(W,H),(28,18,54,255));k.putalpha(m);k.alpha_composite(c);return k
only=sys.argv[1:]
for f in sorted(os.listdir(B)):
  if not (f.startswith('of_') or f.startswith('ow_')) or only and f[3:-4] not in only:continue
  a=Image.open(B+f).convert('RGBA');w=f[1]=='w';n=8 if w else 4;o=Image.new('RGBA',(W*4,H*(n//4)))
  for i in range(n):o.paste(cell(a.crop((i*W,0,i*W+W,H)),f+' '+str(i)),(i%4*W,i//4*H))
  p=A+('w_' if w else 'c_')+f[3:-4]+'.webp';o.save(p,quality=84,alpha_quality=88,method=6);T+=os.path.getsize(p);N+=1
print(N,'files',T//1024,'KB')
