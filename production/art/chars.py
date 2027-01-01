import sys; S='/tmp/claude-0/s/037886986156/scratchpad'; sys.path.insert(0,S+'/prod')
import mp,bpy,view,math,numpy as np,json,os
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree
import mathutils.noise as mno
WHO=sys.argv[1]; FAST='fast' in sys.argv
T=S+'/dl/tex/'; U=S+'/dl/u/'; pi=math.pi; tau=2*pi
mp.setup(); HS=mp.svc('humanservice').HumanService; TS=mp.svc('targetservice').TargetService
TG=U+'mpfb/data/targets/'
def nz(x,y,z,s=1): return mno.noise(Vector((x*s,y*s,z*s)))
def sm(a,b,x): t=max(0,min(1,(x-a)/(b-a))); return t*t*(3-2*t)
class Part:
    def __init__(s,name,V,F,uv,W,mat,uvs=1): s.name,s.V,s.F,s.uv,s.W,s.mat,s.uvs=name,[Vector(v) for v in V],F,uv,W,mat,uvs
parts=[]
SP={
 'hero':dict(macro=dict(gender=1,age=.55,muscle=1,weight=.62,height=.55,proportions=1,race=dict(african=.15,asian=.05,caucasian=.8)),skin='skins02_cc0/skins/mindfront_aksel_skin/Aksel_Skin_diffuse.png',tint=(.80,.58,.43),t=[('torso/torso-vshape-incr',.35)],curl=(1.15,1.25,.9),body_tris=15000),
 'z1':dict(macro=dict(gender=1,age=.72,muscle=.42,weight=.12,height=.5,proportions=.45,race=dict(african=.1,asian=.1,caucasian=.8)),skin='skins02_cc0/skins/jartur69_old_slavic_male_with_genitals_and_beard/Jartur_old_Slavic_Male_with_Genitals_and_beard_lsdif.png',tint=(.50,.53,.42),t=[('cheek/l-cheek-volume-decr',1),('cheek/r-cheek-volume-decr',1),('head/head-age-incr',.6)],curl=(.35,.55,.5),mouth=.75,body_tris=7000),
 'z2':dict(macro=dict(gender=1,age=.5,muscle=.68,weight=.36,height=.58,proportions=.6,race=dict(african=.6,asian=.1,caucasian=.3)),skin='skins02_cc0/skins/mindfront_skin_male_african_middleage/skin_male_african_middleage.png',tint=(.95,.98,.78),t=[('cheek/l-cheek-volume-decr',.8),('cheek/r-cheek-volume-decr',.8)],curl=(.4,.5,.6),mouth=.5,body_tris=7000),
 'z3':dict(macro=dict(gender=1,age=.6,muscle=.72,weight=.42,height=.56,proportions=.7,race=dict(african=.1,asian=.1,caucasian=.8)),skin='makehuman_system_assets_cc0/skins/old_caucasian_male/old_lightskinned_male_diffuse.png',tint=(.50,.54,.45),t=[('cheek/l-cheek-volume-decr',1),('cheek/r-cheek-volume-decr',1)],curl=(1.1,1.2,.9),mouth=.6,body_tris=6000),
 'brute':dict(macro=dict(gender=1,age=.6,muscle=1,weight=.98,height=.8,proportions=.35,race=dict(african=.2,asian=.1,caucasian=.7)),skin='skins02_cc0/skins/jartur69_middleage_slavic_male_with_genitals_and_beard/Jartur_mid_old_Slavic_Male_with_Genitals_and_Beard_lsdif_lighter.png',tint=(.50,.52,.44),t=[('torso/torso-scale-horiz-incr',.5),('stomach/stomach-tone-decr',.6)],curl=(1.15,1.25,.9),mouth=.2,body_tris=10000),
 'c1':dict(macro=dict(gender=1,age=.6,muscle=.45,weight=.55,height=.5,proportions=.5,race=dict(african=.2,asian=.1,caucasian=.7)),skin='makehuman_system_assets_cc0/skins/middleage_caucasian_male/middleage_lightskinned_male_diffuse.png',tint=(.85,.66,.52),t=[],curl=(.3,.3,.3),body_tris=9e9),
 'c2':dict(macro=dict(gender=0,age=.5,muscle=.4,weight=.5,height=.45,proportions=.6,race=dict(african=.2,asian=.2,caucasian=.6)),skin='makehuman_system_assets_cc0/skins/young_caucasian_female/young_lightskinned_female_diffuse.png',tint=(.85,.68,.55),t=[],curl=(.3,.3,.3),body_tris=9e9),
}[WHO]
d=TS.get_default_macro_info_dict(); d.update(SP['macro'])
h=HS.create_human(mask_helpers=True,detailed_helpers=True,extra_vertex_groups=True,feet_on_ground=True,scale=.1,macro_detail_dict=d)
ts=list(SP['t'])
if SP.get('mouth'): ts.append(('expression/units/caucasian/mouth-open',SP['mouth']))
for t,w in ts:
    p=TG+t+'.target.gz'
    if os.path.exists(p): TS.load_target(h,p,weight=w,name=t.split('/')[-1])
    else: print('no target',t)
rig=HS.add_builtin_rig(h,'game_engine')
TS.bake_targets(h)
me=h.data; gi={g.index:g.name for g in h.vertex_groups}
V=[h.matrix_world@v.co for v in me.vertices]; zmin=min(v.z for v,mv in zip(V,me.vertices) if any(gi[g.group]=='body' for g in mv.groups)); V=[v-Vector((0,0,zmin)) for v in V]
B={b.name:(rig.matrix_world@b.head_local-Vector((0,0,zmin)),rig.matrix_world@b.tail_local-Vector((0,0,zmin)),b.parent.name if b.parent else None) for b in rig.data.bones}
grp=[{gi[g.group]:g.weight for g in v.groups} for v in me.vertices]
W=[{k:w for k,w in g.items() if k in B} for g in grp]
uvl=me.uv_layers[0].data
def sel(names): return {i for i,g in enumerate(grp) if any(n in g for n in names)}
H=max(v.z for v,g in zip(V,grp) if 'body' in g)
print('HEIGHT',H)
# finger curl (LBS)
for s in 'lr':
    for f in ('index','middle','ring','pinky','thumb'):
        js=[f'{f}_0{i}_{s}' for i in (1,2,3)]; d1=(B[js[0]][1]-B[js[0]][0]).normalized(); 
        ref=(B['index_01_'+s][0]-B['pinky_01_'+s][0]).normalized(); d2=(B[js[2]][1]-B[js[2]][0]).normalized()
        ax=d1.cross(d2); fd=(B['middle_01_'+s][0]-B['hand_'+s][0]).normalized()
        if f!='thumb':
            a2=ref if ref.dot(ax)>0 else -ref
            if f=='index': sg=a2
            ax=(sg-d1*sg.dot(d1)).normalized(); cs=SP['curl']
        else: ax=ax.normalized(); cs=(.15,.45,.5)
        M=Matrix.Identity(4); Ms={}
        for j,c in zip(js,cs):
            hd=M@B[j][0]; R=Matrix.Translation(hd)@Matrix.Rotation(c,4,(M.to_3x3()@ax))@Matrix.Translation(-hd); M=R@M; Ms[j]=M.copy()
        for i in range(len(V)):
            tw=[(w,Ms[k]) for k,w in W[i].items() if k in Ms]
            if tw:
                s0=sum(W[i].values()); p=V[i]*(1-sum(w for w,_ in tw)/s0)
                for w,m in tw: p=p+(m@V[i])*(w/s0)
                V[i]=p
        for j in js: B[j]=(Ms[j]@B[j][0],Ms[j]@B[j][1],B[j][2])
