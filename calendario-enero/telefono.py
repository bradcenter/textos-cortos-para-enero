# Copia todo el calendario a JPG que Instagram abre en el telefono (1080 px, 4:2:0). Uso: python3 telefono.py <Sano-enero-2027> <salida>
import sys,re,pathlib
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
R=pathlib.Path(__file__).resolve().parent.parent
def una(a):
    o,d=a;i=Image.open(o).convert('RGB')
    if i.width!=1080:i=i.resize((1080,round(i.height*1080/i.width)),Image.LANCZOS)
    i.save(d,quality=93,subsampling=2,progressive=False)
if __name__=='__main__':
    E,O=map(pathlib.Path,sys.argv[1:]);O.mkdir(parents=True,exist_ok=True);t=[]
    for d in sorted(E.iterdir()):
        m=re.match(r'(dic|ene)-(\d\d)',d.name)
        if m: t+=[(f,O/f'{m[1]}{m[2]}-{int(f.stem)}.jpg') for f in sorted(d.glob('*.png'))]
    for k,n in {'1-nochebuena':'dic24','2-conoceme':'dic28','6-concierto':'dic30','3-detras-de-sano':'ene04','4-mama-y-marca':'ene11','5-tu-sano':'ene18'}.items():
        t+=[(E/'Stories'/k/f'story-{i}.png',O/f'{n}-historia-{i}.jpg') for i in (1,2,3)]
    t+=[(f,O/f'extra-{f.stem}.jpg') for f in sorted((E/'Extras-para-historias').glob('*.png'))]
    p,q=R/'postal-navidad',R/'carrusel-31-dic'
    t+=[(p/f'linea-{a}.png',O/f'dic24-{b}.jpg') for a,b in (('1','postal-1'),('2','postal-2'),('story-1','estado-1'),('story-2','estado-2'),('whatsapp','whatsapp'))]
    t+=[(q/f'ano-{i}.png',O/f'dic31-{i}.jpg') for i in (1,2,3,4)]+[(q/f'story-{i}.png',O/f'dic31-historia-{i}.jpg') for i in (1,2)]+[(q/'whatsapp.png',O/'dic31-whatsapp.jpg'),(q/'whatsapp-estado.png',O/'dic31-whatsapp-estado.jpg')]
    i=R/'ilustraciones-sano'
    t+=[(i/f'lamina-{k}.png',O/f'favoritos-{k}.jpg') for k in (1,2,3)]+[(i/'ori-hola.png',O/'hola-soy-ori.jpg')]
    with ProcessPoolExecutor() as x:list(x.map(una,t))
    print(len(t))
