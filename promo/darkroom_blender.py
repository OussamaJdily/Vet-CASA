# the darkroom: the developing tray seen from above, the wall with its bench, the safelight and a peg; all in white light, the film makes it red
# usage: darkroom_blender.py tray|room|lamp|peg samples out.png     (needs the bpy and numpy packages)
import bpy,sys,math,numpy as np
from mathutils import Vector
what,samples,outp=sys.argv[1],int(sys.argv[2]),sys.argv[3]
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
lin=lambda h:tuple(((c/12.92) if c<=.04045 else ((c+.055)/1.055)**2.4) for c in(int(h[i:i+2],16)/255 for i in(1,3,5)))
def mat(col,rough,metal=0,coat=0,rough_noise=0,scale=6,stretch=(1,1,1),bump=0,col2=None):
    m=bpy.data.materials.new('m');m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*lin(col),1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.15
    if rough_noise or bump or col2:
        g=t.nodes.new('ShaderNodeNewGeometry');mp=t.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=stretch;n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=8;L=t.links.new;L(g.outputs['Position'],mp.inputs[0]);L(mp.outputs[0],n.inputs['Vector'])
        r=t.nodes.new('ShaderNodeMapRange');r.inputs[1].default_value=.3;r.inputs[2].default_value=.7;r.inputs[3].default_value=rough-rough_noise;r.inputs[4].default_value=rough+rough_noise;L(n.outputs[0],r.inputs[0]);L(r.outputs[0],b.inputs['Roughness'])
        if bump:bp=t.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.03;L(n.outputs[0],bp.inputs['Height']);L(bp.outputs[0],b.inputs['Normal'])
        if col2:
            x=t.nodes.new('ShaderNodeMix');x.data_type='RGBA';x.inputs[6].default_value=(*lin(col),1);x.inputs[7].default_value=(*lin(col2),1);q=t.nodes.new('ShaderNodeMapRange');q.inputs[1].default_value=.35;q.inputs[2].default_value=.7;L(n.outputs[0],q.inputs[0]);L(q.outputs[0],x.inputs[0]);L(x.outputs[2],b.inputs['Base Color'])
    return m,b
def mesh(v,F,m,smooth=True):
    d=bpy.data.meshes.new('s');d.from_pydata(v,[],F);d.materials.append(m);d.polygons.foreach_set('use_smooth',[smooth]*len(F));o=bpy.data.objects.new('s',d);sc.collection.objects.link(o);return o
def box(c,s,m,bev=.03,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c,rotation=rot);o=bpy.context.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);k=o.modifiers.new('b','BEVEL');k.width=bev;k.segments=5;o.data.materials.append(m);return o
def area(loc,at,size,power,col=(1,1,1)):
    l=bpy.data.lights.new('l','AREA');l.size=size;l.energy=power;l.color=col;q=bpy.data.objects.new('l',l);q.location=loc;sc.collection.objects.link(q);q.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.cameras.new('c');cam.type='ORTHO';co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes['Background'];bg.inputs[1].default_value=.3
def tray(cx,cy,w,h,m,floor=0):      # rounded rectangles pulled through a profile: skirt, lip, wall, floor
    prof=[(-.06,-.02),(-.06,.55),(0,.72),(.07,.76),(.16,.76),(.23,.70),(.27,.55),(.42,.16),(.50,.07),(.62,.03),(1.2,.03)];rings=[]
    N=24
    for ins,z in prof:
        hw,hh=w/2-ins,h/2-ins;r=max(.12,.62-ins*.55);ring=[]
        for qx,qy,a0 in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
            for k in range(N):
                a=math.radians(a0+90*k/(N-1));x=cx+qx*(hw-r)+r*math.cos(a);y=cy+qy*(hh-r)+r*math.sin(a);ring.append((x,y,z+floor))
        rings.append(ring)
    # the pouring lip at the lower left corner
    for ri in range(2,8):
        for i,(x,y,z) in enumerate(rings[ri]):
            d=math.hypot(x-(cx-w/2+.2),y-(cy-h/2+.2));g=math.exp(-(d/.34)**2);rings[ri][i]=(x-.20*g,y-.20*g,z-.16*g)
    n=4*N;v=[p for r in rings for p in r];F=[(a*n+i,a*n+(i+1)%n,(a+1)*n+(i+1)%n,(a+1)*n+i) for a in range(len(rings)-1) for i in range(n)];F.append(tuple((len(rings)-1)*n+i for i in range(n)));mesh(v,F,m)
    for k in range(5):box((cx+(k-2)*w/6.4,cy,floor+.03),(.10,h-1.9,.05),m,.022)