KEEP=[b for b in B if not any(f in b for f in ('index','middle','ring','pinky','thumb'))]
def red(w):
    o={}
    for k,x in w.items():
        k2=k if k in KEEP else 'hand_'+k[-1]
        o[k2]=o.get(k2,0)+x
    o=dict(sorted(o.items(),key=lambda a:-a[1])[:4]); s=sum(o.values()) or 1; return {k:x/s for k,x in o.items()}
W=[red(w) for w in W]; dom=[max(w,key=w.get) if w else '' for w in W]
body=sel(['body']); polys=[(list(p.vertices),[tuple(uvl[l].uv) for l in p.loop_indices]) for p in me.polygons]
bf=[p for p in polys if all(i in body for i in p[0])]
def bvh(pred): 
    fs=[p[0] for p in bf if all(pred(dom[i],V[i]) for i in p[0])]; return BVHTree.FromPolygons(V,fs)
kd=KDTree(len(V)); 
for i in body: kd.insert(V[i],i)
kd.balance()
def near(p,allow=None):
    for co,i,dd in kd.find_n(p,40):
        if allow is None or dom[i] in allow: return W[i]
    return W[kd.find(p)[1]]
TORSO=('pelvis','spine_01','spine_02','spine_03','clavicle_l','clavicle_r','neck_01')
LEGS=('pelvis','thigh_l','thigh_r')
bt=bvh(lambda d,v:d in TORSO+('thigh_l','thigh_r')); bl=bvh(lambda d,v:d in LEGS+('spine_01',))
cx=lambda z:Vector((0,(B['pelvis'][0].y+B['spine_02'][0].y)/2,z))
def cast(tree,c,dr,far=1.2,default=.14):
    hit=tree.ray_cast(c+dr*far,-dr,far)
    return far-hit[3] if hit[0] else default
