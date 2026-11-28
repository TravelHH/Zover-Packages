import glob,os,json,colorsys
import numpy as np, cv2
from PIL import Image, ImageFilter
M={}
for mf in sorted(glob.glob('/home/claude/cut/m/*.png')):
    b=os.path.basename(mf)[:-4]; c,n=b.rsplit('_',1)
    src=f'/home/claude/studio/dist/img/{c}/{n}.jpg'
    im=Image.open(src).convert('RGB'); m=np.array(Image.open(mf).convert('L'))
    W,H=im.size
    # palette: deep tone from whole image
    a=np.array(im.resize((80,int(80*H/W)))).reshape(-1,3).astype(np.float32)
    _,lab,cen=cv2.kmeans(a,5,None,(cv2.TERM_CRITERIA_EPS+cv2.TERM_CRITERIA_MAX_ITER,20,1),3,cv2.KMEANS_PP_CENTERS)
    cnt=np.bincount(lab.flatten(),minlength=5)
    best=None
    for i in np.argsort(-cnt):
        r,g,bb=cen[i]/255; h,l,s=colorsys.rgb_to_hls(r,g,bb)
        sc=cnt[i]*(0.3+s)
        if best is None or sc>best[0]: best=(sc,h,s)
    _,h,s=best; s=max(0.35,min(s,0.6))
    deep='#%02x%02x%02x'%tuple(int(x*255) for x in colorsys.hls_to_rgb(h,0.14,s))
    deep2='#%02x%02x%02x'%tuple(int(x*255) for x in colorsys.hls_to_rgb(h,0.22,s))
    e={'deep':deep,'deep2':deep2,'w':W,'h':H}
    bw=(m>127).astype(np.uint8)
    k,cc,st,_=cv2.connectedComponentsWithStats(bw)
    if k>1:
        big=1+np.argmax(st[1:,4]); keep=np.zeros_like(bw)
        for j in range(1,k):
            if st[j,4]>=0.15*st[big,4]: keep|=(cc==j).astype(np.uint8)
        ys,xs=np.where(keep>0); area=keep.sum()/(W*H)
        x0,x1,y0,y1=xs.min()/W,xs.max()/W,ys.min()/H,ys.max()/H
        ok= 0.02<area<0.5 and y0<0.55 and (y1-y0)>0.25 and (x1-x0)<0.8
        e.update(bb=[round(x0,3),round(y0,3),round(x1,3),round(y1,3)],area=round(float(area),3),ok=bool(ok))
        if ok:
            mm=np.where(cv2.dilate(keep,np.ones((3,3)))>0,m,0)
            alpha=Image.fromarray(mm.astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
            rgba=im.copy(); rgba.putalpha(alpha)
            rgba.save(f'/home/claude/studio/dist/img/{c}/{n}.cut.webp','WEBP',quality=82,method=6)
    if e.get('ok'):
        g=cv2.resize((keep*255).astype(np.float32),(32,24),interpolation=cv2.INTER_AREA)/255
        e['g']=''.join(str(min(9,int(round(v*9)))) for v in g.flatten())
    M[f'{c}/{n}']=e
json.dump(M,open('/home/claude/cut/meta.json','w'))
print(len(M),sum(1 for v in M.values() if v.get('ok')))
