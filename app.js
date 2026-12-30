/* SPINBACK · v8 · só canvas 2D e CSS: nada depende de WebGL */
(()=>{
const K=window.KIT,$=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,cel=matchMedia('(max-width:900px)'),B=document.body;
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),suave=t=>t*t*(3-2*t);

/* links, aviso e cópia */
$$('[data-zap]').forEach(a=>{a.href=`https://wa.me/${K.whatsapp}?text=${encodeURIComponent(K.mensagem)}`;a.target='_blank';a.rel='noopener'});
$$('[data-presskit]').forEach(a=>{a.href=K.presskit;a.target='_blank';a.rel='noopener'});
let ta;const avisa=t=>{const a=$('#aviso');a.textContent=t;a.classList.add('on');clearTimeout(ta);ta=setTimeout(()=>a.classList.remove('on'),2400)};
const copia=async(t,m)=>{try{await navigator.clipboard.writeText(t);avisa(m)}catch{prompt('Copie o texto:',t)}};
$('#copiar').onclick=()=>copia($$('#release p').map(p=>p.textContent.trim()).join('\n\n'),'Release copiado');
$('#email').onclick=()=>copia(K.email,'E-mail copiado');
$('#vermais').onclick=e=>{const b=e.currentTarget,a=$('#resto').classList.toggle('on');$('span',b).textContent=a?'Ver menos':'Ver mais';$('i',b).textContent=a?'−':'+';b.setAttribute('aria-expanded',a)};
$('#voltar').onclick=()=>scrollTo({top:0,behavior:calmo?'auto':'smooth'});

/* listas */
const fmt=n=>'+'+n.toLocaleString('pt-BR'),nb=([n,t])=>`<p><b data-n="${n}">${fmt(n)}</b>${t}</p>`;
$('#colunas').innerHTML=K.plataformas.map(p=>`<article class="num"><h3>${p.nome}</h3>${nb(p.itens[0])}<div>${p.itens.slice(1).map(nb).join('')}</div></article>`).join('');

/* músicas: a capa solta o vinil */
const F=K.faixas,palcoC=$('#capapalco'),player=$('#player');let fi=-1;
$('#tracks').innerHTML=F.map((f,i)=>`<button data-i="${i}">${f.nome}</button>`).join('');
const faixa=i=>{if(i===fi)return;const f=F[fi=i];const troca=()=>{const c=$('#capa');c.src=`assets/capas/${f.capa}.webp`;c.alt=`Capa de ${f.nome}`;palcoC.classList.remove('troca')};
 if(palcoC.dataset.ok&&!calmo){palcoC.classList.add('troca');clearTimeout(faixa.t);faixa.t=setTimeout(troca,380)}else{palcoC.dataset.ok=1;troca()}
 $$('#tracks button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));$('#anota').textContent=f.nota||f.artistas;$('#aselo').textContent=`${f.nota?f.artistas+' · ':''}${f.selo}, ${f.ano}`;
 const a=$('#abrir');a.innerHTML=`Abrir no ${f.spotify?'Spotify':'Apple Music'} <i>↗</i>`;a.href=f.spotify?`https://open.spotify.com/track/${f.spotify}`:`https://music.apple.com/br/album/${f.apple}`;player.hidden=true;player.innerHTML='';palcoC.classList.remove('toca')};
faixa(0);$('#tracks').onclick=e=>{const b=e.target.closest('button');if(b)faixa(+b.dataset.i)};
$('#ouvir').onclick=()=>{const f=F[fi];player.innerHTML=`<iframe class="${f.spotify?'':'apple'}" title="Player: ${f.nome}" allow="autoplay; encrypted-media" src="${f.spotify?`https://open.spotify.com/embed/track/${f.spotify}?theme=0`:`https://embed.music.apple.com/br/album/${f.apple}&theme=light`}"></iframe>`;player.hidden=false;palcoC.classList.add('toca')};
$('#setsgrade').innerHTML=K.sets.map((s,i)=>`<a class="set set-${s.img}" data-set="${i}"><video muted loop playsinline preload="none" poster="assets/sets/${s.img}.webp" src="assets/video/set-${s.img}.mp4"></video><span class="filtro" aria-hidden="true"></span><span class="set-pe"><b>${s.nome}</b><small>${s.detalhe} · ${s.tempo}</small></span><span class="set-ver" aria-hidden="true">▶</span></a>`).join('');
$$('.set').forEach(a=>{const m=e=>{const r=a.getBoundingClientRect();a.style.setProperty('--mx',(e.clientX-r.left)+'px');a.style.setProperty('--my',(e.clientY-r.top)+'px')};a.addEventListener('pointerenter',m);a.addEventListener('pointermove',m)});
$('#listaredes').innerHTML=K.redes.map(r=>`<li><a href="${r.url}" target="_blank" rel="noopener"><i>↗</i><b>${r.nome}</b><span>${r.dado}</span></a></li>`).join('');

/* sets: o YouTube recusa o player em endereço local; lá abre em outra aba */
const tela=$('#tela'),local=/^(localhost|127\.|$)/.test(location.hostname);
$$('[data-set]').forEach(a=>{const s=K.sets[a.dataset.set];a.href=`https://www.youtube.com/watch?v=${s.yt}`;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',`Assistir: ${s.nome}`);
 a.onclick=e=>{if(local||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();$('div',tela).innerHTML=`<iframe title="${s.nome}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/${s.yt}?autoplay=1&rel=0"></iframe>`;tela.showModal()}});
tela.addEventListener('close',()=>$('div',tela).innerHTML='');$('#fechar').onclick=()=>tela.close();tela.onclick=e=>{if(e.target===tela)tela.close()};

/* entradas */
if(!calmo){B.classList.add('mov');
 $$('.titulo').forEach(t=>{t.setAttribute('aria-label',t.textContent);let n=0;const corta=no=>[...no.childNodes].forEach(c=>{if(c.nodeType===1)return corta(c);const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(w=>{if(!w.trim()){if(w)f.append(' ');return}const a=document.createElement('span'),b=document.createElement('span');a.className='pal';a.ariaHidden='true';b.textContent=w;b.style.setProperty('--n',n++);a.append(b);f.append(a)});c.replaceWith(f)});corta(t)});
 $$('.lead,.resto p,.ficha div,.charts-lista li,.charts-pe p,.num,.tracks button,.agora,.musicas .acoes,.links,.set,.praca,.redes li,.contato,.bio .acoes').forEach(e=>{e.dataset.e='';e.style.setProperty('--n',Math.min(5,[...e.parentNode.children].indexOf(e)))});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('v')}}),{rootMargin:'0px 0px -7% 0px'});$$('.titulo,[data-e]').forEach(e=>io.observe(e));
 const conta=e=>{const f=+e.dataset.n,t0=performance.now();const q=t=>{const k=lim((t-t0)/1500);e.textContent=fmt(Math.round(f*(1-(1-k)**4)));if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
 const on=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){on.unobserve(e.target);conta(e.target)}}),{threshold:.4});$$('[data-n]').forEach(e=>on.observe(e));
}

