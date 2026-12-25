import sys
from PIL import Image
f=sys.argv[2:];ims=[Image.open(x) for x in f];w,h=ims[0].size;c=2;W=Image.new('RGB',(w*c,h*((len(f)+1)//c)))
for i,m in enumerate(ims):W.paste(m,(i%c*w,i//c*h))
W.thumbnail((1900,2400));W.save(sys.argv[1],quality=88)