if what=='tray':
    bench,_=mat('#2c2b2d',.42,rough_noise=.12,scale=22,bump=.05,col2='#312f32');wh,_=mat('#f1efeb',.28,coat=.3)
    box((5.4,9.6,-.5),(30,40,1),bench,.01);tray(5.4,19.2-11.55,7.6,12.0,wh);tray(5.4,-4.9,7.6,12.0,wh);tray(-4.0,19.2-11.55,7.6,12.0,wh);tray(14.8,19.2-11.55,7.6,12.0,wh)
    st,_=mat('#c9cacd',.26,1,rough_noise=.06,scale=20,stretch=(1,8,1));rb,_=mat('#c63a40',.5)
    area((-3,24,15),(5,8,0),4,3000);area((14,2,16),(5,8,0),9,800);area((5,30,6),(5,10,0),5,900)
    cam.ortho_scale=19.2;co.location=(5.4,9.6,30);co.rotation_euler=(0,0,0);sc.render.resolution_x,sc.render.resolution_y=1080,1920
elif what=='room':
    H=36.0;wall,_=mat('#6b6766',.85,scale=.5,bump=.10,rough_noise=.04,col2='#656160');top,_=mat('#1f1f21',.25,coat=.5,rough_noise=.06,scale=5);fr,_=mat('#4a4748',.5,rough_noise=.05);st,_=mat('#b7b8bb',.3,1)
    mesh([(-15,5,-3),(26,5,-3),(26,5,50),(-15,5,50)],[(0,1,2,3)],wall);CZ=8.0
    box((5.4,1.9,CZ-.2),(30,4.8,.40),top,.06);box((5.4,-.48,CZ-.2),(30,.06,.40),st,.02);box((5.4,2.6,CZ-6),(30,5,11.2),fr,.01)
    for i in range(-1,5):
        box((i*3.6,.06,CZ-3.6),(3.44,.12,5.9),fr,.05);box((i*3.6,-.12,CZ-1.15),(1.1,.10,.12),st,.05)
    area((-5,-9,24),(5,3,12),4,3300,(1,.98,.95));area((16,-10,18),(5,2,14),9,1200,(.95,.97,1));area((5.4,-10,34),(5.4,5,28),7,1500);area((5.4,-12,3),(5.4,0,4),8,300)
    tl=math.radians(7);c=Vector((5.4,-.4,16.0));cam.ortho_scale=H;co.location=c+Vector((0,-40*math.cos(tl),40*math.sin(tl)));co.rotation_euler=(math.pi/2-tl,0,0);sc.render.resolution_x,sc.render.resolution_y=1080,3600
else:
    sc.render.film_transparent=True;bg.inputs[1].default_value=.5
    if what=='lamp':
        k,_=mat('#1b1a1b',.35,coat=.4);s,_=mat('#8b8c90',.28,1)
        def lathe(p,m):
            n=160;v=[(r*math.cos(2*math.pi*i/n),y,r*math.sin(2*math.pi*i/n)) for r,y in p for i in range(n)];mesh(v,[(a*n+i,a*n+(i+1)%n,(a+1)*n+(i+1)%n,(a+1)*n+i) for a in range(len(p)-1) for i in range(n)],m)
        lathe([(2.0,1.5),(2.62,.9),(2.74,.2),(2.74,-.2),(2.66,-.32),(2.52,-.34),(2.40,-.26),(2.32,-.05)],k);lathe([(2.34,-.06),(2.36,-.20),(2.30,-.24),(2.22,-.20),(2.20,.0)],s)
        g=bpy.data.materials.new('g');g.use_nodes=True;b=g.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*lin('#ff4d55'),1);b.inputs['Roughness'].default_value=.12;b.inputs['Emission Color'].default_value=(*lin('#ff4d55'),1);b.inputs['Emission Strength'].default_value=.72
        lathe([(2.26-2.26*i/40+1e-4,-.02-.42*math.sin(math.pi/2*i/40)) for i in range(41)],g)
        for a in range(3):
            q=math.radians(90+a*120);box((2.55*math.cos(q),-.38,2.55*math.sin(q)),(.16,.10,.16),s,.045)
        box((0,1.0,4.2),(.34,.34,3.4),k,.08);cen=(0,0,.6);cam.ortho_scale=7.6
    else:
        w,_=mat('#c99a62',.6,rough_noise=.08,scale=5,stretch=(6,1,.6),bump=.15,col2='#b07f48');s,_=mat('#c4c5c8',.25,1)
        box((0,0,0),(.62,.4,3.0),w,.07);box((0,-.20,-.35),(.66,.06,.10),mat('#7d5630',.7)[0],.02)
        for z in(.30,.42,.54):
            bpy.ops.mesh.primitive_cylinder_add(radius=.06,depth=.78,location=(0,-.2,z),rotation=(0,math.pi/2,0));bpy.context.object.data.materials.append(s)
        cen=(0,0,0);cam.ortho_scale=3.2
    area((-5,-7,7),cen,3,700);area((6,-8,1),cen,5,180);co.location=(cen[0],-20,cen[2]);co.rotation_euler=(math.pi/2,0,0);sc.render.resolution_x=sc.render.resolution_y=1300 if what=='lamp' else 400
sc.render.engine='CYCLES';sc.cycles.samples=samples;sc.cycles.use_denoising=True;sc.view_settings.view_transform='Standard';sc.view_settings.look='None';sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.filepath=outp;bpy.ops.render.render(write_still=True)
