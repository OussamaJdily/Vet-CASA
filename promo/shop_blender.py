# the shop: a painted rolling shutter (the lettering is an image, white on black) and the counter behind it
# usage: shop_blender.py shutter lettering.png samples out.png | shop_blender.py counter - samples out.png     (needs the bpy and numpy packages)
import bpy,sys,math,numpy as np
from mathutils import Vector
what,img,samples,outp=sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4]
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
lin=lambda h:tuple(((c/12.92) if c<=.04045 else ((c+.055)/1.055)**2.4) for c in(int(h[i:i+2],16)/255 for i in(1,3,5)))
def mat(col,rough,metal=0,coat=0):
    m=bpy.data.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*lin(col),1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.2;return m,b
def sheet(pts,x0,x1,m):   # a profile (y,z) pulled along x
    v=[(x,y,z) for x in(x0,x1) for y,z in pts];n=len(pts);d=bpy.data.meshes.new('s');d.from_pydata(v,[],[(i,i+n,i+n+1,i+1) for i in range(n-1)]);o=bpy.data.objects.new('s',d);sc.collection.objects.link(o);d.materials.append(m);d.polygons.foreach_set('use_smooth',[True]*len(d.polygons));return o
def box(c,s,m,bev=.03):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c);o=bpy.context.object;o.scale=s;bpy.ops.object.transform_apply(scale=True);k=o.modifiers.new('b','BEVEL');k.width=bev;k.segments=4;o.data.materials.append(m);return o
def area(loc,at,size,power,col=(1,1,1),sy=None):
    l=bpy.data.lights.new('l','AREA');l.size=size;l.energy=power;l.color=col
    if sy:l.shape='RECTANGLE';l.size_y=sy
    q=bpy.data.objects.new('l',l);q.location=loc;sc.collection.objects.link(q);q.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.cameras.new('c');cam.type='ORTHO';co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes['Background']
