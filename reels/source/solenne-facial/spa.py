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
if MODE=='peel':      # peel <s|f> frames
    kind,FR=a[1],lst(a[2]);hx,hy=1.0,2.168
    if kind=='s':view(4.72,1080,1920)
    else:view(2.0,1080,1920,D=14,cy=0);hx,hy=1.0,1.7778
    m=.06 if kind=='f' else -.012;ax,ay=hx+m,hy+m;nu,nv=230,470
    X,Y_=np.meshgrid(np.linspace(-ax,ax,nu),np.linspace(-ay,ay,nv),indexing='ij');R=.26 if kind=='s' else .02
    qx,qy=np.abs(X)-(ax-R),np.abs(Y_)-(ay-R);sd=np.hypot(np.maximum(qx,0),np.maximum(qy,0))+np.minimum(np.maximum(qx,qy),0)-R   # rounded rect
    wob=(fbm(X*5+9,Y_*5+3,4,3)-.5)*.085*(kind=='s');edge=sst(0,.085,-(sd+np.abs(wob)))
    n=2;lane=(X/hx+1)/2*n;li=np.clip(np.floor(lane),0,n-1);fr=lane-li
    ry=X+.05*np.sin(Y_*1.7+li*2)+.05*(fbm(Y_*1.5+9,li*3.1,2,8)-.5)
    ridge=(vnoise(ry*34+80,Y_*1.1+li*7+9,21)*.6+vnoise(ry*78+160,Y_*2.3+li*3+9,22)*.4)
    H=.055+.030*ridge+.022*np.exp(-((fr-.03)/.05)**2)+.022*np.exp(-((fr-.97)/.05)**2)+.02*(fbm(X*2.3,Y_*2.3,3,31)-.5)
    H=np.maximum(H*edge,0);keep=edge>0
    d=np.array([-.34,.94]);d/=np.hypot(*d);s=X*d[0]+Y_*d[1];c=X*-d[1]+Y_*d[0]
    f=grid(nu,nv);kf=keep.ravel()[f].any(1);f=f[kf];base=nu*nv
    def pose(L,h):
        r=.33+.05*np.sin(c*1.7+L);LL=L+.10*np.sin(c*1.3+L*.8);u=LL-s;an=np.clip(u/r,0,math.pi);fl=np.maximum(u-math.pi*r,0);on=u>0
        al=np.where(on,LL-(r-h)*np.sin(an)+fl,s);z=np.where(on,r-(r-h)*np.cos(an),h)+np.where(on,.10*np.sin(fl*1.3)*np.minimum(fl,1),0)
        return np.stack([al*d[0]-c*d[1],al*d[1]+c*d[0],z],-1).reshape(-1,3)
    N=20;smax=float(np.abs(s).max())
    def Lat(i):
        u=np.clip(i/(N-1),0,1.08);e=.35*u+.65*u**2.0;return -smax-.10+e*(2*smax+(3.6 if kind=='s' else 2.4))
    TOP=clay_mat();BOT=mat((1.0,.20,.15),.55,.06,.12);k.data.energy=230;catcher(-.001)
    vt=lambda L:pose(L,H+.001);vb=lambda L:pose(L,0*H)
    ot=mesh(vt(-9),f,TOP);ob=mesh(vb(-9),f[:,::-1],BOT);S.render.use_motion_blur=True;S.render.motion_blur_shutter=1.0;S.render.motion_blur_position='START'
    for o in(ot,ob):o.shape_key_add(name='b');kk=o.shape_key_add(name='k');kk.value=0;kk.keyframe_insert('value',frame=1);kk.value=1;kk.keyframe_insert('value',frame=2)
    for o in(ot,ob):
        ac=o.data.shape_keys.animation_data.action
        for fc in ac.layers[0].strips[0].channelbags[0].fcurves:
            for p in fc.keyframe_points:p.interpolation='LINEAR'
    for i in FR:
        A,B=(-9,-9) if i==0 else (Lat(i-1),Lat(i-.5))
        for o,g in((ot,vt),(ob,vb)):
            o.data.shape_keys.key_blocks[0].data.foreach_set('co',g(A).ravel());o.data.shape_keys.key_blocks[1].data.foreach_set('co',g(B).ravel());o.data.vertices.foreach_set('co',g(A).ravel());o.data.update()
        S.frame_set(1);S.cycles.samples=32 if i==0 else 12;S.render.resolution_percentage=100 if i==0 else 75;shot(f'pr/peel_{kind}_{i:02d}.png')
