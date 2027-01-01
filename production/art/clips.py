import sys; sys.path.insert(0,'/tmp/claude-0/s/037886986156/scratchpad/prod')
from mocap import *
FPS=30
SRC={}
def src(n):
    if n not in SRC: SRC[n]=Src(n+'.glb',FPS)
    return SRC[n]
MAP={'pelvis':('root',None),'spine_01':('lowerback',None),'spine_02':('upperback',None),'spine_03':('thorax',None),'neck_01':('lowerneck',None),'head':('upperneck',None)}
for s,c in(('l','l'),('r','r')):
    MAP.update({f'clavicle_{s}':(c+'clavicle',None),f'upperarm_{s}':(c+'humerus',(c+'humerus',c+'radius')),f'lowerarm_{s}':(c+'radius',(c+'radius',c+'wrist')),f'hand_{s}':(c+'hand',(c+'radius',c+'wrist')),
     f'thigh_{s}':(c+'femur',(c+'femur',c+'tibia')),f'calf_{s}':(c+'tibia',(c+'tibia',c+'foot')),f'foot_{s}':(c+'foot',None),f'ball_{s}':(c+'toes',None)})
Y=lambda a:np.array([0,np.sin(a/2),0,np.cos(a/2)])
# name: (source, t0, t1, kind, options)
CL={'hero':{
 'idle':('140_07-idle',1.0,7.0,'loop',{}),'run':('35_22-run-jog',.0,1.38,'cycle',{'min':.55,'max':.95}),'walk':('07_01-walk',.1,2.5,'cycle',{'min':.9,'max':1.25}),
 'atkA':('02_08-swordplay',1.25,2.45,'hit',{'peak':(1.5,2.2),'len':.62,'at':.40}),'atkB':('02_08-swordplay',6.1,7.5,'hit',{'peak':(6.5,7.1),'len':.62,'at':.40}),
 'atkC':('02_09-swordplay',5.5,7.1,'hit',{'peak':(6.1,6.7),'len':.72,'at':.42}),'chop':('02_09-swordplay',4.3,5.9,'hit',{'peak':(4.8,5.5),'len':.68,'at':.40}),
 'roll':('127_24-run-dive-over-roll-run',.62,1.98,'plain',{'len':.72,'keep':1}),'death':('90_18-rugpullfall',.45,2.3,'plain',{'len':1.5,'keep':1}),},
 'z':{
 'idle':('120_22-zombie',.1,1.6,'loop',{}),'walkA':('104_41-zombiewalk',3.0,6.2,'cycle',{'min':.9,'max':1.6}),'walkB':('120_22-zombie',6.9,9.6,'cycle',{'min':.8,'max':1.8}),'walkC':('105_16-limp',3.2,7.0,'cycle',{'min':.8,'max':1.7}),
 'run':('127_06-run',.0,1.4,'cycle',{'min':.5,'max':.85}),'atkA':('02_07-swordplay',6.5,8.2,'hit',{'peak':(7.1,7.7),'len':.84,'at':.6}),'atkB':('02_07-swordplay',9.9,11.8,'hit',{'peak':(10.6,11.3),'len':.84,'at':.6}),
 'slam':('02_07-swordplay',4.5,6.3,'hit',{'peak':(5.0,5.6),'len':.96,'at':.78}),'deathA':('90_18-rugpullfall',.55,2.3,'plain',{'len':1.3,'keep':1}),'deathB':('90_16-fall-on-face',3.15,4.4,'plain',{'len':.9,'keep':1}),
 }}
def pose(s,f0,rig,A,leg):
    """world delta rotations + pelvis pos for float frame array"""
    i=np.clip(np.floor(f0).astype(int),0,s.n-2); t=(f0-i)[:,None]
    Q={b:qm(slerpn(s.R[m[0]][i],s.R[m[0]][i+1],t),A[b]) for b,m in MAP.items()}
    p=s.P['root'][i]*(1-t)+s.P['root'][i+1]*t
    return Q,p
