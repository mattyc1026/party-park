# Pirate Cove: "Salt in My Boots". A stomping jig in six with accordion, fiddle, tin whistle and a crew that shouts along
from studio import *
def song():
    s=Song('cove',352,6,seed=21,room=1.5,wet=.17,feel=.007)       # a beat is an eighth note
    s.inst('acc',21,1,-.12,.2);s.inst('pad',21,-7,.2,.25,lo=180);s.inst('fid',40,.5,.28,.3,lo=180);s.inst('whi',74,-1,.05,.35);s.inst('gtr',25,-5,-.4,.15,lo=120);s.inst('bass',32,-1,0,.05);s.inst('cho',52,-3,0,.45,lo=150,cents=15);s.inst('hrn',60,-2.5,-.25,.35,cents=8);s.inst('kit',0,-1,0,.22,drum=1);s.inst('tai',116,-4,0,.3);s.inst('ban',105,-7,.45,.15);s.inst('bel',14,-9,.3,.5)
    A='Dm C Dm Am Bb F C Dm'.split();B='F C Dm Bb F C Bb:C A7'.split();B2='F C Dm Bb F C Bb:C Dm'.split();C='Dm Bb Gm A7 Dm Bb Gm:A7 Dm'.split()
    def back(bar,ch,v=1,strum=1,drone=0):
        for i,c in enumerate(ch):
            h=c.split(':');b=(bar+i)*6
            for k in(0,1):
                q=h[k if len(h)==2 else 0];r,ps,bs=chord(q);t=b+k*3;lo=low(bs,33)
                s.note('bass',t,2.2,lo if k==0 or len(h)==2 else low(ps[2],33),92*v);s.note('bass',t+2,.8,lo+12 if lo<41 else lo,62*v)
                if strum:
                    for j,p in enumerate(voic(q,57)+[voic(q,69)[0]]):s.note('gtr',t+.03*j,1.6,p,70*v);s.note('gtr',t+2+.03*j,.7,p,56*v)
                if strum>1:
                    a=voic(q,69)
                    for j,x in enumerate((0,1,2)):s.note('ban',t+j,.9,a[x if k==0 else 2-x],74*v)
                for p in voic(q,60)[:3]:s.note('pad',t,2.6 if drone else 1.3,p,(60 if drone else 66)*v)
    def beat(bar,n,big=0):
        for b in range(bar,bar+n):
            s.hits('kit',b,1,'x..x..',36,1);s.hits('kit',b,1,'...x..',39,1,v=.75);s.hits('kit',b,1,'x.ox.o',54,1,v=.7)
            s.hits('tai',b,1,'X..o.o' if big else 'x..o..',45,1,d=1.5)
            if big:s.hits('kit',b,1,'...x.o',38,1,v=.8)
            if b==bar+n-1:s.hits('kit',b,1,'...xxxxXX'[:6],41,1,v=.8);s.hits('kit',b,1,'....xX',45,1,v=.8)
    a1='D5/2 E5/1 F5/1 E5/1 D5/1 | E5/2 C5/1 G4/2 C5/1 | D5/2 E5/1 F5/1 G5/1 A5/1 | A5/3 E5/3 | Bb5/2 A5/1 G5/1 F5/1 D5/1 | A5/2 F5/1 C5/2 F5/1 | E5/1 F5/1 E5/1 D5/1 C5/1 E5/1 |'
    b1='C5/1 F5/1 A5/1 C6/3 | Bb5/1 A5/1 G5/1 E5/3 | D5/1 F5/1 A5/1 D6/3 | C6/1 Bb5/1 A5/1 F5/3 | C5/1 F5/1 A5/1 C6/2 D6/1 | C6/2 G5/1 E5/2 G5/1 | Bb5/1 A5/1 F5/1 G5/1 F5/1 E5/1 |'
    b3='A4/1 C5/1 F5/1 A5/3 | G5/1 F5/1 E5/1 C5/3 | A4/1 D5/1 F5/1 F5/3 | F5/1 F5/1 F5/1 D5/3 | A4/1 C5/1 F5/1 A5/2 Bb5/1 | G5/2 E5/1 C5/2 E5/1 | F5/1 F5/1 D5/1 E5/1 D5/1 C5/1 |'
    c1='A5/1 F5/1 D5/1 A5/1 F5/1 D5/1 | Bb5/1 F5/1 D5/1 Bb5/1 A5/1 F5/1 | G5/1 D5/1 Bb4/1 G5/1 A5/1 Bb5/1 | A5/1 G5/1 F5/1 E5/1 C#5/1 E5/1 | D5/1 F5/1 A5/1 D6/1 A5/1 F5/1 | D6/1 Bb5/1 F5/1 D5/1 F5/1 Bb5/1 | Bb5/1 A5/1 G5/1 A5/1 E5/1 C#5/1 | D5/3 D5/2 R/1'
    hey=lambda bar,p=('D4','A4'):[s.note('cho',bar*6+3,1.1,midi(x)+o,104) for x in p for o in(0,12)]
    # the crew stomps in
    s.hits('tai',0,4,'X..o.o',45,1,d=1.5);s.hits('kit',0,4,'x..x..',36,1);s.hits('kit',2,2,'...x..',39,1);s.hits('kit',0,4,'x.ox.o',54,1,v=.6);s.note('bel',0,6,midi('D5'),80);s.note('bel',12,6,midi('D5'),70)
    for t in(0,6,12,18):
        for x in('D3','A3','D4'):s.note('pad',t,5.8,midi(x),72)
        s.note('bass',t,2.4,38,92);s.note('bass',t+3,2.4,33,84)
    s.mel('acc',2,'A4/1 D5/1 F5/1 A5/1 F5/1 D5/1 | C5/1 E5/1 G5/1 C#5/1 E5/1 A4/1',84);hey(3,('A3','E4'))
    n=4;s.mel('acc',n,a1+' D5/3 D5/2 A4/1',94);back(n,A);beat(n,8)
    n=12;s.mel('acc',n,a1+' D5/3 D5/3',94);s.mel('fid',n,a1+' D5/3 D5/3',80);s.mel('whi',n,'R/6 | R/3 G5/1 C6/1 E6/1 | D6/6 | C6/3 A5/3 | D6/6 | C6/3 A5/3 | G5/3 G5/3 | F5/1 A5/1 D6/1 A5/3',78);back(n,A,strum=2);beat(n,8);hey(n+3,('A3','E4'));hey(n+7)
    def chorus(n,b,end,end3):
        s.mel('acc',n,b1+end,96);s.mel('fid',n,b1+end,88);s.mel('hrn',n,b3+end3,86,oct=-1);s.mel('cho',n,b3+end3,84,oct=-1);back(n,b,strum=2,v=1.03);beat(n,8,1)
    e1,e13=' E5/3 C#5/3',' C#5/3 A4/3';e2,e23=' D5/3 D5/2 R/1',' F5/3 F5/2 R/1'
    chorus(20,B,e1,e13);s.hits('kit',20,1,'x.....',49,1);chorus(28,B2,e2,e23);s.hits('kit',28,1,'x.....',49,1);s.mel('whi',28,'A5/3 F6/3 | E6/3 C6/3 | F6/3 A6/3 | F6/3 D6/3 | C6/3 F6/3 | E6/3 G6/3 | F6/3 E6/3 | D6/3 D6/2 R/1',76)
    n=36;s.mel('fid',n,c1,98,art=.8);back(n,C,strum=1,v=.9);beat(n,8);hey(n+3,('A3','E4'));hey(n+7)
    n=44;s.mel('fid',n,c1,96,art=.8);s.mel('whi',n,c1,88,oct=1,art=.8);s.mel('acc',n,'F5/3 F5/3 | F5/3 F5/3 | D5/3 D5/3 | C#5/3 E5/3 | F5/3 F5/3 | F5/3 D5/3 | D5/3 C#5/3 | F5/3 F5/2 R/1',80);back(n,C,strum=2);beat(n,8,1);hey(n+3,('A3','E4'));hey(n+7)
    # out at sea: whistle over a drone, then everybody back in
    n=52;s.mel('whi',n,'D5/2 E5/1 F5/3 | E5/2 C5/1 G4/3 | D5/2 E5/1 F5/1 G5/1 A5/1 | A5/6 | Bb5/2 A5/1 G5/1 F5/1 D5/1 | A5/2 F5/1 C5/2 F5/1 | E5/1 F5/1 E5/1 D5/1 C5/1 E5/1 | D5/3 C#5/3',92);back(n,A[:7]+['Dm:A7'],strum=1,v=.78,drone=1);s.hits('tai',n,8,'x..o..',45,1,v=.8,d=1.5);s.hits('kit',n,8,'o.oo.o',54,1,v=.6);s.note('bel',n*6,6,midi('D5'),76);s.note('bel',(n+4)*6,6,midi('D5'),70);s.hits('kit',n+7,1,'.oxxXX',41,1,v=.8)
    chorus(60,B,e1,e13);s.hits('kit',60,1,'x.....',49,1);chorus(68,B2,e2,e23);s.hits('kit',68,1,'x.....',49,1);s.mel('whi',68,'A5/3 F6/3 | E6/3 C6/3 | F6/3 A6/3 | F6/3 D6/3 | C6/3 F6/3 | E6/3 G6/3 | F6/3 E6/3 | D6/3 D6/2 R/1',78);[hey(k,('F3','C4')) for k in(60,64)]
    s.leads=['acc','fid','whi'];s.bars=76;return s
