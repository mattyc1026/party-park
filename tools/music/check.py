import sys,importlib,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from studio import *
NM='C C# D Eb E F F# G Ab A Bb B'.split()
for n in sys.argv[1:]:
    s=importlib.import_module(n).song();bad=[];S=.25
    N=[(t,d,p,k,v) for k,x in s.T.items() if not x['drum'] and k not in('tai',) for t,d,p,v in x['N']]
    end=max(t+d for t,d,*_ in N);b=0.
    while b<end:
        on=[x for x in N if x[0]-1e-6<=b+.12<x[0]+x[1] and x[1]>=.4]
        for i,x in enumerate(on):
            for y in on[i+1:]:
                q=abs(x[2]-y[2])
                if q%12==1 and (q<14 or max(x[4],y[4])>84) and (b%1==0) and min(x[1],y[1])>=.45:bad.append((int(b//s.bar),b%s.bar,x[3]+' '+NM[x[2]%12]+str(x[2]//12-1),y[3]+' '+NM[y[2]%12]+str(y[2]//12-1)))
        b+=S
    print(n,'clashes on the beat:',len(bad));seen=set()
    for q in bad:
        k=(q[0],q[1],q[2].split()[1][:-1],q[3].split()[1][:-1])
        if k not in seen:seen.add(k);print('  bar',q[0],'beat',q[1],q[2],'against',q[3])
