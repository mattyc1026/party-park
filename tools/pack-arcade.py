# arcade pictures: /tmp/arc (from tools/arcade-art.js and tools/arcade-shots.mjs) into p/
import subprocess,json
from PIL import Image
F=json.loads(subprocess.check_output(['node','-e',"import('./src/tower.js').then(T=>console.log(JSON.stringify(T.FLOORS)))"]))
A='/tmp/arc/'
def save(im,n,q):im.save(f'p/ar_{n}.webp',quality=q,method=6)
import sys
if 'sec' not in sys.argv:save(Image.open(A+'cabs.png').convert('RGBA'),'cabs',84);save(Image.open(A+'bits.png').convert('RGBA'),'bits',84);save(Image.open(A+'lift.png').convert('RGBA'),'lift',82);save(Image.open(A+'roof.png').convert('RGBA'),'roof',80)
for i,f in enumerate(F if 'sec' not in sys.argv else[]):
    save(Image.open(A+f'r{i}.png').convert('RGB'),f'r{i}',74)
    s=Image.new('RGB',(720,528))
    for j,g in enumerate(f['g']):
        m=Image.open(A+f'shots/{g}.png').convert('RGB');s.paste(m.crop((0,53,400,347)).resize((240,176),Image.LANCZOS),(j%3*240,j//3*176))
    save(s,f'g{i}',72)
# the secret room: its three floors, and the thirty screens in one picture
R=json.loads(subprocess.check_output(['node','-e',"import('./src/tower.js').then(T=>console.log(JSON.stringify(T.ROOM)))"]))
s=Image.new('RGB',(1200,1056))
for j,g in enumerate(R):
    m=Image.open(A+f's1/{g}.png').convert('RGB');s.paste(m.crop((0,66,500,433)).resize((240,176),Image.LANCZOS),(j%5*240,j//5*176))
save(s,'s',74)
for i in(10,11,12):save(Image.open(A+f'r{i}.png').convert('RGB'),f'r{i}',74)