def export(rigname,cset,out):
    j=json.load(open(f'{S}prod/c/{rigname}.json'))['bones']; cv=lambda v:np.array([v[0],v[2],-v[1]])
    H={b:cv(x[0]) for b,x in j.items()}; Tt={b:cv(x[1]) for b,x in j.items()}; par={b:(x[2] if x[2] in j else None) for b,x in j.items()}
    names=[b for b in j if b in MAP]; res={}
    child={'upperarm':'lowerarm','lowerarm':'hand','thigh':'calf','calf':'foot'}
    for nm,(sn,t0,t1,kind,o) in CL[cset].items():
        s=src(sn); A={}
        for b,(m,d) in MAP.items():
            if d is None: A[b]=np.array([0,0,0,1.]); continue
            base=b[:-2]; td=(H[child[base]+b[-2:]]-H[b]) if base in child else (Tt[b]-H[b]); A[b]=qbetween(td,s.P0[d[1]]-s.P0[d[0]])
        leg=(H['thigh_l'][1]-H['foot_l'][1])/(s.P0['lfemur'][1]-s.P0['lfoot'][1])
        f0,f1=t0*FPS,min(t1*FPS,s.n-1.01)
        if kind=='cycle':
            best=(9e9,);bs=('lfemur','ltibia','rfemur','rtibia','lowerback','thorax','lhumerus','rhumerus')
            inv=lambda f:{b:qm(qc(s.R['root'][f]),s.R[b][f]) for b in bs}
            for a in range(int(f0),int(f1)):
                pa=inv(a)
                for c in range(a+int(o['min']*FPS),min(int(f1),a+int(o['max']*FPS))+1):
                    pc=inv(c); e=sum(1-abs((pa[b]*pc[b]).sum()) for b in bs)
                    if e<best[0]: best=(e,a,c)
            e,a,c=best; fr=np.linspace(a,c,int(c-a)+1); print(rigname,nm,'cycle',round(e,4),a/FPS,c/FPS)
        elif kind=='loop': fr=np.concatenate([np.arange(f0,f1,2),np.arange(f1,f0-.1,-2)])
        elif kind=='hit':
            hand=s.P['rwrist']-s.P['root']; v=np.linalg.norm(np.diff(hand,axis=0),axis=1); pa,pb=[int(x*FPS) for x in o['peak']]; pk=pa+int(np.argmax(v[pa:pb])); n=int(o['len']*FPS)+1; k=o['at']; u=np.linspace(0,1,n)
            # ease: anticipation, fast strike, follow-through
            fr=np.where(u<k,f0+(pk-f0)*(1-(1-np.clip(u/k,0,1))**1.0),pk+(f1-pk)*(np.clip((u-k)/(1-k),0,1))); print(rigname,nm,'peak',pk/FPS)
        else: fr=np.linspace(f0,f1,int(o['len']*FPS)+1)
        Q,p=pose(s,fr.astype(float),j,A,leg); n=len(fr)
        # yaw normalise (face +Z)
        fw=qr(Q['pelvis'],np.array([0,0,1.])); 
        if kind in('cycle',): dv=p[-1]-p[0]; yaw=np.arctan2(dv[0],dv[2])
        elif nm=='deathB': yaw=np.arctan2(fw[0,0],fw[0,2])
        elif kind=='hit': th=qr(Q['spine_03'],np.array([0,0,1.])); yaw=np.arctan2(th[:,0].mean(),th[:,2].mean())
        elif o.get('keep') and nm=='roll': dv=p[-1]-p[0]; yaw=np.arctan2(dv[0],dv[2])
        else: yaw=np.arctan2(fw[:,0].mean() if kind=='loop' else fw[0,0],fw[:,2].mean() if kind=='loop' else fw[0,2])
        r=np.tile(Y(-yaw),(n,1)); Q={b:qm(r,q) for b,q in Q.items()}; p=qr(r,p)*leg; p=p-np.array([p[0,0],0,p[0,2]])
        speed=0; u=np.linspace(0,1,n)[:,None]
        if kind=='cycle':
            dur=(n-1)/FPS; speed=p[-1,2]/dur; p=p-u*np.array([p[-1,0],0,p[-1,2]]); p[:,[0,2]]-=p[:,[0,2]].mean(0)
            for b in Q:
                e=qm(Q[b][0:1],qc(Q[b][-1:])); e=np.where(e[...,3:]<0,-e,e); w=np.clip((u-.6)/.4,0,1); w=w*w*(3-2*w); Q[b]=qm(slerpn(np.tile([0,0,0,1.],(n,1)),np.tile(e,(n,1)),w),Q[b]); Q[b]/=np.linalg.norm(Q[b],axis=1,keepdims=True)
            w=np.clip((u-.6)/.4,0,1); p=p+(p[0]-p[-1])*w
        elif kind=='hit' or kind=='loop': p[:,[0,2]]-=p[:,[0,2]].mean(0); p[:,[0,2]]*=.6
        elif nm=='roll': p=p-u*np.array([p[-1,0],0,p[-1,2]])
        else: p[:,[0,2]]*=.75
        # FK ground
        bones=list(j); W={};low=np.full(n,9.)
        for b in bones:
            if b not in MAP: W[b]=(np.tile([0,0,0,1.],(n,1)),np.tile(H[b],(n,1))) if par[b] is None else (Q.get(par[b],np.tile([0,0,0,1.],(n,1))),None); continue
            if b=='pelvis': W[b]=(Q[b],p)
            else: pb=par[b]; W[b]=(Q[b],W[pb][1]+qr(W[pb][0],H[b]-H[pb]))
        for b in bones:
            if b in MAP:
                ext=.0 if 'foot' not in b else 0
                if b[:4] in('foot','ball'): low=np.minimum(low,W[b][1][:,1]-H[b][1])
        if kind in('cycle','loop','hit'): off=np.percentile(low,8); p[:,1]-=off
        else:
            for b,rad in(('head',.10),('spine_02',.11),('pelvis',.10),('hand_l',.03),('hand_r',.03),('lowerarm_l',.05),('lowerarm_r',.05),('calf_l',.05),('calf_r',.05),('thigh_l',.09),('thigh_r',.09)): low=np.minimum(low,W[b][1][:,1]-rad)
            from scipy.ndimage import gaussian_filter1d
            p[:,1]-=gaussian_filter1d(low,1.2)
        # local rotations
        loc={}
        for b in names: q=Q[b] if b=='pelvis' else qm(qc(Q[par[b]]),Q[b]); q=q/np.linalg.norm(q,axis=1,keepdims=True); 
        out_q=[]
        for b in names:
            q=Q[b] if b=='pelvis' else qm(qc(Q[par[b]]),Q[b]); q=q/np.linalg.norm(q,axis=1,keepdims=True)
            for i in range(1,n):
                if (q[i]*q[i-1]).sum()<0:q[i]=-q[i]
            out_q.append(q)
        res[nm]=dict(n=n,fps=FPS,speed=float(speed),p=p,q=np.stack(out_q,1)) # n,b,4
    return names,res
if __name__=='__main__':
    for r in sys.argv[1:]:
        n,res=export(r,'hero' if r=='hero' else 'z',None); print(r,{k:(v['n'],round(v['speed'],2),round(float(v['p'][:,1].min()),2),round(float(v['p'][:,1].max()),2)) for k,v in res.items()})
