import bpy,sys,numpy as np,json,math,os
S='/tmp/claude-0/s/037886986156/scratchpad/prod/'; sys.path.insert(0,S); OUT='/home/user/blood-sands/public/assets/'; os.makedirs(OUT,exist_ok=True)
from PIL import Image
class Bin:
    def __init__(s): s.b=bytearray(); s.h={}
    def add(s,a):
        while len(s.b)%4:s.b.append(0)
        o=len(s.b); s.b+=a.tobytes(); return [o,a.size,a.dtype.name]
    def save(s,name,h):
        j=json.dumps(h,separators=(',',':')).encode(); j+=b' '*((4-len(j)%4)%4)
        open(OUT+name,'wb').write(np.uint32(len(j)).tobytes()+j+bytes(s.b)); print(name,len(j)+len(s.b))
def mesh_arrays(ob,uvn,weights=None,ratio=None,facing=True):
    bpy.context.view_layer.objects.active=ob
    o2=ob.copy(); o2.data=ob.data.copy(); bpy.context.scene.collection.objects.link(o2); o2.parent=None; o2.modifiers.clear()
    bpy.ops.object.select_all(action='DESELECT'); o2.select_set(True); bpy.context.view_layer.objects.active=o2
    if ratio:
        m=o2.modifiers.new('d','DECIMATE'); m.ratio=ratio; bpy.ops.object.modifier_apply(modifier='d')
        m=o2.modifiers.new('dt','DATA_TRANSFER'); m.object=ob; m.use_loop_data=True; m.data_types_loops={'CUSTOM_NORMAL'}; m.loop_mapping='POLYINTERP_NEAREST'; bpy.ops.object.modifier_apply(modifier='dt')
    me=o2.data; me.calc_loop_triangles(); nl=len(me.loops); li=np.zeros(len(me.loop_triangles)*3,np.int32); me.loop_triangles.foreach_get('loops',li)
    vi=np.zeros(nl,np.int32); me.loops.foreach_get('vertex_index',vi); co=np.zeros(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)[vi]
    no=np.zeros(nl*3,np.float32); me.corner_normals.foreach_get('vector',no); no=no.reshape(-1,3)
    uv=[]
    for n in uvn: a=np.zeros(nl*2,np.float32); me.uv_layers[n].data.foreach_get('uv',a); a=a.reshape(-1,2); uv.append(a)
    cv=lambda v:np.stack([v[:,0],v[:,2],-v[:,1]],1)
    co,no=cv(co),cv(no); key=[np.round(co,4),np.round(no,2)]+[np.round(u,5) for u in uv]; K=np.concatenate(key,1); _,ix,inv=np.unique(K,axis=0,return_index=True,return_inverse=True); inv=inv.ravel()
    W=None
    if weights is not None:
        si=np.zeros((len(me.vertices),4),np.uint8);sw=np.zeros((len(me.vertices),4),np.float32); gn=[g.name for g in o2.vertex_groups]
        for v in me.vertices:
            gs=sorted([(g.weight,weights.index(gn[g.group])) for g in v.groups if g.weight>0],reverse=True)[:4]; t=sum(x[0] for x in gs) or 1
            for k,(w,b) in enumerate(gs): si[v.index,k]=b; sw[v.index,k]=w/t
        W=(si[vi][ix],sw[vi][ix])
    idx=inv[li].astype(np.uint32); t=idx.reshape(-1,3); t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])]
    bpy.data.objects.remove(o2); return co[ix],no[ix],[u[ix] for u in uv],t,W
def put(B,co,no,uv,t,W,scale):
    h={'p':B.add(np.round(co/scale*32767).clip(-32767,32767).astype(np.int16)),'n':B.add((no*127).round().astype(np.int8)),'i':B.add(t.ravel().astype(np.uint16 if len(co)<65536 else np.uint32)),'s':scale,'tris':len(t)}
    for k,u in enumerate(uv): h['u%d'%k]=B.add(u.astype(np.float32) if k==0 and abs(u).max()>1.01 else (u.clip(0,1)*65535).round().astype(np.uint16))
    if W: h['si']=B.add(W[0]); w=(W[1]*255).round().astype(np.int32); w[:,0]+=255-w.sum(1); h['sw']=B.add(w.astype(np.uint8))
    return h
what=sys.argv[1]
if what=='arena':
    bpy.ops.wm.open_mainfile(filepath=S+'arena.blend'); B=Bin(); H={}
    by={}
    for o in list(bpy.context.scene.objects):
        if o.type=='MESH': by.setdefault(o['m'] if o['lm']!='floor' else 'floor',[]).append(o)
    for m,obs in by.items():
        bpy.ops.object.select_all(action='DESELECT')
        for o in obs:o.select_set(True)
        bpy.context.view_layer.objects.active=obs[0]
        if len(obs)>1: bpy.ops.object.join()
        o=obs[0]; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
        for p in o.data.polygons:p.use_smooth=True
        o.data.set_sharp_from_angle(angle=math.radians(40)); a=mesh_arrays(o,['uv0','lm']); H[m]=put(B,*a,48.)
        print(m,H[m]['tris'])
    meta=json.load(open(S+'arena.json')); B.save('arena.bin',{'meshes':H,'meta':meta})
