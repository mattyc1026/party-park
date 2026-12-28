# A little studio: notes in, a finished loop out. Instruments are FluidR3 GM (MIT license), mixed here with room, balance and glue
import re,subprocess,os,random,numpy as np,mido
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.io import wavfile
SR=44100;SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';TMP='/tmp/mus/';TAIL=5.0
PC=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
def pc(s):return (PC[s[0]]+s.count('#')-s[1:].count('b'))%12
def midi(s):m=re.match(r'([A-G][#b]*)(-?\d)$',s);return PC[m[1][0]]+m[1].count('#')-m[1][1:].count('b')+12*(int(m[2])+1)
Q={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'maj7':(0,4,7,11),'6':(0,4,7,9),'m6':(0,3,7,9),'dim7':(0,3,6,9),'m7b5':(0,3,6,10),'sus4':(0,5,7),'9':(0,4,10,14),'add9':(0,4,7,14)}
def chord(c):
    b=None
    if '/' in c:c,b=c.split('/')
    m=re.match(r'([A-G][#b]?)(.*)$',c);r=pc(m[1]);return r,[(r+i)%12 for i in Q[m[2]]],pc(b) if b else r
def voic(c,mid=60,n=None):
    ps=chord(c)[1];v=sorted(min((p+12*o for o in range(11)),key=lambda x:abs(x-mid-.1)) for p in ps);return v[:n] if n else v
