// Carrusel de frases con letra gruesa y tres frases sobre foto, PNG 1080x1350. Uso: node frases-honestas/fuente/exportar.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const src=path.join(__dirname,'../../carrusel-enero/fuente'),b64=f=>fs.readFileSync(f).toString('base64'),s=f=>b64(path.join(src,f));
const fotos=[path.join(__dirname,'../../frases/fuente/fotos'),path.join(__dirname,'../../carrusel-me-elegi/fuente/fotos')];
const foto=f=>b64(fotos.map(d=>path.join(d,f+'.jpg')).find(fs.existsSync));
const O=['#4A4B39','#F9F2E4'],K=['#F9F2E4','#4A4B39'],R=['#C6A291','#3d3226'],B=['#5B4C3C','#F9F2E4'];
// [archivo, colores, texto (| = salto), tamano, alineacion]
const T=[
['lamina-1',O,'cosas que quiero|que mi hija lea|cuando abra|mi Instagram',100,'center'],
['lamina-2',K,'Todo esto|lo hice contigo|al lado.',128,'left'],
['lamina-3',O,'Trabajar en algo|que amas también|es una forma|de ser feliz.',112,'left'],
['lamina-4',R,'Tus manos|pueden crear|lo que|tú imagines.',134,'left'],
['lamina-5',O,'Ser tu mamá|no me quitó|sueños.|Me dio más.',130,'left'],
['lamina-6',K,'Háblate|siempre|con cariño.|Te lo mereces.',124,'left'],
['lamina-7',B,'Estoy orgullosa|de lo que hago.|Y mucho más|de ti.',118,'left'],
['lamina-8',O,'Te amo.|Mamá.',150,'center']];
// [archivo, foto, ancho del archivo, recorte x, y, ancho, texto, tamano, arriba]
const F=[
['foto-1','ori-lado',1659,0,0,1659,'HAGO|LO QUE|AMO',170,45],
['foto-2','ori-panuelo',1659,0,138,1659,'ORGULLOSA|DE LO QUE|HAGO CON|MIS MANOS',122,690],
['foto-3','soul-hojas',1449,0,150,1449,'trátate|bonito',170,220]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});
const css=`<meta charset=utf-8><style>@font-face{font-family:I;src:url(data:font/woff2;base64,${s('inter-latin-800-normal.woff2')})}
body{margin:0;width:1080px;height:1350px;overflow:hidden;position:relative}h1{margin:0;font-family:I;font-weight:800;line-height:1.02;letter-spacing:-.055em;white-space:nowrap}
.l{position:absolute;left:485px;top:1190px;width:110px;height:119px;background:center/contain no-repeat}</style>`;
const logo=c=>`<div class=l style="background-image:url(data:image/png;base64,${s(c+'.png')})"></div>`;
const shot=async(n,h)=>{await p.setContent(css+h);const w=await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));const r=document.createRange();r.selectNodeContents(document.querySelector('h1'));return Math.round(r.getBoundingClientRect().width)});console.log(n,w);await p.screenshot({path:path.join(__dirname,`../${n}.png`)})};
for(const[n,[bg,ink],t,z,a]of T)await shot(n,`<style>body{background:${bg};color:${ink}}</style><div style="position:absolute;left:90px;right:90px;top:60px;height:1100px;display:flex;align-items:center;justify-content:${a=='left'?'flex-start':'center'}"><h1 style="font-size:${z}px;text-align:${a}">${t.replace(/\|/g,'<br>')}</h1></div>${logo(ink=='#F9F2E4'?'logo-crema':'logo-cafe')}`);
for(const[n,f,W,x,y,w,t,z,top]of F){const k=1080/w;await shot(n,`<style>body{background:#2d2218;color:#F9F2E4}</style><img src="data:image/jpeg;base64,${foto(f)}" style="position:absolute;width:${W*k}px;left:${-x*k}px;top:${-y*k}px;filter:brightness(.7) saturate(.85)"><h1 style="position:absolute;left:0;width:1080px;top:${top}px;font-size:${z}px;text-align:center">${t.replace(/\|/g,'<br>')}</h1>${n!='foto-2'?'':logo('logo-crema')}`)}
await b.close()})();
