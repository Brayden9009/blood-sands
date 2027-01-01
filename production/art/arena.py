import bpy,math,numpy as np,sys,random
from mathutils import Vector
S='/tmp/claude-0/s/037886986156/scratchpad'; T=S+'/dl/tex/'
MODE=sys.argv[1] if len(sys.argv)>1 else 'prev'
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; rnd=random.Random(5)
pi=math.pi; tau=2*pi
TILE={'podium':4.0,'seat':3.2,'red':4.0,'wood':2.0,'marble':3.0,'metal':1.2,'sand':5.0,'cloth':3.0}
TEX={'podium':'large_sandstone_blocks_01','seat':'grey_plaster_02','red':'red_plaster_weathered','wood':'medieval_wood','marble':'marble_rock_02','metal':'rust_coarse_01','sand':'coast_sand_01'}
# part: verts, faces, uv per loop, lightmap uv per loop or None, material
parts=[]
def pol(r,a,z): return (r*math.sin(a),r*math.cos(a),z)     # a=0 north (+y)
LATHE_H=0.44  # lightmap fraction for lathe chart
prof=[]; 
def build(name,mat,quads,uv0,uv1=None): parts.append((name,mat,quads,uv0,uv1))
N=120; NP=40
GATES=[0,pi/2,pi,3*pi/2]; GW=1.9; GH=2.35  # half-width, spring height -> arch top = GH+GW*.55
R0=19.0; PH=3.6
def gate_off(a,r=R0):
    best=min(((a-g+pi)%tau-pi for g in GATES),key=abs); return best*r
def archz(x):
    x=abs(x); return 0 if x>=GW else GH+math.sqrt(max(0,1-(x/GW)**2))*1.0
# lathe profile  (r,z,mat)  inner->outer going up
P=[(R0,PH,None)]
def seg(r,z,m): P.append((r,z,m))
seg(R0-.16,PH,'marble'); seg(R0-.16,PH+.18,'marble'); seg(R0-.02,PH+.26,'marble'); 
seg(R0+.0,PH+.95,'marble'); seg(R0-.06,PH+.95,'marble'); seg(R0-.06,PH+1.07,'marble'); seg(R0+.34,PH+1.07,'marble'); seg(R0+.34,PH+.1,'marble')
seg(R0+1.9,PH+.1,'seat')
r,z=R0+1.9,PH+.1
ROWS=[]
for i in range(10):
    z+=.46; seg(r,z,'seat'); ROWS.append((r+.28,z)); r+=.78; seg(r,z,'seat')
r+=.9; seg(r,z,'seat'); z0=z; 
seg(r,z+.3,'marble'); seg(r+.06,z+.3,'marble'); z+=2.5; seg(r+.06,z,'red'); seg(r-.14,z,'marble'); seg(r-.14,z+.28,'marble'); z+=.28
r+=1.4; seg(r,z,'seat')
for i in range(8):
    z+=.52; seg(r,z,'seat'); ROWS.append((r+.28,z)); r+=.78; seg(r,z,'seat')
seg(r+.9,z,'seat'); r+=.9; RT,ZT=r,z
seg(r,z+.5,'marble'); r+=3.0; seg(r,z+.5,'seat'); seg(r,z+6.6,'red')
RO,ZO=r,z+6.6
L=[0]
for a,b in zip(P,P[1:]): L.append(L[-1]+math.hypot(b[0]-a[0],b[1]-a[1])+.03)
WALLL=PH; TOT=WALLL+L[-1]+.1
def lv(l): return (l/TOT)*LATHE_H*.985+.004
# podium wall grid with gate openings
xs=[]
for k in range(N):
    a0=k/N*tau; sub=1
    if any(abs(((a0+tau/N/2)-g+pi)%tau-pi)*R0<GW+.95 for g in GATES): sub=8
    xs+= [a0+j/sub*tau/N for j in range(sub)]
