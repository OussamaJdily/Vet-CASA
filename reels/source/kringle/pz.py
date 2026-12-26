import bpy,sys,math
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as w2c
OUT='/tmp/claude-0/s/225899765348/scratchpad/kr/';view='x';D,COL,K0,ST=sys.argv[-4],sys.argv[-3],int(sys.argv[-2]),int(sys.argv[-1]);SM,RES=(18,(1000,800)) if D=='big' else (12,(400,320))
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=28;s.cycles.use_denoising=True;s.render.film_transparent=True;s.view_settings.view_transform='Standard';s.render.threads_mode='FIXED';s.render.threads=2
def lin(h):return [((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in(0,2,4)]
def M(col,rough,metal=0,bump=0,emit=0,coat=0,scale=60):
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree;b=next(x for x in n.nodes if x.type=='BSDF_PRINCIPLED');c=(*lin(col),1)
    b.inputs['Base Color'].default_value=c;b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat
    if emit:b.inputs['Emission Color'].default_value=c;b.inputs['Emission Strength'].default_value=emit
    if bump:
        t=n.nodes.new('ShaderNodeTexVoronoi');t.inputs['Scale'].default_value=scale;q=n.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump;q.inputs['Distance'].default_value=.02;g=n.nodes.new('ShaderNodeTexCoord');n.links.new(g.outputs['Object'],t.inputs['Vector']);n.links.new(t.outputs[0],q.inputs['Height']);n.links.new(q.outputs[0],b.inputs['Normal'])
    return m

def lerp(a,b,k):k=max(0,min(1,k));k=k*k*(3-2*k);return a+(b-a)*k
def P3(t):
    a=abs(t);z=0
    if a>2.3:z=lerp(0,.36 if t>0 else -.36,(a-2.3)/.75)
    if a>3.3:z=lerp(.36 if t>0 else -.36,.62,(a-3.3)/.6)
    return Vector(((3.3-.4*t*t)*math.sin(t),(2.5-.3*t*t)*math.cos(t)-.45,z))
R=bpy.data.objects.new('R',None);s.collection.objects.link(R)
N=260;n=40;T=[-4.02+8.04*i/N for i in range(N+1)];vs=[];fs=[]
def rad(t):
    e=(4.02-abs(t))/.30;base=.47+.10*math.cos(min(math.pi,abs(t)*.9))
    return base*(math.sqrt(max(0,1-(1-min(1,e))**2))*.999+.001)
for t in T:
    p=P3(t);d=(P3(t+.01)-P3(t-.01)).normalized();u=d.cross(Vector((0,0,1))).normalized();q=u.cross(d);r=rad(t)
    for k in range(n):
        a=2*math.pi*k/n;o=p+u*r*math.cos(a)+q*r*math.sin(a);vs.append((o.x,o.z,o.y))
for i in range(N):
    for k in range(n):fs.append((i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k))
me=bpy.data.meshes.new('p');me.from_pydata(vs,[],fs);me.update();me.materials.append(M(COL,.24,0,0,0,.9))
for f in me.polygons:f.use_smooth=True
o=bpy.data.objects.new('p',me);s.collection.objects.link(o);o.parent=R
import random;random.seed(5);salt=M('FFFDF8',.35,0,0,0,.4)
for i in range(46):
    t=random.uniform(-3.7,3.7);p=P3(t);d=(P3(t+.01)-P3(t-.01)).normalized();u=d.cross(Vector((0,0,1))).normalized();q=u.cross(d);a=math.pi/2+random.uniform(-.95,.95)+(math.pi if i%2 else 0);x=p+(u*math.cos(a)+q*math.sin(a))*(rad(t)+.02)
    k=random.uniform(.12,.19);bpy.ops.mesh.primitive_cube_add(size=k,location=(x.x,x.z,x.y),rotation=[random.random()*3 for _ in range(3)]);g=bpy.context.object;m=g.modifiers.new('b','BEVEL');m.width=k*.18;m.segments=2;g.data.materials.append(salt);g.parent=R
w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;n=w.node_tree;bg=n.nodes['Background'];g=n.nodes.new('ShaderNodeTexGradient');bg.inputs[0].default_value=(.95,.97,1,1);bg.inputs[1].default_value=.45
def area(loc,sz,e,col=(1,1,1),sy=None):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.color=col;l.size=sz
    if sy:l.shape='RECTANGLE';l.size_y=sy
    o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler();s.collection.objects.link(o)
area((-4,-4,5),2.4,420,(1,.97,.93));area((5,-3.5,1),.7,170,(.8,.9,1),4);area((-5,-2,-.5),.6,120,(1,.75,.62),4);area((0,3,5),4,220);area((0,-7,3.2),3,90,sy=.5)


c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);s.collection.objects.link(co);s.camera=co;c.lens=85
co.location=(0,-18,2.2);co.rotation_euler=(Vector((0,0,0))-co.location).to_track_quat('-Z','Y').to_euler()
s.cycles.samples=SM;s.render.resolution_x,s.render.resolution_y=RES
import os;os.makedirs(OUT+D,exist_ok=True)
for i in range(K0,36,ST):
    R.rotation_euler=(.12,0,math.radians(i*10));s.render.filepath=OUT+f'{D}/{i:02d}.png';bpy.ops.render.render(write_still=True)
