# makes the start screen's hologram files from holoC and holoH renders in /tmp/bake/h. Needs /tmp/t/tl.json (park) and /tmp/t/tlx.json (Christmas), the live spaces to draw in
import json,os,sys
import numpy as np
from PIL import Image
B='/tmp/bake/h/';W=int(sys.argv[1]) if len(sys.argv)>1 else 352
for d,tl,t in(('p/','/tmp/t/tl.json','tiles3'),('a/','/tmp/t/tlx.json','tiles')):
    if not os.path.exists(tl):continue
    T=Image.open(d+t+'.webp').convert('RGBA');u=T.width/1152
    for k,v in json.load(open(tl)).items():
        if not os.path.exists(B+f'z_{k}.png'):continue
        c=Image.open(B+f'c_{k}.png').convert('RGBA');s=c.width/v['w']
        for x,y,i,kx,ky in v['tl']:
            q=T.crop([round(z*u) for z in(i%8*144,i//8*120,i%8*144+144,i//8*120+120)]).resize((round(144*s*kx),round(120*s*ky)),Image.LANCZOS);c.alpha_composite(q,(max(0,round((x-72*kx)*s)),max(0,round((y-60*ky)*s))))
        o=Image.new('RGB',c.size,(16,10,50));o.paste(c,(0,0),c);o.save(d+f'h_{k}.webp',quality=74,method=6)
        z=np.asarray(Image.open(B+f'z_{k}.png').convert('RGB')).astype(int);h=(z[...,0]*256+z[...,1])/257;im=Image.fromarray(np.round(h).astype('uint8'));im=im.resize((W,round(W*im.height/im.width)),Image.NEAREST);im.convert('RGB').save(d+f'z_{k}.webp',lossless=True,method=6)
        print(k,o.size,os.path.getsize(d+f'h_{k}.webp')//1024,im.size,os.path.getsize(d+f'z_{k}.webp')//1024,'KB')
