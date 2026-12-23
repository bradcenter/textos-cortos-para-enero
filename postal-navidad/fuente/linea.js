// Postal de Navidad simple: la foto completa, sin filtro, con dibujos de linea muy finos encima. Uso: node postal-navidad/fuente/linea.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const l=f=>fs.readFileSync(path.join(__dirname,f)).toString('base64'),K='#FBF3E6';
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
// las luces de la foto se vuelven bolas de Navidad
const glow=(v,ex='')=>bola(250,344,121,v[1])+P('M136 384Q250 440 364 384')+P('M130 350l24 30l24 -14l24 32l24 -18l24 24l24 -24l24 18l24 -32l24 14l22 -30',2.2)+bola(1085,430,58,v[1])+est(1085,430,32)+est(455,205,30)+pt(470,300)+pt(985,320)+pt(120,560)+tx(158,770,120,'Feliz')+tx(134,880,120,'Navidad')+ex;
const manos=v=>bur(330,470,46)+bur(425,365,26)+bur(250,330,60)+est(250,330,30)+est(1020,430,22)+pt(480,470)+pt(180,470)+pt(1120,520)+est(150,1560,28)+pt(215,1500)+tx(950,365,118,'Feliz Navidad','middle')+lg(1090,v[1]+v[3]-110,170);
const ori=v=>bur(330,1010,30)+bur(395,925,22)+bur(345,730,24)+bur(180,765,62)+P('M180 797v-14M180 728l-26 34h16l-20 22h60l-20 -22h16Z',2.6)+est(420,985,18)+pt(120,900)+est(735,420,26)+pt(790,480)+tx(470,480,135,'Feliz','middle')+tx(500,600,135,'Navidad','middle')+lg(1165,v[1]+v[3]-90,125);
const foto=(f,W,H,w,h,v,d)=>`<svg width=${w} height=${h} viewBox="${v.join(' ')}" preserveAspectRatio="xMidYMid slice"><image href="data:image/jpeg;base64,${l(f+'.jpg')}" width=${W} height=${H} preserveAspectRatio=none />${d(v)}</svg>`;
const nota=(w,h)=>{const o=(h-1350)/2;return `<svg width=${w} height=${h}><rect width=${w} height=${h} fill="#4A3527"/>${bola(170,o+250,72,0)+P(`M100 ${o+262}Q170 ${o+296} 240 ${o+262}`)+bola(905,o+190,50,0)+est(905,o+190,27)+est(300,o+150,22)+est(800,o+300,18)+pt(770,o+190)+pt(330,o+280)+G(150,o+1230,1.1,-20,pino())+G(930,o+1230,1.1,200,pino())+est(540,o+1262,20)}${tx(540,o+420,190,'Gracias','middle')}<g font-family=J font-size=37 fill="${K}" text-anchor=middle>${['Por abrirme la puerta de tu casa.','Por cada pedido, cada mensaje','y cada “me encantó”.','','Empecé cuidando a los míos,','y hoy los míos son muchos más.'].map((t,i)=>`<text x=540 y=${o+540+i*62}>${t}</text>`).join('')}</g>${tx(540,o+1040,110,'Con amor, Ori','middle')}</svg>`};
const wa=tx(134,1020,70,'Gracias por')+tx(134,1092,70,'ser parte')+tx(134,1164,70,'de Sano')+tx(134,1290,70,'Con amor,')+tx(134,1362,70,'Ori');
const T=[['linea-1',1080,1350,()=>foto('sano-glow',1505,2000,1080,1350,[0,119,1505,1881],glow)],['linea-2',1080,1350,()=>nota(1080,1350)],['linea-manos',1080,1350,()=>foto('manos-jabon',1333,2000,1080,1350,[0,170,1333,1666],manos)],['linea-ori',1080,1350,()=>foto('ori-jabon',1333,2000,1080,1350,[0,0,1333,1666],ori)],['linea-whatsapp',1080,1350,()=>foto('sano-glow',1505,2000,1080,1350,[0,119,1505,1881],v=>glow(v,wa))],['linea-story-1',1080,1920,()=>foto('sano-glow',1505,2000,1080,1920,[55,0,1125,2000],glow)],['linea-story-2',1080,1920,()=>nota(1080,1920)]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:2});for(const [n,w,h,x] of T){await p.setViewportSize({width:w,height:h});await p.setContent(css+x());await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,'..',n+'.png')})}await b.close()})();
