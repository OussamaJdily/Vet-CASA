import bpy,sys,math
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as w2c
OUT='/tmp/claude-0/s/225899765348/scratchpad/nv/';view=sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=40;s.cycles.use_denoising=True;s.render.film_transparent=True;s.view_settings.view_transform='Standard';s.render.threads_mode='FIXED';s.render.threads=2
def lin(h):return [((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in(0,2,4)]
def M(col,rough,metal=0,bump=0,emit=0,coat=0,scale=60):
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree;b=next(x for x in n.nodes if x.type=='BSDF_PRINCIPLED');c=(*lin(col),1)
    b.inputs['Base Color'].default_value=c;b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat
    if emit:b.inputs['Emission Color'].default_value=c;b.inputs['Emission Strength'].default_value=emit
    if bump:
        t=n.nodes.new('ShaderNodeTexVoronoi');t.inputs['Scale'].default_value=scale;q=n.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump;q.inputs['Distance'].default_value=.02;g=n.nodes.new('ShaderNodeTexCoord');n.links.new(g.outputs['Object'],t.inputs['Vector']);n.links.new(t.outputs[0],q.inputs['Height']);n.links.new(q.outputs[0],b.inputs['Normal'])
    return m
silver=M('D9D6D0',.28,1);dark=M('1A1A1B',.38,.6);leather=M('151514',.62,0,.55);blk=M('050506',.25,.2);coral=M('FF4A3D',.35,0,0,0,.6);led=M('FF4A3D',.3,0,0,2.2);glassb=M('10131c',.04,.3,0,0,1);white=M('F4F2EC',.5)
def box(loc,dim,mat,bev=.08,seg=6):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.scale=dim;bpy.ops.object.transform_apply(location=False,scale=True);m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=seg;m.limit_method='NONE';o.data.materials.append(mat);bpy.ops.object.shade_smooth();return o
def prof(pts,mat,loc=(0,0,0),axis='y',n=160,knurl=None):
    # lathe: pts=(radius,depth); depth goes toward the viewer (-y)
    vs=[];fs=[]
    for k,(r,d) in enumerate(pts):
        for i in range(n):
            a=2*math.pi*i/n;R=r
            if knurl and knurl[0]<=k<=knurl[1] and (i//2)%2:R-=.018
            vs.append((loc[0]+R*math.cos(a),loc[1]-d,loc[2]+R*math.sin(a)) if axis=='y' else (loc[0]+R*math.cos(a),loc[1]+R*math.sin(a),loc[2]+d))
    for k in range(len(pts)-1):
        for i in range(n):fs.append((k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i))
    me=bpy.data.meshes.new('p');me.from_pydata(vs,[],fs);me.update();me.materials.append(mat);o=bpy.data.objects.new('p',me);s.collection.objects.link(o);bpy.context.view_layer.objects.active=o
    for f in me.polygons:f.use_smooth=False
    if not knurl:
        for f in me.polygons:f.use_smooth=True
        me.set_sharp_from_angle(angle=.5)
    return o
W=3.7
box((0,0,-.12),(W,.86,1.55),leather,.2);box((0,0,.88),(W,.9,.52),silver,.16);box((0,0,-.98),(W,.9,.24),silver,.1)
box((.0,-.02,1.2),(1.25,.74,.42),silver,.14)               # finder hump
box((.0,-.4,1.2),(.62,.06,.24),glassb,.05)                  # finder window
box((-1.25,-.46,.9),(.46,.05,.2),glassb,.04)
box((1.42,-.5,-.15),(.34,.26,1.3),leather,.12)              # grip
prof([(0,.2),(.2,.2),(.22,.17),(.22,0)],coral,(1.32,-.05,1.13),'z')   # shutter button
prof([(0,.06),(.3,.06),(.32,.03),(.32,0)],dark,(1.32,-.05,1.12),'z')
prof([(0,.24),(.28,.24),(.31,.21),(.31,0)],dark,(-1.2,-.02,1.13),'z',96,(1,3));prof([(0,.16),(.2,.16),(.22,.13),(.22,0)],silver,(.86,.0,1.13),'z',96,(1,3))
led_o=prof([(0,.05),(.075,.045),(.1,.02),(.1,0)],led,(1.18,-.44,.88))
for x in(-1.95,1.95):prof([(.05,0),(.09,.03),(.09,.06),(.05,.08)],silver,(x,-.0,.8))
L=(0,-.38,.02)
prof([(1.12,0),(1.12,.12),(1.06,.16)],silver,L);prof([(1.06,.14),(1.06,.3),(1.04,.32)],dark,L)
prof([(1.04,.3),(1.07,.34),(1.07,.74),(1.04,.78)],dark,L,n=240,knurl=(1,2))
prof([(1.02,.76),(1.02,.92),(1.0,.94)],silver,L);prof([(1.0,.9),(1.0,1.3),(.97,1.34),(.9,1.34),(.86,1.28),(.8,1.0),(.74,.92),(.6,.86)],dark,L)
prof([(.945,1.342),(.93,1.35),(.915,1.342)],coral,L)
prof([(.62,.86),(.6,.7),(.0,.7)],blk,L)
for i in range(-6,7):
    a=math.pi/2+i*.13;box((L[0]+1.075*math.cos(a),L[1]-.54,L[2]+1.075*math.sin(a)),(.02,.12 if i%3 else .24,.03),white,.004,1)
if view!='front':prof([(.86,1.02),(.7,1.13),(.45,1.2),(.2,1.235),(0,1.24)],glassb,L)
w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;n=w.node_tree;bg=n.nodes['Background'];g=n.nodes.new('ShaderNodeTexGradient');bg.inputs[0].default_value=(.95,.97,1,1);bg.inputs[1].default_value=.45
def area(loc,sz,e,col=(1,1,1),sy=None):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.color=col;l.size=sz
    if sy:l.shape='RECTANGLE';l.size_y=sy
    o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler();s.collection.objects.link(o)
area((-4,-4,5),2.4,420,(1,.97,.93));area((5,-3.5,1),.7,170,(.8,.9,1),4);area((-5,-2,-.5),.6,120,(1,.75,.62),4);area((0,3,5),4,220);area((0,-7,3.2),3,90,sy=.5)
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);s.collection.objects.link(co);s.camera=co
V={'front':((0,-17,.02),(0,0,.02),100,(1500,1000)),'tq':((-7.6,-13.2,4.6),(0,-.3,.05),100,(1300,1000)),'top':((0,-4.6,15),(0,-.35,0),92,(560,480))}[view]
co.location=V[0];co.rotation_euler=(Vector(V[1])-Vector(V[0])).to_track_quat('-Z','Y').to_euler();c.lens=V[2];s.render.resolution_x,s.render.resolution_y=V[3]
bpy.context.view_layer.update();P=lambda p:[round(v,4) for v in w2c(s,co,Vector(p))[:2]]
print('PT',view,'led',P((1.18,-.49,.88)),'lens',P((0,-1.26,.02)),'lensR',P((.62,-1.24,.02)),'btn',P((1.32,-.05,1.33)))
s.render.filepath=OUT+f'cam_{view}.png';bpy.ops.render.render(write_still=True)
