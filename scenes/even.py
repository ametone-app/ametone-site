# Study sliding up: where its upper edge is in each 1/60 s picture, and how far it moved since the last.
import subprocess,numpy as np,sys
f,a,d=sys.argv[1:4]
raw=subprocess.run(['ffmpeg','-v','error','-ss',a,'-t',d,'-i',f,'-vf','format=gray','-f','rawvideo','-'],capture_output=True).stdout
v=np.frombuffer(raw,np.uint8).reshape(-1,1200,1920).astype(int); last=v[-1]
out=[]
for im in v:
    best=min(range(0,1201,2),key=lambda y:(np.abs(im[y:,100:1200:40]-last[:1200-y,100:1200:40]).mean() if y<1140 else 60)+(0))
    out.append(best)
print(out); print('steps',np.diff(out).tolist())
