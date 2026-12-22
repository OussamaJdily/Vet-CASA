# studio set: display, stand, keyboard, mouse, desk. 1 unit = 10 cm. usage: set.py lit|dim scale samples out
import bpy,sys,math
mode,scale,samples,outp=sys.argv[1],float(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
def mat(n,col,rough=.5,metal=0,**k):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    for a,v in k.items():b.inputs[a.replace('_',' ')].default_value=v
    return m
def noise(m,s,lo,hi,stretch=None):
    t=m.node_tree;n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=s;n.inputs['Detail'].default_value=6;r=t.nodes.new('ShaderNodeMapRange');r.inputs['To Min'].default_value=lo;r.inputs['To Max'].default_value=hi
    c=t.nodes.new('ShaderNodeTexCoord');p=t.nodes.new('ShaderNodeMapping');p.inputs['Scale'].default_value=stretch or(1,1,1)
    t.links.new(c.outputs['Object'],p.inputs[0]);t.links.new(p.outputs[0],n.inputs['Vector']);t.links.new(n.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],t.nodes['Principled BSDF'].inputs['Roughness'])
alu=mat('alu',(.60,.61,.63),.3,1);noise(alu,6,.24,.36,(1,1,14))
aluL=mat('aluL',(.78,.79,.81),.28,1);black=mat('black',(.004,.004,.005),.12);desk=mat('desk',(.50,.51,.54),.3,Coat_Weight=.25,Coat_Roughness=.18);noise(desk,3,.24,.36)
wall=mat('wall',(.62,.63,.67),.9);key=mat('key',(.82,.83,.85),.42);mouseM=mat('mouse',(.86,.87,.89),.13,Coat_Weight=.6,Coat_Roughness=.05);dark=mat('dark',(.006,.006,.008),.6)
def box(n,cx,cy,cz,sx,sy,sz,m,bev=.02,seg=5):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(cx,cy,cz));o=bpy.context.object;o.name=n;o.scale=(sx,sy,sz);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(m)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=seg;b.limit_method='ANGLE';bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))
    return o
def plate(n,w,h,r,y0,y1,cz,m,bev=.012):   # rounded rectangle in the screen plane
    c=bpy.data.curves.new(n,'CURVE');c.dimensions='2D';c.fill_mode='BOTH';s=c.splines.new('POLY');pts=[]
    for sx,sy,a in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for i in range(17):
            t=math.radians(a+i*90/16);pts.append((sx*(w/2-r)+r*math.cos(t),sy*(h/2-r)+r*math.sin(t)))
    s.points.add(len(pts)-1);s.use_cyclic_u=True
    for p,(x,z) in zip(s.points,pts):p.co=(x,z,0,1)
    c.extrude=(y1-y0)/2-bev;c.bevel_depth=bev;c.offset=-bev;c.bevel_resolution=4;o=bpy.data.objects.new(n,c);sc.collection.objects.link(o);o.rotation_euler=(math.pi/2,0,0);o.location=(0,(y0+y1)/2,cz);c.materials.append(m);return o
