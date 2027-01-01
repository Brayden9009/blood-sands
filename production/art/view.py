import bpy,math
from mathutils import Vector
def shoot(path,cams,res=(500,700),samples=24,hdr=None,sun=True):
    sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=samples; sc.cycles.use_denoising=True; sc.cycles.device='CPU'
    sc.render.resolution_x,sc.render.resolution_y=res; sc.view_settings.view_transform='AgX'
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True
    n=w.node_tree.nodes; bg=n.get('Background') or n.new('ShaderNodeBackground'); bg.inputs[0].default_value=(.5,.6,.75,1); bg.inputs[1].default_value=.6
    if sun:
        l=bpy.data.objects.new('sun',bpy.data.lights.new('sun','SUN')); l.data.energy=4; l.data.angle=.02; l.data.color=(1,.87,.7); l.rotation_euler=(math.radians(50),0,math.radians(35)); sc.collection.objects.link(l)
    c=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); sc.collection.objects.link(c); sc.camera=c
    fs=[]
    for i,(p,t,f) in enumerate(cams):
        c.location=p; c.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler(); c.data.lens=f
        sc.render.filepath=f'{path}_{i}.png'; fs.append(sc.render.filepath); bpy.ops.render.render(write_still=True)
    from PIL import Image
    ims=[Image.open(f).convert('RGB') for f in fs]; W=sum(i.width for i in ims); o=Image.new('RGB',(W,ims[0].height)); x=0
    for i in ims:o.paste(i,(x,0));x+=i.width
    o.save(path+'.jpg',quality=88)
