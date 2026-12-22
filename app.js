(()=>{
const D=window.DATA,L=window.LINKS,PEND=window.PENDING;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const svg=d=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I={home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',calc:'M5 3h14v18H5zM8 7h8M8 12h1M12 12h1M16 12h0M8 16h1M12 16h1M16 16h0',screen:'M3 5h18v11H3zM8 20h8M12 16v4',doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',link:'M14 5h5v5M19 5l-9 9M11 6H5v13h13v-6',grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',ia:'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z',id:'M3 5h18v14H3zM8 12a2 2 0 100-4 2 2 0 000 4M5 16c0-3 6-3 6 0M14 10h5M14 14h5',globe:'M12 3a9 9 0 100 18 9 9 0 000-18M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18',users:'M9 11a3 3 0 100-6 3 3 0 000 6M3 19c0-7 12-7 12 0M16 11a2.5 2.5 0 100-5M17 13c3 0 4 3 4 6'};
const P={
 vitorooms:{n:'VITOROOMS',tabs:[['descubrir','Descubrir','home'],['simulador','Simulador','calc'],['pantallas','Pantallas','screen'],['documentos','Documentos','doc'],['accesos','Demos','link']]},
 vitola:{n:'Vitola Global',tabs:[['inicio','Inicio','home'],['departamentos','Áreas','grid'],['ia','IA','ia'],['documentos','Documentos','doc'],['accesos','Accesos','link']]}};
const DEPTS=[['Administración',6,29,'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3'],['Colaboradores',7,32,I.users],['Legal',6,30,'M12 4v16M6 20h12M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z'],['Finanzas y facturación',7,34,'M18 6a7 7 0 100 12M4 10h9M4 14h9'],['Comercial y ventas',8,36,'M4 19l6-6 4 4 6-8M15 9h5v5'],['Atención al cliente',6,29,'M4 14v-2a8 8 0 0116 0v2M4 13h3v6H4zM17 13h3v6h-3z'],['Marketing y publicidad',6,30,'M4 10v4h3l9 5V5l-9 5zM19 9v6'],['Dirección general',5,28,'M12 3a9 9 0 100 18 9 9 0 000-18M15 9l-2 4-4 2 2-4z'],['Recursos humanos',7,34,I.id],['Gestión y control de oficinas',6,30,'M3 21V8h7v13M10 21V3h8v18M18 11h3v10M2 21h20M6 13h1M13 9h1'],['Informática y desarrollo',6,30,'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16'],['Seguridad y control interno',9,45,'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4']];
const R={crm:[693/438,268/438,166/438],web:[653/433,262/324,184/364],portal:[653/433,262/324,184/364]};
const SETS={web:'Web pública',crm:'CRM',portal:'Portal privado'};
const eur=(n,d=2)=>n.toLocaleString('es-ES',{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:'always'})+' €';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

const app=document.createElement('div');app.id='app';app.hidden=true;app.setAttribute('role','dialog');app.setAttribute('aria-label','Proyecto');
app.innerHTML=`<header class="ah"><a class="rnd" href="#/" aria-label="Volver a la portada">←</a><div class="seg" id="sw" role="navigation" aria-label="Proyecto"></div><button class="rnd find-b" aria-label="Buscar">⌕<span>Buscar</span></button></header><main id="view"></main><div class="dock" role="navigation" aria-label="Secciones"></div><div id="reader" hidden></div><div id="find" hidden></div>`;
document.body.appendChild(app);
const view=$('#view'),reader=$('#reader'),find=$('#find');
let cur='',timer,cleanup=()=>{},pdfTask=null,origin={x:'50%',y:'80%'};
const bento=a=>`<div class="bento">${a.map(([n,t,c=''])=>`<div class="card ${c}"><span>${t}</span><b data-n="${n}">${n}</b></div>`).join('')}</div>`;
function count(){const o=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);const n=+e.target.dataset.n,t0=performance.now();(function f(t){const p=Math.max(0,Math.min(1,(t-t0)/900));e.target.textContent=Math.round(n*(1-(1-p)**3));if(p<1)requestAnimationFrame(f)})(t0)}));if(!still)$$('[data-n]',view).forEach(e=>o.observe(e))}