if what=='shutter':
    W,H=10.8,20.0;m,b=mat('#ff4d55',.42,0,.15);t=m.node_tree;L=t.links.new;N=t.nodes.new
    geo=N('ShaderNodeNewGeometry');sp=N('ShaderNodeSeparateXYZ');L(geo.outputs['Position'],sp.inputs[0]);cb=N('ShaderNodeCombineXYZ')
    for i,(o,dv) in enumerate(((0,W),(2,H))):
        q=N('ShaderNodeMath');q.operation='DIVIDE';q.inputs[1].default_value=dv;L(sp.outputs[o],q.inputs[0]);L(q.outputs[0],cb.inputs[i])
    im=N('ShaderNodeTexImage');im.image=bpy.data.images.load(img);im.image.colorspace_settings.name='Non-Color';im.extension='CLIP';L(cb.outputs[0],im.inputs[0])
    def noise(scale,lo,hi,st=(1,1,1),det=8):
        mp=N('ShaderNodeMapping');mp.inputs['Scale'].default_value=st;L(geo.outputs['Position'],mp.inputs[0]);n=N('ShaderNodeTexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=det;L(mp.outputs[0],n.inputs['Vector']);r=N('ShaderNodeMapRange');r.inputs['From Min'].default_value=lo;r.inputs['From Max'].default_value=hi;L(n.outputs[0],r.inputs[0]);return r.outputs[0]
    def mix(f,a,c):
        x=N('ShaderNodeMix');x.data_type='RGBA';L(f,x.inputs[0])
        for k,v in((6,a),(7,c)):
            if isinstance(v,str):x.inputs[k].default_value=(*lin(v),1)
            else:L(v,x.inputs[k])
        return x.outputs[2]
    mul=N('ShaderNodeMath');mul.operation='MULTIPLY';L(im.outputs[0],mul.inputs[0]);L(noise(9,.27,.36),mul.inputs[1])        # the brush leaves a few thin places
    coat=mix(noise(.5,.35,.75),'#fb4a52','#f0434c');dirt=noise(1.1,.60,.95,(2.2,1,.22));coat=mix(dirt,coat,'#c4373d')          # rain marks run down
    L(mix(mul.outputs[0],coat,'#fff8ef'),b.inputs['Base Color']);bp=N('ShaderNodeBump');bp.inputs['Strength'].default_value=.12;bp.inputs['Distance'].default_value=.05;L(noise(2.6,.3,.7,(1,1,2.5)),bp.inputs['Height']);L(bp.outputs[0],b.inputs['Normal'])
    P=.60;z=.62;pts=[]
    while z<H+P:
        for k in range(25):
            u=k/24;pts.append((-.15*math.sin(math.pi*u)**.62,z+.045+u*(P-.045)))
        pts+=[(.07,z+P+.004),(.07,z+P+.041)];z+=P
    sheet(pts,-.2,W+.2,m)
    bar,_=mat('#e8424a',.38,0,.2);rub,_=mat('#1c1a1b',.75);met,_=mat('#b9babd',.3,1)
    box((W/2,-.06,.36),(W+1,.34,.56),bar,.05);box((W/2,-.05,.04),(W+1,.30,.14),rub,.04)
    for x in(W*.5,):
        box((x,-.27,.37),(1.5,.05,.34),met,.03);box((x-.55,-.36,.37),(.12,.2,.14),met,.03);box((x+.55,-.36,.37),(.12,.2,.14),met,.03);box((x,-.46,.37),(1.24,.10,.14),met,.045)
    area((-3,-9,27),(5,0,11),6,3500,(1,.96,.92));area((14,-14,8),(5,0,8),9,1350,(1,.98,1));area((5,-16,3),(5,0,3),8,520);bg.inputs[1].default_value=.35
    cam.ortho_scale=H;co.location=(W/2,-30,H/2);co.rotation_euler=(math.pi/2,0,0);sc.render.resolution_x,sc.render.resolution_y=1080,2000
else:
    W,H=10.8,27.0;w,_=mat('#efe7da',.9);f,_=mat('#fbf7f0',.45,0,.1);top,_=mat('#f4ede2',.22,0,.4)
    sheet([(5,-2),(5,34)],-12,24,w)
    CZ=10.0;R=.27;pts=[]
    n=int(20/(2*R))
    v=[];F=[];xs=[]
    for i in range(-10,n+10):
        for k in range(16):
            a=math.pi*k/16;xs.append((i*2*R+R-R*math.cos(a),-.24*math.sin(a)))
    N=len(xs);v=[(x,y,z) for z in(-2,CZ-.36) for x,y in xs];F=[(i,i+1,i+1+N,i+N) for i in range(N-1)];d=bpy.data.meshes.new('f');d.from_pydata(v,[],F);d.materials.append(f);d.polygons.foreach_set('use_smooth',[True]*len(F));sc.collection.objects.link(bpy.data.objects.new('f',d))
    box((W/2,1.9,CZ-.18),(26,4.6,.36),top,.07)
    area((-6,-10,24),(5,2,13),5,3900,(1,.96,.90));area((16,-10,16),(5,2,12),9,1300,(.95,.97,1));area((5.4,-12,4),(5.4,0,5),8,240);bg.inputs[1].default_value=.42
    tl=math.radians(7);c=Vector((W/2,-.4,13.5));cam.ortho_scale=H;co.location=c+Vector((0,-30*math.cos(tl),30*math.sin(tl)));co.rotation_euler=(math.pi/2-tl,0,0);sc.render.resolution_x,sc.render.resolution_y=1080,2700
sc.render.engine='CYCLES';sc.cycles.samples=samples;sc.cycles.use_denoising=True;sc.view_settings.view_transform='Standard';sc.view_settings.look='None';sc.render.image_settings.file_format='PNG';sc.render.filepath=outp;bpy.ops.render.render(write_still=True)
