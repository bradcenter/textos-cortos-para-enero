// Carrusel del cumpleanos de Ori: fotos reales y recientes, letra a mano y dibujos finos. Uso: node carrusel-cumple/fuente/exportar.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const l=f=>fs.readFileSync(path.join(__dirname,/jpg$/.test(f)?'':'../../postal-navidad/fuente',f)).toString('base64'),K='#FBF3E6';
const css=`<meta charset=utf-8><style>@font-face{font-family:A;src:url(data:font/woff2;base64,${l('allura-latin-400-normal.woff2')})}body{margin:0;overflow:hidden}svg{display:block}</style>`;
const P=(d,w=3)=>`<path d="${d}" fill=none stroke="${K}" stroke-width=${w} stroke-linecap=round stroke-linejoin=round />`;
const pt=(x,y,r=4)=>`<circle cx=${x} cy=${y} r=${r} fill="${K}"/>`;
const est=(x,y,r)=>P(`M${x} ${y-r}Q${x+r*.1} ${y-r*.1} ${x+r*.7} ${y}Q${x+r*.1} ${y+r*.1} ${x} ${y+r}Q${x-r*.1} ${y+r*.1} ${x-r*.7} ${y}Q${x-r*.1} ${y-r*.1} ${x} ${y-r}Z`);
// fuego artificial alrededor de una luz de radio r
const luz=(x,y,r,n=16,m=2)=>{let o='';for(let i=0;i<n;i++){const t=i/n*2*Math.PI,c=Math.cos(t),s=Math.sin(t);if(s>m)continue;const a=r*1.18,b=r*(i%2?1.75:1.48);o+=P(`M${x+c*a} ${y+s*a}L${x+c*b} ${y+s*b}`)+(i%2?pt(x+c*r*1.95,y+s*r*1.95,3.6):'')}return o};
// letra a mano con un trazo extra para que se lea en el telefono
const tx=(x,y,z,ls,lh=.9)=>`<g style="filter:drop-shadow(0 2px 14px rgba(25,14,6,.6))">${ls.map((t,i)=>`<text x=${x} y=${y+i*z*lh} font-family=A font-size=${z} fill="${K}" stroke="${K}" stroke-width=${z*.017} text-anchor=middle>${t}</text>`).join('')}</g>`;
const f=(n,W,H,x,y,vw,h,d)=>()=>`<svg width=1080 height=${h}><svg width=1080 height=${h} viewBox="${x} ${y} ${vw} ${vw*h/1080}"><image href="data:image/jpeg;base64,${l(n+'.jpg')}" width=${W} height=${H} preserveAspectRatio=none /></svg>${d}</svg>`;
const vela=(x,y,h)=>P(`M${x-13} ${y}V${y-h}H${x+13}V${y}M${x-13} ${y-h*.25}l26 -18M${x-13} ${y-h*.55}l26 -18M${x-13} ${y-h*.85}l26 -18M${x} ${y-h}v-16`,4)+P(`M${x} ${y-h-84}C${x+30} ${y-h-46} ${x+24} ${y-h-16} ${x} ${y-h-16}C${x-24} ${y-h-16} ${x-30} ${y-h-46} ${x} ${y-h-84}Z`,4);
const N=[
['lamina-1',1350,f('bolsita',1717,2576,0,430,1717,1350,est(110,470,26)+pt(170,540)+est(960,450,20)+tx(540,215,146,['Hoy cumplo años y','el regalo lo abres tú'],.98))],
['lamina-2',1350,f('manos',1717,2576,0,400,1717,1350,est(110,330,26)+est(950,1100,22)+tx(540,200,160,['Un poquito más...']))],
['lamina-3',1350,f('gota',1717,2576,0,120,1717,1350,est(880,420,28)+pt(820,510)+est(190,760,22)+tx(540,215,134,['¡Ya casi! ¿Qué será?']))],
['lamina-4',1350,f('ori',1932,2576,0,80,1932,1350,luz(178,560,30,14)+luz(900,470,30,14)+est(110,700,26)+est(985,640,22)+tx(530,745,150,['¡Sorpresa,','soy yo!'],.92))],
['lamina-5',1350,f('torre',1717,2576,0,180,1717,1350,vela(505,242,96)+luz(505,102,44,14)+est(140,520,26)+est(960,600,24)+tx(540,1175,134,['La torta es de jabón.','Déjame un deseo'],.88))],
['story',1920,f('ori',1932,2576,242,0,1449,1920,luz(150,1010,34,14)+est(960,960,28)+est(110,1200,24)+tx(540,1130,170,['¡Hoy es','mi cumple!'],.92))]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:2});for(const [n,h,x] of N){await p.setViewportSize({width:1080,height:h});await p.setContent(css+x());await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,'..',n+'.png')})}await b.close()})();
