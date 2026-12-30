# Boss fights: "The Ringmaster's Gallop". A circus gallop gone wicked, brass and pounding drums in D minor
from studio import *
def song():
    s=Song('boss',164,4,seed=88,room=1.3,wet=.16)
    s.inst('brs',61,1,.08,.28,lo=150);s.inst('tpt',56,1,-.18,.3,hi=8500);s.inst('tba',58,0,0,.1,hi=1700);s.inst('sub',38,-5,0,.02,hi=900);s.inst('str',48,-5,.22,.35,lo=180);s.inst('stc',45,-5,-.3,.3);s.inst('cal',82,-3.5,.32,.35,lo=400,hi=6500);s.inst('xyl',13,-5,-.35,.3);s.inst('tim',47,0,.1,.4);s.inst('kit',25,0,0,.12,drum=1);s.inst('cho',52,-7,0,.5,lo=200)
    A='Dm Dm Gm A7 Dm Dm Gm:A7 Dm'.split();B='Bb C Dm Dm Bb C A7 A7'.split();C='Dm Bb Gm A7 Dm Bb Gm:A7 Dm'.split()
    def back(bar,ch,v=1,big=0):
        for i,c in enumerate(ch):
            b=(bar+i)*4;h=c.split(':')
            for k in(0,2):
                q=h[k//2] if len(h)==2 else h[0];r,ps,bs=chord(q);R=low(bs,33);x=voic(q,62)[:3];y=voic(q,72)[:3]
                s.note('tba',b+k,.42,R,108*v);s.note('tba',b+k+1,.42,R+(7 if k==0 else -5),100*v);s.note('sub',b+k,.9,R-12 if R>40 else R,92*v)
                for o in(.5,1.5):
                    for p in x:s.note('stc',b+k+o,.3,p+12,90*v)
                for j in range(4):s.note('str',b+k+j*.5,.34,x[j%3]+(12 if big else 0),(78 if j%2 else 92)*v)
                if big:
                    for p in y:s.note('cho',b+k,1.9,p,74*v)
    def beat(bar,n,big=0):
        for b in range(bar,bar+n):
            L=b==bar+n-1
            s.hits('kit',b,1,'X...X...X...X...' if not L else 'X...X...X.X.XXXX',36,.25);s.hits('kit',b,1,'..x.X.x...x.X.xx' if not L else 'x.xxX.xxXXXXXXXX',38,.25,v=.8);s.hits('kit',b,1,'x.x.x.x.x.x.x.x.',46 if big else 42,.25,v=.55)
            if big and b%2==bar%2:s.hits('kit',b,1,'X...',49,1,v=.75)
    a='D5/.5 E5/.5 F5/.5 D5/.5 A5/1 A5/1 | Bb5/.5 A5/.5 G#5/.5 A5/.5 F5/1 D5/1 | G5/.5 A5/.5 Bb5/.5 G5/.5 D6/1 D6/1 | C#6/.5 Bb5/.5 A5/.5 G5/.5 E5/1 A5/1 | D5/.5 E5/.5 F5/.5 D5/.5 A5/1 A5/1 | Bb5/.5 A5/.5 G#5/.5 A5/.5 D6/1 F6/1 | E6/.5 D6/.5 Bb5/.5 G5/.5 C#6/.5 Bb5/.5 A5/.5 E5/.5 | D5/1 A5/.5 A5/.5 D6/1 R/1'
    b='Bb5/1.5 D6/.5 F6/1 D6/1 | C6/1.5 E6/.5 G6/1 E6/1 | F6/.5 E6/.5 D6/.5 C6/.5 A5/2 | D6/.5 C6/.5 A5/.5 F5/.5 D5/2 | Bb5/1.5 D6/.5 F6/1 D6/1 | C6/1.5 E6/.5 G6/1 A6/1 | A6/1 G6/.5 F6/.5 E6/1 C#6/1 | A5/.5 B5/.5 C#6/.5 D6/.5 E6/.5 F6/.5 G6/.5 G#6/.5'
    h='D5/1.5 F5/.5 Bb5/1 F5/1 | E5/1.5 G5/.5 C6/1 G5/1 | A5/.5 G5/.5 F5/.5 E5/.5 F5/2 | F5/.5 E5/.5 D5/.5 C5/.5 A4/2 | D5/1.5 F5/.5 Bb5/1 F5/1 | E5/1.5 G5/.5 C6/1 E6/1 | C#6/1 Bb5/.5 A5/.5 G5/1 E5/1 | C#5/.5 D5/.5 E5/.5 F5/.5 G5/.5 A5/.5 Bb5/.5 B5/.5'
    c='A6/1 F6/1 D6/1 F6/1 | Bb6/1 F6/.5 G6/.5 F6/1 D6/1 | G6/1 D6/1 Bb5/1 D6/1 | A6/.5 G6/.5 F6/.5 E6/.5 C#6/1 A5/1 | A6/1 F6/1 D6/1 F6/1 | D7/1 Bb6/1 F6/1 D6/1 | G6/.5 F6/.5 E6/.5 D6/.5 C#6/.5 E6/.5 G6/.5 A6/.5 | D6/.5 D6/.5 D6/1 D6/1 R/1'
    # a drum roll and a nasty laugh from the horns
    s.hits('kit',0,2,'xxxxxxxxxxxxxxxxxxxxxxxxXXXXXXXX',38,.25,v=.75);s.hits('tim',0,2,'X.......X.......X...X...X.X.X.X.',38,.25);s.mel('brs',0,'D4/.5 R/.5 D4/.5 R/.5 G#4/2 | A4/.5 R/.5 A4/.5 R/.5 C#5/.5 E5/.5 G5/.5 G#5/.5',104);s.mel('tba',0,'D2/4 | A1/4',100)
    n=2;s.mel('tpt',n,a,100,art=.72);s.mel('xyl',n,a,82,oct=1,art=.6);back(n,A);beat(n,8)
    n=10;s.mel('tpt',n,a,102,art=.72);s.mel('brs',n,a,92,oct=-1,art=.72);s.mel('cal',n,a,72,oct=1,art=.6);back(n,A,1.03);beat(n,8);s.hits('tim',n,8,'X.......A.......'.replace('A','X'),38,.25,v=.7)
    n=18;s.mel('brs',n,b,102,oct=-1);s.mel('tpt',n,b,98);s.mel('str',n,h,86);back(n,B,1.04,1);beat(n,8,1)
    n=26;s.mel('cal',n,c,92,art=.7);s.mel('xyl',n,c,84,art=.6);s.mel('tpt',n,a,88,art=.7);back(n,C,1.05,1);beat(n,8,1)
    s.leads=['tpt','brs','cal'];s.bars=34;return s
