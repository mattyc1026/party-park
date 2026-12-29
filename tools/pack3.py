# packs the pieces, board pictures and broken bridge cut outs of Pinball Palace, Lost Temple and Toy Box. Needs /tmp/t/patch.json
import json,os
from PIL import Image
B='/tmp/bake/';A='p/'
def out(im,n,q,**k):im.save(A+n+'.webp',quality=q,method=6,**k);print(n,im.size,os.path.getsize(A+n+'.webp')//1024,'KB')
if os.path.exists(B+'fun.png'):out(Image.open(B+'fun.png').convert('RGBA'),'fun',86,alpha_quality=90);out(Image.open(B+'kid.png').convert('RGBA'),'kid',88,alpha_quality=90)
for k in('pinball','temple','toys'):
    for z in('','L'):
        f=B+f'P_{k}{z}.png'
        if os.path.exists(f):out(Image.open(f).convert('RGB'),f'm_{k}{z}',76)
P=json.load(open('/tmp/t/patch.json'))
for n,(x,y,w,h) in P.items():
    f=B+f'X_{n}.png'
    if os.path.exists(f):out(Image.open(f).convert('RGB').crop((x,y,x+w,y+h)),'x_'+n,78)