xs.append(tau)
q=[];u0=[];u1=[]
def q4(l,uu,ll,p,uv,lm): l.append(p);uu.append(uv);ll.append(lm)
for a,b in zip(xs,xs[1:]):
    ga,gb=archz(gate_off(a+1e-6)),archz(gate_off(b-1e-6))
    if ga==0 and gb==0: bands=[(0,.5),(.5,PH)]
    else: bands=[(None,PH)]
    pn=int(((a+b)/2/tau)*NP)*.37; fl=-1 if int(((a+b)/2/tau)*NP)%2 else 1
    for z0_,z1 in bands:
        za,zb=(ga,gb) if z0_ is None else (z0_,z0_)
        q4(q,u0,u1,[pol(R0,a,za),pol(R0,b,zb),pol(R0,b,z1),pol(R0,a,z1)],
           [(fl*a*R0/4+pn,za/4),(fl*b*R0/4+pn,zb/4),(fl*b*R0/4+pn,z1/4),(fl*a*R0/4+pn,z1/4)],[(a/tau,lv(za)),(b/tau,lv(zb)),(b/tau,lv(z1)),(a/tau,lv(z1))])
build('wall','podium',q,u0,u1)
bym={}
for i,(p0,p1) in enumerate(zip(P,P[1:])):
    m=p1[2]; d=bym.setdefault(m,([],[],[])); t=TILE[m]; n=N if p1[0]<R0+12 else N*3//4
    for k in range(n):
        a,b=k/n*tau,(k+1)/n*tau; rr=(p0[0]+p1[0])/2
        l0,l1=WALLL+.05+L[i],WALLL+.05+L[i+1]-.03
        q4(*d,[pol(p0[0],a,p0[1]),pol(p0[0],b,p0[1]),pol(p1[0],b,p1[1]),pol(p1[0],a,p1[1])],[(a*rr/t,l0/t),(b*rr/t,l0/t),(b*rr/t,l1/t),(a*rr/t,l1/t)],[(a/tau,lv(l0)),(b/tau,lv(l0)),(b/tau,lv(l1)),(a/tau,lv(l1))])
for m,d in bym.items(): build('lathe_'+m,m,*d)
# ---- misc geometry (smart uv lightmap)
misc={}
def add(m,ps):
    d=misc.setdefault(m,([],[])); t=TILE[m]
    for p in ps:
        v=[Vector(x) for x in p]; nn=(v[1]-v[0]).cross(v[2]-v[0]); ax=max(range(3),key=lambda i:abs(nn[i]))
        d[0].append(p); 
        if ax==2: uv=[(x[0]/t,x[1]/t) for x in p]
        else:
            h=Vector((nn.x,nn.y,0)); 
            tdir=Vector((-h.y,h.x,0)).normalized() if h.length>1e-9 else Vector((1,0,0)); uv=[(Vector(x).dot(tdir)/t,x[2]/t) for x in p]
        d[1].append(uv)
def box(m,c,ax,ay,hx,hy,z0,z1,skip_bottom=True,taper=0):
    c=Vector(c);ax=Vector(ax);ay=Vector(ay)
    f=lambda sx,sy,z,k:tuple(c+ax*sx*(hx-k)+ay*sy*(hy-k)+Vector((0,0,z)))
    b=[f(-1,-1,z0,0),f(1,-1,z0,0),f(1,1,z0,0),f(-1,1,z0,0)];t=[f(-1,-1,z1,taper),f(1,-1,z1,taper),f(1,1,z1,taper),f(-1,1,z1,taper)]
    ps=[[b[i],b[(i+1)%4],t[(i+1)%4],t[i]] for i in range(4)]+[t]
    if not skip_bottom: ps.append(b[::-1])
    add(m,ps)
def fr(a): # radial outwards, tangent
    return Vector((math.sin(a),math.cos(a),0)),Vector((math.cos(a),-math.sin(a),0))
def cyl(m,c,prof,n=10):
    ps=[]
    for (r0,z0),(r1,z1) in zip(prof,prof[1:]):
        for k in range(n):
            a,b=k/n*tau,(k+1)/n*tau
            ps.append([(c[0]+r0*math.cos(a),c[1]+r0*math.sin(a),z0),(c[0]+r0*math.cos(b),c[1]+r0*math.sin(b),z0),(c[0]+r1*math.cos(b),c[1]+r1*math.sin(b),z1),(c[0]+r1*math.cos(a),c[1]+r1*math.sin(a),z1)])
    add(m,ps)
