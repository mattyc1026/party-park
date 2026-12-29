# Pinball Palace: "Extra Ball". Arcade funk: slap bass, clavinet, a cheeky square lead and brass stabs
from studio import *
def song():
    s=Song('pinball',124,4,seed=31,room=1.1,wet=.14)
    s.inst('led',80,.5,.05,.25,hi=7500);s.inst('saw',81,-5,-.2,.25,hi=6500,cents=9);s.inst('bass',36,.5,0,.04,cents=-8);s.inst('sub',38,-7,0,.03,hi=900,cents=14);s.inst('clv',7,-4,-.35,.12,lo=220);s.inst('ep',4,-5,.3,.25,lo=180)
    s.inst('brs',61,-1.5,.2,.25);s.inst('vib',11,-1,-.15,.35);s.inst('glk',9,-7,.4,.4);s.inst('kit',0,-1,0,.13,drum=1);s.inst('gtr',28,-6,.42,.12,lo=250)
    A='Em7 A7 Em7 A7 C6 D Em7 B7'.split();A2=A[:7]+['Em7'];C='G D Em7 C G D C:D B7'.split();C2=C[:7]+['Em7'];K='Am7 D7 G C6 F#m7b5 B7 Em7 B7'.split()
    def back(bar,ch,v=1,big=0):
        for i,c in enumerate(ch):
            b=(bar+i)*4;h=c.split(':')
            for k in(0,2):
                q=h[k//2] if len(h)==2 else h[0];r,ps,bs=chord(q);R=low(bs,28);R=R+12 if R<30 else R
                for t,p,l,w in((0,R,.45,104),(.75,R,.2,70),(1,R+12,.22,96),(1.5,low(ps[2],R-5),.4,82)) if k==0 or len(h)==2 else ((0.25,R,.2,66),(.5,R+12,.22,92),(1,low(ps[2],R-5),.4,90),(1.5,R+10 if len(ps)>3 and (ps[3]-ps[0])%12==10 else R+12,.3,88)):s.note('bass',b+k+t,l,p,w*v);s.note('sub',b+k+t,l,p,w*v*.8)
                x=voic(q,64)[:4]
                for t,w in((.5,84),(1.25,62),(1.5,90)):
                    for p in x:s.note('clv',b+k+t,.16,p,w*v)
                for p in voic(q,60)[:4]:s.note('ep',b+k,1.7 if len(h)==2 or k==2 else 1.8,p,64*v)
                if big:
                    for t in(.5,1.5):
                        for p in voic(q,69)[:3]:s.note('gtr',b+k+t,.14,p,74*v)
    def beat(bar,n,big=0):
        for b in range(bar,bar+n):
            L=b==bar+n-1
            s.hits('kit',b,1,'X..o..X...x.o...' if not big else 'X...X...X...X...',36,.25);s.hits('kit',b,1,'....X..o.o..X..o' if not L else '....X..o.oxoXxXX',38,.25,v=.9);s.hits('kit',b,1,'x.o.x.o.x.o.x.o.',42,.25,v=.66);s.hits('kit',b,1,'..x...x...x...x.' if big else '..............x.',46,.25,v=.6)
            if big:s.hits('kit',b,1,'....x.......x...',39,.25,v=.8)
    stab=lambda b,q,t,v=100,l=.22:[s.note('brs',b*4+t,l,p,v) for p in voic(q,67)[:4]]
    a1='E5/.5 G5/.5 R/.5 E5/.5 B5/.5 A5/.5 G5/.5 E5/.5 | A5/.5 G5/.5 R/.5 E5/.5 C#5/1 E5/1 | E5/.5 G5/.5 R/.5 E5/.5 D6/.5 B5/.5 A5/.5 G5/.5 | A5/1.5 G5/.5 E5/1 R/1 | G5/.5 G5/.5 E5/.5 G5/.5 B5/1 G5/1 | A5/.5 A5/.5 F#5/.5 A5/.5 D6/1 A5/1 | B5/.5 D6/.5 B5/.5 G5/.5 A5/.5 G5/.5 E5/.5 D5/.5 |'
    e1=' D#5/1 F#5/1 A5/1 B5/1';e2=' E5/1 G5/.5 B5/.5 E6/1 R/1'
    c1='D6/1.5 B5/.5 G5/1 B5/1 | A5/1.5 F#5/.5 D5/1 F#5/1 | G5/1 B5/1 E6/1.5 D6/.5 | C6/2 G5/1 E5/1 | D6/1.5 B5/.5 G5/.5 A5/.5 B5/1 | A5/1.5 B5/.5 A5/1 F#5/1 | E5/.5 G5/.5 C6/1 F#5/.5 A5/.5 D6/1 |';f1=' D#6/2 B5/1 A5/1';f2=' E6/2 B5/1 R/1'
    h1='B5/1.5 G5/.5 D5/1 G5/1 | F#5/1.5 D5/.5 A4/1 D5/1 | E5/1 G5/1 B5/1.5 B5/.5 | G5/2 E5/1 C5/1 | B5/1.5 G5/.5 D5/.5 F#5/.5 G5/1 | F#5/1.5 G5/.5 F#5/1 D5/1 | C5/.5 E5/.5 G5/1 D5/.5 F#5/.5 A5/1 |';g1=' B5/2 F#5/1 F#5/1';g2=' B5/2 G5/1 R/1'
    # insert coin: a little scale of lights, then the bass drops in
    s.mel('glk',0,'E5/.25 G5/.25 A5/.25 B5/.25 D6/.25 E6/.25 G6/.25 A6/.25 B6/1 R/1 | E6/.25 D6/.25 B5/.25 A5/.25 G5/.25 E5/.25 D5/.25 B4/.25 D#5/1 F#5/1',96);s.hits('kit',0,1,'x...x...x...x...',42,.25);s.hits('kit',1,1,'x.x.x.x.xxxxXXXX',38,.25,v=.75);stab(0,'Em7',0,96,.4);stab(1,'B7',2,96,.3);stab(1,'B7',3,104,.3)
    for t,p in((0,40),(1.5,40),(2,43),(3,45),(3.5,46),(4,47),(5.5,47),(6,35),(7,39)):s.note('bass',t,.4,p,100);s.note('sub',t,.4,p,84)
    n=2;s.mel('led',n,a1+e1,95,art=.8);back(n,A);beat(n,8)
    n=10;s.mel('led',n,a1+e2,96,art=.8);s.mel('saw',n,a1+e2,78,oct=-1,art=.75);back(n,A2,big=1);beat(n,8);[stab(n+i,'A7',2.5) or stab(n+i,'A7',3) for i in(1,3)];stab(n+7,'Em7',0);stab(n+7,'Em7',1.5)
    def chorus(n,ch,f,g):
        s.mel('led',n,c1+f,97);s.mel('brs',n,h1+g,88);s.mel('saw',n,h1+g,74,art=.85);back(n,ch,1.02,1);beat(n,8,1);s.hits('kit',n,1,'x...',49,1)
        s.mel('glk',n,'R/2 D6/.5 G6/.5 B6/1 | R/2 D6/.5 F#6/.5 A6/1 | R/2 B5/.5 E6/.5 G6/1 | R/2 C6/.5 E6/.5 G6/1 | R/2 D6/.5 G6/.5 B6/1 | R/2 D6/.5 F#6/.5 A6/1 | R/4 | R/4',80)
    chorus(18,C,f1,g1);chorus(26,C2,f2,g2)
    # slow motion: vibes over a lighter groove
    n=34;s.mel('vib',n,'E5/1.5 G5/.5 C6/1 B5/1 | A5/1 F#5/1 C5/1 D5/1 | B5/1.5 A5/.5 G5/1 D5/1 | E5/1 G5/1 B5/2 | C6/1 A5/1 E5/1 C5/1 | B5/1 A5/.5 F#5/.5 D#5/1 F#5/1 | G5/1 B5/1 E6/1 D6/1 | D#6/.5 B5/.5 A5/.5 F#5/.5 D#5/1 B4/1',96);back(n,K,.86);s.hits('kit',n,8,'X.....x...x.....',36,.25);s.hits('kit',n,7,'....o.......o...',37,.25);s.hits('kit',n,8,'x.o.x.o.x.o.x.o.',42,.25,v=.5);s.hits('kit',n+7,1,'x.x.x.x.xxxxXXXX',38,.25,v=.78)
    n=42;s.mel('led',n,a1+e2,97,art=.8);s.mel('saw',n,a1+e2,80,oct=-1,art=.75);s.mel('vib',n,'R/2 E5/.5 G5/.5 B5/1 | R/2 C#5/.5 E5/.5 G5/1 | R/2 E5/.5 G5/.5 B5/1 | R/2 C#5/.5 E5/.5 A5/1 | R/2 E5/.5 G5/.5 B5/1 | R/2 F#5/.5 A5/.5 D6/1 | R/4 | R/4',78);back(n,A2,big=1);beat(n,8);[stab(n+i,'A7',2.5) or stab(n+i,'A7',3) for i in(1,3)]
    s.leads=['led','vib','brs'];s.bars=50;return s
