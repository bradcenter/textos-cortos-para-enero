// Postal de Navidad para la comunidad, con el estilo de la postal impresa de Sano: post 1080x1350 y story 1080x1920. Uso: node postal-navidad/fuente/exportar.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'../..'),b=f=>fs.readFileSync(f).toString('base64'),l=f=>b(path.join(__dirname,f)),g=f=>b(path.join(R,'carrusel-enero/fuente',f));
const png=f=>`<img src="data:image/png;base64,${l(f+'.png')}"`,ff=(n,d,w=400,s='normal')=>`@font-face{font-family:${n};font-weight:${w};font-style:${s};src:url(data:font/woff2;base64,${d})}`;
const css=`<meta charset=utf-8><style>${ff('A',l('allura-latin-400-normal.woff2'))}${ff('J',l('jost-latin-400-normal.woff2'))}${ff('J',l('jost-latin-500-normal.woff2'),500)}${ff('C',g('cormorant-garamond-latin-700-normal.woff2'),700)}*{box-sizing:border-box}body{margin:0;overflow:hidden;position:relative}.a{position:absolute}.c{left:0;right:0;text-align:center}.m{font:500 24px J;letter-spacing:.2em;text-transform:uppercase}</style>`;
// Replica del frente impreso (672 px de ancho llevado a 1080): logo abajo a la izquierda y "Happy Holidays" a la derecha
const frente=(f,pos,fil,b)=>`<div class=a style="inset:0;background:url(data:image/jpeg;base64,${l(f+'.jpg')}) ${pos};filter:${fil}"></div>
<div class=a style="inset:0;background:radial-gradient(ellipse at 50% 45%,transparent 45%,rgba(24,13,6,.5)),linear-gradient(transparent 58%,rgba(30,16,8,.88) 90%)"></div>
<div class=a style="left:64px;bottom:${b}px">${png('sano-crema')} style="width:300px;display:block;margin-bottom:14px"><div style="font:500 21px/1.2 J;letter-spacing:.17em;text-transform:uppercase;color:#EDE5D6;white-space:nowrap">Clean beauty · Handmade</div></div>
<div class=a style="right:64px;bottom:${b-4}px;font:84px/1 A;color:#F3EEE4;white-space:nowrap">Happy Holidays</div>`;
const atras=(w,h,o)=>`<div class=a style="inset:0;background:#E8E0D1"></div><div class=a style="inset:44px;border:1.5px solid #B9AA90"></div>
<div class="a c" style="top:${o+112}px">${png('sano-cafe')} style="width:230px"></div>
<div class="a c" style="top:${o+262}px;font:700 104px/1 C;color:#3E3228;letter-spacing:-.01em">Gracias</div>
<div class="a c m" style="top:${o+392}px;color:#575345">a mi comunidad</div>
<div class=a style="left:${w/2-45}px;top:${o+468}px;width:90px;border-top:1.5px solid #A8967A"></div>
<div class="a c" style="top:${o+520}px;font:400 40px/1.55 J;color:#3E3228">Por abrirme la puerta de tu casa.<br>Por cada pedido, cada mensaje<br>y cada “me encantó”.<br><span style="display:block;height:34px"></span>Empecé cuidando a los míos,<br>y hoy los míos son muchos más.</div>
<div class="a c" style="top:${o+1010}px;font:108px/1.1 A;color:#5C4C3C">Con amor, Ori</div><div class="a c m" style="top:${o+1172}px;font-size:21px;color:#575345">Navidad 2026</div>`;
const NAV='brightness(.95) contrast(1.05) saturate(1.12) sepia(.2)';
const T=[['postal-1',1080,1350,frente('bolsita','50% 60%/cover',NAV,64)],['postal-2',1080,1350,atras(1080,1350,0)],['story-postal-1',1080,1920,frente('bolsita','50% 50%/cover',NAV,300)],['story-postal-2',1080,1920,atras(1080,1920,285)],
['opcion-productos',1080,1350,frente('productos','50% 40%/cover','brightness(.88) contrast(1.05) sepia(.12)',64)]];
(async()=>{const br=await chromium.launch(),p=await br.newPage();for(const [n,w,h,x] of T){await p.setViewportSize({width:w,height:h});await p.setContent(css+`<style>body{width:${w}px;height:${h}px}</style>`+x);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(R,'postal-navidad',n+'.png')})}await br.close()})();