/* ---------- VITOROOMS ---------- */
const V={};
V['vitorooms/descubrir']=()=>{view.innerHTML=`<div class="wrap">
<div class="two"><div><p class="kick">Inversión inmobiliaria · Alquiler por habitaciones</p><h1>Una vivienda.<br>Múltiples ingresos.<br><em>Tu oportunidad.</em></h1></div>
<div><p class="lead">Participa en viviendas que transformamos para el alquiler por habitaciones. Descubre qué parte del beneficio mensual podrías recibir.</p><p style="margin-top:20px"><a class="go" href="#/vitorooms/simulador">Simular mi inversión <span>→</span></a></p></div></div>
<div class="plan"><div class="film"><video muted playsinline preload="auto" poster="media/floor-a.webp" aria-label="Transformación del plano de una vivienda"><source src="media/floor.mp4" type="video/mp4"><source src="media/floor.webm" type="video/webm"></video>
${[[22.5,1],[40,2],[61,3],[81,4]].map(([x,n])=>`<div class="tag" data-r="${n}" style="left:${x}%;top:17%">Habitación 0${n}<b>540 € <small>/mes</small></b></div>`).join('')}
<div class="tag sum" data-r="5" style="left:50%;top:2%">Neto mensual estimado<b>2.160 €</b></div></div>
<div class="rooms">${[1,2,3,4].map(n=>`<div data-r="${n}">Hab. 0${n}<b>540 €</b></div>`).join('')}<div class="sum" data-r="5">Neto mensual estimado<b>2.160 €</b></div></div>
<div class="bar"><button class="rnd" aria-label="Reproducir">↻</button><input type="range" min="0" max="1000" value="0" aria-label="Fase de la transformación"></div>
<div class="stages"><span>1/3 · Estado inicial</span><span>2/3 · Transformación</span><span>3/3 · Resultado</span></div></div>
<p class="note">Simulación ilustrativa. No es una oferta: rentabilidad y capital no garantizados.</p>
<section class="sec"><h2>Del inmueble <em>al alquiler.</em></h2><div class="rail">${[['Seleccionar','Análisis del inmueble, inversión financiera y demanda.'],['Transformar','Viabilidad, presupuesto, planos y ejecución de la obra.'],['Explotar','Publicación, alquiler individual y seguimiento.'],['Gestionar','Cobros, gastos, mantenimiento e información.']].map(([t,d],i)=>`<article class="card step"><b>0${i+1}</b><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></section>
<section class="sec"><h2>El proyecto, <em>en cifras.</em></h2>${bento([[95,'Funcionalidades identificadas','hi'],[139,'Pantallas principales'],[417,'Diseños adaptados','w2'],[9,'Áreas de gestión en el CRM'],[5,'Perfiles del portal privado'],[7,'Módulos de gestión de IA'],[858,'Permisos de referencia'],[823,'Criterios de aceptación','w2'],[221,'Páginas de documentación','w2 hi']])}</section></div>`;
 const v=$('video',view),r=$('input',view),tags=$$('[data-r]',view),st=$$('.stages span',view);let raf;
 const paint=()=>{const p=v.duration?v.currentTime/v.duration:0;r.value=p*1000;r.style.setProperty('--v',p*100+'%');tags.forEach(t=>t.classList.toggle('on',p>[.34,.5,.66,.82,.93][t.dataset.r-1]));st.forEach((s,i)=>s.classList.toggle('on',i===(p<.12?0:p<.93?1:2)))};
 const loop=()=>{paint();raf=requestAnimationFrame(loop)};loop();
 const play=()=>{v.currentTime=0;v.playbackRate=1.15;v.play().catch(()=>{})};
 $('.bar button',view).onclick=play;r.oninput=()=>{v.pause();if(v.duration)v.currentTime=r.value/1000*(v.duration-.05)};
 const t=still?0:setTimeout(play,700);cleanup=()=>{cancelAnimationFrame(raf);clearTimeout(t)};count()};

V['vitorooms/simulador']=()=>{view.innerHTML=`<div class="wrap"><p class="kick">Escenario ilustrativo · 7,2 % anual estimado · 4 habitaciones · 2.160 €/mes netos</p><h1>Haz tus <em>números.</em></h1>
<div class="sim"><div class="card"><label for="amt">Tu aportación</label><div class="amt"><input id="amt" type="number" inputmode="numeric" min="1000" max="100000" step="100" value="10000"><span>€</span></div><input type="range" min="1000" max="100000" step="500" value="10000" aria-label="Aportación"><div class="chips">${[5000,10000,25000,50000].map(n=>`<button data-a="${n}">${eur(n,0)}</button>`).join('')}</div></div>
<div class="card res"><span>Tu beneficio mensual estimado</span><div class="big" id="mo" aria-live="polite"></div><p id="yr"></p></div>
<div class="card cells"><h3>Tu parte del inmueble</h3><p class="note" style="margin-top:6px">Cada cuadro son 1.000 € de un capital de proyecto de 360.000 €.</p><div class="grid360">${'<i></i>'.repeat(360)}</div></div></div>
<p class="note">Simulación basada en un escenario de demostración: capital del proyecto 360.000 €, inferido de las cifras de la demo. Los 540 € por habitación son una atribución uniforme ilustrativa del neto total, no rentas reales. Importes antes de impuestos personales. Rentabilidad y capital no garantizados: existe riesgo de pérdida e iliquidez.</p></div>`;
 const n=$('#amt'),fit=()=>n.style.width=(n.value.length||1)+.4+'ch',r=$('input[type=range]',view),c=$$('.grid360 i',view);
 const up=(a,from)=>{a=Math.max(0,Math.min(100000,a||0));if(from!==n)n.value=a;fit();r.value=a;r.style.setProperty('--v',Math.max(0,(a-1000)/990)+'%');$('#mo').textContent=eur(a*.006);$('#yr').textContent=`${eur(a*.072)} al año · ${(a/3600).toLocaleString('es-ES',{maximumFractionDigits:2})} % de participación`;c.forEach((e,i)=>e.classList.toggle('on',i<Math.round(a/1000)));$$('[data-a]',view).forEach(b=>b.classList.toggle('on',+b.dataset.a===a))};
 r.oninput=()=>up(+r.value,r);n.oninput=()=>up(+n.value,n);n.onchange=()=>up(Math.max(1000,+n.value));$$('[data-a]',view).forEach(b=>b.onclick=()=>up(+b.dataset.a));up(10000)};

let dev=innerWidth<640?'m':'d';
V['vitorooms/pantallas']=(set,idx)=>{set=D[set]?set:'web';let i=Math.min(D[set].length-1,Math.max(0,+idx||0)),area='';
 const list=D[set],areas=[...new Set(list.map(s=>s[1]))];
 view.innerHTML=`<div class="wrap"><div class="tools"><div class="seg">${Object.entries(SETS).map(([k,n])=>`<a href="#/vitorooms/pantallas/${k}" class="${k===set?'on':''}">${n} · ${D[k].length}</a>`).join('')}</div><div class="seg" id="dv">${[['d','Ordenador'],['t','Tablet'],['m','Móvil']].map(([k,n])=>`<button data-d="${k}">${n}</button>`).join('')}</div></div>
${areas.length>1?`<div class="seg" id="ar" style="margin-bottom:12px;width:fit-content"><button data-a="">Todas</button>${areas.map(a=>`<button data-a="${a}">${a}</button>`).join('')}</div>`:''}
<div class="stage"><button class="rnd prev" aria-label="Anterior">‹</button><div class="dev"><img alt=""></div><button class="rnd next" aria-label="Siguiente">›</button></div>
<div class="cap"><div aria-live="polite"><h3></h3><small></small></div><button class="go" id="tour">▶ Recorrido</button></div><div class="strip"></div>
<p class="note">Maquetas estáticas de diseño con datos de ejemplo, sin conexiones reales.</p></div>`;
 const img=$('.dev img',view),strip=$('.strip',view),idxs=()=>list.map((_,k)=>k).filter(k=>!area||list[k][1]===area);
 const show=k=>{i=k;const [t,a]=list[i],all=idxs();const el=img.cloneNode();const r=R[set],k2='dtm'.indexOf(dev),sum=r[0]+r[1]+r[2];el.src=`screens/${set}/${i}.webp`;el.alt=t;el.style.transform=`translateX(-${r.slice(0,k2).reduce((x,y)=>x+y,0)/sum*100}%)`;$('.dev img',view).replaceWith(el);const f=$('.dev',view);f.dataset.d=dev;f.style.setProperty('--r',r[k2]);
  $('h3',view).textContent=t;$('.cap small',view).textContent=`${a} · ${all.indexOf(i)+1} de ${all.length}`;
  $$('button',strip).forEach(b=>{const on=+b.dataset.k===i;b.classList.toggle('on',on);if(on)strip.scrollTo({left:b.offsetLeft-strip.offsetLeft-strip.clientWidth/2+70,behavior:'smooth'})});
  $$('#dv button',view).forEach(b=>b.classList.toggle('on',b.dataset.d===dev));try{history.replaceState(null,'',`#/vitorooms/pantallas/${set}/${i}`)}catch(e){}cur=`#/vitorooms/pantallas ${set}/${i}`};
 const fill=()=>{strip.innerHTML=idxs().map(k=>`<button data-k="${k}"><i><img loading="lazy" src="screens/${set}/${k}.webp" alt=""></i>${list[k][0]}</button>`).join('');$$('#ar button',view).forEach(b=>b.classList.toggle('on',b.dataset.a===area))};
 const step=d=>{const a=idxs(),k=a.indexOf(i);show(a[(k+d+a.length)%a.length])};
 const stop=()=>{clearInterval(timer);timer=0;const b=$('#tour',view);if(b)b.textContent='▶ Recorrido'};
 strip.onclick=e=>{const b=e.target.closest('button');if(b){stop();show(+b.dataset.k)}};
 $('.prev',view).onclick=()=>{stop();step(-1)};$('.next',view).onclick=()=>{stop();step(1)};
 $('#tour',view).onclick=e=>{if(timer)return stop();e.currentTarget.textContent='❚❚ Pausar';timer=setInterval(()=>step(1),2200)};
 $$('#dv button',view).forEach(b=>b.onclick=()=>{dev=b.dataset.d;show(i)});
 $$('#ar button',view).forEach(b=>b.onclick=()=>{stop();area=b.dataset.a;fill();show(idxs()[0])});
 let x0=null;const s=$('.stage',view);s.onpointerdown=e=>x0=e.clientX;s.onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40){stop();step(e.clientX<x0?1:-1)}x0=null};
 const key=e=>{if(!find.hidden||/INPUT/.test(e.target.tagName))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)};addEventListener('keydown',key);
 cleanup=()=>{stop();removeEventListener('keydown',key)};fill();show(i)};

