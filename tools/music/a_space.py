# Space Tower: "Zero G Boogie". Synthwave: pumping pads, rubber bass, glittering arps and a lead that sings over the top. All synths made here
from studio import *
from numba import njit
@njit(cache=True)
def svf(x,fc,res):
    y=np.empty_like(x);a=0.;b=0.
    for i in range(len(x)):
        g=np.tan(np.pi*min(fc[i],16000.)/44100.);k=res;a1=1/(1+g*(g+k));v3=x[i]-b;v1=a1*(a+g*v3);v2=b+g*v1;a=2*v1-a;b=2*v2-b;y[i]=v2
    return y
def saw(f,n,ph=0.):
    p=(ph+f*np.arange(n)/SR)%1 if np.isscalar(f) else (ph+np.cumsum(f)/SR)%1
    dt=f/SR if np.isscalar(f) else f/SR;y=2*p-1
    m=p<dt;t=np.where(m,p/dt,0);y-=np.where(m,2*t-t*t-1,0);m=p>1-dt;t=np.where(m,(p-1)/dt,0);y-=np.where(m,t*t+2*t+1,0);return y
def sq(f,n,ph=0.,w=.5):return (saw(f,n,ph)-saw(f,n,(ph+w)%1))*.6
def env(n,a,d,s,r,hold):
    t=np.arange(n)/SR;e=np.where(t<a,t/a,s+(1-s)*np.exp(-(t-a)/d));h=hold;q=np.where(t>h,np.exp(-(t-h)/r),1);return e*q
