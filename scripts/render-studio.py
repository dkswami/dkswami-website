# Original procedural studio artwork; no external assets.
# Blender 5.2.3 LTS: run offline with --python this_file -- /absolute/output-dir
# Delivery: cwebp -q 83 -metadata none -resize WIDTH 0 input.png -o output.webp
import bpy  # type: ignore[import-not-found]
import math
import sys
from pathlib import Path
from mathutils import Vector  # type: ignore[import-not-found]
out=Path(sys.argv[sys.argv.index('--')+1]).resolve(); assert out.is_dir()
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.samples=40; sc.cycles.seed=19; sc.cycles.use_denoising=True
sc.render.resolution_x=1440; sc.render.resolution_y=810; sc.render.resolution_percentage=100
sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGB'
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=0.3
world=bpy.data.worlds.new('Lab'); sc.world=world;world.node_tree.nodes['Background'].inputs[0].default_value=(0.23,0.20,0.17,1);world.node_tree.nodes['Background'].inputs[1].default_value=.19

def mat(n,col,rough=.5,metal: float = 0):
 m=bpy.data.materials.new(n);p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*col,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal;return m
wood=mat('Walnut — procedural',(0.16,.070,.036),.41)
n=wood.node_tree.nodes; l=wood.node_tree.links;p=n.get('Principled BSDF');tc=n.new('ShaderNodeTexCoord');v=n.new('ShaderNodeVectorMath');v.operation='MULTIPLY';v.inputs[1].default_value=(.48,8.6,1);l.new(tc.outputs['Object'],v.inputs[0]);noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=5;noise.inputs['Detail'].default_value=3.2;l.new(v.outputs[0],noise.inputs['Vector']);r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.24;r.color_ramp.elements[0].color=(.039,.016,.009,1);r.color_ramp.elements[1].position=.78;r.color_ramp.elements[1].color=(.17,.077,.038,1);l.new(noise.outputs['Fac'],r.inputs[0]);l.new(r.outputs['Color'],p.inputs['Base Color']);b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=.065;b.inputs['Distance'].default_value=.012;l.new(noise.outputs['Fac'],b.inputs['Height']);l.new(b.outputs[0],p.inputs['Normal'])
cer=mat('Ochre glazed clay',(.50,.20,.042),.26);clay=mat('Clay shadow',(.092,.047,.019),.32);cover=mat('Grey woven cover',(.12,.128,.13),.78);paper=mat('Warm edge',(.60,.51,.38),.72);black=mat('Coated graphite',(.034,.029,.023),.33,.50);wall=mat('Charcoal plaster',(.045,.033,.026),.83)
def box(name,xyz,sz,m,bev=.02,rz: float = 0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=xyz);o=bpy.context.object;o.name=name;o.dimensions=sz;o.rotation_euler.z=rz;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(m)
 if bev: mod=o.modifiers.new('edge','BEVEL');mod.width=bev;mod.segments=4;o.modifiers.new('norm','WEIGHTED_NORMAL')
 return o
def revolve(name,profile,xy,material,segments=96):
 verts=[(xy[0]+rad*math.cos(i*math.tau/segments),xy[1]+rad*math.sin(i*math.tau/segments),z) for rad,z in profile for i in range(segments)];faces=[(j*segments+i,j*segments+(i+1)%segments,((j+1)%len(profile))*segments+(i+1)%segments,((j+1)%len(profile))*segments+i) for j in range(len(profile)) for i in range(segments)]
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update();o=bpy.data.objects.new(name,mesh);sc.collection.objects.link(o);mesh.materials.append(material)
 for f in mesh.polygons:f.use_smooth=True
 return o
def cyl(n,loc,r,depth,m):
 bpy.ops.mesh.primitive_cylinder_add(vertices=72,radius=r,depth=depth,location=loc);o=bpy.context.object;o.name=n;o.data.materials.append(m);be=o.modifiers.new('round edge','BEVEL');be.width=.018;be.segments=3;o.modifiers.new('norm','WEIGHTED_NORMAL');return o
box('Walnut editing table',(0,0,-.08),(10,6,.16),wood,.045)
box('Unmarked studio wall',(0,2.36,1.65),(25,.12,8),wall,0)
# A turned physical focus lens, a hardbound planning book and a strip of frames.
x,y=.38,.02
rubber=mat('Focusing rubber',(.019,.016,.014),.59)
finish=mat('Anodised camera barrel',(.055,.048,.042),.27,.59)
glass=mat('Lens optical element',(.053,.070,.063),.075,.34)
gp=glass.node_tree.nodes.get('Principled BSDF');gp.inputs['Coat Weight'].default_value=.72
cyl('Lens base',(x,y,.04),.244,.077,finish)
cyl('Lens body',(x,y,.213),.233,.33,black)
cyl('Focus ring',(x,y,.228),.250,.135,rubber)
for i in range(94):
 a=i*math.tau/94; box('Focus grip',(x+.249*math.cos(a),y+.249*math.sin(a),.231),(.014,.009,.128),rubber,.003,a)
