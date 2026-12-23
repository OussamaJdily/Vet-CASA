# gelato set: one scoop per flavour, a waffle cone and a cherry, each on a transparent ground
# usage: gelato_blender.py vanilla|pistachio|strawberry|lemon|blueberry|peach|cone|cherry pixels samples out.png     (needs the bpy and numpy packages)
import bpy,sys,math,numpy as np
what,px,samples,outp=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
lin=lambda h:tuple(((c/12.92) if c<=.04045 else ((c+.055)/1.055)**2.4) for c in(int(h[i:i+2],16)/255 for i in(1,3,5)))
FL={'vanilla':('#f6e6c4',3,'#3a2a1c',.10),'pistachio':('#b9d58d',11,'#5d7a35',.30),'strawberry':('#f3a3b3',23,'#c33a55',.32),'lemon':('#f5dc6a',37,'#fff3b8',.22),'blueberry':('#a3b0ea',41,'#5a4fa8',.34),'peach':('#f6b283',59,'#e2703a',.28)}
# smooth lattice noise on arrays of points
def noise(p,seed):
    i=np.floor(p).astype(np.int64);f=p-i;f=f*f*f*(f*(f*6-15)+10)
    def h(o):
        q=i+np.array(o);n=(q[:,0]*374761393+q[:,1]*668265263+q[:,2]*2147483647+seed*1274126177)&0xffffffff;n=((n^(n>>13))*1274126177)&0xffffffff;return((n^(n>>16))&0xffff)/65535*2-1
    c={(a,b,d):h((a,b,d)) for a in(0,1) for b in(0,1) for d in(0,1)};m=lambda a,b,k:a+(b-a)*k
    return m(m(m(c[0,0,0],c[1,0,0],f[:,0]),m(c[0,1,0],c[1,1,0],f[:,0]),f[:,1]),m(m(c[0,0,1],c[1,0,1],f[:,0]),m(c[0,1,1],c[1,1,1],f[:,0]),f[:,1]),f[:,2])
def fbm(p,seed,o=5,g=.5):
    a,s=1,0
    for k in range(o):s=s+a*noise(p*2**k+k*7.3,seed+k);a*=g
    return s
def mesh(v,faces,name):
    m=bpy.data.meshes.new(name);m.from_pydata(v,[],faces);m.polygons.foreach_set('use_smooth',[True]*len(m.polygons));o=bpy.data.objects.new(name,m);sc.collection.objects.link(o);return o
def mat(col,rough,sss=0,rad=(1,.6,.4),coat=0):
    m=bpy.data.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*lin(col),1);b.inputs['Roughness'].default_value=rough
    b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=rad;b.inputs['Subsurface Scale'].default_value=.12;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.12;return m,b
def ball(sub):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=1);o=bpy.context.object;o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons));v=np.empty(len(o.data.vertices)*3);o.data.vertices.foreach_get('co',v);return o,v.reshape(-1,3)
if what in FL:
    col,seed,bit,much=FL[what];o,v=ball(9);n=v.copy();ang=np.arctan2(v[:,1],v[:,0]);z=v[:,2]
    tw=.55*z+seed;c,s=np.cos(tw),np.sin(tw);q=np.stack([v[:,0]*c-v[:,1]*s,v[:,0]*s+v[:,1]*c,z],1)
    r=1+.035*fbm(q*1.6,seed,3)
    drag=noise(q*np.array([2.2,2.2,15])+fbm(q*2.2,seed+5,3)[:,None]*np.array([.4,.4,2.4]),seed+9)          # the lines the spoon leaves
    r+=.020*drag*(.35+.65*np.clip(noise(q*1.7,seed+12)+.35,0,1))
    tear=np.clip(fbm(q*np.array([4,4,7.]),seed+20,5,.62)-.38,0,1);r-=.085*tear                                  # torn, open places
    r+=.0065*fbm(q*22,seed+30,4,.6)-.022*np.clip(noise(q*17,seed+33)-.55,0,1)                                      # crystals and air holes
    k=np.exp(-((z+.60)/.17)**2);w=1+.55*noise(np.stack([np.cos(ang)*2.4,np.sin(ang)*2.4,z*2],1),seed+40)+.45*noise(np.stack([np.cos(ang)*7,np.sin(ang)*7,z*5],1),seed+44)+.2*noise(q*19,seed+47)
    out=1+k*.27*np.clip(w,.1,2.2)                                                                                # the skirt pushed out below
    p=n*r[:,None];p[:,0]*=out;p[:,1]*=out;p[:,2]=np.where(z<-.62,-.62+(p[:,2]+.62)*.38-.05*np.clip(w-.6,0,2)*k,p[:,2])*.93
    o.data.vertices.foreach_set('co',p.ravel());o.data.update()
    m,b=mat(col,.46,.55,(1,.55,.35),.10);t=m.node_tree;tc=t.nodes.new('ShaderNodeTexCoord');a=t.nodes.new('ShaderNodeTexNoise');a.inputs['Scale'].default_value=2.1;a.inputs['Detail'].default_value=7;a.inputs['Distortion'].default_value=1.4
    rp=t.nodes.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].position=.54;rp.color_ramp.elements[1].position=.70;mx=t.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.inputs[6].default_value=(*lin(col),1);mx.inputs[7].default_value=(*lin(bit),1)
    mu=t.nodes.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=much if what!='vanilla' else 0;L=t.links.new;L(tc.outputs['Object'],a.inputs['Vector']);L(a.outputs[0],rp.inputs[0]);L(rp.outputs[0],mu.inputs[0]);L(mu.outputs[0],mx.inputs[0])
    vo=t.nodes.new('ShaderNodeTexVoronoi');vo.inputs['Scale'].default_value=30 if what=='vanilla' else 9;vo.inputs['Randomness'].default_value=1;cm=t.nodes.new('ShaderNodeMath');cm.operation='LESS_THAN';cm.inputs[1].default_value={'vanilla':.13,'pistachio':.20,'strawberry':.10}.get(what,0);L(tc.outputs['Object'],vo.inputs['Vector']);L(vo.outputs['Distance'],cm.inputs[0])
    m2=t.nodes.new('ShaderNodeMix');m2.data_type='RGBA';m2.inputs[7].default_value=(*lin(bit),1);L(cm.outputs[0],m2.inputs[0]);L(mx.outputs[2],m2.inputs[6]);L(m2.outputs[2],b.inputs['Base Color']);o.data.materials.append(m);cen,wid=(0,0,-.05),2.95
