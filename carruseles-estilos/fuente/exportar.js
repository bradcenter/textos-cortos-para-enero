// Siete carruseles, cada uno con su estilo, PNG 1080x1350. Uso: node carruseles-estilos/fuente/exportar.js [nombre]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const src=path.join(__dirname,'../../carrusel-enero/fuente'),b=f=>fs.readFileSync(f).toString('base64'),s=f=>b(path.join(src,f));
const foto=n=>`data:image/jpeg;base64,${b(path.join(__dirname,'fotos',n+'.jpg'))}`;
const CR='#F9F2E4',OL='#4A4B39',RO='#C6A291',CA='#5B4C3C',BE='#DACFBA',OS='#3d2218';
const css=`<meta charset=utf-8><style>@font-face{font-family:I;src:url(data:font/woff2;base64,${s('inter-latin-800-normal.woff2')})}@font-face{font-family:C;src:url(data:font/woff2;base64,${s('cormorant-garamond-latin-700-normal.woff2')})}@font-face{font-family:M;src:url(data:font/woff2;base64,${s('cormorant-garamond-latin-500-italic.woff2')})}@font-face{font-family:K;src:url(data:font/woff2;base64,${b(path.join(__dirname,'caveat-latin-700-normal.woff2'))})}
*{box-sizing:border-box}body{margin:0;width:1080px;height:1350px;overflow:hidden;position:relative;font-family:I,"Noto Color Emoji"}.a{position:absolute}.c{left:0;right:0;text-align:center}h1{margin:0;font-weight:400;letter-spacing:-.045em;line-height:1.04}</style>`;
const logo=(c,x=485,y=1190)=>`<div class=a style="left:${x}px;top:${y}px;width:110px;height:119px;background:url(data:image/png;base64,${s(c==CR?'logo-crema.png':'logo-cafe.png')}) center/contain no-repeat"></div>`;
const im=(n,x,y,w,h,st='',pos='center')=>`<div class=a style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:url(${foto(n)}) ${pos}/cover;${st}"></div>`;

// 1. Cartel de concierto
const gr=(t,z,y)=>`<h1 class="a c" style="top:${y}px;font-size:${z}px">${t}</h1>`;
const vivo=(f,t,z,sub='',pos='center',top=0)=>`<style>body{background:#1a0d14;color:${CR}}</style>${im(f,0,0,1080,1350,'',pos)}<div class=a style="inset:0;background:linear-gradient(${top?'rgba(26,13,20,.85),rgba(26,13,20,.35) 45%,transparent 62%':'transparent 30%,rgba(26,13,20,.9) 80%'})"></div><div class="a c" style="${top?'top:90px':'bottom:90px'}"><h1 style="font-size:${z}px">${t}</h1><div style="font-size:48px;line-height:1.3;letter-spacing:-.02em;margin-top:26px">${sub}</div></div>`;
const concierto=[
vivo('concierto-ori','LO QUE ME SALVÓ<br>EN EL CONCIERTO<br>DE RAWAYANA 🎶',104,'(y a las narices de mis amigas 😂)','50% 45%')+im('all-day-claro-1',730,70,290,290,`border-radius:50%;border:10px solid ${CR};transform:rotate(8deg);background-size:420px;`,'50% 62%'),
vivo('concierto-brazos','Siempre me ha<br>dado pena ir a<br>un concierto.',112,'No por la música.<br>Por mis axilas. 🙈','center 60%'),
vivo('concierto-mano','¿Levantar los<br>brazos para gritar?<br>¡Ay, qué pena!',98,'','center 60%'),
`<style>body{background:#1c0f0a;color:${CR}}</style>${im('all-day',0,0,1080,1350,'','center 60%')}<div class=a style="inset:0;background:linear-gradient(rgba(28,15,10,.88),rgba(28,15,10,.55) 26%,transparent 44%)"></div>${gr('Pero esta vez<br>llevé All Day Sano.',98,80)}`,
vivo('concierto-brazo','GRITÉ. SALTÉ.<br>BAILÉ.',140,'Sudé como nunca. 😅','center 35%'),
vivo('concierto-amigas','Y mis axilas frescas,<br>de pana. 😎',92,'Mis amigas lo probaron. Les salvé<br>la vida y las narices a todas. 😂','center 78%'),
`<style>body{background:#C8442B;color:${OS}}</style><div class=a style="left:90px;top:120px;width:900px;height:900px;background:${CR};border-radius:36px;-webkit-mask:radial-gradient(circle 34px at 0 610px,transparent 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 34px at 100% 610px,transparent 98%,#000) right/51% 100% no-repeat"><div class="a c" style="top:60px;font-size:34px;letter-spacing:.2em">ENTRADA GENERAL</div><h1 class="a c" style="top:130px;font-size:150px">ALL DAY<br>SANO</h1><div class="a c" style="top:480px;font-size:40px">Desodorante natural en crema</div><div class=a style="left:60px;right:60px;top:608px;border-top:6px dashed ${RO}"></div><div class="a c" style="top:655px;font-size:44px;line-height:1.42">Sin aluminio<br>Sin bicarbonato<br>Sin fragancia sintética</div></div><h1 class="a c" style="top:1070px;font-size:60px;color:${CR}">¿A ti también te ha pasado? 👇🏼</h1>${logo(CR)}`];