elif what=='light':
    from scipy.ndimage import gaussian_filter,zoom
    enc=lambda a,m:(np.sqrt(np.clip(a/m,0,1))*255+.5).astype(np.uint8)
    for t in('floor','atlas'):
        s=np.load(S+f'bk_sun_{t}.npy')[...,:3]; f=np.load(S+f'bk_full_{t}.npy'); al=f[...,3]; f=f[...,:3]; s2=s.reshape(1024,2,1024,2,3).mean((1,3)); ind=np.clip(f-s2,0,4)
        if t=='floor': ind=gaussian_filter(ind,(4,4,0))
        else:
            ind=gaussian_filter(ind,(.6,.6,0))
        print(t,'ind max',np.percentile(ind,99.9),'mean',ind.mean((0,1)),'sun',np.percentile(s[...,0],99.9))
        Image.fromarray(enc(ind,2.)).save(OUT+f'lm_{t}.webp',quality=90); Image.fromarray(enc(s[...,0],1.6)).save(OUT+f'sun_{t}.webp',quality=86)
    e=np.load(S+'env.npy'); e=np.clip(e,0,30); M=np.clip(np.ceil(np.maximum(e.max(-1),1e-6)/16*255),1,255) ; 
    # RGBM-free: store sqrt range 16 in PNG-like lossless webp
    Image.fromarray((np.sqrt(np.clip(e/16,0,1))*255+.5).astype(np.uint8)).save(OUT+'env.webp',quality=95); print('env',e.mean((0,1)))
    sky=np.load(S+'sky.npy').astype(np.float32); sky=np.nan_to_num(sky,posinf=12)[:1100]; sky=np.clip(sky,0,4); sky=np.sqrt(sky/4)
    im=Image.fromarray((sky*255).astype(np.uint8)); im=im.resize((4096,1100)); im.save(OUT+'sky.webp',quality=94,method=6)
    import glob; T='/tmp/claude-0/s/037886986156/scratchpad/dl/tex/'
    for n,src,q in(('sand','coast_sand_01',80),('podium','large_sandstone_blocks_01',78),('seat','grey_plaster_02',76),('red','red_plaster_weathered',76),('wood','medieval_wood',74),('marble','marble_rock_02',78),('metal','rust_coarse_01',70)):
        r=1024 if n in('sand','podium','seat','marble') else 512
        d=Image.open(T+src+'_diff.jpg').convert('RGB').resize((r,r),Image.LANCZOS); d.save(OUT+n+'_d.webp',quality=q)
        x=np.asarray(Image.open(T+src+'_nor.jpg').convert('RGB').resize((r,r),Image.LANCZOS)).copy(); ro=np.asarray(Image.open(T+src+'_ao.jpg').convert('L').resize((r,r),Image.LANCZOS)); x[...,2]=ro; Image.fromarray(x).save(OUT+n+'_n.webp',quality=q+6)
    a=Image.open(S+'c/c1_sprites.png');b=Image.open(S+'c/c2_sprites.png'); o=Image.new('RGBA',(1536,768)); o.paste(a,(0,0));o.paste(b,(768,0)); o.save(OUT+'crowd.webp',quality=84,exact=True)
else:
    import clips
    for who in sys.argv[2:]:
        bpy.ops.wm.open_mainfile(filepath=S+f'c/{who}.blend'); ob=bpy.data.objects['char_'+who]; J=json.load(open(S+f'c/{who}.json')); bones=list(J['bones']); cv=lambda v:[v[0],v[2],-v[1]]; B=Bin()
        R={'hero':[None,.62],'brute':[None,.45]}.get(who,[None,.40]); lod=[put(B,*mesh_arrays(ob,['atlas'],bones,r),4.) for r in R]
        names,res=clips.export(who,'hero' if who=='hero' else 'z',None); C={}
        for k,c in res.items(): C[k]={'n':c['n'],'fps':c['fps'],'speed':c['speed'],'p':B.add(c['p'].astype(np.float32)),'q':B.add((c['q']*32767).round().astype(np.int16))}
        B.save(who+'.bin',{'bones':[[b,cv(J['bones'][b][0]),J['bones'][b][2] if J['bones'][b][2] in bones else None] for b in bones],'anim':names,'clips':C,'lod':lod,'pts':{k:cv(v) for k,v in J['pts'].items()},'height':J['height']})
        r=2048 if who=='hero' else 1024
        for s_,q in(('col',84),('nor',86),('orm',80)): Image.open(S+f'c/{who}_{s_}.png').convert('RGB').resize((r,r) if s_!='orm' else (r//2,r//2),Image.LANCZOS).save(OUT+f'{who}_{s_}.webp',quality=q)
        print(who,[l['tris'] for l in lod])
