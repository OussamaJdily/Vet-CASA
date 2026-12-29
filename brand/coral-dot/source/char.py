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

from mathutils import Matrix,Euler
Q=a[1]=='hi';POSE=a[2]
def ob(o,mat,par=None):
    o.data.materials.append(mat)
    if par:o.parent=par
    return o
def ball(loc,sc,mat,rot=(0,0,0),par=None,seg=96):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,radius=1,location=loc,rotation=rot);o=bpy.context.object;o.scale=sc;bpy.ops.object.shade_smooth();return ob(o,mat,par)
coral=mt((1,.070,.080),.62,0);white=mt((.93,.93,.93),.32,.3);ink=mt((.006,.006,.007),.18,.6);shine=mt((1,1,1),.3,0)
shine.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(1,1,1,1);shine.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=.9
hd=bpy.data.objects.new('head',None);S.collection.objects.link(hd)
ball((0,0,0),(1,.97,1),coral,par=hd)
def on(yaw,pit,r=1):   # point on the head, z to camera
    y,p=math.radians(yaw),math.radians(pit);return Vector((math.sin(y)*math.cos(p),math.sin(p)*.97,math.cos(y)*math.cos(p)))*r,Euler((-p,y,0),'YXZ') 
def rot(yaw,pit):return (Matrix.Rotation(math.radians(yaw),3,'Y')@Matrix.Rotation(math.radians(-pit),3,'X')).to_euler()
gx,gy=(-.075,-.035)
PH=float(a[4]) if len(a)>4 else 13
def oh(yaw):          # an o of the wordmark, wrapped on the head: white ring, ink counter
    import bmesh
    R=rot(yaw,PH).to_matrix();me=bpy.data.meshes.new('o');bm=bmesh.new();N=96;K=14;rows=[]
    ax,ay,wd=.205,.265,.088
    for i in range(N):
        t=2*math.pi*i/N;e=.86;cx=math.copysign(abs(math.cos(t))**e,math.cos(t));sy=math.copysign(abs(math.sin(t))**e,math.sin(t));row=[]
        for q in range(K):
            u=2*math.pi*q/K;d=wd*.5*math.cos(u);h=.045*math.sin(u);x=(ax+d)*cx;y=(ay+d)*sy;v=Vector((x,y,1)).normalized()*(1.012+h);row.append(bm.verts.new(R@v))
        rows.append(row)
    for i in range(N):
        for q in range(K):bm.faces.new((rows[i][q],rows[(i+1)%N][q],rows[(i+1)%N][(q+1)%K],rows[i][(q+1)%K]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);o=bpy.data.objects.new('o',me);S.collection.objects.link(o);[setattr(p,'use_smooth',True) for p in me.polygons];ob(o,white,hd)
    p=R@Vector((0,0,.955));ball(p,(.190,.250,.082),ink,rot(yaw,PH),hd)
    ball(R@Vector((-.055,.095,1.022)),(.052,.062,.014),shine,rot(yaw,PH),hd,32)
for s in(-1,1):oh(s*19.5)
def tube(pts,r,mat,par=None):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=10;c.use_fill_caps=True;sp=c.splines.new('NURBS');sp.points.add(len(pts)-1);sp.use_endpoint_u=True;sp.order_u=3;sp.resolution_u=24
    for q,v in zip(sp.points,pts):q.co=(*v,1)
    o=bpy.data.objects.new('t',c);S.collection.objects.link(o);ob(o,mat,par)
    for v in(pts[0],pts[-1]):ball(v,(r,r,r),mat,par=par,seg=40)
def jay(x,top,z,L,tilt,par=None):   # the j of the wordmark, flat end, square corner inside, round outside
    w=.115;pts=[]
    c=bpy.data.curves.new('j','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=.105;c.bevel_depth=.022;c.bevel_resolution=4;sp=c.splines.new('POLY')
    P=[(w,0),(w,-L+.24)]+[(w-.24+.24*math.cos(t),-L+.24+.24*math.sin(t)) for t in np.linspace(0,-math.pi/2,14)]+[(-.40,-L),(-.40,-L+.205),(-w-.05,-L+.205)]+[(-w-.05+.05*math.cos(t),-L+.255+.05*math.sin(t)) for t in np.linspace(-math.pi/2,0,6)]+[(-w,0)]
    sp.points.add(len(P)-1);sp.use_cyclic_u=True
    for q,v in zip(sp.points,P):q.co=(*v,0,1)
    o=bpy.data.objects.new('j',c);S.collection.objects.link(o);o.location=(x,top,z);o.rotation_euler=(math.radians(tilt[0]),math.radians(-16),math.radians(tilt[1]));ob(o,white)
if POSE=='sit':jay(-.30,-.58,.44,1.22,(-7,-5));jay(.37,-.58,.44,1.22,(3,4))
elif POSE=='stand':jay(-.30,-.80,.10,1.02,(0,0));jay(.42,-.80,.10,1.02,(0,0))
hd.rotation_euler=(math.radians(7),math.radians(-15),math.radians(5))
S.cycles.samples=40 if Q else 14;k=1 if Q else .4;view(3.3,int(1080*k),int(1260*k),D=13,cx=0,cy=-.32)
if MODE=='stone':   # lamp upper left-front (screen side), hot stone below
    bg.inputs[0].default_value=(1,.5,.48,1);bg.inputs[1].default_value=.13;light('AREA',560,(-.55,-.75,-.75),loc=(3.4,4.8,5),size=2.6);l=light('AREA',210,(.1,1,-.35),loc=(-.6,-5,2),size=5);l.data.color=(1,.2,.18);light('AREA',240,(.9,-.25,.35),loc=(-4.6,1.4,-2),size=2.4)
else:bg.inputs[0].default_value=(1,.96,.95,1);bg.inputs[1].default_value=.5;light('AREA',620,(-.5,-.8,-.8),loc=(3.2,5,5),size=4);light('AREA',200,(.9,-.2,.3),loc=(-4.6,1.2,-2),size=3)
if POSE=='head':view(2.12,int(1340*k),int(1340*k),D=13);hd.rotation_euler=(math.radians(0),math.radians(-9),math.radians(4))
S.render.threads=int(a[5]) if len(a)>5 else 1
shot(a[3])