# plinth + pilasters
NP=40
for k in range(NP):
    a=k/NP*tau
    if abs(gate_off(a))<GW+1.5: continue
    o,t=fr(a); c=o*(R0-.02)
    box('marble',c,t,o,.34,.20,0,.5,taper=.04); box('marble',c,t,o,.25,.13,.5,PH-.34); box('marble',c,t,o,.33,.20,PH-.34,PH-.16); box('marble',c,t,o,.38,.24,PH-.16,PH+.02,False)
# gates
for g in GATES:
    o,t=fr(g)
    for s in (-1,1):
        c=o*(R0-.12)+t*s*(GW+.48); box('marble',c,t,o,.5,.42,0,.55,taper=.05); box('marble',c,t,o,.4,.32,.55,PH-.2); box('marble',c,t,o,.52,.44,PH-.2,PH+.15,False)
        # tunnel side walls
        w=t*s*GW; a0=o*(R0-.02)+w; a1=o*(R0+7)+w
        p=[tuple(a0),tuple(a1),tuple(a1+Vector((0,0,GH))),tuple(a0+Vector((0,0,GH)))]; add('podium',[p if s>0 else p[::-1]])
        # statue pedestal tops handled at runtime
    # vault & voussoirs
    K=12
    for i in range(K):
        t0,t1=pi*i/K,pi*(i+1)/K
        f=lambda th,rr,k=0:tuple(t*math.cos(th)*(GW+k)+o*rr+Vector((0,0,GH+math.sin(th)*(1.0+k))))
        add('podium',[[f(t0,R0-.02),f(t0,R0+7),f(t1,R0+7),f(t1,R0-.02)]])
        add('marble',[[f(t0,R0-.14),f(t1,R0-.14),f(t1,R0-.14,.30),f(t0,R0-.14,.30)][::-1],[f(t0,R0-.14,.30),f(t0,R0+.05,.30),f(t1,R0+.05,.30),f(t1,R0-.14,.30)][::-1],[f(t0,R0-.14),f(t0,R0+.05),f(t1,R0+.05),f(t1,R0-.14)]])
    e=o*(R0+7); add('podium',[[tuple(e-t*GW),tuple(e+t*GW),tuple(e+t*GW+Vector((0,0,3.5))),tuple(e-t*GW+Vector((0,0,3.5)))]])
    fl=.012; add('podium',[[tuple(o*(R0+.3)-t*GW+Vector((0,0,fl))),tuple(o*(R0+.3)+t*GW+Vector((0,0,fl))),tuple(e+t*GW+Vector((0,0,fl))),tuple(e-t*GW+Vector((0,0,fl)))]])
    # raised portcullis tips
    for i in range(7):
        x=-GW+.25+i*(2*GW-.5)/6; zt=GH+math.sqrt(1-(x/GW)**2)
        box('metal',o*(R0+.55)+t*x,t,o,.035,.035,zt-.55,zt+.2,False)
    box('metal',o*(R0+.55),t,o,GW*.8,.03,GH+.38,GH+.46,False)
    # box tribune above the gate N / S
    box('marble',o*(R0-.05),t,o,2.6,.18,PH+.95,PH+1.25,False)
# radial stairs in cavea
for k in range(16):
    a=(k+.5)/16*tau; o,t=fr(a)
    rr,zz=R0+1.9,PH+.1
    for i in range(10): box('marble',o*(rr+.02),t,o,.55,.24,zz,zz+.23); rr+=.78; zz+=.46
    rr=[p for p in ROWS][10][0]-.28; zz=ROWS[10][1]-.52
    for i in range(8): box('marble',o*(rr+.02),t,o,.55,.24,zz,zz+.26); rr+=.78; zz+=.52
    # vomitorium doors in the baltheus
    rb=ROWS[9][0]+.5+.9; zb=ROWS[9][1]
    box('marble',o*(rb+.04),t,o,.95,.12,zb,zb+2.3); 
    c=o*(rb-.09); add('metal',[[tuple(c-t*.68+Vector((0,0,zb+.01))),tuple(c+t*.68+Vector((0,0,zb+.01))),tuple(c+t*.68+Vector((0,0,zb+2.0))),tuple(c-t*.68+Vector((0,0,zb+2.0)))][::-1]])
