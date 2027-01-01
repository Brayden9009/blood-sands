import json,struct,numpy as np
S='/tmp/claude-0/s/037886986156/scratchpad/'
CT={5126:np.float32,5123:np.uint16,5125:np.uint32,5120:np.int8,5122:np.int16,5121:np.uint8}; NC={'SCALAR':1,'VEC3':3,'VEC4':4,'MAT4':16,'VEC2':2}
def qm(a,b):
    ax,ay,az,aw=np.moveaxis(a,-1,0);bx,by,bz,bw=np.moveaxis(b,-1,0)
    return np.stack([aw*bx+ax*bw+ay*bz-az*by,aw*by-ax*bz+ay*bw+az*bx,aw*bz+ax*by-ay*bx+az*bw,aw*bw-ax*bx-ay*by-az*bz],-1)
def qc(q): return q*np.array([-1,-1,-1,1.])
def qr(q,v):
    u=q[...,:3];w=q[...,3:];t=2*np.cross(u,np.broadcast_to(v,u.shape)); return v+w*t+np.cross(u,t)
def qbetween(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b); c=np.cross(a,b);d=a@b; q=np.array([*c,1+d]); return q/np.linalg.norm(q)
def slerpn(a,b,t):
    b=np.where((a*b).sum(-1,keepdims=True)<0,-b,b); q=a*(1-t)+b*t; return q/np.linalg.norm(q,axis=-1,keepdims=True)
class Src:
    def __init__(s,name,fps=30):
        b=open(S+'dl/mo/'+name,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); bn=b[20+n+8:]
        def acc(i):
            a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); c=NC[a['type']]; x=np.frombuffer(bn,CT[a['componentType']],a['count']*c,o).reshape(a['count'],c).astype(np.float64)
            return x/32767 if a.get('normalized') and a['componentType']==5122 else x
        N=j['nodes']; par={c:i for i,x in enumerate(N) for c in x.get('children',[])}; an=j['animations'][0]; ch={}; T=0
        for c in an['channels']:
            sm=an['samplers'][c['sampler']]; ch[(c['target']['node'],c['target']['path'])]=(acc(sm['input'])[:,0],acc(sm['output'])); T=max(T,ch[(c['target']['node'],c['target']['path'])][0][-1])
        s.n=int(T*fps)+1; t=np.arange(s.n)/fps; s.fps=fps
        def samp(k,d):
            if k not in ch: return np.repeat(np.array(d,float)[None],s.n,0)
            tt,v=ch[k]; i=np.clip(np.searchsorted(tt,t)-1,0,len(tt)-2); f=((t-tt[i])/(tt[i+1]-tt[i]+1e-9)).clip(0,1)[:,None]
            return slerpn(v[i],v[i+1],f) if k[1]=='rotation' else v[i]*(1-f)+v[i+1]*f
        s.R={};s.P={};s.R0={};s.P0={}; order=[]
        def walk(i,pr,pp,pr0,pp0):
            x=N[i]; r=x.get('rotation',[0,0,0,1]); p=x.get('translation',[0,0,0]); nm=x.get('name',str(i))
            q=samp((i,'rotation'),r); tr=samp((i,'translation'),p); R=qm(pr,q); P=pp+qr(pr,tr); r=np.array(r,float);p=np.array(p,float); R0=qm(pr0,r); P0=pp0+qr(pr0,p)
            s.R[nm],s.P[nm],s.R0[nm],s.P0[nm]=R,P,R0,P0; order.append(nm)
            for c in x.get('children',[]): walk(c,R,P,R0,P0)
        for r in j['scenes'][0]['nodes']: walk(r,np.tile([0,0,0,1.],(s.n,1)),np.zeros((s.n,3)),np.array([0,0,0,1.]),np.zeros(3))
        s.names=order
if __name__=='__main__':
    a=Src('02_07-swordplay_skeleton.glb' if 0 else '02_07-swordplay.glb'); print(a.n,a.names); print({k:np.round(v,2).tolist() for k,v in a.P0.items()}); 
    print(np.round(a.R0['Hips'] if 'Hips' in a.R0 else list(a.R0.values())[1],2))