// 2. Cuaderno de recetas
const cua=h=>`<style>body{background:#fffaf0 repeating-linear-gradient(transparent 0 73px,#c9d3da 73px 75px);color:${CA};font-family:K,"Noto Color Emoji"}h1{letter-spacing:-.01em}</style><div class=a style="left:118px;top:0;width:4px;height:1350px;background:#d98a7c"></div>${[170,640,1110].map(y=>`<div class=a style="left:36px;top:${y}px;width:46px;height:46px;border-radius:50%;background:${BE}"></div>`).join('')}${h}${logo(CA,900,1190)}`;
const li=(t,y,z=70)=>`<div class=a style="left:165px;right:60px;top:${y}px;font-size:${z}px;line-height:75px">${t}</div>`,ti=(t,y,z=120)=>`<h1 class=a style="left:165px;top:${y}px;font-size:${z}px;line-height:1;color:#B5452C">${t}</h1>`;
const n=(k,y)=>`<div class=a style="left:165px;top:${y}px;width:96px;height:96px;border-radius:50%;background:${OL};color:${CR};font-size:76px;line-height:92px;text-align:center">${k}</div>`,pa=(t,y)=>`<div class=a style="left:290px;right:60px;top:${y}px;font-size:66px;line-height:75px">${t}</div>`;
const detox=[
cua(ti('Detox<br>de axilas',230,220)+li('La receta que uso para pasarme<br>al desodorante natural 🌿',750,76)+li('Guárdala 📌',1050,84)),
cua(ti('Necesitas',110)+li('· 1 cucharada de carbón activado<br>&nbsp;&nbsp;en polvo<br>· Vinagre de manzana,<br>&nbsp;&nbsp;poquito a poco<br>· Una brochita o espátula<br>· Tu jabón Sano',300,74)+li('Sin bicarbonato ❌',900,88)),
cua(ti('Paso a paso',110)+n(1,300)+pa('Mezcla el carbón con el vinagre hasta tener una pasta espesa.',300)+n(2,600)+pa('Ponte una capa en la axila limpia y seca.',600)+n(3,825)+pa('Déjala de 5 a 10 minutos, hasta que se sienta seca.',825)),
cua(ti('Y para terminar',110)+n(4,300)+pa('Enjuaga con agua tibia y lávate con tu jabón. Yo uso Dark Root.',300)+n(5,600)+pa('Seca bien y ponte tu All Day Sano. ☀️',600)+li('Una vez por semana<br>mientras haces el cambio.',900,78)),
cua(ti('Ojo con esto 👀',110)+li('· No lo uses en piel irritada,<br>&nbsp;&nbsp;con cortecitos o recién afeitada.<br>· Si arde, enjuaga y no lo repitas.<br>· Piel sensible: prueba primero<br>&nbsp;&nbsp;en una zona chiquita.<br>· El carbón mancha:<br>&nbsp;&nbsp;usa una toalla vieja. 😅',300,70)),
cua(ti('Comenta<br>DETOX',290,230)+li('y te mando la receta 💌',820,90))];

