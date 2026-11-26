const state={apoyo:0,pruebas:0,confianza:0,escena:0};

const scenes=[
 {chapter:"Capítulo 1 · El llamado",title:"El mural necesita una respuesta",text:"Los tres amigos están frente al mural cubierto. ¿Cómo actuarán antes de que llegue la noche?",choices:[
  {title:"Organizar a los jóvenes",note:"Axel lidera una convocatoria inmediata.",effect:{apoyo:20,pruebas:0,confianza:0}},
  {title:"Hablar con los vecinos",note:"Tania propone una protesta pacífica.",effect:{apoyo:25,pruebas:0,confianza:0}},
  {title:"Recuperar el mural ahora",note:"Noah intentará salvar la pintura.",effect:{apoyo:10,pruebas:1,confianza:0}}
 ]},
 {chapter:"Capítulo 2 · En la investigación",title:"Contratos y amenazas",text:"La evidencia aparece en los vecinos: contratos falsos, amenazas y promesas engañosas. ¿Qué camino siguen?",choices:[
  {title:"Entrevistar a tres familias",note:"Reúne testimonios y aumenta la confianza.",effect:{apoyo:20,pruebas:1,confianza:0}},
  {title:"Filmar las prácticas de NOVACORP",note:"Obtén pruebas visuales desde la calle.",effect:{apoyo:10,pruebas:1,confianza:0}},
  {title:"Descartar las evidencias",note:"Pierden tiempo mientras el reloj avanza.",effect:{apoyo:-15,pruebas:0,confianza:0}}
 ]},
 {chapter:"Capítulo 3 · La oferta de Dante",title:"¿Quién puede ser de confianza?",text:"Dante afirma que tiene acceso a los documentos originales, pero antes fue amigo de NOVACORP.",choices:[
  {title:"Confiar y entrar con Dante",note:"Aceptan su ayuda y obtienen información.",effect:{apoyo:5,pruebas:1,confianza:1}},
  {title:"Negarse y buscar otra vía",note:"Mantienen cautela y siguen investigando.",effect:{apoyo:15,pruebas:1,confianza:-1}},
  {title:"Acusar a Dante públicamente",note:"La discusión divide al equipo.",effect:{apoyo:-15,pruebas:0,confianza:-1}}
 ]},
 {chapter:"Capítulo 4 · Reunir al barrio",title:"La comunidad decide",text:"Ya es hora de actuar. Los tres personajes necesitan unir arte, baile y música con una estrategia concreta.",choices:[
  {title:"Gran manifestación pacífica",note:"Arte, vecinos y jóvenes hablan con una sola voz.",effect:{apoyo:30,pruebas:0,confianza:0}},
  {title:"Negociar una renovación",note:"Dante puede mediar entre ambas partes.",effect:{apoyo:15,pruebas:0,confianza:1}},
  {title:"Demoler la barrera y confrontar",note:"Una acción extrema genera división.",effect:{apoyo:-25,pruebas:0,confianza:-1}}
 ]}
];

const views=[...document.querySelectorAll('.view')];
const navLinks=[...document.querySelectorAll('.nav-link')];

function showView(id){
 views.forEach(v=>v.classList.toggle('active',v.id===id));
 navLinks.forEach(a=>a.classList.toggle('active',a.dataset.view===id));
 window.scrollTo({top:0,behavior:'smooth'});
}

navLinks.forEach(link=>link.addEventListener('click',()=>showView(link.dataset.view)));
document.getElementById('brandButton').addEventListener('click',()=>showView('inicio'));
document.getElementById('startButton').addEventListener('click',()=>showView('mecanicas'));

document.querySelectorAll('.profile').forEach(profile=>profile.addEventListener('click',()=>{
 document.querySelectorAll('.profile').forEach(p=>p.classList.remove('active'));profile.classList.add('active');
}));

function clamp(value,min,max){return Math.max(min,Math.min(max,value));}

