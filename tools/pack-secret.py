# the secret minigames' own pictures, with the same dark outline as everything else
from PIL import Image,ImageFilter
import sys
a=Image.open(sys.argv[1]).convert('RGBA');z=a.width//6;Z=200;o=Image.new('RGBA',(Z*6,Z*4))
for i in range(24):
    c=a.crop((i%6*z,i//6*z,i%6*z+z,i//6*z+z));al=c.getchannel('A').filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(.8))
    b=Image.new('RGBA',c.size,(26,16,58,255));b.putalpha(al);b.alpha_composite(c);o.paste(b.resize((Z,Z),Image.LANCZOS),(i%6*Z,i//6*Z))
for d in('p','a'):o.save(d+'/sec.webp',quality=88,method=6)
