import sys;sys.path.insert(0,'/tmp/claude-0/s/530537109896/scratchpad/real');from lib import *
Q=len(sys.argv)>1
s=nueva(1080 if Q else 540,1350 if Q else 675,110 if Q else 40)
R='/home/user/textos-cortos-para-enero/impresion-3d/'
sol=(-1.6,-1.1,1.25)
malla('mesa',[(-2,-1.2,0),(2,-1.2,0),(2,.42,0),(-2,.42,0)],[(0,1,2,3)],mat('piedra','#DCCDB6',.45,var=.14,ns=9,noise=.10),smooth=False)
malla('pared',[(-3,.42,-1),(3,.42,-1),(3,.42,3),(-3,.42,3)],[(0,1,2,3)],mat('pared','#C9AE9A',.95,noise=.35,ns=5,var=.06),smooth=False)
# cosmetiquera
W,H=.235,.150;nx,nz=120,80;v=[];f=[];r=random.Random(2)
from mathutils import noise
def punto(i,j,sd):
    a=2*i/nx-1;t=j/nz;x=a*W/2*(1-.05*t);z=H*t
    th=(1-abs(a)**3.2)**.62*(.036*(1-t)**.75+.0035)*min(1,(t*9+.12))**.5
    y=sd*th;q=noise.noise(Vector((x*16,sd*3,z*13+x*9)))*.0042+noise.noise(Vector((x*42+5,sd*7,z*30)))*.0011
    k=(1-abs(a)**4)*min(1,(1-t)*6)*min(1,t*7+.15);z=z-(.004*math.cos(a*math.pi/2) if t>.5 else 0)*t+(.006*abs(a)**5*(1-t))
    return(x,y+sd*q*k,max(.0005,z))
ix={}
for sd in(-1,1):
    for j in range(nz+1):
        for i in range(nx+1):
            if sd==1 and(i in(0,nx) or j==0):ix[sd,i,j]=ix[-1,i,j];continue
            ix[sd,i,j]=len(v);v.append(punto(i,j,sd))
for sd in(-1,1):
    for j in range(nz):
        for i in range(nx):
            q=[ix[sd,i,j],ix[sd,i+1,j],ix[sd,i+1,j+1],ix[sd,i,j+1]];f.append(q if sd<0 else q[::-1])
uv=lambda c:((c.x+.036)/.072,(c.z-.034)/.0785) if c.y<.0 else(-5,-5)
b=malla('cosm',v,f,mat('lona','#B98F7D',.9,weave=.9,ws=8000,noise=.03,ns=14,var=.07,img=S+'lk.png',imgrough=.5),uv);mod(b,'SOLIDIFY',thickness=.0015);mod(b,'SUBSURF',levels=1,render_levels=1)
oro=mat('oro','#C79A5B',.28,metal=1);cint=mat('cinta','#4A3527',.8,weave=.4,ws=14000)
P=[Vector((-W/2*.95+W*.95*k/90,0,H-.004*math.cos((2*k/90-1)*math.pi/2)+.004)) for k in range(91)]
vv=[];ff=[]
for p in P:vv+=[p+Vector((0,-.0055,-.004)),p+Vector((0,-.0025,.001)),p+Vector((0,.0025,.001)),p+Vector((0,.0055,-.004))]
for k in range(90):
    for q in range(3):ff.append((4*k+q,4*k+q+1,4*k+q+5,4*k+q+4))
malla('cinta',vv,ff,cint)
for p in P[1:-1]:
    bpy.ops.mesh.primitive_cube_add(size=1,location=p+Vector((0,0,.0018)));o=bpy.context.object;o.scale=(.0013,.0046,.0016);o.data.materials.append(oro)
bpy.ops.mesh.primitive_cube_add(size=1,location=P[78]+Vector((0,0,.0045)));o=bpy.context.object;o.scale=(.010,.0065,.0045);o.data.materials.append(oro);mod(o,'BEVEL',width=.15,segments=3)
bpy.ops.mesh.primitive_cube_add(size=1,location=P[78]+Vector((.003,-.0085,-.011)),rotation=(math.radians(-14),math.radians(12),0));o=bpy.context.object;o.scale=(.0075,.0016,.026);o.data.materials.append(oro);mod(o,'BEVEL',width=.2,segments=3)
em=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(em)
for o in list(bpy.context.collection.objects):
    if o.name.split('.')[0] in('cosm','cinta','Cube'):o.parent=em
em.location=(.0,.17,0);em.rotation_euler=(0,0,math.radians(7));em.scale=(1.05,)*3
# jabonera real (STL)
def stl(n,m,loc,rz):
    bpy.ops.wm.stl_import(filepath=R+n,global_scale=.001);o=bpy.context.object;o.data.materials.clear();o.data.materials.append(m)
    from mathutils import Vector as V
    bb=[V(c) for c in o.bound_box];mn=[min(c[i] for c in bb) for i in range(3)];mx=[max(c[i] for c in bb) for i in range(3)]
    for vx in o.data.vertices:vx.co-=V(((mn[0]+mx[0])/2/1,(mn[1]+mx[1])/2/1,mn[2])) if False else V(((mn[0]+mx[0])/2,(mn[1]+mx[1])/2,mn[2]))
    dim=[mx[i]-mn[i] for i in range(3)];print(n,dim,o.scale[:]);o.location=loc;o.rotation_euler=(0,0,rz);return o,dim
