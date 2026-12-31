# The newest pictures and films of the sample into public/i/.
"${AMETONE_PYTHON:-python3}" - <<'P'
from PIL import Image
import os
S=os.environ['SAMPLE']+'/'; O=S+'out/'; I='../public/i/'
def put(src,dst,w,crop=None,q=84):
    if not os.path.exists(src): return print('not there:',src)
    i=Image.open(src).convert('RGB'); i=i.crop(crop) if crop else i; w=min(w,i.width); i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(I+dst+'.webp',quality=q,method=6)
for n in 'aurora forest coast harbour cover minimal'.split(): put(O+f'd-{n}.png','d-'+n,1600); put(O+f'm-{n}.png','m-'+n,560)
for n in ('player','study','share'): put(O+f'm-{n}.png','m-'+n,600)
for n in ('solid','frosted','tint','clear'): put(O+f's-{n}.png','s-'+n,1000,(1230,130,2530,1190))
for n in ('zt-off','zt-adaptive','zs-adaptive','zs-both'): put(O+n+'.png',n,1500)
put(O+'fx.png','fx',912); put(S+'moon.jpg','moon',320)
P
for n in library import study stats settings; do for k in "" p-; do [ -f "$SAMPLE/$k$n.mp4" ] || continue; cp "$SAMPLE/$k$n.mp4" "$SAMPLE/$k$n.av1.mp4" ../public/i/; ffmpeg -v error -y -i "$SAMPLE/$k$n.av1.mp4" -frames:v 1 -c:v libwebp -quality 84 "../public/i/$k$n.webp"; done; done
