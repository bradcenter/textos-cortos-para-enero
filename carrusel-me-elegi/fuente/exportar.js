// Carrusel de contraste, 5 laminas PNG 1080x1350. Uso: node carrusel-me-elegi/fuente/exportar.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const src=path.join(__dirname,'../../carrusel-enero/fuente'),b64=f=>fs.readFileSync(f).toString('base64'),s=f=>b64(path.join(src,f));
// por mitad: [texto, foto, ancho del archivo, recorte x, y, ancho, altura del texto en %]
const L=[
[['Soy mamá','ori-portatil',1659,0,250,1659,82],['Y hago esto con mis manos','lavanda',1659,0,380,1659,55]],
[['Detrás de cada pedido','ori-panuelo',1659,0,150,1659,80],['Hay amor de verdad','bolsitas',1449,0,330,1449,66]],
[['Maternando y creando','ori-lado',1659,250,680,1300,80],['Todo al mismo tiempo','crema-batida',1659,0,700,1659,55]],
[['Con risas y con desorden','ori-mano',1659,150,660,1300,80],['Y siempre con orgullo','soul-hojas',1449,0,800,1449,86]],
[['Hija, si un día ves esto','ori-abajo',1659,200,720,1300,80],['Todo lo hago amándote','ori-crema',2353,30,60,2300,86]]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});
for(let i=0;i<L.length;i++){
const mitad=([t,f,W,x,y,w,h],j)=>{const k=1080/w;return `<div class=m style="top:${j*675}px"><img src="data:image/jpeg;base64,${b64(path.join(__dirname,'fotos',f+'.jpg'))}" style="width:${W*k}px;left:${-x*k}px;top:${-y*k}px"><div class=v></div><p style="top:${h}%">${t}</p></div>`};
await p.setContent(`<meta charset=utf-8><style>@font-face{font-family:C;src:url(data:font/woff2;base64,${s('cormorant-garamond-latin-700-normal.woff2')})}
body{margin:0;background:#2d2218}.m{position:absolute;left:0;width:1080px;height:675px;overflow:hidden}img{position:absolute;filter:brightness(.78) saturate(.72) sepia(.12)}
.v{position:absolute;inset:0;background:rgba(45,34,24,.24)}
p{position:absolute;left:0;width:1080px;margin:0;transform:translateY(-50%);text-align:center;font:700 58px/1 C;letter-spacing:.03em;text-transform:uppercase;color:#F9F2E4;text-shadow:0 2px 18px rgba(30,20,12,.85),0 0 4px rgba(30,20,12,.6)}
.r{position:absolute;top:674px;height:2px;width:420px;background:#F9F2E4}.l{position:absolute;left:485px;top:615px;width:110px;height:119px;background:url(data:image/png;base64,${s('logo-crema.png')}) center/contain no-repeat;filter:drop-shadow(0 0 10px rgba(30,20,12,.7))}</style>
${L[i].map(mitad).join('')}<div class=r style="left:40px"></div><div class=r style="right:40px"></div><div class=l></div>`);
await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));for(const e of document.querySelectorAll('p')){const r=document.createRange();r.selectNodeContents(e);let z=58;while(r.getBoundingClientRect().width>960&&z>40)e.style.fontSize=--z+'px'}});
await p.screenshot({path:path.join(__dirname,`../lamina-${i+1}.png`)})}await b.close()})();
