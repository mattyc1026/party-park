# packs every Party Park board picture (P_*.png), the broken bridge cut outs (X_*.png) and the space icons. Needs /tmp/t/patch.json
import json,os,sys
from PIL import Image,ImageFilter
B='/tmp/bake/';A='p/'
def out(im,n,q,**k):im.save(A+n+'.webp',quality=q,method=6,**k);print(n,im.size,os.path.getsize(A+n+'.webp')//1024,'KB')
for k in('midway','cove','manor','kitchen','dino','space','pinball','temple','toys'):
    for z in('','L'):
        f=B+f'P_{k}{z}.png'
        if os.path.exists(f):out(Image.open(f).convert('RGB'),f'm2_{k}{z}',72)
P=json.load(open('/tmp/t/patch.json'))
for n,(x,y,w,h) in P.items():
    f=B+f'X_{n}.png'
    if os.path.exists(f):
        # soft edges, so no line shows where the cut out meets the board
        im=Image.open(f).convert('RGBA').crop((x,y,x+w,y+h));m=Image.new('L',(w,h),0);m.paste(255,(14,14,w-14,h-14));im.putalpha(m.filter(ImageFilter.GaussianBlur(6)));out(im,'x2_'+n,76,alpha_quality=80)
if os.path.exists(B+'P_tiles.png'):out(Image.open(B+'P_tiles.png').convert('RGBA'),'tiles3',86,alpha_quality=90)
