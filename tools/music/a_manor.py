# Haunted Mansion: "Tiptoe Past the Portraits". Plucked strings and bassoon sneak about, then a theremin floats through the wall
from studio import *
def song():
    s=Song('manor',118,4,swing=.62,seed=31,room=2.4,wet=.24,feel=.006)
    s.inst('piz',45,1,-.15,.35);s.inst('bsn',70,-1,.22,.3);s.inst('bass',32,1.5,0,.08);s.inst('harp',6,-6,.38,.3);s.inst('org',19,-8,0,.45,hi=5000);s.inst('cel',8,-1.5,.3,.5);s.inst('mbx',10,-3,-.3,.5);s.inst('xyl',13,-2.5,.42,.3);s.inst('str',44,-8,-.2,.45);s.inst('kit',40,-.5,0,.3,drum=1);s.inst('tub',14,-8,0,.6);s.inst('cla',71,-2,-.35,.35);s.inst('cho',52,-8,0,.6);s.inst('vla',48,-7,.1,.4)
    A='Cm Fm6 G7 Cm Cm Ab7 G7 Cm'.split();B='Fm Fm Cm Cm Fm Dm7b5 G7 G7'.split();C='Eb Bb7 Eb G7 Ab Adim7 Eb/Bb G7'.split()
    a1='C5/.5 R/.5 Eb5/.5 R/.5 G5/.5 F#5/.5 G5/1 | Ab5/.5 R/.5 F5/.5 R/.5 D5/1 R/1 | B4/.5 R/.5 D5/.5 R/.5 F5/.5 E5/.5 F5/1 | Eb5/.5 D5/.5 C5/.5 B4/.5 C5/1 R/1 | C5/.5 R/.5 Eb5/.5 R/.5 G5/.5 F#5/.5 G5/1 | C6/.5 R/.5 Ab5/.5 R/.5 F#5/.5 G5/.5 Ab5/1 | G5/.5 F5/.5 D5/.5 B4/.5 Ab4/.5 G4/.5 B4/1 | C5/1 R/1 C5/.5 R/1.5'
    def sneak(bar,ch,v=1):
        for i,c in enumerate(ch):
            b=(bar+i)*4;r,ps,bs=chord(c);lo=low(bs,36);nx=low(chord(ch[(i+1)%len(ch)])[2],36);five=low(ps[2],31)
            for k,p in enumerate((lo,five,lo,nx+(1 if nx<=lo else -1))):s.note('bass',b+k,.55,p,(92,78,86,74)[k]*v)
            for k in(1,3):
                for p in voic(c,58)[:4]:s.note('piz',b+k,.35,p,62*v)
    def snaps(bar,n,v=1,ride=1):
        for b in range(bar,bar+n):
            s.hits('kit',b,1,'.x.x',39,1,v=.62*v);s.hits('kit',b,1,'x.o.',36,1,v=.8*v)
            if ride:s.hits('kit',b,1,'o.oo o.oo'.replace(' ',''),42,.5,v=.7*v)
            s.hits('kit',b,1,'o.......' if b%2 else '......o.',77,.5,v=.8)
    def theremin(bar,txt,db=-1.5):
        # one gliding, wobbling voice, made from scratch
        L=int((s.bars*4*60/s.bpm+TAIL)*SR);f=np.zeros(L);g=np.zeros(L);t=bar*4.
        for tok in txt.replace('|',' ').split():
            n,d=tok.split('/');d=float(d);a,z=int(s.secs(t)*SR),int(s.secs(t+d)*SR)
            if n!='R':f[a:z]=np.log2(440*2**((midi(n)-69)/12));g[a:z]=1
            t+=d
        i=np.where(g>0)[0];f[:i[0]]=f[i[0]]-.12
        idx=np.where(g>0,np.arange(L),0);np.maximum.accumulate(idx,out=idx);f=np.where(np.arange(L)>=i[0],f[idx],f)
        k=np.hanning(int(.17*SR));k/=k.sum();f=fftconvolve(np.pad(f,(len(k),len(k)),mode='edge'),k,'same')[len(k):-len(k)];k=np.hanning(int(.12*SR));k/=k.sum();g=fftconvolve(g,k,'same')
        q=np.arange(L)/SR;w=1+.35*np.sin(2*np.pi*.31*q);f=f+(.24/12)*w*np.sin(2*np.pi*5.7*q);ph=2*np.pi*np.cumsum(2**f)/SR;x=(np.sin(ph)+.28*np.sin(2*ph)+.09*np.sin(3*ph)+.03*np.sin(4*ph))*g*(1+.12*np.sin(2*np.pi*5.7*q+1))
        s.extra.append(('ther%d'%bar,np.stack([x,x],1),dict(db=db,pan=0.05,send=.55,lo=0,hi=6500)))
    s.leads=['piz','bsn','mbx','cel','cla','xyl','ther20'];s.bars=44
    # the clock strikes, the door creaks open
    s.note('tub',0,4,midi('C4'),92);s.note('tub',4,4,midi('C4'),84);s.note('tub',8,4,midi('Ab3'),88)
    for t,c in((0,'Cm'),(8,'Ab7'),(12,'G7')):
        for p in voic(c,55):s.note('str',t,7.6 if t==0 else 3.8,p,70);s.note('org',t,7.6 if t==0 else 3.8,p,58)
    s.mel('mbx',0,'R/4 | G5/.5 F#5/.5 G5/.5 C6/.5 Eb6/1 D6/1 | C6/.5 B5/.5 C6/.5 Ab5/.5 F#5/1 G5/1 | F5/.5 D5/.5 B4/.5 D5/.5 G4/1 R/1',84);s.hits('kit',0,4,'x.x.x.x.',76,.5,v=.7);s.hits('kit',0,4,'.x.x.x.x',77,.5,v=.6);s.mel('bass',2,'Ab2/1 R/1 Ab2/1 R/1 | G2/1 R/1 G2/.5 A2/.5 B2/1',84)
    n=4;s.mel('piz',n,a1,98,art=.6);s.mel('bsn',n,a1,82,oct=-2,art=.5);sneak(n,A);snaps(n,8,.9)
    n=12;s.mel('piz',n,a1,98,art=.6);s.mel('cla',n,a1,84,oct=-1,art=.5);s.mel('xyl',n,'R/3 G6/.5 Eb6/.5 | R/3 D6/.5 C6/.5 | R/3 F6/.5 D6/.5 | R/2 C6/.5 G5/.5 C6/1 | R/3 G6/.5 Eb6/.5 | R/3 C6/.5 Ab5/.5 | R/2 D6/.5 B5/.5 G5/1 | C6/.5 G5/.5 Eb5/.5 G5/.5 C6/1 R/1',88);s.mel('cel',n,a1,66,oct=0);sneak(n,A);snaps(n,8)
    n=20;theremin(n,'C6/3 Ab5/1 | F5/2 Ab5/2 | G5/3 Eb5/1 | C5/3 D5/.5 Eb5/.5 | F5/1 Ab5/1 C6/1 Db6/1 | C6/1 Ab5/1 F5/2 | G5/1 Ab5/1 G5/1 F5/1 | D5/2 B4/2')
    for i,c in enumerate(B):
        for p in voic(c,58):s.note('org',(n+i)*4,3.9,p,66);s.note('vla',(n+i)*4,3.9,p,64)
        for p in voic(c,64)[:3]:s.note('cho',(n+i)*4,3.9,p,58)
        a=voic(c,67)[:3];a=a+[a[0]+12]
        for k,x in enumerate((0,1,2,3,2,1,2,1)):s.note('harp',(n+i)*4+k*.5,.45,a[x],72 if k%4==0 else 58)
        r,ps,bs=chord(c);s.note('bass',(n+i)*4,1.8,low(bs,36),88);s.note('bass',(n+i)*4+2,1.8,low(ps[2],31),78)
    snaps(n,8,.75,0);s.note('tub',n*4,4,midi('F3')+12,70);s.hits('kit',n+7,1,'....oxxX',41,.5,v=.7)
    n=28;c1='G5/1 Bb5/.5 Bb5/.5 Eb6/1 D6/1 | C6/.5 D6/.5 C6/.5 Ab5/.5 F5/2 | G5/1 Bb5/.5 Bb5/.5 Eb6/1 F6/1 | D6/.5 Eb6/.5 D6/.5 B5/.5 G5/2 | C6/1 Eb6/1 C6/1 Ab5/1 | C6/1 Eb6/1 C6/1 A5/1 | Bb5/1 G5/.5 Bb5/.5 Eb6/1 G6/1 | F6/.5 D6/.5 B5/.5 Ab5/.5 G5/.5 F#5/.5 F5/.5 D5/.5'
    s.mel('mbx',n,c1,94);s.mel('cel',n,c1,84);s.mel('piz',n+4,'Ab4/1 C5/1 Ab4/1 Eb4/1 | A4/1 C5/1 A4/1 F#4/1 | G4/1 Eb4/1 G4/1 Bb4/1 | B4/.5 G4/.5 D4/.5 F4/.5 G4/1 R/1',84,art=.6);s.mel('bsn',n,'Eb3/.5 R/.5 G3/.5 R/.5 Bb3/1 G3/1 | F3/.5 R/.5 Ab3/.5 R/.5 D3/1 Bb2/1 | Eb3/.5 R/.5 G3/.5 R/.5 Bb3/1 Ab3/1 | G3/.5 F3/.5 D3/.5 B2/.5 G2/1 R/1 | Ab3/.5 R/.5 Eb3/.5 R/.5 C3/1 Eb3/1 | A3/.5 R/.5 Eb3/.5 R/.5 C3/1 Eb3/1 | Bb3/.5 R/.5 G3/.5 R/.5 Eb3/1 G3/1 | G3/.5 F3/.5 D3/.5 B2/.5 G2/1 R/1',84,art=.55);sneak(n,C,.85);snaps(n,8,.8)
    n=36;s.mel('piz',n,a1,100,art=.6);s.mel('bsn',n,a1,86,oct=-2,art=.5);s.mel('cla',n,a1,80,oct=-1,art=.5);s.mel('harp',n,a1,74,art=.6);s.mel('xyl',n,'R/3 G6/.5 Eb6/.5 | R/3 D6/.5 C6/.5 | R/3 F6/.5 D6/.5 | R/2 C6/.5 G5/.5 C6/1 | R/3 G6/.5 Eb6/.5 | R/3 C6/.5 Ab5/.5 | R/2 D6/.5 B5/.5 G5/1 | C6/1 R/1 C6/.5 R/1.5',88);sneak(n,A,1.05);snaps(n,8,1.05);theremin(n,'Eb6/3 C6/1 | D6/2 C6/1 Ab5/1 | B5/3 D6/1 | C6/2 G5/2 | Eb6/3 C6/1 | Eb6/2 F#6/2 | F6/1 D6/1 B5/1 D6/1 | C6/2 R/2',-7)
    return s
