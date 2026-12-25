// Postal de Navidad simple: la foto completa, sin filtro, con dibujos de linea muy finos encima. Uso: node postal-navidad/fuente/linea.js
// Dibujos de linea blanca sobre fotos de la familia (las fotos no se suben): p5.png, p3.png y p2.png de 1080x1350 en la carpeta donde se corre.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const l=f=>fs.readFileSync(path.join('/home/user/textos-cortos-para-enero/postal-navidad/fuente',f)).toString('base64'),K='#FBF3E6';
const css=`<meta charset=utf-8><style>@font-face{font-family:A;src:url(data:font/woff2;base64,${l('allura-latin-400-normal.woff2')})}@font-face{font-family:J;src:url(data:font/woff2;base64,${l('jost-latin-400-normal.woff2')})}body{margin:0;overflow:hidden}svg{display:block}</style>`;
const P=(d,w=3.2,x='')=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const G=(x,y,s,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${c}</g>`;
const est=(x,y,r)=>P(`M${x} ${y-r}Q${x+r*.1} ${y-r*.1} ${x+r*.7} ${y}Q${x+r*.1} ${y+r*.1} ${x} ${y+r}Q${x-r*.1} ${y+r*.1} ${x-r*.7} ${y}Q${x-r*.1} ${y-r*.1} ${x} ${y-r}Z`,2.8);
const pt=(x,y,r=4)=>`<circle cx=${x} cy=${y} r=${r} fill="${K}"/>`;
const bur=(x,y,r)=>`<circle cx=${x} cy=${y} r=${r} fill=none stroke="${K}" stroke-width=2.8 />`+P(`M${x-r*.62} ${y-r*.2}A${r*.66} ${r*.66} 0 0 1 ${x-r*.1} ${y-r*.65}`,2.4);
// lazo, gancho y cuerda de una bola de Navidad
const colg=(x,y,r,top)=>P(`M${x-r*.17} ${y-r-2}v${-r*.17}h${r*.34}v${r*.17}`)+P(`M${x} ${y-r*1.19}c${-r*.16} ${-r*.1} ${-r*.12} ${-r*.3} 0 ${-r*.3}c${r*.12} 0 ${r*.16} ${r*.2} 0 ${r*.3}`)+P(`M${x} ${y-r*1.49}Q${x+5} ${(y-r*1.49+top)/2} ${x-2} ${top}`,2.4);
const bola=(x,y,r,top)=>`<circle cx=${x} cy=${y} r=${r} fill=none stroke="${K}" stroke-width=3.2 />`+colg(x,y,r,top);
// ramita de pino
const pino=()=>{let o=P('M0 0Q70 -26 190 -18',3);for(let i=1;i<13;i++){const t=i/13,x=2*t*(1-t)*70+t*t*190,y=-52*t*(1-t)-18*t*t,n=46*(1-.45*t);o+=P(`M${x} ${y}l${n*.62} ${-n*.72}M${x} ${y}l${n*.72} ${n*.6}`,2.4)}return o};
const tx=(x,y,z,t,a='start')=>`<text x=${x} y=${y} font-family=A font-size=${z} fill="${K}" text-anchor=${a}>${t}</text>`;
const mi=(x,y,z,t,a='start')=>`<text x=${x} y=${y} font-family=J font-size=${z} letter-spacing="${z*.24}" fill="${K}" text-anchor=${a}>${t}</text>`;
const lg=(x,y,w)=>`<image href="data:image/png;base64,${l('sano-crema.png')}" x=${x} y=${y} width=${w} height=${w*424/1541} />`;

const im=f=>fs.readFileSync(f).toString('base64');
const hil=(d,y=58)=>P(`M-6 ${y}Q540 ${y+2*d} 1086 ${y}`,2.8);const yy=(x,d,y=58)=>{const q=x/1080;return y+4*d*q*(1-q)};
// pijama solo de linea
const pj=(x,y,e,r)=>G(x,y,e,r,P('M-34 4Q0 20 34 4L78 32L98 112L74 120L52 70V168H-52V70L-74 120L-98 112L-78 32Z',3/e)+P('M-52 168L-60 330H-9L0 214L9 330H60L52 168',3/e)+P('M-54 212H54M-56 258H-5M5 258H56M-58 302H-7M7 302H58M-30 168L-35 330M30 168L35 330',1.5/e,'opacity=.85')+P('M-34 -12V18M34 -12V18',5/e));
const cz=(x,y,e,w=3)=>G(x,y,e,0,P('M0 18C-28 -4 -20 -26 -8 -24C-2 -24 0 -18 0 -16C0 -18 2 -24 8 -24C20 -26 28 -4 0 18Z',w/e));
const cg=(x,d,l,g)=>P(`M${x} ${yy(x,d)}V${yy(x,d)+l}`,2.2)+g(x,yy(x,d)+l);
const mue=(x,y,e)=>G(x,y,e,0,[[-1,18],[1,18],[-1,52],[1,52]].map(([m,r])=>`<g transform="scale(${m} 1) rotate(${r})">`+P('M0 0Q10 34 0 70Q-3 98 14 104Q30 92 24 62Q18 28 0 0ZM6 24Q14 60 14 92',3/e)+'</g>').join('')+`<circle cx=-9 cy=16 r=8 fill="#4A3527" stroke="${K}" stroke-width="${3/e}"/><circle cx=10 cy=18 r=8 fill="#4A3527" stroke="${K}" stroke-width="${3/e}"/><circle cx=0 cy=32 r=8 fill="#4A3527" stroke="${K}" stroke-width="${3/e}"/>`+P('M0 -2Q-34 -30 -30 -4Q-26 8 0 -2Q34 -30 30 -4Q26 8 0 -2',3/e));
const ft=(f,d)=>`<svg width=1080 height=1350><defs><linearGradient id=a x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#2A1812" stop-opacity=.62 /><stop offset=1 stop-color="#2A1812" stop-opacity=0 /></linearGradient><linearGradient id=c x1=0 y1=1 x2=0 y2=0><stop offset=0 stop-color="#2A1812" stop-opacity=.86 /><stop offset=1 stop-color="#2A1812" stop-opacity=0 /></linearGradient></defs><image href="data:image/png;base64,${im(f)}" width=1080 height=1350 /><rect width=1080 height=430 fill="url(#a)"/><rect y=${+f[1]===2?740:850} width=1080 height=${+f[1]===2?610:500} fill="url(#c)"/>${d}</svg>`;
const T=[['fina-1',()=>ft('p5.png',hil(16)+pj(530,yy(530,16)+4,.52,2)+pj(748,yy(748,16)+4,.46,0)+pj(932,yy(932,16)+4,.33,-2)+est(330,150,20)+pt(400,190)+est(1010,250,14)+tx(540,1190,120,'De mi casa a la tuya','middle')+cz(540,1262,1))],
['fina-2',()=>ft('p3.png',hil(12)+cg(745,12,46,(x,y)=>mue(x,y,.95))+cg(130,12,60,(x,y)=>est(x,y+22,22))+cg(300,12,34,(x,y)=>cz(x,y+24,1))+cg(985,12,60,(x,y)=>est(x,y+20,20))+pt(210,180)+pt(890,210)+tx(540,1210,112,'Mi lugar favorito','middle')+est(212,1250,16)+est(868,1250,16))],
['fina-3',()=>ft('p2.png',hil(12)+cg(110,12,56,(x,y)=>est(x,y+22,22))+cg(290,12,34,(x,y)=>cz(x,y+24,1))+cg(900,12,60,(x,y)=>cz(x,y+24,.9))+cg(1000,12,30,(x,y)=>est(x,y+20,20))+est(724,176,18)+est(452,214,18)+pt(410,250)+tx(540,1140,100,'Y un abrazo larguito','middle')+tx(540,1246,100,'para los que están lejos','middle'))]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});for(const [n,x] of T){await p.setContent(css+x());await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:n+'.jpg',type:'jpeg',quality:94})}await b.close()})();