elif MODE=='cuke':
    for K in lst(a[1]):
        for o in list(S.collection.objects):
            if o.type=='MESH':bpy.data.objects.remove(o,do_unlink=True)
        n=1500;y,x=np.mgrid[1:-1:n*1j,-1:1:n*1j]*1.0;r=np.hypot(x,y);th=np.arctan2(y,x);sd=100*K
        wr=r*(1+.012*np.sin(3*th+K)+.008*np.sin(5*th+2*K))
        C=lambda *c:np.array(c,float);col=np.zeros((n,n,3));
        fl=sst(.60,.95,wr)[...,None];col=C(.80,.90,.60)*(1-fl)+C(.56,.78,.33)*fl
        fib=vnoise(th*46/np.pi*3+300,wr*5,sd+1);col*=(1-.09*(fib[...,None]-.3)*sst(.3,.7,wr)[...,None])
        # three seed chambers
        ph=th+.5*K;lob=np.cos(3*ph);core=sst(.70,.64,wr+.03*lob+.03*(fbm(x*4,y*4,3,sd+4)-.5));sep=sst(.05,.13,np.abs(np.sin(1.5*ph))*np.minimum(1,wr*3));ch=(core*sep)[...,None];col=col*(1-ch)+C(.68,.83,.42)*ch
        ringl=np.exp(-((wr+.03*lob-.68)/.014)**2)[...,None];col=col*(1-.22*ringl)+C(.45,.66,.25)*.22*ringl
        hgt=.012*(fbm(x*9,y*9,4,sd+6)-.5)+.004*fib
        g=np.random.default_rng(sd)
        for q in range(3):
            c0=(q+.5)*2*np.pi/3-.5*K+np.pi/3*0
            for side in(-1,1):
                for i in range(5):
                    an=c0+side*(.16+.17*i+g.normal()*.025);ra=.50-.028*i+g.normal()*.018-(.12 if i%2 else 0);ln=.105+g.random()*.02;wd=.034+g.random()*.008;tl=an+side*.25+g.normal()*.15
                    dx,dy=x-ra*np.cos(an),y-ra*np.sin(an);u=(dx*np.cos(tl)+dy*np.sin(tl))/ln;v=(-dx*np.sin(tl)+dy*np.cos(tl))/(wd*(1-.42*np.clip(-u,-1,1)*1.0));q_=u*u+v*v
                    jel=np.exp(-q_*.55)[...,None];col=col*(1-.30*jel)+C(.50,.72,.28)*.30*jel;in_=sst(1.08,.9,q_)[...,None];rim=np.exp(-((q_-.95)/.16)**2)[...,None];sc=C(.93,.94,.76)*(1-.12*(u[...,None]+.3));col=col*(1-in_)+sc*in_;col=col*(1-.30*rim)+C(.50,.62,.30)*.30*rim;hgt+=.022*np.exp(-q_*1.3)
        sk=sst(.952,.968,r)[...,None];sc=C(.07,.23,.055)*(1+.55*(vnoise(th*9+100,r*3,sd+9)[...,None]-.4));col=col*(1-sk)+sc*sk;gr=np.exp(-((r-.945)/.02)**2)[...,None];col=col*(1-.45*gr)+C(.34,.60,.17)*.45*gr
        im=bpy.data.images.new('t',n,n);px=np.ones((n,n,4));px[...,:3]=np.clip(col,0,1);im.pixels.foreach_set(px[::-1].astype(np.float32).ravel());im.pack()
        nr,nt=170,360;rr=np.linspace(0,1,nr);T,RR=np.meshgrid(np.linspace(0,2*np.pi,nt,endpoint=False),rr,indexing='ij');px_,py_=RR*np.cos(T),RR*np.sin(T);ii=np.clip(((1-py_)/2*(n-1)).astype(int),0,n-1);jj=np.clip(((px_+1)/2*(n-1)).astype(int),0,n-1)
        Z=.13+hgt[ii,jj]-.05*np.clip((RR-.95)/.05,0,1)**2;V=np.stack([px_,py_,Z],-1).reshape(-1,3);uv=np.stack([(px_+1)/2,(py_+1)/2],-1).reshape(-1,2)
        m=mat((1,1,1),.24,.6,.10);tx=m.node_tree.nodes.new('ShaderNodeTexImage');tx.image=im;m.node_tree.links.new(tx.outputs[0],m.node_tree.nodes['Principled BSDF'].inputs['Base Color']);mesh(V,grid(nt,nr,True),m,uv)
        T2,Z2=np.meshgrid(np.linspace(0,2*np.pi,nt,endpoint=False),np.linspace(.08,0,4),indexing='ij');mesh(np.stack([np.cos(T2),np.sin(T2),Z2],-1).reshape(-1,3),grid(nt,4,True),mat((.05,.17,.04),.3,.5))
        wm=mat((1,1,1),.02);b=wm.node_tree.nodes['Principled BSDF'];b.inputs['Transmission Weight'].default_value=1;b.inputs['IOR'].default_value=1.33
        for i in range(16):
            an=g.random()*6.28;ra=.2+.7*g.random()**.6;R=.014+.034*g.random()**2.5;bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,radius=R,location=(ra*math.cos(an),ra*math.sin(an),.135));o=bpy.context.object;o.scale=(1,1+.2*g.random(),.62);o.data.materials.append(wm);o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
        catcher();S.cycles.samples=32;view(3.2,1000,1000,cx=.25,cy=-.3);shot(f'pr/cuke_{K}.png')
