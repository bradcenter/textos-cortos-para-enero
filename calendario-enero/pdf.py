# PDF del plan de enero, a partir de las carpetas de armar.py. Uso: python3 calendario-enero/pdf.py <carpeta Sano-enero-2027> <salida.pdf>
import sys,pathlib,subprocess,base64,html,tempfile
D=pathlib.Path(sys.argv[1]);out=pathlib.Path(sys.argv[2]).resolve();F=pathlib.Path(__file__).resolve().parent.parent/'carrusel-enero/fuente'
b=lambda f:base64.b64encode(pathlib.Path(f).read_bytes()).decode()
T=pathlib.Path(tempfile.mkdtemp());N={'Lun':'Lunes','Mar':'Martes','Mié':'Miércoles','Jue':'Jueves','Vie':'Viernes','Sáb':'Sábado','Dom':'Domingo'}
reel=lambda f:f.suffix=='.mp4' and len(list(f.parent.glob('*.mp4')))==1
def img(f):
    o=T/'m.jpg';subprocess.run(['ffmpeg','-y','-loglevel','error']+(['-ss','1.5'] if reel(f) else ['-sseof','-1'] if f.suffix=='.mp4' else [])+['-i',str(f),'-frames:v','1','-vf','scale=900:-2','-q:v','3',str(o)],check=True);return f'<img src="data:image/jpeg;base64,{b(o)}">'
pg=[f'<section class=cal><img src="data:image/png;base64,{b(D/"calendario.png")}"></section>']
for x in sorted(p for p in D.iterdir() if p.is_dir() and p.name[:4] in('dic-','ene-')):
    mes,d,w=x.name.split('-')[:3];m=sorted(f for f in x.iterdir() if f.suffix!='.txt');v=m[0].suffix=='.mp4'
    tipo=('Carrusel animado, 5 videos' if v and len(m)>1 else 'Reel' if v else f'Carrusel, {len(m)} láminas' if len(m)>1 else 'Una imagen')
    g=f'<div class="g {"r" if reel(m[0]) else f"n{len(m)}"}">'+''.join(map(img,m))+'</div>'
    pg.append(f'<section><h1>{N[w]} {int(d)} de {"diciembre" if mes=="dic" else "enero"}</h1><h2>{tipo}</h2>{g}<h3>Texto para copiar</h3><p>{html.escape((x/"texto.txt").read_text(encoding="utf-8").strip())}</p><footer>Carpeta: {x.name}</footer></section>')
(T/'p.html').write_text(f'''<meta charset=utf-8><title>Sano, plan de enero 2027</title><style>@font-face{{font-family:C;src:url(data:font/woff2;base64,{b(F/"cormorant-garamond-latin-700-normal.woff2")})}}
@page{{size:800px 1132px;margin:0}}body{{margin:0;color:#5B4C3C;font:19px/1.45 "Liberation Sans",Arial,"Noto Color Emoji",sans-serif}}section{{width:800px;height:1131px;box-sizing:border-box;padding:46px 60px;background:#F9F2E4;break-after:page;position:relative;overflow:hidden;-webkit-print-color-adjust:exact}}section:last-child{{break-after:auto}}
.cal{{display:flex;align-items:center;justify-content:center;padding:20px}}.cal img{{max-width:100%;max-height:100%}}h1{{font:700 54px/1 C;margin:0;text-align:center}}h2{{font-size:19px;font-weight:400;text-align:center;margin:8px 0 22px}}h3{{font:700 28px/1 C;margin:26px 0 8px}}p{{white-space:pre-wrap;margin:0;background:#fff;border-radius:12px;padding:18px 22px}}
.g{{display:grid;gap:10px;justify-content:center}}.g img{{width:100%;display:block;border-radius:8px}}.r{{grid-template-columns:265px}}.n1{{grid-template-columns:430px}}.n5,.n6{{grid-template-columns:repeat(3,195px)}}.n7,.n8{{grid-template-columns:repeat(4,162px)}}footer{{position:absolute;bottom:24px;left:60px;right:60px;font-size:14px;text-align:center}}</style>{"".join(pg)}''',encoding='utf-8')
subprocess.run(['node','-e',"const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+process.argv[1]);await p.evaluate(()=>document.fonts.ready);console.log(await p.evaluate(()=>[...document.querySelectorAll('section:not(.cal)')].filter(s=>s.querySelector('p').getBoundingClientRect().bottom>s.querySelector('footer').getBoundingClientRect().top).length),'paginas desbordadas');await p.pdf({path:process.argv[2],preferCSSPageSize:true,printBackground:true});await b.close()})()",str(T/'p.html'),str(out)],check=True)
