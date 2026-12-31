import bpy,sys,math
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as w2c
OUT='/tmp/claude-0/s/225899765348/scratchpad/bb/';view=sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=28;s.cycles.use_denoising=True;s.render.film_transparent=True;s.view_settings.view_transform='Standard';s.render.threads_mode='FIXED';s.render.threads=2
def lin(h):return [((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in(0,2,4)]
def M(col,rough,metal=0,bump=0,emit=0,coat=0,scale=60):
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree;b=next(x for x in n.nodes if x.type=='BSDF_PRINCIPLED');c=(*lin(col),1)
    b.inputs['Base Color'].default_value=c;b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat
    if emit:b.inputs['Emission Color'].default_value=c;b.inputs['Emission Strength'].default_value=emit
    if bump:
        t=n.nodes.new('ShaderNodeTexVoronoi');t.inputs['Scale'].default_value=scale;q=n.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump;q.inputs['Distance'].default_value=.02;g=n.nodes.new('ShaderNodeTexCoord');n.links.new(g.outputs['Object'],t.inputs['Vector']);n.links.new(t.outputs[0],q.inputs['Height']);n.links.new(q.outputs[0],b.inputs['Normal'])
    return m
silver=M('DEDCD8',.22,1);steel=M('A9AEB6' if view!='chair' else 'C9CCD0',.24,1);dark=M('1B1B1D',.36,.3,0,0,.5);leather=M('FF5144',.42,0,.25,0,.35,14);blk=M('0B0B0C',.5);coral=M('FF4A3D',.35,0,0,0,.6);gold=M('E9A15F',.28,.85);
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

import os
def poly(pts,d,mat,z=0,bev=.02):
    cu=bpy.data.curves.new('c','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=d/2;cu.bevel_depth=bev;cu.bevel_resolution=3
    for P in(pts if isinstance(pts[0],list) else [pts]):
        q=cu.splines.new('POLY');q.points.add(len(P)-1);q.use_cyclic_u=True
        for i,(x,y) in enumerate(P):q.points[i].co=(x,y,0,1)
    o=bpy.data.objects.new('c',cu);o.data.materials.append(mat);o.location=(0,0,z);s.collection.objects.link(o);return o
def circ(cx,cy,rx,ry,n=64,rot=0):return [(cx+rx*math.cos(t)*math.cos(rot)-ry*math.sin(t)*math.sin(rot),cy+rx*math.cos(t)*math.sin(rot)+ry*math.sin(t)*math.cos(rot)) for t in[2*math.pi*i/n for i in range(n)]]
if view=='clip':   # clippers seen from above, blade to +y
    def w(y):return 1.0+.22*math.exp(-((y-1.9)/.55)**2)-.17*math.exp(-((y+.3)/1.0)**2)+.05*math.exp(-((y+2.6)/.7)**2)
    ys=[-3.1+i*5.3/60 for i in range(61)]
    def en(y):return min(1,((y+3.1)/.5+.001)**.5) if y<-2.6 else 1
    out=[(-w(y)*en(y),y) for y in ys]+[(w(y)*en(y),y) for y in reversed(ys)]
    poly(out,.75,dark,0,.2);inn=[(x*.72,(y+.35)*.80-.35) for x,y in out];poly(inn,.2,gold,.55,.05);poly([(x*.93,(y+.35)*.95-.35) for x,y in inn],.2,dark,.6,.05)
    box((0,2.35,.0),(2.42,.62,.62),steel,.07);box((0,2.62,.28),(2.5,.5,.12),silver,.03)
    for i in range(23):box((-1.2+i*2.4/22,2.98,.28),(.062,.42,.1),silver,.015,2)
    for i in range(17):box((-1.1+i*2.2/16,2.86,.12),(.08,.42,.08),steel,.015,2)
    for x in(-.8,.8):prof([(0,.06),(.11,.06),(.13,0)],silver,(x,2.42,.33),'z',32)
    box((0,.35,.78),(.42,1.15,.16),coral,.075);box((0,.62,.88),(.3,.36,.08),coral,.035)
    for k in range(4):box((0,-1.2-.22*k,.74),(.75-.08*k,.07,.05),blk,.02)
    cu=bpy.data.curves.new('cord','CURVE');cu.dimensions='3D';cu.bevel_depth=.13;q=cu.splines.new('BEZIER');q.bezier_points.add(2)
    for bp,p in zip(q.bezier_points,((0,-3.0,0),(.35,-5.2,0),(-.2,-9,0))):bp.co=p;bp.handle_left_type=bp.handle_right_type='AUTO'
    co=bpy.data.objects.new('cord',cu);cu.materials.append(blk);s.collection.objects.link(co);prof([(.24,0),(.2,.0)],blk,(0,-3.1,0))
if view in('scA','scB'):  # one half of the scissors, pivot at origin, blade to +y
    m=1 if view=='scA' else -1
    bl=[(-.05,4.25),(.06,4.0),(.17,2.8),(.27,1.5),(.33,.5),(.33,-.2),(.2,-.8),(-.02,-1.3),(-.2,-1.8),(-.34,-2.35),(-.6,-2.3),(-.52,-1.8),(-.38,-1.2),(-.24,-.6),(-.17,0),(-.13,.6),(-.09,2.2)]
    poly([(x*m,y) for x,y in bl],.1,steel,.07*m,.035)
    poly([(x*m,y) for x,y in[(-.03,4.0),(.03,3.8),(.05,2.6),(.06,1.3),(.05,.5),(-.06,.5),(-.05,2.4)]],.02,dark,.07*m+.07,.004)
    o1=circ(-.72*m,-3.0,.62,.8,72,.12*m);poly([o1,circ(-.72*m,-3.0,.42,.6,72,.12*m)],.16,coral if m>0 else dark,.05*m,.07)
    if m<0 or True:prof([(0,.1),(.15,.1),(.18,.07),(.18,0)],gold,(0,0,.16),'z',48)
if view=='chair':
    R=bpy.data.objects.new('R',None);s.collection.objects.link(R);b0=set(bpy.data.objects)
    prof([(0,.0),(1.15,.0),(1.2,.04),(1.15,.12),(.5,.2),(.3,.26),(0,.26)],silver,(0,0,-2.6),'z');prof([(.2,0),(.2,1.0)],silver,(0,0,-2.4),'z');prof([(.3,0),(.3,.45),(.24,.5)],steel,(0,0,-1.9),'z')
    b1=set(bpy.data.objects)
    box((0,0,-1.32),(1.7,1.6,.14),dark,.06);box((0,-.05,-1.02),(1.72,1.75,.5),leather,.2,8)
    bk=box((0,.86,.2),(1.68,.42,2.0),leather,.18,8);bk.rotation_euler.x=-.2;bkd=box((0,1.08,.18),(1.76,.14,2.06),dark,.06);bkd.rotation_euler.x=-.2
    for z in(-.35,.1,.55):
        q=box((0,.66+.2*(z+.6)*.9,z),(1.5,.05,.035),blk,.015);q.rotation_euler.x=-.2
    hd=box((0,1.2,1.62),(1.0,.34,.5),leather,.15,8);hd.rotation_euler.x=-.2
    for x in(-.2,.2):q=box((x,1.13,1.3),(.07,.07,.5),silver,.03);q.rotation_euler.x=-.2
    for x in(-1.06,1.06):
        box((x,.0,-.35),(.3,1.55,.2),leather,.09,8);box((x,.0,-.48),(.26,1.5,.08),silver,.03);box((x,-.55,-.86),(.1,.14,.75),silver,.04);box((x,.55,-.86),(.1,.14,.75),silver,.04)
    for x in(-.5,.5):q=box((x,-1.15,-1.62),(.08,.9,.08),silver,.03);q.rotation_euler.x=.75
    q=box((0,-1.5,-1.98),(1.3,.62,.1),silver,.045);q.rotation_euler.x=.25;q=box((0,-1.5,-1.92),(1.1,.46,.06),blk,.02);q.rotation_euler.x=.25
    for o in set(bpy.data.objects)-b1:o.parent=R
w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;n=w.node_tree;bg=n.nodes['Background'];g=n.nodes.new('ShaderNodeTexGradient');bg.inputs[0].default_value=(.95,.97,1,1);bg.inputs[1].default_value=.45
def area(loc,sz,e,col=(1,1,1),sy=None):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.color=col;l.size=sz
    if sy:l.shape='RECTANGLE';l.size_y=sy
    o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler();s.collection.objects.link(o)
area((-4,-4,5),2.4,420,(1,.97,.93));area((5,-3.5,1),.7,170,(.8,.9,1),4);area((-5,-2,-.5),.6,120,(1,.75,.62),4);area((0,3,5),4,220);area((0,-7,3.2),3,90,sy=.5)

c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);s.collection.objects.link(co);s.camera=co;c.type='ORTHO'
def look(a,t):co.location=a;co.rotation_euler=(Vector(t)-Vector(a)).to_track_quat('-Z','Y').to_euler()
res=(0,0)
if view=='clip':co.location=(0,0,14);c.ortho_scale=9.6;c.shift_y=-.13;res=(500,1300)
if view in('scA','scB'):co.location=(0,0,14);c.ortho_scale=9;res=(700,1300)
if view=='chair':c.type='PERSP';c.lens=85;big=sys.argv[-4]=='big';s.cycles.samples=20 if big else 14;look((0,-15,4.2),(0,0,-.45));res=(864,1032) if big else (432,516)
s.render.resolution_x,s.render.resolution_y=res;bpy.context.view_layer.update()
print('PT',view,[(round(v[0],4),round(v[1],4)) for v in[w2c(s,co,Vector(p)) for p in((0,0,0),(1,0,0),(0,3.15,.28),(1.2,3.15,.28),(0,-.9,-1.0))]])
if view!='chair':s.render.filepath=OUT+f'{view}.png';bpy.ops.render.render(write_still=True)
else:
    d='chairb' if big else 'chair';os.makedirs(OUT+d,exist_ok=True);k,n=int(sys.argv[-3]),int(sys.argv[-2])
    for i in (range(28+k,37,n) if big else range(k,36,n)):R.rotation_euler.z=math.radians(i*10);s.render.filepath=OUT+f'{d}/{i:02d}.png';bpy.ops.render.render(write_still=True)
