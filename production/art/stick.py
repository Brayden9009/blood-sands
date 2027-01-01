import sys; sys.path.insert(0,'/tmp/claude-0/s/037886986156/scratchpad/prod')
from mocap import *; from PIL import Image,ImageDraw
CH=[['root','lowerback','upperback','thorax','lowerneck','head','head_end'],['root','lfemur','ltibia','lfoot','ltoes'],['root','rfemur','rtibia','rfoot','rtoes'],['thorax','lhumerus','lradius','lwrist','lfingers_end'],['thorax','rhumerus','rradius','rwrist','rfingers_end']]
CO=[(255,255,255),(90,160,255),(255,120,90),(90,160,255),(255,120,90)]
def sheet(name,t0,t1,n,cols=12,w=110,h=130):
    s=Src(name+'.glb'); t1=min(t1,(s.n-1)/30); R=(n+cols-1)//cols; im=Image.new('RGB',(cols*w,R*h+14)); d=ImageDraw.Draw(im); v=np.linalg.norm(np.diff(s.P['rwrist']-s.P['root'],axis=0),axis=1)*30
    d.text((2,1),f'{name} {s.n/30:.1f}s',fill=(255,255,0))
    for k in range(n):
        t=t0+(t1-t0)*k/max(1,n-1); f=min(s.n-1,int(t*30)); o=s.P['root'][f]; cx,cy=(k%cols)*w+w/2,14+(k//cols)*h+h-12
        for c,co in zip(CH,CO):
            p=[(cx+((s.P[b][f][0]-o[0])*.8+(s.P[b][f][2]-o[2])*.6)*58,cy-s.P[b][f][1]*58) for b in c]; d.line(p,fill=co,width=2)
        d.text((cx-w/2+3,cy-h+14),f'{t:.1f} v{v[max(0,f-1)]:.0f}',fill=(150,150,150))
    return im
def go(out,specs):
    I=[sheet(*a) for a in specs]; o=Image.new('RGB',(max(i.width for i in I),sum(i.height for i in I))); y=0
    for i in I:o.paste(i,(0,y)); y+=i.height
    o.save(out)
if __name__=='__main__':
    go('m1.png',[('02_07-swordplay',0,18.7,48),('02_08-swordplay',0,12.5,36),('02_09-swordplay',0,8.6,24)])
    go('m2.png',[('104_41-zombiewalk',0,6,12),('120_22-zombie',0,11,24),('105_16-limp',2,5,12),('90_16-fall-on-face',0,6,24),('90_18-rugpullfall',0,3.3,12),('127_24-run-dive-over-roll-run',0,2.8,24),('35_22-run-jog',0,1.4,12),('140_07-idle',0,10,12),('02_05-punch-strike',0,15,24)])
