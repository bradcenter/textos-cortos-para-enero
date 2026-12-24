// Catalogo Sano en PDF, estilo lookbook con las fotos de Ori. Uso: node catalogo/fuente/exportar.js [carpeta para vistas previas]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.join(D,'../..'),b=(f,m)=>`data:${m};base64,`+fs.readFileSync(f).toString('base64');
const lg=n=>b(path.join(R,'marca',n+'.png'),'image/png'),used={};
const fo=n=>{used[n]=1;return `var(--${n.replace('.','-')})`};
const css=()=>`@font-face{font-family:G;src:url(${b(path.join(D,'gilda-display-latin-400-normal.woff2'),'font/woff2')})}@font-face{font-family:J;src:url(${b(path.join(R,'postal-navidad/fuente/jost-latin-400-normal.woff2'),'font/woff2')})}
:root{${Object.keys(used).map(n=>`--${n.replace('.','-')}:url(${b(path.join(D,'fotos',n+'.jpg'),'image/jpeg')})`).join(';')}}
@page{size:1080px 1398px;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{color:#3D3226;font:400 27px/1.5 J}
.p{position:relative;width:1080px;height:1398px;overflow:hidden;background:#F9F2E4;break-after:page}.p:last-child{break-after:auto}
.a{position:absolute}.f{position:absolute;background-size:cover}
h1{font:400 128px/1 G;letter-spacing:-2px}h2{font:400 52px/1.1 G;letter-spacing:-.5px}#p12 h2{font-size:42px;white-space:nowrap}#p12 .d{font-size:24px;height:104px}h3{font:400 36px/1.15 G}
.d{font-size:27px;line-height:1.45;margin-top:12px}.m{display:flex;justify-content:space-between;margin-top:20px;padding-top:14px;border-top:1.5px solid currentColor;font-size:27px}
.w{color:#F9F2E4}.k{position:absolute;bottom:44px;font-size:20px}a{color:inherit;text-decoration:none}`;
let N=0;const P=[];
const pg=(h,bg='#F9F2E4',c='#3D3226',fol=1)=>{N++;P.push(`<section class="p" id="p${N}" style="background:${bg};color:${c}">${h}${fol?`<span class="k" style="${N%2?'right:72px':'left:72px'}">${N}</span>`:''}</section>`)};
const f=(n,x,y,w,h,pos='50% 50%',z='')=>`<div class="f" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background-image:${fo(n)};background-position:${pos};${z}"></div>`;
const t=(x,y,w,h,z='')=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;${z}">${h}</div>`;
const sh=g=>`<div class="a" style="inset:0;background:linear-gradient(${g})"></div>`;
const pd=(n,d,p,m='')=>`<h2>${n}</h2><p class="d">${d}</p><div class="m"><span>${m}</span><span>${p}</span></div>`;
const full=(n,pos,z='')=>f(n,0,0,1080,1398,pos,z);
// 1 portada
pg(full('r-soft-root','50% 100%')+sh('#2b1d14b0,#2b1d1400 38%')+`<img class="a" style="left:72px;top:72px;width:330px" src="${lg('sano-crema')}">`+t(620,86,388,'Catálogo 2027','text-align:right;color:#F9F2E4;font-size:32px'),'#3D3226','#F9F2E4',0);
// 2-3 Ori
pg(full('r-ori','49% 50%'),'#3D3226','#F9F2E4',0);
// La foto de familia (familia.local.jpg) no se sube a GitHub; esta en Drive como ori-e-hija-abrazo.jpg
const FA=fs.existsSync(path.join(D,'fotos/familia.local.jpg'))?'familia.local':'r-regalo';
pg(f(FA,0,0,1080,716,'50% 40%')+t(72,776,380,`<h1 style="font-size:92px">Hola,<br>soy Ori</h1>`)+t(452,784,556,`<p>Sano empezó por los míos. Mi sobrina tenía la piel muy sensible y ninguna crema le funcionaba. Le preparé una con los mismos ingredientes que usaría con mi hija.</p><p style="margin-top:20px">A los pocos días mi hermana me llamó feliz. Ahí entendí que esto podía llegar a más familias.</p><p style="margin-top:20px">Trabajo en lotes pequeños en Cincinnati, Ohio, con ingredientes que puedes leer y entender. Si dudas entre dos, escríbeme y te ayudo a escoger.</p><h3 style="margin-top:28px">Con amor, Ori</h3>`,'font-size:26px;line-height:1.45'),'#4A4B39','#F9F2E4');
// Un producto por pagina: foto completa, nombre y precio encima
const solo=(foto,n,d,p,m='',pos='50% 50%',tit='',z='')=>pg(full(foto,pos,z)+sh((tit?'#1d130dcc,#1d130d00 30%,':'#1d130d00,')+'#1d130d00 58%,#1d130dd9 84%,#1d130df2')+(tit?t(72,72,936,`<h1>${tit}</h1>`):'')+t(72,1118,936,`<div style="display:flex;justify-content:space-between;align-items:baseline"><h2 style="font-size:76px">${n}</h2><span style="font-size:40px">${p}</span></div><p style="font-size:30px;line-height:1.4;margin-top:14px;max-width:800px">${d}${m?` ${m}.`:''}</p>`),'#1d130d','#F9F2E4',0);
const lista=(L,h=134)=>L.map(([n,d,p])=>`<div style="border-top:1.5px solid;padding:13px 0 0;height:${h}px"><div style="display:flex;justify-content:space-between;align-items:baseline"><h3 style="font-size:36px">${n}</h3><span>${p||''}</span></div><p style="font-size:25px;line-height:1.35;margin-top:3px">${d}</p></div>`).join('');
const ja=[['Lavender Peace'],['Luna Sage'],['Cool Mint'],['Harvest Hearth'],['Pure Root','Sin aroma ni aceites esenciales.'],['Dark Root','Carbón, cacao, naranja y bergamota.'],['Turmeric Glow','Cúrcuma, vitamina C y carbón. Sin fragancia.'],['Cozy Forest','Semillas de amapola y limón. Exfolia suave.']];
// jabones
pg(full('r-espuma','50% 40%')+sh('#1d130dcc,#1d130d00 34%')+t(72,72,936,'<h1>Jabones</h1><p style="font-size:34px;margin-top:10px">Barras de cuatro onzas, $6.99</p>'),'#3D3226','#F9F2E4',0);
solo('m-lavanda','Lavender Peace','Lavanda y consuelda. Para piel seca o sensible.','$6.99','','50% 78%');
solo('m-luna','Luna Sage','Carbón, ciprés, lavanda y mandarina.','$6.99','','50% 100%');
solo('r-cool-mint','Cool Mint','Menta y mentol. No para bebés ni piel muy sensible.','$6.99','','50% 100%');
solo('r-harvest','Harvest Hearth','Calabaza, clavo y bergamota. De temporada.','$6.99','','50% 32%');
pg(f('r-tres',0,0,1080,700,'50% 30%')+t(72,760,936,`<h2>Y cuatro más</h2><div style="margin-top:26px">${lista(ja.slice(4).map(([n,d])=>[n,d,'$6.99']),124)}</div>`));
// cara
solo('r-glow','Sano Glow','Sérum de jojoba, argán, marula y rosa mosqueta.','$29.99','','50% 40%','Cara');
pg(f('r-duo',0,0,1080,900,'50% 60%')+t(72,956,444,pd('Soft Root','Crema para la cara con tallow y karité, sin ningún aroma. Para la piel más delicada.','$24.99'))+t(564,956,444,pd('Lavender Soul','Crema para la cara con tallow, karité y lavanda. Para cerrar el día.','$24.99')),'#3D3226','#F9F2E4');
solo('r-soul','Soul Morning','Crema con café recién molido, tallow y jojoba. La de la mañana.','$29.99','','50% 46%','','transform:scale(1.35);transform-origin:52% 48%;');
solo('r-rose','Dream Rose','Bálsamo de noche con bakuchiol, para antes de dormir.','$37.99','2 oz','50% 45%');
// cuerpo
solo('r-manos-vanilla','Vanilla Dreams','Mantequilla corporal con cacao, vainilla y canela.','$39.99','8 oz','50% 60%','Cuerpo');
solo('t02-1','Golden Hour','Mantequilla corporal con calabaza, naranja dulce, clavo y vainilla.','$36.99','8 oz');
solo('r-rash','Rash Calm','Caléndula, karité y zinc. La de mi hija y mi sobrina.','$27.99','','50% 50%');
pg(full('all-day','50% 58%')+sh('#1d130d66,#1d130d00 30%,#1d130d00 66%,#1d130de6 86%')+t(72,72,936,'<h1 style="font-size:122px">¡Adiós,<br>violín!</h1>')+t(72,1118,936,`<div style="display:flex;justify-content:space-between;align-items:baseline"><h2 style="font-size:76px">All Day</h2><span style="font-size:40px">$11.99</span></div><p style="font-size:30px;line-height:1.4;margin-top:14px;max-width:800px">Desodorante en crema, sin aroma y sin aluminio, con karité, coco y arcilla.</p>`),'#1c100c','#F9F2E4',0);
// cabello
solo('r-green','Green Flow','Shampoo sólido con menta y romero.','$17.99','','50% 40%','Cabello');
pg(f('r-shampoos',0,0,1080,790,'50% 40%')+t(72,846,936,`<h2>Los tres juntos, $47.99</h2><div style="margin-top:26px">${lista([['Herbal Flow','Lavanda, romero y geranio.','$17.99'],['Detox Flow','Carbón y pino, para raíz grasa.','$17.99']],124)}</div>`),'#83846E','#1F1D15');
// color, y lo que todavia no tiene foto propia
pg(f('t18-1',0,0,1080,1010,'50% 60%')+t(72,1062,936,pd('Terra Duo','Dos tonos con pigmentos botánicos y minerales: un bronce tibio y un rosa terracota.','$34.99')),'#C6A291','#33231B');
pg(t(72,72,936,'<h1>También<br>lo hago yo</h1>')+t(72,420,936,lista([['Rescue Balm','Árnica, karité y ricino. Para tener a mano. 2 oz.','$26.00'],['Deep Breath','Mentol, eucalipto y lavanda. 2 oz.','$19.99'],['Moonlight Reset','Mascarilla de noche para el cabello.','$35.99'],['Rosemary & Nettle','Aceite para el cabello. 2 fl oz.','$35.00'],['Rootlight','Vela de soya orgánica, karité y lavanda pura. 4 oz.','$26.99']],160)),'#4A4B39','#F9F2E4');
// 16 regalos
pg(f('r-regalo',0,0,1080,640,'50% 66%')+t(72,690,936,`<h1 style="font-size:104px">Regalos</h1><div style="display:grid;grid-template-columns:1fr 1fr;column-gap:48px;margin-top:34px">${[['Ritual Sano','Sano Glow y Lavender Soul','$49.99'],['Ritual Completo','Lavender Peace, Lavender Soul y Sano Glow','$54.99'],['Completo sin aroma','Pure Root, Soft Root y Sano Glow','$54.99'],['Mini Trio','Lavender Soul, Soul Morning y Soft Root','$35.99'],['Baby Bundle','Rash Calm, Pure Root y Soft Root','$54.99'],['Gift card','Digital, llega por email','$25 a $100']].map(([n,d,p])=>`<div style="border-top:1.5px solid;padding:13px 0 0;height:142px"><div style="display:flex;justify-content:space-between;align-items:baseline"><h3 style="font-size:33px">${n}</h3><span>${p}</span></div><p style="font-size:23px;line-height:1.35;margin-top:3px">${d}</p></div>`).join('')}</div>`),'#F9F2E4');
// 17 precios
const L=(h,a)=>`<h3 style="margin:28px 0 8px;font-size:32px">${h}</h3>`+a.map(([n,p])=>`<div style="display:flex;justify-content:space-between;border-top:1px solid #F9F2E455;padding:4px 0;font-size:23px"><span>${n}</span><span>${p}</span></div>`).join('');
pg(t(72,72,936,`<h1 style="font-size:104px">Precios</h1>`)
+t(72,196,444,L('Jabones, 4 oz',ja.map(([n])=>[n,'$6.99']))+L('Cara',[['Soft Root','$24.99'],['Lavender Soul','$24.99'],['Soul Morning','$29.99'],['Sano Glow','$29.99'],['Dream Rose, 2 oz','$37.99']])+L('Cuerpo',[['Vanilla Dreams, 8 oz','$39.99'],['Golden Hour, 8 oz','$36.99'],['All Day, desodorante','$11.99']]))
+t(564,196,444,L('Para cuidar',[['Rash Calm','$27.99'],['Rescue Balm, 2 oz','$26.00'],['Deep Breath, 2 oz','$19.99']])+L('Cabello',[['Shampoo sólido','$17.99'],['Los tres shampoos','$47.99'],['Moonlight Reset','$35.99'],['Rosemary & Nettle','$35.00']])+L('Color y vela',[['Terra Duo','$34.99'],['Rootlight, 4 oz','$26.99']])+L('Regalos',[['Ritual Sano','$49.99'],['Ritual Completo','$54.99'],['Completo sin aroma','$54.99'],['Mini Trio','$35.99'],['Baby Bundle','$54.99'],['Gift card','$25 a $100']]))
+t(72,1244,936,`<p style="font-size:20px">En dólares, diciembre de 2026. Agotados por ahora: Clay Balance, Golden Hearth, Spring Hearth y Rosemary Root.</p>`),'#5B4C3C','#F9F2E4');
// El equipo. Sus fotos (equipo.local.jpg y tia.local.jpg) no se suben a GitHub; estan en Drive
if(fs.existsSync(path.join(D,'fotos/equipo.local.jpg')))pg(f('equipo.local',0,0,1080,600,'50% 40%')+f('tia.local',540,600,540,798,'60% 40%')+t(72,664,410,`<h2 style="font-size:66px;line-height:1.04">Las manos detrás de Sano</h2><p style="margin-top:28px">En el taller estamos Valentina, mi tía y yo.</p><p style="margin-top:18px">Aquí se llena cada frasco, se pega cada etiqueta y se cierra cada caja. Todo a mano.</p><p style="margin-top:18px">Gracias por abrirnos la puerta de tu casa.</p>`),'#5B5945','#F9F2E4');
// 18 pedir. Los telefonos viven en contactos.local.json, que no se sube a GitHub
const CF=path.join(__dirname,'contactos.local.json'),CT=fs.existsSync(CF)?JSON.parse(fs.readFileSync(CF)):{venezuela:{nombre:'José',tel:''},panama:{nombre:'Estefanía',tel:''}};
const wa=n=>`<a href="https://wa.me/${n.replace(/\D/g,'')}" style="font-size:27px">${n}</a>`,bl=(a,b)=>`<div style="border-top:1.5px solid;padding:14px 0 24px"><h3>${a}</h3><p>${b}</p></div>`;
pg(f('r-bolsitas',0,0,1080,640,'50% 78%')+t(72,692,444,`<h1 style="font-size:104px">Cómo<br>pedir</h1><p style="font-size:21px;line-height:1.45;margin-top:40px;width:400px">Prueba primero en un pedacito de piel. Si estás embarazada, lactando o en tratamiento, consulta con tu médico.</p>`)+t(564,692,444,`${bl('En Estados Unidos','<a href="https://shopsano.co">shopsano.co</a><br><a href="https://www.instagram.com/sano.nontoxic/">@sano.nontoxic en Instagram</a>')}${bl('En Venezuela',`Te atiende mi papá, ${CT.venezuela.nombre}, por WhatsApp.<br>${wa(CT.venezuela.tel)}<span style="font-size:21px;line-height:1.4;display:block;margin-top:8px">Se suman $7 por producto, más el envío por MRW a tu ciudad.</span>`)}${bl('En Panamá',`Te atiende mi hermana, ${CT.panama.nombre}, por WhatsApp.<br>${wa(CT.panama.tel)}`)}`)+`<img class="a" style="left:72px;bottom:72px;height:104px" src="${lg('logo-completo-cafe')}">`,'#F9F2E4','#3D3226',0);
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1398}});await p.setContent(`<!doctype html><html lang="es"><title>Catálogo Sano 2027</title><style>${css()}</style>${P.join('')}</html>`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
await p.pdf({path:path.join(R,'catalogo/catalogo-sano-2027.pdf'),width:'1080px',height:'1398px',printBackground:true});
const v=process.argv[2];if(v){fs.mkdirSync(v,{recursive:true});const s=await p.$$('.p');for(let i=0;i<s.length;i++)await s[i].screenshot({path:path.join(v,String(i+1).padStart(2,'0')+'.jpg'),type:'jpeg',quality:90})}await br.close()})();
