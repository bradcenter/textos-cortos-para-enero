# Arma una carpeta por publicacion, un ZIP y el calendario. Uso: python3 calendario-enero/armar.py <carpeta de salida>
import sys,shutil,pathlib,datetime,html,subprocess,base64
R=pathlib.Path(__file__).resolve().parent.parent;D=pathlib.Path(sys.argv[1])/'Sano-enero-2027'
if D.exists(): shutil.rmtree(D)
g=lambda p:sorted(R.glob(p))
H='#sano #skincarenatural #nontoxic #hechoamano #autocuidado'
# dia 1 = 1 de enero; 0 = 31 de diciembre; -7 = 24 de diciembre
P=[
(-7,'Reel','ponte-en-tu-propia-lista',g('reels/ponte-en-tu-propia-lista.mp4'),'Me encanta la Navidad: los regalos, la cena, mi gente. 🎄 Y este año también hay un regalo para mí. 🎁\n\nLo hice con mis manos, con el mismo amor con que cuido a los míos. 🤎\n\n¿Qué te vas a regalar tú? 👇🏼'),
(-6,'Reel','de-mi-familia-a-la-tuya',g('reels/de-mi-familia-a-la-tuya.mp4'),'Por ellos empezó Sano. 🤎\n\nMi mayor orgullo no viene en un frasco: se ríe conmigo mientras trabajo. 🥹\n\nDe mi familia a la tuya, feliz Navidad. 🎄❤️\n\n¿Con quién la celebras tú? 👇🏼'),
(-5,'Carrusel','que-cancion-de-rawayana-es-tu-sano',g('rawayana/lamina-*.png'),'¿Qué canción de Rawayana es tu Sano? 🎶🇻🇪\n\nYo soy All Day: de sol a sol, sin aluminio y sin bicarbonato. ☀️😂\n\n¿Y tú cuál eres? Te leo. 👇🏼 Y mándaselo a tu pana que se sabe todas. 💌\n\n#rawayana #venezolanosenelmundo'),
(-4,'Reel','de-mis-manos-a-tu-casa',g('reels/de-mis-manos-a-tu-casa.mp4'),'De mis manos a tu casa. 🏡\n\nCada bolsita lleva algo hecho a mano, con el mismo cuidado que pongo en lo que hago para los míos. 🤎\n\nGracias por recibirme. ¿Qué fue lo último que te llegó de Sano? 👇🏼'),
(-2,'Carrusel','empece-por-los-mios',g('empece-por-los-mios/lamina-*.png'),'Empecé Sano para cuidar de los míos. 🏡\nHoy, lo que hago con mis manos ha llegado a muchas familias. 🥹📦\n\nGracias por cada pedido, por cada mensaje y por confiarme el cuidado de los tuyos. 🤎\n\n¿Desde cuándo nos acompañas? Te leo. 👇🏼'),
(-1,'Reel','lo-que-me-salvo-en-el-concierto',g('reel-concierto/*.mp4'),'No tienes idea de lo que me salvó en el concierto de Rawayana. 🎶🇻🇪\n\nGrité, salté, bailé, sudé como nunca... y mis axilas frescas, de pana. 😎 Mis amigas lo probaron y se quedaron con uno.\n\nAll Day Sano: sin aluminio, sin bicarbonato y sin fragancia sintética. 🌿\n\n¿A ti también te ha dado pena levantar los brazos? 🙈👇🏼\n\n#rawayana #venezolanosenelmundo'),
(0,'Reel','lo-que-me-llevo',g('reels/lo-que-me-llevo.mp4'),'Cierro el 2026 orgullosa. 🥹\n\nDe lo que hicieron mis manos, del trabajo que amo y de hacerlo con mi hija al lado. 🤎\n\n¿Y tú? ¿Qué te llevas al 2027? Te leo. 👇🏼✨'),
(1,'Carrusel animado','este-enero-no-tienes-que-cambiar',g('carrusel-enero/lamina-*.mp4'),'Este enero no tienes que cambiar. Solo vuelve a ti, un día a la vez. 🌿\nEmpieza con algo simple, hecho a mano y con ingredientes naturales.\nYo me elijo, yo me cuido, yo sano.\n\n¿Cuál es tu momento de pausa del día? Te leo.'),
(2,'Reel','normalicemos-navidad-en-enero',g('reels/navidad-en-enero.mp4'),'Normalicemos seguir celebrando Navidad en enero 🎄🇻🇪\nComo buena venezolana que soy, el arbolito se queda hasta que yo diga. ✨\n\nLejos de casa, la Navidad dura lo que uno la necesite. ❤️\n\n¿Tú hasta cuándo dejas el arbolito? 👇🏼\n\n#venezolanosenelmundo #navidadvenezolana'),
(3,'Frase','nueva-yo-no',g('frases/viral-01.png'),'Este año no quiero una versión nueva de mí. Me gusta la que soy, lo que hago y la familia que tengo. 🤎\n\n¿De qué estás orgullosa tú? 👇🏼'),
(5,'Carrusel','cosas-que-quiero-que-mi-hija-lea',g('frases-honestas/lamina-*.png'),'Un día mi hija va a abrir este Instagram. Quiero que encuentre esto. 🥹🤎\n\nQue la amo, que estuvo a mi lado en todo y que estoy orgullosa de ella y de lo que hago.\n\n¿Qué te gustaría que tus hijos leyeran de ti? 👇🏼'),
(6,'Carrusel','navidad-en-enero',g('navidad-en-enero/lamina-*.png'),'Normalicemos seguir celebrando Navidad en enero 🎄🇻🇪✨\nComo buena venezolana que soy, aquí el arbolito no se toca, las gaitas siguen sonando 🎶 y todavía queda una hallaca en el congelador 🫔\n\nPorque cuando uno está lejos, alargar la Navidad es quedarse un ratito más en casa ❤️\n\n¿Tú hasta cuándo dejas el arbolito? 👇🏼\n\n#venezolanosenelmundo #navidadvenezolana'),
(7,'Frase con foto','me-cuidaba-como-quien-corrige-un-error',g('frases/historia-06.png'),'Cuidarme hoy es un gesto de cariño. 🌿 Y eso también es lo que pongo en cada crema que hago.\n\n¿Cuál es tu ratito favorito para ti?'),
(8,'Carrusel','lo-que-hago-con-mis-manos',g('sano-para-tu-casa/lamina-*.png'),'Todo esto sale de mis manos. 🙌🏼🌿\n\nLo hago para ti como lo hago para los míos. ❤️\n\n¿Cuál es tu favorito? 💜☀️🌿🍂✨'),
(9,'Carrusel','que-jabon-eres-hoy',g('carruseles-estilos/jabones/lamina-*.png'),'¿Qué jabón eres hoy? 🧼✨\n\nYo hoy amanecí Turmeric Glow: con ganas de brillar. ☀️\n\n¿Y tú? Cuéntame cuál te tocó y mándaselo a tu amiga. 👇🏼💌'),
(10,'Frase con foto','hago-lo-que-amo',g('frases-honestas/foto-1.png'),'Hago lo que amo y lo hago con mis manos. 🙌🏼\n\nHay días de risas, de desorden y de muchísima crema. Y no lo cambio por nada. 🤎\n\n¿Qué es eso que tú amas hacer?'),
(12,'Carrusel','maternando-y-creando',g('carrusel-me-elegi/lamina-*.png'),'Soy mamá y hago Sano. Todo al mismo tiempo, con risas, con desorden y con mucho orgullo. 🥹\n\nHija, si un día ves esto: todo lo hago amándote. ❤️\n\n¿Quién más está maternando y creando? 🙋🏻\u200d♀️'),
(13,'Carrusel','detox-de-axilas',g('carruseles-estilos/detox/lamina-*.png'),'La receta que uso para pasarme al desodorante natural. 🌿 Guárdala. 📌\n\nCarbón activado, vinagre de manzana y paciencia. 😅 Lee los cuidados de la lámina 5 antes de hacerlo.\n\nComenta DETOX y te la mando. 💌'),
(14,'Frase con foto','maternar-y-crear',g('frases/historia-01.png'),'No tengo que escoger entre ser mamá y crear. Las dos cosas me hacen quien soy. 🤎\n\n¿Cuáles son las tuyas?'),
(15,'Reel','volver-a-lo-simple',g('reels/volver-a-lo-simple.mp4'),'A mano, poquito a poco, con ingredientes simples. Así hago cada crema. 🌿\n\nLo hecho con amor se nota. 🤎\n\n¿Cuál es tu favorita?'),
(16,'Carrusel','mi-vida-en-sano',g('carruseles-estilos/album/lamina-*.png'),'Mi vida en Sano, foto por foto. 📸🤎\n\nBatir, decorar, empacar y volver a empezar. Todo hecho a mano, con mi hija al lado. 🥰\n\n¿Cuál es tu foto favorita? 👇🏼'),
(17,'Frase para compartir','mandale-esto-a-la-amiga',g('frases/viral-03.png'),'Ya sabes a quién mandárselo. 💌\n\nEtiquétala y dile lo orgullosa que estás de ella. 🤎'),
(19,'Frase con foto','mi-piel-me-enseno',g('frases/historia-03.png'),'Escuchar mi piel me trajo hasta aquí: a hacer mis propias cremas, simples y a mano. 🌿\n\n¿Qué has aprendido tú de la tuya?'),
(20,'Carrusel','la-palabra-fragancia',g('carruseles-estilos/fragancia/lamina-*.png'),'La palabra “fragancia” puede esconder muchos ingredientes. 👀\n\nNo es para asustarte. Es para que leas tu etiqueta y preguntes. 🌿 Yo empecé así, por los míos.\n\nVe a tu baño, busca “fragrance” y cuéntame en cuántos productos la encontraste. 👇🏼\n\nFuente: FDA, Fragrances in Cosmetics.'),
(21,'Frase con foto','orgullosa-de-lo-que-hago',g('frases-honestas/foto-2.png'),'Detrás de cada caja hay unas manos, una familia y muchísimo amor. 📦🤎\n\nGracias por recibir un pedacito de lo que hago.\n\n¿Qué has hecho tú que te llene de orgullo?'),
(22,'Carrusel','lo-que-mi-hija-aprende-mirandome',g('lo-que-aprende-una-nina/lamina-*.png'),'Ella me mira crear. Y yo quiero que vea a una mamá feliz con lo que hace. 👀🤎\n\nMándaselo a una mamá de la que estés orgullosa. 💌'),
(23,'Carrusel','lo-que-me-salvo-carrusel',g('carruseles-estilos/concierto/lamina-*.png'),'Fotos reales de esa noche. 📸🇻🇪\n\nSiempre me había dado pena levantar los brazos en un concierto. Esta vez no. 🙌🏼\n\nMi All Day Sano aguantó conmigo de principio a fin. ☀️\n\n¿Cuál fue el último concierto que gozaste? 👇🏼\n\n#rawayana #venezolanosenelmundo'),
(24,'Frase con foto','amo-lo-que-hago',g('frases/historia-08.png'),'Amo lo que hago. Y amo todavía más por quién lo hago. ❤️\n\n¿Quién es tu razón?'),
(26,'Frase con foto','no-buscaba-hacer-jabones',g('frases/historia-12.png'),'Así empezó Sano: queriendo cuidar de los míos. 🏡\nY hoy cuidamos a muchas familias más. 🥹\n\nGracias por ser parte de esta historia. 🤎'),
(27,'Carrusel','mensajes-que-me-alegran-el-dia',g('carruseles-estilos/mensajes/lamina-*.png'),'Estos mensajes me alegran el día. 🥹💌\n\nSon sus palabras, no las mías. Gracias por confiar en lo que hago con mis manos. 🤎\n\n¿Ya probaste Sano? Déjame el tuyo aquí. 👇🏼'),
(28,'Frase para compartir','rutina-de-skincare-de-mama',g('frases/viral-02.png'),'El mejor paso de mi rutina: tenerla al lado. 🥰\n\n¿Quién te acompaña en la tuya?'),
(29,'Carrusel','mi-desodorante-all-day',g('carruseles-estilos/desodorante/lamina-*.png'),'Un desodorante para pieles sensibles, hecho con mis manos. 🤎\n\nKarité y coco para suavizar. Arrurruz y caolín para la humedad. Sin aluminio, sin bicarbonato y sin fragancia sintética. 🌿\n\nNo es antitranspirante: vas a sudar, y está bien. 😉\n\nComenta ALL DAY y te paso el enlace. 💌'),
(31,'Frase con foto','tratate-bonito',g('frases-honestas/foto-3.png'),'Se acaba enero y me voy orgullosa de este mes. 🤎\n\nTrátate bonito, que tú también te lo mereces. 🌿 ¿Qué fue lo mejor de tu enero?')]
fecha=lambda d:datetime.date(2026,12,31)+datetime.timedelta(d)
dias=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];usadas=set();filas=[]
for d,t,n,f,c in P:
    assert f,n
    F=fecha(d);w=dias[F.weekday()];x=D/f"{'dic' if d<1 else 'ene'}-{F.day:02d}-{w}-{n}";x.mkdir(parents=True);usadas|=set(f)
    for i,a in enumerate(f,1): shutil.copy(a,x/f"{i:02d}{a.suffix}")
    (x/'texto.txt').write_text(c+'\n\n'+H+'\n',encoding='utf-8');filas.append((d,w,t,n,f,x))
