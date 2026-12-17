"""Build the editable Blender collection and its compact glTF counterpart."""
import bpy, math, sys
from pathlib import Path
from mathutils import Vector
from math import pi, sin, cos
out=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
mats={}
def mat(color):
    if color not in mats:
        m=bpy.data.materials.new(color)
        m.diffuse_color=tuple((int(color[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
        m.use_nodes=True
        shader=m.node_tree.nodes.get('Principled BSDF')
        shader.inputs['Base Color'].default_value=m.diffuse_color
        shader.inputs['Roughness'].default_value=.72
        mats[color]=m
    return mats[color]
parts=[]
def add(c,p,rot=(0,0,0),b=0):
    a=bpy.context.object
    a.location=(p[0],-p[2],p[1])
    a.rotation_euler=(rot[0],-rot[2],rot[1])
    a.data.materials.append(mat(c))
    if b:
        m=a.modifiers.new('Rounded edge','BEVEL');m.width=b;m.segments=2
    parts.append(a)
    return a
def box(c,x,y,z,w,h,d,b=.0,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1)
    ob=bpy.context.object
    ob.dimensions=(w,d,h)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return add(c,(x,y,z),rot,b)
def tube(c,x,y,z,r,h,rot=(0,0,0),n=16,t=None,b=0):
    bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if t is None else t,depth=h)
    return add(c,(x,y,z),rot,b)
def rod(c,a,z,r):
    v=Vector(z)-Vector(a);p=(Vector(z)+Vector(a))*.5
    ob=tube(c,*p,r,v.length,n=8)
    ob.rotation_euler=Vector((v.x,-v.z,v.y)).to_track_quat('Z','Y').to_euler()
def star(c,x,y,z,r):
    pts=[(x+sin(i*pi/5)*r*(.43 if i%2 else 1),-z,y+cos(i*pi/5)*r*(.43 if i%2 else 1)) for i in range(10)]
    mesh=bpy.data.meshes.new('Badge');mesh.from_pydata(pts,[],[list(range(9,-1,-1))])
    ob=bpy.data.objects.new('Badge',mesh);bpy.context.collection.objects.link(ob)
    ob.data.materials.append(mat(c));parts.append(ob)
def finish(name,display):
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts:o.select_set(True)
    bpy.context.view_layer.objects.active=parts[0]
    bpy.ops.object.convert(target='MESH')
    bpy.ops.object.join()
    ob=bpy.context.object;ob.name=name
    bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
    ob.location=display
    parts.clear()
K='272725';G='525f39';S='75804c';W='e7d8b8';B='9b6538';M='ad9768';D='323d29';R='b3291e';Y='e4b458';C='839ba1'
X=(pi/2,0,0);Z=(0,0,pi/2)
# Three-axle military cargo truck, front towards negative Z
box(K,0,.78,0,2.1,.33,5.63,.045)
box(G,0,1.47,-1.34,2.25,1.25,1.58,.15)
box(G,0,1.26,-2.36,1.66,.68,1.09,.12)
box(S,0,1.618,-2.38,1.64,.114,1.055,.052)
box(K,0,1.179,-2.905,1.5,.695,.058,.025)
for i in range(13):box(G,(i-6)*.11,1.19,-2.95,.054,.612,.06,.02)
box(D,0,.665,-2.931,2.566,.232,.24,.046)
box(K,0,.728,-3.059,.742,.208,.022)
for i in range(5):box(W,(i-2)*.12,.744,-3.076,.057,.127,.013)
box(S,0,2.616,-1.37,2.39,.206,1.631,.093)
box(D,0,2.493,-1.37,2.378,.069,1.636,.017)
for i in [-1,1]:
    box(C,.536*i,2.079,-2.126,1.008,.78,.096,.043,(-.086,0,0))
    rod(K,(i*.151,1.826,-2.208),(i*.838,2.09,-2.208),.017)
    box(C,1.097*i,2.127,-1.382,.078,.7,1.144,.046)
    for z in [-2.016,-.719]:box(G,i*1.082,2.105,z,.106,.844,.104,.03)
    box(S,i*1.117,1.419,-1.313,.092,.66,1.038,.033)
    box(K,i*1.176,1.609,-.943,.048,.052,.224,.017)
    box(D,i*1.189,.726,-.779,.393,.123,.811,.02)
    box(G,i*1.042,1.286,-2.301,.562,.189,1.44,.076)
    tube(K,i*1.036,1.091,-2.847,.219,.225,X)
    tube('ffda85',i*1.036,1.091,-2.971,.179,.048,X,b=.018)
    tube('ea6d21',i*1.062,1.454,-2.783,.081,.151,X)
    rod(K,(i*1.11,2.164,-1.954),(i*1.444,2.3,-1.9),.026)
    box(K,i*1.444,2.344,-1.862,.158,.325,.098,.035)
    box(C,i*1.444,2.344,-1.801,.123,.279,.018,.01)
    for zz in [-1.98,.969,2.204]:
        tube(K,i*1.137,.566,zz,.534,.453,Z,24,b=.052)
        for j in range(18):
            a=2*pi*j/18
            box('30312d',i*1.135,.569+.521*cos(a),zz+.521*sin(a),.434,.085,.118,.008,(a,0,0))
        tube(D,i*1.376,.566,zz,.322,.059,Z,b=.023)
        tube(S,i*1.415,.566,zz,.194,.056,Z,b=.019)
        for j in range(6):tube(K,i*1.445,.566+.134*sin(j*pi/3),zz+.134*cos(j*pi/3),.025,.036,Z,6)
    box(R,1.053*i,.88,2.888,.255,.151,.058,.018)
box(D,0,1.15,1.189,2.51,.415,3.407,.025)
box('736c49',0,2.14,1.206,2.427,1.99,3.393,.318)
for z in [-.336,.477,1.259,2.09,2.788]:
    for s in [-1,1]:
        box('494d34',s*1.216,2.061,z,.046,1.575,.076,.02)
        rod('494d34',(s*1.217,2.8,z),(s*.925,3.141,z),.045)
    box('494d34',0,3.144,z,1.91,.068,.091,.026)
for i in range(3):box(G,0,1.19+i*.202,1.206,2.561,.173,3.46,.015)
for x in [-1.105,0,1.105]:box(D,x,1.368,2.953,.106,.736,.058)
box('514f39',0,2.383,2.925,1.978,1.122,.046,.017)
for x in [-.919,.919]:box(M,x,2.252,2.959,.067,.931,.022)
for s in [-1,1]:rod(D,(s*.309,1.601,-2.818),(s*.309,1.724,-2.148),.024)
finish('Transport',(0,0,0))
# Leather webbing, field packs, mess tins, folding shovel
for name,col in [('Rucksack','76633c'),('OfficerKit','633822')]:
    officer=name=='OfficerKit'
    box(col,0,0,0,.348,.289 if officer else .384,.16,.042)
    box('84532b' if officer else G,0,.086,-.041,.366,.146,.114,.032)
    box(col,0,-.074,-.083,.247,.131,.08,.019)
    for s in [-1,1]:
        box('462e1c',.105*s,0,-.103,.034,.274,.021,.006)
        box(M,.105*s,-.011,-.121,.048,.047,.012,.005)
        box(K,.105*s,-.011,-.13,.027,.027,.007)
    if not officer:
        tube('727452',0,.211,0,.091,.487,Z)
        for s in [-1,1]:tube('473626',.119*s,.211,0,.097,.034,Z)
        tube('536249',.196,-.054,-.031,.057,.164,b=.012);tube(K,.196,.044,-.031,.033,.039)
        box('292d24',-.201,.084,-.056,.073,.165,.076,.018)
        rod(B,(-.201,.018,-.054),(-.224,-.235,-.053),.019)
    else:
        box(Y,0,.032,-.147,.044,.036,.012,.003)
    finish(name,(2.3,1 if officer else 0,1))
# Cap: separate visor, enamel cockade, gold cord, piping
for j,col in enumerate(['697042','4a5b3e','284f46']):
    tube('25251d',0,-.052,.133,.204,.025,n=24,b=.009)
    tube('a32119' if j==0 else '303e32',0,0,0,.224,.099,n=24,t=.236)
    tube(col,0,.085,0,.233,.091,n=24,t=.3)
    tube(Y if j else R,0,.133,0,.301,.009,n=24)
    tube(col,0,.146,0,.301,.025,n=24,t=.259,b=.007)
    tube(Y,0,.032,.236,.065,.028,X,20,b=.006)
    star(R,0,.032,.253,.057)
    for s in [-1,1]:
        rod(Y,(0,-.019,.238),(.121*s,-.008,.201),.009)
        rod(Y,(.121*s,-.008,.201),(.193*s,.012,.128),.009)
        tube(Y,.191*s,.011,.134,.023,.02,X)
        if j==2:
            for k in range(4):box(Y,s*(.092+.021*k),-.034,.304-.018*k,.019,.008,.031,.003,(0,.61*s,0))
    finish('Cap'+str(j),(3,j*.72,1))
# Desk telephone, circular dial, handset, coiled wire
box('252522',0,.09,0,.455,.175,.391,.052)
tube('555347',0,.18,.036,.142,.054,n=24,b=.01)
tube('ceb985',0,.212,.036,.053,.008)
for i in range(10):tube(K,.097*cos(.573*i),.209,.036+.097*sin(.573*i),.022,.013,n=8)
box(K,0,.266,-.104,.566,.083,.086,.029)
for s in [-1,1]:
    tube(K,s*.252,.219,-.104,.084,.133,n=16,t=.055,b=.013)
    tube('131512',s*.252,.154,-.104,.088,.028)
for i in range(16):
    rod(K,(-.264-i*.008,.171+.026*sin(i*1.8),-.142+.018*i),(-.272-i*.008,.171+.026*sin((i+1)*1.8),-.124+.018*i),.009)
finish('Phone',(3.7,0,1))
# Radio PA speakers
for i in [-1,1]:
    tube('586248',i*.36,0,0,.091,.45,Z,t=.317 if i<0 else .091)
    if i>0:tube('586248',i*.36,0,0,.317,.45,Z,t=.091)
    tube('292e24',i*.586,0,0,.278,.013,Z)
    tube(M,i*.599,0,0,.096,.045,Z)
box(D,0,0,0,.325,.375,.235,.034)
finish('Speaker',(4.4,1,1))
# Galvanized bucket, latrine brush, mop
tube('7f9994',0,.201,0,.153,.391,t=.223)
tube('4c6565',0,.405,0,.228,.027)
tube('94c3be',0,.421,0,.201,.008)
for i in [-1,1]:
    rod(K,(i*.2,.36,0),(i*.134,.656,0),.012)
rod(B,(-.134,.656,0),(.134,.656,0),.024)
finish('Pail',(4,1,0))
tube(B,0,.017,0,.022,.595)
tube(R,0,.331,0,.05,.077)
tube(W,0,.439,0,.067,.19,b=.02)
for j in range(8):
    for k in range(10):
        a=(k+.5*(j%2))*pi/5
        rod('e4d7a2',(0,.361+j*.023,0),(.097*sin(a),.351+j*.023,.097*cos(a)),.009)
finish('Brush',(5,2,.4))
# Save the editable layout. Export all anchors at their game-space origins.
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(out/'art'/'Garrison.blend'),compress=True)
for o in bpy.context.scene.objects:o.location=(0,0,0)
bpy.ops.export_scene.gltf(filepath=str(out/'public'/'models'/'garrison.glb'),export_format='GLB',export_animations=False,export_texcoords=False,export_yup=True)