elif MODE=='stone':
    for K in lst(a[1]):
        for o in list(S.collection.objects):
            if o.type=='MESH':bpy.data.objects.remove(o,do_unlink=True)
        nt,nr=220,110;T,P=np.meshgrid(np.linspace(0,2*np.pi,nt,endpoint=False),np.linspace(.001,np.pi-.001,nr),indexing='ij');x,y,z=np.sin(P)*np.cos(T),np.sin(P)*np.sin(T),np.cos(P);g=np.random.default_rng(K+40);r=1+.07*np.cos(2*T+g.random()*6)*np.sin(P)+.05*np.cos(3*T+g.random()*6)*np.sin(P)+.008*(fbm(x*7+20,y*7+20+z,4,K)-.5)
        m=mat((.022,.024,.028),.33,.25);n=m.node_tree;t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=55;t.inputs['Detail'].default_value=8;u=n.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=.22;u.inputs['Distance'].default_value=.03;n.links.new(t.outputs[0],u.inputs['Height']);n.links.new(u.outputs[0],n.nodes['Principled BSDF'].inputs['Normal'])
        mesh(np.stack([x*r,y*r*(.80+.12*g.random()),z*r*.42+.40],-1).reshape(-1,3),grid(nt,nr,True),m);catcher();S.cycles.samples=32;view(3.6,640,640,cx=.35,cy=-.4);shot(f'pr/stone_{K}.png')