/* ---------- documentos ---------- */
const shelf=p=>{view.innerHTML=`<div class="wrap"><p class="kick">${P[p].n} · Biblioteca</p><h1>Todos los <em>documentos.</em></h1><div class="shelf">${D.docs[p].map(d=>`<a class="doc" href="#/${p}/documentos/${d.id}"><figure><img loading="lazy" src="covers/${d.id}.webp" alt=""></figure><small>${d.p} páginas · ${String(d.mb).replace('.',',')} MB</small><h3>${d.t}</h3><p>${d.s}</p></a>`).join('')}
${p==='vitorooms'?PEND.map((d,i)=>d.f?`<a class="doc" href="#/${p}/documentos/pend${i}"><figure>PDF</figure><small>${d.p} páginas</small><h3>${d.t}</h3></a>`:`<div class="doc off"><figure>Pendiente de añadir</figure><small>${d.p} páginas</small><h3>${d.t}</h3></div>`).join(''):''}</div></div>`};
V['vitorooms/documentos']=()=>shelf('vitorooms');V['vitola/documentos']=()=>shelf('vitola');

V['vitorooms/accesos']=()=>links('VITOROOMS',[['web1','Web pública · Demo 1','Versión oscura'],['web2','Web pública · Demo 2','Versión oscura'],['web3','Web pública · Demo 3','Versión clara'],['web4','Web pública · Demo 4','Versión clara'],['web5','Web pública · Demo 5','Versión clara'],['crm','CRM corporativo','Gestión interna','#/vitorooms/pantallas/crm'],['portal','Portal privado','Inversores, propietarios, inquilinos…','#/vitorooms/pantallas/portal']],'#/vitorooms/pantallas/web');
V['vitola/accesos']=()=>links('Vitola Global',[['jivitola','JiVitola Suite V20','Demostración navegable','#/vitola/departamentos'],['vitolaglobal','vitolaglobal.com','Web de Vitola Global']]);
function links(n,l,fb){view.innerHTML=`<div class="wrap"><p class="kick">${n}</p><h1>Entra y <em>pruébalo.</em></h1><div class="links">${l.map(([k,t,s,alt])=>{const u=L[k];return `<a class="card ${u?'live':''}" ${u?`href="${u}" target="_blank" rel="noopener"`:`href="${alt||fb}"`}><div><h3>${t}</h3><small>${s}</small></div><div><small>${u?'Abrir la demo':'Demo sin enlace todavía · ver el diseño'}</small></div><span class="arr">${u?'↗':'→'}</span></a>`}).join('')}</div></div>`}

