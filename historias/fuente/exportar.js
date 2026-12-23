// Stories 1080x1920 en secuencias de tres, con espacio libre para el sticker. Uso: node historias/fuente/exportar.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'../..'),src=path.join(R,'carrusel-enero/fuente'),b=f=>fs.readFileSync(f).toString('base64'),s=f=>b(path.join(src,f));
const foto=n=>`url(data:image/jpeg;base64,${b(path.join(R,'carruseles-estilos/fuente/fotos',n+'.jpg'))})`;
const CR='#F9F2E4',OL='#4A4B39',RO='#C6A291',CA='#5B4C3C',BE='#DACFBA',OS='#3d2218';
const css=`<meta charset=utf-8><style>@font-face{font-family:I;src:url(data:font/woff2;base64,${s('inter-latin-800-normal.woff2')})}@font-face{font-family:K;src:url(data:font/woff2;base64,${b(path.join(R,'carruseles-estilos/fuente/caveat-latin-700-normal.woff2'))})}*{box-sizing:border-box}body{margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;font-family:I,"Noto Color Emoji"}.a{position:absolute}h1{margin:0;font-weight:400;letter-spacing:-.045em;line-height:1.05}</style>`;
const logo=c=>`<div class=a style="left:490px;top:1480px;width:100px;height:108px;background:url(data:image/png;base64,${s(c==CR?'logo-crema.png':'logo-cafe.png')}) center/contain no-repeat"></div>`;
const tx=(t,z,y,c,f='I')=>`<h1 class=a style="left:80px;right:80px;top:${y}px;text-align:center;font-size:${z}px;color:${c};font-family:${f},'Noto Color Emoji'">${t}</h1>`;
// foto completa con texto abajo
const F=(f,t,sub='',pos='center')=>`<div class=a style="inset:0;background:${foto(f)} ${pos}/cover"></div><div class=a style="inset:0;background:linear-gradient(transparent 38%,rgba(28,15,10,.86) 78%)"></div><div class=a style="left:80px;right:80px;bottom:460px;text-align:center;color:${CR}"><h1 style="font-size:104px">${t}</h1><div style="font-size:48px;line-height:1.3;margin-top:28px;letter-spacing:-.02em">${sub}</div></div>${logo(CR)}`;
// color liso: pregunta arriba, espacio para el sticker abajo
const Q=(t,bg,c,z=128)=>`<style>body{background:${bg}}</style>${tx(t,z,330,c)}${logo(c)}`;
// polaroid y letra a mano, con espacio para el sticker
const P=(f,t,pos='center')=>`<style>body{background:${BE} radial-gradient(rgba(91,76,60,.16) 2px,transparent 2.5px) 0 0/34px 34px}</style><div class=a style="left:200px;top:270px;width:680px;background:#fff;padding:28px 28px 100px;transform:rotate(-3deg);box-shadow:0 14px 34px rgba(61,34,24,.28)"><div style="height:600px;background:${foto(f)} ${pos}/cover"></div></div>${tx(t,100,1070,CA,'K')}`;
// dos opciones
const D=(t,a,x)=>`<style>body{background:${CR}}</style>${tx(t,112,290,OS)}${[[a,80],[x,560]].map(([[f,n],l])=>`<div class=a style="left:${l}px;top:590px;width:440px"><div style="height:500px;border-radius:220px 220px 0 0;background:${foto(f)} center/cover"></div><div style="font-size:46px;text-align:center;margin-top:22px;color:${CA};letter-spacing:-.03em">${n}</div></div>`).join('')}${logo(OS)}`;
const T={
'1-nochebuena':[F('bolsitas','Feliz<br>Nochebuena 🎄','Hoy el corazón está en varios<br>países a la vez.'),Q('En mi mesa<br>no puede<br>faltar… 🫔',OL,CR,150),Q('¿A quién<br>tienes lejos<br>hoy? ❤️',RO,OS,150)],
'2-conoceme':[F('ori-frasco','Hola, soy Ori 🤎','Hago Sano con mis manos.','center 25%'),Q('Empecé<br>cuidando a<br>los míos.<br><br>Hoy cuido a<br>muchas<br>familias. 🥹',CR,OS,132),P('ori-panuelo','Pregúntame lo que quieras','center 20%')],
'3-detras-de-sano':[P('crema-batida','¿Qué estoy batiendo? 👀'),F('lavanda','Crema con<br>lavanda 💜','La decoro una por una.'),Q('¿Cuánto<br>te gusta<br>este olor? 💜',CA,CR,150)],
'4-mama-y-marca':[F('ori-lado','Maternando y creando.','Las dos cosas me hacen yo. ✨','center 40%'),Q('¿Tus hijos<br>también son<br>tu equipo de<br>trabajo? 😂',BE,OS,140),Q('¿Qué quieres<br>que tus hijos<br>recuerden<br>de ti? 🤎',OL,CR,136)],
'5-tu-sano':[D('¿Cuál eres<br>hoy?',['turmeric','Quiero brillar'],['lavender','Quiero calma']),D('¿Y para<br>tu piel?',['soul-hojas','Crema'],['sano-glow','Sérum']),Q('Cuéntame qué<br>necesita tu piel<br>y te digo<br>por dónde<br>empezar 🌿',RO,OS,120)]};
(async()=>{const br=await chromium.launch();await Promise.all(Object.entries(T).map(async([k,L])=>{const p=await br.newPage({viewport:{width:1080,height:1920}}),d=path.join(R,'historias',k);fs.mkdirSync(d,{recursive:true});for(let i=0;i<3;i++){await p.setContent(css+L[i]);await p.evaluate(()=>document.fonts.ready);if(await p.evaluate(()=>[...document.querySelectorAll('h1')].some(e=>e.scrollWidth>e.clientWidth+2)))console.log(k,i+1,'texto ancho');await p.screenshot({path:path.join(d,`story-${i+1}.png`)})}}));await br.close()})();
