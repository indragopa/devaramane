// Each paper model uses the same 600-unit stage and a hinge at its base.
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const svg=(body,box="0 0 600 600")=>`<svg viewBox="${box}" aria-hidden="true">${body}</svg>`;
const poly=(fill,points)=>`<polygon fill="${fill}" points="${points}"/>`;
const colors=[['#1e594b','#103e38'],['#7b9980','#4b7664'],['#eaa039','#c47624'],['#39816a','#226554'],['#de693b','#ad4326']];
function leaf(x,y,a,s,c){
 const [l,r]=colors[c];
 return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0 Q-55 -43 0 -126" fill="${l}"/><path d="M0 0 Q54 -66 0 -126" fill="${r}"/><path d="M0 0V-126" stroke="#fff5" stroke-width="1.4"/></g>`
}
function branch(c){
 return svg(`<path d="M98 410Q125 215 73 57" fill="none" stroke="#365847" stroke-width="4"/>`+repeat(9,i=>leaf(103-(i-5)**2*.86,387-i*36,(i%2?46:-52)-i*2,1.3-i*.069,[c,3,c,1][i%4]))+leaf(78,80,-18,.77,c),' -40 -30 290 435')
}
function bird(){
 return svg(poly('#a6361e','81,112 204,13 165,125')+poly('#ef6b34','6,80 41,54 111,120 79,116 39,65')+poly('#b83e20','40,54 79,116 98,123')+poly('#dc5025','76,107 160,102 236,73 132,147')+poly('#ff9752','76,107 132,147 159,102')+`<g class="wing">${poly('#fe8244','89,110 58,0 163,102')}${poly('#ffb16a','58,0 133,118 163,102')}${poly('#d75c2e','89,110 133,118 58,0')}</g>`,'0 0 240 155')
}
function book(){
 return repeat(2,j=>`<g transform="translate(300 480) scale(${j?-1:1} 1)">`+poly('#873821','0,42 260,-36 260,-190 0,-129')+repeat(7,i=>`<g class="folio" style="--i:${i}"><path d="M0 30 Q76 -14 250 -49 L${246-i*6} ${-190-i*12} Q80 ${-170-i*15} 0 -133" fill="${i%2?'#e1c594':'#fff4d9'}" stroke="#c6a374" stroke-width="2"/></g>`)+repeat(6,i=>`<path d="M27 ${-112+i*20} q44 -46 160 -73" fill="none" stroke="#c7a774" stroke-width="3"/>`)+'</g>')+leaf(300,344,-49,1.3,3)+leaf(300,344,42,1.55,0)+leaf(300,344,-8,1.96,1)
}
function models(){
 const faces=repeat(2,j=>`<g transform="translate(${j?600:0} 0) scale(${j?-1:1} 1)"><path d="M76 530L118 366C-80 62 239 28 252 204L284 268L254 277Q264 287 254 295Q263 305 252 310Q258 355 203 347L231 530" fill="${j?'#bb532f':'#205b50'}"/><path d="M176 214q30 23 54 0M216 292l37 3" stroke="#ffdda2" stroke-width="5" fill="none"/>${leaf(121,482,-22,1.5,j?2:1)}${leaf(121,482,34,1,j?4:3)}</g>`)+poly('#fff4db','300,192 254,150 266,128 288,128 300,141 315,128 335,128 346,150');
 const home=poly('#f9e5bb','95,515 95,280 280,120 460,280 460,515')+poly('#dfb173','460,515 460,280 537,241 537,473')+poly('#ab4128','32,313 279,80 488,308 451,319 279,156 79,324')+poly('#e97143','279,80 392,71 568,250 488,308')+`<path fill="#194c42" d="M213 515V351a65 65 0 01130 0V515"/><circle cx="279" cy="225" r="29" fill="#dd7d31"/>`+leaf(429,510,24,1.6,0)+leaf(429,510,-24,1.2,3)+leaf(129,517,-39,1.4,1);
 const mail=poly('#ae4829','55,255 300,73 545,255 545,520 55,520')+`<g class="note"><rect x="101" y="145" width="398" height="345" fill="#fff7dc"/>${leaf(300,307,-40,1,3)}${leaf(300,307,37,1,0)}${leaf(300,307,0,1.16,2)}</g>`+poly('#ec8340','55,255 545,520 55,520')+poly('#f29b51','545,255 55,520 545,520')+poly('#d46331','55,520 300,355 545,520');
 return ['<img src="assets/portrait-cutout.png" alt="">',...[faces,home,book(),mail].map(x=>svg(x))]
}
function hill(i){
 const pts=repeat(181,j=>{let x=j*10;return x+','+(116+64*Math.sin(x/213+i*1.6)+30*Math.cos(x/94+i)+4*Math.sin(j*321.1))+' '});
 return svg(poly(['#cfab6a','#7f9b79','#397969','#174f45','#0f3f38'][i],pts+'1800,460 0,460'),'0 0 1800 460').replace('<svg','<svg preserveAspectRatio="none"')
}
function paperFilm(t,url,wa){
 const k=t===kn;
 const scenes=[
 [t.eyebrow,t.hero,t.intro,'work.html',t.explore],
 [t.manifesto,'“'+t.quote+'”',t.discoverText,'about.html',t.more],
 [t.areas,t.areasTitle,t.areaNames.join(' · '),'work.html',t.allWork],
 [t.booksLabel,t.booksTitle,t.booksText,'books.html',t.viewBooks],
 [t.contact,t.closing,t.closingText,url,wa]];
 return `<section class="reel"><div class="screen">
 <div class="land" aria-hidden="true"><div class="sun"></div>
 ${repeat(3,i=>`<div class="hill h${i}">${hill(i)}</div>`)}
 <div class="set"><div class="twig left">${branch(1)}</div><div class="twig right">${branch(0)}</div>
 ${models().map((m,i)=>`<div class="model m${i}">${m}</div>`).join('')}
 <div class="twig near">${branch(2)}</div><div class="twig edge">${branch(0)}</div>
 <div class="crane">${bird()}</div></div>
 ${repeat(2,i=>`<div class="hill h${i+3}">${hill(i+3)}</div>`)}</div>
 ${scenes.map(([label,title,desc,href,action],i)=>`<article class="script s${i}"><div class="kicker">${label}</div><${i?'h2':'h1'}>${title.split('\n').map((line,j)=>j?'<em>'+line+'</em>':line).join(' ')}</${i?'h2':'h1'}><p>${desc}</p><a href="${href}">${action} <span>↗</span></a>${!i?`<a class="quick" href="${url}">${k?'ಸಂಪರ್ಕಿಸಿ':'WhatsApp'} <span>↗</span></a>`:''}</article>`).join('')}
 <div class="transport"><button class="play" aria-label="${k?'ಪ್ಲೇ':'Play'}">▶︎</button><b>01</b><div class="track"><i></i>${repeat(5,i=>`<button aria-label="${t.nav[i]}" data-step="${i}"></button>`)}</div>05<span>${t.scroll}　↓</span></div></div></section>`
}
let disposeFilm=()=>{};
function startFilm(){
 disposeFilm();
 const reel=document.querySelector('.reel'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(!reel){
  const hero=document.querySelector('.page-hero');
  if(!hero)return;
  hero.insertAdjacentHTML('beforeend',`<div class="pop" aria-hidden="true"><div class="sun"></div><div class="model">${models()[pages.indexOf(current)]}</div><div class="crane">${bird()}</div></div>`);
  const art=hero.querySelector('.pop');
  function fold(){
   const f=reduce.matches?0:Math.min(1,scrollY/hero.offsetHeight);
   art.querySelector('.model').style.transform='perspective(800px) rotateX('+f*87+'deg)';
   art.querySelector('.sun').style.transform='translate(-50%,-50%) rotate('+f*170+'deg)';
   art.querySelector('.crane').style.transform='translate('+f*280+'%,'+f*90+'%) rotate('+f*38+'deg)';
  }
  fold();window.addEventListener('scroll',fold,{passive:true});
  disposeFilm=()=>window.removeEventListener('scroll',fold);
  return
 }
 const all=q=>[...reel.querySelectorAll(q)], one=q=>reel.querySelector(q);
 const cards=all('.script'), pieces=all('.model'), hills=all('.hill'),twigs=all('.twig'),steps=all('[data-step]'),play=one('.play');
 const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>x*x*(3-2*x);
 const tr=(e,v)=>e.style.transform=v;
 let frame,playing=false,time,position=-1,target=0,start,span;
 function draw(p){
  const n=Math.round(p),q=reduce.matches?n:p, wave=Math.sin(q*Math.PI), lift=wave*wave;
  cards.forEach((c,i)=>{
   const d=i-q,r=Math.abs(d),a=ease(clamp((r-.13)/.72)),m=pieces[i];
   c.inert=i!==n;c.style.opacity=1-ease(clamp((r-.21)/.3));
   tr(c,`translateY(-50%) perspective(1000px) translateY(${d*16}%) rotateX(${d*40}deg)`);
   m.style.visibility=r>.86?'hidden':'visible';
   tr(m,`perspective(980px) translateY(${a*9}%) rotateX(${a*(d>0?-90:90)}deg) rotateZ(${d*9}deg)`);
   m.style.opacity=clamp((.86-r)*5);
   steps[i].setAttribute('aria-current',i===n);
  });
  hills.forEach((h,i)=>tr(h,`translate(${-q*(2.3+i*.95)}%,${Math.sin(q*3+i)*6-lift*9}%)`));
  twigs.forEach((b,i)=>tr(b,`rotate(${[-29,23,-54,49][i]+Math.sin(q*4+i)*12}deg) scaleY(${1-lift*.4})`));
  tr(one('.sun'),`translate(-50%,-50%) translate(${-12*Math.sin(q*2)}%,${13*Math.cos(q*2)-12}%) rotate(${q*62}deg) scale(${1+lift*.35})`);
  tr(one('.crane'),`translate(${lift*290+wave*45}%,${-lift*42+20*Math.sin(q*6)}%) rotate(${-13+wave*33}deg) scale(${1+lift*.42})`);
  tr(one('.wing'),`scaleY(${.94+.75*Math.sin(q*17)})`);
  one('.m3').style.setProperty('--angle',Math.min(1,Math.abs(q-3)*2)*12+'deg');
  tr(one('.note'),`translateY(${clamp(4-q)*180}px)`);
  tr(one('.track i'),`scaleX(${p/4})`);
  one('.transport b').textContent='0'+(n+1);
 }
 function seek(p){window.scrollTo({top:start+span*p/4,behavior:'instant'})}
 function pause(){playing=false;play.textContent='▶︎';play.setAttribute('aria-label',language==='kn'?'ಪ್ಲೇ':'Play')}
 function tick(now){
  frame=0;
  if(playing){target=Math.min(4,target+Math.min(70,now-time)/5200);time=now;seek(target);if(target>=4)pause()}
  if(Math.abs(target-position)>.0001){
   position=reduce.matches||playing||position<0||Math.abs(target-position)<.001?target:position+(target-position)*.16;
   draw(position)
  }
  if(playing||Math.abs(target-position)>.0001)schedule()
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(tick)}
 function scroll(){if(!playing){target=clamp((scrollY-start)/span)*4;schedule()}}
 function resize(){start=reel.getBoundingClientRect().top+scrollY-document.querySelector(".header").offsetHeight;span=reel.offsetHeight-one('.screen').offsetHeight;scroll()}
 steps.forEach((b,i)=>b.onclick=()=>{pause();seek(i)});
 play.onclick=()=>{if(playing)return pause();if(target>3.99)target=0;playing=true;time=performance.now();play.textContent='Ⅱ';play.setAttribute('aria-label',language==='kn'?'ವಿರಾಮ':'Pause');schedule()};
 let settle;
 function rest(){
  scroll();clearTimeout(settle);
  if(!playing && Math.abs(target-Math.round(target))>.335)
   settle=setTimeout(()=>{if(!playing && scrollY<start+span)seek(Math.round(target))},320)
 }
 const events={scroll:rest,resize,wheel:pause,touchstart:pause,keydown:pause};
 for(const k in events)window.addEventListener(k,events[k],{passive:true});
 resize();
 disposeFilm=()=>{clearTimeout(settle);cancelAnimationFrame(frame);for(const k in events)window.removeEventListener(k,events[k])}
}
