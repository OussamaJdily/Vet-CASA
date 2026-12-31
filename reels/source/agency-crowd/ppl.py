import bpy,bmesh,sys,math,random
from mathutils import Vector,Matrix
a=sys.argv[sys.argv.index('--')+1:];MODE=a[0];LIST=[int(v) for v in a[1].split(',')];RES=int(a[2]) if len(a)>2 else 200;FR=[int(v) for v in a[3].split(',')] if len(a)>3 else list(range(9))
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.samples=20;S.cycles.use_denoising=True;S.render.film_transparent=True;S.render.resolution_x=S.render.resolution_y=RES;S.render.threads_mode='FIXED';S.render.threads=1;S.view_settings.view_transform='Standard';S.render.image_settings.color_mode='RGBA'
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));S.collection.objects.link(cam);S.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=1.5;cam.location=(0,0,6)
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.9,.93,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.75
def sun(e,rot,ang):
    l=bpy.data.lights.new('s','SUN');l.energy=e;l.angle=ang;o=bpy.data.objects.new('s',l);o.rotation_euler=rot;S.collection.objects.link(o);return o
SUN=sun(2.6,(math.radians(-26),math.radians(-22),0),.12)
def mat(c,rough=.85,noise=0,scale=60):
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=rough
    if noise:
        t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;t.inputs['Detail'].default_value=6;u=n.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=noise;u.inputs['Distance'].default_value=.02;n.links.new(t.outputs[0],u.inputs['Height']);n.links.new(u.outputs[0],b.inputs['Normal'])
    return m
def ball(bm,p,r,s=(1,1,1),rot=None):
    M=Matrix.Translation(p)@(rot or Matrix())@Matrix.Diagonal((*s,1));bmesh.ops.create_uvsphere(bm,u_segments=24,v_segments=14,radius=r,matrix=M)
def limb(bm,p,q,r0,r1,n=14):
    p,q=Vector(p),Vector(q)
    for i in range(n+1):
        u=i/n;ball(bm,p.lerp(q,u),r0+(r1-r0)*u)
TX={}
def obj(bm,m,vox=.012,sm=6,wr=0,ws=.12):
    me=bpy.data.meshes.new('x');bm.to_mesh(me);bm.free();o=bpy.data.objects.new('x',me);S.collection.objects.link(o);me.materials.append(m)
    r=o.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=vox;r.use_smooth_shade=True;k=o.modifiers.new('s','SMOOTH');k.iterations=sm;k.factor=.5
    if wr:
        if ws not in TX:
            t=bpy.data.textures.new('t','CLOUDS');t.noise_scale=ws;t.noise_depth=3;TX[ws]=t
        d=o.modifiers.new('d','DISPLACE');d.texture=TX[ws];d.strength=wr;d.mid_level=.5;d.texture_coords='LOCAL'
    return o