// 3. Carta de boutique
const car=(h,bg=CR,c=CA)=>`<style>body{background:${bg};color:${c};font-family:C,"Noto Color Emoji"}h1{letter-spacing:-.02em;line-height:1}</style><div class=a style="inset:36px;border:3px solid ${c}"></div><div class=a style="inset:48px;border:1px solid ${c}"></div>${h}`;
const jab=(f,nom,fr,ing,bg,c)=>car(`<div class="a c" style="top:105px;font:36px I;letter-spacing:.16em">JABÓN</div>${im(f,295,190,490,550,`border-radius:245px 245px 0 0;border:8px solid ${c}`)}<h1 class="a c" style="top:785px;font-size:124px">${nom}</h1><div class="a c" style="top:925px;font:62px/1.1 M">${fr}</div><div class="a c" style="top:1030px;font:31px/1.4 I;letter-spacing:-.01em">${ing}</div>${logo(c==CR?CR:CA,485,1150)}`,bg,c);
const men=[['Pure Root','sin aroma, limpieza suave'],['Lavender Peace','lavanda, calma'],['Golden Hearth','avena, miel y karité'],['Amber Peel','cítricos y raíz de rubia'],['Turmeric Glow','cúrcuma y vitamina C'],['Green Bloom','té verde, frescura'],['Clay Balance','arcilla rosa y sal del Himalaya'],['Dark Root','carbón, hoja de plátano y cacao']];
const jabones=[
car(`<h1 class="a c" style="top:330px;font-size:210px">¿Qué<br>jabón eres<br>hoy?</h1><div class="a c" style="top:1000px;font:60px M">Desliza y elige</div>${logo(CR,485,1140)}`,OL,CR),
jab('turmeric','Turmeric Glow','Hoy quiero brillar.','Cúrcuma, vitamina C<br>y carbón activado',BE,CA),
jab('lavender','Lavender Peace','Hoy quiero calma.','Lavanda, un abrazo<br>al final del día',CR,CA),
jab('amber','Amber Peel','Hoy traigo energía.','Cítricos y raíz de rubia',RO,OS),
jab('clay','Clay Balance','Hoy me reseteo.','Arcilla rosa<br>y sal del Himalaya',OL,CR),
car(`<h1 class="a c" style="top:110px;font-size:120px">La carta</h1>${men.map(([a,d],i)=>`<div class=a style="left:110px;right:110px;top:${265+i*106}px;border-bottom:2px dotted ${CA};height:100px"><div style="font-size:56px;line-height:1">${a}</div><div style="font:42px/1 M;text-align:right;margin-top:-10px">${d}</div></div>`).join('')}${logo(CA,485,1150)}`),
car(`<h1 class="a c" style="top:380px;font-size:190px">¿Cuál<br>te tocó?</h1><div class="a c" style="top:830px;font:66px/1.2 M">Cuéntamelo en los comentarios<br>y mándaselo a tu amiga 🧼</div>${logo(CA,485,1130)}`)];

// 4. Mensajes
const men2=(q,quien,bg,c,z=66)=>`<style>body{background:${bg}}</style><div class=a style="left:0;width:1080px;top:70px;height:1090px;display:flex;flex-direction:column;justify-content:center;padding:0 80px"><div style="background:${c==CR?CR:OL};color:${c==CR?OS:CR};border-radius:64px 64px 64px 12px;padding:64px 66px;font-size:${z}px;line-height:1.24;letter-spacing:-.035em">${q}</div><div style="margin:34px 0 0 20px;font-size:36px;color:${c}">${quien}</div></div>${logo(c)}`;
const mensajes=[
`<style>body{background:${RO};color:${OS}}</style><h1 class=a style="left:80px;top:300px;font-size:142px">Mensajes<br>que me<br>alegran<br>el día 💌</h1><div class=a style="left:80px;top:950px;font-size:42px;letter-spacing:-.02em">Son sus palabras, no las mías.</div>${logo(OS)}`,
men2('“La textura de mi piel es divina! Feliz de ver tu crecimiento, cambio y éxito. Recuerda, pa’lante es pallá.”','Clienta de Sano 🤎',OL,CR),
men2('“Se puede sentir el amor con el que Ori crea experiencias a través de sus productos.”','Carla · Sano Glow',CR,OL,74),
men2('“Such a happy moment for me when it’s time to use it &lt;3”','Veronica · Lavender Soul',CA,CR,86),
men2('“Me encantó! Mi piel es sensible […] y este no me ha irritado ni nada.”','Yurillis · All Day Sano',BE,OL,80),
men2('“It’s creamy, doesn’t cause irritation, and holds up quite well in the Florida heat.”','Lauren · All Day Sano',RO,OS,76),
`<style>body{background:${OL};color:${CR}}</style><h1 class="a c" style="top:310px;font-size:150px">Gracias<br>por<br>escribirme.</h1><div class="a c" style="top:850px;font-size:52px;line-height:1.3;letter-spacing:-.02em">Leo cada mensaje.<br>Déjame el tuyo aquí 👇🏼</div>${logo(CR)}`];

