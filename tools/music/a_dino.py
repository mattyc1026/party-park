# Dino Valley: "Footprints". Log drums and marimba in the jungle, pan flute up in the trees, and horns when the big ones walk by
from studio import *
def song():
    s=Song('dino',116,4,seed=51,room=1.8,wet=.19,feel=.006)
    s.inst('mar',12,0,-.28,.22);s.inst('kal',108,-5,.35,.25);s.inst('flu',75,1.5,.1,.4);s.inst('hrn',60,1.5,-.2,.35);s.inst('tbn',57,-3,.2,.3);s.inst('tpt',56,-4,.3,.35);s.inst('bass',33,1,0,.04);s.inst('cho',52,-3.5,0,.45);s.inst('str',48,-8,.1,.4);s.inst('tai',116,2,0,.3);s.inst('tom',117,-3,.1,.25);s.inst('kit',0,-1.5,0,.22,drum=1);s.inst('ste',114,-7,.4,.3)
    A='Gm Gm F Gm Gm Eb F Gm'.split();B='Bb F Gm Eb Bb F Eb:F Gm'.split();B2='Bb F Gm Eb Bb F Eb:F G'.split()
    def groove(bar,ch,v=1,kal=1):
        for i,c in enumerate(ch):
            h=c.split(':');h=h*2 if len(h)==1 else h
            for k in(0,1):
                r,ps,bs=chord(h[k]);b=(bar+i)*4+k*2;lo=low(r,50);T=(ps[1]-r)%12;five=lo+7;oc=lo+12;th=oc+T
                if k==0:pat=((0,lo),(.5,five),(.75,oc),(1.25,five),(1.5,th),(1.75,oc))
                else:pat=((0,five),(.25,oc),(.75,th),(1,five),(1.5,oc),(1.75,five))
                for t,p in pat:s.note('mar',b+t,.24,p,(92 if t in(0,.75) else 76)*v)
                if kal:
                    for t,p in((.5,th+12-12),(1,oc+7),(1.5,th)):s.note('kal',b+t,.4,p+12 if p<72 else p,72*v)
                l=low(bs,31)
                for t,d,p in(((0,.7,l),(.75,.2,l),(1.5,.4,l+12)) if k==0 else ((0,.45,l),(.75,.45,l+7 if l<36 else l-5),(1.5,.4,l))):s.note('bass',b+t,d,p,92*v)
    def drums(bar,n,lv=1):
        for b in range(bar,bar+n):
            s.hits('tai',b,1,'X..x..x.x...x...' if lv>1 else 'X.....x.x.......',43,.25,d=1.2);s.hits('tom',b,1,('..o.x..o..x.o.x.','..x...o.x..o.xx.')[b%2],57,.25,v=.8,d=.3);s.hits('tom',b,1,('......x.....x...','....x.....x.....')[b%2],64,.25,v=.8,d=.3)
            s.hits('kit',b,1,'x.o.x.o.x.o.x.o.',82,.25,v=.6);s.hits('kit',b,1,'x.....x.x.......',36,.25)
            if lv:s.hits('kit',b,1,'....x.......x...',39,.25,v=.62)
            if lv>1:s.hits('kit',b,1,'....x..o.o..x...',38,.25,v=.75);s.hits('kit',b,1,'..o...o...o...o.',54,.25,v=.6)
            if b==bar+n-1:s.hits('kit',b,1,'........xxx.XXXX',45,.25,v=.72);s.hits('kit',b,1,'...........x..XX',41,.25,v=.85)
    a1='G5/1.5 Bb5/.5 A5/.5 G5/.5 F5/1 | G5/1 D5/3 | C5/1.5 F5/.5 A5/.5 G5/.5 F5/1 | D5/.5 F5/.5 G5/3 | G5/1.5 Bb5/.5 C6/.5 Bb5/.5 G5/1 | Bb5/1 G5/1 Eb5/2 | A5/1 C6/.5 A5/.5 F5/1 C5/1 | D5/.5 F5/.5 G5/3'
    b1='D5/1.5 Bb4/.5 F5/2 | C5/1 A4/1 F4/2 | G4/1 Bb4/1 D5/1.5 G5/.5 | G5/1 F5/1 Eb5/2 | F5/1.5 D5/.5 Bb4/1 D5/1 | F5/1 G5/1 A5/2 | Bb5/1 G5/1 A5/1 F5/1 |';b3='Bb4/1.5 F4/.5 D5/2 | A4/1 F4/1 C4/2 | D4/1 G4/1 Bb4/1.5 D5/.5 | Eb5/1 D5/1 Bb4/2 | D5/1.5 Bb4/.5 F4/1 Bb4/1 | C5/1 C5/1 F5/2 | G5/1 Eb5/1 F5/1 C5/1 |'
    oh=lambda b,ns:[s.note('cho',b*4+t,d,midi(p)+o,102) for t,d,p in ns for o in(0,12)]
    # waking up: footsteps, log drums, a call from the treetops
    s.hits('tai',0,2,'X.......X.......',38,.25,d=1.8);s.hits('tai',2,2,'X..x..x.x...x...',43,.25,d=1.2);s.hits('kit',0,4,'x.o.x.o.x.o.x.o.',82,.25,v=.55);s.hits('tom',1,3,'..o.x..o..x.o.x.',57,.25,v=.8,d=.3);groove(2,['Gm','Gm'],.9,0);s.mel('flu',0,'R/2 D6/.5 F6/.5 G6/1 | R/2 D6/.5 C6/.5 Bb5/1',84);s.hits('kit',3,1,'........xxx.XXXX',45,.25,v=.7)
    n=4;s.mel('flu',n,a1,98,art=.9);groove(n,A);drums(n,8)
    n=12;s.mel('flu',n,a1,98,art=.9);s.mel('hrn',n,'G3/2 Bb3/2 | D4/4 | C4/2 A3/2 | Bb3/4 | G3/2 Bb3/2 | Eb4/2 Bb3/2 | A3/2 C4/2 | Bb3/4',80);groove(n,A);drums(n,8);oh(n+1,((2,.4,'G3'),(2.5,.4,'G3'),(3,.8,'Bb3')));oh(n+3,((2,.4,'G3'),(2.5,.4,'G3'),(3,.8,'D4')));oh(n+7,((1,.4,'G3'),(1.5,.4,'Bb3'),(2,1.5,'G3')))
    def big(n,ch,e,e3):
        s.mel('hrn',n,b1+e,102,oct=-1);s.mel('tpt',n,b1+e,84);s.mel('tbn',n,b3+e3,88,oct=-1);groove(n,ch,1,0);drums(n,8,2);s.hits('kit',n,1,'x...............',49,.25,v=.8)
        for i,c in enumerate(ch):
            for q,x in enumerate(c.split(':')):
                for p in voic(x,62):s.note('str',(n+i)*4+q*2,3.9 if ':' not in c else 1.9,p,70)
    big(20,B,' G5/4',' D5/4')
    # stampede
    n=28;D='Gm Gm F F Eb Eb F D7'.split()
    for i,c in enumerate(D):
        a=voic(c,67)[:3];a=a+[a[0]+12]
        for k,x in enumerate((0,2,1,3,2,1,0,2,3,2,1,2,0,1,2,3) if i%2==0 else (3,2,1,0,1,2,3,2,1,0,1,2,3,3,2,1)):s.note('mar',(n+i)*4+k*.25,.22,a[x],96 if k%4==0 else 78)
        r,ps,bs=chord(c);l=low(bs,31)
        for t in(0,.75,1.5,2,2.75,3.5):s.note('bass',(n+i)*4+t,.4,l,94)
        for p in(l+12,l+19):s.note('tbn',(n+i)*4,.6,p,92);s.note('tbn',(n+i)*4+1.5,.4,p,80)
    drums(n,8,2);[s.hits('tom',n+k,1,'x.xxx.xxx.xxx.xx',52,.25,v=.7,d=.2) for k in range(8)]
    for k,p in((0,'G3'),(2,'F3'),(4,'G3'),(6,'A3')):oh(n+k,((0,.4,p),(.75,.4,p),(1.5,.9,p)));
    s.mel('flu',n+1,'R/2 G5/.5 Bb5/.5 D6/1 | R/4 | R/2 F5/.5 A5/.5 C6/1 | R/4 | R/2 G5/.5 Bb5/.5 Eb6/1 | R/4 | F#5/.5 A5/.5 C6/.5 A5/.5 D6/2',92)
    big(36,B2,' G5/4',' D5/4');s.mel('flu',36,'F6/2 D6/2 | C6/2 A5/2 | D6/2 Bb5/2 | Bb5/2 G5/2 | F6/2 D6/2 | C6/1 D6/1 F6/2 | G6/1 Eb6/1 F6/1 C6/1 | D6/4',84)
    s.leads=['flu','hrn','tpt'];s.bars=44;return s
