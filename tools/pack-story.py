# story mode pictures: bosses and their props with a dark outline, and each board as a little island for the map
import os,sys
from PIL import Image,ImageFilter,ImageDraw,ImageEnhance
import numpy as np
B='/tmp/arc/boss/';A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','p/')
def line(c,r=7):
  m=c.split()[3].point(lambda v:255 if v>60 else 0).filter(ImageFilter.MaxFilter(r)).filter(ImageFilter.GaussianBlur(.9));k=Image.new('RGBA',c.size,(28,18,54,255));k.putalpha(m);k.alpha_composite(c);return k
def save(o,n,q=84):
  p=A+n+'.webp';o.save(p,quality=q,alpha_quality=88,method=6);print(n,o.size,os.path.getsize(p)//1024,'KB')
W=sys.argv[1:] or['boss','toys','isle']
if 'boss' in W:
  for f,L in{'car':['car','jack'],'giant':['giant','kraken'],'rex':['rex','ghost'],'golem':['golem','chrome'],'boss':['boss']}.items():
    a=Image.open(B+f'B_{f}.png').convert('RGBA')
    for j,n in enumerate(L):
      o=Image.new('RGBA',(1440,480))
      for i in range(3):o.paste(line(a.crop((i*480,j*480,i*480+480,j*480+480))),(i*480,0))
      save(o,'bs_'+n)
if 'toys' in W:
  a=Image.open(B+'toys.png').convert('RGBA');n=a.width//320;o=Image.new('RGBA',(n*240,240))
  for i in range(n):o.paste(line(a.crop((i*320,0,i*320+320,320)).resize((240,240),Image.LANCZOS),5),(i*240,0))
  save(o,'bs_toys')
def coef(dst,src):
  M=[]
  for(x,y),(X,Y)in zip(dst,src):M+=[[x,y,1,0,0,0,-X*x,-X*y],[0,0,0,x,y,1,-Y*x,-Y*y]]
  return np.linalg.solve(np.array(M,float),np.array([c for p in src for c in p],float))
if 'isle' in W:
  for b in['midway','toys','kitchen','cove','dino','manor','temple','pinball','space']:
    a=Image.open(A+f'm2_{b}.webp').convert('RGB');w,h=a.size;r=1.28
    if w/h>r:a=a.crop(((w-int(h*r))//2,0,(w+int(h*r))//2,h))
    else:a=a.crop((0,(h-int(w/r))//2,w,(h+int(w/r))//2))
    a=a.resize((1000,780),Image.LANCZOS);m=Image.new('L',a.size,0);ImageDraw.Draw(m).rounded_rectangle((4,4,995,775),110,fill=255);a=ImageEnhance.Color(a).enhance(1.08).convert('RGBA');a.putalpha(m)
    S=(720,560);src=[(0,0),(1000,0),(1000,780),(0,780)];dst=[(96,20),(624,20),(706,452),(14,452)];c=coef(dst,src);t=a.transform(S,Image.PERSPECTIVE,c,Image.BICUBIC)
    # the edge of the island, a slice of earth under the board
    avg=np.asarray(a.convert('RGB').resize((40,31)))[-7:].reshape(-1,3).mean(0);o=Image.new('RGBA',S);al=t.split()[3]
    for d in range(74,0,-1):
      k=.62-.3*d/74 if d>10 else .9;s=1-.0012*d;q=al.resize((int(S[0]*s),S[1]));col=tuple(int(v*k) for v in avg)+(255,);L=Image.new('RGBA',q.size,col);L.putalpha(q);o.alpha_composite(L,((S[0]-q.size[0])//2,d))
    o.alpha_composite(t);save(o.resize((540,420),Image.LANCZOS),'is_'+b,80)