/* ---------- VITOLA GLOBAL ---------- */
V['vitola/inicio']=()=>{const u=L.vitolaglobal;view.innerHTML=`<div class="wrap"><div class="two"><div><p class="kick">Vitola Global</p><h1>Trámites de<br><em>extranjería.</em></h1></div><p class="lead">Asesoría especializada en residencia, nacionalidad y regularización en España.</p></div>
<div class="svc">${[['id','Residencia y permisos'],['globe','Nacionalidad española'],['users','Otros trámites']].map(([i,t])=>`<a class="card" href="${u}" target="_blank" rel="noopener">${svg(I[i])}<h3>${t} ↗</h3></a>`).join('')}</div>
<section class="sec"><div class="two"><h2>JiVitola Suite.<br><em>Toda la empresa, conectada.</em></h2><div><p class="lead">Una plataforma que centraliza la gestión empresarial: departamentos, procesos, servicios y canales, con una capa transversal de inteligencia artificial.</p><p style="margin-top:18px"><a class="go" href="#/vitola/departamentos">Explorar las 12 áreas <span>→</span></a></p></div></div>
${bento([[12,'Departamentos','hi'],[79,'Funcionalidades principales'],[163,'Automatizaciones definidas','w2'],[400,'Pantallas en la demo','w2'],[41,'Capítulos de especificaciones'],[60,'Mejoras revisadas'],[55,'Integraciones identificadas'],[34,'Paquetes de trabajo'],[4,'Fases de implementación','w2 hi']])}
<p class="note">Versión de demostración: costes, plazos, conexiones reales y pruebas operativas están por validar.</p></section></div>`;count()};

