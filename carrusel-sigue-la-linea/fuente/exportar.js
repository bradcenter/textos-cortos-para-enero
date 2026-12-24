// Carrusel "Sigue la linea": una sola imagen de 4320 px cortada en 4 laminas. Uso: node carrusel-sigue-la-linea/fuente/exportar.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'../../');
const b=f=>fs.readFileSync(R+f).toString('base64'),im=f=>`data:image/png;base64,${b(f)}`;
const L=[
 {c:'#C2705F',ic:'arepa',y:[520,980,340,850],x:[1250,1900,2650],p:'soft-root',n:'Soft Root',t:'Sencilla y va con todo.<br>Para tu cara.'},
 {c:'#32425B',ic:'cafecito',y:[720,420,1180,430],x:[1450,2100,2850],p:'sano-glow',n:'Sano Glow',t:'Un poquito y arrancas<br>el día con brillo.'},
 {c:'#83846E',ic:'chola',y:[920,600,780,1060],x:[1650,2250,2950],p:'all-day',n:'All Day',t:'Corre tranquila,<br>que no hay violín.'},
 {c:'#C4A276',ic:'polvorosa',y:[1120,840,1240,640],x:[1350,1800,2500],p:'vanilla-dreams',n:'Vanilla Dreams',t:'Para dejar de ser polvorosa.<br>Para tu cuerpo.'}];
const X0=860,X1=3330,r=44;
const via=o=>{let d=`M${X0} ${o.y[0]}`;for(let i=0;i<3;i++){const s=Math.sign(o.y[i+1]-o.y[i]);d+=`H${o.x[i]-r}Q${o.x[i]} ${o.y[i]} ${o.x[i]} ${o.y[i]+s*r}V${o.y[i+1]-s*r}Q${o.x[i]} ${o.y[i+1]} ${o.x[i]+r} ${o.y[i+1]}`}return d+`H${X1}`};
const html=`<meta charset=utf-8><style>
@font-face{font-family:C;font-weight:700;src:url(data:font/woff2;base64,${b('carrusel-enero/fuente/cormorant-garamond-latin-700-normal.woff2')})}
@font-face{font-family:A;src:url(data:font/woff2;base64,${b('postal-navidad/fuente/allura-latin-400-normal.woff2')})}
body{margin:0;width:4320px;height:1350px;position:relative;overflow:hidden;background:#F9F2E4;color:#5B4C3C;font:700 60px/1.05 C}
body>*{position:absolute}i{font:400 1.45em/.8 A;-webkit-text-stroke:2px #5B4C3C}
.t{text-align:center;width:960px;font-size:92px;line-height:1.02}</style>
<svg width=4320 height=1350 style="left:0;top:0" fill=none stroke-linecap=round>${L.map(o=>`<path d="${via(o)}" stroke="#F9F2E4" stroke-width=34 /><path d="${via(o)}" stroke="${o.c}" stroke-width=13 />`).join('')}</svg>
<div class=t style="left:60px;top:110px;font-size:104px">Escoge uno y<br><i>sigue la línea</i></div>
${L.map(o=>`<img src="${im(`ilustraciones-sano/detalles/${o.ic}.png`)}" style="left:640px;top:${o.y[0]-120}px;width:240px">`).join('')}
<div style="left:90px;top:640px;width:520px;font-size:72px;line-height:1.08">Te digo qué producto de Sano <span style="color:#C2705F">te toca</span></div>
<div style="left:90px;top:1010px;font-size:46px;color:#876D53">Sin hacer trampa 👀</div>
<div class=t style="left:1140px;top:120px">Dale, dale…<br><i>no la sueltes</i></div>
<div class=t style="left:2220px;top:100px">¡Ya casi! <i>Una más</i></div>
<div class=t style="left:3300px;top:100px;font-size:112px">¡Te <i>tocó!</i></div>
${L.map(o=>`<img src="${im(`ilustraciones-sano/detalles/${o.ic}.png`)}" style="left:3310px;top:${o.y[3]-90}px;width:180px"><div style="left:3512px;top:${o.y[3]-78}px;width:520px"><div style="font-size:64px;color:#3D3226">${o.n}</div><div style="font-size:39px;line-height:1.12;margin-top:4px">${o.t}</div></div><img src="${im(`ilustraciones-sano/${o.p}.png`)}" style="left:4010px;top:${o.y[3]-105}px;width:290px;height:210px;object-fit:contain">`).join('')}
<div style="left:3300px;top:1212px;width:960px;text-align:center;font-size:50px"><span style="background:#C6A291;color:#3D3226;border-radius:60px;padding:16px 40px 22px;display:inline-block">Cuéntame cuál te salió</span></div>`;
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:4320,height:1350}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);
for(let i=0;i<4;i++)await p.screenshot({path:path.join(__dirname,`../lamina-${i+1}.png`),clip:{x:1080*i,y:0,width:1080,height:1350}});await br.close()})();
