# board pictures for the lobby, with the live spaces drawn in (/tmp/t/tl.json: {board:{w,tl:[[x,y,i]]}})
import json
from PIL import Image
T=Image.open('p/tiles3.webp').convert('RGBA');u=T.width/1152;o=Image.new('RGB',(1080,855))
for n,(k,v) in enumerate(json.load(open('/tmp/t/tl.json')).items()):
    t=Image.open(f'p/m2_{k}.webp').convert('RGBA');s=t.width/v['w']
    for x,y,i,kx,ky in v['tl']:
        q=T.crop([round(z*u) for z in (i%8*144,i//8*120,i%8*144+144,i//8*120+120)]).resize((round(144*s*kx),round(120*s*ky)));t.alpha_composite(q,(max(0,round((x-72*kx)*s)),max(0,round((y-60*ky)*s))))
    t=t.convert('RGB');w,h=t.size;H=min(h,round(w/1.28));t=t.crop((0,(h-H)//2,w,(h-H)//2+H)).resize((360,round(360*H/w)),Image.LANCZOS);t.save(f'p/t2_{k}.webp',quality=80,method=6);o.paste(t,(n%3*360,n//3*285))
o.save('/tmp/t/th.jpg')