elif MODE=='brush':   # bristles up, handle down, frame 2.4 x 7.2
    bm=[];hv=[];hf=[];g=rng;wm=mat((.42,.21,.09),.38,.5);n=wm.node_tree;t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=3;t.inputs['Detail'].default_value=8;mp=n.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(14,.8,14);co=n.nodes.new('ShaderNodeTexCoord');cr=n.nodes.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].color=(.26,.115,.045,1);cr.color_ramp.elements[1].color=(.60,.34,.16,1);cr.color_ramp.elements[0].position=.35;cr.color_ramp.elements[1].position=.65;n.links.new(co.outputs['Object'],mp.inputs[0]);n.links.new(mp.outputs[0],t.inputs[0]);n.links.new(t.outputs[0],cr.inputs[0]);n.links.new(cr.outputs[0],n.nodes['Principled BSDF'].inputs['Base Color'])
    def lathe(prof,m,flat=1):
        nt=64;T=np.linspace(0,2*np.pi,nt,endpoint=False);p=np.array(prof);yy=np.interp(np.linspace(0,1,120),np.linspace(0,1,len(p)),p[:,0]);rr=np.interp(np.linspace(0,1,120),np.linspace(0,1,len(p)),p[:,1]);k=np.ones(7)/7;rr=np.convolve(np.pad(rr,3,'edge'),k,'valid')
        V=np.stack([np.cos(T)[:,None]*rr[None],np.repeat(yy[None],nt,0),np.sin(T)[:,None]*rr[None]*flat+.42],-1).reshape(-1,3);return mesh(V,grid(nt,120,True),m)
    lathe([(-4.6,.0),(-4.55,.10),(-4.3,.15),(-3,.12),(-1.6,.10),(-.7,.13),(-.2,.20),(0,.22)],wm);lathe([(0,.24),(.02,.26),(.3,.30),(.55,.36),(.58,.36)],mat((.85,.72,.60),.2,0,0,1),.62)
    V=[];F=[];VC=[]
    for i in range(1500):
        u,v=g.uniform(-1,1),g.uniform(-1,1);
        if u*u+v*v>1:continue
        bx,bz=u*.33,.42+v*.19;L=1.25*(1-.16*u*u)+g.normal()*.03;tx_=u*.62+g.normal()*.02;q=8;ts=np.linspace(0,1,q);cx=bx+(tx_-bx)*ts**1.3;cy=.55+L*ts;cz=bz-(bz-.10-.05*v)*ts**2.2;rd=.011*(1-.55*ts)
        for j in range(q):
            for s_ in range(3):V.append((cx[j]+rd[j]*math.cos(s_*2.094),cy[j],cz[j]+rd[j]*math.sin(s_*2.094)))
        o=len(V)-q*3
        for j in range(q-1):
            for s_ in range(3):F.append((o+j*3+s_,o+j*3+(s_+1)%3,o+j*3+3+(s_+1)%3,o+j*3+3+s_))
    V=np.array(V);F=np.array(F);cy=V[F].mean(1)[:,1]+.10*np.sin(V[F].mean(1)[:,0]*9)+g.normal(size=len(F))*.03;mesh(V,F[cy<1.22],mat((.86,.76,.62),.45));mesh(V,F[cy>=1.22],clay_mat())
    # loaded clay
    nt,nr=90,40;T,P=np.meshgrid(np.linspace(0,2*np.pi,nt,endpoint=False),np.linspace(.001,np.pi-.001,nr),indexing='ij');x,y,z=np.sin(P)*np.cos(T),np.sin(P)*np.sin(T),np.cos(P);r=1+.35*(fbm(x*3+9,y*2+9,4,77)-.5);mesh(np.stack([x*r*.57,1.62+y*r*.25,.10+z*r*.12],-1).reshape(-1,3),grid(nt,nr,True),clay_mat())
    catcher();S.cycles.samples=32;view(3.0,600,1500,cx=.35,cy=-1.55);shot('pr/brush.png')
elif MODE=='bowl':
    nt=160;pr=np.array([(0,.06),(.55,.06),(.95,.35),(1.18,.80),(1.25,1.0),(1.21,1.03),(1.15,.98),(1.05,.72),(.9,.5),(.0,.42)]);t=np.linspace(0,1,140);tt=np.linspace(0,1,len(pr));rr=np.interp(t,tt,pr[:,0]);zz=np.interp(t,tt,pr[:,1]);k=np.ones(5)/5;rr=np.convolve(np.pad(rr,2,'edge'),k,'valid');zz=np.convolve(np.pad(zz,2,'edge'),k,'valid');T=np.linspace(0,2*np.pi,nt,endpoint=False)
    mesh(np.stack([np.cos(T)[:,None]*rr[None],np.sin(T)[:,None]*rr[None],np.repeat(zz[None],nt,0)],-1).reshape(-1,3),grid(nt,140,True),mat((.88,.87,.85),.22,.6))
    nr=150;T,R=np.meshgrid(np.linspace(0,2*np.pi,360,endpoint=False),np.linspace(0,1.10,nr),indexing='ij');x,y=R*np.cos(T),R*np.sin(T);sw=np.sin(T*1+R*13);Z=.74+.055*sw*np.minimum(1,R*3)*(1-sst(.85,1.1,R))+.10*np.exp(-(R/.22)**2)+.05*(vnoise(R*26-T*2+60,T*1.3+9,5)-.5)*(1-sst(.9,1.1,R));mesh(np.stack([x,y,Z],-1).reshape(-1,3),grid(360,nr,True),clay_mat());catcher();S.cycles.samples=32;view(4.4,900,900,cx=.4,cy=-.45);shot('pr/bowl.png')
