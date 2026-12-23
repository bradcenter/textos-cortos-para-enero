// Carrusel "Lo que hago con mis manos", PNG 1080x1350. Uso: node sano-para-tu-casa/fuente/exportar.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const src=path.join(__dirname,'../../carrusel-enero/fuente'),b64=f=>fs.readFileSync(f).toString('base64'),s=f=>b64(path.join(src,f));
const O=['#4A4B39','#F9F2E4'],K=['#F9F2E4','#4A4B39'],R=['#C6A291','#3d3226'],B=['#5B4C3C','#F9F2E4'];
// [colores o foto, texto (| = salto), emojis, tamano]
// [foto, desplazamiento, texto, emoji, tamano, logo]
const L=[
['manos',-60,'LO QUE HAGO|CON MIS MANOS','🙌🏼',118,1],
['lavender-soul',-420,'Lavender Soul','💜',124,1],
['soul-morning',-300,'Soul Morning','☀️',124,1],
['green-flow',-250,'Green Flow','🌿',124,0],
['golden-hour',-420,'Golden Hour','🍂',124,1],
['sano-glow',-140,'Sano Glow','✨',124,1],
['cierre',-330,'Lo hago para ti|como lo hago|para los míos.','❤️',112,1]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});
for(let i=0;i<L.length;i++){const[c,y,t,e,z,g]=L[i],foto=true,bg='#2d2218',ink='#F9F2E4',cen='center';
await p.setContent(`<meta charset=utf-8><style>@font-face{font-family:I;src:url(data:font/woff2;base64,${s('inter-latin-800-normal.woff2')})}
body{margin:0;width:1080px;height:1350px;overflow:hidden;position:relative;background:${bg};color:${ink}}h1{margin:0;font:800 ${z}px/1.04 I;letter-spacing:-.05em;white-space:nowrap;text-align:${cen}}.e{font:110px/1.2 "Noto Color Emoji";letter-spacing:.08em;margin-top:26px;text-align:${cen}}
.t{position:absolute;left:80px;right:80px;top:640px;height:${g?545:660}px;display:flex;align-items:flex-end;justify-content:${foto?'center':'flex-start'}}
.l{position:absolute;left:485px;top:1200px;width:110px;height:119px;background:url(data:image/png;base64,${s(ink=='#F9F2E4'?'logo-crema.png':'logo-cafe.png')}) center/contain no-repeat}</style>
${foto?`<img src="data:image/jpeg;base64,${b64(path.join(__dirname,c+'.jpg'))}" style="position:absolute;left:0;top:${y}px;width:1080px"><div style="position:absolute;inset:0;background:linear-gradient(transparent ${i==0||i==6?40:58}%,rgba(45,34,24,.8) ${i==0||i==6?66:80}%)"></div>`:''}
<div class=t><div><h1>${t.replace(/\|/g,'<br>')}</h1><div class=e>${e}</div></div></div>${g?'<div class=l></div>':''}`);
await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));const h=document.querySelector('h1'),r=document.createRange();r.selectNodeContents(h);let z=parseFloat(getComputedStyle(h).fontSize);while(r.getBoundingClientRect().width>920)h.style.fontSize=--z+'px'});
await p.screenshot({path:path.join(__dirname,`../lamina-${i+1}.png`)})}await b.close()})();
