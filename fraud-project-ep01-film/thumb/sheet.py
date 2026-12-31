"""Contact sheet: each thumbnail large, then at real YouTube phone / sidebar sizes."""
import sys
from PIL import Image
I=[Image.open(f"out/thumb_{x}.png").convert("RGB") for x in sys.argv[1:]]; S=Image.new("RGB",(1240,len(I)*470),(15,15,15))
for i,m in enumerate(I): S.paste(m.resize((820,461),1),(0,i*470)); S.paste(m.resize((336,189),1),(850,i*470+10)); S.paste(m.resize((168,94),1),(850,i*470+230))
S.save("out/thumbs.png")
