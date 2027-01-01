import bpy,numpy as np,sys
S='/tmp/claude-0/s/037886986156/scratchpad'; what=sys.argv[1]
bpy.ops.wm.open_mainfile(filepath=S+'/prod/arena.blend'); sc=bpy.context.scene; sc.cycles.device='CPU'
if what=='env':
    c=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); sc.collection.objects.link(c); sc.camera=c; c.data.type='PANO'
    try: c.data.panorama_type='EQUIRECTANGULAR'
    except Exception: c.data.cycles.panorama_type='EQUIRECTANGULAR'
    c.location=(0,0,1.7); c.rotation_euler=(1.5707963,0,0); sc.render.resolution_x,sc.render.resolution_y=512,256; sc.cycles.samples=200; sc.cycles.use_denoising=True
    sc.render.image_settings.file_format='OPEN_EXR'; sc.render.filepath=S+'/prod/env.exr'; bpy.ops.render.render(write_still=True)
    i=bpy.data.images.load(S+'/prod/env.exr'); a=np.zeros(512*256*4,np.float32); i.pixels.foreach_get(a); np.save(S+'/prod/env.npy',a.reshape(256,512,4)[::-1,:,:3]); print('env',a.max()); sys.exit()
kind,tgt,res,spp=what,sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
obs=[o for o in sc.objects if o.type=='MESH' and o.get('lm') in (('floor',) if tgt=='floor' else ('lathe','smart'))]
im=bpy.data.images.new('b',res,res,float_buffer=True)
for o in obs:
    o.data.uv_layers['lm'].active=True
    for m in o.data.materials:
        nt=m.node_tree; n=nt.nodes.new('ShaderNodeTexImage'); n.image=im; nt.nodes.active=n
        for x in nt.nodes: x.select=False
        n.select=True
if kind=='sun':
    sc.world.node_tree.nodes['Background'].inputs[1].default_value=0
bpy.ops.object.select_all(action='DESELECT')
for o in obs:o.select_set(True)
bpy.context.view_layer.objects.active=obs[0]
sc.cycles.samples=spp; sc.cycles.use_denoising=False; sc.cycles.use_adaptive_sampling=False
sc.render.bake.margin=6
bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT'} if kind=='sun' else {'DIRECT','INDIRECT'},margin=6)
a=np.zeros(res*res*4,np.float32); im.pixels.foreach_get(a); a=a.reshape(res,res,4)[::-1]; np.save(f'{S}/prod/bk_{kind}_{tgt}.npy',a); print('DONE',kind,tgt,a[...,:3].max(),a[...,:3].mean((0,1)))