function updateMetrics(){
 state.apoyo=clamp(state.apoyo,0,100);state.pruebas=clamp(state.pruebas,0,3);
 document.getElementById('supportValue').textContent=`${state.apoyo}%`;
 document.getElementById('supportBar').style.width=`${state.apoyo}%`;
 document.getElementById('evidenceValue').textContent=`${state.pruebas}/3`;
 document.getElementById('evidenceBar').style.width=`${state.pruebas/3*100}%`;
 document.getElementById('trustValue').textContent=state.confianza>0?'Confiado':state.confianza<0?'Dudoso':'Neutral';
 document.getElementById('homeSupport').textContent=`${state.apoyo}%`;
 document.getElementById('homeEvidence').textContent=`${state.pruebas}/3`;
}

function toast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');clearTimeout(el.timer);el.timer=setTimeout(()=>el.classList.remove('show'),2200)}

function renderScene(){
 const scene=scenes[state.escena];
 if(!scene){renderFinal();return}
 document.getElementById('chapterLabel').textContent=scene.chapter;
 document.getElementById('sceneTitle').textContent=scene.title;
 document.getElementById('sceneText').textContent=scene.text;
 document.getElementById('progressLine').firstElementChild.style.width=`${((state.escena+1)/5)*100}%`;
 const choices=document.getElementById('choices');choices.innerHTML='';
 scene.choices.forEach(choice=>{
  const button=document.createElement('button');button.className='choice';
  button.innerHTML=`<b>${choice.title}</b><small>${choice.note}</small>`;
  button.addEventListener('click',()=>{
   Object.entries(choice.effect).forEach(([key,value])=>state[key]+=value);
   state.escena++;updateMetrics();
   toast(choice.effect.apoyo>=20?'El apoyo del barrio aumenta':choice.effect.pruebas?'Consejo: documentación obtenida':'Tu decisión modificó la historia');
   renderScene();
  });choices.appendChild(button);
 });
}

function calcularFinal(){
 if(state.pruebas>=3&&state.apoyo>=70)return 'voz';
 if(state.apoyo<30||state.pruebas===0)return 'silencio';
 return 'oportunidad';
}

function renderFinal(){
 const final=calcularFinal();
 const finales={
  voz:{symbol:'V',title:'La voz del barrio',text:'Confiaste en las pruebas y en la comunidad. El mural renace, NOVACORP abandona el proyecto y el barrio diseña su propia renovación.',message:'La unión, la creatividad y la participación pueden transformar una comunidad.'},
  silencio:{symbol:'×',title:'El barrio silenciado',text:'La falta de acuerdo y evidencias permitió que NOVACORP continuara. El mural desaparece y el Distrito 17 pierde parte de su identidad.',message:'La falta de unión y las decisiones equivocadas tienen consecuencias para toda una comunidad.'},
  oportunidad:{symbol:'↗',title:'Una nueva oportunidad',text:'La desconfianza persiste, pero el diálogo abre una negociación. Algunas familias y espacios cambian, pero el mural y la cultura encuentran un nuevo hogar.',message:'No todos los conflictos tienen una solución perfecta, pero el diálogo puede abrir nuevas oportunidades.'}
 };
 const f=finales[final];
 document.getElementById('progressLine').firstElementChild.style.width='100%';
 document.getElementById('chapterLabel').textContent='Final desbloqueado';
 document.querySelector('.dialogue-panel').innerHTML=`<div class="final-screen"><div class="final-symbol">${f.symbol}</div><h3>${f.title}</h3><p>${f.text}</p><p><strong>${f.message}</strong></p><div class="final-actions"><button class="choice" id="restartFinal">Reiniciar historia</button><button class="choice" id="storyFinal">Ver algoritmo</button></div></div>`;
 document.getElementById('restartFinal').addEventListener('click',()=>{resetGame();});
 document.getElementById('storyFinal').addEventListener('click',()=>showView('algoritmos'));
}

function resetGame(){Object.assign(state,{apoyo:0,pruebas:0,confianza:0,escena:0});updateMetrics();document.querySelector('.dialogue-panel').innerHTML=`<div class="progress-line" id="progressLine"><i></i></div><p class="chapter" id="chapterLabel"></p><h3 id="sceneTitle"></h3><p class="scene-text" id="sceneText"></p><div class="choices" id="choices"></div>`;renderScene()}

updateMetrics();renderScene();

document.getElementById('soundButton').addEventListener('click',function(){this.classList.toggle('active');this.textContent=this.classList.contains('active')?'♫':'♪';toast(this.classList.contains('active')?'Ambiente urbano activado':'Ambiente urbano desactivado')});