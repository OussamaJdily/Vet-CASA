# a tall advertising board at blue hour, seen straight on: steel frame, lamps on arms, a walkway along its lower edge, the sky behind
# usage: billboard_blender.py samples out.png [percent]     (needs the bpy and numpy packages; the opening is filled by the film)
import bpy,sys,math
from mathutils import Vector
samples,outp=int(sys.argv[1]),sys.argv[2]
src=open(__file__.replace('billboard','darkroom')).read();a=src.index('bpy.ops.wm.read');exec(src[a:src.index('cam=bpy.data.cameras')])   # mat, mesh, box, area
# units: 1 = 100 px of the 1080x3000 picture; x to the right, z up, the camera looks along +y; the opening is x 0.9..9.9, z 9.6..25.6
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;wt=wd.node_tree;bg=wt.nodes['Background'];bg.inputs[0].default_value=(*lin('#3a4690'),1);bg.inputs[1].default_value=.55
def emit(col,s):
    m=bpy.data.materials.new('e');m.use_nodes=True;t=m.node_tree;e=t.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(*lin(col),1);e.inputs[1].default_value=s;t.links.new(e.outputs[0],t.nodes['Material Output'].inputs[0]);return m,t,e
# the sky: a clear gradient, darkest at the top, a little haze low down
sky,t,e=emit('#000000',1);g=t.nodes.new('ShaderNodeNewGeometry');sp=t.nodes.new('ShaderNodeSeparateXYZ');mr=t.nodes.new('ShaderNodeMapRange');mr.inputs[1].default_value=-2;mr.inputs[2].default_value=32;cr=t.nodes.new('ShaderNodeValToRGB');L=t.links.new
L(g.outputs['Position'],sp.inputs[0]);L(sp.outputs[2],mr.inputs[0]);L(mr.outputs[0],cr.inputs[0]);L(cr.outputs[0],e.inputs[0])
els=cr.color_ramp.elements;els[0].position=0;els[0].color=(*lin('#5a5f9c'),1);els[1].position=1;els[1].color=(*lin('#0b0e27'),1)
for p_,c_ in((.2,'#3d4486'),(.5,'#232a60'),(.78,'#141a42')):q=els.new(p_);q.color=(*lin(c_),1)
mesh([(-30,60,-20),(40,60,-20),(40,60,50),(-30,60,50)],[(0,1,2,3)],sky)
st,_=mat('#5a5d69',.42,1,rough_noise=.05,scale=.8);dk,_=mat('#34363f',.42,.7,rough_noise=.05,scale=1);gal,_=mat('#9a9ca4',.33,1,rough_noise=.08,scale=8);blk,_=mat('#0c0c10',.6)
X0,X1,Z0,Z1=.9,9.9,9.6,25.6
# the box of the board, its deep frame and a bright inner bead
box((5.4,2.2,17.6),(9.6,2.0,16.6),blk,.02)
for x in(X0-.24,X1+.24):box((x,.6,17.6),(.48,2.6,17.0),dk,.05);box((x+(.20 if x<5 else -.20),-.74,17.6),(.08,.10,16.16),gal,.02)
for z in(Z0-.24,Z1+.24):box((5.4,.6,z),(9.96,2.6,.48),dk,.05);box((5.4,-.74,z+(.20 if z<15 else -.20)),(9.16,.10,.08),gal,.02)
for z in range(11,26,2):
    for x in(X0-.24,X1+.24):
        bpy.ops.mesh.primitive_cylinder_add(radius=.07,depth=.06,location=(x,-.72,z),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(gal)
def rod(a,b,r,m):
    a,b=Vector(a),Vector(b);bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=(b-a).length,location=(a+b)/2,vertices=48);o=bpy.context.object;o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler();o.data.materials.append(m)
    for p in o.data.polygons:p.use_smooth=True
# lamps on arms along the top
lamp,_,_=emit('#ffe9cf',9)
for x in(2.2,5.4,8.6):
    rod((x,.4,Z1+.35),(x,-2.6,Z1+1.45),.055,gal);box((x,-2.85,Z1+1.42),(1.5,.62,.24),dk,.08,(math.radians(-24),0,0));box((x,-2.80,Z1+1.28),(1.3,.44,.03),lamp,.01,(math.radians(-24),0,0))
    l=bpy.data.lights.new('l','AREA');l.shape='RECTANGLE';l.size=1.3;l.size_y=.45;l.energy=520;l.color=(1,.86,.70);q=bpy.data.objects.new('l',l);q.location=(x,-2.75,Z1+1.2);sc.collection.objects.link(q);q.rotation_euler=(Vector((5.4+(x-5.4)*.8,0,14))-q.location).to_track_quat('-Z','Y').to_euler()
# the walkway: a grating with a steel edge, brackets below, the two legs of the board
box((5.4,-1.6,8.52),(12.6,3.0,.20),st,.03);box((5.4,-3.12,8.44),(12.6,.10,.52),gal,.03)
for i in range(64):box((-.9+i*.2,-1.6,8.645),(.05,2.9,.05),dk,.01)
for x in(1.4,4.07,6.73,9.4):rod((x,-2.9,8.3),(x,.6,6.4),.08,dk);box((x,.5,7.4),(.22,.3,2.6),dk,.03)
for x in(3.0,7.8):box((x,2.2,-1.5),(1.0,1.0,20),st,.05)
box((5.4,1.6,7.0),(5.6,.5,.6),dk,.04);rod((3.2,1.6,-3),(7.6,1.6,6.4),.12,dk);rod((7.6,1.6,-3),(3.2,1.6,6.4),.12,dk)
area((-14,-12,10),(5,0,14),10,900,(.55,.62,1));area((24,-14,24),(5,0,16),9,700,(.75,.72,1));area((5.4,-7,3),(5.4,0,8),7,260,(1,.55,.55))
cam=bpy.data.cameras.new('c');cam.type='ORTHO';co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co
tl=math.radians(5);c=Vector((5.4,-.7,15.0));cam.ortho_scale=30;co.location=c+Vector((0,-40*math.cos(tl),40*math.sin(tl)));co.rotation_euler=(math.pi/2-tl,0,0);sc.render.resolution_x,sc.render.resolution_y=1080,3000
sc.render.resolution_percentage=int(sys.argv[3]) if len(sys.argv)>3 else 100
sc.render.engine='CYCLES';sc.cycles.samples=samples;sc.cycles.use_denoising=True;sc.view_settings.view_transform='Standard';sc.view_settings.look='None';sc.render.image_settings.file_format='PNG';sc.render.filepath=outp;bpy.ops.render.render(write_still=True)
