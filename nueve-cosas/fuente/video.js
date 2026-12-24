// Cuadros del Reel (1080x1920, 30 fps). Uso: node video.js <carpeta> <parte> <partes>
const {chromium}=require('playwright'),C=require('./comun.js'),[O,k,n]=[process.argv[2],+process.argv[3],+process.argv[4]];
const P=[[2.4,C.portada(1920)],...C.L.map((_,i)=>[1.4,C.lam(i,1920)]),[2.8,C.fin(1920)]];let t=0;const E=P.map(([d])=>{const a=t;t+=d;return[a,t]}),N=Math.round(t*30);
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});await p.setContent(C.css(1920)+P.map(x=>x[1]).join(''));await p.evaluate(async()=>{await document.fonts.ready;document.querySelectorAll('.a1,.a2,.a3').forEach(e=>{if(e.tagName=='SPAN')e.style.display='inline-block'})});
for(let f=Math.floor(N*k/n);f<Math.floor(N*(k+1)/n);f++){await p.evaluate(([E,t])=>{const S=[...document.querySelectorAll('section')],c=x=>Math.max(0,Math.min(1,x)),q=x=>1-(1-c(x))**3,bk=x=>{x=c(x)-1;return 1+2.4*x*x*x+1.4*x*x};S.forEach((s,i)=>{const[a,b]=E[i],u=t-a,on=t>=a&&t<b+.25;s.style.visibility=on?'visible':'hidden';if(!on)return;s.style.zIndex=i;
s.style.transform=i&&u<.22?`translateX(${1080*(1-q(u/.22))}px)`:'';const w=(e,d,o)=>{e&&(e.style.clipPath=`inset(-20% ${100*(1-c((u-d)/o))}% -20% 0)`)},z=i?.1:-.5;
w(s.querySelector('.a1'),z,.28);w(s.querySelector('.a2'),z+.2,.3);w(s.querySelector('.a3'),z+.5,.3);const r=s.querySelector('.ry');w(r,i?.5:.3,.35);
s.querySelectorAll('.ch').forEach((e,j)=>e.style.transform=`scale(${Math.max(.01,bk((u-(i?.15:.5)-j*.12)/.35))}) rotate(${i?0:Math.sin(t*4+j)*6}deg)`);
const g=s.querySelector('.fo');if(g)g.style.transform=`scale(${1+.045*u})`})},[E,f/30]);await p.screenshot({path:`${O}/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}await br.close();if(!k)console.log(t,N)})();