/* retrato em anéis: cada anel gira para um lado e todos se encaixam no meio da tela; arrastar dá um "scratch" */
const dc=$('#disco'),dx=dc.getContext('2d'),foto=new Image();foto.src='assets/fotos/disco.webp';const AN=8;let dk='',mexe=0,vmexe=0,px=null;
foto.onload=()=>dk='';dc.addEventListener('contextrestored',()=>dk='');
const tamD=()=>{const w=dc.clientWidth*Math.min(devicePixelRatio||1,2);dc.width=dc.height=Math.round(w);dk=''};
const pintaD=p=>{const k=p.toFixed(4)+mexe.toFixed(2);if(k===dk||!foto.naturalWidth)return;dk=k;const W=dc.width,R=W/2;dx.setTransform(1,0,0,1,0,0);dx.clearRect(0,0,W,W);
 for(let i=0;i<AN;i++){const r=R*(1-i*.105),a=(1-p)*(i%2?-1:1)*(1.1+i*.42)+mexe*(1-i/AN)*(i%2?-.5:1);dx.save();dx.translate(R,R);dx.beginPath();dx.arc(0,0,r-1,0,7);dx.clip();dx.rotate(a);dx.drawImage(foto,-R,-R,W,W);dx.restore();
  const f=1-Math.pow(p,6)*.75;dx.beginPath();dx.arc(R,R,r-1,0,7);dx.lineWidth=W/420;dx.strokeStyle=`rgba(181,18,27,${f})`;dx.stroke()}};
dc.onpointermove=e=>{if(px!==null&&!calmo)vmexe+=lim((e.clientX-px)*.0012,-.05,.05);px=e.clientX};dc.onpointerleave=()=>px=null;