// 5. Desodorante, editorial claro
const cl=(f,t,sub='',z=112,pos='center top',x='')=>`<style>body{background:#d9c4a6;color:${OS}}h1{font-family:C,"Noto Color Emoji";letter-spacing:-.025em;line-height:.98}</style>${im(f,0,0,1080,1350,'',pos)}<div class=a style="inset:0;background:linear-gradient(rgba(249,242,228,.82),rgba(249,242,228,.45) 38%,transparent 56%)"></div><div class=a style="left:80px;right:80px;top:95px"><h1 style="font-size:${z}px">${t}</h1><div style="font-size:42px;line-height:1.35;letter-spacing:-.02em;margin-top:28px">${sub}</div></div>${x}`;
const desodorante=[
cl('all-day-claro-1','Un desodorante<br>para pieles<br>sensibles.','All Day Sano, hecho a mano 🤎',138),
cl('all-day-claro-2','Karité y coco','Nutren y suavizan tu piel<br>mientras lo llevas puesto.',138),
`<style>body{background:#1c0f0a;color:${CR}}h1{font-family:C}</style>${im('all-day',0,0,1080,1350,'','center 60%')}<div class=a style="inset:0;background:linear-gradient(rgba(28,15,10,.9),rgba(28,15,10,.5) 28%,transparent 46%)"></div><div class=a style="left:80px;right:80px;top:85px"><h1 style="font-size:124px;letter-spacing:-.025em">Arrurruz y caolín</h1><div style="font-size:42px;line-height:1.35;letter-spacing:-.02em;margin-top:18px">Absorben la humedad y ayudan<br>con el olor, todo el día.</div></div>`,
`<style>body{background:${BE};color:${OS}}h1{font-family:C;letter-spacing:-.025em}</style><div class=a style="left:80px;top:110px;font-size:42px">Lo que NO lleva</div><h1 class=a style="left:76px;top:190px;font-size:150px;line-height:1.08"><s>Aluminio</s><br><s>Bicarbonato</s><br><s>Fragancia<br>sintética</s></h1>${im('all-day-claro-1',0,900,1080,450,'','center 64%')}`,
cl('all-day-claro-2','Cómo se usa','1. Axila limpia y seca<br>2. Un poquito, con los dedos<br>3. De noche y otra vez en la mañana',128),
`<style>body{background:${OL};color:${CR}}h1{font-family:C;letter-spacing:-.02em}</style><h1 class="a c" style="top:300px;left:70px;right:70px;font-size:108px;line-height:1.12">“Excelente producto<br>de verdad te protege<br>todo el día”</h1><div class="a c" style="top:890px;font-size:42px">Yohanna · reseña en shopsano.co</div>${logo(CR,485,1130)}`,
`<style>body{background:#2c3414;color:${CR}}h1{font-family:C,"Noto Color Emoji";letter-spacing:-.025em}</style>${im('all-day-vela',0,0,1080,1350,'','30% bottom')}<div class=a style="inset:0;background:linear-gradient(rgba(20,24,8,.88),rgba(20,24,8,.6) 34%,transparent 58%)"></div><div class="a c" style="top:100px"><h1 style="font-size:150px;line-height:1">Comenta<br>ALL DAY</h1><div style="font-size:46px;margin-top:26px;letter-spacing:-.02em">y te paso el enlace 💌</div></div>`];