V['vitola/departamentos']=id=>{if(id===undefined){view.innerHTML=`<div class="wrap"><p class="kick">JiVitola Suite · 12 departamentos</p><h1>Un solo <em>ecosistema.</em></h1><div class="apps">${DEPTS.map(([n,f,v,d],i)=>`<a class="card" href="#/vitola/departamentos/${i}">${svg(d)}<div><h3>${n}</h3><small>${f} funciones · ${v} vistas</small></div></a>`).join('')}</div></div>`;return}
 const i=((+id%12)+12)%12,[n,f,v]=DEPTS[i];view.innerHTML=`<div class="wrap"><div class="tools"><a class="seg" href="#/vitola/departamentos"><span>← Todas las áreas</span></a><div style="display:flex;gap:8px"><a class="rnd" aria-label="Área anterior" href="#/vitola/departamentos/${(i+11)%12}">‹</a><a class="rnd" aria-label="Área siguiente" href="#/vitola/departamentos/${(i+1)%12}">›</a></div></div>
<div class="two"><h2>${n}</h2><p class="lead">${f} funcionalidades · ${v} vistas en la demostración</p></div><a href="screens/ji/${i}.webp" target="_blank"><img class="shot" src="screens/ji/${i}.webp" alt="Pantalla de inicio de ${n} en JiVitola"></a><p class="note">Pantalla de inicio del departamento en la demostración V17, con datos ficticios. Toca para ampliar.</p></div>`};

