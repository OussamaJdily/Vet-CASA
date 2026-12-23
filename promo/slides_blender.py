# a slide mount seen from above (the window is a hole), and the projection room: a plaster wall with a walnut sideboard; white light, the film throws the coloured one
# usage: slides_blender.py mount|room samples out.png     (needs the bpy and numpy packages)
import bpy,sys,math
from mathutils import Vector
what,samples,outp=sys.argv[1],int(sys.argv[2]),sys.argv[3]
src=open(__file__.replace('slides','darkroom')).read();a=src.index('bpy.ops.wm.read');exec(src[a:src.index('cam=bpy.data.cameras')])   # mat, mesh, box, area
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes['Background'];bg.inputs[1].default_value=.45
cam=bpy.data.cameras.new('c');cam.type='ORTHO';co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co;R=sc.render
if what=='mount':      # 1 = 100 px of the 900x1440 picture; mount 8.4x13.6, window 6.3x11.2, set .5 higher than the middle
    sc.render.film_transparent=True;pl,_=mat('#efece4',.55,rough_noise=.05,scale=9,bump=.10,col2='#eae6dc')
    def rr(w,h,r,z,n=16):
        return [(qx*(w/2-r)+r*math.cos(math.radians(a0+90*k/(n-1))),qy*(h/2-r)+r*math.sin(math.radians(a0+90*k/(n-1))),z) for qx,qy,a0 in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)) for k in range(n)]
    P=[(8.40,13.60,.50,0),(8.40,13.60,.50,.20),(8.34,13.54,.48,.29),(8.22,13.42,.44,.33),(6.98,11.90,.30,.33),(6.92,11.84,.28,.25),(6.60,11.50,.20,.25),(6.46,11.36,.16,.23),(6.30,11.20,.12,.10),(6.30,11.20,.12,0)]
    v=[(x,y+(.5 if i>3 else 0),z) for i,(w,h,r,z) in enumerate(P) for x,y,z in rr(w,h,r,z)];n=64;mesh(v,[(a*n+i,a*n+(i+1)%n,(a+1)*n+(i+1)%n,(a+1)*n+i) for a in range(len(P)-1) for i in range(n)],pl)
    area((-9,12,11),(0,0,0),5,2300);area((8,-6,16),(0,0,0),10,1500)
    cam.ortho_scale=14.4;co.location=(0,0,30);R.resolution_x,R.resolution_y=900,1440
else:                  # 1 = 100 px of the 1080x2400 picture; the top of the sideboard is at z 7
    wall,_=mat('#d9d6d0',.9,scale=.7,bump=.16,rough_noise=.03,col2='#d3cfc9');wood,_=mat('#6b452b',.42,rough_noise=.08,scale=2.2,stretch=(.25,3,9),bump=.05,col2='#4d2f1c');dk,_=mat('#1b1512',.6);br,_=mat('#b89a6a',.3,1)
    mesh([(-15,5,-6),(26,5,-6),(26,5,40),(-15,5,40)],[(0,1,2,3)],wall)
    box((5.4,2.0,6.86),(40,5.0,.28),wood,.05);box((5.4,2.2,3.0),(40,4.8,7.3),dk,.02)
    for i in range(-2,5):
        box((i*4.6-1.9,-.30,3.0),(4.5,.22,7.1),wood,.04)
        bpy.ops.mesh.primitive_cylinder_add(radius=.17,depth=.22,location=(i*4.6-1.9+(1.75 if i%2 else -1.75),-.52,5.2),rotation=(math.pi/2,0,0),vertices=64);bpy.context.object.data.materials.append(br)
    area((1,-26,20),(5.4,5,14),7,7600);area((5.4,-9,26),(5.4,2,8),10,900)
    tl=math.radians(6);c=Vector((5.4,0,13.0));cam.ortho_scale=24;co.location=c+Vector((0,-40*math.cos(tl),40*math.sin(tl)));co.rotation_euler=(math.pi/2-tl,0,0);R.resolution_x,R.resolution_y=1080,2400
R.engine='CYCLES';sc.cycles.samples=samples;sc.cycles.use_denoising=True;sc.view_settings.view_transform='Standard';sc.view_settings.look='None';R.image_settings.file_format='PNG';R.image_settings.color_mode='RGBA';R.filepath=outp;bpy.ops.render.render(write_still=True)
