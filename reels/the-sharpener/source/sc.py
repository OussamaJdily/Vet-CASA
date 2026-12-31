import os,bpy,math,random,json,sys
from mathutils import Vector
HERE=os.path.dirname(os.path.abspath(__file__));mode=sys.argv[1];spp=int(sys.argv[2])
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;C=bpy.context.collection
def mat(n,col,r,metal=0,coat=0,bump=0,sc_=40):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.08
    if bump:
        t=m.node_tree;n1=t.nodes.new('ShaderNodeTexNoise');n1.inputs['Scale'].default_value=sc_;n1.inputs['Detail'].default_value=6;u=t.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=.02;g=t.nodes.new('ShaderNodeNewGeometry');t.links.new(g.outputs['Position'],n1.inputs['Vector']);t.links.new(n1.outputs['Fac'],u.inputs['Height']);t.links.new(u.outputs['Normal'],b.inputs['Normal'])
    return m
OR=(.95,.056,.007)
body=mat('body',OR,.38,coat=.25,bump=.12,sc_=60);paint=mat('paint',OR,.25,coat=.8);chip=mat('chip',(.92,.052,.006),.6);steel=mat('steel',(.62,.61,.60),.27,1,bump=.05,sc_=25);screw=mat('screw',(.75,.74,.72),.2,1);dark=mat('dark',(.012,.011,.011),.6);floor=mat('floor',(.80,.775,.73),.8,bump=.10,sc_=9)
def mesh(n,v,f,m):
    d=bpy.data.meshes.new(n);d.from_pydata(v,[],f);d.update();o=bpy.data.objects.new(n,d);C.objects.link(o);d.materials.append(m);return o
def box(n,x0,x1,y0,y1,z0,z1,m):
    v=[(x,y,z) for z in(z0,z1) for x,y in((x0,y0),(x1,y0),(x1,y1),(x0,y1))];return mesh(n,v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
def bev(o,w,s=4,ang=40):
    b=o.modifiers.new('b','BEVEL');b.width=w;b.segments=s;b.limit_method='ANGLE';b.angle_limit=math.radians(ang)
def cut(o,c):
    m=o.modifiers.new('c','BOOLEAN');m.object=c;m.operation='DIFFERENCE';m.solver='EXACT';c.hide_render=True
LX,LY,LZ=2.5,1.74,1.25
# body : waisted outline
N=240;fr=[];bk=[]
for i in range(N+1):
    x=-LX/2+LX*i/N;w=.13*(.5+.5*math.cos(max(-1,min(1,x/.92))*math.pi));fr.append((x,-LY/2+w));bk.append((x,LY/2-w))
o_=fr+bk[::-1];n=len(o_);v=[(x,y,0) for x,y in o_]+[(x,y,LZ) for x,y in o_];B=mesh('body',v,[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],body)
# grip grooves, front and back
for s in(-1,1):
    for k in range(9):
        x=-.56+k*.14;c=box(f'g{s}{k}',x-.024,x+.024,-3,3,-.1,LZ-.10,dark);w=.13*(.5+.5*math.cos(x/.92*math.pi));y=s*(LY/2-w)
        for q in c.data.vertices:q.co.y=y+(-s*.05 if q.co.y*s<0 else s*.3)
        cut(B,c)
bpy.ops.mesh.primitive_cylinder_add(radius=.47,depth=1.9,vertices=96,location=(-LX/2+.2,0,.63),rotation=(0,math.pi/2,0));h=bpy.context.object;h.data.materials.append(dark);cut(B,h)
Y0=.02;SX0,SX1=-.98,1.02
sl=box('slot',SX0,SX1,Y0,Y0+.30,.55,2,dark);cut(B,sl)
rc=box('rec',-1.03,1.07,-.60,Y0+.02,LZ-.05,2,body);cut(B,rc);bev(B,.035,4,45)
bl=box('blade',-1.0,1.04,-.57,Y0,LZ-.05,LZ+.012,steel);bev(bl,.008,2)
# screw
bpy.ops.mesh.primitive_cylinder_add(radius=.185,depth=.11,vertices=96,location=(.02,-.28,LZ+.06));s=bpy.context.object;s.data.materials.append(screw)
for a in(0,1):
    c=box(f'x{a}',-.105,.105,-.026,.026,-.02,.2,dark);c.location=(.02,-.28,LZ+.07);c.rotation_euler=(0,0,a*math.pi/2+.5);cut(s,c)
bev(s,.02,3,60)
# chips
R=random.Random(4)
def shard(x,y,z,s,flat=1):
    k=R.randint(4,7);a0=R.random()*6.28;st=R.choice((.32,.6,1));t=s*.12
    pts=[(math.cos(a0+i*6.283/k)*s*R.uniform(.6,1.1),math.sin(a0+i*6.283/k)*s*st*R.uniform(.6,1.1)) for i in range(k)];r=R.random()*6.28;tl=R.uniform(-.35,.35)*(1 if flat else 2)
    v=[];
    for zz in(0,t):
        for px,py in pts:
            X=px*math.cos(r)-py*math.sin(r);Y=px*math.sin(r)+py*math.cos(r);v.append((x+X,y+Y,z+zz+X*tl+s*abs(tl)))
    return v,[tuple(range(k))[::-1],tuple(range(k,2*k))]+[(i,(i+1)%k,k+(i+1)%k,k+i) for i in range(k)]
V=[];F=[]
def add(*a,**k):
    v,f=shard(*a,**k);b=len(V);V.extend(v);F.extend(tuple(i+b for i in q) for q in f)
for _ in range(150):add(.55+R.gauss(0,.33),-1.45+R.gauss(0,.24),R.random()*.05,R.uniform(.02,.075))
for _ in range(420):add(.5+R.gauss(0,1.0),-1.55+R.gauss(0,.62)-.2,0,R.uniform(.008,.03))
for _ in range(46):add(.6+R.gauss(0,1.15),-1.7+R.gauss(0,.75),0,R.uniform(.035,.085))
for _ in range(210):add(-1.0+R.gauss(0,.62),1.35+R.gauss(0,.36),0,R.uniform(.008,.028))
for _ in range(26):add(-1.1+R.gauss(0,.6),1.35+R.gauss(0,.35),0,R.uniform(.03,.075))
F2=[];keep=[]
V2=[]
i=0
for _ in range(70):
    x=.02+R.gauss(0,.33);y=-.24+R.gauss(0,.12)
    if -.52<y<-.02 and math.hypot(x-.02,y+.28)>.27:add(x,y,LZ+.02,R.uniform(.025,.075))
mesh('chips',V,F,chip)
# pencil
r=.40;PZ=.63;pts=[(r*math.cos(math.radians(60*i+30)),r*math.sin(math.radians(60*i+30))) for i in range(6)];x0,x1=-13,-LX/2+.35
v=[(x,a,b) for x in(x0,x1) for a,b in pts];P=mesh('pencil',v,[tuple(range(6)),tuple(range(6,12))[::-1]]+[(i,6+i,6+(i+1)%6,(i+1)%6) for i in range(6)],paint);bev(P,.055,5,30)
P.location=(0,0,PZ)
im=bpy.data.images.load(HERE+'/deco.png');dm=bpy.data.materials.new('deco');dm.use_nodes=True;t=dm.node_tree;b=t.nodes['Principled BSDF'];ti=t.nodes.new('ShaderNodeTexImage');ti.image=im;b.inputs['Base Color'].default_value=(.008,.008,.009,1);b.inputs['Roughness'].default_value=.35;t.links.new(ti.outputs['Alpha'],b.inputs['Alpha'])
ap=r*math.cos(math.pi/6)+.0015;hh=.135;ln=hh*2*9
for k in(0,3):
    a=math.radians(60*k+60);e=ln/2
    for cx in(-3.35,-6.6):
        d=mesh(f'd{k}{cx}',[(cx-e,-hh,0),(cx+e,-hh,0),(cx+e,hh,0),(cx-e,hh,0)],[(0,1,2,3)],dm);uv=d.data.uv_layers.new();
        for l,q in zip(uv.data,((0,0),(1,0),(1,1),(0,1))):l.uv=q
        d.parent=P;d.rotation_euler=(a-math.pi/2,0,0);d.location=(0,ap*math.cos(a),ap*math.sin(a))
box('floor',-60,60,-60,60,-1,0,floor)
# light
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.985,.96,1);w.node_tree.nodes['Background'].inputs[1].default_value=.36
def area(p,to,s,e,col=(1,1,1)):
    l=bpy.data.lights.new('a','AREA');l.size=s;l.energy=e;l.color=col;o=bpy.data.objects.new('a',l);C.objects.link(o);o.location=p;o.rotation_euler=(Vector(to)-Vector(p)).to_track_quat('-Z','Y').to_euler()
