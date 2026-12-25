# Sellos de tinta: cara flexible (TPU) y base con mango (PLA), se pegan. Uso: python3 tinta.py, junto a pieza.py, logo.svg y hoja.svg
s=open('pieza.py').read();exec(s[:s.index("L=svg('logo.svg')")])
from scipy.interpolate import PchipInterpolator as I
def mango(e):
    p=np.array([(15,0),(15,3),(9.5,14),(8.5,26),(11,38),(14.5,48),(14,55),(9,60.5)])*e
    t=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];q=np.linspace(0,t[-1],70)
    return trimesh.creation.revolve(np.vstack([[0,0],np.c_[I(t,p[:,0])(q),I(t,p[:,1])(q)],[0,62*e]]),sections=96)
for n,w,f,g,e in(('grande-logo',60,'logo.svg',.1,1),('mini-hojita',24,'hoja.svg',.05,.75)):
    l=logo(w,True,f,g);b=l.bounds;W,H=b[2]-b[0]+6,b[3]-b[1]+6
    cara=U(ex(rr(W,H,4),2),ex(l,2,1.9))
    m=mango(e);m.apply_translation([0,0,3.9]);base=U(ex(rr(W,H,4),4),m)
    for k,x in(('cara-flexible',cara),('mango',base)):
        a=f'sello-tinta-{n}-{k}.stl';x.export(a);v=trimesh.load(a);print(a,v.is_watertight,np.round(v.extents,1),'piezas',len(v.split()))
    print('minimo 0.4 conserva',round(l.buffer(-.2).buffer(.2).area/l.area,3))
