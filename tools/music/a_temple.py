# Lost Temple: "Do Not Touch the Idol". Jungle drums, marimba and pan flute, a brave horn tune, and a boulder on your heels
from studio import *
def song():
    s=Song('temple',116,4,seed=41,room=2.0,wet=.2)
    s.inst('flu',75,1,.05,.35);s.inst('mar',12,0,-.25,.25);s.inst('kal',108,-4,.35,.3);s.inst('hrn',60,.5,-.1,.35);s.inst('str',48,-6,.15,.35,lo=150);s.inst('piz',45,-3,.3,.25);s.inst('bass',32,-.5,0,.05);s.inst('bsn',70,-1,-.2,.2);s.inst('trb',57,-3,.2,.3)
    s.inst('tom',117,-1,-.1,.28);s.inst('tai',116,-2,.1,.3);s.inst('kit',0,-3,0,.2,drum=1);s.inst('cho',52,-7,0,.45,lo=160)
    A='Am F Am G Am F Dm E7'.split();A2='Am F Am G Am F E7 Am'.split();B='C G Am F C G F E7'.split();X='Am Am Bb Bb Am Am E7 E7'.split()
    def back(bar,ch,v=1,k='walk'):
        for i,c in enumerate(ch):
            b=(bar+i)*4;r,ps,bs=chord(c);R=low(bs,33);five=low(ps[2],33);x=voic(c,60)
            for t,p,l in((0,R,1.3),(1.5,R,.45),(2,five,.9),(3,R,.45),(3.5,five,.45)) if k!='run' else [(j*.5,R if j%4<3 else R+12,.4) for j in range(8)]:s.note('bass',b+t,l,p,(98 if t%2==0 else 80)*v)
            y=voic(c,57)+[voic(c,69)[0]]
            for j,q in enumerate((0,2,1,3,2,1,3,2) if k!='run' else (0,1,2,1,3,1,2,1)):s.note('piz',b+j*.5,.3,y[q%len(y)],(82 if j%4==0 else 66)*v)
            for p in x[:3]:s.note('str',b,3.8,p,68*v)
            if k=='big':
                for p in x[:3]:s.note('trb',b,.6,p-12 if p>58 else p,82*v);s.note('trb',b+1.5,.4,p-12 if p>58 else p,74*v)
    def beat(bar,n,big=0,run=0):
        for b in range(bar,bar+n):
            L=b==bar+n-1
            s.hits('tai',b,1,'X.....x.X...x...' if not run else 'X..x..x.X..x..x.',43,.25,d=.8);s.hits('tom',b,1,'..x.xo..x.xo..xo' if not L else '..x.xo..xxXxXxXX',52,.25,v=.86,d=.4);s.hits('tom',b,1,'x......x...x....',45,.25,v=.86,d=.5);s.hits('kit',b,1,'x.oox.oox.oox.oo',70,.25,v=.7)
            s.hits('kit',b,1,'x..x..x...x.x...',75,.25,v=.55)
            if big:s.hits('kit',b,1,'X.......X.......',36,.25);s.hits('kit',b,1,'....x.......x...',39,.25,v=.7)
            if run:s.hits('kit',b,1,'X...X...X...X...',36,.25);s.hits('kit',b,1,'oooooooooooooooo' if not L else 'oxoxxxxxXXXXXXXX',41,.25,v=.6)
    a1='A4/1 E5/1.5 D5/.5 C5/1 | A4/.5 C5/.5 F5/1 E5/1 C5/1 | A4/1 E5/1.5 D5/.5 E5/1 | D5/1 B4/1 G4/2 | A4/1 E5/1.5 D5/.5 C5/1 | A4/.5 C5/.5 F5/1 A5/1 F5/1 |';e1=' F5/1 E5/1 D5/1 A4/1 | G#4/1 B4/1 E5/2';e2=' E5/1 D5/.5 C5/.5 B4/1 G#4/1 | A4/3 R/1'
    m='A4/.5 C5/.5 E5/.5 C5/.5 A4/.5 C5/.5 E5/.5 C5/.5 | F4/.5 A4/.5 C5/.5 A4/.5 F4/.5 A4/.5 C5/.5 A4/.5 | A4/.5 C5/.5 E5/.5 C5/.5 A4/.5 C5/.5 E5/.5 C5/.5 | G4/.5 B4/.5 D5/.5 B4/.5 G4/.5 B4/.5 D5/.5 B4/.5 | A4/.5 C5/.5 E5/.5 C5/.5 A4/.5 C5/.5 E5/.5 C5/.5 | F4/.5 A4/.5 C5/.5 A4/.5 F4/.5 A4/.5 C5/.5 A4/.5 |';m1=' D5/.5 F5/.5 A5/.5 F5/.5 D5/.5 F5/.5 A5/.5 F5/.5 | E5/.5 G#5/.5 B5/.5 G#5/.5 E5/.5 D5/.5 B4/.5 G#4/.5';m2=' E5/.5 G#5/.5 B5/.5 G#5/.5 E5/.5 D5/.5 B4/.5 G#4/.5 | A4/.5 C5/.5 E5/.5 A5/.5 E5/1 R/1'
    b1='E5/1.5 G5/.5 C6/2 | B5/1 G5/1 D5/2 | C5/1.5 E5/.5 A5/2 | G5/1 F5/1 C5/2 | E5/1.5 G5/.5 C6/1 D6/1 | B5/2 G5/2 | A5/1 C6/1 A5/1 F5/1 | G#5/2 B5/1 E5/1';b2='G4/1.5 C5/.5 E5/2 | D5/1 D5/1 B4/2 | A4/1.5 C5/.5 E5/2 | C5/1 C5/1 A4/2 | G4/1.5 C5/.5 E5/1 G5/1 | D5/2 D5/2 | C5/1 F5/1 C5/1 C5/1 | B4/2 G#4/1 B4/1'
    x1='A4/.5 A4/.5 C5/.5 A4/.5 E5/1 D5/1 | C5/.5 D5/.5 C5/.5 B4/.5 A4/2 | Bb4/.5 Bb4/.5 D5/.5 Bb4/.5 F5/1 D5/1 | D5/.5 F5/.5 D5/.5 C5/.5 Bb4/2 | A4/.5 A4/.5 C5/.5 A4/.5 E5/1 G5/1 | E5/.5 D5/.5 C5/.5 B4/.5 A4/2 | B4/.5 B4/.5 D5/.5 B4/.5 G#5/1 E5/1 | E5/1 D5/1 B4/1 G#4/1'
    # drums first, then something wakes up
    beat(0,4);s.mel('kal',0,'A4/.5 E5/.5 A5/1 R/2 | R/4 | A4/.5 E5/.5 G5/1 R/2 | R/2 E5/.5 G5/.5 A5/1',90);s.mel('mar',2,'A4/.5 C5/.5 E5/.5 C5/.5 A4/.5 C5/.5 E5/.5 C5/.5 | A4/.5 C5/.5 E5/.5 C5/.5 G#4/.5 B4/.5 E5/.5 G#5/.5',88);[s.note('bass',t,1.4,33,92) for t in(0,4,8,12)];[s.note('cho',8,7.6,p,72) for p in(57,64)]
    n=4;s.mel('flu',n,a1+e1,96);back(n,A);beat(n,8);s.mel('kal',n,'R/2 E5/.5 A5/.5 C6/1 | R/4 | R/2 E5/.5 A5/.5 C6/1 | R/2 D5/.5 G5/.5 B5/1 | R/2 E5/.5 A5/.5 C6/1 | R/4 | R/4 | R/4',78)
    n=12;s.mel('flu',n,a1+e2,97);s.mel('mar',n,m+m2,86);back(n,A2);beat(n,8)
    n=20;s.mel('hrn',n,b1,98);s.mel('trb',n,b2,80);s.mel('flu',n,b1,74,oct=0);back(n,B,1.02,'big');beat(n,8,1);s.hits('kit',n,1,'x...',49,1)
    n=28;s.mel(['bsn','mar'],n,x1,97,art=.7);back(n,X,.94,'run');beat(n,8,run=1);s.mel('cho',n,'A4/4 | A4/4 | Bb4/4 | Bb4/4 | A4/4 | A4/4 | G#4/4 | G#4/2 B4/2',74)
    n=36;s.mel('hrn',n,b1,100);s.mel('trb',n,b2,84);s.mel('flu',n,b1,78);s.mel('mar',n,'C5/.5 E5/.5 G5/.5 E5/.5 C5/.5 E5/.5 G5/.5 E5/.5 | B4/.5 D5/.5 G5/.5 D5/.5 B4/.5 D5/.5 G5/.5 D5/.5 | A4/.5 C5/.5 E5/.5 C5/.5 A4/.5 C5/.5 E5/.5 C5/.5 | A4/.5 C5/.5 F5/.5 C5/.5 A4/.5 C5/.5 F5/.5 C5/.5 | C5/.5 E5/.5 G5/.5 E5/.5 C5/.5 E5/.5 G5/.5 E5/.5 | B4/.5 D5/.5 G5/.5 D5/.5 B4/.5 D5/.5 G5/.5 D5/.5 | A4/.5 C5/.5 F5/.5 C5/.5 A4/.5 C5/.5 F5/.5 C5/.5 | G#4/.5 B4/.5 E5/.5 B4/.5 G#4/.5 B4/.5 E5/.5 B4/.5',80);back(n,B,1.02,'big');beat(n,8,1);s.hits('kit',n,1,'x...',49,1)
    s.leads=['flu','hrn','bsn'];s.bars=44;return s
