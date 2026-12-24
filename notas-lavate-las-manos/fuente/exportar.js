// Carrusel tipo app Notas: 7 momentos para lavarte las manos esta Navidad. Uso: node notas-lavate-las-manos/fuente/exportar.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const l=f=>fs.readFileSync(path.join(__dirname,f)).toString('base64'),O='#876D53';
const css=`<meta charset=utf-8><style>@font-face{font-family:I;font-weight:400;src:url(data:font/woff2;base64,${l('inter-latin-400-normal.woff2')})}@font-face{font-family:I;font-weight:700;src:url(data:font/woff2;base64,${l('inter-latin-700-normal.woff2')})}
*{box-sizing:border-box}body{margin:0;width:1080px;height:1350px;position:relative;overflow:hidden;font-family:I,'Noto Color Emoji';color:#3D3226;background-size:cover}
.n{position:absolute;left:70px;right:70px;background:#F9F2E4;border-radius:34px;padding:44px 56px 58px}.b{display:flex;justify-content:space-between;align-items:center;color:${O};font-size:38px;margin-bottom:38px}
h1{font-size:88px;line-height:1.04;letter-spacing:-3.4px;margin:0 0 28px}h2{font-size:74px;line-height:1.06;letter-spacing:-2.6px;margin:0 0 44px}p{font-size:50px;line-height:1.3;letter-spacing:-1.2px;margin:0 0 34px}p:last-child{margin:0}
.e{position:absolute;font-size:210px;line-height:1}</style>`;
const ic=`<svg width=120 height=52 fill=none stroke="${O}" stroke-width=3 stroke-linecap=round stroke-linejoin=round><path d="M14 20H6v28h32V20h-8M22 34V4M13 12l9-8 9 8"/><circle cx=92 cy=27 r=22 /><g fill="${O}" stroke=none><circle cx=82 cy=27 r=3 /><circle cx=92 cy=27 r=3 /><circle cx=102 cy=27 r=3 /></g></svg>`;
const nota=(top,h)=>`<div class=n style="top:${top}px"><div class=b><span>&lt; Notas</span>${ic}</div>${h}</div>`;
const color=(c,n,t,e,ps)=>`<style>body{background:${c}}.n{top:50%!important;transform:translateY(-56%)}</style>${nota(0,`<h2>${n}. ${t}</h2>`+ps.map(p=>`<p>${p}</p>`).join(''))}<div class=e style="right:80px;bottom:64px">${e}</div>`;
// fondos: rosa polvo, salvia, azul polvo y tan de la marca
const R='#C6A291',V='#83846E',A='#84959D',C='#C4A276';
// hallaca: envoltorio de hoja de platano amarrado con pabilo
const hilo=(d,w=9)=>`<path d="${d}" fill=none stroke="#8F7F63" stroke-width=${w+4} stroke-linecap=round /><path d="${d}" fill=none stroke="#F6EBD3" stroke-width=${w} stroke-linecap=round />`;
const hallaca=`<svg width=380 height=270 viewBox="0 0 380 270" style="transform:rotate(-8deg)"><defs><linearGradient id=h x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#8A9A4E"/><stop offset=.55 stop-color="#66773A"/><stop offset=1 stop-color="#46552A"/></linearGradient></defs>
<rect x=20 y=42 width=340 height=205 rx=30 fill="url(#h)"/><g stroke="#A9B56F" stroke-width=3 opacity=.55>${[62,84,106,184,206,228].map(y=>`<path d="M32 ${y}q160 -9 316 0"/>`).join('')}</g>
<path d="M20 150Q190 118 360 150V217a30 30 0 0 1 -30 30H50a30 30 0 0 1 -30 -30Z" fill="#54652F" opacity=.55 /><path d="M20 150Q190 118 360 150" fill=none stroke="#3E4C24" stroke-width=4 />
${hilo('M116 40Q110 145 116 249')}${hilo('M264 40Q270 145 264 249')}${hilo('M18 146Q190 138 362 146')}${hilo('M190 40V249')}
${hilo('M190 140C150 78 100 100 122 124S172 142 190 140C230 78 280 100 258 124S208 142 190 140',8)}${hilo('M190 140Q172 172 150 186',8)}${hilo('M190 140Q210 172 232 184',8)}<circle cx=190 cy=140 r=13 fill="#F6EBD3" stroke="#8F7F63" stroke-width=3 /></svg>`;
// pan de jamon: pan dorado con una rueda cortada, jamon en espiral, aceitunas y pasas
const pan=`<svg width=400 height=250 viewBox="0 0 400 250"><defs><linearGradient id=p x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#D9964A"/><stop offset=1 stop-color="#9A5A26"/></linearGradient></defs>
<path d="M110 40H320Q390 44 390 125T320 210H110Z" fill="url(#p)"/><g fill=none stroke="#F0C07E" stroke-width=7 stroke-linecap=round opacity=.8><path d="M215 58q26 26 0 62M275 58q26 26 0 62M332 66q20 24 0 52"/></g>
<ellipse cx=110 cy=125 rx=88 ry=88 fill="#A9662E"/><ellipse cx=110 cy=125 rx=77 ry=77 fill="#F6E3BC"/><path d="M110 125c10 -14 28 0 20 16c-12 22 -48 14 -50 -14c-2 -34 44 -48 68 -22c26 30 6 76 -36 78c-46 0 -70 -42 -56 -82" fill=none stroke="#C9776A" stroke-width=13 stroke-linecap=round />
${[[96,98],[150,150],[82,160]].map(([x,y])=>`<circle cx=${x} cy=${y} r=10 fill="#83846E"/><circle cx=${x} cy=${y} r=4 fill="#B5452C"/>`).join('')}${[[124,166],[70,120],[136,92]].map(([x,y])=>`<circle cx=${x} cy=${y} r=6 fill="#4A2F22"/>`).join('')}</svg>`;
// jabon Sano: crema con veteado azul, logo original y burbujas
const bur=(x,y,r)=>`<circle cx=${x} cy=${y} r=${r} fill="#fff" fill-opacity=.28 stroke="#fff" stroke-opacity=.85 stroke-width=3 /><path d="M${x-r*.6} ${y-r*.15}A${r*.62} ${r*.62} 0 0 1 ${x-r*.05} ${y-r*.62}" fill=none stroke="#fff" stroke-width=${Math.max(3,r*.16)} stroke-linecap=round />`;
const jabon=`<svg width=390 height=300 viewBox="0 0 390 300"><defs><linearGradient id=j x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#FBF6EB"/><stop offset=1 stop-color="#E9DFCC"/></linearGradient><clipPath id=k><rect x=45 y=62 width=300 height=176 rx=30 /></clipPath></defs>
<g transform="rotate(-9 195 150)"><rect x=45 y=84 width=300 height=176 rx=30 fill="#84959D"/><rect x=45 y=84 width=300 height=176 rx=30 fill="#32425B" opacity=.22 /><rect x=45 y=62 width=300 height=176 rx=30 fill="url(#j)"/>
<g clip-path="url(#k)" fill=none stroke-linecap=round><path d="M30 92C90 60 120 116 186 86S290 62 360 98" stroke="#84959D" stroke-width=15 opacity=.6 /><path d="M30 112C96 84 130 128 196 102S300 86 360 116" stroke="#32425B" stroke-width=4 opacity=.4 /><path d="M30 214C100 186 140 236 204 208S300 196 360 222" stroke="#84959D" stroke-width=17 opacity=.6 /><path d="M30 196C90 182 150 214 210 192S310 184 360 200" stroke="#32425B" stroke-width=4 opacity=.35 /></g>
<rect x=47 y=64 width=296 height=172 rx=28 fill=none stroke="#fff" stroke-opacity=.7 stroke-width=4 /><image href="data:image/png;base64,${l('sano-cafe.png')}" x=113 y=126 width=164 height=${164*424/1541} /></g>
${bur(92,62,36)}${bur(140,38,20)}${bur(48,98,17)}${bur(322,214,30)}${bur(356,172,16)}${bur(282,250,18)}</svg>`;
const N=[
`<style>body{background:url(data:image/jpeg;base64,${l('manos-jabon.jpg')}) 50% 0/1080px auto}</style>${nota(36,'<h1>7 momentos para lavarte las manos esta Navidad</h1><p>(te lo digo con amor, pero te lo digo)</p>')}`,
color(R,1,'Antes de amarrar las hallacas',hallaca,['Ese pabilo lo toca toda la familia.','Y todos juran que tienen las manos limpias.']),
color(V,2,'Después de saludar a los 43 primos','😘',['Beso, abrazo, apretón de manos y la tía que te agarra los cachetes.','Al lavamanos, mi amor.']),
color(C,3,'Antes de picar el pan de jamón',pan,['«Yo solo quiero un pedacito».','Con esas manos, ni las migas.']),
color(A,4,'Después de jugar dominó',`<svg width=130 height=230 style="transform:rotate(16deg)"><rect x=5 y=5 width=120 height=220 rx=20 fill="#F9F2E4" stroke="#3D3226" stroke-width=6 /><path d="M22 115h86" stroke="#3D3226" stroke-width=5 /><g fill="#3D3226">${[[35,32],[95,32],[65,60],[35,88],[95,88],[35,142],[95,142],[35,170],[95,170],[35,198],[95,198]].map(([x,y])=>`<circle cx=${x} cy=${y} r=10 />`).join('')}</g></svg>`,['Esas piedras están en la familia desde 1987.','Nadie las ha lavado. Nadie.']),
color(R,5,'Antes de cargar al bebé','👶🏻',['«Ay, pero si yo las tengo limpias».','No, tía. Agua y jabón. La queremos igual.']),
color(V,6,'Después de las 12 uvas','🍇',['Doce deseos y los dedos pegajosos.','Que el primer deseo sea lavarte las manos.']),
color(C,7,'Antes de irte a dormir',jabon,['Este sí es para ti.','Agua tibia, un jabón rico y tu crema. Así también se cierra una fiesta.']),
`<style>body{background:${C} url(data:image/jpeg;base64,${l('jabones.jpg')}) 55% 100%/auto 860px no-repeat}</style>${nota(70,'<h2>Mándaselo al que siempre dice «yo ya me las lavé»</h2><p>Y si es con jabón Sano, mejor. 🤎</p>')}`];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});for(let i=0;i<N.length;i++){await p.setContent(css+N[i]);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,'..',`nota-${i+1}.png`)})}await b.close()})();
