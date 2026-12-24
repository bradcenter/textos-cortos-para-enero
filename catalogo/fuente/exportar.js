// Catalogo Sano en PDF (proporcion carta). Uso: node catalogo/fuente/exportar.js [carpeta para vistas previas]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.join(D,'../..'),b=(f,m)=>`data:${m};base64,`+fs.readFileSync(f).toString('base64');
const fo=n=>b(path.join(D,'fotos',n+'.jpg'),'image/jpeg'),lg=n=>b(path.join(R,'marca',n+'.png'),'image/png');
const ff=(n,f,w,s='normal')=>`@font-face{font-family:${n};font-weight:${w};font-style:${s};src:url(${b(path.join(R,f),'font/woff2')})}`;
const css=ff('C','carrusel-enero/fuente/cormorant-garamond-latin-500-normal.woff2',500)+ff('C','carrusel-enero/fuente/cormorant-garamond-latin-500-italic.woff2',500,'italic')+ff('C','carrusel-enero/fuente/cormorant-garamond-latin-700-normal.woff2',700)+ff('J','postal-navidad/fuente/jost-latin-400-normal.woff2',400)+`
@page{size:1080px 1398px;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{background:#F9F2E4;color:#4A3A2D;font:400 26px/1.5 J}
.p{position:relative;width:1080px;height:1398px;overflow:hidden;background:#F9F2E4;break-after:page}.p:last-child{break-after:auto}
.a{position:absolute}.f{position:absolute;background-size:cover;background-position:center}
h1{font:500 104px/.98 C;letter-spacing:-1px}h2{font:500 50px/1.05 C}h3{font:500 44px/1.1 C}.i{font:italic 500 36px/1.32 C;color:#6D5741}
.pr{font:500 38px/1 C;color:#876D53}.s{font-size:24px;line-height:1.5;color:#5B4C3C}.n{font-size:20px;color:#876D53}
.fo{position:absolute;left:80px;right:80px;bottom:48px;display:flex;justify-content:space-between;font-size:20px;color:#876D53}
a{color:inherit;text-decoration:none}.li{display:flex;align-items:baseline;gap:16px;padding:13px 0;border-bottom:1px solid #DACFBA}.li b{font:500 34px/1.1 C}.li span{flex:1;font-size:21px;color:#876D53}.li i{font:500 32px/1 C;font-style:normal}`;
let N=0;const P=[];
const pg=(h,o={})=>{N++;P.push(`<section class="p" id="p${N}" style="${o.bg?'background:'+o.bg:''}">${h}${o.lim?'':`<div class="fo" style="${o.c?'color:'+o.c:''}"><span>${o.t||''}</span><span>${N}</span></div>`}</section>`)};
const f=(n,x,y,w,h,pos='50% 50%',z='')=>`<div class="f" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background-image:url(${fo(n)});background-position:${pos};${z}"></div>`;
const t=(x,y,w,h,z='')=>`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;${z}">${h}</div>`;
const pd=(n,d,p,m='')=>`<h2>${n}</h2>${m?`<div class="n" style="margin-top:6px">${m}</div>`:''}<p class="s" style="margin-top:12px">${d}</p><div class="pr" style="margin-top:18px">${p}</div>`;
// 1 portada
pg(f('ori-crema',0,0,1080,1010,'52% 50%')+t(80,1078,560,`<h1>Catálogo<br>2027</h1>`)+`<img class="a" style="right:80px;top:1082px;height:196px" src="${lg('logo-completo-cafe')}">`,{lim:1});
// 2 carta
pg(f('ori-panuelo',80,80,440,587,'50% 50%')+t(580,76,420,`<h1 style="font-size:84px">Hola,<br>soy Ori</h1><p class="i" style="margin-top:30px">Mamá, venezolana y la que hace cada jabón y cada crema con sus manos.</p>`)
+t(80,730,440,`<p>Sano empezó por los míos. Mi sobrina tenía la piel muy sensible y ninguna crema le funcionaba.</p><p style="margin-top:24px">Le preparé una con los mismos ingredientes que usaría con mi hija. A los pocos días mi hermana me llamó feliz, y ahí entendí que podía llegar a más familias.</p>`,'font-size:31px')
+t(580,730,420,`<p>Trabajo en lotes pequeños, en Cincinnati, Ohio, con ingredientes que puedes leer y entender.</p><p style="margin-top:24px">Escoge con calma. Si dudas entre dos, escríbeme y te ayudo.</p><p class="i" style="margin-top:40px;font-size:54px">Con amor, Ori</p>`,'font-size:31px'),{t:'Sano'});
// 3 indice
const idx=[['Jabones',4],['Cara',6],['Cuerpo',7],['Para cuidar',9],['Desodorante',10],['Cabello',11],['Color y vela',12],['Rituales y regalos',13],['Lista de precios',14],['Cómo pedir',15]];
pg(f('crema-batida',0,0,470,1398,'45% 50%')+t(550,150,450,`<h1 style="font-size:88px">Qué hay<br>aquí</h1><div style="margin-top:56px">${idx.map(([a,n])=>`<a href="#p${n}" class="li" style="padding:15px 0"><b style="flex:1">${a}</b><i style="color:#876D53">${n}</i></a>`).join('')}</div>`),{lim:1});
// 4-5 jabones
const j=(im,x,y,h,pos,n,d)=>f(im,x,y,440,h,pos)+t(x,y+h+18,440,`<h3>${n}</h3><p class="s" style="margin-top:4px">${d}</p>`);
pg(t(80,74,640,`<h1>Jabones</h1>`)+t(620,92,380,`<p class="s" style="text-align:right">Cada uno $6.99<br>Hechos con aceites orgánicos</p>`)
+j('t32-0',80,206,390,'50% 56%','Lavender Peace','Lavanda y consuelda. Suave, para piel seca o sensible.')+j('t31-0',560,206,390,'50% 60%','Pure Root','Sin aroma ni aceites esenciales. El más sencillo de todos.')
+j('t22-0',80,756,390,'50% 54%','Luna Sage','Carbón, ciprés, lavanda y mandarina.')+j('t27-0',560,756,390,'50% 56%','Dark Root','Carbón, cacao y llantén, con naranja y bergamota.'),{t:'Jabones'});
pg(j('t10-0',80,80,440,'50% 68%','Cozy Forest','Semillas de amapola y limón. Exfolia suavecito.')+j('t06-0',560,80,440,'50% 78%','Turmeric Glow','Cúrcuma, vitamina C y carbón. Sin fragancia.')
+j('harvest-mano',80,690,440,'50% 44%','Harvest Hearth','Calabaza de verdad, clavo y bergamota. De temporada.')
+`<div class="a" style="left:560px;top:690px;width:440px;height:440px;background:#83846E;color:#F9F2E4;padding:44px"><h1 style="font-size:92px">Cool<br>Mint</h1><p style="margin-top:36px">Menta pura y un fresquito de mentol que despierta. Para piel normal o grasa.</p></div>`+t(560,1148,440,`<p class="s">No lo recomiendo para bebés ni para piel muy sensible.</p>`),{t:'Jabones, $6.99 cada uno'});
// 6 cara
pg(f('soul-hojas',0,0,620,860,'50% 52%')+t(690,74,330,`<h1>Cara</h1>`)+t(690,560,310,pd('Soul Morning','Crema con café recién molido, tallow y jojoba. La de la mañana.','$29.99'))
+f('t34-0',80,920,220,340,'50% 78%')+t(324,914,220,pd('Sano Glow','Sérum de jojoba, argán, marula y rosa mosqueta.','$29.99'))+f('t12-0',560,920,220,340,'50% 78%')+t(804,914,210,pd('Dream Rose','Bálsamo de noche con bakuchiol.','$37.99','2 oz')),{t:'Cara'});
// 7-8 cuerpo
pg(t(80,74,600,`<h1>Cuerpo</h1>`)+f('lavanda',80,226,600,780,'50% 45%')+t(740,226,260,pd('Lavender Soul','Tallow, karité y lavanda seca. Para cara, manos y donde la piel lo pida.','$24.99'))
+f('t35-0',600,800,400,430,'50% 72%','outline:18px solid #F9F2E4')+t(80,1050,470,pd('Soft Root','La misma nutrición, sin ningún aroma. Para bebés, para ti y para la piel que se queja de todo.','$24.99')),{t:'Cuerpo'});
pg(f('t02-1',0,0,1080,620,'50% 40%')+f('t02-0',80,480,400,530,'0% 78%','outline:18px solid #F9F2E4;background-size:112%')+t(80,1034,420,pd('Golden Hour','Calabaza, naranja dulce, clavo y vainilla.','$36.99','8 oz'))
+f('t16-1',580,690,420,320,'50% 74%')+t(580,1034,420,pd('Vanilla Dreams','Mantequilla corporal con cacao, vainilla y canela.','$39.99','8 oz')),{t:'Cuerpo'});
// 9 cuidar
const ro=(im,y,pos,n,d,p,m,l)=>f(im,l?80:560,y,440,330,pos)+t(l?570:80,y+24,430,pd(n,d,p,m));
pg(t(80,74,900,`<h1 style="font-size:92px">Para cuidar</h1>`)+ro('t26-1',206,'50% 60%','Rash Calm','Caléndula, karité y zinc. La hice pensando en mi hija y en mi sobrina.','$27.99','',1)+ro('t14-0',566,'50% 60%','Rescue Balm','Árnica, karité y ricino. Para tener siempre a mano.','$26.00','2 oz',0)+ro('t11-0',926,'50% 60%','Deep Breath','Mentol, eucalipto y lavanda. Para hombros cansados y noches largas.','$19.99','2 oz',1),{t:'Para cuidar'});
// 10 desodorante
pg(f('all-day',0,-90,1080,1488,'50% 60%')+`<div class="a" style="inset:0;background:linear-gradient(#2a1c1699,#2a1c1600 45%,#2a1c1600 62%,#2a1c16e6 80%,#2a1c16)"></div>`+t(80,84,760,`<h1 style="font-size:136px;color:#F9F2E4">¡Adiós,<br>violín!</h1>`)
+t(80,1130,920,`<div style="display:flex;justify-content:space-between;align-items:flex-end;color:#F9F2E4"><div style="width:620px"><h2>All Day</h2><p style="margin-top:8px">Desodorante en crema, sin aroma y sin aluminio, con karité, coco y arcilla. Para piel sensible.</p></div><div class="pr" style="color:#F9F2E4;font-size:54px">$11.99</div></div>`),{t:'Desodorante',c:'#F9F2E4'});
// 11 cabello
const fl=(im,x,n,d,pos)=>f(im,x,740,290,290,pos)+t(x,1046,290,`<h3 style="font-size:38px">${n}</h3><p class="s" style="font-size:22px;line-height:1.42;margin-top:4px">${d}</p>`);
pg(f('t15-1',80,80,440,590,'50% 78%')+t(580,74,420,`<h1>Cabello</h1>`)+t(580,226,420,pd('Moonlight Reset','Mascarilla de noche con camelia, mango y argán. Te la pones, duermes y te lavas en la mañana.','$35.99'))+t(580,524,420,`<h3 style="font-size:38px">Rosemary &amp; Nettle</h3><p class="s" style="font-size:22px;line-height:1.42">Aceite para el cabello, 2 fl oz. $35.00</p>`)
+fl('t23-0',80,'Herbal Flow','Lavanda, romero y geranio. El tranquilo.','50% 52%')+fl('t17-0',395,'Green Flow','Menta y romero. El fresco.','50% 58%')+fl('t13-0',710,'Detox Flow','Carbón y pino. Para raíz grasa.','60% 58%')
+t(80,1230,920,`<p>Shampoo sólido, <b class="pr" style="font-size:32px">$17.99</b> cada uno. Los tres juntos, <b class="pr" style="font-size:32px">$47.99</b>.</p>`),{t:'Cabello'});
// 12 color y vela
pg(f('t18-1',0,0,1080,600,'50% 60%')+t(80,650,400,pd('Terra Duo','Dos tonos con pigmentos botánicos y minerales: un bronce tibio y un rosa terracota.','$34.99'))+f('t07-1',560,520,440,660,'50% 70%','outline:18px solid #F9F2E4')
+t(80,1000,400,pd('Rootlight','Vela de soya orgánica, karité y lavanda pura.','$26.99','4 oz')),{t:'Color y vela'});
// 13 rituales
const rt=(im,x,y,n,d,p,pos)=>f(im,x,y,290,340,pos)+t(x,y+356,290,`<h3 style="font-size:36px">${n}</h3><p class="s" style="font-size:21px;line-height:1.4;margin-top:4px">${d}</p><div class="pr" style="font-size:32px;margin-top:10px">${p}</div>`);
pg(t(80,74,920,`<h1 style="font-size:92px">Rituales y regalos</h1>`)+rt('t33-1',80,200,'Ritual Sano','Sano Glow y Lavender Soul.','$49.99','50% 68%')+rt('t30-1',395,200,'Ritual Completo','Lavender Peace, Lavender Soul y Sano Glow.','$54.99','50% 76%')+rt('t29-1',710,200,'Completo sin aroma','Pure Root, Soft Root y Sano Glow.','$54.99','50% 76%')
+rt('t19-1',80,744,'Mini Trio','Lavender Soul, Soul Morning y Soft Root de viaje.','$35.99','50% 74%')+rt('t25-1',395,744,'Baby Bundle','Rash Calm, Pure Root y Soft Root.','$54.99','50% 72%')
+`<div class="a" style="left:710px;top:744px;width:290px;height:340px;background:#C6A291;display:flex;align-items:center;justify-content:center"><img style="width:200px" src="${lg('sano-crema')}"></div>`+t(710,1100,290,`<h3 style="font-size:36px">Gift card</h3><p class="s" style="font-size:21px;line-height:1.4;margin-top:4px">Digital, llega por email.</p><div class="pr" style="font-size:32px;margin-top:10px">$25, $50 o $100</div>`),{t:'Rituales y regalos'});
// 14 precios
const L=(h,a)=>`<h3 style="margin:26px 0 6px;color:#876D53;font-style:italic">${h}</h3>`+a.map(([n,p])=>`<div style="display:flex;justify-content:space-between;border-bottom:1px solid #DACFBA;padding:5px 0;font-size:23px"><span>${n}</span><span>${p}</span></div>`).join('');
pg(t(80,74,920,`<h1 style="font-size:92px">Lista de precios</h1>`)
+t(80,176,430,L('Jabones, $6.99',[['Lavender Peace','4 oz'],['Pure Root','4 oz'],['Luna Sage','4 oz'],['Dark Root','4 oz'],['Cozy Forest','4 oz'],['Turmeric Glow','4 oz'],['Harvest Hearth','4 oz'],['Cool Mint','4 oz']])+L('Cara',[['Soul Morning','$29.99'],['Sano Glow','$29.99'],['Dream Rose','$37.99']])+L('Cuerpo',[['Lavender Soul','$24.99'],['Soft Root','$24.99'],['Golden Hour','$36.99'],['Vanilla Dreams','$39.99'],['All Day, desodorante','$11.99']]))
+t(570,176,430,L('Para cuidar',[['Rash Calm','$27.99'],['Rescue Balm','$26.00'],['Deep Breath','$19.99']])+L('Cabello',[['Shampoo sólido, c/u','$17.99'],['Los tres shampoos','$47.99'],['Moonlight Reset','$35.99'],['Rosemary & Nettle','$35.00']])+L('Color y vela',[['Terra Duo','$34.99'],['Rootlight','$26.99']])+L('Rituales y regalos',[['Ritual Sano','$49.99'],['Ritual Completo','$54.99'],['Completo sin aroma','$54.99'],['Mini Trio','$35.99'],['Baby Bundle','$54.99'],['Gift card','$25 a $100']]))
+t(80,1226,920,`<p class="n">Precios en dólares, diciembre de 2026. Agotados por ahora: Clay Balance, Golden Hearth, Spring Hearth y Rosemary Root.</p>`),{t:'Lista de precios'});
// 15 pedir
pg(f('bolsitas',0,0,500,1398,'50% 40%')+t(570,150,440,`<h1 style="font-size:92px">Cómo<br>pedir</h1><h3 style="margin-top:56px">En la tienda</h3><a href="https://shopsano.co" style="text-decoration:underline">shopsano.co</a><h3 style="margin-top:36px">Por mensaje</h3><a href="https://www.instagram.com/sano.nontoxic/" style="text-decoration:underline">@sano.nontoxic</a> en Instagram<h3 style="margin-top:36px">Envíos a Venezuela</h3><p>Van por MRW. Al precio de cada producto se le suman $7, más el envío a tu ciudad. Escríbeme y te lo cotizo.</p><p class="n" style="margin-top:40px;line-height:1.45">Prueba primero en un pedacito de piel. Si estás embarazada, lactando o en tratamiento, consulta con tu médico.</p>`)+`<img class="a" style="left:570px;bottom:110px;width:290px" src="${lg('mantra-cafe')}">`,{lim:1});
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1398}});await p.setContent(`<!doctype html><html lang="es"><title>Catálogo Sano 2027</title><style>${css}</style>${P.join('')}</html>`);await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:path.join(R,'catalogo/catalogo-sano-2027.pdf'),width:'1080px',height:'1398px',printBackground:true});
const v=process.argv[2];if(v){fs.mkdirSync(v,{recursive:true});const s=await p.$$('.p');for(let i=0;i<s.length;i++)await s[i].screenshot({path:path.join(v,String(i+1).padStart(2,'0')+'.jpg'),type:'jpeg',quality:90})}await br.close()})();
