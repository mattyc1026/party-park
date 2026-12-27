# turns the Party Park renders into the small files the game loads. Pass the icon picture to redo the icons
from PIL import Image, ImageDraw
import numpy as np, sys, os
B='/tmp/bake/P_';A='p/';os.makedirs(A,exist_ok=True)
def go(f,o,q=86,aq=90,rgb=0):
  if os.path.exists(B+f+'.png'):
    im=Image.open(B+f+'.png');im=im.convert('RGB') if rgb else im
    im.save(A+o+'.webp',quality=q,alpha_quality=aq,method=6);print(o,im.size,os.path.getsize(A+o+'.webp')//1024,'KB')
# characters get a crisp dark outline so they stand out on every board
def cast():
  from PIL import ImageFilter
  a=Image.open(B+'cast.png').convert('RGBA');W,H=288,300;o=Image.new('RGBA',a.size)
  for y in range(0,a.height,H):
    for x in range(0,a.width,W):
      c=a.crop((x,y,x+W,y+H));m=c.split()[3].point(lambda v:255 if v>60 else 0).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(.9))
      e=max(m.crop(q).getextrema()[1] for q in[(0,0,W,1),(0,0,1,H),(W-1,0,W,H),(0,H-1,W,H)]);
      if e>40:print('touches the edge: row',y//H,'pose',x//W,e)
      k=Image.new('RGBA',(W,H),(28,18,54,255));k.putalpha(m);k.alpha_composite(c);o.paste(k,(x,y))
  o.save(A+'cast2.webp',quality=88,alpha_quality=92,method=6);print('cast',o.size,os.path.getsize(A+'cast2.webp')//1024,'KB')
if os.path.exists(B+'cast.png'):cast()
if len(sys.argv)>1 and sys.argv[1]=='cast':sys.exit()
go('items','items');go('big','big');go('chase','chase',88,92);go('tiles','tiles',88,92);go('train','train',72,90);go('yeti','yeti',88,92);go('rex','rex',88,92)
for k in ['snow','ice','shop','room','roof','slope','flume']:go('bg_'+k,'bg_'+k,80,rgb=1)
for k in ['midway','cove','manor','kitchen','dino','space']:
  for z in ['','L']:go(k+z,'m_'+k+z,76,rgb=1)
  if os.path.exists(B+k+'.png'):
    t=Image.open(B+k+'.png').convert('RGB');w,h=t.size;H=min(h,round(w/1.28));t=t.crop((0,(h-H)//2,w,(h-H)//2+H));t.resize((360,round(360*H/w)),Image.LANCZOS).save(A+f't_{k}.webp',quality=80,method=6)
if len(sys.argv)>1:
  im=Image.open(sys.argv[1]).convert('RGB');a=np.asarray(im).astype(int);d=np.abs(a-a[8,8]).sum(2)>40;ys,xs=np.where(d);print('art box',xs.min(),ys.min(),xs.max(),ys.max())
  x0,y0,x1,y1=[int(v) for v in sys.argv[2].split(',')] if len(sys.argv)>2 else (xs.min(),ys.min(),xs.max()+1,ys.max()+1)
  im=im.crop((x0,y0,x1,y1));W=im.width
  im=im.resize((W,W),Image.LANCZOS)
  # app icon: square off the white corners by extending the artwork's own colors outward
  ic=im;S=4
  m=Image.new('L',(W*2,W*2),0);ImageDraw.Draw(m).rounded_rectangle((16,16,W*2-16,W*2-16),radius=int(W*2*.232),fill=255);m=m.resize((W,W),Image.LANCZOS)
  a=np.asarray(ic).astype(float);w=(np.asarray(m)>250).astype(float)[...,None];num=a*w;den=w.copy()
  fill=np.zeros_like(a);have=np.zeros((W,W,1))
  import cv2
  for r in (6,14,30,60,120,240):
    k=(2*r+1,2*r+1);n=cv2.blur(num,k);d=cv2.blur(den,k).reshape(W,W,1)
    ok=(d>.02)&(have==0);fill=np.where(ok,n/np.maximum(d,1e-6),fill);have=np.where(ok,1,have)
  fill=cv2.blur(fill,(25,25))
  mm=(np.asarray(m)/255.)[...,None];full=Image.fromarray(np.clip(a*mm+fill*(1-mm),0,255).astype('uint8'))
  for z in (64,180,192,512):full.resize((z,z),Image.LANCZOS).save(A+f'icon-{z}.png')
  lg=ic.convert('RGBA');lg.putalpha(m);lg.resize((720,720),Image.LANCZOS).save(A+'logo.webp',quality=86,method=6)
  full.save('/tmp/bake/iconfull.png')