/* AO VIVO na letra Archivo larga; o vídeo sai de dentro do O (contornos: fonte/v7/glifos.py) */
const GL={A:["M15 0 353 688H580L918 0H697L645 110H277L225 0Z","M345 259H577L515 399Q511 408 504 426Q497 443 489 462Q481 482 475 498Q469 515 465 523H458Q451 505 441 481Q431 457 423 435Q414 413 407 399Z"],O:["M506 -12Q368 -12 266 30Q165 73 110 152Q55 232 55 344Q55 456 110 536Q165 615 266 658Q368 700 506 700Q646 700 747 658Q848 615 903 536Q958 456 958 344Q958 232 903 152Q848 73 747 30Q646 -12 506 -12Z","M506 139Q560 139 605 152Q649 165 681 190Q713 215 731 252Q748 288 748 333V357Q748 401 731 437Q713 473 681 498Q649 523 605 536Q560 549 506 549Q452 549 408 536Q364 523 331 498Q299 473 282 437Q265 401 265 357V333Q265 288 282 252Q299 215 331 190Q364 165 408 152Q452 139 506 139Z"],V:["M344 0 13 688H239L389 353Q399 334 410 305Q421 277 433 248Q445 219 453 196H460Q468 217 478 245Q489 273 501 301Q513 330 523 353L675 688H892L560 0Z"],I:["M85 0V688H288V0Z"]};
const LARG={A:[15,918,933],O:[55,958,1013],V:[13,892,904],I:[85,288,373]},CAP=688,GP={},FURO=new Path2D(GL.O[1]);for(const k in GL){GP[k]=new Path2D;GL[k].forEach(d=>GP[k].addPath(new Path2D(d)))}
const pal=$('.abre-palco'),ab=$('.abre-set'),cv=$('canvas',pal),cx=cv.getContext('2d'),vivo=$('.vivo');let AV=null;
const montaAV=()=>{const W=cv.clientWidth,H=cv.clientHeight,dp=Math.min(devicePixelRatio||1,1.5);if(!W)return;cv.width=W*dp;cv.height=H*dp;
 const linha=t=>{let x=0;const g=[...t].map(l=>{if(l===' '){x+=190;return null}const q={l,x};x+=LARG[l][2]-34;return q}).filter(Boolean),a=g[0].x+LARG[g[0].l][0],z=g.at(-1),b=z.x+LARG[z.l][1],mg=W*(cel.matches?.045:.03),u=(W-2*mg)/(b-a);return{g:g.map(q=>({...q,X:mg+(q.x-a)*u})),u,cap:CAP*u}};
 const ls=cel.matches?[linha('AO'),linha('VIVO')]:[linha('AO VIVO')],vao=W*.05,alt=ls.reduce((s,l)=>s+l.cap,0)+vao*(ls.length-1);let y=(H-alt)/2,n=0;ls.forEach(l=>{y+=l.cap;l.y=y;y+=vao;l.g.forEach(q=>q.n=n++)});
 const o=ls[0].g[1],u=ls[0].u,c=[o.X+506.5*u,ls[0].y-344*u],a=241*u,b=205*u,S=Math.hypot(W/2/a,H/2/b)*1.06;AV={W,H,dp,ls,c,a,b,S,f:[(S*c[0]-W/2)/(S-1),(S*c[1]-H/2)/(S-1)],k:''}};
const pintaAV=(q,p)=>{if(!AV)return;const k=q.toFixed(4)+p.toFixed(4);if(k===AV.k)return;AV.k=k;const{W,H,dp,ls,c,a,b,f}=AV,S=Math.exp(Math.log(AV.S)*p);
 cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);
 const hx=f[0]+S*(c[0]-f[0]),hy=f[1]+S*(c[1]-f[1]),l=Math.max(0,hx-a*S),r=Math.min(W,hx+a*S),t=Math.max(0,hy-b*S),d=Math.min(H,hy+b*S),foco=cel.matches?[.55,.37]:[.6,.36];
 let v=Math.max(Math.pow(cel.matches?.46:.34,1-p),(r-l)/W,(d-t)/H);v=Math.min(1,v+.004);const x0=Math.min(l,Math.max(r-v*W,hx-foco[0]*v*W)),y0=Math.min(t,Math.max(d-v*H,hy-foco[1]*v*H));
 vivo.style.transform=p>=1?'':`translate(${x0.toFixed(1)}px,${y0.toFixed(1)}px) scale(${v.toFixed(4)})`;if(p>=1)return;
 cx.setTransform(dp,0,0,dp,0,0);cx.fillStyle='#F4F3F0';cx.fillRect(0,0,W,H);
 ls.forEach(L=>{const s=L.u*S;cx.save();if(q<1){cx.beginPath();cx.rect(0,L.y-L.cap*1.06,W,L.cap*1.1);cx.clip()}
  L.g.forEach(g=>{const e=1-Math.pow(1-lim((q-g.n*.07)/.55),4);cx.save();cx.transform(s,0,0,-s,f[0]+S*(g.X-f[0]),f[1]+S*(L.y+(1-e)*L.cap*1.15-f[1]));cx.fillStyle='#B5121B';cx.fill(GP[g.l],'evenodd');if(L===ls[0]&&g===L.g[1]){cx.globalCompositeOperation='destination-out';cx.fill(FURO)}cx.restore()});cx.restore()})};

