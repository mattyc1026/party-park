# packs everything that is made from the board pictures: the boards (m3_), broken bridges (x3_), start screen holograms (h2_, z2_),
# lobby pictures (t3_) and the islands of the story map (is2_). Needs /tmp/bake/b/*.png, /tmp/t/tl.json (the live spaces) and /tmp/t/patch.json
import json,os,sys
import numpy as np
from PIL import Image,ImageFilter,ImageEnhance,ImageDraw
B='/tmp/bake/b/';A='p/';W=sys.argv[1:] or['maps','bridges','holo','lobby','isle'];IDS=('midway','cove','manor','kitchen','dino','space','pinball','temple','toys')
def out(im,n,q,**k):im.save(A+n+'.webp',quality=q,method=6,**k);print(n,im.size,os.path.getsize(A+n+'.webp')//1024,'KB')
T=Image.open(A+'tiles3.webp').convert('RGBA');u=T.width/1152;TL=json.load(open('/tmp/t/tl.json')) if os.path.exists('/tmp/t/tl.json') else {}
def live(im,v):
    im=im.convert('RGBA');s=im.width/v['w']
    for x,y,i,kx,ky in v['tl']:
        q=T.crop([round(z*u) for z in(i%8*144,i//8*120,i%8*144+144,i//8*120+120)]).resize((round(144*s*kx),round(120*s*ky)),Image.LANCZOS);im.alpha_composite(q,(max(0,round((x-72*kx)*s)),max(0,round((y-60*ky)*s))))
    return im
if 'maps' in W:
    for k in IDS:
        for z in('','L'):
            f=B+f'P_{k}{z}.png'
            if os.path.exists(f):out(Image.open(f).convert('RGB'),f'm3_{k}{z}',70)
if 'bridges' in W:
    for n,(x,y,w,h) in json.load(open('/tmp/t/patch.json')).items():
        f=B+f'X_{n}.png'
        if os.path.exists(f):
            im=Image.open(f).convert('RGBA');e=round(14*im.width/w);m=Image.new('L',im.size,0);m.paste(255,(e,e,im.width-e,im.height-e));im.putalpha(m.filter(ImageFilter.GaussianBlur(6)));out(im,'x3_'+n,76,alpha_quality=80)
if 'holo' in W:
    for k in IDS:
        if not os.path.exists(B+f'hz_{k}.png'):continue
        c=live(Image.open(B+f'hc_{k}.png'),TL[k]);o=Image.new('RGB',c.size,(16,10,50));o.paste(c,(0,0),c);out(o,f'h2_{k}',74)
        z=np.asarray(Image.open(B+f'hz_{k}.png').convert('RGB')).astype(int);h=(z[...,0]*256+z[...,1])/257;im=Image.fromarray(np.round(h).astype('uint8'));im=im.resize((352,round(352*im.height/im.width)),Image.NEAREST);im.convert('RGB').save(A+f'z2_{k}.webp',lossless=True,method=6)
if 'lobby' in W:
    for k in IDS:
        t=live(Image.open(A+f'm3_{k}.webp'),TL[k]).convert('RGB');w,h=t.size;H=min(h,round(w/1.28));t=t.crop((0,h-H if k!='space' else 0,w,h if k!='space' else H)).resize((360,round(360*H/w)),Image.LANCZOS);out(t,f't3_{k}',80)
def coef(dst,src):
    M=[]
    for(x,y),(X,Y)in zip(dst,src):M+=[[x,y,1,0,0,0,-X*x,-X*y],[0,0,0,x,y,1,-Y*x,-Y*y]]
    return np.linalg.solve(np.array(M,float),np.array([c for p in src for c in p],float))
if 'isle' in W:
    for b in IDS:
        a=live(Image.open(A+f'm3_{b}.webp'),TL[b]).convert('RGB');w,h=a.size;r=1.28
        a=a.crop(((w-int(h*r))//2,0,(w+int(h*r))//2,h)) if w/h>r else a.crop((0,h-int(w/r),w,h))
        a=a.resize((1000,780),Image.LANCZOS);m=Image.new('L',a.size,0);ImageDraw.Draw(m).rounded_rectangle((4,4,995,775),110,fill=255);a=ImageEnhance.Color(a).enhance(1.08).convert('RGBA');a.putalpha(m)
        S=(720,560);src=[(0,0),(1000,0),(1000,780),(0,780)];dst=[(96,20),(624,20),(706,452),(14,452)];c=coef(dst,src);t=a.transform(S,Image.PERSPECTIVE,c,Image.BICUBIC)
        avg=np.asarray(a.convert('RGB').resize((40,31)))[-7:].reshape(-1,3).mean(0);o=Image.new('RGBA',S);al=t.split()[3]
        for d in range(74,0,-1):
            k=.62-.3*d/74 if d>10 else .9;s=1-.0012*d;q=al.resize((int(S[0]*s),S[1]));col=tuple(int(v*k) for v in avg)+(255,);L=Image.new('RGBA',q.size,col);L.putalpha(q);o.alpha_composite(L,((S[0]-q.size[0])//2,d))
        o.alpha_composite(t);out(o.resize((540,420),Image.LANCZOS),'is2_'+b,80)
