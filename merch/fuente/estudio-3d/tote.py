import sys;sys.path.insert(0,'/tmp/claude-0/s/530537109896/scratchpad/real');from lib import *
Q=len(sys.argv)>1
s=nueva(1080 if Q else 540,1350 if Q else 675,110 if Q else 40)
W,H=.37,.40;nx,nz=74,80
v=[];f=[]
def pt(i,j,side):
    x=-W/2+W*i/nx;z=-H*j/nz;e=min(i,nx-i)/nx*2;b=min(1,(nz-j)/nz*4);return(x,side*(.004+.010*math.sin(math.pi*i/nx)*b),z)
idx={}
for sd in(-1,1):
    for j in range(nz+1):
        for i in range(nx+1):
            if sd==1 and(i in(0,nx) or j==nz):idx[sd,i,j]=idx[-1,i,j];continue
            idx[sd,i,j]=len(v);v.append(pt(i,j,sd))
for sd in(-1,1):
    for j in range(nz):
        for i in range(nx):
            q=[idx[sd,i,j],idx[sd,i,j+1],idx[sd,i+1,j+1],idx[sd,i+1,j]];f.append(q if sd<0 else q[::-1])
tela=mat('tela','#EFE6D2',.95,weave=.9,ws=7000,noise=.025,ns=9,var=.07,img=S+'mantra.png',imgrough=.55)
uv=lambda c:((c.x+.105)/.21,(c.z+.245)/.1215) if c.y<=0.0001 else(-5,-5)
b=malla('bolsa',v,f,tela,uv)
g=b.vertex_groups.new(name='pin');A=.085
g.add([k for k,c in enumerate(v) if c[2]>-.007],1,'REPLACE')
r=random.Random(5)
for k,c in enumerate(b.data.vertices):
    c.co.y+=r.uniform(-.0012,.0012);e=max(0,abs(c.co.x)-A)/(W/2-A);h=max(0,1+c.co.z/.10);c.co.z-=.011*e*e*h;d=min(1,max(0,-c.co.z-.01)/.12);c.co.y+=(.011*math.sin(c.co.x*38+c.co.z*9+.6)+.006*math.sin(c.co.x*71-c.co.z*17))*d;c.co.y+=(-.006*math.cos(c.co.x/A*math.pi*.5) if 1 else 0)*h
c=mod(b,'CLOTH');cs=c.settings;cs.quality=8;cs.mass=.25;cs.tension_stiffness=25;cs.compression_stiffness=25;cs.shear_stiffness=8;cs.bending_stiffness=2.5;cs.vertex_group_mass='pin';cs.use_pressure=True;cs.uniform_pressure_force=.12;c.collision_settings.use_collision=True;c.collision_settings.distance_min=.002
# pared
pared=mat('pared','#CDB39F',.95,noise=.35,ns=5,var=.06)
w=malla('pared',[(-3,.045,-2),(3,.045,-2),(3,.045,2),(-3,.045,2)],[(0,1,2,3)],pared,smooth=False);mod(w,'COLLISION')
s.frame_end=45
# leve tiron de las asas hacia el centro
for fr in range(1,46):s.frame_set(fr)
mod(b,'SOLIDIFY',thickness=.0014);mod(b,'SUBSURF',levels=1,render_levels=1)
# asas
asa=mat('asa','#E6DAC0',.95,weave=.9,ws=7000,var=.07)
top=.255
def asas(y,dy):
    v=[];f=[];n=90
    P=[]
    for k in range(n+1):
        t=k/n;x=-A+2*A*t;h=(1-abs(2*t-1)**2.6)
        # arco colgado del gancho
        ang=math.pi*t;xx=-A*math.cos(ang)*(1-.72*math.sin(ang)**1.2);z=top*math.sin(ang)**.62
        P.append(Vector((xx,y+dy*math.sin(ang),z-.03*(1 if False else 0))))
    P=[Vector((-A,y,-.03))]+P+[Vector((A,y,-.03))]
    for k,p in enumerate(P):
        a=P[max(0,k-1)];b2=P[min(len(P)-1,k+1)];d=(b2-a).normalized();nrm=Vector((-d.z,0,d.x))
        for q in(-.0125,.0125):v.append(p+nrm*q)
    for k in range(len(P)-1):f.append((2*k,2*k+1,2*k+3,2*k+2))
    o=malla('asa',v,f,asa);mod(o,'SOLIDIFY',thickness=.003,offset=0);mod(o,'SUBSURF',levels=2,render_levels=2)
asas(-.0085,-.004);asas(.012,.010)
# gancho de madera
mad=mat('madera','#A9794E',.45,var=.3,ns=5,wood=True)
bpy.ops.mesh.primitive_cylinder_add(radius=.0125,depth=.07,vertices=64,location=(0,.012,top-.016),rotation=(math.pi/2,0,0));o=bpy.context.object;o.data.materials.append(mad);mod(o,'BEVEL',width=.003,segments=4);[setattr(p,'use_smooth',True) for p in o.data.polygons]
bpy.ops.mesh.primitive_uv_sphere_add(radius=.019,location=(0,-.026,top-.016),segments=48,ring_count=24);o=bpy.context.object;o.scale=(1,.6,1);o.data.materials.append(mad);[setattr(p,'use_smooth',True) for p in o.data.polygons]
luz('SUN',(-1.5,-2,1.6),(0,0,0),6.5,col=(1,.87,.72),ang=.012)
luz('AREA',(1.2,-1.6,.4),(0,0,-.1),9,1.4,(1,.96,.9))
hojas((-.62,-.75,.95),(.62,.25,-.62),(-1.5,-2,1.6),12,1.0)
camara((.10,-1.75,-.02),(0,0,-.085),70)
foto('tote.png')