/* vídeos: só tocam na tela */
const hv=$('#hv');if(!calmo){hv.src=`assets/video/hero${cel.matches?'-cel':''}.mp4`;hv.onplaying=()=>hv.classList.add('on');
 [[hv,$('.hero')],[vivo,ab],...$$('.set video').map(v=>[v,v])].forEach(([v,e])=>new IntersectionObserver(([x])=>{if(x.isIntersecting)v.play().catch(()=>{});else v.pause()},{rootMargin:e===ab?'150%':'10%'}).observe(e));
 /* aquece o vídeo do AO VIVO logo após a abertura: abrir o decodificador na hora travava a rolagem */
 addEventListener('load',()=>setTimeout(()=>{if(!vivo.paused)return;vivo.preload='auto';vivo.play().then(()=>{if(ab.getBoundingClientRect().top>innerHeight*2.5)vivo.pause()}).catch(()=>{})},1200))}

/* fotos: uma roda gira com a rolagem; a foto do alto fica inteira e sem filtro */
const roda=$('#roda'),figs=$$('figure',roda),secF=$('.fotos');let RD=null;
const montaR=()=>{const W=roda.clientWidth,H=roda.clientHeight,c=cel.matches;RD={k:'',R:c?W*2.1:Math.max(W*1.05,1100),passo:c?27:29};figs.forEach(f=>{const i=$('img',f),ar=i.getAttribute('width')/i.getAttribute('height'),w=Math.min(H*(ar>1?.8:.94)*ar,W*(c?.84:.56));f.style.width=w+'px';f.style.height=w/ar+'px';f._h=w/ar})};
const pintaR=pos=>{const k=pos.toFixed(4);if(!RD||RD.k===k)return;RD.k=k;const H=roda.clientHeight;figs.forEach((f,i)=>{const d=i-pos,g=d*RD.passo,a=g*Math.PI/180;f.style.transform=`translate(-50%,-50%) translate(${(Math.sin(a)*RD.R).toFixed(1)}px,${(H/2+(1-Math.cos(a))*RD.R).toFixed(1)}px) rotate(${g.toFixed(2)}deg)`;f.style.setProperty('--f',lim(Math.abs(d)*1.5).toFixed(3));f.style.zIndex=10-Math.round(Math.abs(d)*2)})};

/* giro: a foto chega em desfoque de rotação vermelho e para no lugar; o mouse gira de novo */
const giros=$$('[data-giro]').map(e=>({e,b:$('.borrao',e),v:0,m:0}));giros.forEach(o=>{if(!calmo)o.e.onpointerenter=()=>o.m=1});
const dup=$('#dupla'),fan=$('.fantasma');let dxm=0,dxa=0;if(!calmo)$('.booking').onpointermove=e=>dxm=(e.clientX/innerWidth-.5)*2;

