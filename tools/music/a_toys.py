# Toy Box: "After Lights Out". A music box tune that turns into a tiny parade, with a lullaby in the middle
from studio import *
def song():
    s=Song('toys',126,4,swing=.56,seed=51,room=1.3,wet=.18)
    s.inst('box',10,1.5,.05,.35);s.inst('cel',8,-1,-.25,.35);s.inst('glk',9,-6,.35,.4);s.inst('piz',45,0,-.2,.22);s.inst('bass',32,-1,0,.05);s.inst('cla',71,0,.22,.28);s.inst('pic',72,-2,.1,.3);s.inst('bsn',70,-1,-.3,.22);s.inst('tpt',56,-2.5,.2,.3);s.inst('acc',21,-8,.3,.22,lo=250);s.inst('str',48,-6,-.1,.35,lo=160);s.inst('kit',0,-3.5,0,.18,drum=1);s.inst('xyl',13,-3,.4,.22)
    A='F C7 F Bb F:Dm Gm:C7 F C7'.split();A2=A[:7]+['F'];B='Dm Dm Gm Dm A7 A7 Dm C7'.split();L='Bb F Gm F Bb F C7 C7'.split()
    def back(bar,ch,v=1,k='oom'):
        for i,c in enumerate(ch):
            b=(bar+i)*4;h=c.split(':')
            for t in(0,2):
                q=h[t//2] if len(h)==2 else h[0];r,ps,bs=chord(q);R=low(bs,34);F=low(ps[2],34);x=voic(q,62)[:4]
                if k=='lull':
                    s.note('bass',b+t,1.8,R if t==0 or len(h)==2 else F,76*v)
                    for p in x[:3]:s.note('str',b+t,1.9,p,70*v)
                    y=voic(q,64)[:3]+[voic(q,76)[0]]
                    for j,z in enumerate((0,1,2,1)):s.note('cel',b+t+j*.5,.5,y[z],64*v)
                    continue
                s.note('bass',b+t,.7,R if t==0 or len(h)==2 else F,94*v);s.note('piz',b+t,.4,(R if t==0 or len(h)==2 else F)+12,84*v)
                for p in x:s.note('piz',b+t+1,.3,p,74*v);s.note('acc',b+t+1,.28,p,66*v)
                if k=='march':
                    for p in x[:3]:s.note('acc',b+t+1.5,.2,p,60*v)
    def beat(bar,n,k='tick'):
        for b in range(bar,bar+n):
            last=b==bar+n-1
            if k=='march':s.hits('kit',b,1,'X...x...',36);s.hits('kit',b,1,'x.ox x.ox x.ox xoxo' if not last else 'x.ox x.ox xxxx XXXX',38,.25,v=.62);s.hits('kit',b,1,'..x...x.',44,v=.8)
            else:s.hits('kit',b,1,'x...x...',36,v=.8);s.hits('kit',b,1,'..x...x.' if not last else '..x.xxXX',37,v=.85);s.hits('kit',b,1,'o.o.o.o.',76,v=.8);s.hits('kit',b,1,'.o.o.o.o',77,v=.7)
    a1='C5/.5 F5/.5 A5/1 F5/.5 A5/.5 C6/1 | Bb5/.5 G5/.5 E5/1 G5/1 R/1 | C5/.5 F5/.5 A5/1 C6/.5 D6/.5 C6/1 | Bb5/.5 A5/.5 G5/.5 F5/.5 D5/1 R/1 | C5/.5 F5/.5 A5/1 F5/.5 A5/.5 D6/1 | Bb5/.5 A5/.5 G5/1 E5/.5 G5/.5 Bb5/1 | A5/1 C6/.5 A5/.5 F5/1 A5/1 |';e1=' G5/1 E5/1 C5/1 E5/1';e2=' F5/1 C5/.5 C5/.5 F5/1 R/1'
    c2='A4/2 C5/1 A4/1 | G4/2 E4/1 G4/1 | A4/2 C5/1 F5/1 | D5/2 Bb4/2 | A4/2 A4/1 F4/1 | Bb4/1 D5/1 C5/1 E5/1 | C5/1.5 A4/.5 C5/1 F5/1 |';d1=' E5/1 C5/1 Bb4/1 G4/1';d2=' A4/1 E4/.5 E4/.5 F4/1 R/1'
    b1='D5/1 D5/.5 E5/.5 F5/1 A5/1 | D5/.5 E5/.5 F5/.5 E5/.5 D5/1 A4/1 | G5/1 G5/.5 A5/.5 Bb5/1 D6/1 | A5/.5 G5/.5 F5/.5 E5/.5 D5/2 | C#5/1 C#5/.5 D5/.5 E5/1 G5/1 | E5/.5 F5/.5 E5/.5 C#5/.5 A4/2 | D5/1 F5/1 A5/1 D6/1 | C6/1 Bb5/.5 A5/.5 G5/.5 F5/.5 E5/1'
    b2='F4/1 F4/1 A4/1 A4/1 | A4/1 A4/1 F4/2 | D5/1 D5/1 D5/1 Bb4/1 | F5/1 D5/1 A4/2 | A4/1 A4/1 C#5/1 E5/1 | C#5/1 A4/1 A4/2 | A4/1 D5/1 F5/1 A5/1 | G5/1 E5/1 Bb4/1 C5/1'
    # somebody winds the key
    s.hits('kit',0,2,'oooooooo........',75,.25,v=.9);s.mel('box',0,'R/2 C5/.5 F5/.5 A5/.5 C6/.5 | F6/2 E6/.5 D6/.5 C6/.5 Bb5/.5',94);s.note('bass',4,1.6,41,80);s.note('bass',6,1.6,36,80);[s.note('cel',4,1.8,p,70) for p in(65,69,72)];[s.note('cel',6,1.8,p,70) for p in(64,67,70)]
    n=2;s.mel('box',n,a1+e1,97);back(n,A,.92);beat(n,8)
    n=10;s.mel('box',n,a1+e2,98);s.mel('cla',n,c2+d2,88);s.mel('glk',n,'R/2 F6/.5 A6/.5 C7/1 | R/2 E6/.5 G6/.5 Bb6/1 | R/2 F6/.5 A6/.5 C7/1 | R/2 D6/.5 F6/.5 Bb6/1 | R/4 | R/4 | R/2 F6/.5 A6/.5 C7/1 | R/4',74);back(n,A2);beat(n,8)
    n=18;s.mel('pic',n,b1,96,art=.7);s.mel('tpt',n,b2,86,art=.65);s.mel('bsn',n,'D3/1 A3/1 D3/1 A3/1 | D3/1 A3/1 F3/1 A3/1 | G3/1 D3/1 G3/1 D3/1 | D3/1 A3/1 D3/1 A3/1 | A3/1 E3/1 A3/1 E3/1 | A3/1 E3/1 C#3/1 E3/1 | D3/1 F3/1 A3/1 D3/1 | C3/1 E3/1 G3/1 C3/1',86,art=.5);back(n,B,1,'march');beat(n,8,'march')
    n=26;s.mel('tpt',n,b1,95,art=.75);s.mel('pic',n,b1,84,oct=1,art=.65);s.mel('cla',n,b2,86,art=.7);s.mel('xyl',n,'D5/.5 F5/.5 A5/.5 F5/.5 D5/.5 F5/.5 A5/.5 F5/.5 | D5/.5 F5/.5 A5/.5 F5/.5 D5/.5 F5/.5 A5/.5 F5/.5 | D5/.5 G5/.5 Bb5/.5 G5/.5 D5/.5 G5/.5 Bb5/.5 G5/.5 | D5/.5 F5/.5 A5/.5 F5/.5 D5/.5 F5/.5 A5/.5 F5/.5 | C#5/.5 E5/.5 G5/.5 E5/.5 C#5/.5 E5/.5 G5/.5 E5/.5 | C#5/.5 E5/.5 G5/.5 E5/.5 C#5/.5 E5/.5 A5/.5 E5/.5 | D5/.5 F5/.5 A5/.5 F5/.5 D5/.5 F5/.5 A5/.5 D6/.5 | E5/.5 G5/.5 C6/.5 G5/.5 E5/.5 G5/.5 Bb5/.5 G5/.5',78);back(n,B,1.02,'march');beat(n,8,'march');s.hits('kit',n,1,'x...',49,1,v=.8)
    # shh, somebody is asleep
    n=34;s.mel('box',n,'D6/2 C6/1 Bb5/1 | A5/2 C6/1 F5/1 | Bb5/2 A5/1 G5/1 | A5/3 C6/1 | D6/2 C6/1 D6/1 | F6/2 C6/1 A5/1 | Bb5/1 G5/1 E5/1 G5/1 | C6/2 E5/.5 G5/.5 Bb5/.5 C6/.5',95);back(n,L,.86,'lull')
    n=42;s.mel(['box','pic'],n,a1+e2,96,art=.8);s.mel('cla',n,c2+d2,88);s.mel('tpt',n,c2+d2,76,oct=0,art=.7);back(n,A2,1.02,'march');beat(n,8,'march')
    s.leads=['box','pic','tpt'];s.bars=50;return s
