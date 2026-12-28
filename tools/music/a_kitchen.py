# Giant's Kitchen: "Too Many Cooks". Hot little swing band banging on the pots, until the giant (a tuba) comes looking for a snack
from studio import *
def song():
    s=Song('kitchen',164,4,swing=.64,seed=41,room=1.0,wet=.13,feel=.006)
    s.inst('cla',71,1,-.1,.22);s.inst('tpt',59,.5,.22,.25);s.inst('gtr',26,-3.5,-.42,.12,lo=140);s.inst('bass',32,1,0,.04);s.inst('vib',11,-4,.38,.25);s.inst('xyl',13,-1,.3,.2);s.inst('tuba',58,2.5,-.1,.15);s.inst('vln',40,-2,.35,.25,lo=180);s.inst('pno',3,-7,-.25,.15,lo=160);s.inst('kit',0,-1,0,.16,drum=1);s.inst('kit2',40,-6,.1,.16,drum=1);s.inst('tbn',57,-4,-.3,.2)
    A='F6 D7 Gm7 C7 F6 Bb:Bdim7 F/C:C7 F6'.split();B='A7 A7 D7 D7 G7 G7 C7 C7'.split();G='F7 F7 Bb7 Bb7 F7 D7 Gm7:C7 F6'.split()
    def walk(bar,ch,v=1,gtr=1,n4=1):
        F=[c.split(':') for c in ch];F=[(x*2 if len(x)==1 else x) for x in F]
        for i,h in enumerate(F):
            b=(bar+i)*4;nx=low(chord(F[(i+1)%len(F)][0])[2],33)
            r,ps,bs=chord(h[0]);r2,ps2,bs2=chord(h[1]);one=low(bs,33);two=low(ps[1],33) if h[0]==h[1] else low(ps[2],33);thr=low(ps[2],33) if h[0]==h[1] else low(bs2,33);fou=nx-1 if thr<nx else nx+1
            for k,p in enumerate((one,two,thr,fou)):s.note('bass',b+k,.86,p,(94,82,90,80)[k]*v)
            if gtr:
                for k in range(4):
                    for p in voic(h[k//2],58)[:4]:s.note('gtr',b+k,.3 if k%2 else .5,p,(60 if k%2==0 else 78)*v)
    def pots(bar,n,lv=1):
        for b in range(bar,bar+n):
            s.hits('kit',b,1,'x..ox..o' if lv else 'x...x...',51 if lv>1 else 42,.5,v=.72);s.hits('kit',b,1,'.x.x',44,1,v=.8)
            s.hits('kit2',b,1,'.o.x',38,1,v=.8)
            if lv:s.hits('kit',b,1,('..x..x..','x..x..x.')[b%2],76,.5,v=.72);s.hits('kit',b,1,('.....o.x','..o....o')[b%2],77,.5,v=.8);s.hits('kit',b,1,('........','......x.')[b%2],56,.5,v=.6);s.hits('kit',b,1,('....x...','........')[b%2],81,.5,v=.62)
            if lv and b==bar+n-1:s.hits('kit',b,1,'....xxXX',45,.5,v=.7);s.hits('kit',b,1,'.....x.X',56,.5,v=.7)
            s.hits('kit',b,1,'o...o...',36,.5,v=1)
    a1='R/.5 C5/.5 D5/.5 F5/.5 A5/1 F5/1 | R/.5 A5/.5 G5/.5 F#5/.5 C5/2 | R/.5 D5/.5 F5/.5 G5/.5 Bb5/1 G5/1 | R/.5 Bb5/.5 A5/.5 G5/.5 E5/2 | R/.5 C5/.5 D5/.5 F5/.5 A5/1 C6/1 | D6/.5 D6/.5 R/.5 Bb5/.5 D6/.5 B5/.5 Ab5/.5 F5/.5 | A5/.5 C6/.5 A5/.5 F5/.5 G5/.5 Bb5/.5 G5/.5 E5/.5 |';e1=' F5/1 R/.5 C5/.5 F5/.5 R/1.5';e2=' F5/.5 A5/.5 C6/.5 D6/.5 F6/.5 R/1.5'
    h1='R/4 | R/2 F#5/.5 A5/.5 D6/1 | R/4 | R/2 G5/.5 Bb5/.5 C6/1 | R/4 | R/4 | R/2 C6/.5 Bb5/.5 G5/.5 E5/.5 | F5/.5 R/.5 A5/.5 C6/.5 F6/.5 R/1.5'
    # pots and pans tumble out of the cupboard
    s.hits('kit',0,1,'x.xx.xX.',76,.5);s.hits('kit',1,1,'x.x.xxxX',56,.5,v=.7);s.hits('kit',1,1,'..x.x.x.',77,.5);s.hits('kit',2,2,'x.xx.x.x',76,.5,v=.8);s.hits('kit',2,2,'..x..x.x',56,.5,v=.6);s.hits('kit',0,4,'x...x...',36,.5);s.hits('kit',3,1,'....xxXX',45,.5,v=.75);s.hits('kit',2,2,'.x.x',81,1,v=.5)
    s.mel('xyl',2,'C6/.5 A5/.5 F5/.5 A5/.5 C6/.5 D6/.5 C6/1 | Bb5/.5 G5/.5 E5/.5 G5/.5 Bb5/.5 A5/.5 G5/1',88);s.mel('bass',2,'F2/1 A2/1 C3/1 A2/1 | C3/1 Bb2/1 G2/1 E2/1',88)
    n=4;s.mel('cla',n,a1+e1,96,art=.85);walk(n,A);pots(n,8)
    n=12;s.mel('cla',n,a1+e2,96,art=.85);s.mel('vln',n,'A4/3 A4/1 | C5/2 A4/2 | Bb4/3 D5/1 | Bb4/2 G4/2 | A4/3 C5/1 | D5/2 D5/2 | C5/2 Bb4/2 | A4/2 R/2',76);s.mel('vib',n,h1,84);walk(n,A);pots(n,8)
    n=20;s.mel('tpt',n,'C#5/1.5 E5/.5 G5/1 E5/1 | A5/.5 G5/.5 E5/.5 C#5/.5 A4/2 | C5/1.5 D5/.5 F#5/1 A5/1 | C6/.5 A5/.5 F#5/.5 D5/.5 C5/2 | B4/1.5 D5/.5 F5/1 A5/1 | G5/.5 F5/.5 D5/.5 B4/.5 G4/2 | E5/.5 G5/.5 Bb5/.5 G5/.5 C6/1 Bb5/1 | G5/.5 E5/.5 C5/1 R/2',96,art=.85);s.mel('cla',n,'R/4 | R/2 A5/.5 C#6/.5 E6/1 | R/4 | R/2 F#5/.5 A5/.5 C6/1 | R/4 | R/2 D5/.5 G5/.5 B5/1 | R/4 | R/2 C6/.5 D6/.5 E6/.5 G5/.5',84,art=.8)
    for i,c in enumerate(B):
        for t in(0,1.5):
            for p in voic(c,62)[:4]:s.note('pno',(n+i)*4+t,.3,p,78)
    walk(n,B);pots(n,8,2)
    # the giant! big slow steps, and a mouse on the xylophone who keeps answering back
    n=28;s.mel('tuba',n,'F2/1 F2/.5 Ab2/.5 A2/1 C3/1 | F2/1 R/3 | Bb2/1 Bb2/.5 Db3/.5 D3/1 F3/1 | Bb2/1 R/3 | F2/1 F2/.5 Ab2/.5 A2/1 C3/1 | D3/1 R/3 | G2/1 Bb2/1 C3/1 E2/1 | F2/1 C2/1 F2/1 R/1',108,art=.8);s.mel('tbn',n,'F3/1 F3/.5 Ab3/.5 A3/1 C4/1 | F3/1 R/3 | Bb3/1 Bb3/.5 Db4/.5 D4/1 F4/1 | Bb3/1 R/3 | F3/1 F3/.5 Ab3/.5 A3/1 C4/1 | D4/1 R/3 | G3/1 Bb3/1 C4/1 E3/1 | F3/1 C3/1 F3/1 R/1',88,art=.75)
    s.mel('xyl',n,'R/4 | F6/.5 D6/.5 C6/.5 A5/.5 C6/1 R/1 | R/4 | D6/.5 F6/.5 D6/.5 Bb5/.5 Ab5/1 R/1 | R/4 | F#5/.5 A5/.5 C6/.5 D6/.5 F#6/1 R/1 | Bb5/.5 D6/.5 Bb5/.5 G5/.5 E5/.5 G5/.5 Bb5/.5 C6/.5 | A5/.5 C6/.5 D6/.5 C6/.5 F6/.5 R/1.5',98);s.mel('vib',n,'R/4 | A5/.5 F5/.5 Eb5/.5 C5/.5 A4/1 R/1 | R/4 | F5/.5 Bb5/.5 F5/.5 D5/.5 D5/1 R/1 | R/4 | D5/.5 F#5/.5 A5/.5 F#5/.5 C6/1 R/1 | G5/.5 Bb5/.5 G5/.5 D5/.5 C5/.5 E5/.5 G5/.5 G5/.5 | F5/.5 A5/.5 Bb5/.5 A5/.5 C6/.5 R/1.5',74)
    for b in range(8):
        s.hits('kit',n+b,1,'X...' if b in(1,3,5) else 'X.X.',36,1,v=1.1);s.hits('kit',n+b,1,'X...' if b in(1,3,5) else 'X.X.',41,1,v=.9);s.hits('kit',n+b,1,'..x.x.x.' if b in(1,3,5) else '.x.x.x.x',76,.5,v=.6);s.hits('kit',n+b,1,'.x.x',42,1,v=.6)
        if b in(1,3,5):s.hits('kit2',n+b,1,'.o.x',38,1,v=.7)
    for i,c in enumerate(G):
        if i in(1,3,5,7):
            for t in(1,3):
                for p in voic(c,58)[:4]:s.note('gtr',(n+i)*4+t,.3,p,72)
    n=36;s.mel('cla',n,a1+e2,98,art=.85);s.mel('tpt',n,a1+e2,82,art=.8,oct=-1);s.mel('xyl',n,h1,80,oct=0);s.mel('vln',n,'A4/3 A4/1 | C5/2 A4/2 | Bb4/3 D5/1 | Bb4/2 G4/2 | A4/3 C5/1 | D5/2 D5/2 | C5/2 Bb4/2 | A4/2 R/2',74);walk(n,A,1.04);pots(n,8,2);s.hits('kit',n,1,'x...',49,1,v=.7)
    n=44;s.mel('vln',n,'C5/.5 F5/.5 A5/.5 C6/.5 D6/.5 C6/.5 A5/.5 F5/.5 | F#5/.5 A5/.5 C6/.5 A5/.5 Bb5/.5 A5/.5 F#5/.5 D5/.5 | G5/.5 Bb5/.5 D6/.5 Bb5/.5 F5/.5 G5/.5 Bb5/.5 D6/.5 | C6/.5 Bb5/.5 G5/.5 E5/.5 C5/.5 E5/.5 G5/.5 Bb5/.5 | A5/.5 C6/.5 F6/1 E6/.5 D6/.5 C6/.5 A5/.5 | Bb5/.5 D6/.5 F6/.5 D6/.5 Ab5/.5 B5/.5 D6/.5 B5/.5 | C6/.5 A5/.5 F5/.5 A5/.5 Bb5/.5 G5/.5 E5/.5 C5/.5 | F5/1 R/.5 C5/.5 F5/.5 R/1.5',94,art=.85);s.T['vln']['db']=0;s.mel('cla',n,'R/3 F5/1 | R/3 D5/1 | R/3 D5/1 | R/3 E5/1 | R/3 A5/1 | R/4 | A4/2 G4/2 | A4/1 R/.5 C5/.5 A4/.5 R/1.5',78);walk(n,A);pots(n,8)
    s.leads=['cla','tpt','xyl','tuba','vln'];s.bars=52;return s
