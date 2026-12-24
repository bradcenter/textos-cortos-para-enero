// Historia del 23 de diciembre con sabor venezolano. Uso: node postal-navidad/fuente/manos.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const l=f=>fs.readFileSync(path.join(__dirname,f)).toString('base64'),K='#FBF3E6';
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
const bur=(x,y,r)=>`<circle cx=${x} cy=${y} r=${r} fill=none stroke="${K}" stroke-width=3 />`+P(`M${x-r*.62} ${y-r*.2}A${r*.66} ${r*.66} 0 0 1 ${x-r*.1} ${y-r*.65}`,2.4);
const N=[['story-manos',1920,f('ori-jabon',1333,2000,150,0,1125,1920,tx(350,400,122,['¡Lávate','esas manos','antes de tocar','la hallaca!'],.96)+est(80,270,28)+pt(135,340)+bur(118,1062,40)+bur(262,962,30)+bur(400,968,42)+bur(334,905,20)+bur(60,985,18)+est(500,1070,22))]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:2});for(const [n,h,x] of N){await p.setViewportSize({width:1080,height:h});await p.setContent(css+x());await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,'..',n+'.png')})}await b.close()})();
