# Corazones de San Valentin con el logo de Sano. Uso: python3 corazon.py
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

def cor(w):
    # corazon con curvas de Bezier, punta redondeada
    B=[((0,30),(-8,48),(-46,52),(-46,20)),((-46,20),(-46,-8),(-16,-26),(0,-42))];pts=[]
    for p in B:
        p=[np.array(q,float) for q in p]
        for t in np.linspace(0,1,60):pts.append(tuple((1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]))
    pts+=[(-x,y) for x,y in pts[::-1]];P=Polygon(pts).buffer(0).buffer(-3).buffer(3,quad_segs=24).buffer(2,quad_segs=24).buffer(-2)
    a,b,c,d=P.bounds;k=w/(c-a);return A.scale(P,k,k,origin=(0,0))
def hace(n,w,base,arte,yh,rh):
    P=cor(w);ho=Point(0,yh).buffer(rh,quad_segs=32);aro=P.buffer(-1.6).difference(P.buffer(-2.9))
    aro=aro.difference(Point(0,yh).buffer(rh+1.6));assert P.buffer(-4.6).contains(arte),'el logo se sale'
    m=U(ex(P.difference(ho),base),ex(unary_union([aro,arte]),1.2,base-.1));m.export('corazon/'+n+'.stl')
    v=trimesh.load('corazon/'+n+'.stl');print(n,'cerrada',v.is_watertight,np.round(v.extents,1),'g',round(v.volume/1000*1.3,1),'piezas',len(v.split()),'fino',[round(arte.buffer(-g).buffer(g).area/arte.area,2) for g in(.2,.25,.3)],'hueco-borde',round(P.exterior.distance(Point(0,yh))-rh,1),'arte-hueco',round(arte.distance(ho),1))
for w in(35,34,33,32,31,30):
    L=logo(w,grosor=.17);h=L.bounds[3];q=A.translate(L,0,17.3-h)
    if cor(78).buffer(-5).contains(q):print('logo',w);break
hace('corazon-grande-logo',78,3,q,21,2.2)
for w in(17,16,15,14,13,12):
    L=logo(w,f='hoja.svg',grosor=.08);h=L.bounds[3];q=A.translate(L,0,8.8-h)
    if cor(46).buffer(-5).contains(q):print('hoja',w);break
hace('corazon-chico-hojita',46,3,q,12,1.6)
