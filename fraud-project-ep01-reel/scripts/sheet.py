import glob, sys
from PIL import Image
L=sorted(glob.glob(sys.argv[1]+'/*.png')); n=5; I=[Image.open(p).convert('RGB').resize((400,711)) for p in L]; S=Image.new('RGB',(n*404,((len(I)+n-1)//n)*715))
for i,m in enumerate(I): S.paste(m,(i%n*404,i//n*715))
S.save('out/sheet.png')
