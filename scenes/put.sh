# The newest pictures and films of the sample into public/i/.
"${AMETONE_PYTHON:-python3}" - <<'P'
from PIL import Image
import os
S=os.environ['SAMPLE']+'/'; O=S+'out/'; I='../public/i/'
def put(src,dst,w,crop=None,q=84):
    if not os.path.exists(src): return print('not there:',src)
    i=Image.open(src).convert('RGB'); i=i.crop(crop) if crop else i; w=min(w,i.width); i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(I+dst+'.webp',quality=q,method=6)
for n in 'aurora forest coast harbour cover minimal'.split(): put(O+f'd-{n}.png','d-'+n,1600); put(O+f'm-{n}.png','m-'+n,560)
for n in range(10): put(O+f'l-{n}.png',f'l-{n}',1600); put(O+f'ml-{n}.png',f'ml-{n}',560)
for n in ('player','share'): put(O+f'm-{n}.png','m-'+n,600)
for n in ('solid','frosted','tint','clear'): put(O+f's-{n}.png','s-'+n,1000,(1230,130,2530,1190))
for n in ('zt-off','zt-adaptive','zs-adaptive','zs-both'): put(O+n+'.png',n,1500)
put(O+'fx.png','fx',912); put(O+'search.png','search',1500); put(O+'p-search.png','p-search',800)
P
for n in d-aurora d-cover m-aurora m-study; do [ -f "$SAMPLE/out/$n.mp4" ] || continue; cp "$SAMPLE/out/$n.mp4" "../public/i/$n-loop.mp4"; cp "$SAMPLE/out/$n.av1.mp4" "../public/i/$n-loop.av1.mp4"; ffmpeg -v error -y -i "$SAMPLE/out/$n.av1.mp4" -frames:v 1 -c:v libwebp -quality 84 "../public/i/$n-loop.webp"; done
# Covers and Details shows the start of the film of Import.
CUT="-t 7.6 -an -vf fps=30,scale=1280:-2:flags=lanczos"; ffmpeg -v error -y -i ../public/i/import.av1.mp4 $CUT -c:v libsvtav1 -crf 32 -preset 4 -movflags +faststart ../public/i/details.av1.mp4; ffmpeg -v error -y -i ../public/i/import.av1.mp4 $CUT -pix_fmt yuv420p -c:v libx264 -crf 23 -preset slow -movflags +faststart ../public/i/details.mp4; ffmpeg -v error -y -i ../public/i/details.av1.mp4 -frames:v 1 -c:v libwebp -quality 84 ../public/i/details.webp
for n in library import study stats settings; do for k in "" p-; do [ -f "$SAMPLE/$k$n.mp4" ] || continue; cp "$SAMPLE/$k$n.mp4" "$SAMPLE/$k$n.av1.mp4" ../public/i/; ffmpeg -v error -y -i "$SAMPLE/$k$n.av1.mp4" -frames:v 1 -c:v libwebp -quality 84 "../public/i/$k$n.webp"; done; done