revolve('Lens front rim',[(.254,.295),(.254,.407),(.242,.42),(.171,.42),(.157,.384),(.157,.296)],(x,y),finish)
revolve('Convex optical element',[(.001,.386),(.051,.385),(.105,.377),(.155,.355),(.155,.326),(.001,.326)],(x,y),glass)
for j in range(5):
 a=.158+j*.010;revolve('Fine inner rings',[(a,.371+j*.006),(a+.003,.375+j*.006),(a+.004,.369+j*.006),(a,.366+j*.006)],(x,y),black)
for name,z,d,m in [('Planning book bottom',.021,(.61,.78,.042),cover),('Paper block',.057,(.585,.754,.047),paper),('Planning book top',.092,(.61,.78,.027),cover)]:box(name,(1.10,-.28,z),d,m,.017,-.20)
# Hand-authored contact strip: no type, thumbnails, or generated visuals.
film=mat('Smoked acetate',(.045,.023,.019),.22,.2);frames=mat('Film frame oxide',(.23,.118,.059),.34,.03)
angle=-.17; c,s=math.cos(angle),math.sin(angle)
def strip(u,v,z):return (.62+u*c-v*s,-.84+u*s+v*c,z)
box('Contact strip',strip(0,0,.015),(1.12,.225,.018),film,.009,angle)
for j in range(6):
 u=-.455+j*.182;box('Framed negative',strip(u,0,.026),(.146,.136,.004),frames,.006,angle)
 for sign in [-1,1]:box('Perforation',strip(u,sign*.09,.027),(.027,.014,.003),wood,.002,angle)
lx,ly=1.51,.67
cyl('Desk lamp base',(lx,ly,.027),.23,.052,black);cyl('Lamp stem',(lx,ly,.69),.023,1.35,black)
revolve('Spun metal shade',[(.36,1.20),(.365,1.225),(.159,1.48),(.136,1.49),(.120,1.47),(.146,1.453),(.339,1.203)],(lx-.10,ly),black)
emit=mat('Warm inner reflector',(.80,.47,.16),.43);ep=emit.node_tree.nodes.get('Principled BSDF');ep.inputs['Emission Color'].default_value=(1.0,.57,.27,1);ep.inputs['Emission Strength'].default_value=.85
revolve('Inner reflector',[(.337,1.221),(.337,1.227),(.126,1.46),(.116,1.46)],(lx-.10,ly),emit)
def aim(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
def area(n,loc,look,energy,size,color):
 d=bpy.data.lights.new(n,'AREA');d.energy=energy;d.shape='DISK';d.size=size;d.color=color;o=bpy.data.objects.new(n,d);sc.collection.objects.link(o);o.location=loc;aim(o,look)
area('Warm practical',(lx-.10,ly,1.193),(.62,-.24,0),75,.34,(1,.66,.42));area('Large soft key',(-.4,-2.6,3.7),(.7,.1,.25),190,2.9,(1,.86,.74));area('Soft edge',(2.8,0,2.8),(.6,0,.3),91,2.0,(.77,.83,1))
def camera(name,xyz,look,lens):
 d=bpy.data.cameras.new(name);d.lens=lens;o=bpy.data.objects.new(name,d);sc.collection.objects.link(o);o.location=xyz;aim(o,look);return o
# An unbranded cinema camera body and custom monitor chassis, behind the web UI layer.
box('Camera magnesium shell',(.38,.24,.27),(.62,.39,.47),black,.037)
box('Camera top grip',(.42,.24,.53),(.38,.11,.09),rubber,.018)
for i in range(4):
 box('Upper housing seam',(.20+i*.055,.033,.44),(.026,.012,.035),finish,.003)
# Put a softly reflected display in the set; no painted UI or type.
for name,xyz,dims,material in [('Monitor body',(1.17,.97,.79),(1.51,.09,.91),black),('Monitor glass',(1.17,.918,.79),(1.43,.022,.82),glass),('Monitor stand',(1.17,.98,.21),(.15,.08,.36),black),('Monitor foot',(1.17,.93,.05),(.57,.41,.07),finish)]:box(name,xyz,dims,material,.028)
area('Monitor bounce',(1.20,.70,.8),(.66,-.1,.20),35,.70,(.64,.74,1))
for key,xyz,aim_at,lens,size in [
 ('studio-wide',(-.38,-5.5,2.34),(.12,.22,.69),47,(1600,900)),
 ('studio-detail',(-1.42,-2.60,1.05),(.50,.03,.31),70,(960,640)),
 ('studio-contact',(.68,-1.25,2.72),(.72,-.41,.10),62,(960,640))]:
 sc.camera=camera(key,xyz,aim_at,lens);sc.render.resolution_x,sc.render.resolution_y=size
 sc.render.filepath=str(out/(key+'.png'))
 bpy.ops.render.render(write_still=True)
