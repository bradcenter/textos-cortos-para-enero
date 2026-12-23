// Carrusel "Que cancion de Rawayana es tu Sano", PNG 1080x1350. Uso: node rawayana/fuente/exportar.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const src=path.join(__dirname,'../../carrusel-enero/fuente'),b64=f=>fs.readFileSync(f).toString('base64'),s=f=>b64(path.join(src,f));
const CR='#F9F2E4',OS='#3d2218';
// [fondo, tinta, foto, desplazamiento, producto, cancion, lineas]
const L=[
['#D9A33A',OS,'all-day',-960,'ALL DAY · DESODORANTE','Como de Sol a Sol',['Te acompaña todo el día.','Sin aluminio y sin bicarbonato.','Sin olor: el perfume lo pones tú.','Se apunta al after del after.']],
['#B5452C',CR,'spring-hearth',-540,'SPRING HEARTH · JABÓN','Binikini',['Miel, avena y karité.','Energía de playa un lunes.','Canta contigo en la ducha.','Llega y sube el ánimo.']],
['#4A4B39',CR,'soft-root',-440,'SOFT ROOT · CREMA','Dame un Break',['Multiusos, como tú.','Sin olor y sin drama.','Cinco minuticos para ti.','La que siempre resuelve.']],
['#C6A291',OS,'lavender-peace',-540,'LAVENDER PEACE · JABÓN','Feriado',['Lavanda y cero apuro.','Hoy no se contestan mensajes.','Ducha larga y pijama limpia.','Modo casa activado.']],
['#5B4C3C',CR,'productos',-200,'VANILLA DREAMS · CREMA','Por Ti',['La que regalas con cariño.','Un abrazo en frasco.','Para compartir con tu gente.','Hecha a mano, con amor.']]];
const pl=c=>`<svg width=920 height=170 viewBox="0 0 920 170" fill=none stroke=${c} stroke-width=4 stroke-linecap=round stroke-linejoin=round><path d="M2 14H918" opacity=.45 /><path d="M2 14H330"/><circle cx=330 cy=14 r=11 fill=${c} /><circle cx=460 cy=108 r=50 /><path d="M446 84L484 108L446 132Z" fill=${c} /><path d="M330 86L300 108L330 130ZM296 86V130M590 86L620 108L590 130ZM624 86V130" fill=${c} /><path d="M838 128C800 102 806 78 824 78C834 78 838 88 838 92C838 88 842 78 852 78C870 78 876 102 838 128Z"/><path d="M50 92H92L82 82M92 124H50L60 134"/></svg>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});
const css=`<meta charset=utf-8><style>@font-face{font-family:I;src:url(data:font/woff2;base64,${s('inter-latin-800-normal.woff2')})}body{margin:0;width:1080px;height:1350px;overflow:hidden;position:relative;font-family:I,"Noto Color Emoji"}h1{margin:0;letter-spacing:-.05em;white-space:nowrap}.a{position:absolute}</style>`;
const logo=(c,x,y)=>`<div class=a style="left:${x}px;top:${y}px;width:110px;height:119px;background:url(data:image/png;base64,${s(c==CR?'logo-crema.png':'logo-cafe.png')}) center/contain no-repeat"></div>`;
const shot=async(h,n)=>{await p.setContent(css+h);await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))});await p.screenshot({path:path.join(__dirname,`../lamina-${n}.png`)})};
const sol=(bg,sun,t,z,e)=>`<style>body{background:${bg}}</style><svg class=a width=1080 height=1350><circle cx=540 cy=600 r=490 fill=${sun} /><path d="M0 1040Q270 940 540 1040T1080 1040V1350H0Z" fill=#4A4B39 /><path d="M0 1130Q270 1040 540 1130T1080 1130V1350H0Z" fill=#3a3b2c /></svg><div class=a style="left:0;right:0;top:300px;text-align:center;color:${OS}"><h1 style="font-size:${z}px;line-height:1.02">${t}</h1><div style="font-size:92px;margin-top:26px;letter-spacing:.1em">${e}</div></div>${logo(CR,485,1190)}`;
await shot(sol('#B5452C','#E3B04A','¿Qué canción<br>de Rawayana<br>es tu Sano?',122,'🎶🇻🇪☀️'),1);
for(let i=0;i<L.length;i++){const[bg,c,f,y,pr,so,li]=L[i];
await shot(`<style>body{background:${bg};color:${c}}</style><div class=a style="left:0;top:0;width:1080px;height:650px;overflow:hidden"><img class=a style="left:0;top:${y}px;width:1080px" src="data:image/jpeg;base64,${b64(path.join(__dirname,f+'.jpg'))}"></div>
<div class=a style="left:80px;top:690px"><h1 style="font-size:88px;line-height:1">${so}</h1><div style="font-size:30px;margin-top:12px;opacity:.85">RAWAYANA</div></div><div class=a style="left:80px;top:850px">${pl(c)}</div>
<div class=a style="left:80px;top:1036px;font-size:30px;padding:10px 20px;border-radius:30px;background:${c};color:${bg}">${pr}</div>
<div class=a style="left:80px;top:1108px;font-size:35px;line-height:1.42;letter-spacing:-.02em">${li.map(x=>'· '+x).join('<br>')}</div>${logo(c,890,1190)}`,i+2)}
await shot(sol('#C6A291','#E3B04A','¿Y tú?<br>¿Cuál suena<br>en tu ducha?',128,'🚿🎶'),7);await b.close()})();
