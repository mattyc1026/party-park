# The arcade tower: "One More Token". Bright square waves over a driving synth bass, with a slow ride up the elevator in the middle
from studio import *
def song():
    s=Song('arcade',132,4,seed=61,room=1.2,wet=.15)
    s.inst('led',80,.5,.04,.25,hi=7000);s.inst('saw',81,-5,-.2,.25,hi=6000,cents=8);s.inst('bass',38,0,0,.03,hi=1800);s.inst('sub',39,-7,0,.02,hi=700,cents=10);s.inst('arp',80,-10,-.38,.35,lo=300,hi=5200);s.inst('arq',80,-11,.4,.35,lo=300,hi=5200,cents=-7)
    s.inst('pad',90,-8,.1,.4,lo=200);s.inst('brs',62,-4,.2,.25);s.inst('vib',11,-.5,-.1,.38);s.inst('glk',9,-7,.38,.4);s.inst('kit',25,-1,0,.12,drum=1);s.inst('ep',5,-7,-.25,.25,lo=180)
    A='Cm7 Cm7 Ab Bb Cm7 Cm7 Ab G7'.split();A2=A[:7]+['Cm7'];C='Eb Bb Cm Ab Eb Bb Ab Bb'.split();C2=C[:6]+['Ab:Bb','Eb'];K='Ab Ab Bb Bb Gm Cm Fm7 G7'.split()
    def back(bar,ch,v=1,big=0,slow=0):
        for i,c in enumerate(ch):
            b=(bar+i)*4;h=c.split(':')
            for k in(0,2):
                q=h[k//2] if len(h)==2 else h[0];r,ps,bs=chord(q);R=low(bs,31);x=voic(q,62)[:4]
                if slow:
                    s.note('bass',b+k,1.7,R,88*v);s.note('sub',b+k,1.7,R,76*v)
                    for p in x:s.note('pad',b+k,1.95,p,74*v)
                    y=voic(q,72)[:3]
                    for j in range(4):s.note('arp',b+k+j*.5,.4,(y+[y[0]+12])[j],70*v)
                    continue
                for j,(o,w) in enumerate(((0,104),(12,78),(0,92),(12,84))):s.note('bass',b+k+j*.5,.36,R+o,w*v)
                s.note('sub',b+k,1.8,R,84*v)
                for p in x:s.note('ep',b+k+.5,.3,p,72*v);s.note('ep',b+k+1.5,.3,p,64*v)
                y=voic(q,74)[:3];z=y+[y[0]+12]
                for j in range(8):s.note('arp' if j%2==0 else 'arq',b+k+j*.25,.2,z[(0,1,2,3,2,1,2,3)[j]],(74 if big else 62)*v)
                if big:
                    for p in x[:3]:s.note('pad',b+k,1.95,p,72*v)
    def beat(bar,n,big=0,slow=0):
        for b in range(bar,bar+n):
            L=b==bar+n-1
            if slow:s.hits('kit',b,1,'X.......x.......',36,.25,v=.8);s.hits('kit',b,1,'........X.......' if not L else '........X...xxXX',38,.25,v=.75);s.hits('kit',b,1,'x...o...x...o...',42,.25,v=.6);continue
            s.hits('kit',b,1,'X...X...X...X...' if not L else 'X...X...X.X.X.XX',36,.25);s.hits('kit',b,1,'....X.......X...' if not L else '....X....x.xX.XX',39,.25,v=.9);s.hits('kit',b,1,'..X...X...X...X.',46 if big else 42,.25,v=.62,d=.12);s.hits('kit',b,1,'o.o.o.o.o.o.o.o.',42,.25,v=.75)
            if big:s.hits('kit',b,1,'....x.......x...',38,.25,v=.8)
    a1='C5/.5 Eb5/.5 G5/.5 C6/.5 R/.5 Bb5/.5 G5/.5 Eb5/.5 | F5/.5 G5/1 Eb5/.5 C5/1 R/1 | C5/.5 Eb5/.5 Ab5/.5 C6/.5 R/.5 Bb5/.5 Ab5/.5 Eb5/.5 | F5/.5 Ab5/.5 Bb5/1 F5/1 D5/1 | C5/.5 Eb5/.5 G5/.5 C6/.5 R/.5 Bb5/.5 G5/.5 Eb5/.5 | F5/.5 G5/1 Bb5/.5 C6/1 G5/1 | Ab5/.5 G5/.5 F5/.5 Eb5/.5 C5/1 Eb5/1 |'
    e1=' D5/1 F5/1 G5/1 B5/1';e2=' C5/1 G5/.5 G5/.5 C6/1 R/1'
    c1='G5/1.5 Bb5/.5 Eb6/1 D6/1 | D6/1.5 C6/.5 Bb5/1 F5/1 | Eb5/1 G5/1 C6/1.5 Bb5/.5 | C6/2 Ab5/1 Eb5/1 | G5/1.5 Bb5/.5 Eb6/.5 F6/.5 G6/1 | F6/1.5 Eb6/.5 D6/1 Bb5/1 |';f1=' C6/1 Eb6/1 D6/.5 C6/.5 Ab5/1 | Bb5/1 C6/.5 D6/.5 F6/2';f2=' C6/1 Eb6/1 D6/1 F6/1 | Eb6/2 Bb5/1 R/1'
    h1='Eb5/1.5 G5/.5 Bb5/1 Bb5/1 | Bb5/1.5 Ab5/.5 F5/1 D5/1 | C5/1 Eb5/1 G5/1.5 G5/.5 | Ab5/2 Eb5/1 C5/1 | Eb5/1.5 G5/.5 Bb5/.5 Bb5/.5 Bb5/1 | D6/1.5 C6/.5 Bb5/1 F5/1 |';g1=' Ab5/1 C6/1 Ab5/1 Eb5/1 | F5/1 Ab5/.5 Bb5/.5 D6/2';g2=' Ab5/1 C6/1 Bb5/1 D6/1 | Bb5/2 G5/1 R/1'
    # a token drops in
    s.mel('glk',0,'C6/.25 Eb6/.25 G6/.25 C7/.25 R/1 G6/.25 C7/.25 Eb7/.5 R/1 | G6/.25 F6/.25 Eb6/.25 D6/.25 C6/.25 Bb5/.25 Ab5/.25 G5/.25 B5/1 D6/1',94)
    for t,p in((0,36),(.5,48),(1,36),(1.5,48),(2,36),(2.5,48),(3,36),(3.5,48),(4,32),(4.5,44),(5,32),(5.5,44),(6,31),(6.5,43),(7,31),(7.5,43)):s.note('bass',t,.36,p,96)
    s.hits('kit',0,1,'x...x...x...x...',42,.25);s.hits('kit',1,1,'x.x.x.x.xxxxXXXX',38,.25,v=.7)
    n=2;s.mel('led',n,a1+e1,96,art=.8);back(n,A);beat(n,8)
    n=10;s.mel('led',n,a1+e2,97,art=.8);s.mel('saw',n,a1+e2,78,oct=-1,art=.78);back(n,A2,1.02);beat(n,8);[[s.note('brs',(n+i)*4+t,l,p,96) for p in voic(q,67)[:4]] for i,q,t,l in((1,'Cm7',2.5,.2),(1,'Cm7',3,.5),(3,'Bb',2.5,.2),(3,'Bb',3,.5),(5,'Cm7',2.5,.2),(5,'Cm7',3,.5))]
    def chorus(n,ch,f,g):
        s.mel('led',n,c1+f,98);s.mel('brs',n,h1+g,86);s.mel('saw',n,h1+g,76,art=.88);back(n,ch,1.02,1);beat(n,8,1);s.hits('kit',n,1,'x...',49,1)
        s.mel('glk',n,'R/2 G6/.5 Bb6/.5 Bb6/1 | R/2 F6/.5 Bb6/.5 D7/1 | R/2 G6/.5 C7/.5 Eb7/1 | R/2 Eb6/.5 Ab6/.5 C7/1 | R/4 | R/4 | R/4 | R/4',76)
    chorus(18,C,f1,g1);chorus(26,C2,f2,g2)
    # going up
    n=34;s.mel('vib',n,'Eb6/2 C6/2 | Bb5/1 Ab5/1 C6/2 | D6/2 Bb5/2 | Ab5/1 F5/1 Bb5/2 | D6/2 Bb5/1 G5/1 | Eb6/2 C6/1 G5/1 | Ab5/1 C6/1 Eb6/1 C6/1 | B5/1 D6/1 F6/1 G6/1',96);back(n,K,.9,0,1);beat(n,8,0,1)
    n=42;s.mel('led',n,a1+e2,98,art=.8);s.mel('saw',n,a1+e2,82,oct=-1,art=.78);s.mel('glk',n,'C6/.5 Eb6/.5 G6/.5 C7/.5 R/2 | R/4 | C6/.5 Eb6/.5 Ab6/.5 C7/.5 R/2 | R/4 | C6/.5 Eb6/.5 G6/.5 C7/.5 R/2 | R/4 | R/4 | R/4',78);back(n,A2,1.03,1);beat(n,8,1)
    s.leads=['led','vib','brs'];s.bars=50;return s