# top colonnade
NC=48; rc=RT+.55
for k in range(NC):
    a=(k+.5)/NC*tau; o,t=fr(a); z=ZT+.5
    box('marble',o*rc,t,o,.38,.38,z,z+.2)
    cyl('marble',o*rc,[(.34,z+.2),(.36,z+.3),(.29,z+.42),(.275,z+2.2),(.24,z+4.3),(.27,z+4.35),(.25,z+4.45),(.40,z+4.85)],10)
    box('marble',o*rc,t,o,.42,.42,z+4.85,z+5.0,False)
ent=[]
Zc=ZT+.5+5.0
for (r0,z0),(r1,z1) in zip([(rc+.36,Zc),(rc-.36,Zc),(rc-.36,Zc+.55),(rc-.5,Zc+.6),(rc-.5,Zc+.85),(RO+.1,Zc+1.05)],[(rc-.36,Zc),(rc-.36,Zc+.55),(rc-.5,Zc+.6),(rc-.5,Zc+.85),(RO+.1,Zc+1.05),(RO+.1,Zc+.9)]):
    for k in range(96):
        a,b=k/96*tau,(k+1)/96*tau; ent.append([pol(r0,a,z0),pol(r0,b,z0),pol(r1,b,z1),pol(r1,a,z1)])
add('marble',ent)
# under-roof
add('wood',[[pol(rc+.36,a,Zc+.3),pol(rc+.36,b,Zc+.3),pol(RO,b,Zc+.3),pol(RO,a,Zc+.3)] for a,b in [(k/48*tau,(k+1)/48*tau) for k in range(48)]])
# masts + velarium
NM=32; ZM=Zc+1.0
cloth_q=[];cloth_u=[]
def vel(a,s,w): # s 0 outer..1 inner, w -1..1 across
    r=RO-.4-(RO-.4-24.0)*s; z=ZM+2.6-1.6*s-1.5*math.sin(pi*s)*(.6)-.55*(1-w*w)*(.4+.6*math.sin(pi*min(1,s*1.0)))
    return r,z
SUNAZ=None
for k in range(NM):
    a=k/NM*tau; o,t=fr(a); cyl('wood',o*(RO-.2),[(.13,Zc+.9),(.08,ZM+3.6)],6)
    am=(k+.5)/NM*tau
    if k in (3,4,11,18,19,20,27): continue     # furled awnings -> sun shafts
    ns,nw=8,5; end=1 if k%5 else .62
    for i in range(ns):
        for j in range(nw):
            def pt(i,j):
                w=-1+2*j/nw; r,z=vel(am,i/ns*end,w); aa=am+w*(tau/NM/2)*.94; return pol(r,aa,z)
            cloth_q.append([pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j)]); cloth_u.append([(j/nw,i/ns*end*4),((j+1)/nw,i/ns*end*4),((j+1)/nw,(i+1)/ns*end*4),(j/nw,(i+1)/ns*end*4)])
build('velarium','cloth',cloth_q,cloth_u,None)
# ropes ring at the inner edge
add('wood',[[pol(24,a,ZM+.98),pol(24,b,ZM+.98),pol(24,b,ZM+1.05),pol(24,a,ZM+1.05)] for a,b in [(k/64*tau,(k+1)/64*tau) for k in range(64)]])
for m,d in misc.items(): build('misc_'+m,m,d[0],d[1],'smart')
# floor
q=[];u0=[];u1=[];rs=[0,2,4,6,8,10,12,14,15.5,17,18,18.6,19.06]; n=64
import mathutils.noise as no
def fh(r,a):
    if r<15.5: return 0
    return (min(1,(r-15.5)/3.5)**2)*(.10+.16*(no.noise(Vector((math.sin(a)*6,math.cos(a)*6,2)))+.4)) if abs(gate_off(a))>GW+1.2 else 0.0
