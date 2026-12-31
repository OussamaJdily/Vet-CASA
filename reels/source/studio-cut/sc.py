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
light('SUN',3.0,(.62,-.80,-1.25),.16)
k=light('AREA',520,(.5,-.6,-1),loc=(-3.6,4.4,6),size=3.2)
def mat(c,rough=.4,coat=0,sss=0,metal=0):
    m=bpy.data.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=rough;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.12;b.inputs['Metallic'].default_value=metal
    if sss:b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(.10,.05,.03)
    return m
def catcher(z=0):
    me=bpy.data.meshes.new('g');me.from_pydata([(-20,-20,z),(20,-20,z),(20,20,z),(-20,20,z)],[],[(0,1,2,3)]);g=bpy.data.objects.new('g',me);g.is_shadow_catcher=True;S.collection.objects.link(g)
def mesh(v,f,m,uv=None):
    me=bpy.data.meshes.new('x');me.from_pydata(v.tolist() if hasattr(v,'tolist') else v,[],f.tolist() if hasattr(f,'tolist') else f);me.materials.append(m);me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    if uv is not None:
        l=me.uv_layers.new();ix=np.empty(len(me.loops),int);me.loops.foreach_get('vertex_index',ix);l.data.foreach_set('uv',uv[ix].ravel())
    o=bpy.data.objects.new('x',me);S.collection.objects.link(o);return o
def grid(nu,nv,wrap=False):
    i,j=np.meshgrid(np.arange(nu-(0 if wrap else 1)),np.arange(nv-1),indexing='ij');q=lambda i,j:(i%nu)*nv+j
    return np.stack([q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1)],-1).reshape(-1,4)
rng=np.random.default_rng(5)
def vnoise(x,y,seed=0):
    r=np.random.default_rng(seed).random((256,256));xi=np.floor(x).astype(int);yi=np.floor(y).astype(int);u=x-xi;v=y-yi;u=u*u*(3-2*u);v=v*v*(3-2*v);g=lambda i,j:r[i%256,j%256]
    return (g(xi,yi)*(1-u)+g(xi+1,yi)*u)*(1-v)+(g(xi,yi+1)*(1-u)+g(xi+1,yi+1)*u)*v
def fbm(x,y,o=4,seed=0):return sum(vnoise(x*2**i,y*2**i,seed+i)/2**i for i in range(o))/2
def shot(p):S.render.filepath=p;bpy.ops.render.render(write_still=True)
CLAY=(1.0,.105,.075)
sst=lambda a,b,x:(lambda u:u*u*(3-2*u))(np.clip((x-a)/(b-a),0,1))
def clay_mat():return mat(CLAY,.42,.35,.12)

def curve(polys,z0,ext,bev,m,res=4):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=ext;c.bevel_depth=bev;c.bevel_resolution=res
    for pts,smooth in polys:
        sp=c.splines.new('POLY');sp.points.add(len(pts)-1);sp.use_cyclic_u=True
        for p,q in zip(sp.points,pts):p.co=(q[0],q[1],0,1)
    c.materials.append(m);o=bpy.data.objects.new('c',c);o.location=(0,0,z0);S.collection.objects.link(o);return o
def cr(P,n=14,closed=True):
    P=np.array(P,float);N=len(P);o=[]
    for i in range(N if closed else N-1):
        a,b,c_,d=[P[(i+k)%N] if closed else P[min(max(i+k,0),N-1)] for k in(-1,0,1,2)]
        for u in np.linspace(0,1,n,endpoint=False):o.append(.5*(2*b+(c_-a)*u+(2*a-5*b+4*c_-d)*u*u+(3*b-a-3*c_+d)*u**3))
    return np.array(o)
steel=mat((.62,.64,.67),.24,0,0,1);n=steel.node_tree;t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=9;mp=n.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(9,.5,1);co=n.nodes.new('ShaderNodeTexCoord');u=n.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=.10;n.links.new(co.outputs['Object'],mp.inputs[0]);n.links.new(mp.outputs[0],t.inputs[0]);n.links.new(t.outputs[0],u.inputs['Height']);n.links.new(u.outputs[0],n.nodes['Principled BSDF'].inputs['Normal'])
blk=mat((.012,.012,.013),.34,.25);cor=mat((1.0,.105,.075),.32,.5)
E=[]
def half(sg,z,hm):   # blades point to -x, cutting edge on y=0, body above for sg=1
    e=bpy.data.objects.new('e',None);S.collection.objects.link(e)
    bl=[(-3.05,.0),(-2.2,.0),(-1.0,-.01),(.0,-.06),(.45,-.16),(.95,-.24),(1.0,-.02),(.55,.12),(.18,.24),(-.35,.27),(-1.2,.24),(-2.1,.15),(-2.75,.07)]
    P=np.array([(x,y*sg) for x,y in bl]);o1=curve([(P,0)],z,.028,.012,steel)
    # handle loop on the opposite side of the pivot
    lo=cr([(.75,-.05),(1.15,-.02),(1.7,-.10),(2.35,-.13),(2.85,-.30),(3.0,-.66),(2.75,-1.02),(2.2,-1.14),(1.65,-1.0),(1.30,-.66),(1.02,-.40),(.72,-.30)]);li=cr([(1.62,-.42),(2.05,-.34),(2.5,-.40),(2.70,-.62),(2.52,-.84),(2.12,-.92),(1.74,-.80),(1.52,-.58)])
    o2=curve([(lo*[1,sg],0),(li*[1,sg],0)],z+.02,.05,.085,hm,6)
    for o in(o1,o2):o.parent=e
    e['s']=sg;E.append(e)
half(1,.30,blk);half(-1,.20,cor)
bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=.13,depth=.07,location=(0,0,.385));o=bpy.context.object;o.data.materials.append(steel);b=o.modifiers.new('b','BEVEL');b.width=.02;b.segments=4
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,.42));o=bpy.context.object;o.scale=(.2,.03,.02);o.rotation_euler=(0,0,.6);o.data.materials.append(blk)
TH={'u':-90,'r':180,'d':-125}[a[0]]
piv=[o for o in S.objects if o.type=='MESH' and not o.parent];R=bpy.data.objects.new('R',None);S.collection.objects.link(R)
for o in piv+E:o.parent=R
R.rotation_euler=(0,0,math.radians(TH));catcher();S.cycles.samples=20
if len(a)>2:view(7.6,420,420)
else:view(7.6,1000,1000)
for f in lst(a[1]):
    g=math.radians(f*3.4)
    for e in E:e.rotation_euler=(0,0,-g*e['s'])
    shot(f'pr/{"t" if len(a)>2 else "sc"}_{a[0]}_{f}.png')
