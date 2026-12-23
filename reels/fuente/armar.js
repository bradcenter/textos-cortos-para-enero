// Arma los reels. Uso: node reels/fuente/armar.js <carpeta con clips .vid> [nombre...]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFile}=require('child_process');
const G=require('./guiones.js'),D=process.argv[2],N=process.argv.slice(3).length?process.argv.slice(3):Object.keys(G);
const src=path.join(__dirname,'../../carrusel-enero/fuente'),s=f=>fs.readFileSync(path.join(src,f)).toString('base64');
const ff=a=>new Promise((ok,no)=>execFile('ffmpeg',['-nostdin','-y','-loglevel','error',...a],(e,o,r)=>e?no(new Error(r)):ok()));
const C='scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,eq=saturation=0.9:gamma=0.96';
(async()=>{const T=path.join(D,'r');fs.mkdirSync(T,{recursive:true});const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}}),jobs=[];
const css=`<meta charset=utf-8><style>@font-face{font-family:C;src:url(data:font/woff2;base64,${s('cormorant-garamond-latin-700-normal.woff2')})}body{margin:0;width:1080px;height:1920px;color:#F9F2E4;font:700 92px/1.08 C,"Noto Color Emoji";text-align:center;position:relative}</style>`;
const shot=async(h,f,t)=>{await p.setContent(css+h);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:f,omitBackground:t})};
for(const n of N){const g=G[n];for(let i=0;i<g.tomas.length;i++){const[c,ss,r,d,y,t]=g.tomas[i],f=`${T}/${n}-${i}`;
await shot(`<div style="position:absolute;left:0;right:0;top:${y-230}px;height:800px;background:linear-gradient(transparent,rgba(45,34,24,.62) 32%,rgba(45,34,24,.62) 68%,transparent)"></div><div style="position:absolute;left:60px;right:60px;top:${y}px;height:340px;display:flex;align-items:center;justify-content:center;text-shadow:0 2px 20px rgba(30,20,12,.8)"><div>${t}</div></div>`,f+'.png',true);
jobs.push(()=>ff(['-ss',ss,'-t',r,'-i',`${D}/${c}.vid`,'-loop','1','-framerate','30','-t',d,'-i',f+'.png','-filter_complex',`[0:v]setpts=${d/r}*(PTS-STARTPTS),framerate=fps=30,${C},tpad=stop_mode=clone:stop_duration=1[v];[1:v]format=rgba,fade=in:st=0.15:d=0.45:alpha=1[t];[v][t]overlay=shortest=1,format=yuv420p`,'-t',d,'-r','30','-an','-threads','2','-c:v','libx264','-preset','veryfast','-crf','17',f+'.mp4'].map(String)))}
await shot(`<style>body{background:${g.fin[0]}}</style><div style="position:absolute;left:70px;right:70px;top:640px;font-size:124px;line-height:1.02">${g.fin[1]}</div><div style="position:absolute;left:440px;top:1240px;width:200px;height:216px;background:url(data:image/png;base64,${s('logo-crema.png')}) center/contain no-repeat"></div>`,`${T}/${n}-fin.png`)}
await b.close();
await Promise.all([0,1,2].map(async()=>{while(jobs.length)await jobs.shift()()}));
for(const n of N){const k=G[n].tomas,d=k.reduce((a,t)=>a+t[3],0),I=k.flatMap((_,i)=>['-i',`${T}/${n}-${i}.mp4`]);
await ff([...I,'-loop','1','-framerate','30','-t','3.6','-i',`${T}/${n}-fin.png`,'-filter_complex',`${k.map((_,i)=>`[${i}:v]`).join('')}concat=n=${k.length},settb=1/30[a];[${k.length}:v]format=yuv420p,settb=1/30[e];[a][e]xfade=fade:duration=0.6:offset=${(d-0.7).toFixed(2)},format=yuv420p`,'-r','30','-c:v','libx264','-preset','veryfast','-crf','20','-maxrate','9M','-bufsize','18M','-movflags','+faststart','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',path.join(__dirname,'..',n+'.mp4')])}
})().catch(e=>{console.error(e);process.exit(1)});
