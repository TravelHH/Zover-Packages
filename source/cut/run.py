import glob,os,json
from rembg import remove,new_session
from PIL import Image
import numpy as np
s=new_session('isnet-general-use')
out='/home/claude/cut/m';os.makedirs(out,exist_ok=True)
for f in sorted(glob.glob('/home/claude/studio/dist/img/*/*.jpg')):
    c=f.split('/')[-2];n=os.path.basename(f)[:-4];o=f'{out}/{c}_{n}.png'
    if os.path.exists(o):continue
    im=Image.open(f).convert('RGB')
    remove(im,session=s,only_mask=True).save(o)
    print(o,flush=True)
