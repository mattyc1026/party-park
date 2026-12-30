# The story map: "Nine Pieces". A hopeful walking tune, harp and flute first, then the whole band
from studio import *
def song():
    s=Song('quest',108,4,seed=19,room=1.8,wet=.24)
    s.inst('flt',73,0,-.15,.42);s.inst('obo',68,-3,.2,.4);s.inst('hrn',60,-2,.15,.42);s.inst('str',48,-5,.1,.45,lo=140);s.inst('hrp',46,-3,-.3,.42);s.inst('piz',45,-3,.28,.3);s.inst('bas',32,0,0,.1,hi=1800);s.inst('glk',9,-9,.4,.45);s.inst('acc',24,-6,-.25,.3);s.inst('kit',25,-5,0,.2,drum=1)
    A='G D/F# Em C G D/F# C D'.split();A2=A[:6]+['C:D','G'];B='Em Bm C G Em Bm Am D'.split();K='C D Bm Em C D G G'.split()
    def back(bar,ch,v=1,full=0,drum=1):
        for i,c in enumerate(ch):
            b=(bar+i)*4;h=c.split(':')
            for k in(0,2):
                q=h[k//2] if len(h)==2 else h[0];r,ps,bs=chord(q);R=low(bs,31);x=voic(q,60)[:3];y=voic(q,67)[:3];z=y+[y[0]+12]
                s.note('bas',b+k,1.3,R,92*v);s.note('bas',b+k+1.5,.45,R+(7 if k==0 else 12),78*v)
                for j in range(4):s.note('hrp',b+k+j*.5,.9,z[(0,1,3,2)[j]]+(0 if k==0 else 0),(76 if j==0 else 64)*v)
                for p in x:s.note('piz',b+k+1,.4,p+12,70*v);s.note('acc',b+k+.5,.5,p,58*v)
                if full:
                    for p in x:s.note('str',b+k,1.95,p+(12 if p<62 else 0),70*v)
            if drum:
                s.hits('kit',bar+i,1,'X.....x.X.......',36,.25,v=.75);s.hits('kit',bar+i,1,'....x.......x..x',37 if not full else 38,.25,v=.6);s.hits('kit',bar+i,1,'x.x.x.x.x.x.x.x.',70,.25,v=.5)
    a='D5/1 G5/1 B5/1.5 A5/.5 | A5/1 F#5/1 D5/2 | G5/1 B5/1 D6/1.5 C6/.5 | B5/.5 C6/.5 B5/.5 G5/.5 E5/2 | D5/1 G5/1 B5/1.5 A5/.5 | A5/1 D6/1 F#5/2 |'
    a1=a+' E5/1 G5/.5 A5/.5 C6/1 B5/1 | A5/3 R/1';a2=a+' E5/.5 G5/.5 C6/1 B5/.5 A5/.5 F#5/1 | G5/3 R/1'
    b='G5/1.5 F#5/.5 E5/1 B5/1 | A5/1 F#5/1 D5/2 | E5/1 G5/1 C6/1 E6/1 | D6/2 B5/2 | G5/1.5 F#5/.5 E5/1 B5/1 | D6/1 B5/1 F#5/2 | E5/1 A5/1 C6/1 E6/1 | D6/1.5 C6/.5 A5/1 F#5/1'
    k='E6/1.5 D6/.5 C6/1 G5/1 | F#6/1.5 E6/.5 D6/1 A5/1 | D6/1 B5/1 F#5/1 B5/1 | G5/1 B5/1 E6/2 | E6/1 G6/1 E6/1 C6/1 | F#6/1 A6/1 F#6/1 D6/1 | G6/2 D6/1 B5/1 | G5/3 R/1'
    h='C5/1.5 B4/.5 A4/1 E5/1 | D5/1.5 C5/.5 A4/1 F#5/1 | F#5/1 D5/1 B4/1 D5/1 | E5/1 G5/1 B5/2 | G5/1 C6/1 G5/1 E5/1 | A5/1 D6/1 A5/1 F#5/1 | B5/2 G5/1 D5/1 | B4/3 R/1'
    for i,q in enumerate(('G','D')):
        y=voic(q,67)[:3]
        for j in range(8):s.note('hrp',i*4+j*.5,1.2,(y+[p+12 for p in y]+[y[0]+24]*2)[j],74+j*2)
    s.mel('glk',0,'R/2 D6/.5 G6/.5 B6/1 | R/2 D6/.5 F#6/.5 A6/1',72)
    n=2;s.mel('flt',n,a1,98);back(n,A,.92,0,0)
    n=10;s.mel('obo',n,a2,96);s.mel('flt',n,'R/4 | R/2 A6/.5 F#6/.5 D6/1 | R/4 | R/2 G6/.5 E6/.5 C6/1 | R/4 | R/2 A6/.5 F#6/.5 D6/1 | R/4 | R/1 G6/.5 B6/.5 D7/1 R/1',78);back(n,A2,1)
    n=18;s.mel('hrn',n,b,98,oct=-1);s.mel('flt',n,b,82);back(n,B,1,1)
    n=26;s.mel('flt',n,k,96);s.mel('hrn',n,h,98);s.mel('glk',n,k,70);back(n,K,1.05,1)
    n=34;s.mel('hrn',n,a2,100,oct=-1);s.mel('flt',n,a2,96);s.mel('obo',n,a2,76);back(n,A2,1.04,1)
    s.leads=['flt','hrn','obo'];s.bars=42;return s