Z=2.78                                    # display centre = eye level
plate('body',6.21,3.44,.075,.02,.22,Z,alu,.02);plate('glass',6.19,3.42,.068,0,.05,Z,black,.008)
bpy.ops.mesh.primitive_plane_add(size=1,location=(0,-.003,Z),rotation=(math.pi/2,0,0));s=bpy.context.object;s.scale=(6.07,3.28,1);em=bpy.data.materials.new('em');em.use_nodes=True;nt=em.node_tree;nt.nodes.clear();e=nt.nodes.new('ShaderNodeEmission');o=nt.nodes.new('ShaderNodeOutputMaterial');nt.links.new(e.outputs[0],o.inputs[0])
e.inputs[0].default_value=(.95,.97,1,1);e.inputs[1].default_value=1.0 if mode=='lit' else .04;s.data.materials.append(em)
# stand
box('neck',0,.42,1.05,1.36,.11,2.1,alu,.03);box('foot',0,-.12,.055,1.5,1.25,.11,aluL,.045,8)
# desk, wall, floor
box('desk',0,-.95,-.09,14,6.1,.18,desk,.02);box('apron',0,-.98,-1.62,14.2,6.2,3.2,dark,.02)
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,4.2,5),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(wall)
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,-3));bpy.context.object.data.materials.append(dark)
# keyboard
ky,kw,kd=-1.72,2.82,1.12;tilt=math.radians(3)
def onk(x,v,h):return(x,ky+v*math.cos(tilt),.075+v*math.sin(tilt)+h)
k=box('kb',*onk(0,0,-.012),kw,kd,.045,aluL,.02);k.rotation_euler=(tilt,0,0)
rows=[[1]*14,[1]*13+[1.5],[1.5]+[1]*12+[1],[1.75]+[1]*11+[1.75],[2.25]+[1]*10+[2.25],[1,1,1,1.25,5,1.25,1,1,1,1]]
pitch=(kd-.09)/6
for ri,r in enumerate(rows):
    tw=sum(r);u=(kw-.08)/tw;x=-kw/2+.04
    for w in r:
        q=box('k',*onk(x+w*u/2,kd/2-.045-pitch*(ri+.5),.022),w*u-.03,pitch-.03,.03,key,.013,3);q.rotation_euler=(tilt,0,0);x+=w*u
# mouse
bpy.ops.mesh.primitive_uv_sphere_add(segments=96,ring_count=48,location=(2.17,-1.72,.02));m=bpy.context.object
for v in m.data.vertices:
    x,y,z=v.co;f=lambda t,p:math.copysign(abs(t)**p,t);v.co=(f(x,.86)*.235,f(y,.9)*.47,(max(z,0)**.8)*.17*(1-.12*y))
bpy.ops.object.shade_smooth();m.data.materials.append(mouseM);m.rotation_euler=(0,0,math.radians(-62));box('mbase',2.17,-1.72,.012,.3,.3,.02,dark,0)
# light
def area(n,loc,rot,sx,sy,p,col=(1,1,1)):
    l=bpy.data.lights.new(n,'AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=p;l.color=col;o=bpy.data.objects.new(n,l);o.location=loc;o.rotation_euler=[math.radians(a) for a in rot];sc.collection.objects.link(o);o.visible_camera=False;return o
area('halo',(0,.9,2.5),(90,0,0),6,3.4,170,(.93,.95,1))       # behind the display, on the wall
area('top',(0,-1.5,10.5),(0,0,0),9,4,120,(.95,.97,1));area('front',(0,-9,7),(48,0,0),6,3,45);area('side',(-7,-3,5),(0,-62,0),3,5,75,(.9,.95,1));area('rim',(7,0,4.5),(0,68,0),2,5,55)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.5,.55,.65,1);w.node_tree.nodes['Background'].inputs[1].default_value=.05
c=bpy.data.cameras.new('c');c.sensor_fit='HORIZONTAL';c.sensor_width=36;c.lens=36*14/7.36;c.shift_y=-.103;co=bpy.data.objects.new('c',c);co.location=(0,-14,Z);co.rotation_euler=(math.pi/2,0,0);sc.collection.objects.link(co);sc.camera=co
r=sc.render;r.engine='CYCLES';r.resolution_x=int(1080*scale);r.resolution_y=int(1920*scale);r.image_settings.file_format='PNG';r.image_settings.color_mode='RGB';r.image_settings.color_depth='16';sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast'
sc.view_settings.exposure=.3;sc.cycles.samples=samples;sc.cycles.use_denoising=True;sc.cycles.use_adaptive_sampling=True;sc.cycles.adaptive_threshold=.012;sc.cycles.max_bounces=6
r.filepath=outp;bpy.ops.render.render(write_still=True)