def low(p,lo):return lo+(p-lo)%12
class Song:
    def __init__(s,name,bpm,bar,swing=.5,seed=1,room=1.6,wet=.2,feel=.006):s.name,s.bpm,s.bar,s.sw,s.room,s.wet,s.feel=name,bpm,bar,swing,room,wet,feel;s.T={};s.trim=.3;s.air=.8;s.leads=[];s.rng=random.Random(seed);s.bars=0;s.extra=[]
    def inst(s,n,prog,db=0,pan=0,send=.25,lo=0,hi=0,drum=0,cents=0):s.T[n]=dict(cents=cents,prog=prog,db=db,pan=pan,send=send,lo=lo,hi=hi,drum=drum,N=[]);return n
    def note(s,tr,t,d,p,v):s.T[tr]['N'].append((t,d,p,max(1,min(127,int(v)))))
    def mel(s,tr,bar,txt,v=92,oct=0,art=.92,accent=8,third=None):
        t=bar*s.bar
        for tok in txt.replace('|',' ').split():
            n,d=tok.split('/');d=float(d)
            if n!='R':
                for x in n.split('+'):
                    vv=v+(accent if (t%s.bar)<1e-6 else accent*.4 if t%1<1e-6 else -accent*.4)+s.rng.uniform(-3,3)
                    for q in(tr if isinstance(tr,(list,tuple)) else [tr]):s.note(q,t,d*art,midi(x)+12*oct,vv)
            t+=d
        e=t/s.bar;assert abs(e-round(e))<1e-6,(s.name,tr,bar,'does not fill its bars',e)
        return int(round(e))
    # a hit pattern over each bar: X loud, x normal, o soft, . rest. step in beats
    def hits(s,tr,bar,n,pat,p,step=.5,v=1,d=.2):
        k={'X':112,'x':88,'o':56,',':34}
        for b in range(n):
            q=pat.replace(' ','');
            for i,c in enumerate(q):
                if c in k:s.note(tr,(bar+b)*s.bar+i*step,d,p,k[c]*v+s.rng.uniform(-4,4))
    def secs(s,b):
        f=b%1;i=b-f
        if s.sw!=.5:f=f*2*s.sw if f<.5 else s.sw+(f-.5)*2*(1-s.sw)
        return (i+f)*60/s.bpm
    def stem(s,n):
        t=s.T[n];L=s.bars*s.bar*60/s.bpm;m=mido.MidiFile(ticks_per_beat=960);k=mido.MidiTrack();m.tracks.append(k);ch=9 if t['drum'] else 0;k.append(mido.MetaMessage('set_tempo',tempo=500000));k.append(mido.Message('program_change',channel=ch,program=t['prog']));k.append(mido.Message('pitchwheel',channel=ch,pitch=int(t['cents']*8192/200)));E=[]
        rg=random.Random(n)
        for b,d,p,v in t['N']:
            a=s.secs(b)+rg.gauss(0,s.feel*(.5 if t['drum'] else 1));z=s.secs(b+d);a=max(0,a);z=max(a+.03,z);E+=[(a,1,p,v),(z,0,p,0)]
        E.sort(key=lambda e:(e[0],e[1]));last=0
        for a,on,p,v in E:
            q=int(round(a*1920));k.append(mido.Message('note_on' if on else 'note_off',channel=ch,note=p,velocity=v,time=q-last));last=q
        end=int((L+TAIL)*1920);k.append(mido.Message('control_change',channel=ch,control=1,value=0,time=max(0,end-last)));f=f'{TMP}{s.name}_{n}';m.save(f+'.mid')
        subprocess.run(['fluidsynth','-ni','-q','-R','0','-C','0','-g','.6','-r',str(SR),'-O','s24','-T','wav','-F',f+'.wav',SF,f+'.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        r=subprocess.run(['ffmpeg','-v','error','-i',f+'.wav','-f','f32le','-ac','2','-'],capture_output=True).stdout;os.remove(f+'.wav')
        return np.frombuffer(r,np.float32).reshape(-1,2).copy()
    def render(s,lufs=-17):
        L=int(round(s.bars*s.bar*60/s.bpm*SR));n=L+int(TAIL*SR);dry=np.zeros((n,2));send=np.zeros((n,2));s.lv={}
        parts=[(k,s.stem(k),t) for k,t in s.T.items() if t['N']]+[(k,a,t) for k,a,t in s.extra]
        for k,a,t in parts:
            a=a[:n];a=np.vstack([a,np.zeros((n-len(a),2))]) if len(a)<n else a
            if t['lo']:a=sosfilt(butter(2,t['lo'],'hp',fs=SR,output='sos'),a,axis=0)
            if t['hi']:a=sosfilt(butter(2,t['hi'],'lp',fs=SR,output='sos'),a,axis=0)
            g=10**((t['db']-20)/20)/(active(a)+1e-9);p=t['pan'];a=a*g*np.array([min(1,1-p),min(1,1+p)]);dry+=a;send+=a*t['send'];s.lv[k]=a
        rg=np.random.default_rng(5);m=int(s.room*SR);e=np.exp(-6.9*np.arange(m)/m)[:,None];ir=rg.standard_normal((m,2))*e;ir=sosfilt(butter(1,[250,5200],'bp',fs=SR,output='sos'),ir,axis=0);ir[:200]*=np.linspace(0,1,200)[:,None];ir/=np.sqrt((ir**2).sum(0)).mean()
        pre=int(.018*SR);wet=np.stack([fftconvolve(send[:,c],ir[:,c])[:n-pre] for c in(0,1)],1);dry[pre:]+=wet*s.wet*4
        y=dry[:L].copy();y[:n-L]+=dry[L:]                       # the ringing end lands on the start, so the loop has no seam
        y=np.vstack([y,y,y]);y=sosfilt(butter(2,42,'hp',fs=SR,output='sos'),y,axis=0);y=y-s.trim*sosfilt(butter(1,130,'lp',fs=SR,output='sos'),y,axis=0)+s.air*sosfilt(butter(1,4200,'hp',fs=SR,output='sos'),y,axis=0)
        y*=10**(-17/20)/active(y);env=np.maximum(np.abs(y).max(1),1e-6);w=int(.004*SR);env=block(env,w);gr=np.where(env>.22,(env/.22)**-.38,1.);y=y*smooth(gr,w)[:,None]
        y*=10**(lufs/20)/active(y);y=np.tanh(y*1.05)/1.05;y=y[L:2*L];pk=np.abs(y).max()
        if pk>.92:y*=.92/pk
        if s.leads:
            bp=butter(2,[350,6000],'bp',fs=SR,output='sos');A=sosfilt(bp,sum(s.lv[k] for k in s.leads),axis=0);R=sosfilt(bp,sum(a for k,a in s.lv.items() if k not in s.leads),axis=0);w=SR;q=min(len(A),L)//w
            a=(A[:q*w]**2).reshape(q,-1).mean(1);b=(R[:q*w]**2).reshape(q,-1).mean(1);m=a>a.max()*.03;print('  melody over backing on a phone speaker, dB:',np.round(np.percentile(10*np.log10(a[m]/b[m]),[10,50,90]),1))
        s.L=L;return y
def kw(a):return sosfilt(butter(1,1400,'hp',fs=SR,output='sos'),a,axis=0)*.75+sosfilt(butter(2,70,'hp',fs=SR,output='sos'),a,axis=0)*.75
def active(a):
    k=kw(a);w=SR//5;m=(k[:len(k)//w*w]**2).reshape(-1,w,2).mean((1,2));top=m.max();m=m[m>top*.01];return float(np.sqrt(m.mean())) if len(m) else 1.
def block(x,w):
    n=-(-len(x)//w)*w;return np.repeat(np.pad(x,(0,n-len(x))).reshape(-1,w).max(1),w)[:len(x)]
def smooth(g,w):
    q=g[::w].copy();o=np.empty_like(q);v=1.
    for i,x in enumerate(q):v=x+(v-x)*(.35 if x<v else .965);o[i]=v
    return np.interp(np.arange(len(g)),np.arange(len(q))*w,o)
PAD=.3
def save(s,y,out,kbps=112):
    p=int(PAD*SR);z=np.vstack([y[-p:],y,y[:p]]);f=TMP+s.name+'.wav';wavfile.write(f,SR,(z*32767).astype(np.int16))
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-c:a','libmp3lame','-b:a',f'{kbps}k','-map_metadata','-1','-write_xing','1',out],check=True);print(s.name,'%.2fs loop'%(s.L/SR),os.path.getsize(out)//1024,'KB','peak %.2f'%np.abs(y).max(),'rms %.3f'%np.sqrt((y**2).mean()),flush=True)