hz=lambda m:440*2**((m-69)/12)
def song():
    s=Song('space',122,4,seed=61,room=2.0,wet=.2);s.bars=44;L=int((s.bars*4*60/s.bpm+TAIL)*SR);bt=60/s.bpm;rg=np.random.default_rng(7);tr={}
    def put(k,t,x,g=1.,pan=0.):
        z=tr.setdefault(k,np.zeros((L,2)));i=int(t*bt*SR);x=x[:max(0,L-i)];z[i:i+len(x),0]+=x*g*min(1,1-pan);z[i:i+len(x),1]+=x*g*min(1,1+pan)
    def done(k,db,send=.25,lo=0,hi=0):s.extra.append((k,tr[k],dict(db=db,pan=0,send=send,lo=lo,hi=hi)))
    # sidechain: everything ducks for the kick
    kicks=[]
    def kick(b,v=1.):
        n=int(.32*SR);t=np.arange(n)/SR;put('kick',b,np.tanh(1.7*np.sin(2*np.pi*(47*t+ (150/28)*(1-np.exp(-28*t))))*np.exp(-t*9))*v+.25*np.exp(-t*700)*v);kicks.append(b)
    def clap(b,v=1.):
        n=int(.3*SR);t=np.arange(n)/SR;e=sum(np.where(t>=o,np.exp(-(t-o)*r),0) for o,r in((0,220),(.011,220),(.022,26)));x=sosfilt(butter(2,[900,5200],'bp',fs=SR,output='sos'),rg.standard_normal(n))*e;put('clap',b,x*v,1,.05)
    def hat(b,v=1.,op=0):
        n=int((.24 if op else .06)*SR);t=np.arange(n)/SR;x=sosfilt(butter(4,7500,'hp',fs=SR,output='sos'),rg.standard_normal(n))*np.exp(-t*(17 if op else 75));put('hat',b,x*v,1,.22)
    def tom(b,f,v=1.,pan=0):n=int(.4*SR);t=np.arange(n)/SR;put('tom',b,np.sin(2*np.pi*(f*t+(f*.9/16)*(1-np.exp(-16*t))))*np.exp(-t*8)*v,1,pan)
    def bass(b,d,m,v=1.):
        n=int((d*bt+.08)*SR);f=hz(m);x=saw(f,n,.1)*.7+sq(f,n,.4)*.5+np.sin(2*np.pi*f*np.arange(n)/SR)*.9;fc=180+f*2+2100*v*np.exp(-np.arange(n)/SR*13);put('bass',b,svf(x,fc,.62)*env(n,.004,.25,.55,.025,d*bt),v)
    def arp(b,d,m,v=1.,pan=0,op=1.):
        n=int((d*bt+.22)*SR);x=sq(hz(m),n,.2,.28)*.6+saw(hz(m)*1.004,n,.7)*.5;fc=500+op*5200*np.exp(-np.arange(n)/SR*15);e=svf(x,fc,.75)*env(n,.003,.14,.12,.06,d*bt)
        put('arp',b,e,v,pan);put('arpd',b+.75,e,v*.42,-pan*1.2);put('arpd',b+1.5,e,v*.2,pan)
    def pad(b,d,ps,v=1.,c0=900,c1=900):
        n=int((d*bt+.5)*SR);q=np.linspace(0,1,n)
        for side in(-1,1):
            x=np.zeros(n)
            for m in ps:
                for j,dt in enumerate((-.11,-.045,.03,.1)):x+=saw(hz(m+dt*(1+.2*side)),n,rg.random())
            x=svf(x,c0+(c1-c0)*q,.9)*env(n,.14,3,.8,.18,d*bt);z=tr.setdefault('pad',np.zeros((L,2)));i=int(b*bt*SR);x=x[:L-i];z[i:i+len(x),(side+1)//2]+=x*v
    def bellx(b,m,v=1.,pan=0):
        n=int(1.7*SR);t=np.arange(n)/SR;f=hz(m);x=np.sin(2*np.pi*f*t+1.7*np.exp(-t*5)*np.sin(2*np.pi*f*3.5*t))*np.exp(-t*3.2);put('bell',b,x,v,pan);put('bell',b+.75,x,v*.35,-pan)
    def lead(k,bar,txt,v=1.,oct=0,soft=0):
        t=bar*4.;N=[]
        for tok in txt.replace('|',' ').split():
            a,d=tok.split('/');d=float(d)
            if a!='R':N.append((t,d,midi(a)+12*oct))
            t+=d
        assert abs(t/4-round(t/4))<1e-6,(k,bar,t/4)
        prev=None
        for b,d,m in N:
            n=int((d*bt*.96+.16)*SR);tt=np.arange(n)/SR;gl=(prev-m)*np.exp(-tt*42) if prev is not None else 0;vib=.13*np.clip((tt-.22)*4,0,1)*np.sin(2*np.pi*5.6*tt);f=hz(m+gl+vib);prev=m
            x=(sq(f,n,.0,.42)*.7+saw(f*1.005,n,.3)*.45+saw(f*.995,n,.6)*.45) if not soft else (np.sin(2*np.pi*np.cumsum(f)/SR)+.3*sq(f,n))
            fc=np.full(n,1500.)+f*1.6+2600*np.exp(-tt*6);e=svf(x,fc,.7)*env(n,.012,.5,.72,.05,d*bt*.96);put(k,b,e,v);put(k+'d',b+.75,e,v*.3,.5);put(k+'d',b+1.5,e,v*.16,-.5)
    def zap(b,v=.5,up=0):n=int(.35*SR);t=np.arange(n)/SR;f=(300+2600*t/.35) if up else 2600*np.exp(-t*9)+180;put('fx',b,np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7),v,.4 if up else -.4)
    def rise(b,d,v=.5):n=int(d*bt*SR);q=np.linspace(0,1,n);x=svf(rg.standard_normal(n),300+7000*q**2,.5)*q**2;put('fx',b,x,v*.6)
    def crash(b,v=.6):n=int(1.8*SR);t=np.arange(n)/SR;put('fx',b,sosfilt(butter(2,3500,'hp',fs=SR,output='sos'),rg.standard_normal(n))*np.exp(-t*2.6),v*.5)
    A='Fmaj7 G6 Am7 Em7 F G Am C/G'.split();B='Dm7 Em7 Fmaj7 G Dm7 Em7 F G'.split();C='Fmaj7 Fmaj7 Em7 Em7 Dm7 Dm7 F G'.split()
    def groove(bar,ch,bs=1,ar=1.,pd=1.,op=1.):
        for i,c in enumerate(ch):
            b=(bar+i)*4;r,ps,rt=chord(c);l=low(rt,31)
            if bs:
                for t,d,o in((0,.4,0),(.5,.2,12),(.75,.2,0),(1.25,.2,0),(1.5,.4,12),(2,.4,0),(2.5,.2,12),(2.75,.2,0),(3.25,.2,7 if l+7<44 else -5),(3.5,.4,12)):bass(b+t,d,l+o,1. if o!=12 else .72)
            if ar:
                a=voic(c,69)[:4];a=a+[a[0]+12] if len(a)==4 else a+[a[0]+12,a[1]+12]
                for k,x in enumerate((0,2,1,3,2,4,3,1,0,2,1,3,4,3,2,1)):arp(b+k*.25,.2,a[x],(.8 if k%4==0 else .55)*ar,.45*np.sin(k*.8),op)
            if pd:pad(b,4,voic(c,60),pd)
    def beat(bar,n,h=1,fill=1):
        for b in range(bar,bar+n):
            for k in range(4):
                kick(b*4+k)
                if k%2:clap(b*4+k)
                if h:hat(b*4+k+.5,.8,1);hat(b*4+k,.4);hat(b*4+k+.25,.3);hat(b*4+k+.75,.45)
        if fill:
            e=(bar+n)*4
            for k,(f,p) in enumerate(((210,-.5),(210,-.4),(165,0),(165,.1),(120,.4),(120,.5))):tom(e-1.5+k*.25,f,.9,p)
    a1='E5/1.5 C5/.5 A4/1 C5/1 | D5/1.5 B4/.5 G4/2 | C5/1 E5/1 A5/1.5 G5/.5 | E5/2 D5/1 B4/1 | A5/1.5 G5/.5 F5/1 C5/1 | B5/1.5 A5/.5 G5/1 D5/1 | C6/1 B5/.5 A5/.5 E5/1 A5/1 |'
    b1='F5/1 A5/1 C6/1.5 A5/.5 | B5/1.5 G5/.5 E5/2 | A5/1 C6/1 E6/1.5 C6/.5 | D6/1 B5/1 G5/2 | F5/.5 A5/.5 D6/1 C6/1 A5/1 | B5/1 D6/1 E6/1 D6/1 | C6/1.5 A5/.5 F5/1 A5/1 | B5/1 C6/.5 D6/.5 B5/1 G5/1'
    b3='D5/1 F5/1 A5/1.5 F5/.5 | G5/1.5 E5/.5 B4/2 | F5/1 A5/1 C6/1.5 A5/.5 | B5/1 G5/1 D5/2 | D5/.5 F5/.5 A5/1 A5/1 F5/1 | G5/1 B5/1 B5/1 B5/1 | A5/1.5 F5/.5 C5/1 F5/1 | G5/1 G5/.5 G5/.5 D5/1 B4/1'
    # countdown
    groove(0,A[:4],0,.9,.55,.35);rise(8,8,.5);[bellx(k*4,midi('E6')-k*0,.4,.3) for k in range(3)];zap(0,.4);[tom(14+k*.25,170 if k<4 else 120,.5+.06*k,-.4+.1*k) for k in range(8)];[kick(k*2.,.7) for k in range(6)]
    crash(16);groove(4,A);beat(4,8);lead('lead',4,a1+' G5/2 E5/1 D5/1')
    groove(12,A,1,1.,1.,1.25);beat(12,8);lead('lead',12,a1+' G5/1 A5/1 B5/1 D6/1');crash(48,.45)
    for i,x in enumerate('G6 D6 E6 B5 A6 B6 E6 G6'.split()):bellx((12+i)*4+2.5,midi(x),.5,.4 if i%2 else -.4)
    crash(80);groove(20,B,1,1.,1.15,1.4);beat(20,8);lead('lead',20,b1);lead('harm',20,b3,.8);rise(104,8,.45)
    # weightless: the beat falls away and the bells drift
    zap(112,.6);crash(112,.7)
    for i,c in enumerate(C):
        pad((28+i)*4,4,voic(c,60),1.05,500+i*190,500+(i+1)*190);l=low(chord(c)[2],31);bass((28+i)*4,3.4,l+12,.55)
        a=voic(c,76)
        for k,(t,x) in enumerate(((0,0),(1,2),(1.5,3 if len(a)>3 else 1),(3,1))):bellx((28+i)*4+t,a[x],.75 if k==0 else .5,(-.5,.2,.5,-.1)[k])
    lead('soft',28,'E5/3 C5/1 | A5/4 | G5/3 E5/1 | B4/4 | F5/3 E5/1 | D5/2 A5/2 | C6/3 A5/1 | B5/4',1.,0,1)
    for b in range(32,36):kick(b*4,.8);kick(b*4+2,.6);hat(b*4+1,.5,1);hat(b*4+3,.5,1)
    for k in range(16):clap(140+k*.25,.25+.045*k)
    rise(136,8,.7);zap(143,.4,1)
    crash(144);groove(36,B,1,1.,1.15,1.5);beat(36,8,1);lead('lead',36,b1);lead('harm',36,b3,.85)
    for i,x in enumerate('A6 E6 C7 D7 F6 G6 A6 B6'.split()):bellx((36+i)*4+3,midi(x),.45,.4 if i%2 else -.4)
    q=np.ones(L);n=int(.3*SR);d=1-.62*np.exp(-np.arange(n)/SR*11)*np.clip(np.arange(n)/60,0,1)
    for b in set(kicks):
        i=int(b*bt*SR);m=min(n,L-i);q[i:i+m]=np.minimum(q[i:i+m],d[:m])
    for k in('pad','arp','arpd','bass'):tr[k]*=q[:,None]**(.6 if k=='bass' else 1)
    done('kick',2.5,.02);done('clap',-3.5,.3);done('hat',-9,.1);done('tom',-4,.3);done('bass',1,.03);done('arp',-6.5,.3,250);done('arpd',-13,.4,300);done('pad',-4.5,.3,170);done('lead',2.5,.3,200);done('leadd',-10,.4,300);done('harm',-2.5,.3,200);done('harmd',-13,.4,300);done('soft',.5,.5,200);done('softd',-10,.5,300);done('bell',-6,.55);done('fx',-10,.4)
    s.leads=['lead','harm','soft'];return s
