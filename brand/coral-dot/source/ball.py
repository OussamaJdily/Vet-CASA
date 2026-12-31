import bpy,sys,math,numpy as np
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:];MODE=a[0]
def lst(s):return [int(v) for v in s.split(',')]
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.samples=28;S.cycles.use_denoising=True;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.05;S.render.film_transparent=True;S.view_settings.view_transform='Standard';S.render.image_settings.color_mode='RGBA';S.render.threads_mode='FIXED';S.render.threads=1;S.cycles.max_bounces=5
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));S.collection.objects.link(cam);S.camera=cam
def view(width,rx,ry,D=16,cx=0,cy=0):   # width of the z=0 plane seen by the frame
    S.render.resolution_x=rx;S.render.resolution_y=ry;cam.location=(cx,cy,D);cam.data.sensor_fit='HORIZONTAL';cam.data.angle=2*math.atan(width/2/D);cam.data.clip_end=100
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(.93,.95,1,1);bg.inputs[1].default_value=.55
def light(kind,e,d,ang=.1,loc=None,size=3):
    l=bpy.data.lights.new('l',kind);l.energy=e;o=bpy.data.objects.new('l',l);S.collection.objects.link(o)
    if kind=='SUN':l.angle=ang
    else:l.size=size;o.location=loc
    o.rotation_euler=Vector(d).to_track_quat('-Z','Y').to_euler();return o

def shot(p):S.render.filepath='/tmp/claude-0/s/225899765348/scratchpad/v10/'+p;bpy.ops.render.render(write_still=True)
def mt(c,r,coat):
    m=bpy.data.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.1;b.inputs['Subsurface Weight'].default_value=.08;return m
bpy.ops.mesh.primitive_uv_sphere_add(segments=160,ring_count=80,radius=1);o=bpy.context.object;bpy.ops.object.shade_smooth();o.data.materials.append(mt((1.0,.095,.068),.36,.35))
S.cycles.samples=36;view(2.1,1500 if MODE=='glow' else 640,1500 if MODE=='glow' else 640,D=14)
if MODE=='back':   # bright wall behind and around, darker in front
    bg.inputs[0].default_value=(.9,.95,1,1);bg.inputs[1].default_value=.62;light('AREA',420,(.75,-.8,.35),loc=(-4,4.4,-2.2),size=4);light('AREA',330,(-.9,-.3,.35),loc=(4.6,1.6,-2),size=4);light('AREA',120,(.3,-1,-.8),loc=(-1.6,5,4),size=3)
elif MODE=='glow':   # soft key upper right, red floor glow from below
    bg.inputs[0].default_value=(1,.42,.4,1);bg.inputs[1].default_value=.16;light('AREA',760,(-.6,-.8,-.55),loc=(3.4,4.6,3),size=3);l=light('AREA',520,(.1,1,-.35),loc=(-.6,-5,2),size=6);l.data.color=(1,.22,.2);light('AREA',170,(.9,-.1,.2),loc=(-4.8,.6,-1.2),size=2.4)
elif MODE=='dark':
    bg.inputs[0].default_value=(.6,.66,.62,1);bg.inputs[1].default_value=.07;light('AREA',620,(-.7,-.75,-.55),loc=(3.6,4,3),size=2.6);light('AREA',160,(.9,-.1,.2),loc=(-4.8,.6,-1.2),size=2.4)
else:
    bg.inputs[0].default_value=(1,.95,.93,1);bg.inputs[1].default_value=.55;light('AREA',900,(.6,-.8,-.7),loc=(-3.6,4.6,4),size=5)
shot(f'ball_{MODE}.png')