def loops(name,ls,mat,Wt,closed=True,uvs=1,flip=False,cull=None,ccw=True):
    if isinstance(ls,str): ls,mat=mat,ls
    n=len(ls[0]); VV=[p for l in ls for p in l]; F=[];uv=[]; 
    L=[0]
    for a,b in zip(ls,ls[1:]): L.append(L[-1]+max((Vector(a[i])-Vector(b[i])).length for i in range(0,n,max(1,n//8))))
    per=sum((Vector(ls[0][i])-Vector(ls[0][(i+1)%n])).length for i in range(n))or 1
    for j in range(len(ls)-1):
        for i in range(n if closed else n-1):
            f=[j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i]; u=[(i/n*per,L[j]),((i+1)/n*per,L[j]),((i+1)/n*per,L[j+1]),(i/n*per,L[j+1])]
            if cull and cull(i,j): continue
            if flip: f=f[::-1];u=u[::-1]
            F.append(f);uv.append(u)
    parts.append(Part(name,VV,F,uv,[Wt(Vector(p)) if callable(Wt) else Wt for p in VV],mat,uvs))
def torso_ring(z,off,n=40,tree=bt,fold=0,nf=14,seed=0,mn=0):
    r=[]
    for i in range(n):
        a=-i/n*tau; dr=Vector((math.sin(a),-math.cos(a),0)); R=max(mn,cast(tree,cx(z),dr)); r.append(R)
    r=[max(r[i],(r[i-1]+r[(i+1)%n])/2) for i in range(n)]
    out=[]
    for i in range(n):
        a=-i/n*tau; dr=Vector((math.sin(a),-math.cos(a),0)); o=off+fold*(math.sin(nf*a+seed+2*nz(a,z,seed))*.6+.5*nz(a*3,z*2,seed+5)); out.append(cx(z)+dr*(r[i]+o))
    return out
hipz=B['thigh_l'][0].z; knz=B['calf_l'][0].z; wz=B['spine_01'][0].z
def skirt_w(p):
    dn=sm(hipz+.06,knz+.12,p.z); s=sm(-.10,.10,p.x); t=.86*(1-(1-dn)**2); 
    return red({'pelvis':1-t,'thigh_l':t*s,'thigh_r':t*(1-s)})
def skirt(name,mat,z0,z1,off=.014,flare=.05,fold=.022,rows=8,n=56,rag=0,seed=1,nf=13):
    def kl(i):
        if not rag: return 1
        x=i/n*tau; t=.5+.5*nz(math.sin(x)*2.1,math.cos(x)*2.1,seed*3.7)*1.6; return max(.35,1-rag*.55*max(0,min(1,t))-rag*(.30*abs(nz(i*1.37,seed,.5))+(.10 if i%2 else 0)+(.28 if nz(i*.53,seed*2,9.)>.24 else 0)))
    K=[kl(i) for i in range(n)]; cols=[]
    NR=40; rings=[]
    for j in range(NR+1):
        q=j/NR; l=torso_ring(z0+(z1-z0)*q,off+flare*q,n,bl,fold*q**.7,nf,seed)
        if rings:
            for i in range(n):
                c=cx(l[i].z); a=(rings[-1][i]-c); a.z=0; b=l[i]-c
                if b.length<a.length*.995: l[i]=c+b.normalized()*a.length*.995
        rings.append(l)
    ls=[]
    for j in range(rows+1):
        r=[]
        for i in range(n):
            f=j/rows*K[i]*NR; k=min(NR-1,int(f)); r.append(rings[k][i].lerp(rings[k+1][i],f-k))
        ls.append(r)
    loops(name,ls,mat,skirt_w)
def limb(name,mat,bone,t0,t1,off,prof=None,rows=10,n=16,arc=None,plates=0,front=None,child=None):
    a,b=B[bone][0],B[bone][1]; ax=(b-a).normalized(); f=(front or Vector((0,-1,0))); f=(f-ax*f.dot(ax)).normalized(); g=ax.cross(f)
    tree=bvh(lambda d,v:d in {bone,child,B[bone][2]}); ls=[]
    def ring(t,o):
        c=a.lerp(b,t); R=[];k=n if arc is None else n+1
        for i in range(k):
            an=(i/n*tau) if arc is None else -arc+2*arc*i/n
            dr=f*math.cos(an)+g*math.sin(an); R.append((cast(tree,c,dr,.35,.05),dr))
        rs=[x[0] for x in R]; rs=[max(rs[i],(rs[i-1]+rs[(i+1)%len(rs)])/2) if arc is None else rs[i] for i in range(len(rs))]
        return [c+R[i][1]*(rs[i]+o) for i in range(len(rs))]
    if plates:
        for p in range(plates):
            ta=t0+(t1-t0)*p/plates; tb=t0+(t1-t0)*(p+1.18)/plates
            ls+= [ring(ta,off+.012),ring(tb,off+.004),ring(tb,off-.003)]
    else:
        for j in range(rows+1):
            q=j/rows; t=t0+(t1-t0)*q; ls.append(ring(t,off+(prof(q) if prof else 0)))
        ls=[ring(t0,-.002)]+ls+[ring(t1,-.002)]
    allow={bone,child,B[bone][2]}
    loops(name,ls,mat,lambda p:near(p,allow),closed=arc is None,flip=True)
def rigid(name,mat,V_,F,bone,uv=None,uvs=1):
    V_=[Vector(v) for v in V_]
    if uv is None:
        uv=[]
        for f in F:
            nn=(V_[f[1]]-V_[f[0]]).cross(V_[f[2]]-V_[f[0]]); k=max(range(3),key=lambda i:abs(nn[i])); ij=[i for i in range(3) if i!=k]; uv.append([(V_[i][ij[0]],V_[i][ij[1]]) for i in f])
    parts.append(Part(name,V_,F,uv,[{bone:1.}]*len(V_),mat,uvs))
def grid(fn,nu,nv,closed=False,flip=False):
    V_=[fn(i/nu,j/nv) for j in range(nv+1) for i in range(nu+(0 if closed else 1))]; w=nu if closed else nu+1; F=[]
    for j in range(nv):
        for i in range(nu):
            f=[j*w+i,j*w+(i+1)%w,(j+1)*w+(i+1)%w,(j+1)*w+i]; F.append(f[::-1] if flip else f)
    return V_,F
def bandstrap(name,mat,c,n,off,w,th=.006,N=40,tree=bt):
    n=n.normalized(); u=n.orthogonal().normalized(); v=n.cross(u); ls=[[],[],[],[]]
    for i in range(N):
        a=i/N*tau; dr=u*math.cos(a)+v*math.sin(a); r0=cast(tree,c-n*w/2,dr,.6,.13); r1=cast(tree,c+n*w/2,dr,.6,.13); 
        for k,(s,r,o) in enumerate([(-1,r0,0),(-1,r0,off+th),(1,r1,off+th),(1,r1,0)]): ls[k].append(c+n*s*w/2+dr*(r+o))
    loops(name,ls,mat,lambda p:near(p,TORSO))
# ---- head frame
hv=[V[i] for i in body if dom[i]=='head']; hc=Vector((0,(min(v.y for v in hv)+max(v.y for v in hv))/2+.004,0)); top=max(v.z for v in hv); 
eye=sum((V[i] for i in sel(['helper-l-eye','helper-r-eye'])),Vector())/max(1,len(sel(['helper-l-eye','helper-r-eye']))); hc.z=eye.z+.015
hw=max(abs(v.x) for v in hv if v.z>eye.z+.03)+.012; hl=(max(v.y for v in hv)-min(v.y for v in hv if v.z>eye.z+.03))/2+.014; hh=top-hc.z+.012
def ell(a,e,k=0,yk=0): return hc+Vector((math.sin(a)*math.cos(e)*(hw+k),-math.cos(a)*math.cos(e)*(hl+k+yk),math.sin(e)*(hh+k)))
def dome(mat,e0=0,k=0): rigid('dome',mat,*grid(lambda u,v:ell(u*tau,e0+(pi/2-.02-e0)*v,k),28,9,True),'head')
def brim(mat,fn,k=0):
    def f(u,v):
        a=u*tau; w,dz=fn(a); vv=[0,1,1,0][int(round(v*3))]; p=ell(a,.02,k-.004); dr=Vector((math.sin(a),-math.cos(a),0)); return p+dr*w*vv+Vector((0,0,dz*vv+(.0 if v<.5 else .006)))
    rigid('brim',mat,*grid(f,36,3,True,True),'head')
def visor(mat,z1,arc,bulge=.012,tp=0):
    for o,fl in ((0,False),(-.006,True)):
        rigid('visor',mat,*grid(lambda u,v:Vector((math.sin((u-.5)*2*arc)*(hw+bulge+o)*(1-tp*v-.30*v**2.2),hc.y+.012*v-math.cos((u-.5)*2*arc)*(hl+bulge+o+.014*math.sin(pi*v))*(1-.16*v**2.5)*(1+.05*max(0,math.cos((u-.5)*2*arc))**8),hc.z+.005+(z1-hc.z)*v*(1-.34*abs(2*u-1)**3))),22,9,False,not fl),'head')
def crest(m1,m2,h1=.055,h2=.10,a0=-.5,a1=2.75,thick=.009,pw=.02):
    def arcp(t,k): e=a0+(a1-a0)*t; return hc+Vector((0,-math.cos(e)*(hl+k),math.sin(e)*(hh+k))) if e>0 else hc+Vector((0,-(hl+k)*math.cos(e),math.sin(e)*(hh+k)))
    a0=.25
    for m,k0,k1,th in ((m1,-.004,h1,thick),(m2,h1-.002,h1+h2,pw)):
        def f(u,v):
            p=[(k0,-1),(k1,-1),(k1+(.008 if m==m2 else 0),0),(k1,1),(k0,1)][int(round(v*4))]; kk=p[0]; 
            if m==m2 and p[0]>k0: kk=p[0]-h2*.55*abs(2*u-1)**3+.012*nz(u*30,v,1)
            q=arcp(u,kk); q.x=p[1]*th; return q
        rigid('crest',m,*grid(f,30,4,False,True),'head')
        for u in (0,1):
            P=[f(u,v/4) for v in range(5)]; rigid('crestcap',m,P,[[0,1,2,3,4] if u==0 else [4,3,2,1,0]],'head')
# hands
def palm(s):
    k=[B[f+'_01_'+s][0] for f in ('index','middle','ring','pinky')]; hd=B['hand_'+s][0]; mid=(k[1]+k[2])/2; fd=(mid-hd).normalized(); ax=(k[0]-k[3]).normalized(); ax=(ax-fd*ax.dot(fd)).normalized(); pn=fd.cross(ax)
    tip=(B['middle_03_'+s][1]+B['ring_03_'+s][1])/2
    if (tip-mid).dot(pn)<0: pn=-pn
    return hd.lerp(mid,.86)+pn*.033,ax,fd,pn
info={'bones':{},'pts':{}}
def sword(L=.56,bw=.027,mblade='steel',bone='hand_r',grip=.10,falx=0):
    c,ax,fd,pn=palm('r'); ax=(ax+fd*.30).normalized(); fd2=(fd-ax*fd.dot(ax)).normalized(); pn=ax.cross(fd2)
    P=lambda l,f,p:c+ax*l+fd2*f+pn*p
    def bl(u,v):
        l=v; w=bw*(1 if v<.78 else max(.03,1-((v-.78)/.22)**1.6))*(1-.12*math.sin(pi*min(1,v/.78))); a=u*tau; 
        if falx: w=bw*(.8+1.1*v if v<.93 else 1.82*max(.05,(1-v)/.07+.1)); 
        return P(grip/2+.014+l*L,math.cos(a)*w,math.copysign(abs(math.sin(a))**1.0,math.sin(a))*.0045*(1.6 if falx else 1)*(1 if v<.95 else .5))
    rigid('blade',mblade,*grid(bl,8,14,True),bone); 
    rigid('grip','bone',*grid(lambda u,v:P(-grip/2+grip*v,math.cos(u*tau)*(.014+.002*math.cos(v*tau*4)),math.sin(u*tau)*(.014+.002*math.cos(v*tau*4))),8,12,True),bone)
    rigid('guard','brass',*grid(lambda u,v:P(grip/2+[0,0,.02,.02][int(round(v*3))],math.cos(u*tau)*[.003,.040,.036,.003][int(round(v*3))],math.sin(u*tau)*[.003,.021,.019,.003][int(round(v*3))]),14,3,True),bone)
    rigid('pommel','brass',*grid(lambda u,v:P(-grip/2-.016+.021*math.cos(v*pi),math.cos(u*tau)*math.sin(v*pi)*.023,math.sin(u*tau)*math.sin(v*pi)*.023),10,6,True,True),bone)
    info['pts']['bladeBase']=list(P(grip/2+.02,0,0)); info['pts']['bladeTip']=list(P(grip/2+L,0,0))
def scutum(tex='shield',hh_=.47,hw_=.315,R=.46,wood='shieldback'):
    c,ax,fd,pn=palm('l'); B['shield']=(c,c+Vector((0,0,.2)),'hand_l'); KEEP.append('shield')
    th=hw_/R; 
    def s(k): return lambda u,v:c+Vector((math.sin((u-.5)*2*th)*(R+k),-(math.cos((u-.5)*2*th)*(R+k)-R)-.07,(v-.5)*2*hh_))
    V_,F=grid(s(.008),14,10,False,False); uv=[[((i%15)/14,(i//15)/10) for i in f] for f in F]; rigid('sfront',tex,V_,F,'shield',uv,uvs=0)
    V_,F=grid(s(-.004),14,10,False,True); rigid('sback',wood,V_,F,'shield')
    bd=[(u/14,0) for u in range(14)]+[(1,v/10) for v in range(10)]+[(1-u/14,1) for u in range(14)]+[(0,1-v/10) for v in range(10)]; n=len(bd); cc=c+Vector((0,-.07,0))
    def rim(u,v): 
        a,b=bd[int(round(u*n))%n]; o=s(.014 if v<.5 else -.010)(a,b); inn=v in(0,1); q=s(.014 if v<.5 else -.010)(.5+(a-.5)*(.94 if inn else 1.02),.5+(b-.5)*(.965 if inn else 1.012)); return q
    V_,F=grid(rim,n,3,True,True); rigid('rim','brass',V_,F,'shield')
    rigid('boss','brass',*grid(lambda u,v:c+Vector((math.cos(u*tau)*.095*math.cos(v*pi/2*.98),-.082-.065*math.sin(v*pi/2),math.sin(u*tau)*.095*math.cos(v*pi/2*.98))),16,5,True),'shield')
# ======== dress
skip=lambda f:False
bootz=.0
lwr=knz+(hipz-knz)*.36
if WHO=='hero':
    sz0=wz+.05; sz1=lwr
    skirt('tunic','redcloth',sz0,sz1,.012,.055,.022,8,60)
    for k in range(18):  # pteruges
        a0=k/18*tau; n=3; ls=[]
        rings=[torso_ring(z,.040+.060*q,72,bl,.004) for q,z in [(q,sz0-.02-(sz0-sz1)*.74*q) for q in (0,.2,.4,.6,.8,1)]]
        for o in rings: pass
        i0=int(k*4); 
        l2=[[o[(i0+m)%72] for m in range(4)] for o in rings]; loops("pter","leather",l2,skirt_w,closed=False)
        tip=[l2[-1][0],l2[-1][1],l2[-1][2],l2[-1][3]]
        q=rings[-1]; loops('pterend','brass',[[p+Vector((p.x,p.y,0)).normalized()*.004+Vector((0,0,.05)) for p in tip],[p+Vector((p.x,p.y,0)).normalized()*.006+Vector((0,0,-.012)) for p in tip]],skirt_w,closed=False)
    bz=[(sz0-.055,0),(sz0-.055,.024),(sz0-.045,.030),(sz0+.055,.024),(sz0+.065,.018),(sz0+.065,0)]
    loops('belt','bronzeplate',[torso_ring(z,.004+o,48) for z,o in bz],lambda p:near(p,TORSO))
    ch=(B['spine_03'][0]+Vector((0,0,.05))); bandstrap('strap','leather',Vector((0,cx(0).y,ch.z+.02)),Vector((.72,.10,.70)),.002,.050)
    limb('manicaU','manica','upperarm_r',.02,1.02,.012,plates=7,n=16,child='lowerarm_r'); limb('manicaL','manica','lowerarm_r',.05,.96,.010,plates=6,n=16,child='hand_r')
    a=B['upperarm_r'][0]; out=(B['upperarm_r'][1]-a).normalized()
    # shoulder cap
    nrm=(out+Vector((0,0,.75))).normalized(); u_=Vector((0,-1,0)); v_=nrm.cross(u_)
    shc=a+Vector((0,0,-.005))
    def cap(u,v):
        e=v*1.35; rr=.098; p=shc+(u_*math.cos(u*tau)*1.06+v_*math.sin(u*tau))*math.sin(e)*rr+nrm*(math.cos(e)*rr*.92); return p
    rigid('cap','bronze',*grid(cap,20,6,True),'upperarm_r'); parts[-1].W=[red({'upperarm_r':.6,'clavicle_r':.4})]*len(parts[-1].V)
    limb('bracer','leather','lowerarm_l',.42,.95,.008,rows=4,n=14,child='hand_l'); limb('bracerb','brass','lowerarm_l',.46,.52,.012,rows=1,n=14); limb('bracerb','brass','lowerarm_l',.86,.92,.012,rows=1,n=14)
    for s in 'lr':
        limb('greave','bronze','calf_'+s,.02,.90,.011,prof=lambda q:.016*math.exp(-((q-.06)/.09)**2)+.004*math.exp(-((q-.97)/.05)**2),rows=12,n=14,arc=2.0,child='foot_'+s)
        limb('gstrap','leather','calf_'+s,.22,.27,.007,rows=1,n=14); limb('gstrap','leather','calf_'+s,.72,.77,.007,rows=1,n=14)
    dome('helm',0); brim('helm',lambda a:(.062+.045*max(0,math.cos(a))**2+.055*max(0,-math.cos(a))**2,-.016-.030*max(0,-math.cos(a))**1.5+.012*max(0,math.cos(a))))
    chin=min(V[i].z for i in body if dom[i]=='head' and V[i].y<hc.y-.05); visor('grille',chin-.022,1.72,.014)
    rigid('hband','brass',*grid(lambda u,v:ell(u*tau,.02+.12*v,.004+.003*math.sin(pi*v)),28,2,True),'head')
    crest('helm','plume',.040,.062,pw=.015)
    sword(); scutum()
    skip=lambda f: all((dom[i]=='head' and V[i].z>chin+.01) for i in f) or all(sz1+.10<V[i].z<sz0-.02 and dom[i] in LEGS+('spine_01',) for i in f) or all(dom[i] in('upperarm_r',) and (V[i]-B['upperarm_r'][0]).dot(out)>.05 for i in f) or all(dom[i]=='lowerarm_r' for i in f)
elif WHO in('z1','z2'):
    if WHO=='z1':
        c_=Vector((0,cx(0).y,B['spine_03'][0].z+.05)); bandstrap('sash','rag',c_,Vector((.62,.10,.78)),.004,.15,.005); bandstrap('wrap2','rag',Vector((0,cx(0).y,wz+.11)),Vector((.08,0,1)),.003,.12,.005); limb('wrap','rag','lowerarm_l',.2,.95,.005,rows=4,n=12)
        skirt('rag','rag',wz+.03,knz+.10,.016,.045,.020,10,52,rag=.75,seed=4)
    else:
        skirt('rag','ragred',wz+.02,lwr-.03,.014,.05,.02,9,52,rag=.7,seed=9)
        bandstrap('strap','leather',Vector((0,cx(0).y,B['spine_03'][0].z+.06)),Vector((-.72,.1,.7)),.008,.045); limb('wrap','rag','lowerarm_r',.35,.95,.006,rows=4,n=12)
    loops('belt','leather',[torso_ring(wz+z,o,44) for z,o in ((-.01,.008),(-.01,.024),(.045,.024),(.045,.008))],lambda p:near(p,TORSO))
elif WHO=='z3':
    skirt('rag','ragred',wz+.03,lwr,.014,.05,.02,9,52,rag=.5,seed=6)
    zt=B['upperarm_l'][0].z-.07; zb=wz-.02; ls=[]
    K=9
    for p in range(K):
        za=zt-(zt-zb)*p/K; zc=zt-(zt-zb)*(p+1.15)/K; ls+=[torso_ring(za,.012,44),torso_ring(zc,.026,44),torso_ring(zc,.016,44)]
    loops('lorica','iron',ls,lambda p:near(p,TORSO))
    for s,sx in (('l',1),('r',-1)):
        a=B['upperarm_'+s][0]
        for k in range(4):
            yk=lambda t:-.095+.19*t
            V_,F=grid(lambda u,v:a+Vector((sx*(-.085+k*.040+.048*v),yk(u)*(1.0+.08*k),.075-.018*k-.020*v+.010*(3-k)*.6-.55*abs(u-.5)**2*.26*(1+k*.45)+(.006 if v<.5 else 0))),8,1,False,sx>0); rigid('shoulder','iron',V_,F,'clavicle_'+s); parts[-1].W=[red({'clavicle_'+s:1-.2*k,'upperarm_'+s:.2*k,'spine_03':.15})]*len(V_)
    for s in 'lr': limb('greave','iron','calf_'+s,.04,.88,.010,rows=8,n=12,arc=1.9,child='foot_'+s)
    dome('iron',0); brim('iron',lambda a:(.012+.075*max(0,-math.cos(a))**2+.03*max(0,math.cos(a))**6,-.022*max(0,-math.cos(a))+.004))
    for sx in (-1,1):
        rigid('cheek','iron',*grid(lambda u,v:Vector((sx*(hw+.010-.018*v*v),hc.y-hl*(.05+.72*u*(1-.25*v)),hc.z+.01-.135*v)),4,5,False,sx>0),'head')
    crest('iron','plume',.02,.04,pw=.014); sword(.50,.026,'steelrust'); scutum('shield2')
    skip=lambda f: all(dom[i] in TORSO and wz-.05<V[i].z<zt-.02 for i in f) or all(dom[i]=='head' and V[i].z>hc.z+.04 for i in f)
elif WHO=='brute':
    skirt('rag','ragred',wz-.01,knz+.10,.016,.06,.03,9,60,rag=.5,seed=12); 
    loops('belt','bronzeplate',[torso_ring(wz-.02+z,o,48) for z,o in ((-.07,.002),(-.07,.030),(.07,.026),(.07,.002))],lambda p:near(p,TORSO))
    c_=Vector((0,cx(0).y,B['spine_03'][0].z+.06)); bandstrap('strap','leather',c_,Vector((.7,.05,.7)),.010,.075); bandstrap('strap','leather',c_,Vector((-.7,.05,.7)),.016,.075)
    for s in 'lr': limb('bracer','iron','lowerarm_'+s,.35,.98,.010,rows=6,n=14,child='hand_'+s); limb('greave','iron','calf_'+s,.06,.9,.012,rows=8,n=14,arc=2.1,child='foot_'+s)
    for s,sx in (('l',1),('r',-1)):
        a=B['upperarm_'+s][0]; out=(B['upperarm_'+s][1]-a).normalized()
        for k in range(3):
            nrm=(out*(.35+.5*k)+Vector((0,0,1-.2*k))).normalized(); u_=Vector((0,-1,0)); v_=nrm.cross(u_)
            def cap(u,v,rr=.165-.0*k,k=k): e=v*1.05; return a+out*(.035*k-.03)+(u_*math.cos(u*tau)+v_*math.sin(u*tau))*math.sin(e)*rr+nrm*(math.cos(e)*rr*.9+.0-.008*k)
            rigid('cap','iron',*grid(cap,18,5,True),'upperarm_'+s); parts[-1].W=[red({'upperarm_'+s:.45+.15*k,'clavicle_'+s:.55-.15*k})]*len(parts[-1].V)
    dome('iron',0); chin=min(V[i].z for i in body if dom[i]=='head' and V[i].y<hc.y-.05); visor('mask',chin-.02,1.9,.016,.06)
    rigid('hband','brass',*grid(lambda u,v:ell(u*tau,.0+.14*v,.005+.004*math.sin(pi*v)),28,2,True),'head'); crest('iron','iron',.03,.012)
    for sx in(-1,1):
        def horn(u,v): 
            a=v*1.5; c=hc+Vector((sx*(hw-.01+.15*math.sin(a)),0,hh*.45+.17*(1-math.cos(a)))); rr=.030*(1-v)+.002; t=Vector((sx*math.cos(a),0,math.sin(a))); s_=Vector((0,1,0)); q=t.cross(s_); return c+(s_*math.cos(u*tau)+q*math.sin(u*tau))*rr
        rigid('horn','bone',*grid(horn,10,9,True,sx<0),'head')
    sword(.95,.062,'steelrust',grip=.16,falx=1)
    skip=lambda f: all(dom[i]=='head' and V[i].z>chin+.02 for i in f)
elif WHO in('c1','c2'):
    zt=B['spine_03'][0].z+.17
    loops('tunic','toga',[torso_ring(zt-(zt-wz)*k/10,.016+.012*k/10,48,bt,.008,11,3) for k in range(11)],lambda p:near(p,TORSO))
    skirt('tunic2','toga',wz+.02,knz-(.05 if WHO=='c1' else .32),.028,.07,.03,10,56,seed=4)
    for s_ in 'lr': limb('sleeve','toga','upperarm_'+s_,-.05,.75,.020,rows=5,n=14,child='lowerarm_'+s_)
    c_=Vector((0,cx(0).y,B['spine_03'][0].z+.03)); bandstrap('drape','toga2',c_,Vector((.66,.10,.74)),.022,.22,.012)
    hi=max(v.z for v in hv)
    rigid('hair','hair',*grid(lambda u,v:hc+Vector((math.sin(u*tau)*(hw+.004)*math.cos(-.5+2.0*v),.018-math.cos(u*tau)*(hl+.004)*math.cos(-.5+2.0*v),.035+math.sin(-.5+2.0*v)*(hh-.01)+.03*max(0,math.cos(u*tau))*(1-v))),26,9,True),'head')
# body part
idx={};BV=[];BW=[];BF=[];BU=[]
eyes=sel(['helper-l-eye','helper-r-eye']) if WHO not in('hero','brute','c1','c2') else set()
def addp(f,u,F,U):
    o=[]
    for i in f:
        if i not in idx: idx[i]=len(BV); BV.append(V[i]); BW.append(W[i])
        o.append(idx[i])
    F.append(o);U.append(u)
for f,u in bf:
    if not skip(f): addp(f,u,BF,BU)
parts.insert(0,Part('body',BV,BF,BU,BW,'skin',1))
for nm,vs,m in (('eyes',eyes,'eye'),('teeth',sel(['helper-upper-teeth','helper-lower-teeth']) if eyes else set(),'teeth')):
    if vs:
        idx={};BV=[];BW=[];F=[];U_=[]
        for f,u in polys:
            if all(i in vs for i in f): addp(f,[(V[i].x,V[i].z) for i in f],F,U_)
        parts.append(Part(nm,BV,F,U_,[{'head':1.}]*len(BV),m))
if WHO=='hero': # caligae
    idx={};BV=[];BW=[];F=[];U_=[]
    vn={}
    for f,u in bf:
        nn=(V[f[1]]-V[f[0]]).cross(V[f[2]]-V[f[0]]); 
        for i in f: vn[i]=vn.get(i,Vector())+nn
    for f,u in bf:
        if all(dom[i] in('foot_l','foot_r','ball_l','ball_r','calf_l','calf_r') and V[i].z<.115 for i in f) and not (all(dom[i].startswith('ball') and V[i].z>.02 for i in f)): addp(f,[(V[i].x+V[i].z,V[i].y) for i in f],F,U_)
    inv={v:k for k,v in idx.items()}; BV=[p+vn[inv[i]].normalized()*.005-Vector((0,0,.004)) for i,p in enumerate(BV)]; parts.append(Part('shoe','leather' and BV,F,U_,BW,'leather'))
# ======== Blender assembly
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete()
sc=bpy.context.scene
def load(p,nc=False):
    i=bpy.data.images.load(p,check_existing=True); i.colorspace_settings.name='Non-Color' if nc else 'sRGB'; return i
MATS={}
def material(m):
    if m in MATS: return MATS[m][0]
    M=bpy.data.materials.new(m); M.use_nodes=True; nt=M.node_tree; nt.nodes.clear(); N=nt.nodes.new; L=nt.links.new
    out=N('ShaderNodeOutputMaterial'); bs=N('ShaderNodeBsdfPrincipled'); L(bs.outputs[0],out.inputs[0]); uv=N('ShaderNodeUVMap'); uv.uv_map='src'; ob=N('ShaderNodeTexCoord')
    def tex(p,nc,sc_=1,rep=True):
        t=N('ShaderNodeTexImage'); t.image=load(p,nc); mp_=N('ShaderNodeMapping'); mp_.inputs['Scale'].default_value=(sc_,sc_,sc_); L(uv.outputs[0],mp_.inputs[0]); L(mp_.outputs[0],t.inputs[0]); return t.outputs[0]
    def noise(s,d=6,r=.6,src=None):
        n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=s; n.inputs['Detail'].default_value=d; n.inputs['Roughness'].default_value=r; L(ob.outputs['Object'],n.inputs['Vector']); return n.outputs[0]
    def ramp(x,a,b):
        n=N('ShaderNodeMapRange'); n.interpolation_type='SMOOTHSTEP'; n.inputs[1].default_value=a;n.inputs[2].default_value=b; L(x,n.inputs[0]); return n.outputs[0]
    def mix(f,a,b,mode='MIX'):
        n=N('ShaderNodeMix'); n.data_type='RGBA'; n.blend_type=mode
        for v,i in((f,0),(a,6),(b,7)):
            if hasattr(v,'links') or not isinstance(v,(int,float,tuple)): L(v,n.inputs[i])
            else: n.inputs[i].default_value=v if i==0 else (*v,1)
        return n.outputs[2]
    def math_(op,a,b):
        n=N('ShaderNodeMath'); n.operation=op
        for v,i in((a,0),(b,1)):
            if isinstance(v,(int,float)): n.inputs[i].default_value=v
            else: L(v,n.inputs[i])
        return n.outputs[0]
    def bump(h,s,d=.004,base=None):
        n=N('ShaderNodeBump'); n.inputs['Strength'].default_value=s; n.inputs['Distance'].default_value=d; L(h,n.inputs['Height']); 
        if base: L(base,n.inputs['Normal'])
        return n.outputs[0]
    def nmap(p,s,sc_=1):
        n=N('ShaderNodeNormalMap'); n.uv_map='src'; n.inputs['Strength'].default_value=s; L(tex(p,True,sc_),n.inputs['Color']); return n.outputs[0]
    col=(.5,.5,.5);rough=.6;metal=0.;nor=None
    sep=N('ShaderNodeSeparateXYZ'); L(ob.outputs['Object'],sep.inputs[0]); zz=sep.outputs[2]
    if m=='skin':
        c=tex(U+SP['skin'],False); nor=nmap(U+'skins02_cc0/skins/mindfront_aksel_skin/Aksel_Skin_NRM.png',1.0)
        if WHO in('c1','c2'): col=mix(1.,c,SP['tint'],'MULTIPLY'); rough=.6
        elif WHO=='hero':
            col=mix(1.,c,SP['tint'],'MULTIPLY'); col=mix(ramp(math_('MULTIPLY',noise(9),ramp(zz,1.1,.0)),.18,.42),col,(.32,.22,.13)); col=mix(math_('MULTIPLY',ramp(noise(5.5,8,.7),.60,.70),.55),col,(.20,.02,.012))
            rough=math_('ADD',.36,math_('MULTIPLY',noise(40),.22)); nor=bump(noise(260,3),.12,.001,nor)
        else:
            hs=N('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=.42 if WHO!='z2' else .55; L(c,hs.inputs['Color']); col=mix(1.,hs.outputs[0],SP['tint'],'MULTIPLY'); col=mix(1.,col,(.92,.92,.92) if WHO!='z2' else (1.05,1.05,1.05),'MULTIPLY')
            col=mix(math_('MULTIPLY',ramp(noise(7,8,.7),.42,.64),.72),col,(.13,.14,.095)); col=mix(math_('MULTIPLY',ramp(noise(13,9,.75),.57,.66),.75),col,(.15,.035,.03)) # bruised rot
            vein=N('ShaderNodeTexVoronoi'); vein.feature='DISTANCE_TO_EDGE'; vein.inputs['Scale'].default_value=17; L(ob.outputs['Object'],vein.inputs['Vector']); nd=N('ShaderNodeTexNoise'); 
            col=mix(math_('MULTIPLY',ramp(vein.outputs[0],.05,.0),math_('MULTIPLY',ramp(noise(4),.5,.6),.5)),col,(.10,.09,.13))
            # blood round mouth / chest / hands
            g=N('ShaderNodeVectorMath'); g.operation='DISTANCE'; L(ob.outputs['Object'],g.inputs[0]); mth=Vector((0,min(v.y for v in hv)+.01,eye.z-.075)); g.inputs[1].default_value=mth
            bl=math_('ADD',math_('MULTIPLY',ramp(g.outputs['Value'],.085,.015),.62),math_('MULTIPLY',ramp(g.outputs['Value'],.46,.1),.40)); bl=ramp(math_('ADD',bl,math_('MULTIPLY',math_('SUBTRACT',noise(22,9,.75),.5),2.1)),.44,.60)
            xa=N('ShaderNodeMath'); xa.operation='ABSOLUTE'; L(sep.outputs[0],xa.inputs[0]); hx=abs(B['hand_l'][0].x); hb=ramp(math_('ADD',xa.outputs[0],math_('MULTIPLY',math_('SUBTRACT',noise(20,8),.5),.22)),hx-.05,hx+.05)
            blood=math_('MAXIMUM',bl,math_('MULTIPLY',hb,.8)); col=mix(math_('MULTIPLY',blood,.93),col,(.062,.006,.005))
            ey=N('ShaderNodeVectorMath'); ey.operation='DISTANCE'; cb=N('ShaderNodeCombineXYZ'); L(xa.outputs[0],cb.inputs[0]);L(sep.outputs[1],cb.inputs[1]);L(zz,cb.inputs[2]); L(cb.outputs[0],ey.inputs[0]); el=[V[i] for i in sel(['helper-l-eye'])]; ec=sum(el,Vector())/len(el); ey.inputs[1].default_value=(abs(ec.x),ec.y-.02,ec.z)
            col=mix(math_('MULTIPLY',ramp(ey.outputs['Value'],.045,.018),.78),col,(.055,.035,.035))
            rough=math_('SUBTRACT',math_('ADD',.55,math_('MULTIPLY',noise(30),.2)),math_('MULTIPLY',blood,.38)); nor=bump(noise(28,9,.7),.55,.005,nor)
    elif m=='eye': col=mix(ramp(noise(150,2),.5,.62),(.72,.70,.60),(.5,.28,.22)); rough=.15
    elif m=='teeth': col=mix(ramp(noise(120,3),.4,.6),(.50,.42,.26),(.22,.10,.06)); rough=.35
    elif m in('bronze','brass','helm','bronzeplate','manica','grille'):
        pat=ramp(noise(8,8,.7),.44,.66); col=mix(pat,(.78,.50,.22) if m!='helm' else (.74,.52,.27),(.22,.14,.075)); col=mix(math_('MULTIPLY',ramp(noise(19,8,.7),.60,.68),.5),col,(.17,.24,.18)); metal=math_('SUBTRACT',1.,math_('MULTIPLY',pat,.30)); rough=math_('ADD',.24,math_('MULTIPLY',noise(26,8,.75),.36)); hh__=noise(34,4,.5); nor=bump(hh__,.35,.004); nor=bump(noise(220,2),.10,.001,nor)
        if m in('bronzeplate','manica'):
            w=N('ShaderNodeTexWave'); w.wave_type='BANDS'; w.bands_direction='X' if m=='bronzeplate' else 'X'; w.inputs['Scale'].default_value=7 if m=='bronzeplate' else 11; L(uv.outputs[0],w.inputs['Vector']); nor=bump(ramp(w.outputs[1],.02,.22),.9,.006,nor); col=mix(ramp(w.outputs[1],.10,.0),col,(.05,.03,.02))
        if m=='grille':
            sx=N('ShaderNodeSeparateXYZ');L(ob.outputs['Object'],sx.inputs[0]); an=N('ShaderNodeMath'); an.operation='ARCTAN2'; L(sx.outputs[0],an.inputs[0]); yy=math_('SUBTRACT',hc.y,sx.outputs[1]); L(yy,an.inputs[1])
            cc=N('ShaderNodeCombineXYZ'); L(math_('MULTIPLY',an.outputs[0],.11/.0135),cc.inputs[0]); L(math_('MULTIPLY',sx.outputs[2],1/.0135),cc.inputs[1]); fr=N('ShaderNodeVectorMath'); fr.operation='FRACTION'; L(cc.outputs[0],fr.inputs[0]); ds=N('ShaderNodeVectorMath'); ds.operation='DISTANCE'; L(fr.outputs[0],ds.inputs[0]); ds.inputs[1].default_value=(.5,.5,0)
            hole=ramp(ds.outputs['Value'],.36,.28); aa=N('ShaderNodeMath');aa.operation='ABSOLUTE';L(an.outputs[0],aa.inputs[0]); reg=math_('MULTIPLY',math_('MULTIPLY',ramp(aa.outputs[0],.98,.94),ramp(aa.outputs[0],.10,.14)),math_('MULTIPLY',ramp(sx.outputs[2],eye.z+.028,eye.z+.022),ramp(sx.outputs[2],eye.z-.048,eye.z-.042))); hole=math_('MULTIPLY',hole,reg); col=mix(hole,col,(.004,.003,.003)); metal=math_('MULTIPLY',metal,math_('SUBTRACT',1,hole)); nor=bump(hole,-.8,.006,nor)
    elif m in('steel','steelrust','iron','mask'):
        r_=ramp(noise(14,9,.72),.50 if m!='steel' else .66,.72 if m!='steel' else .84); col=mix(r_,(.60,.59,.57) if 'steel' in m else (.34,.33,.32),(.17,.075,.035)); metal=math_('SUBTRACT',1,math_('MULTIPLY',r_,.75)); rough=math_('ADD',math_('ADD',.20 if m=='steel' else .34,math_('MULTIPLY',noise(30,8),.25)),math_('MULTIPLY',r_,.3)); nor=bump(noise(40,8,.6),.3 if 'steel' in m else .5,.003)
        if m in('steelrust','mask'): col=mix(ramp(noise(6,8,.7),.5,.6),col,(.12,.008,.006))
        if m=='mask':
            sx=N('ShaderNodeSeparateXYZ');L(ob.outputs['Object'],sx.inputs[0]); ab=N('ShaderNodeMath');ab.operation='ABSOLUTE';L(sx.outputs[0],ab.inputs[0]); sl=math_('MULTIPLY',ramp(math_('ABSOLUTE',math_('SUBTRACT',sx.outputs[2],eye.z),0),.011,.007),math_('MULTIPLY',ramp(ab.outputs[0],.012,.017),ramp(ab.outputs[0],.062,.057))); col=mix(sl,col,(.002,.002,.002)); metal=math_('MULTIPLY',metal,math_('SUBTRACT',1,sl)); rough=math_('ADD',rough,sl)
        if m=='steel': col=mix(math_('MULTIPLY',ramp(noise(11,8,.7),.58,.66),.8),col,(.14,.01,.008))
    elif m=='leather': c=tex(T+'brown_leather_diff.jpg',False,3.); col=mix(1.,c,(.62,.47,.36),'MULTIPLY'); col=mix(ramp(noise(12),.45,.75),col,(.05,.03,.02)); rough=.58; nor=nmap(T+'brown_leather_nor.jpg',1.3,3.)
    elif m in('redcloth','rag','ragred'):
        c=tex(T+'rough_linen_diff.jpg',False,5.); bwn=N('ShaderNodeRGBToBW'); L(c,bwn.inputs[0]); k=math_('MULTIPLY',bwn.outputs[0],2.2); base={'redcloth':(.27,.020,.016),'rag':(.25,.19,.12),'ragred':(.13,.030,.022)}[m]; col=mix(1.,(base),k,'MULTIPLY'); col=mix(math_('MULTIPLY',ramp(noise(7,8,.7),.45,.7),.75 if m!='redcloth' else .35),col,(.10,.07,.045)); rough=.93; nor=nmap(T+'rough_linen_nor.jpg',.9,5.)
        if m!='redcloth': col=mix(ramp(noise(5,8,.7),.57,.62),col,(.09,.008,.006))
    elif m in('toga','toga2','hair'): col=(.8,.8,.8); rough=.95
    elif m=='plume':
        w=noise(1); mp2=N('ShaderNodeMapping'); mp2.inputs['Scale'].default_value=(260,160,14); L(ob.outputs['Object'],mp2.inputs[0]); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1; L(mp2.outputs[0],n.inputs['Vector']); col=mix(ramp(n.outputs[0],.35,.65),(.10,.006,.006),(.46,.03,.02)); rough=.7; nor=bump(n.outputs[0],1.,.008)
    elif m=='bone': col=mix(ramp(noise(30,8),.4,.7),(.52,.42,.27),(.17,.10,.05)); rough=.5; nor=bump(noise(60,5),.3,.002)
    elif m=='shieldback': c=tex(T+'brown_planks_03_diff.jpg',False,1.6); col=mix(1.,c,(.75,.55,.4),'MULTIPLY'); rough=.8; nor=nmap(T+'brown_planks_03_nor.jpg',1.,1.6)
    elif m in('shield','shield2'):
        c=tex(S+'/prod/shield.png',False); col=c if m=='shield' else mix(1.,c,(.45,.40,.35),'MULTIPLY'); wear=ramp(noise(9,9,.75),.56 if m=='shield' else .47,.66); col=mix(math_('MULTIPLY',wear,.85),col,(.15,.095,.055)); rough=math_('ADD',.42,math_('MULTIPLY',noise(20,8),.35)); nor=bump(noise(24,8,.7),.45,.004)
        if m=='shield2': col=mix(ramp(noise(5,8,.7),.56,.6),col,(.09,.008,.006))
    for v,i in((col,'Base Color'),(rough,'Roughness'),(metal,'Metallic')):
        if isinstance(v,(int,float)): bs.inputs[i].default_value=v
        elif isinstance(v,tuple): bs.inputs[i].default_value=(*v,1)
        else: L(v,bs.inputs[i])
    if nor: L(nor,bs.inputs['Normal'])
    em=N('ShaderNodeEmission'); MATS[m]=(M,col,rough,metal,bs,em,out); return M
OB=[]
amt={'body':1}
for p in parts:
    me=bpy.data.meshes.new(p.name); me.from_pydata([tuple(v) for v in p.V],[],p.F); l=me.uv_layers.new(name='src'); l.data.foreach_set('uv',[c for u in p.uv for x in u for c in x]); me.materials.append(material(p.mat)); o=bpy.data.objects.new(p.name,me); sc.collection.objects.link(o)
    for b in KEEP: o.vertex_groups.new(name=b)
    for i,w in enumerate(p.W):
        for k,x in w.items(): o.vertex_groups[k].add([i],x,'REPLACE')
    for q in me.polygons:q.use_smooth=True
    OB.append(o)
bo=OB[0]; bpy.context.view_layer.objects.active=bo
if WHO in('c1','c2'):
    exec(open(S+'/prod/crowd.py').read()); sys.exit()
ref=bo.copy(); ref.data=bo.data.copy(); sc.collection.objects.link(ref)
nt_=sum(len(p.vertices)-2 for p in bo.data.polygons); m_=bo.modifiers.new('d','DECIMATE'); m_.ratio=min(1,SP['body_tris']/nt_); bpy.ops.object.select_all(action='DESELECT'); bo.select_set(True); bpy.ops.object.modifier_apply(modifier='d')
m_=bo.modifiers.new('dt','DATA_TRANSFER'); m_.object=ref; m_.use_loop_data=True; m_.data_types_loops={'CUSTOM_NORMAL'}; m_.loop_mapping='POLYINTERP_NEAREST'; bpy.ops.object.modifier_apply(modifier='dt'); bpy.data.objects.remove(ref)
for o in OB[1:]:
    me=o.data; bpy.context.view_layer.objects.active=o
    me.set_sharp_from_angle(angle=math.radians(38))
bpy.ops.object.select_all(action='DESELECT')
for o in OB:o.select_set(True)
bpy.context.view_layer.objects.active=bo; bpy.ops.object.join(); ob=bo; ob.name='char_'+WHO; me=ob.data
print('TRIS',WHO,sum(len(p.vertices)-2 for p in me.polygons),'mats',len(me.materials))
at=me.uv_layers.new(name='atlas'); src=me.uv_layers['src']; a=np.zeros(len(at.data)*2,np.float32); src.data.foreach_get('uv',a); at.data.foreach_set('uv',a); me.uv_layers.active=at
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
bpy.ops.mesh.select_all(action='DESELECT'); 
bpy.ops.object.mode_set(mode='OBJECT'); si=[i for i,m in enumerate(me.materials) if m.name.startswith('skin') or m.name.startswith('shield')]
bpy.ops.object.mode_set(mode='EDIT')
ob.active_material_index=0; bpy.ops.mesh.select_all(action='SELECT')
for i in si: ob.active_material_index=i; bpy.ops.object.material_slot_deselect()
bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=.002)
bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=.002,rotate=True)
bpy.ops.object.mode_set(mode='OBJECT')
RES=(1024 if FAST else 2048)
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.use_denoising=False; w=bpy.data.worlds.new('w'); sc.world=w
def bake(kind,typ,spp,nc):
    im=bpy.data.images.new(kind,RES,RES,float_buffer=True,alpha=True); im.colorspace_settings.name='Non-Color'
    for M,c,r,mt,bs,em,out in MATS.values():
        nt=M.node_tree; n=nt.nodes.new('ShaderNodeTexImage'); n.image=im; 
        for x in nt.nodes:x.select=False
        n.select=True; nt.nodes.active=n
        if typ=='EMIT':
            v={'col':c,'rough':r,'metal':mt}[kind]; 
            for l in list(em.inputs[0].links): nt.links.remove(l)
            if isinstance(v,(int,float)): em.inputs[0].default_value=(v,v,v,1)
            elif isinstance(v,tuple): em.inputs[0].default_value=(*v,1)
            else: nt.links.new(v,em.inputs[0])
            nt.links.new(em.outputs[0],out.inputs[0])
        else: nt.links.new(bs.outputs[0],out.inputs[0])
    sc.cycles.samples=spp; bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active=ob
    bpy.ops.object.bake(type=typ,margin=8,use_clear=True); a=np.zeros(RES*RES*4,np.float32); im.pixels.foreach_get(a); return a.reshape(RES,RES,4)[::-1,:,:3]
from PIL import Image
col=bake('col','EMIT',4,0); ro=bake('rough','EMIT',2,1)[...,0]; mt=bake('metal','EMIT',2,1)[...,0]; nr=bake('n','NORMAL',2,1); ao=bake('ao','AO',12 if FAST else 32,1)[...,0]
OUT=S+'/prod/c/'; os.makedirs(OUT,exist_ok=True)
srgb=lambda x:np.where(x<.0031308,x*12.92,1.055*np.clip(x,1e-6,1)**(1/2.4)-.055)
from scipy.ndimage import gaussian_filter as gf
ao=gf(ao,1.2); col=np.clip(col,0,1)*(.35+.65*ao[...,None])
sv=lambda a,n:Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).save(OUT+WHO+n)
sv(srgb(col),'_col.png'); sv(np.stack([ao,np.clip(ro,.05,1),np.clip(mt,0,1)],2),'_orm.png'); sv(nr,'_nor.png')
# final material for export & preview
F=bpy.data.materials.new('m_'+WHO); F.use_nodes=True; nt=F.node_tree; nt.nodes.clear(); o_=nt.nodes.new('ShaderNodeOutputMaterial'); b=nt.nodes.new('ShaderNodeBsdfPrincipled'); nt.links.new(b.outputs[0],o_.inputs[0])
ti=[]
for n,nc in(('_col',0),('_orm',1),('_nor',1)):
    t=nt.nodes.new('ShaderNodeTexImage'); t.image=load(OUT+WHO+n+'.png',bool(nc)); u=nt.nodes.new('ShaderNodeUVMap'); u.uv_map='atlas'; nt.links.new(u.outputs[0],t.inputs[0]); ti.append(t)
nt.links.new(ti[0].outputs[0],b.inputs['Base Color']); sp=nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(ti[1].outputs[0],sp.inputs[0]); nt.links.new(sp.outputs[1],b.inputs['Roughness']); nt.links.new(sp.outputs[2],b.inputs['Metallic']); nm=nt.nodes.new('ShaderNodeNormalMap'); nm.uv_map='atlas'; nt.links.new(ti[2].outputs[0],nm.inputs['Color']); nt.links.new(nm.outputs[0],b.inputs['Normal'])
me.materials.clear(); me.materials.append(F)
for p in me.polygons:p.material_index=0
me.uv_layers.remove(me.uv_layers['src'])
# armature: identity-oriented simple bones (all +Z) -> easy runtime
arm=bpy.data.armatures.new('rig'); ro_=bpy.data.objects.new('rig',arm); sc.collection.objects.link(ro_); bpy.context.view_layer.objects.active=ro_; bpy.ops.object.mode_set(mode='EDIT')
for b_ in KEEP:
    e=arm.edit_bones.new(b_); e.head=B[b_][0]; e.tail=B[b_][0]+Vector((0,.05,0)); e.roll=0
for b_ in KEEP:
    if B[b_][2]: arm.edit_bones[b_].parent=arm.edit_bones[B[b_][2]]
bpy.ops.object.mode_set(mode='OBJECT'); ob.parent=ro_; mo=ob.modifiers.new('a','ARMATURE'); mo.object=ro_
info['bones']={b_:[list(B[b_][0]),list(B[b_][1]),B[b_][2]] for b_ in KEEP}; info['height']=H
json.dump(info,open(OUT+WHO+'.json','w'))
bpy.ops.wm.save_as_mainfile(filepath=OUT+WHO+'.blend')
view.shoot(OUT+WHO+'_v',[((1.3,-3.3,1.5),(0,0,H*.52),46),((-1.2,3.3,1.6),(0,0,H*.52),46),((.5,-1.0,H-.1),(0,0,H-.22),50)],res=(520,720),samples=20)