area((-9,16,24),(0,4,0),7,6200,(1,.985,.96));area((9,-2,7),(0,0,.5),3,170);area((-7,-10,9),(-2,0,.5),5,190)
# camera : solved from the reference
ph,th=math.radians(31),math.radians(40.1);K=156.4
cd=bpy.data.cameras.new('c');cd.type='ORTHO';cd.ortho_scale=1920/K;cam=bpy.data.objects.new('c',cd);C.objects.link(cam);cam.rotation_euler=(math.pi/2-th,0,-ph);sc.camera=cam
rt=Vector((math.cos(ph),-math.sin(ph),0));up=Vector((math.sin(ph)*math.sin(th),math.cos(ph)*math.sin(th),math.cos(th)));fw=up.cross(rt)
near=Vector((-LX/2,-LY/2,LZ));tx,ty=572,1424
c0=near-rt*((tx-540)/K)-up*((960-ty)/K);cam.location=c0-fw*30;cd.clip_end=200
def pj(p):q=Vector(p)-c0;return [540+q.dot(rt)*K,960-q.dot(up)*K]
json.dump(dict(blade=[pj((SX0,Y0,LZ+.012)),pj((SX1,Y0,LZ+.012))],slotback=[pj((SX0,Y0+.3,LZ)),pj((SX1,Y0+.3,LZ))]),open(HERE+'/pj.json','w'))
sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=spp;sc.cycles.use_denoising=True;sc.cycles.use_adaptive_sampling=True;sc.cycles.adaptive_threshold=.02;sc.cycles.max_bounces=6;sc.render.use_persistent_data=True
sc.render.resolution_x,sc.render.resolution_y=1080,1920;sc.view_settings.view_transform='Standard';sc.render.image_settings.file_format='PNG'
def rot(d):P.rotation_euler=(math.radians(d),0,0)
if mode=='still':
    sc.render.resolution_percentage=int(sys.argv[3]);rot(20);sc.render.filepath=HERE+'/still.png';bpy.ops.render.render(write_still=True)
else:
    a,b,n=map(int,sys.argv[3:6]);sc.render.use_border=True;sc.render.use_crop_to_border=True;sc.render.border_min_x=0;sc.render.border_max_x=600/1080;sc.render.border_min_y=(1920-1840)/1920;sc.render.border_max_y=(1920-1290)/1920
    for i in range(a,b):rot(-360*i/n);sc.render.filepath=HERE+f'/pn/{i:03d}.png';bpy.ops.render.render(write_still=True)
