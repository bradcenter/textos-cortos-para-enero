// Carrusel tipo app Notas: 7 momentos para lavarte las manos esta Navidad. Uso: node notas-lavate-las-manos/fuente/exportar.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const l=f=>fs.readFileSync(path.join(__dirname,f)).toString('base64'),O='#A9813B';
const css=`<meta charset=utf-8><style>@font-face{font-family:I;font-weight:400;src:url(data:font/woff2;base64,${l('inter-latin-400-normal.woff2')})}@font-face{font-family:I;font-weight:700;src:url(data:font/woff2;base64,${l('inter-latin-700-normal.woff2')})}
*{box-sizing:border-box}body{margin:0;width:1080px;height:1350px;position:relative;overflow:hidden;font-family:I,'Noto Color Emoji';color:#141414;background-size:cover}
.n{position:absolute;left:70px;right:70px;background:#fff;border-radius:34px;padding:44px 56px 58px}.b{display:flex;justify-content:space-between;align-items:center;color:${O};font-size:38px;margin-bottom:38px}
h1{font-size:88px;line-height:1.04;letter-spacing:-3.4px;margin:0 0 28px}h2{font-size:74px;line-height:1.06;letter-spacing:-2.6px;margin:0 0 44px}p{font-size:50px;line-height:1.3;letter-spacing:-1.2px;margin:0 0 34px}p:last-child{margin:0}
.e{position:absolute;font-size:210px;line-height:1}</style>`;
const ic=`<svg width=120 height=52 fill=none stroke="${O}" stroke-width=3 stroke-linecap=round stroke-linejoin=round><path d="M14 20H6v28h32V20h-8M22 34V4M13 12l9-8 9 8"/><circle cx=92 cy=27 r=22 /><g fill="${O}" stroke=none><circle cx=82 cy=27 r=3 /><circle cx=92 cy=27 r=3 /><circle cx=102 cy=27 r=3 /></g></svg>`;
const nota=(top,h)=>`<div class=n style="top:${top}px"><div class=b><span>&lt; Notas</span>${ic}</div>${h}</div>`;
const color=(c,n,t,e,ps)=>`<style>body{background:${c}}.n{top:50%!important;transform:translateY(-56%)}</style>${nota(0,`<h2>${n}. ${t}</h2>`+ps.map(p=>`<p>${p}</p>`).join(''))}<div class=e style="right:80px;bottom:64px">${e}</div>`;
const R='#D9A79B',V='#A7AC8C',A='#9DB0C6',C='#D8BE9A';
const N=[
`<style>body{background:url(data:image/jpeg;base64,${l('manos-jabon.jpg')}) 50% 0/1080px auto}</style>${nota(36,'<h1>7 momentos para lavarte las manos esta Navidad</h1><p>(te lo digo con amor, pero te lo digo)</p>')}`,
color(R,1,'Antes de amarrar las hallacas','🫔',['Ese pabilo lo toca toda la familia.','Y todos juran que tienen las manos limpias.']),
color(V,2,'Después de saludar a los 43 primos','😘',['Beso, abrazo, apretón de manos y la tía que te agarra los cachetes.','Al lavamanos, mi amor.']),
color(C,3,'Antes de picar el pan de jamón','🥖',['«Yo solo quiero un pedacito».','Con esas manos, ni las migas.']),
color(A,4,'Después de jugar dominó',`<svg width=130 height=230 style="transform:rotate(16deg)"><rect x=5 y=5 width=120 height=220 rx=20 fill="#FFFDF6" stroke="#2b2b2b" stroke-width=6 /><path d="M22 115h86" stroke="#2b2b2b" stroke-width=5 /><g fill="#2b2b2b">${[[35,32],[95,32],[65,60],[35,88],[95,88],[35,142],[95,142],[35,170],[95,170],[35,198],[95,198]].map(([x,y])=>`<circle cx=${x} cy=${y} r=10 />`).join('')}</g></svg>`,['Esas piedras están en la familia desde 1987.','Nadie las ha lavado. Nadie.']),
color(R,5,'Antes de cargar al bebé','👶🏻',['«Ay, pero si yo las tengo limpias».','No, tía. Agua y jabón. La queremos igual.']),
color(V,6,'Después de las 12 uvas','🍇',['Doce deseos y los dedos pegajosos.','Que el primer deseo sea lavarte las manos.']),
color(C,7,'Antes de irte a dormir','🧼',['Este sí es para ti.','Agua tibia, un jabón rico y tu crema. Así también se cierra una fiesta.']),
`<style>body{background:${C} url(data:image/jpeg;base64,${l('jabones.jpg')}) 55% 100%/auto 860px no-repeat}</style>${nota(70,'<h2>Mándaselo al que siempre dice «yo ya me las lavé»</h2><p>Y si es con jabón Sano, mejor. 🤎</p>')}`];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});for(let i=0;i<N.length;i++){await p.setContent(css+N[i]);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,'..',`nota-${i+1}.png`)})}await b.close()})();