V['vitola/ia']=()=>{view.innerHTML=`<div class="wrap"><p class="kick">Optimización de la arquitectura</p><h1>De cinco IA<br><em>a un núcleo.</em></h1><div class="tools" style="margin-top:26px"><p class="lead">El objetivo no es reducir capacidades, sino simplificar desarrollo, mantenimiento y escalado.</p><div class="seg"><button data-s="0">Antes</button><button data-s="1">Ahora</button></div></div>
<div class="ia"><div class="prov">${['OpenAI','Claude','Gemini','Z.ai','DeepSeek'].map((n,i)=>`<div style="--to:${(2-i)*(100)}%">${n}</div>`).join('')}</div><div class="layer solid"><b>Desarrollo propio</b><small>Procesos y lógica empresarial de JiVitola</small></div><div class="layer"><b>Google Cloud</b><small>Infraestructura</small></div></div>
<p class="note">Propuesta planteada en el dosier de justificación del cambio. <a href="#/vitola/documentos/cambio-ia" style="text-decoration:underline">Leer el documento</a></p></div>`;
 const ia=$('.ia',view),set=s=>{ia.classList.toggle('now',!!s);$$('[data-s]',view).forEach(b=>b.classList.toggle('on',+b.dataset.s===+s))};$$('[data-s]',view).forEach(b=>b.onclick=()=>{clearTimeout(t);set(+b.dataset.s)});set(0);const t=setTimeout(()=>set(1),1300);cleanup=()=>clearTimeout(t)};

/* ---------- lector ---------- */
let io,pdf;
function closeReader(){reader.hidden=true;reader.innerHTML='';io&&io.disconnect();pdfTask&&pdfTask.destroy();pdfTask=null}
async function openReader(p,id){closeReader();const d=id.startsWith('pend')?PEND[id.slice(4)]:D.docs[p].find(x=>x.id===id);if(!d||!d.f){location.replace(`#/${p}/documentos`);return}
 reader.hidden=false;reader.innerHTML=`<div class="ah"><a class="rnd" href="#/${p}/documentos" aria-label="Cerrar">✕</a><span class="ttl">${d.t}</span><button class="rnd" data-z="-1" aria-label="Alejar">−</button><button class="rnd" data-z="1" aria-label="Acercar">+</button><a class="rnd" href="${d.f}" target="_blank" rel="noopener" aria-label="Abrir PDF original">↗</a><a class="rnd" href="${d.f}" download aria-label="Descargar">↓</a></div><div class="pages"><p class="msg">Abriendo documento…</p></div><div class="count" hidden></div>`;
 const box=$('.pages',reader);
 if(location.protocol==='file:'){box.style.padding=0;box.innerHTML=`<iframe src="${d.f}" title="${d.t}"></iframe>`;$$('[data-z]',reader).forEach(b=>b.hidden=true);return}
 try{const lib=await import(new URL('vendor/pdf.js',document.baseURI).href);lib.GlobalWorkerOptions.workerSrc=new URL('vendor/pdf.worker.js',document.baseURI).href;
  const task=lib.getDocument({url:new URL(d.f,document.baseURI).href,standardFontDataUrl:new URL('vendor/',document.baseURI).href});pdfTask=task;const doc=await task.promise;if(pdfTask!==task)return;
  const first=(await doc.getPage(1)).getViewport({scale:1}),ratio=first.width/first.height;let z=1;
  box.innerHTML=Array.from({length:doc.numPages},(_,i)=>`<div class="pg" data-p="${i+1}"></div>`).join('');const pages=$$('.pg',box),cnt=$('.count',reader);cnt.hidden=false;cnt.textContent=`1 / ${doc.numPages}`;
  const size=()=>{const w=Math.min(box.clientWidth-20,ratio>1?1200:860,(box.clientHeight-20)*(ratio>1?ratio:9))*z;pages.forEach(e=>{e.style.width=w+'px';e.style.aspectRatio=e.dataset.r||ratio})};
  const draw=async e=>{if(e.firstChild||e.dataset.busy)return;e.dataset.busy=1;const pg=await doc.getPage(+e.dataset.p),b=pg.getViewport({scale:1});e.dataset.r=b.width/b.height;e.style.aspectRatio=e.dataset.r;const vp=pg.getViewport({scale:Math.min(2400,e.clientWidth*Math.min(2,devicePixelRatio))/b.width}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvas:c,canvasContext:c.getContext('2d'),viewport:vp}).promise;if(e.dataset.near)e.replaceChildren(c);delete e.dataset.busy};
  size();io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.dataset.near=1;draw(x.target).catch(()=>{})}else{delete x.target.dataset.near;x.target.replaceChildren()}}),{root:box,rootMargin:'900px 0px'});pages.forEach(e=>io.observe(e));
  box.onscroll=()=>{const m=box.scrollTop+box.clientHeight/3;let n=1;for(const e of pages){if(e.offsetTop-box.offsetTop>m)break;n=+e.dataset.p}cnt.textContent=`${n} / ${doc.numPages}`};
  $$('[data-z]',reader).forEach(b=>b.onclick=()=>{z=Math.max(.6,Math.min(3,z*(+b.dataset.z>0?1.3:1/1.3)));size();pages.forEach(e=>{e.replaceChildren();io.unobserve(e);io.observe(e)})});
 }catch(err){if(!reader.hidden){console.error(err);box.innerHTML=`<p class="msg">No se ha podido mostrar el documento aquí.<br><a class="go" style="margin-top:16px" href="${d.f}" target="_blank" rel="noopener">Abrir el PDF ↗</a></p>`}}}

