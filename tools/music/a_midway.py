# Carnival Midway: "Step Right Up". A fairground organ two step with tuba, clown bassoon and a big top march
from studio import *
def song():
    s=Song('midway',140,4,seed=11,room=1.3,wet=.16)
    s.inst('cal',82,2.3,.1,.3,hi=9000,cents=-12);s.inst('pic',72,-3,-.15,.3);s.inst('org',19,-6,.0,.3,lo=200);s.inst('acc',21,-6.5,-.35,.22,lo=250);s.inst('tuba',58,0,.0,.1);s.inst('bass',32,-7,.0,.05)
    s.inst('bsn',70,1,.2,.25);s.inst('cla',71,-1,-.2,.25);s.inst('tpt',56,-1,.25,.28);s.inst('tbn',57,-3,-.25,.25);s.inst('glk',9,-7,.35,.35);s.inst('xyl',13,-4,.4,.25);s.inst('kit',0,-2.5,0,.18,drum=1);s.inst('hrn',60,-6,-.4,.3)
    A='C A7 Dm G7 C F:F#dim7 C/G:G7 C'.split();B='Am E7 Am E7 Dm Am D7 G7'.split();T='F F Bb F Gm C7 F:D7 Gm:C7'.split();T2='F F Bb F Gm C7 F F:G7'.split()
    def back(bar,ch,kind='oom',v=1):
        for i,c in enumerate(ch):
            b=bar+i;h=c.split(':');two=len(h)==2
            for k in(0,2):
                q=h[k//2] if two else h[0];r,ps,bs=chord(q);root=low(bs,35);fifth=low(ps[2],33)
                s.note('tuba',b*4+k,.7,root if(k==0 or two) else fifth,(96 if k==0 else 86)*v);s.note('bass',b*4+k,.8,root if(k==0 or two) else fifth,80*v)
                for p in voic(q,62)[:4]:
                    s.note('acc',b*4+k+1,.32,p,78*v)
                    if kind!='low':s.note('org',b*4+k+1,.28,p+12,62*v)
                if kind=='march':
                    for p in voic(q,55)[:3]:s.note('hrn',b*4+k+1,.3,p,70*v);s.note('hrn',b*4+k+1.5,.25,p,58*v)
    def drums(bar,n,k='two'):
        for b in range(bar,bar+n):
            last=b==bar+n-1
            s.hits('kit',b,1,'x...x...',35);s.hits('kit',b,1,'..x...x.',38,v=.8);s.hits('kit',b,1,'..o...o.',44)
            if k=='march':s.hits('kit',b,1,'..ox..ox ..oo xxxx' if last else '..ox..ox..ox.oxo',38,.25,v=.72);s.hits('kit',b,1,'x.......',49 if b==bar else 42,v=.7)
            elif last:s.hits('kit',b,1,'........ ..xoxxXX',38,.25,v=.75)
            if k=='clown':s.hits('kit',b,1,'x..x..x.',76,v=.7)
    a1='G5/.5 E5/.5 C5/.5 E5/.5 G5/1 C6/1 | B5/.5 A5/.5 G5/.5 A5/.5 E5/1 C#5/1 | F5/.5 D5/.5 A4/.5 D5/.5 F5/1 A5/1 | G5/.5 F5/.5 E5/.5 D5/.5 B4/1 D5/1 | G5/.5 E5/.5 C5/.5 E5/.5 G5/1 C6/1 | D6/.5 C6/.5 A5/.5 F5/.5 D#6/.5 C6/.5 A5/.5 F#5/.5 | E6/1 D6/.5 C6/.5 B5/.5 A5/.5 G5/.5 B5/.5 |'
    e1=' C6/1 G5/.5 G5/.5 C6/1 R/1';e2=' C6/.5 E6/.5 D6/.5 B5/.5 C6/1 R/1'
    h1='E5/.5 C5/.5 G4/.5 C5/.5 E5/1 G5/1 | G5/.5 E5/.5 C#5/.5 E5/.5 C#5/1 A4/1 | D5/.5 A4/.5 F4/.5 A4/.5 D5/1 F5/1 | D5/.5 D5/.5 B4/.5 B4/.5 G4/1 B4/1 | E5/.5 C5/.5 G4/.5 C5/.5 E5/1 G5/1 | A5/.5 A5/.5 F5/.5 C5/.5 C6/.5 A5/.5 F#5/.5 D#5/.5 | G5/1 G5/.5 E5/.5 D5/.5 F5/.5 D5/.5 F5/.5 | E5/.5 G5/.5 F5/.5 D5/.5 E5/1 R/1'
    # doors open: a roll and a fanfare
    s.mel('tpt',0,'G4/.5 C5/.5 E5/.5 G5/.5 C6/1 G5/1 | B5/.5 A5/.5 G5/.5 F5/.5 D5/1 G5/1',96,art=.7);s.mel('tbn',0,'E4/.5 G4/.5 C5/.5 E5/.5 G5/1 E5/1 | D5/.5 D5/.5 B4/.5 B4/.5 G4/1 B4/1',86,art=.7);s.hits('kit',0,2,'oooooooooxoxxxxX',38,.25,v=.7);s.hits('kit',0,1,'X...x...',35);s.hits('kit',1,1,'x...x...',35);back(0,['C','G7'],v=.9);s.hits('kit',0,1,'x.......',49,v=.7)
    n=2;s.mel('cal',n,a1+e1,92,art=.8);s.mel('pic',n,a1+e1,74,oct=0,art=.7);back(n,A);drums(n,8)
    n=10;s.mel('cal',n,a1+e2,94,art=.8);s.mel('cla',n,h1,84,art=.8);s.mel('glk',n,a1+e2,70,oct=0,art=.9);back(n,A);drums(n,8)
    s.mel('tbn',n,'R/3 G3/.5 G#3/.5 | A3/2 R/2 | R/3 A3/.5 A#3/.5 | B3/2 R/2 | R/3 C4/.5 B3/.5 | A3/2 A3/1 C4/1 | G3/2 F3/2 | E3/1 G3/1 C3/1 R/1',84)
    b1='A3/1 C4/.5 B3/.5 A3/.5 G#3/.5 A3/1 | B3/1 D4/.5 C4/.5 B3/.5 A#3/.5 B3/1 | C4/.5 E4/.5 A4/1 G#4/.5 A4/.5 E4/1 | D4/.5 C4/.5 B3/.5 G#3/.5 E3/1 R/1 | F4/1 A4/.5 G4/.5 F4/.5 E4/.5 D4/1 | E4/1 C5/.5 B4/.5 A4/.5 E4/.5 C4/1 | F#4/.5 A4/.5 D5/1 C5/.5 A4/.5 F#4/1 | G4/.5 A4/.5 B4/.5 C5/.5 D5/.5 E5/.5 F5/.5 D5/.5'
    n=18;s.mel('bsn',n,b1,96,art=.6);s.mel('xyl',n,'R/3 E5/.5 E5/.5 | R/3 E5/.5 G#5/.5 | R/3 A5/.5 C6/.5 | R/2 E5/.5 G#5/.5 B5/.5 E6/.5 | R/3 A5/.5 F5/.5 | R/3 E5/.5 A5/.5 | R/2 D5/.5 F#5/.5 A5/.5 D6/.5 | G5/.5 A5/.5 B5/.5 C6/.5 D6/.5 E6/.5 F6/.5 D6/.5',90);s.mel('cla',n+4,'F5/1 A5/.5 G5/.5 F5/.5 E5/.5 D5/1 | E5/1 C6/.5 B5/.5 A5/.5 E5/.5 C5/1 | F#5/.5 A5/.5 D6/1 C6/.5 A5/.5 F#5/1 | G5/.5 A5/.5 B5/.5 C6/.5 D6/.5 E6/.5 F6/.5 D6/.5',86,art=.7);back(n,B,'low',.86);drums(n,8,'clown')
    n=26;s.mel('cal',n,a1+e2,95,art=.8);s.mel('pic',n,a1+e2,78,art=.7);s.mel('cla',n,h1,84,art=.8);back(n,A);drums(n,8)
    c1='C5/1.5 A4/.5 C5/1 F5/1 | A5/2 G5/1 F5/1 | D5/1.5 F5/.5 Bb5/1 A5/1 | C5/3 C5/1 | D5/1.5 G5/.5 Bb5/1 A5/1 | G5/2 E5/1 C5/1 |';c2=' A5/1 C6/1 D6/1 F#5/1 | G5/1 Bb5/1 A5/.5 G5/.5 E5/.5 G5/.5';c3=' A5/1 C6/1 Bb5/.5 A5/.5 G5/.5 E5/.5 | F5/2 G5/.5 A5/.5 B5/.5 D6/.5'
    d1='A4/1.5 F4/.5 A4/1 C5/1 | F5/2 E5/1 C5/1 | Bb4/1.5 D5/.5 F5/1 F5/1 | A4/3 A4/1 | Bb4/1.5 D5/.5 G5/1 F5/1 | E5/2 C5/1 Bb4/1 |';d2=' F5/1 A5/1 F#5/1 D5/1 | D5/1 G5/1 E5/.5 E5/.5 C5/.5 E5/.5';d3=' F5/1 A5/1 G5/.5 F5/.5 E5/.5 C5/.5 | A4/2 B4/.5 D5/.5 G5/.5 B5/.5'
    n=34;s.mel('tpt',n,c1+c2,96);s.mel('tbn',n,d1+d2,84,oct=-1);back(n,T,'march');drums(n,8,'march')
    n=42;s.mel(['tpt'],n,c1+c3,98);s.mel('tbn',n,d1+d3,86,oct=-1);s.mel('cal',n,c1+c3,84,oct=0);s.mel('pic',n,'F6/.5 E6/.5 F6/.5 G6/.5 A6/.5 G6/.5 F6/.5 C6/.5 | A6/1 F6/1 C6/1 A5/1 | Bb5/.5 C6/.5 D6/.5 Eb6/.5 F6/.5 D6/.5 Bb5/.5 D6/.5 | F6/.5 C6/.5 A5/.5 C6/.5 F6/1 R/1 | G6/.5 F6/.5 G6/.5 A6/.5 Bb6/.5 A6/.5 G6/.5 D6/.5 | E6/.5 G6/.5 C6/.5 E6/.5 G6/1 R/1 | A6/.5 F6/.5 C6/.5 F6/.5 G6/.5 F6/.5 E6/.5 C6/.5 | F6/2 G5/.5 A5/.5 B5/.5 D6/.5',72,art=.7);back(n,T2,'march');drums(n,8,'march')
    s.leads=['cal','tpt','bsn'];s.bars=50;return s