shutil.copytree(R/'historias',D/'Stories',ignore=shutil.ignore_patterns('fuente'))
E=D/'Extras-para-historias';C=D/'Extras-revisar-antes';E.mkdir();C.mkdir()
for a in g('frases/*.png'):
    if a not in usadas: shutil.copy(a,(C if a.stem in('historia-04',) else E)/a.name)
porDia={x[0]:x for x in filas}
def mini(f):
    if f.suffix=='.mp4':
        o=D.parent/'mini.png';subprocess.run(['ffmpeg','-y','-loglevel','error',*(['-sseof','-1'] if f.stem.startswith('lamina') else ['-ss','1.5']),'-i',f,'-frames:v','1',o],check=True);f=o
    return base64.b64encode(f.read_bytes()).decode()
cel=[]
for d in range(-10,32):
    x=porDia.get(d);cel.append(f'<div class="c {"p" if x else ""}"><b>{fecha(d).day}{" dic" if d<1 else ""}</b>'+(f'<img src="data:image/png;base64,{mini(x[4][0])}"><i>{x[2]}</i>' if x else '')+'</div>')
s=lambda f:base64.b64encode((R/'carrusel-enero/fuente'/f).read_bytes()).decode()
(D.parent/'cal.html').write_text(f'''<meta charset=utf-8><style>@font-face{{font-family:C;src:url(data:font/woff2;base64,{s("cormorant-garamond-latin-700-normal.woff2")})}}@font-face{{font-family:I;src:url(data:font/woff2;base64,{s("inter-latin-800-normal.woff2")})}}
body{{margin:0;width:1400px;background:#F9F2E4;color:#5B4C3C;padding:50px;box-sizing:border-box}}h1{{font:700 84px/1 C;margin:0 0 30px;text-align:center}}.g{{display:grid;grid-template-columns:repeat(7,1fr);gap:12px}}.h{{font:20px I;text-align:center}}
.c{{border:2px solid #DACFBA;border-radius:12px;padding:10px;min-height:120px;font:16px/1.2 I}}.p{{background:#DACFBA}}b{{font:26px I}}img{{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:8px;display:block;margin:8px 0}}i{{font-style:normal}}</style><h1>Sano · Navidad y enero 2027</h1><div class=g>{"".join(f"<div class=h>{x}</div>" for x in dias)}{"".join(cel)}</div>''',encoding='utf-8')
subprocess.run(['node','-e',"const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1400,height:900}});await p.goto('file://'+process.argv[1]);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:process.argv[2],fullPage:true});await b.close()})()",str(D.parent/'cal.html'),str(D/'calendario.png')],check=True)
# Alarmas para el Calendario del telefono: hora local, sin zona horaria
esc=lambda t:t.replace('\\','\\\\').replace(';','\\;').replace(',','\\,').replace('\n','\\n')
def linea(t):
    o='';n=0
    for ch in t:
        k=len(ch.encode())
        if n+k>73: o+='\r\n ';n=1
        o+=ch;n+=k
    return o+'\r\n'
ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Sano//Plan de enero//ES','X-WR-CALNAME:Sano publicaciones']
for d,w,t,n,f,x in filas:
    h='090000' if d==-7 else '100000' if d<1 else '183000';q=f'Publicar {t}: '+n.replace('-',' ')
    ics+=['BEGIN:VEVENT',f'UID:sano-{fecha(d)}@sano','DTSTAMP:20261223T000000Z',f'DTSTART:{fecha(d):%Y%m%d}T{h}','DURATION:PT30M','SUMMARY:'+esc('🌿 '+q),'DESCRIPTION:'+esc(f'Carpeta: {x.name}\n\n'+(x/'texto.txt').read_text(encoding='utf-8')),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+esc(q),'TRIGGER:PT0M','END:VALARM','END:VEVENT']
(D/'alarmas-sano.ics').write_bytes(''.join(map(linea,ics+['END:VCALENDAR'])).encode())
shutil.make_archive(str(D),'zip',D.parent,D.name)