/* ---------- buscador ---------- */
const INDEX=[...Object.entries(SETS).flatMap(([k,n])=>D[k].map(([t,a],i)=>[t,n==='Web pública'?n:`${n} · ${a}`,`#/vitorooms/pantallas/${k}/${i}`])),...Object.entries(D.docs).flatMap(([p,l])=>l.map(d=>[d.t,`Documento · ${P[p].n}`,`#/${p}/documentos/${d.id}`])),...DEPTS.map((d,i)=>[d[0],'Área · JiVitola',`#/vitola/departamentos/${i}`]),['Simulador de inversión','VITOROOMS','#/vitorooms/simulador'],['Arquitectura de IA','JiVitola','#/vitola/ia']];
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function openFind(){find.hidden=false;find.innerHTML=`<div class="box"><input placeholder="Pantalla, documento o área…" aria-label="Buscar"><div class="hits"></div></div>`;const q=$('input',find),h=$('.hits',find);
 const run=()=>{const w=norm(q.value).split(/\s+/);h.innerHTML=INDEX.filter(r=>w.every(x=>norm(r[0]+' '+r[1]).includes(x))).slice(0,40).map(([t,s,u],i)=>`<a href="${u}" class="${i?'':'on'}"><span>${t}</span><small>${s}</small></a>`).join('')||'<a>Sin resultados</a>'};q.oninput=run;q.onkeydown=e=>{if(e.key==='Enter'){const a=$('a[href]',h);if(a)a.click()}};run();q.focus()}
find.onclick=e=>{if(e.target===find||e.target.closest('a[href]'))find.hidden=true};
$('.find-b').onclick=openFind;
addEventListener('keydown',e=>{if(app.hidden)return;if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openFind()}else if(e.key==='Escape'){if(!find.hidden)find.hidden=true;else if(!reader.hidden)location.hash=cur.split(' ')[0];else location.hash='#/'}});