for (r0,r1) in zip(rs,rs[1:]):
    for k in range(n):
        a,b=k/n*tau,(k+1)/n*tau; p=[pol(r0,a,fh(r0,a)),pol(r1,a,fh(r1,a)),pol(r1,b,fh(r1,b)),pol(r0,b,fh(r0,b))]
        if r0==0: p=p[:3]
        p=p[::-1]
        q.append(p);u0.append([(x[0]/5,x[1]/5) for x in p]);u1.append([(x[0]/40+.5,x[1]/40+.5) for x in p])
build('floor','sand',q,u0,u1)
# ---- to blender
def img(n,nc=False):
    i=bpy.data.images.load(n,check_existing=True); i.colorspace_settings.name='Non-Color' if nc else 'sRGB'; return i
mats={}
def mat(m):
    if m in mats: return mats[m]
    M=bpy.data.materials.new(m); M.use_nodes=True; nt=M.node_tree; b=next((x for x in nt.nodes if x.type=='BSDF_PRINCIPLED'),None) or nt.nodes.new('ShaderNodeBsdfPrincipled')
    out=next((x for x in nt.nodes if x.type=='OUTPUT_MATERIAL'),None) or nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(b.outputs[0],out.inputs[0])
    b.inputs['Roughness'].default_value=.9; b.inputs['Specular IOR Level'].default_value=.15
    if m in TEX:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=img(T+TEX[m]+'_diff.jpg'); uv=nt.nodes.new('ShaderNodeUVMap'); uv.uv_map='uv0'; nt.links.new(uv.outputs[0],t.inputs[0])
        mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1
        tint={'seat':(1.25,1.12,.93,1),'marble':(1.0,.95,.86,1),'podium':(1.15,1.02,.85,1),'sand':(1.5,1.28,1.02,1),'metal':(.35,.33,.33,1),'red':(1,.8,.72,1),'wood':(1,.85,.7,1)}[m]
        nt.links.new(t.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=tint; nt.links.new(mx.outputs[2],b.inputs['Base Color'])
    if m=='cloth':
        b.inputs['Base Color'].default_value=(.72,.55,.38,1); tr=nt.nodes.new('ShaderNodeBsdfTranslucent'); tr.inputs[0].default_value=(.75,.5,.3,1); mi=nt.nodes.new('ShaderNodeMixShader'); mi.inputs[0].default_value=.45
        nt.links.new(b.outputs[0],mi.inputs[1]);nt.links.new(tr.outputs[0],mi.inputs[2]);nt.links.new(mi.outputs[0],out.inputs[0])
    mats[m]=M; return M
obs=[]
for name,m,qs,u0,u1 in parts:
    vd={};vs=[];fs=[]
    for p in qs:
        f=[]
        for v in p:
            k=(round(v[0],4),round(v[1],4),round(v[2],4))
            if k not in vd: vd[k]=len(vs); vs.append(k)
            f.append(vd[k])
        fs.append(f)
    me=bpy.data.meshes.new(name); me.from_pydata(vs,[],fs)
    l0=me.uv_layers.new(name='uv0'); l0.data.foreach_set('uv',[c for u in u0 for x in u for c in x])
    l1=me.uv_layers.new(name='lm')
    if u1 and u1!='smart': l1.data.foreach_set('uv',[c for u in u1 for x in u for c in x])
    me.materials.append(mat(m)); ob=bpy.data.objects.new(name,me); sc.collection.objects.link(ob); obs.append(ob); ob['m']=m; ob['lm']=('smart' if u1=='smart' else 'floor' if name=='floor' else 'none' if u1 is None else 'lathe')
# orient checks are done double sided in Cycles; fix normals facing the arena centre / outwards of solids
sm=[o for o in obs if o['lm']=='smart']
bpy.ops.object.select_all(action='DESELECT')
for o in sm: o.select_set(True); o.data.uv_layers.active_index=1
bpy.context.view_layer.objects.active=sm[0]
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=.0012,area_weight=0,scale_to_bounds=False)
bpy.ops.uv.select_all(action='SELECT')
bpy.ops.uv.pack_islands(margin=.0012,rotate=True)
bpy.ops.object.mode_set(mode='OBJECT')
for o in sm:
    d=o.data.uv_layers['lm'].data; a=np.zeros(len(d)*2,np.float32); d.foreach_get('uv',a); a=a.reshape(-1,2); a[:,1]=LATHE_H+.004+a[:,1]*(1-LATHE_H-.006); d.foreach_set('uv',a.ravel())
