// Ori en caricatura, con sus productos. Uso: node ilustraciones-sano/fuente/ori.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const l=f=>fs.readFileSync(path.join(__dirname,'../..',f)).toString('base64');
const css=`<meta charset=utf-8><style>@font-face{font-family:C;font-weight:700;src:url(data:font/woff2;base64,${l('carrusel-enero/fuente/cormorant-garamond-latin-700-normal.woff2')})}body{margin:0;overflow:hidden}svg{display:block}</style>`;
const pr=(k,x,y,w)=>`<image href="data:image/png;base64,${l('ilustraciones-sano/'+k+'.png')}" x=${x} y=${y} width=${w} height=${w/1.3} />`;
const L=(d,c,w,x='')=>`<path d="${d}" fill=none stroke="${c}" stroke-width=${w} stroke-linecap=round stroke-linejoin=round ${x} />`;
const H='#33221B',H2='#5A3D2E',P='#F3CFB3',PS='#E2B093',V='#6D5741',VS='#56452F',X='#4B2F25';
const defs=`<defs><linearGradient id=ha x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#3A271F"/><stop offset=1 stop-color="#2A1B15"/></linearGradient><linearGradient id=ve x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#7A6249"/><stop offset=1 stop-color="#645039"/></linearGradient><radialGradient id=ru><stop offset=0 stop-color="#E58F7C" stop-opacity=.55 /><stop offset=1 stop-color="#E58F7C" stop-opacity=0 /></radialGradient></defs>`;
const ojo=(x,m)=>`<g transform="translate(${x} 446) scale(${m*1.22} 1.3)"><path d="M-31 4Q-8 -23 29 -3Q8 20 -31 4Z" fill="#FFFDF8"/><circle cx=0 cy=-1 r=14.5 fill="#8A5A34"/><circle cx=0 cy=-1 r=7.5 fill="#24150F"/><circle cx=${5*m} cy=-6 r=4.2 fill="#fff"/>${L('M-33 5Q-9 -25 30 -4L37 -8',H,5)}${L('M-24 12Q4 22 25 2',PS,3)}</g>`;
const mano=m=>`<g transform="translate(540 0) scale(${m} 1)"><path d="M-172 978Q-150 930 -108 934L-84 1030Q-128 1062 -168 1040Z" fill="${P}"/>${[0,1,2,3].map(i=>`<rect x=${-122+i*2} y=${936+i*25} width=${70-i*5} height=25 rx=12.5 fill="${P}" stroke="${PS}" stroke-width=2.5 />`).join('')}</g>`;
const brazo=m=>`<g transform="translate(540 0) scale(${m} 1)"><path d="M-250 960Q-216 1080 -96 1046L-104 950Q-160 960 -178 900Z" fill="${P}"/><path d="M-158 690Q-262 712 -284 838Q-300 930 -272 992Q-216 1002 -158 942L-140 800Z" fill="url(#ve)"/><path d="M-276 960Q-272 1010 -258 1014Q-200 1010 -146 950L-164 914Q-214 968 -276 960Z" fill="#7F674D"/>${L('M-168 790Q-196 860 -188 930',VS,4,'opacity=.6')}</g>`;
const ori=`${defs}
<path d="M540 190C396 184 338 300 344 430C350 520 296 560 300 640C304 700 270 730 282 800C290 850 262 880 292 930C330 950 350 930 372 944C410 950 440 930 452 890L628 890C640 930 670 950 708 944C730 930 750 950 788 930C818 880 790 850 798 800C810 730 776 700 780 640C784 560 730 520 736 430C742 300 684 184 540 190Z" fill="url(#ha)"/>
<path d="M486 570H594V700Q540 760 486 700Z" fill="${PS}"/>
<path d="M382 690Q450 676 488 660Q540 720 592 660Q630 676 698 690L720 1180H360Z" fill="url(#ve)"/>
<path d="M478 658Q500 700 540 822Q580 700 602 658Q594 640 592 610H488Q486 640 478 658Z" fill="${P}"/><path d="M488 596Q540 660 592 596V622Q540 690 488 622Z" fill="${PS}" opacity=.75 />
<path d="M480 652Q440 672 424 690L486 770L536 826Q520 730 480 652ZM600 652Q640 672 656 690L594 770L544 826Q560 730 600 652Z" fill="#7F674D"/>${L('M540 826V1000',VS,4)}<circle cx=552 cy=866 r=6 fill="#C4A276"/><circle cx=552 cy=916 r=6 fill="#C4A276"/>
<rect x=364 y=1046 width=352 height=50 rx=6 fill="#B88A56"/>
${brazo(1)}${brazo(-1)}
<path d="M398 402C394 296 462 240 540 240S686 296 682 402C688 484 678 540 644 580C612 614 576 628 540 628S468 614 436 580C402 540 392 484 398 402Z" fill="${P}"/>
<circle cx=450 cy=522 r=50 fill="url(#ru)"/><circle cx=630 cy=522 r=50 fill="url(#ru)"/>
${ojo(474,-1)}${ojo(606,1)}
${L('M424 394Q460 366 514 386',X,10)}${L('M656 394Q620 366 566 386',X,10)}
${L('M514 498Q506 520 527 522M553 522Q574 520 566 498',PS,5)}${L('M529 523Q540 530 551 523','#C98A6E',4)}
<path d="M480 556Q514 552 540 556Q566 552 600 556Q576 596 540 596T480 556Z" fill="#C9756B"/><path d="M490 560Q540 572 590 560Q572 580 540 580T490 560Z" fill="#FFFDF8"/>${L('M474 552Q482 558 490 559Q540 571 590 559Q598 558 606 552','#9C5048',4.5)}${L('M462 546Q466 556 474 560M618 546Q614 556 606 560',PS,4)}<circle cx=652 cy=500 r=3.6 fill="#8A5A44"/>
<path d="M576 222C460 200 366 280 372 420C376 500 326 550 326 630C330 690 296 730 310 800C318 850 300 880 330 916C372 920 420 890 418 830C416 780 446 750 438 690C432 640 398 610 402 540C404 500 398 470 404 430C414 350 440 290 576 222Z" fill="url(#ha)"/>
<path d="M560 222C650 210 714 290 708 420C704 500 754 550 754 630C750 690 784 730 770 800C762 850 780 880 750 916C708 920 660 890 662 830C664 780 634 750 642 690C648 640 682 610 678 540C676 500 682 470 676 430C666 350 640 270 560 222Z" fill="url(#ha)"/>
<path d="M404 440C410 340 478 312 566 280C626 300 664 350 676 440C716 260 640 200 556 200C450 200 372 270 404 440Z" fill="#35231C"/>${L('M566 226Q560 252 566 280',H2,3,'opacity=.9')}
${L('M546 234C450 250 392 320 392 430C392 510 348 560 350 640C352 700 322 740 334 800','#5A3D2E',5,'opacity=.8')}${L('M510 226C420 250 380 320 382 410','#5A3D2E',4,'opacity=.6')}${L('M384 610C376 680 410 710 398 780C390 820 372 840 380 880','#5A3D2E',5,'opacity=.7')}${L('M584 236C660 260 690 340 690 430C690 510 732 560 730 640C728 700 758 740 746 800','#5A3D2E',5,'opacity=.8')}${L('M696 610C704 680 670 710 682 780C690 820 708 840 700 880','#5A3D2E',5,'opacity=.7')}`;
const todo=ori+pr('lavender-soul',350,758,380)+mano(1)+mano(-1);
const N=[['ori-caricatura',0,`<svg width=1080 height=1350 viewBox="140 150 800 1000">${todo}</svg>`],
['ori-hola',1,`<svg width=1080 height=1350><rect width=1080 height=1350 fill="#F9F2E4"/><circle cx=540 cy=640 r=440 fill="#C6A291" opacity=.45 /><g transform="translate(0 30)">${todo}</g><rect y=1130 width=1080 height=220 fill="#C4A276"/><rect y=1130 width=1080 height=14 fill="#D5B78E"/>${L('M0 1230Q300 1216 560 1232T1080 1226','#AD8A5E',3,'opacity=.6')}${L('M0 1300Q340 1312 700 1296T1080 1304','#AD8A5E',3,'opacity=.6')}${pr('sano-glow',-45,952,310)}${pr('luna-sage',130,1100,280)}${pr('vanilla-dreams',800,955,300)}${pr('clay-balance',690,1100,280)}<text x=540 y=140 font-family=C font-weight=700 font-size=124 fill="#5B4C3C" text-anchor=middle>Hola, soy Ori</text></svg>`]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});for(const [n,f,h] of N){await p.setContent(css+h);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,'..',n+'.png'),omitBackground:!f})}await b.close()})();
