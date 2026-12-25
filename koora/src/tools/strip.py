import sys
from PIL import Image
f=sys.argv[3:];c=int(sys.argv[2]);ims=[Image.open(x) for x in f];w=230;W=Image.new('RGB',(w*c,w*((len(f)+c-1)//c)))
for i,m in enumerate(ims):W.paste(m.resize((w,w)),(i%c*w,i//c*w))
W.save(sys.argv[1],quality=88)
