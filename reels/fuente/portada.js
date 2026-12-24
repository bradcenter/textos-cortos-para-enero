// Portada 1080x1920 para un reel. Uso: node reels/fuente/portada.js <cuadro.png> <salida.png> "linea 1|linea 2"
// En la cuadricula Instagram recorta el centro (3:4): todo lo importante va entre y=260 y y=1660
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'../../');
const [,,foto,out,txt]=process.argv,b=(f,m)=>`data:${m};base64,`+fs.readFileSync(f).toString('base64');
const [a,c]=txt.split('|');
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});
await p.setContent(`<meta charset=utf-8><style>@font-face{font-family:C;font-weight:700;src:url(${b(R+'carrusel-enero/fuente/cormorant-garamond-latin-700-normal.woff2','font/woff2')})}@font-face{font-family:A;src:url(${b(R+'postal-navidad/fuente/allura-latin-400-normal.woff2','font/woff2')})}
body{margin:0;width:1080px;height:1920px;position:relative;overflow:hidden;background:url(${b(foto,'image/png')}) center/cover;color:#F9F2E4;text-align:center}
.s{position:absolute;inset:0;background:linear-gradient(180deg,transparent 48%,rgba(45,36,27,.62) 66%,rgba(45,36,27,.86) 84%)}
.t{position:absolute;left:60px;right:60px;top:1010px}.a{font:700 126px/1 C}.c{font:400 205px/1.05 A;margin-top:4px}img{position:absolute;left:50%;transform:translateX(-50%);top:1568px;height:70px}</style>
<div class=s></div><div class=t><div class=a>${a}</div><div class=c>${c}</div></div><img src="${b(R+'marca/sano-crema.png','image/png')}">`);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.screenshot({path:out});await br.close()})();