/* rolagem: um laço só */
const fr=$('.frase'),des=$$('[data-desliza]'),topo=$('#topo'),hero=$('.hero'),gel=$('.gel'),vin=$('.vinil'),mus=$('.musicas');let nq=0,y0=scrollY,ang=0;
const laco=()=>{const h=innerHeight,y=scrollY,dy=y-y0;y0=y;topo.classList.toggle('cheio',y>hero.offsetHeight-h*.2);if(Math.abs(dy)>3)topo.classList.toggle('some',dy>0&&y>h);
 if(y<hero.offsetHeight&&!calmo)gel.style.setProperty('--g',(suave(lim((y-h*.04)/(h*.62)))*125).toFixed(2)+'%');
 giros.forEach(o=>{const r=o.e.getBoundingClientRect();if(r.top>h||r.bottom<0)return;o.m*=.955;if(o.m<.004)o.m=0;const p=calmo?0:1-suave(lim((h*.98-r.top)/(h*.72))),q=Math.max(p,Math.sin(o.m*Math.PI)*.9);if(q!==o.v){o.v=q;o.b.style.opacity=Math.min(1,q*1.5).toFixed(3);o.b.style.transform=`scale(1.32) rotate(${(-q*38).toFixed(2)}deg)`}});
 let r=fr.getBoundingClientRect();if(r.top<h&&r.bottom>0){const m=(r.top+r.height/2-h/2)/h;if(!calmo&&!cel.matches)des.forEach(e=>e.style.transform=`translate3d(${(Math.max(0,m)*e.dataset.desliza*14).toFixed(2)}vw,0,0)`);
  const q=dc.getBoundingClientRect(),p=calmo?1:suave(lim((h-q.top)/(h*.5+q.height*.5)));vmexe*=.9;mexe=(mexe+vmexe)*.94;if(Math.abs(mexe)<.002)mexe=0;pintaD(p)}
 r=mus.getBoundingClientRect();if(r.top<h&&r.bottom>0&&!calmo){ang+=dy*.12+(palcoC.classList.contains('toca')?2.4:.35);vin.style.setProperty('--a',ang.toFixed(1)+'deg')}
 r=ab.getBoundingClientRect();if(r.top<h&&r.bottom>0){const p=calmo?1:lim((-r.top/(r.height-h)-.06)/.7);if(AV&&++nq%12===0)AV.k='';/* o navegador pode descartar o canvas sem avisar */pintaAV(calmo?1:lim((h-r.top)/(h*.95)),p);pal.classList.toggle('aberto',p>.9)}
 r=secF.getBoundingClientRect();if(r.top<h&&r.bottom>0)pintaR(lim((-r.top+h*.25)/((r.height-h)+h*.25))*(figs.length-1+.5)-.5);
 r=dup.getBoundingClientRect();if(r.top<h&&r.bottom>0&&!calmo){dxa+=(dxm-dxa)*.07;const p=lim((r.top+r.height/2-h/2)/h,-1,1);fan.style.transform=`translate3d(${(-13+dxa*5-p*14).toFixed(2)}%,${(p*3).toFixed(2)}%,0) scale(1.05)`}
 requestAnimationFrame(laco)};
const mede=()=>{montaAV();tamD();montaR()};mede();document.fonts.ready.then(mede);addEventListener('load',mede);let tr;addEventListener('resize',()=>{clearTimeout(tr);tr=setTimeout(mede,100)});
requestAnimationFrame(laco);

/* carregamento: o disco gira, volta e se fecha como uma íris, revelando a abertura */
$$('.arcos').forEach(s=>s.innerHTML=[...Array(9)].map((_,i)=>{const r=14+i*4.2,c=2*Math.PI*r,a=.3+.13*((i*7)%5)/4;return`<circle cx="50" cy="50" r="${r}" stroke-width="${i%3?.22:.45}" stroke-dasharray="${c*a} ${c*(.5-a)}" transform="rotate(${(i*23)%70-20} 50 50)"/>`}).join(''));
const lo=$('#loader'),arc=$('.arcos',lo),ll=$('img',lo);let fim=false;const acaba=()=>{if(fim)return;fim=true;B.classList.remove('carregando');lo.classList.add('fim')};
const abre=()=>{if(calmo||scrollY>40){acaba();return}
 arc.animate([{transform:'rotate(0)',easing:'cubic-bezier(.3,0,.6,1)'},{transform:'rotate(160deg)',offset:.6,easing:'cubic-bezier(.6,0,.1,1)'},{transform:'rotate(-140deg)'}],{duration:2300,fill:'forwards'});
 ll.animate([{clipPath:'inset(-5% 100% -5% 0)'},{clipPath:'inset(-5% -2% -5% 0)'}],{duration:1000,delay:100,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'});
 setTimeout(()=>{if(fim)return;B.classList.remove('carregando');lo.animate([{clipPath:'circle(75% at 50% 50%)'},{clipPath:'circle(0% at 50% 50%)'}],{duration:950,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=acaba},1500)};
Promise.all([ll.decode(),Promise.race([$('.hero picture img').decode().catch(()=>{}),new Promise(r=>setTimeout(r,2500))])]).then(abre,acaba);setTimeout(acaba,7000);
})();
