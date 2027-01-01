arm=bpy.data.armatures.new('rig'); ro_=bpy.data.objects.new('rig',arm); sc.collection.objects.link(ro_); bpy.context.view_layer.objects.active=ro_; bpy.ops.object.mode_set(mode='EDIT')
for b_ in KEEP: e=arm.edit_bones.new(b_); e.head=B[b_][0]; e.tail=B[b_][0]+Vector((0,.05,0)); e.roll=0
for b_ in KEEP:
    if B[b_][2]: arm.edit_bones[b_].parent=arm.edit_bones[B[b_][2]]
bpy.ops.object.mode_set(mode='OBJECT')
for o in OB: m=o.modifiers.new('a','ARMATURE'); m.object=ro_
def R(**k):
    for pb in ro_.pose.bones: pb.rotation_mode='XYZ'; pb.rotation_euler=(0,0,0)
    for b,v in k.items(): ro_.pose.bones[b].rotation_euler=[math.radians(x) for x in v]
# world-ish axes: x right(l+), y back, z up
P=[dict(upperarm_l=(0,45,0),upperarm_r=(0,-45,0),spine_02=(4,0,0)),
 dict(upperarm_l=(-20,40,0),upperarm_r=(-20,-40,0),lowerarm_l=(-70,0,40),lowerarm_r=(-70,0,-40)),
 dict(upperarm_l=(0,-95,0),upperarm_r=(0,95,0),lowerarm_l=(0,-20,0),lowerarm_r=(0,25,0),head=(-10,0,0)),
 dict(upperarm_l=(0,-120,0),upperarm_r=(0,118,0),lowerarm_l=(0,-5,0),lowerarm_r=(0,5,0),spine_02=(-6,0,0),head=(-10,0,0)),
 dict(upperarm_l=(0,42,0),upperarm_r=(0,112,0),lowerarm_r=(0,10,0),spine_02=(0,0,8)),
 dict(upperarm_l=(0,35,0),upperarm_r=(0,85,0),lowerarm_r=(0,60,0),spine_02=(0,0,-6))]
PAL=[((.78,.74,.66),(.50,.06,.05),(.05,.035,.025)),((.55,.33,.14),(.70,.62,.48),(.10,.06,.03)),((.30,.36,.42),(.75,.68,.55),(.16,.15,.14)),((.70,.50,.30),(.20,.12,.25),(.03,.025,.02))]
from PIL import Image
c=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); sc.collection.objects.link(c); sc.camera=c; c.data.type='ORTHO'; c.data.ortho_scale=2.3; p=Vector((0,-6,-.2)); t=Vector((0,0,1.08)); c.location=p; c.rotation_euler=(t-p).to_track_quat('-Z','Y').to_euler()
l=bpy.data.objects.new('sun',bpy.data.lights.new('sun','SUN')); l.data.energy=3.2; l.data.angle=.05; l.data.color=(1,.9,.76); l.rotation_euler=(math.radians(48),0,math.radians(-28)); sc.collection.objects.link(l)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value=(.62,.68,.8,1); bg.inputs[1].default_value=.8
sc.render.engine='CYCLES'; sc.cycles.samples=12; sc.cycles.use_denoising=True; sc.render.film_transparent=True; sc.render.resolution_x,sc.render.resolution_y=128,192; sc.view_settings.view_transform='Standard'; sc.render.image_settings.color_mode='RGBA'
o=Image.new('RGBA',(128*6,192*4))
for r,(a,b,h_) in enumerate(PAL):
    for m,cc in(('toga',a),('toga2',b),('hair',h_)):
        if m in MATS: MATS[m][4].inputs['Base Color'].default_value=(*cc,1)
    for i,ps in enumerate(P):
        R(**ps); sc.render.filepath=f'{S}/prod/c/{WHO}_s.png'; bpy.ops.render.render(write_still=True); o.paste(Image.open(sc.render.filepath),(i*128,r*192))
o.save(f'{S}/prod/c/{WHO}_sprites.png'); print('SPRITES')