// 7. Foto oscura con dato
const osc=(f,t,d,z=84,pos='center',cen=0)=>`<style>body{background:#120c08;color:#fff}</style>${im(f,0,0,1080,1350,'filter:brightness(.72) saturate(.8)',pos)}<div class=a style="inset:0;background:linear-gradient(transparent 22%,rgba(14,9,6,.72) 52%,rgba(14,9,6,.96) 80%)"></div><div class=a style="left:80px;right:80px;bottom:190px;${cen?'text-align:center':''}"><h1 style="font-size:${z}px;line-height:1.08">${t}</h1><div style="font-size:39px;line-height:1.42;letter-spacing:-.02em;margin-top:30px">${d}</div></div>${logo(CR,485,1200)}`;
const fragancia=[
osc('crema-batida','La palabra “fragancia” puede esconder muchos ingredientes','',88,'center',1),
osc('sano-glow','En la etiqueta solo ves una palabra','En Estados Unidos, una marca puede escribir “fragrance” sin decir qué lleva esa mezcla.<br><span style="font-size:28px;opacity:.8">Fuente: FDA</span>',84,'center 30%'),
osc('harvest-mano','“Unscented” no siempre es “sin fragancia”','Puede llevar un poquito para tapar otros olores. Si tienes dudas, pregúntale a la marca.<br><span style="font-size:28px;opacity:.8">Fuente: FDA</span>',84,'center 45%'),
osc('soul-hojas','Cómo leo yo una etiqueta','1. Busco “fragrance” o “parfum”<br>2. Miro si reconozco los nombres<br>3. Si no entiendo algo, pregunto<br>4. Pruebo primero en una zona chiquita',84,'center 40%'),
osc('all-day','All Day Sano: sin fragancia sintética','Karité, coco, arrurruz y caolín, entre otros. La lista completa está en la etiqueta.',84,'center 60%'),
osc('ori-crema','Empecé a leer etiquetas por los míos','Hoy hago lo que quería encontrar para ellos.<br>Mándaselo a quien también lee la letra chiquita.',84,'52% center')];

// 6. Album de fotos
const pol=(f,x,y,w,r,t,pos='center')=>`<div class=a style="left:${x}px;top:${y}px;width:${w}px;background:#fff;padding:26px 26px 0;transform:rotate(${r}deg);box-shadow:0 14px 34px rgba(61,34,24,.28)"><div style="height:${w*.92}px;background:url(${foto(f)}) ${pos}/cover"></div><div style="font:${w>650?74:60}px/1 K,'Noto Color Emoji';color:${CA};text-align:center;padding:26px 0 32px">${t}</div></div><div class=a style="left:${x+w/2-85}px;top:${y-26}px;width:170px;height:52px;background:rgba(198,162,145,.75);transform:rotate(${r-3}deg)"></div>`;
const alb=h=>`<style>body{background:${BE} radial-gradient(rgba(91,76,60,.16) 2px,transparent 2.5px) 0 0/34px 34px;color:${CA}}</style>${h}`;
const album=[
alb(`<h1 class="a c" style="top:120px;font:170px/.95 K">Mi vida<br>en Sano</h1>`+pol('ori-frasco',210,520,660,-3,'Hola, soy Ori 🤎','center 25%')),
alb(pol('crema-batida',70,70,540,-4,'Primero, batir')+pol('lavanda',470,680,540,3,'Después, lavanda 💜')),
alb(pol('harvest-mano',460,70,540,3,'Vestirlo bonito 🧡')+pol('bolsitas',80,680,540,-4,'Listas para salir')),
alb(pol('ori-panuelo',140,150,800,-2,'Empacando feliz 🥰','center 20%')),
alb(pol('n-taller',140,150,800,2,'Orgullosa de todo esto ✨','center 12%')),
alb(`<h1 class="a c" style="top:330px;font:180px/.98 K">Todo hecho<br>a mano,<br>con mi hija<br>al lado ❤️</h1>${logo(CA)}`)];

const T={concierto,detox,jabones,mensajes,desodorante,fragancia,album};
(async()=>{const br=await chromium.launch();await Promise.all(Object.entries(T).filter(([k])=>!process.argv[2]||k==process.argv[2]).map(async([k,L])=>{const p=await br.newPage({viewport:{width:1080,height:1350}}),d=path.join(__dirname,'..',k);fs.mkdirSync(d,{recursive:true});
for(let i=0;i<L.length;i++){await p.setContent(css+L[i]);await p.evaluate(()=>document.fonts.ready);const w=await p.evaluate(()=>[...document.querySelectorAll('h1,div')].filter(e=>e.scrollWidth>e.clientWidth+2&&e.innerText).length);if(w)console.log(k,i+1,'texto ancho',w);await p.screenshot({path:path.join(d,`lamina-${i+1}.png`)})}}));await br.close()})();
