import sys
from PIL import Image
out,*n=sys.argv[1:]; ims=[Image.open(f'/home/user/nafas/shots/{x}.jpg') for x in n]; w,h=ims[0].size; r=(len(ims)+1)//2
o=Image.new('RGB',(w*2,h*r)); [o.paste(m,((i%2)*w,(i//2)*h)) for i,m in enumerate(ims)]; o.save(f'/home/user/nafas/shots/{out}.jpg',quality=88)
