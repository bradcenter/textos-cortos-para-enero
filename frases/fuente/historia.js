// Frases de la historia, centradas y con foto. PNG 1080x1350. Uso: node frases/fuente/historia.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const src=path.join(__dirname,'../../carrusel-enero/fuente'),b64=f=>fs.readFileSync(f).toString('base64'),s=f=>b64(path.join(src,f));
const C={crema:['#F9F2E4','#5B4C3C'],rosa:['#C6A291','#3d3226'],oliva:['#4A4B39','#F9F2E4'],beige:['#DACFBA','#5B4C3C'],cafe:['#5B4C3C','#F9F2E4'],navy:['#32425B','#F9F2E4']};
// [color o 'foto' (pagina completa), frase, remate, archivo, ancho del archivo, recorte x, y, ancho]
const H=[
['cafe','Maternar y crear.','Las dos cosas me hacen yo.','ori-abajo',1659,230,640,1150],
['crema','Lo hago con mis manos','y con todo mi corazón.','golden-hour',1449,30,560,1340],
['oliva','Mi piel me enseñó','a escucharme.','lavanda',1659,90,200,1300],
['rosa','Hija, si un día lees esto:','eres mi mayor orgullo.','abrazo',2212,260,40,980],
['navy','Esto lo construí yo.','Con mi hija al lado.','ori-portatil',1659,300,200,1250],
['beige','Me cuidaba como quien corrige un error.','Hoy me cuido como a alguien que quiero.','ori-crema',2353,630,0,1130],
['cafe','Cada pedido lleva','un pedacito de mi casa.','bolsitas',1449,0,60,1449],
['crema','Amo lo que hago','y amo por quién lo hago.','soul-hojas',1449,262,700,1000],
['oliva','Estoy orgullosa','de la mujer que mi hija ve.','ori-lado',1659,320,600,1100],
['rosa','Hecho a mano.','Hecho con paciencia.','harvest-bolsa',1449,100,780,1349],
['beige','El secreto de mi crema:','la hago feliz.','crema-batida',1659,100,150,1500],
['cafe','No buscaba hacer jabones.','Buscaba sanar.','harvest-arbol',1449,130,800,1200]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});
for(let i=0;i<H.length;i++){const[c,t,r,f,W,x,y,w]=H[i],full=c=='foto',[bg,ink]=full?['#3d3226','#F9F2E4']:C[c],dark=ink=='#F9F2E4';
const fw=full?1080:560,k=fw/w,img=`<img src="data:image/jpeg;base64,${b64(path.join(__dirname,'fotos',f+'.jpg'))}" style="position:absolute;width:${W*k}px;left:${-x*k}px;top:${-y*k}px">`;
await p.setContent(`<meta charset=utf-8><style>@font-face{font-family:C;src:url(data:font/woff2;base64,${s('cormorant-garamond-latin-500-normal.woff2')})}@font-face{font-family:C;font-style:italic;src:url(data:font/woff2;base64,${s('cormorant-garamond-latin-500-italic.woff2')})}
body{margin:0;width:1080px;height:1350px;background:${bg};color:${ink};overflow:hidden;position:relative}
.f{position:absolute;overflow:hidden;${full?'inset:0':'left:260px;top:76px;width:560px;height:660px;border-radius:280px 280px 0 0'}}
.v{position:absolute;inset:0;background:linear-gradient(rgba(45,34,24,.82),rgba(45,34,24,.66) 38%,rgba(45,34,24,0) 58%)}
.t{position:absolute;left:80px;width:920px;top:${full?70:762}px;height:${full?470:400}px;display:flex;align-items:center;justify-content:center}
h1{margin:0;font:500 100px/1.04 C;letter-spacing:-.015em;text-align:center}h1 span,h1 em{display:block;text-wrap:balance}
.l{position:absolute;left:485px;top:1182px;width:110px;height:119px;background:url(data:image/png;base64,${s(dark?'logo-crema.png':'logo-cafe.png')}) center/contain no-repeat}</style>
<div class=f>${img}</div>${full?'<div class=v></div>':'<div class=l></div>'}<div class=t><h1><span>${t}</span><em>${r}</em></h1></div>`);
await p.evaluate(async m=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));const h=document.querySelector('h1');for(let z=116;z>50;z-=2){h.style.fontSize=z+'px';if(h.offsetHeight<=m&&h.scrollWidth<=920)break}},full?460:350);
await p.screenshot({path:path.join(__dirname,`../historia-${String(i+1).padStart(2,'0')}.png`)})}await b.close()})();
