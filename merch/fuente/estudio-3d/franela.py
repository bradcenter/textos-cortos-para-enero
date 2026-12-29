import sys;sys.path.insert(0,'/tmp/claude-0/s/530537109896/scratchpad/real');from lib import *
from mathutils import geometry,noise
Q=len(sys.argv)>1
s=nueva(1080 if Q else 540,1350 if Q else 675,110 if Q else 40)
sol=(-1.7,1.2,1.35)
def curva(P,n):
    return [tuple((1-t)**3*P[0][i]+3*(1-t)**2*t*P[1][i]+3*(1-t)*t*t*P[2][i]+t**3*P[3][i] for i in(0,1)) for t in [k/n for k in range(n+1)]]
def der(cuello):
    # mitad derecha: del cuello al ruedo
    o=curva([(.0,cuello),(.055,cuello),(.082,.245 if cuello<.25 else .262),(.090,.300)],14)
    for a,b in(((.090,.300),(.215,.262)),((.215,.262),(.345,.085)),((.345,.085),(.250,.030)),((.250,.030),(.222,.075)),((.222,.075),(.232,-.36)),((.232,-.36),(0,-.365))):
        n=max(2,int(math.dist(a,b)/.008));o+=[(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n) for k in range(1,n+1)]
    return o
def contorno(c):
    d=der(c);return d+[(-x,y) for x,y in d[::-1][1:-1]]
def dentro(p,P):
    r=False;j=len(P)-1
    for i in range(len(P)):
        if (P[i][1]>p[1])!=(P[j][1]>p[1]) and p[0]<(P[j][0]-P[i][0])*(p[1]-P[i][1])/(P[j][1]-P[i][1])+P[i][0]:r=not r
        j=i
    return r
def pieza(c):
    B=contorno(c);n=len(B);rr=random.Random(1);pts=[Vector(p) for p in B];h=.0078
    y=-.36;k=0
    while y<.30:
        x=-.35+(h/2 if k%2 else 0)
        while x<.35:
            q=(x+rr.uniform(-.001,.001),y+rr.uniform(-.001,.001))
            if dentro(q,B) and min((q[0]-a[0])**2+(q[1]-a[1])**2 for a in B)>.0045**2:pts.append(Vector(q))
            x+=h
        y+=h*.87;k+=1
    V_,E,F,*_=geometry.delaunay_2d_cdt(pts,[(i,(i+1)%n) for i in range(n)],[],1,1e-6);return V_,F
v=[];f=[]
def zt(x,y,c):
    return .026+noise.noise(Vector((x*7,y*7+c*4,2)))*.010+noise.noise(Vector((x*19,y*11,c*9)))*.005
B=contorno(.205)
def db(x,y):return min((x-a[0])**2+(y-a[1])**2 for a in B)**.5
Fr=pieza(.205)
v=[(p.x,p.y,.0075+(.016+noise.noise(Vector((p.x*6,p.y*6,2)))*.007+noise.noise(Vector((p.x*15,p.y*8,9)))*.004)*(1-math.exp(-db(p.x,p.y)/.022))) for p in Fr[0]]
f=[tuple(q) for q in Fr[1]]
o=malla('franela',v,f)
nk=[min(range(len(v)),key=lambda k:(v[k][0]-x)**2+(v[k][1]-y)**2) for x,y in [(-a,b) for a,b in der(.205)[14:0:-1]]+der(.205)[:15]]
uv=o.data.uv_layers.new(name='UVMap')
for po in o.data.polygons:
    for li,vi in zip(po.loop_indices,po.vertices):
        c=o.data.vertices[vi].co;uv.data[li].uv=((c.x+.105)/.21,(c.y+.06)/.21)