print('TRIS',sum(len(p.vertices)-2 for o in obs for p in o.data.polygons),{o.name:sum(len(p.vertices)-2 for p in o.data.polygons) for o in obs})
# ---- light
SUN=Vector((-.62,-.42,.0)).normalized()*math.cos(math.radians(43))+Vector((0,0,math.sin(math.radians(43))))  # to-sun, blender axes (y=-z)
print('SUN three',SUN.x,SUN.z,-SUN.y)
l=bpy.data.objects.new('sun',bpy.data.lights.new('sun','SUN')); l.data.energy=5.0; l.data.angle=math.radians(.7); l.data.color=(1,.88,.72); l.rotation_euler=SUN.to_track_quat('Z','Y').to_euler(); sc.collection.objects.link(l)
sky=np.load(S+'/prod/sky.npy').astype(np.float32); sky=np.nan_to_num(sky,posinf=8); sky=np.minimum(sky,6)
sky=sky.reshape(512,4,1024,4,3).mean((1,3)); hz=sky[250]; sky[256:]=np.array([.35,.27,.19])*.6
im=bpy.data.images.new('sky',1024,512,float_buffer=True); im.pixels.foreach_set(np.concatenate([sky[::-1],np.ones((512,1024,1),np.float32)],2).ravel().astype(np.float32)); im.pack()
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree
bg=nt.nodes.get('Background') or nt.nodes.new('ShaderNodeBackground'); ou=next((x for x in nt.nodes if x.type=='OUTPUT_WORLD'),None) or nt.nodes.new('ShaderNodeOutputWorld'); nt.links.new(bg.outputs[0],ou.inputs[0])
e=nt.nodes.new('ShaderNodeTexEnvironment'); e.image=im; mp=nt.nodes.new('ShaderNodeMapping'); tc=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Generated'],mp.inputs[0]); nt.links.new(mp.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=1.5
# blender equirect: u=.5 at -Y?  direction->u = atan2(y,-x)/2pi+.5 ; sun at u=.595
us=.59497; 
def dir_u(d): return (math.atan2(d.y,-d.x)/tau+.5)%1
rot=(us-dir_u(SUN))*tau  # rotate lookup
mp.inputs['Rotation'].default_value=(0,0,-rot)
def chk(r):
    v=Vector((SUN.x*math.cos(r)-SUN.y*math.sin(r),SUN.x*math.sin(r)+SUN.y*math.cos(r),0)); return dir_u(v)
for r in (-rot,rot):
    if abs(chk(r)-us)<.01: mp.inputs['Rotation'].default_value=(0,0,r); print('sky rot',r)
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.use_denoising=True; sc.cycles.max_bounces=6; sc.cycles.diffuse_bounces=5
bpy.ops.wm.save_as_mainfile(filepath=S+'/prod/arena.blend')
import json; json.dump({'rows':ROWS,'RT':RT,'ZT':ZT,'RO':RO,'ZO':ZO,'R0':R0,'PH':PH,'sun':[SUN.x,SUN.z,-SUN.y],'NP':NP},open(S+'/prod/arena.json','w'))
if MODE=='prev':
    sys.path.insert(0,S+'/prod'); 
    c=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); sc.collection.objects.link(c); sc.camera=c; sc.cycles.samples=40; sc.view_settings.view_transform='AgX'; sc.render.resolution_x,sc.render.resolution_y=960,540; c.data.lens=22
    from PIL import Image; ims=[]
    for i,(p,t) in enumerate([((0,-9,2.4),(0,10,3.5)),((8,8,2),(-15,-8,5)),((-12,-12,7),(14,14,4))]):
        c.location=p; c.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler(); sc.render.filepath=f'{S}/prod/a{i}.png'; bpy.ops.render.render(write_still=True); ims.append(Image.open(sc.render.filepath).convert('RGB'))
    o=Image.new('RGB',(960,1620)); [o.paste(x,(0,540*i)) for i,x in enumerate(ims)]; o.save(S+'/prod/arena.jpg',quality=85)
