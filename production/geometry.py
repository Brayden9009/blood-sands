"""Build quantized geometry and baked sky visibility in scene coordinates."""
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
import bmesh, math, json, random
from math import sin, cos, pi
from pathlib import Path
rand = random.Random(927)
assets = {}
def store(name, verts, polys, decimate=1):
    data=bpy.data.meshes.new(name)
    data.from_pydata(verts,[],polys)
    obj=bpy.data.objects.new(name,data)
    bpy.context.collection.objects.link(obj)
    if decimate < 1:
        mod=obj.modifiers.new("Retopology","DECIMATE")
        mod.ratio=decimate
    evaluated=obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    evaluated.calc_loop_triangles()
    vertices=[round(k*10000) for v in evaluated.vertices for k in v.co]
    faces=[k for t in evaluated.loop_triangles for k in t.vertices]
    print(name,len(vertices)//3,len(faces)//3)
    assets[name]=[vertices,faces]

# MakeHuman hm08 CC0. Fit the left hand to a forearm with its long axis down.
verts=[]; groups={}
for line in (source/'base.obj').read_text().splitlines():
    v=line.split()
    if line.startswith('v '): verts.append(Vector(map(float,v[1:])))
    if line.startswith('g '): group=groups.setdefault(v[1],[])
    if line.startswith('f '): group.append([int(k.split('/')[0])-1 for k in v[1:]])
def joint(name):
    ids=set(k for f in groups['joint-l-'+name] for k in f)
    return sum((verts[i] for i in ids),Vector())/len(ids)
wrist=joint('hand')
long=(joint('finger-3-1')-wrist).normalized()
across=(joint('finger-2-1')-joint('finger-5-1')).normalized()
side=across.cross(long).normalized()
if side.x < 0:side.negate()
up=-long
mapping=Matrix([side,up,side.cross(up)])
def build_hand(grip):
    points=[]; faces=[]; idx={}
    for f in groups['body']:
        local=[mapping@(verts[i]-wrist) for i in f]
        if max(q.y for q in local)>.33 or min(verts[i].x for i in f)<3.3:continue
        if any(abs(v.z)>.93 or abs(v.x)>.88 for v in local):continue
        for i,(x,y,z) in zip(f,local):
            if i in idx:continue
            idx[i]=len(points)
            # Curl from the metacarpals, retaining an opposing thumb.
            curl=max(0,-y-.69)
            if x<-.16 and z>.31:
                x+=.20*grip;z-=.32*grip
            elif curl>0:
                a=curl*(.46+grip*3.5)
                x-=curl*(1-cos(a))/a
                y+=curl*(1-sin(a)/a)
            points.append((x*.137+.004,-.298+y*.125,z*.134))
        faces.append([idx[k] for k in f])
    store('grip' if grip else 'hand',points,faces,.88)
build_hand(0);build_hand(1)
# Adapted from Princeton Infinigen BoulderFactory and pebbles (BSD-3-Clause).
# Replace trimesh and geometry node graph with a Blender hull and a bevel.
for i in range(5):
    b=bmesh.new()
    for _ in range(32):
        b.verts.new([rand.uniform(-1,1) for k in range(3)])
    result=bmesh.ops.convex_hull(b,input=list(b.verts))
    bmesh.ops.delete(b,geom=list(set(result['geom_interior']+result['geom_unused'])),context='VERTS')
    bmesh.ops.bevel(b,geom=list(b.edges),offset=.108,segments=1,affect='EDGES',clamp_overlap=True)
    b.verts.index_update()
    store('rock'+str(i),[(v.co.x,v.co.y*rand.uniform(.35,.53),v.co.z) for v in b.verts],[[v.index for v in f.verts] for f in b.faces],.6)
    b.free()

# Trace sky rays through a simplified replica of the tiered walls and arcades.
coords=[];faces=[]
def wall(a,b,r,h,top):
    k=len(coords)
    coords.extend([(r*sin(t),y,-r*cos(t)) for y,t in [(h,a),(top,a),(top,b),(h,b)]])
    faces.append([k,k+1,k+2,k+3])
for i in range(32):
    d=2*pi/32; a=d*(i-.5)
    wall(a,a+d,16,0,3.43)
    for j in range(6):wall(a,a+d,17+j,3.4,3.71+j*.57)
    for y in [6.55,11.15]:
        wall(a,a+d,23,y-.56,y+.19)
        wall(a-.14*d,a+.14*d,23,y,y+4.58)
        for j in range(10):
            top=y+2.52+1.62*math.sqrt(max(0,1-((j-4.5)/3.6)**2))
            wall(a+d*j/10,a+d*(j+1)/10,23,top,y+4.68)
bvh=BVHTree.FromPolygons(coords,faces)
rays=[]
for j in range(256):
    h=(j+.5)/256; r=math.sqrt(1-h*h)
    rays.append(Vector((r*cos(2.39996*j),h,r*sin(2.39996*j))))
visibility=[]
for z in range(-16,17):
    for x in range(-16,17):
        origins=[Vector((x,h,z)) for h in [.08,1.6]]
        # Hemisphere-weighted ground and torso channels.
        for p in origins:
            visibility.append(round(255*sum(d.y for d in rays if bvh.ray_cast(p,d)[0] is None)/128))
assets['visibility']=visibility
(out/'baked.json').write_text(json.dumps(assets,separators=(',',':')))