elif what=='cone':
    U,V=900,900;u,w=np.meshgrid(np.arange(U)/U*2*np.pi,np.linspace(0,1,V));u,w=u.ravel(),w.ravel();R=.94-.62*w;g=lambda x:np.exp(-(np.abs((x%1)-.5)*2-1)**2/.035)
    a=u/(2*np.pi)*14;d=np.maximum(g(a+w*5.2),g(a-w*5.2));R=R+.055*d+.02*(w<.03)+.004*fbm(np.stack([np.cos(u)*9,np.sin(u)*9,w*18],1),4,4)
    v=np.stack([R*np.cos(u),R*np.sin(u),.0-3.0*w],1);i=np.arange((V-1)*U).reshape(V-1,U);j=np.roll(i,-1,1);F=np.stack([i,j,j+U,i+U],2).reshape(-1,4)[:,::-1];o=mesh(v.tolist(),F.tolist(),'cone')
    m,b=mat('#d99a50',.55,.12);t=m.node_tree;n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.2;n.inputs['Detail'].default_value=8;rp=t.nodes.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].color=(*lin('#b8702f'),1);rp.color_ramp.elements[0].position=.3;rp.color_ramp.elements[1].color=(*lin('#ecb871'),1);rp.color_ramp.elements[1].position=.7
    t.links.new(n.outputs[0],rp.inputs[0]);t.links.new(rp.outputs[0],b.inputs['Base Color']);o.data.materials.append(m);cen,wid=(0,0,-1.45),3.1
else:
    o,v=ball(7);z=v[:,2];rr=np.hypot(v[:,0],v[:,1]);p=v.copy();p[:,2]=z*.93-.30*np.exp(-(rr/.30)**2)*(z>0)+.03*np.exp(-(rr/.3)**2)*(z<0);cl=np.exp(-(v[:,0]/.07)**2)*(v[:,1]>0);p*=(1-.02*cl)[:,None];o.data.vertices.foreach_set('co',p.ravel());o.data.update()
    m,b=mat('#ff4d55',.16,.35,(1,.25,.2),.8);b.inputs['Base Color'].default_value=(*lin('#f5303c'),1);o.data.materials.append(m)
    c=bpy.data.curves.new('s','CURVE');c.dimensions='3D';c.bevel_depth=.034;c.bevel_resolution=6;c.resolution_u=30;sp=c.splines.new('BEZIER');sp.bezier_points.add(2)
    for q,(co,ra) in zip(sp.bezier_points,(((0,0,.55),1.15),((.10,.05,1.30),.8),((.52,.1,2.05),1.7))):q.co=co;q.radius=ra;q.handle_left_type=q.handle_right_type='AUTO'
    so=bpy.data.objects.new('s',c);sc.collection.objects.link(so);m3,_=mat('#6f7a2c',.45);so.data.materials.append(m3);cen,wid=(0,0,.52),3.3
def area(loc,size,power,col=(1,1,1)):
    l=bpy.data.lights.new('l','AREA');l.size=size;l.energy=power;l.color=col;q=bpy.data.objects.new('l',l);q.location=loc;sc.collection.objects.link(q)
    from mathutils import Vector;q.rotation_euler=(Vector(cen)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
area((-4.2,-3.6,5.0),3.0,400,(1,.97,.92));area((5.5,-3,1.5),4,95,(.93,.96,1));area((3.2,4.5,3.5),2.5,260);area((0,-6,-3),5,45,(1,.95,.9))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.98,.95,1);w.node_tree.nodes['Background'].inputs[1].default_value=.36
cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=wid;co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co;tl=math.radians(9 if what!='cone' else 5);co.location=(cen[0],cen[1]-12*math.cos(tl),cen[2]+12*math.sin(tl));co.rotation_euler=(math.pi/2-tl,0,0)
sc.render.engine='CYCLES';sc.cycles.samples=samples;sc.cycles.use_denoising=True;sc.render.film_transparent=True;sc.render.resolution_x=sc.render.resolution_y=px;sc.view_settings.view_transform='Standard';sc.view_settings.look='None';sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.filepath=outp;bpy.ops.render.render(write_still=True)
