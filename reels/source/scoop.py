import bpy,sys,math,numpy as np
from mathutils import noise,Vector
argv=sys.argv[sys.argv.index('--')+1:];jobs=argv[0].split(',');RES=int(argv[1]);SPP=int(argv[2])
C=dict(pistachio='A9C97C',strawberry='F08FA0',lemon='F6D44E',blueberry='7F96E6',peach='F7A873',coral='FF5A4F')
def lin(h):return [((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in(0,2,4)]
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene
    s.render.engine='CYCLES';s.cycles.samples=SPP;s.cycles.use_denoising=True;s.cycles.device='CPU';s.render.threads_mode='FIXED';s.render.threads=1
    s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=RES
    s.view_settings.view_transform='Standard'
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.98,.95,1);w.node_tree.nodes['Background'].inputs[1].default_value=.55
    def area(loc,size,e,col=(1,1,1)):
        l=bpy.data.lights.new('a','AREA');l.size=size;l.energy=e;l.color=col;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler();s.collection.objects.link(o)
    area((-3.5,-3,5),2.2,330,(1,.96,.9));area((4,-2,1.5),3,70,(1,.9,.88));area((1,4,3),2,120)
    return s
def cam(s,loc,tgt,scale):
    c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=scale;o=bpy.data.objects.new('c',c);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();s.collection.objects.link(o);s.camera=o
def grid(name,fn,nu,nv,mat):
    vs=[fn(2*math.pi*i/nu,j/nv) for j in range(nv+1) for i in range(nu)]
    fs=[(j*nu+i,j*nu+(i+1)%nu,(j+1)*nu+(i+1)%nu,(j+1)*nu+i) for j in range(nv) for i in range(nu)]
    m=bpy.data.meshes.new(name);m.from_pydata(vs,[],fs);m.update();m.shade_smooth();m.materials.append(mat);o=bpy.data.objects.new(name,m);bpy.context.scene.collection.objects.link(o);return o
def mat(col,rough,sss,bump=0,rad=(.25,.15,.1)):
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree;b=next(x for x in n.nodes if x.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=rad;b.inputs['Subsurface Scale'].default_value=.25
    if bump:
        t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=16;t.inputs['Detail'].default_value=8;t.inputs['Roughness'].default_value=.7
        q=n.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump;q.inputs['Distance'].default_value=.06;n.links.new(t.outputs[0],q.inputs['Height']);n.links.new(q.outputs[0],b.inputs['Normal'])
    return m
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(b-a))))
def scoop(col,seed):
    off=Vector((seed*7.3,seed*3.1,seed*1.7))
    def f(a,v):
        th=v*math.pi;d=Vector((math.sin(th)*math.cos(a),math.sin(th)*math.sin(a),math.cos(th)))
        # drag ridges wrap around a tilted axis, like a scoop pulled across the tub
        p=Vector((d.x*1.1+d.z*.5,d.y*1.1,d.z*5.5-d.x*2.2))+off
        r=1+.055*noise.fractal(p,1.,2.,4)+.05*noise.noise(d*1.7+off)
        crack=abs(noise.noise(Vector((d.x*2.2,d.y*2.2,d.z*7-d.x*3))+off*2));r-=.05*(1-ss(0,.11,crack))*ss(-.1,.3,noise.noise(d*2.+off))
        k=ss(.50,.63,v)*(1-ss(.72,.86,v));ru=.5+.5*noise.fractal(Vector((math.cos(a)*3.4,math.sin(a)*3.4,v*4))+off,.8,2.1,4)
        r+=k*(.07+.22*ru)
        x=d*r;z=x.z
        if z<-.55:z=-.55+(z+.55)*.22
        return(x.x,x.y,z+(-.09*k*ru))
    return grid('s',f,420,220,mat(col,.42,.55,.42))
def cone(c):
    H=2.55
    def f(a,v):
        if v<.88:
            t=v/.88;R=.86*(1-t)**.96+.035;z=-t*H
            s=a/(2*math.pi);q=t*1.;n=13
            u1=(s*n+q*5.2)%1;u2=(s*n-q*5.2)%1
            g=max(1-ss(.0,.16,min(u1,1-u1)),1-ss(.0,.16,min(u2,1-u2)))
            r=R+.05*g*(1-t*.6)+.008*noise.noise(Vector((math.cos(a)*6,math.sin(a)*6,z*6)))
            r+=.05*(1-ss(0,.05,t));return(r*math.cos(a),r*math.sin(a),z)
        t=(v-.88)/.12;R=.035*(1-t);return(R*math.cos(a),R*math.sin(a),-H-.03*t)
    grid('c',f,700,400,mat(lin('D98A3A'),.5,.25,.25,(.3,.12,.05)))
for j in jobs:
    k,_,fl=j.partition('_');s=reset();seed=list(C).index(fl)+1 if fl in C else 0
    if k=='cone':cone(s);cam(s,(0,-10,3.2),(0,0,-1.12),3.0)
    else:
        scoop(lin(C[fl]),seed);
        if k=='side':cam(s,(0,-10,3.2),(0,0,.12),3.0)
        else:cam(s,(0,-3.4,10),(0,0,.1),3.0)
    s.render.filepath=f'/tmp/claude-0/s/225899765348/scratchpad/bl/{j}.png';bpy.ops.render.render(write_still=True)
