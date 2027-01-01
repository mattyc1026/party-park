# packs every outfit: four standing poses (f_) and eight travelling frames (g_), with the same dark outline as the rest of the cast
import os,sys
import numpy as np
from scipy import ndimage
from PIL import Image,ImageFilter
B='/tmp/bake/';A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','p/');W,H=288,300;T=0;N=0
def cell(c,name):
  A=np.array(c.split()[3]);q=A>60;L,n=ndimage.label(q,np.ones((3,3)))
  # little sparkles floating round the character stay bright: only the character gets the outline
  if n>1:
    z=ndimage.sum(q,L,range(1,n+1))
    for i,v in enumerate(z):
      if v<420:q[L==i+1]=False
  m=Image.fromarray((q*255).astype('uint8')).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(.9))
  e=max(m.crop(r).getextrema()[1] for r in[(0,0,W,1),(0,0,1,H),(W-1,0,W,H),(0,H-1,W,H)])
  if e>90:print('touches the edge:',name,e)
  k=Image.new('RGBA',(W,H),(28,18,54,255));k.putalpha(m);k.alpha_composite(c);return k
only=sys.argv[1:]
for f in sorted(os.listdir(B)):
  if not (f.startswith('of_') or f.startswith('ow_')) or only and f[3:-4] not in only:continue
  a=Image.open(B+f).convert('RGBA');w=f[1]=='w';n=8 if w else 4;o=Image.new('RGBA',(W*4,H*(n//4)))
  for i in range(n):o.paste(cell(a.crop((i*W,0,i*W+W,H)),f+' '+str(i)),(i%4*W,i//4*H))
  p=A+('g_' if w else 'f_')+f[3:-4]+'.webp';o.save(p,quality=84,alpha_quality=88,method=6);T+=os.path.getsize(p);N+=1
print(N,'files',T//1024,'KB')
