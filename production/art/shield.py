from PIL import Image,ImageDraw,ImageFilter
import math
W,Hh=704,1024; im=Image.new('RGB',(W*2,Hh*2),(118,14,10)); d=ImageDraw.Draw(im); G=(206,150,52); w,h=W*2,Hh*2
d.rectangle((50,50,w-50,h-50),outline=G,width=16); d.rectangle((84,84,w-84,h-84),outline=(60,8,6),width=8)
cx,cy=w/2,h/2
for sx in(-1,1):
    for sy in(-1,1):
        for k in range(7): # eagle wings
            a=math.radians(18+k*9); L=560-26*k; r0=150
            p=[]
            for t in range(13):
                q=t/12; bend=.28*q*q; rr=r0+L*q; aa=a+bend; wd=(30*math.sin(math.pi*min(1,q*1.05))**.6+3); p.append((rr*math.cos(aa),rr*math.sin(aa),wd,aa))
            poly=[(cx+sx*(x-w_*math.sin(t)),cy+sy*(y*1.25+w_*math.cos(t))) for x,y,w_,t in p]+[(cx+sx*(x+w_*math.sin(t)),cy+sy*(y*1.25-w_*math.cos(t))) for x,y,w_,t in reversed(p)]
            d.polygon(poly,fill=G,outline=(90,45,12))
for sy in(-1,1): # lightning
    p=[(0,200),(70,470),(20,455),(85,760),(0,560),(0,560)]; q=[(cx+x,cy+sy*y) for x,y in p]+[(cx-x,cy+sy*y) for x,y in reversed(p)]; d.polygon(q,fill=(226,178,80),outline=(90,45,12))
d.ellipse((cx-175,cy-175,cx+175,cy+175),outline=G,width=18)
im.resize((W,Hh),Image.LANCZOS).save('/tmp/claude-0/s/037886986156/scratchpad/prod/shield.png')