CO=(1,.09,.055)
SK=[(.55,.33,.22),(.36,.19,.11),(.68,.44,.31),(.24,.12,.07)]
# top, trousers, shoes, hair colour, hair kind, extra
O=[((.018,.018,.022),(.02,.02,.026),(.5,.5,.5),(.012,.009,.008),'short',None),
((.78,.78,.76),(.03,.035,.05),(.75,.75,.75),(.02,.012,.008),'short',None),
((.03,.03,.035),(.06,.09,.17),(.02,.02,.02),(.03,.015,.008),'long',None),
((.20,.21,.23),(.02,.02,.024),(.7,.7,.7),(.01,.008,.008),'cap','pack'),
((.62,.60,.56),(.62,.60,.56),(.5,.4,.3),(.85,.84,.80),'scarf',None),
((.05,.07,.12),(.015,.015,.02),(.6,.6,.6),(.012,.01,.01),'short','pack'),
((.75,.75,.76),(.30,.30,.32),(.03,.03,.03),(.05,.025,.012),'bun',None),
((.022,.022,.026),(.42,.38,.31),(.7,.7,.68),(.02,.02,.022),'scarf',None),
((.40,.41,.43),(.045,.06,.1),(.75,.75,.75),(.25,.25,.25),'short',None),
((.85,.85,.85),(.80,.80,.79),(.6,.6,.6),(.015,.01,.01),'cap',None)]
def person(k,f,coral=False):
    for o in list(S.collection.objects):
        if o.type=='MESH':bpy.data.objects.remove(o,do_unlink=True)
    top,tr,sh,hc,hk,ex=O[k];sk=SK[k*7%4]
    if coral:top=CO;tr=(.82,.055,.035) if k%2 else tr;hc=hc if hk!='scarf' else CO
    idle=f==8;ph=0 if idle else 2*math.pi*f/8;s=math.sin(ph);c=math.cos(ph);A=0 if idle else 1;bob=.02*abs(c)*A
    mt=mat(top,.9,.35,90);mr=mat(tr,.9,.25,90);ms=mat(sh,.5);mk=mat(sk,.5);mh=mat(hc,.65 if hk!='scarf' else .9,.9 if hk!='scarf' else .3,(150 if hk!='scarf' else 50))
    global REC;REC=[(mt,CO)]+([(mr,(.82,.055,.035))] if k%2 else [])+([(mh,CO)] if hk=='scarf' else [])
    tw=.10*s*A
    bm=bmesh.new();R=Matrix.Rotation(-tw,4,'Z')
    for z,wx,dy in((1.0,.155,.115),(1.12,.16,.118),(1.24,.178,.122),(1.34,.185,.118),(1.41,.165,.10)):ball(bm,Vector((0,0,z+bob)),1,(wx,dy,.09),R)
    H=[]
    for sd in(-1,1):
        q=-s*sd*A;sx,sy=sd*.185*math.cos(tw),-sd*.185*math.sin(tw)*-1
        sp=Vector((sx,sy*.6,1.385+bob));el=Vector((sd*.245,sp.y+q*.09-.03,1.13+bob));ha=Vector((sd*.235,q*.24+.06,.93+bob+max(0,q)*.12));limb(bm,sp,el,.066,.052);limb(bm,el,ha.lerp(el,.12),.052,.04);H.append(ha)
    if hk=='scarf':
        for z,r in((1.45,.10),(1.40,.135)):ball(bm,Vector((0,0,z+bob)),r)
    obj(bm,mt,.011,5,.022,.09)
    bm=bmesh.new();ball(bm,Vector((0,0,.95+bob)),1,(.15,.115,.11));F=[]
    for sd in(-1,1):
        q=s*sd*A;hp=Vector((sd*.085,0,.92+bob));ft=Vector((sd*.085,q*.36,.10+max(0,-c*sd)*.07*A));kn=(hp+ft)/2+Vector((0,.06+.05*max(0,-c*sd)*A,.02));limb(bm,hp,kn,.082,.062);limb(bm,kn,ft,.062,.048);F.append((ft,q))
    obj(bm,mr,.012,4,.016,.08)
    bm=bmesh.new()
    for ft,q in F:
        ball(bm,ft+Vector((0,.055,-.05)),1,(.048,.125,.042));ball(bm,ft+Vector((0,-.02,-.04)),.045)
    obj(bm,ms,.008,2)
    bm=bmesh.new()
    for h in H:ball(bm,h,1,(.034,.052,.042))
    hz=1.62+bob;ball(bm,Vector((0,.035,hz)),1,(.076,.098,.115));ball(bm,Vector((0,.132,hz-.01)),.016);limb(bm,(0,0,1.44+bob),(0,.02,1.54+bob),.05,.05,4)
    for sd in(-1,1):ball(bm,Vector((sd*.08,.03,hz)),1,(.012,.026,.034))
    obj(bm,mk,.007,3)
    bm=bmesh.new();ball(bm,Vector((0,.012,hz+.035)),1,(.088,.108,.108))
    if hk=='long':
        for i in range(6):ball(bm,Vector((0,-.05-.012*i,hz-.02-.05*i)),1,(.09+.004*i,.06,.07))
    if hk=='bun':ball(bm,Vector((0,-.115,hz+.07)),.048)
    if hk=='scarf':
        ball(bm,Vector((0,-.02,hz-.04)),1,(.105,.118,.14));ball(bm,Vector((.05,-.09,1.40+bob)),1,(.10,.09,.09))
    if hk=='cap':ball(bm,Vector((0,.135,hz+.045)),1,(.074,.075,.012))
    cm=mat(top,.8,.2,120) if hk=='cap' else mh
    if hk=='cap':REC.append((cm,CO))
    obj(bm,cm,.007,3,.012 if hk!='cap' else 0,.025)
    if ex=='pack':
        bm=bmesh.new()
        for z in(1.08,1.18,1.28,1.36):ball(bm,Vector((0,-.17,z+bob)),1,(.135,.085,.10),R)
        obj(bm,mat((.03,.03,.035) if k!=5 else (.35,.29,.2),.7,.3,60),.01,4,.012,.07)
def rnd(p):S.render.filepath=p;bpy.ops.render.render(write_still=True)
if MODE=='c':
    for k in LIST:
        for f in FR:
            person(k,f);rnd(f'pq/c{k}_{f:02d}.png')
            for m,c in REC:m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*c,1)
            rnd(f'pq/k{k}_{f:02d}.png')
else:
    S.cycles.samples=12;cam.data.ortho_scale=4.2;cam.location=(.95,-1.25,6)
    me=bpy.data.meshes.new('g');me.from_pydata([(-9,-9,0),(9,-9,0),(9,9,0),(-9,9,0)],[],[(0,1,2,3)]);SUN.data.energy=4;SUN.data.angle=.09
    d=Vector((.62,-.80,0)).normalized();v=Vector((d.x*1.05,d.y*1.05,-1)).normalized();SUN.rotation_euler=v.to_track_quat('-Z','Y').to_euler();w.node_tree.nodes['Background'].inputs[1].default_value=.35
    for f in LIST:
        person(0,f);B=[o for o in S.collection.objects if o.type=='MESH'];g=bpy.data.objects.new('g',me);g.is_shadow_catcher=True;S.collection.objects.link(g)
        for o in B:o.visible_camera=False
        for h in range(16):
            for o in B:o.matrix_world=Matrix.Rotation(math.radians(-22.5*h),4,'Z')
            rnd(f'pq/s{h:02d}_{f:02d}.png')
