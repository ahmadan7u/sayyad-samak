import sys; from PIL import Image
k=sys.argv[1].split(','); c=int(sys.argv[2]) if len(sys.argv)>2 else 2; a=[Image.open('/home/user/hayat/shots/'+x+'.jpg') for x in k]; w,h=a[0].size; r=(len(k)+c-1)//c; im=Image.new('RGB',(w*c,h*r))
for i,q in enumerate(a): im.paste(q,((i%c)*w,(i//c)*h))
im.save('/home/user/hayat/shots/m.jpg',quality=88)
