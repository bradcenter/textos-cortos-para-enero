// "9 cosas que hago a mano en vez de comprarlas". Uso: node nueve-cosas/fuente/exportar.js
const {chromium}=require('playwright'),path=require('path'),C=require('./comun.js');
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1350}}),P=[C.portada(1350),...C.L.map((_,i)=>C.lam(i,1350)),C.fin(1350)];
for(let i=0;i<P.length;i++){await p.setContent(C.css(1350)+P[i]);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,`../lamina-${i+1}.png`)})}await br.close()})();