/* ---------- presentación editorial de proyectos ---------- */
function enhance(p,t,a){
 const w=$('.wrap',view);if(!w)return;view.dataset.section=t;
 const visual=(src,alt)=>`<img src="${src}" alt="${alt}" loading="lazy">`;
 const preview=(src,alt)=>`<div class="editorial-preview">${visual(src,alt)}</div>`;
 if(t==='descubrir'||t==='inicio'){
  const intro=$('.two',w);intro.classList.add('project-intro');
  const room=p==='vitorooms';intro.insertAdjacentHTML('beforeend',`<div class="project-art">${visual(room?'media/floor-b.webp':'screens/ji/0.webp',room?'Plano de vivienda transformada':'Demostración de JiVitola')}<span>${room?'01 / PROYECTO INMOBILIARIO':'02 / ECOSISTEMA EMPRESARIAL'}</span></div>`);
  if(!room){const svc=$('.svc',w);svc.innerHTML=`<a class="card" href="#/vitola/departamentos">${svg(I.grid)}<h3>Departamentos y procesos</h3><span>Explorar →</span></a><a class="card" href="#/vitola/ia">${svg(I.ia)}<h3>Arquitectura de inteligencia artificial</h3><span>Explorar →</span></a><a class="card" href="#/vitola/documentos">${svg(I.doc)}<h3>Documentación del proyecto</h3><span>Explorar →</span></a>`;}
  w.insertAdjacentHTML('beforeend',`<section class="sec"><p class="kick">Exploración visual</p><h2>El proyecto <em>en pantalla.</em></h2><div class="showcase">${(room?[['web','Web pública','pantallas/web'],['crm','CRM','pantallas/crm'],['portal','Portal privado','pantallas/portal']]:[['ji','JiVitola Suite','departamentos/0'],['ji','Áreas de gestión','departamentos/4'],['ji','Dirección general','departamentos/7']]).map(([k,n,u],i)=>`<a href="#/${p}/${u}">${preview('screens/'+k+'/'+(room?0:[0,4,7][i])+'.webp',n)}<h3>${n} <span>↗</span></h3></a>`).join('')}</div></section>`);
 }
 if(t==='departamentos'&&a===undefined){$$('.apps a',w).forEach((el,i)=>{el.insertAdjacentHTML('afterbegin',preview('screens/ji/'+i+'.webp',DEPTS[i][0]));});}
 if(t==='accesos'){$$('.links a',w).forEach((el,i)=>{const src=p==='vitola'?'screens/ji/0.webp':i===5?'screens/crm/0.webp':i===6?'screens/portal/0.webp':'screens/web/'+i+'.webp';el.insertAdjacentHTML('afterbegin',preview(src,'Vista de referencia del proyecto'));});}
 if(t==='pantallas'){w.insertAdjacentHTML('afterbegin',`<div class="gallery-heading"><p class="kick">VITOROOMS / Diseño de producto</p><h1>Explora cada <em>pantalla.</em></h1></div>`);}
 if(t==='ia'){w.insertAdjacentHTML('beforeend',`<div class="architecture-foot"><span>01 / Inteligencia</span><span>02 / Lógica empresarial</span><span>03 / Infraestructura</span></div>`);}
}
/* ---------- rutas ---------- */
function route(){const [,p,tab,a,b]=location.hash.split('/'),hero=document.getElementById('h');
 if(!P[p]){if(!app.hidden){cleanup();cleanup=()=>{};closeReader();app.hidden=true;find.hidden=true;cur='';hero.inert=false;document.documentElement.style.overflow='';dispatchEvent(new Event('resize'))}return}
 const t=P[p].tabs.find(x=>x[0]===tab)?tab:P[p].tabs[0][0],isDoc=t==='documentos'&&a;
 if(app.hidden){app.hidden=false;app.style.setProperty('--x',origin.x);app.style.setProperty('--y',origin.y);app.classList.remove('in');void app.offsetWidth;app.classList.add('in');hero.inert=true;document.documentElement.style.overflow='hidden'}
 app.dataset.p=p;
 $('#sw').innerHTML=Object.entries(P).map(([k,x])=>`<a href="#/${k}" class="${k===p?'on':''}">${x.n}</a>`).join('');
 $('.dock').innerHTML=P[p].tabs.map(([k,n,i])=>`<a href="#/${p}/${k}" class="${k===t?'on':''}" ${k===t?'aria-current="page"':''}>${svg(I[i])}<span>${n}</span></a>`).join('');
 const key=`#/${p}/${t} ${t==='documentos'?'':[a,b].join('/')}`;
 if(key!==cur){cleanup();cleanup=()=>{};cur=key;V[p+'/'+t](a,b);enhance(p,t,a);view.scrollTo({top:0,behavior:'instant'})}
 if(isDoc)openReader(p,a);else if(!reader.hidden)closeReader();find.hidden=true}
addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(a)origin={x:e.clientX+'px',y:e.clientY+'px'}},true);
addEventListener('hashchange',route);route();
})();