m=mat('algodon','#4B3A2B',.95,noise=.02,ns=12,var=.08,img=S+'franela.png',imgrough=.6)
# trama en X/Y
o.data.materials.append(m)
c=mod(o,'CLOTH');cs=c.settings;cs.quality=7;cs.mass=.2;cs.tension_stiffness=15;cs.compression_stiffness=15;cs.shear_stiffness=5;cs.bending_stiffness=1.6;cs.shrink_min=-.006;c.collision_settings.distance_min=.0022;c.collision_settings.self_distance_min=.0022;c.collision_settings.friction=18
# cama de lino
nx=150;ny=180;vv=[];ff=[]
for j in range(ny+1):
    for i in range(nx+1):
        x=-.75+1.5*i/nx;y=-.9+1.8*j/ny;q=noise.noise(Vector((x*2.1+y*1.4,y*1.1,1)));w=(1-abs(noise.noise(Vector((x*3.3+y*2.3,y*1.7-x,5))))*2.2);d=min(1,max(0,(math.hypot(x*1.25,y+.02)-.28)/.2))
        vv.append((x,y,-.004+q*.010*d+max(0,w)**5*.017*d))
for j in range(ny):
    for i in range(nx):a=j*(nx+1)+i;ff.append((a,a+1,a+nx+2,a+nx+1))
sab=malla('sabana',vv,ff,mat('lino','#D8C6B4',.95,noise=.10,ns=30,var=.05));mod(sab,'SUBSURF',levels=1,render_levels=2);co=mod(sab,'COLLISION');sab.collision.cloth_friction=20;sab.collision.thickness_outer=.002
for fr in range(1,38):s.frame_set(fr)
ev=o.evaluated_get(bpy.context.evaluated_depsgraph_get());me=ev.to_mesh();N=[me.vertices[k].co.copy() for k in nk]
liso=mat('alg2','#4B3A2B',.95,noise=.02,ns=12,var=.05);rib=mat('rib','#443426',.95,weave=.5,ws=3000)
def banda(P,cx,cy,w,dz):
    vv=[];ff=[]
    for q,p in enumerate(P):
        a=P[max(0,q-1)];b_=P[min(len(P)-1,q+1)];d=(b_-a);d.z=0;d.normalize();n_=Vector((-d.y,d.x,0))
        if n_.dot(Vector((cx,cy,0))-Vector((p.x,p.y,0)))<0:n_=-n_
        for u,h in((-.0015,.0004),(.0008,.0016),(w*.5,.0019),(w-.001,.0014),(w,-.0006)):vv.append(Vector(p)+n_*u+Vector((0,0,h+dz)))
    for q in range(len(P)-1):
        for u in range(4):ff.append((5*q+u,5*q+u+1,5*q+u+6,5*q+u+5))
    k_=malla('banda',vv,ff,rib);mod(k_,'SUBSURF',levels=1,render_levels=2)
ztop=(N[0].z+N[-1].z)/2
bk=[Vector((x,y,.0016+(ztop-.0016)*(abs(x)/.09)**3)) for x,y in [(-a,b) for a,b in der(.272)[14:0:-1]]+der(.272)[:15]]
banda(bk,0,.20,.014,0);banda(N,0,.36,.014,.0004)
tr=[(-.088,.298),(.088,.298),(.12,.17),(-.12,.17)]
zf=max(.0006,min(p.z for p in N)-.0006);print('Z',zf,ztop);vb=[Vector((p.x,p.y,zf)) for p in bk]+[Vector((p.x*1.03,p.y-.004,zf)) for p in N[::-1][1:-1]]
malla('espalda',vb,[tuple(range(len(vb)))],liso,smooth=False)
mod(o,'SOLIDIFY',thickness=.0014,offset=0);mod(o,'SUBSURF',levels=1,render_levels=2)
luz('SUN',sol,(0,0,0),6.8,col=(1,.87,.72),ang=.012);luz('AREA',(1,-1,1.2),(0,0,0),7,1.3,(1,.96,.92))
hojas((-1.17,1.10,1.0),(.75,.10,.0),sol,9,.85,6)
camara((0,-.10,1.9),(0,-.055,0),70)
foto('franela.png'if 0 else 'foto-franela.png')