pla=mat('pla','#E9DEC8',.62);t=pla.node_tree;p=next(x for x in t.nodes if x.type=='BSDF_PRINCIPLED');w=t.nodes.new('ShaderNodeTexWave');w.bands_direction='Z';w.inputs['Scale'].default_value=790;bu=t.nodes.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.25;bu.inputs['Distance'].default_value=.0002;tc=t.nodes.new('ShaderNodeTexCoord');t.links.new(tc.outputs['Object'],w.inputs[0]);t.links.new(w.outputs[1],bu.inputs['Height']);t.links.new(bu.outputs[0],p.inputs['Normal'])
rz=math.radians(-8);J=Vector((.055,-.035,0))
a,da=stl('jabonera-bandeja.stl',pla,J,rz);k=.001 if da[0]<1 else 1
g,dg=stl('jabonera-rejilla-logo.stl',pla,J,rz)
g.location.z=da[2]*g.scale[0]-dg[2]*g.scale[0]*.75
f2=bpy.data.fonts.load(S+'allura.ttf');cu=bpy.data.curves.new('t','FONT');cu.body='María';cu.font=f2;cu.size=.023;cu.extrude=.00025;cu.align_x='CENTER';cu.align_y='CENTER';to=bpy.data.objects.new('t',cu);bpy.context.collection.objects.link(to);cu.materials.append(mat('vinil','#4A3527',.4))
dy=da[1]*a.scale[0]/2;to.rotation_euler=(math.pi/2,0,rz);to.location=J+Vector((math.sin(rz)*dy*1.004,-math.cos(rz)*dy*1.004,da[2]*a.scale[0]*.47))
bpy.ops.mesh.primitive_cube_add(size=1,location=(J.x,J.y,g.location.z+dg[2]*g.scale[0]+.0135),rotation=(0,0,rz+.06));o=bpy.context.object;o.scale=(.080,.052,.027);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);mod(o,'BEVEL',width=.007,segments=8);mod(o,'SUBSURF',levels=2,render_levels=2);[setattr(p,'use_smooth',True) for p in o.data.polygons];o.data.materials.append(mat('jabon','#C9978A',.42,sub=.25,var=.16,ns=22,noise=.06))

# taza
pr=[(0,.0),(.030,.0),(.036,.003),(.0395,.010),(.0405,.02),(.0405,.086),(.0398,.0885),(.0385,.0885),(.0375,.086),(.0372,.02),(.034,.009),(0,.007)]
n=96;vv=[];ff=[]
for x,z in pr:
    for k in range(n+1):vv.append((x*math.sin(2*math.pi*k/n),-x*math.cos(2*math.pi*k/n),z))
for a_ in range(len(pr)-1):
    for k in range(n):ff.append((a_*(n+1)+k,a_*(n+1)+k+1,(a_+1)*(n+1)+k+1,(a_+1)*(n+1)+k))
cer=mat('cer','#F3EBDC',.28,img=S+'taza.png',imgrough=.4)
ta=malla('taza',vv,ff,cer);ly=ta.data.uv_layers.new(name='UVMap')
for po in ta.data.polygons:
    row=po.index//n;k=po.index%n
    for li,vi in zip(po.loop_indices,po.vertices):
        kk=vi%(n+1);kk=kk-n if kk>n/2 else kk;z=ta.data.vertices[vi].co.z
        if k>=n//2 and vi%(n+1)==0:kk=-0 if k<n//2 else 0
        ly.data[li].uv=((kk/n*2*math.pi*.0405+.026)/.052,(z-.0215)/.052) if row==4 else(-5,-5)
for po in ta.data.polygons:po.use_smooth=True
liso=mat('cer2','#F3EBDC',.28)
cu2=bpy.data.curves.new('asa','CURVE');cu2.dimensions='3D';cu2.bevel_depth=.0048;cu2.bevel_resolution=8;sp=cu2.splines.new('BEZIER');pts=[(.038,.072),(.066,.066),(.066,.032),(.037,.022)];sp.bezier_points.add(3)
for bp,(x,z) in zip(sp.bezier_points,pts):bp.co=(x,0,z);bp.handle_left_type=bp.handle_right_type='AUTO'
hd=bpy.data.objects.new('asa',cu2);bpy.context.collection.objects.link(hd);cu2.materials.append(liso)
bpy.ops.mesh.primitive_cylinder_add(radius=.0373,depth=.001,location=(0,0,.076),vertices=96);cf=bpy.context.object;cf.data.materials.append(mat('cafe','#3A2114',.12))
e2=bpy.data.objects.new('e2',None);bpy.context.collection.objects.link(e2)
for o in(ta,hd,cf):o.parent=e2
e2.location=(-.115,-.02,0);e2.rotation_euler=(0,0,math.radians(-10))
luz('SUN',sol,(0,0,0),6.5,col=(1,.86,.70),ang=.012);luz('AREA',(1.1,-1.2,.9),(0,0,.05),7,1.2,(1,.96,.92))
hojas((-1.02,-.40,1.06),(.62,.22,-.10),sol,10,.75,4)
if Q and sys.argv[1]=='2':camara((.16,-.62,.27),(.052,-.03,.03),85,(.055,-.08,.03),5.6);foto('jabonera.png')
else:camara((.03,-1.02,.30),(-.022,.05,.083),96,(0,.0,.05),9);foto('mesa.png')
