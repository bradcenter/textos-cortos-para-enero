import re,numpy as np,trimesh,shapely
from shapely.geometry import Polygon,box,Point
from shapely import affinity as A
from shapely.ops import unary_union
def svg(f):
    d=re.search(r' d="([^"]+)"',open(f).read()).group(1);P=None
    for sub in d.split('Z'):
        if not sub.strip():continue
        pts=[]
        for c,a in re.findall(r'([MLC])([^MLC]*)',sub):
            n=[float(v) for v in re.findall(r'-?[\d.]+',a)]
            if c in'ML':pts.append((n[0],n[1]))
            else:
                p0=np.array(pts[-1]);p1,p2,p3=[np.array(n[i:i+2]) for i in(0,2,4)]
                for t in np.linspace(0,1,9)[1:]:pts.append(tuple((1-t)**3*p0+3*(1-t)**2*t*p1+3*(1-t)*t*t*p2+t**3*p3))
        q=Polygon(pts).buffer(0);P=q if P is None else P.symmetric_difference(q)
    return P
def logo(w,espejo=False,f='logo.svg',grosor=.0):
    P=svg(f);a,b,c,d=P.bounds;k=w/(c-a);P=A.translate(P,-(a+c)/2,-(b+d)/2);P=A.scale(P,-k if espejo else k,-k,origin=(0,0));return P.buffer(grosor).simplify(.015)
def ex(P,h,z=0):
    G=[P] if P.geom_type=='Polygon' else list(P.geoms);m=trimesh.boolean.union([trimesh.creation.extrude_polygon(g,h) for g in G if g.area>.05],engine='manifold') if len(G)>1 else trimesh.creation.extrude_polygon(G[0],h);m.apply_translation([0,0,z]);return m
rr=lambda w,h,r:box(-w/2+r,-h/2+r,w/2-r,h/2-r).buffer(r,quad_segs=24)
U=lambda *m:trimesh.boolean.union(list(m),engine='manifold');D=lambda a,*b:trimesh.boolean.difference([a,*b],engine='manifold')
cil=lambda r,h,z=0:ex(Point(0,0).buffer(r,quad_segs=32),h,z)
L=svg('logo.svg');a=L.bounds;k=40/(a[2]-a[0])
for g in(.15,.2,.25,.3):
    Q=A.scale(L,k,k,origin=(0,0));print('ancho minimo',2*g,'conserva',round(Q.buffer(-g).buffer(g).area/Q.area,3))
# SELLO: cabeza con el logo al reves y hacia arriba, mango y pasador
W=44;lg=logo(W,True,grosor=.12);b=lg.bounds;H=b[3]-b[1]
cab=D(U(ex(rr(W+8,H+8,6),8),ex(lg,3.2,7.8)),cil(5.2,5,0))
prof=[(0,0),(15,0),(15,3),(9.5,14),(8.5,26),(11,38),(14.5,48),(14,55),(9,60.5),(0,62)]
from scipy.interpolate import PchipInterpolator as I
p=np.array(prof[1:-1]);t=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];q=np.linspace(0,t[-1],70);pr=np.c_[I(t,p[:,0])(q),I(t,p[:,1])(q)];pr=np.vstack([[0,0],pr,[0,62]])
man=D(trimesh.creation.revolve(pr,sections=96),cil(5.2,6,0));pas=cil(5,10)
man.apply_translation([W/2+30,0,0]);pas.apply_translation([W/2+30,-30,0])
sello=trimesh.util.concatenate([cab,man,pas])
# JABONERA: bandeja que recoge el agua y rejilla suelta con el logo
ban=D(ex(rr(124,88,24),20),ex(rr(118,82,21),18,2.4));ap=unary_union([Point(x,y).buffer(5) for x in(-46,46) for y in(-28,28)])
ban=U(ban,ex(ap,9,2))
ran=[rr(5,46,2.4),rr(5,38,2.4),rr(5,26,2.4)];R=[A.translate(r,s*x,0) for s in(-1,1) for r,x in zip(ran,(27,36,45))]
rej=rr(116.6,80.6,20.3).difference(unary_union(R)).difference(unary_union([A.translate(rr(24,4,1.9),0,y) for y in(-31,31)]))
lj=logo(38,grosor=.1);rejm=U(ex(rej,3),ex(lj,1.2,2.9));top=ex(lj,1.2,2.9)
for n,m in(('sello-sano',sello),('jabonera-bandeja',ban),('jabonera-rejilla-logo',rejm)):
    m.export(n+'.stl');v=trimesh.load(n+'.stl');print(n,'cerrada',v.is_watertight,'mm',np.round(v.extents,1),'cm3',round(v.volume/1000,1),'piezas',len(v.split()))
print('logo sello',W,round(H,1))
