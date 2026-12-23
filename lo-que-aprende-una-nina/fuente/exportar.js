// Carrusel "Lo que mi hija aprende mirándome", PNG 1080x1350. Uso: node lo-que-aprende-una-nina/fuente/exportar.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const src=path.join(__dirname,'../../carrusel-enero/fuente'),b64=f=>fs.readFileSync(f).toString('base64'),s=f=>b64(path.join(src,f));
const O=['#4A4B39','#F9F2E4'],K=['#F9F2E4','#4A4B39'],R=['#C6A291','#3d3226'],B=['#5B4C3C','#F9F2E4'];
// [colores o foto, texto (| = salto), emojis, tamano]
const L=[
['manos','LO QUE MI HIJA|APRENDE|MIRÁNDOME','👀🤎',118],
[K,'Si me ve crear|con mis manos,|aprende que|ella también|puede.','🙌🏼',118],
[R,'Si me ve|hablarme bonito,|aprende cómo|hablarse ella.','🪞',118],
[O,'Si me ve amar|lo que hago,|aprende que|el trabajo también|se disfruta.','🧼✨',112],
[B,'Y si me ve|orgullosa|de mí…','🌿',138],
['crema','aprende|a estar orgullosa|de ella.','❤️',118]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});
for(let i=0;i<L.length;i++){const[c,t,e,z]=L[i],foto=typeof c=='string',[bg,ink]=foto?['#2d2218','#F9F2E4']:c,cen=foto?'center':'left';
await p.setContent(`<meta charset=utf-8><style>@font-face{font-family:I;src:url(data:font/woff2;base64,${s('inter-latin-800-normal.woff2')})}
body{margin:0;width:1080px;height:1350px;overflow:hidden;position:relative;background:${bg};color:${ink}}h1{margin:0;font:800 ${z}px/1.04 I;letter-spacing:-.05em;white-space:nowrap;text-align:${cen}}.e{font:110px/1.2 "Noto Color Emoji";letter-spacing:.08em;margin-top:26px;text-align:${cen}}
.t{position:absolute;left:80px;right:80px;${i==0?'top:640px;height:530px':'top:60px;height:1100px'};display:flex;align-items:center;justify-content:${foto?'center':'flex-start'}}
.l{position:absolute;left:485px;top:1200px;width:110px;height:119px;background:url(data:image/png;base64,${s(ink=='#F9F2E4'?'logo-crema.png':'logo-cafe.png')}) center/contain no-repeat}</style>
${foto?`<img src="data:image/jpeg;base64,${b64(path.join(__dirname,c+'.jpg'))}" style="position:absolute;left:0;top:${i==0?-60:-330}px;width:1080px"><div style="position:absolute;inset:0;background:${i==0?'linear-gradient(transparent 32%,rgba(45,34,24,.78) 60%)':'rgba(45,34,24,.6)'}"></div>`:''}
<div class=t><div><h1>${t.replace(/\|/g,'<br>')}</h1><div class=e>${e}</div></div></div><div class=l></div>`);
await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));const h=document.querySelector('h1'),r=document.createRange();r.selectNodeContents(h);let z=parseFloat(getComputedStyle(h).fontSize);while(r.getBoundingClientRect().width>920)h.style.fontSize=--z+'px'});
await p.screenshot({path:path.join(__dirname,`../lamina-${i+1}.png`)})}await b.close()})();
