import sys,importlib,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from studio import *
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../p/')
for n in sys.argv[1:]:
    m=importlib.import_module(n);s=m.song();y=s.render();save(s,y,O+'music_'+s.name+'.mp3');np.save(TMP+s.name+'.npy',y.astype(np.float32))
