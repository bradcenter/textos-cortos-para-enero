// El ratico de la espuma. Uso: node carrusel-espuma/fuente/exportar.js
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
const N=[
['lamina-1',1350,f('e1',1717,2576,0,250,1717,1350,est(110,470,26)+pt(170,540)+est(970,430,20)+tx(540,205,160,['El ratico','de la espuma'],.95))],
['lamina-2',1350,f('e2',1717,2576,0,430,1717,1350,est(960,560,24)+tx(560,205,150,['Agua tibia.','Nadie te llama'],.95))],
['lamina-3',1350,f('e3',1717,2576,0,400,1717,1350,est(110,250,26)+est(980,560,20)+tx(540,1285,140,['Juega con la espuma']))],
['lamina-4',1350,f('e4',1717,2576,0,150,1717,1350,est(110,480,26)+pt(170,550)+est(960,470,22)+tx(540,215,150,['Hechos a mano,','uno por uno'],.95))],
['lamina-5',1350,f('e5',1717,2576,0,400,1717,1350,est(110,400,26)+est(950,1140,22)+tx(540,190,136,['¿Y tu ratico,','a qué hora es?'],.95))]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:2});for(const [n,h,x] of N){await p.setViewportSize({width:1080,height:h});await p.setContent(css+x());await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,'..',n+'.png')})}await b.close()})();
