// Postales del 31 de diciembre: foto completa, letra a mano grande y dibujos finos (las luces son fuegos artificiales). Sin filtros. Uso: node carrusel-31-dic/fuente/exportar.js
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
// "Gracias por ser parte / de [logo] en el 2026", con el logo original en crema
const gra=y=>tx(540,y,122,['Gracias por ser parte'])+tx(152,y+128,122,['de'])+`<image href="data:image/png;base64,${l('sano-crema.png')}" x=222 y=${y+128-66} width=256 height=${256*424/1541} style="filter:drop-shadow(0 2px 10px rgba(25,14,6,.6))"/>`+tx(752,y+128,122,['en el 2026']);
const f=(n,W,H,x,y,vw,h,d)=>()=>`<svg width=1080 height=${h}><svg width=1080 height=${h} viewBox="${x} ${y} ${vw} ${vw*h/1080}"><image href="data:image/jpeg;base64,${l(n+'.jpg')}" width=${W} height=${H} preserveAspectRatio=none /></svg>${d}</svg>`;
const N=[
['ano-1',1350,f('crema',2576,1717,832,0,1373.6,1350,luz(366,200,100,18,.45)+est(800,190,34)+pt(700,290)+pt(930,300)+tx(876,640,134,['Un año','hecho','a mano']))],
['ano-2',1350,f('apila',1333,2000,0,333.75,1333,1350,est(95,1010,30)+pt(155,1085)+est(960,1130,22)+tx(550,1290,146,['Una pieza a la vez']))],
['ano-3',1350,f('miradas',2576,1717,450,0,1373.6,1350,est(80,330,30)+pt(140,410)+est(960,330,24)+tx(540,205,142,['con los que más amo']))],
['ano-4',1350,f('bolsita',1333,2000,0,0,1333,1350,luz(464,466,42)+luz(723,378,42)+luz(641,576,42)+est(180,420,30)+pt(250,520)+est(930,560,24)+tx(532,205,134,['Gracias por ser parte']))],
['story-1',1920,f('apila',1333,2000,60,0,1125,1920,est(110,400,30)+pt(170,480)+est(985,1660,22)+tx(545,1790,142,['Una pieza a la vez']))],
['story-2',1920,f('bolsita',1333,2000,100,0,1125,1920,luz(454,551,46)+luz(665,686,46)+est(150,620,30)+pt(220,720)+tx(530,330,128,['¿Con quién construiste','tu 2026?'],.8))],
['whatsapp',1620,f('bolsita',1333,2000,0,0,1333,1620,luz(464,466,42)+luz(723,378,42)+luz(641,576,42)+est(170,430,30)+pt(245,530)+est(930,570,24)+gra(140)+tx(540,1545,122,['Nos vemos en el 2027']))],
['whatsapp-estado',1920,f('bolsita',1333,2000,100,0,1125,1920,luz(454,551,46)+luz(761,448,46)+luz(665,686,46)+est(140,610,30)+pt(215,710)+gra(202)+tx(540,1690,122,['Nos vemos en el 2027']))]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:2});for(const [n,h,x] of N){await p.setViewportSize({width:1080,height:h});await p.setContent(css+x());await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,'..',n+'.png')})}await b.close()})();
