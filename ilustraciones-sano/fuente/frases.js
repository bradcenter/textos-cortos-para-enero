// Frases de Ori en etiqueta ovalada, como "Mija, echate cremita". PNG sin fondo. Uso: node ilustraciones-sano/fuente/frases.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'../..'),b=f=>fs.readFileSync(path.join(R,f)).toString('base64');
const LC=b('notas-lavate-las-manos/fuente/sano-cafe.png'),LB=b('postal-navidad/fuente/sano-crema.png');
const css=`<meta charset=utf-8><style>@font-face{font-family:C;font-weight:700;src:url(data:font/woff2;base64,${b('carrusel-enero/fuente/cormorant-garamond-latin-700-normal.woff2')})}body{margin:0;width:500px;height:500px;display:grid;place-items:center}svg{overflow:visible;filter:drop-shadow(6px 0 0 #FFFBF3) drop-shadow(-6px 0 0 #FFFBF3) drop-shadow(0 6px 0 #FFFBF3) drop-shadow(0 -6px 0 #FFFBF3)}</style>`;
const lg=(o,x,y,w)=>`<image href="data:image/png;base64,${o?LB:LC}" x=${x-w/2} y=${y} width=${w} height=${w*424/1541} />`;
const s=(w,h,c)=>`<svg width=${w} height=${h} viewBox="0 0 ${w} ${h}">${c}</svg>`;
const L=(d,c,w,x='')=>`<path d="${d}" fill=none stroke="${c}" stroke-width=${w} stroke-linecap=round stroke-linejoin=round ${x} />`;
const T=(x,y,z,t,c='#5B4C3C')=>`<text x=${x} y=${y} font-family=C font-weight=700 font-size=${z} fill="${c}" text-anchor=middle>${t}</text>`;
const cor=(x,y,k,c='#C2705F')=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 26C-34 4 -20 -24 0 -6C20 -24 34 4 0 26Z" fill="${c}"/>`;
// etiqueta ovalada con borde fino, dos lineas y un detalle a cada lado de la segunda
const CR='#F9F2E4',CA='#5B4C3C',TE='#C2705F';
const hoja=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${c}"><path d="M0 24C-13 8 -11 -12 0 -26C11 -12 13 8 0 24Z"/><path d="M-3 24C-24 20 -30 4 -29 -9C-14 -5 -6 8 -3 24ZM3 24C24 20 30 4 29 -9C14 -5 6 8 3 24Z"/></g>`;
const est=(x,y,k,c)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 -26Q4 -4 26 0Q4 4 0 26Q-4 4 -26 0Q-4 -4 0 -26Z" fill="${c}"/>`;
const gota=(x,y,k,c)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 -28C14 -8 20 2 20 11A20 20 0 0 1 -20 11C-20 2 -14 -8 0 -28Z" fill="${c}"/>`;
const burb=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})" fill=none stroke="${c}" stroke-width=4><circle cx=-5 cy=5 r=17 /><circle cx=16 cy=-14 r=9 /><path d="M-15 3a11 11 0 0 1 8 -8" stroke-linecap=round /></g>`;
const et=(bg,tx,de,f,a,c,z=58)=>s(440,240,`<rect x=10 y=20 width=420 height=200 rx=100 fill="${bg}"/><rect x=22 y=32 width=396 height=176 rx=88 fill=none stroke="${tx}" stroke-width=3 /><g id=t>${T(220,106,z,a,tx)}<g class=l>${T(220,166,z,c,tx)}</g></g><g class=i>${f(0,148,.8,de)}</g><g class=d>${f(0,148,.8,de)}</g>`);
const ar=(f,x,y,w,h)=>`<image href="data:image/png;base64,${b('marca/'+f)}" x=${x} y=${y} width=${w} height=${h} />`;
const viol=(x,y,k,r=20)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M-6 -150H6V-40H-6Z" fill="#3D2A20"/><path d="M-10 -168Q0 -186 10 -168L8 -146H-8Z" fill="#5B3826"/><path d="M-18 -158H18M-16 -148H16" stroke="#3D2A20" stroke-width=6 stroke-linecap=round /><path d="M0 -70C34 -72 44 -40 34 -14C26 4 30 12 42 28C58 56 38 92 0 92S-58 56 -42 28C-30 12 -26 4 -34 -14C-44 -40 -34 -72 0 -70Z" fill="#B5683A"/><path d="M0 -60C24 -61 34 -38 25 -14C18 6 22 16 33 32C45 56 30 80 0 80" fill=none stroke="#D9935E" stroke-width=6 stroke-linecap=round /><path d="M-6 -66H6V20H-6Z" fill="#3D2A20"/><path d="M-20 0q-8 12 0 24M20 0q8 12 0 24" stroke="#3D2A20" stroke-width=5 fill=none stroke-linecap=round /><path d="M-14 40H14M-3 20V66M3 20V66" stroke="#F9F2E4" stroke-width=3 /></g>`;
const mini=(x,y,k)=>viol(x,y+4,k*.36);
const N={
'chama-piel-bellisima':et('#C6A291','#4A3A2D',CR,est,'Chama, tienes la','piel bellísima',48),
'piel-hermosa':et('#5B5945',CR,'#C6A291',cor,'Me encanta, tienes','la piel hermosa',46),
'adios-violin':et('#C2705F',CR,CR,mini,'¡Adiós,','violín!'),
'violinua-rescatada':et(CA,CR,'#C6A291',cor,'Violinúa','rescatada'),
'violin-con-all-day':s(430,400,`${viol(120,226,1.35,-24)}${L('M22 96Q6 78 20 60T14 24M60 66Q46 50 58 34','#83846E',8)}${L('M208 96l26 -26M222 128l34 -10M190 66l8 -30','#C2705F',8)}<image href="data:image/png;base64,${b('ilustraciones-sano/all-day.png')}" x=134 y=130 width=350 height=269 />`),
'mantra':s(440,300,`<rect x=6 y=6 width=428 height=288 rx=40 fill="#F9F2E4"/><rect x=18 y=18 width=404 height=264 rx=30 fill=none stroke="#6D5741" stroke-width=3 />${ar('mantra-cafe.png',42,42,356,215)}`),
'sello-non-toxic':s(460,240,`<rect x=6 y=6 width=448 height=228 rx=114 fill="#5B4C3C"/>${ar('sello-beige.png',38,37,384,165)}`),
'logo-redondo':s(380,380,`<circle cx=190 cy=190 r=184 fill="#F9F2E4"/><circle cx=190 cy=190 r=170 fill=none stroke="#6D5741" stroke-width=3 />${ar('logo-completo-cafe.png',82,72,216,234)}`),
'lavate-esas-manos':et('#84959D',CR,CR,burb,'Epa, lávate','esas manos'),
'naguara-que-piel':et('#C6A291','#4A3A2D',CR,est,'¡Naguará,','qué piel!'),
'yo-te-lo-dije':et('#32425B',CR,'#C6A291',cor,'Yo te','lo dije'),
'tratate-bonito':et('#83846E',CR,CR,hoja,'Mi amor, trátate','bonito',54),
'echate-mas':et('#C4A276','#4A3A2D',CR,gota,'Échate más,','sin pena'),
'llego-tu-sano':et('#DACFBA',CA,TE,cor,'¡Epa! Llegó','tu Sano'),
'de-pana':et('#4A4B39',CR,'#C4A276',est,'Esto es bueno,','de pana',54),
'hecho-con-carino':et(CA,CR,'#C6A291',cor,'Hecho con','mucho cariño',47),
'con-calma':et('#C6A291','#4A3A2D',CR,hoja,'Con calma,','mi amor'),
'chama-respira':et('#84959D',CR,CR,hoja,'Chama,','respira'),
'te-lo-digo-con-amor':et('#DACFBA',CA,TE,cor,'Te lo digo','con amor'),
'bendicion':et('#706C55',CR,'#DACFBA',est,'Dios te bendiga,','mi amor',52)};
(async()=>{const w=await chromium.launch(),k=Object.keys(N);await Promise.all([0,1,2].map(async j=>{const p=await w.newPage({viewport:{width:500,height:500},deviceScaleFactor:2});for(let i=j;i<k.length;i+=3){await p.setContent(css+N[k[i]]);await p.evaluate(async()=>{await document.fonts.ready;if(!document.querySelector('.l'))return;const w=document.querySelector('.l').getBBox().width/2+36,m=Math.min(w,176);document.querySelector('.i').setAttribute('transform',`translate(${220-m} 0)`);document.querySelector('.d').setAttribute('transform',`translate(${220+m} 0)`)});await p.screenshot({path:path.join(__dirname,'../frases',k[i]+'.png'),omitBackground:true})}}));await w.close()})();
