const $=id=>document.getElementById(id), key='forja-do-save-v1';
const initial=()=>({seq:103,current:{id:'FS-101',name:'Cliente demonstração',game:'Elden Ring',platform:'PC',type:'Novo pedido',desk:'01'},queue:[{id:'FS-102',name:'Cliente 2',game:'Monster Hunter Wilds',platform:'PlayStation 5',type:'Retirada'},{id:'FS-103',name:'Cliente 3',game:'Elden Ring',platform:'Xbox Series',type:'Novo pedido'}],analysis:[],forge:[],history:[]});
function load(){try{const data=JSON.parse(localStorage.getItem(key))||initial(); data.queue=[...(data.queue||[]),...(data.analysis||[]),...(data.forge||[])]; data.analysis=[];data.forge=[];data.active=Array.isArray(data.active)?data.active:(data.current?[data.current]:[]);delete data.current;return data}catch{const data=initial();data.active=[data.current];delete data.current;return data}}let state=load();function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}render()}
function rows(id,items,format){const el=$(id);el.replaceChildren();if(!items.length){el.textContent='Nenhum registro.';return}for(const item of items){const row=document.createElement('div');row.className='entry';for(const value of format(item)){const span=document.createElement('span');span.textContent=value;row.append(span)}el.append(row)}}
function render(){const active=state.active;$('ticket').textContent=active.length?active.length+' ativo(s)':'—';$('counter').textContent=active.length?'Pedidos em atendimento':'Aguardando chamada';$('order').textContent='';$('count').textContent=state.queue.length;$('wait').textContent=(Math.ceil(state.queue.length/Math.max(1,active.length))*5)+' min';rows('queue',state.queue.slice(0,4),x=>[x.id,x.game]);renderStages();renderEditors();$('call').disabled=!state.queue.length;}
window.addEventListener('storage',e=>{if(e.key===key){state=load();render()}});
let audio; $('sound').onclick=async()=>{try{audio=audio||new AudioContext();await audio.resume();$('status').textContent='Som ativado nesta aba.'}catch{$('status').textContent='Áudio indisponível.'}};function beep(){if(!audio)return;const o=audio.createOscillator(),g=audio.createGain();o.connect(g);g.connect(audio.destination);o.frequency.value=660;g.gain.value=.12;o.start();o.stop(audio.currentTime+.35)}
$('call').onclick=()=>{state=load();if(!state.queue.length)return;const order={...state.queue.shift(),desk:$('desk').value};state.active.push(order);save();beep();$('status').textContent='Chamado: '+order.id};$('reset').onclick=()=>{if(confirm('Reiniciar a fila e apagar o histórico?')){state=initial();state.active=[state.current];delete state.current;save()}};$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{alert('Tela cheia indisponível neste navegador.')}};
const games=[["Elden Ring", "RPG de ação", "Explore as Terras Intermédias.", ["PC", "PlayStation 5", "Xbox Series"]], ["Monster Hunter Wilds", "Ação e caça", "Prepare-se para a próxima caçada.", ["PC", "PlayStation 5", "Xbox Series"]], ["Dark Souls III", "RPG de ação", "Enfrente os desafios de Lothric.", ["PC", "PlayStation 5", "Xbox Series"]], ["Sekiro: Shadows Die Twice", "Ação", "Domine a espada e a furtividade.", ["PC", "PlayStation 5", "Xbox Series"]], ["Bloodborne", "RPG de ação", "Desvende os mistérios de Yharnam.", ["PlayStation 5"]], ["The Witcher 3: Wild Hunt", "RPG", "Percorra um mundo de monstros e lendas.", ["PC", "PlayStation 5", "Xbox Series", "Nintendo Switch"]], ["Baldur’s Gate 3", "RPG tático", "Reúna seu grupo e escolha seu destino.", ["PC", "PlayStation 5", "Xbox Series"]], ["Dragon’s Dogma 2", "RPG de ação", "Enfrente criaturas lendárias.", ["PC", "PlayStation 5", "Xbox Series"]], ["Hollow Knight", "Metroidvania", "Explore as profundezas de Hallownest.", ["PC", "PlayStation 5", "Xbox Series", "Nintendo Switch"]], ["Skyrim", "RPG", "Descubra a terra dos dragões.", ["PC", "PlayStation 5", "Xbox Series", "Nintendo Switch"]]];let index=0,timer,paused=false;function slide(step){index=(index+step+games.length)%games.length;const [title,genre,desc]=games[index];$('gameTitle').textContent=title;$('genre').textContent=genre;$('description').textContent=desc;$('slideIndex').textContent=String(index+1).padStart(2,'0')+' / '+games.length}slide(0);function restart(){clearInterval(timer);if(+document.body.dataset.version>=3&&!paused)timer=setInterval(()=>slide(1),6000)}if($('prev'))$('prev').onclick=()=>{slide(-1);restart()};if($('next'))$('next').onclick=()=>{slide(1);restart()};if($('pause'))$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'Reproduzir':'Pausar';restart()};function clock(){$('clock').textContent=new Date().toLocaleString('pt-BR')}clock();setInterval(clock,1000);restart();

// Estados finais exibidos no painel.
let readyIndex=0,readyId=null,readyPaused=false;
function readySlide(step=0){const items=state.history.filter(x=>x.result==='Concluído');const el=$('publicDone');el.replaceChildren();if(!items.length){readyId=null;readyIndex=0;el.textContent='Nenhum pedido pronto.';}else{const old=items.findIndex(x=>x.id===readyId);readyIndex=((old<0?0:old)+step+items.length)%items.length;const item=items[readyIndex];readyId=item.id;const title=document.createElement('h3');title.textContent=item.id;const details=document.createElement('p');details.textContent=item.game+' • '+item.platform;const count=document.createElement('small');count.textContent=(readyIndex+1)+' / '+items.length;el.append(title,details,count);}for(const id of ['readyPrev','readyNext','readyPause'])$(id).disabled=items.length<2;}
$('readyPrev').onclick=()=>readySlide(-1);$('readyNext').onclick=()=>readySlide(1);$('readyPause').onclick=()=>{readyPaused=!readyPaused;$('readyPause').textContent=readyPaused?'Reproduzir':'Pausar';};setInterval(()=>{if(!readyPaused)readySlide(1)},5000);
function renderStages(){readySlide();rows('publicCancelled',state.history.filter(x=>x.result==='Cancelado').slice(0,4),x=>[x.id,x.game]);}
$('internalGame').replaceChildren(...games.map(g=>new Option(g[0],g[0])));
function internalPlatforms(){const g=games.find(g=>g[0]===$('internalGame').value);$('internalPlatform').replaceChildren(...g[3].map(p=>new Option(p,p)))}
$('internalGame').onchange=internalPlatforms;internalPlatforms();
$('internalForm').onsubmit=e=>{
  e.preventDefault();const name=$('internalName').value.trim();if(!name)return;
  state=load();const id='FS-'+(++state.seq);const stage=$('internalStage').value;
  const order={id,name,game:$('internalGame').value,platform:$('internalPlatform').value,type:$('internalType').value};
  if(stage==='current'){state.active.push({...order,desk:$('desk').value});beep();}else state.queue.push(order);
  save();$('status').textContent=id+' incluído '+(stage==='current'?'em Forjando.':'em Lendo a Receita.');e.target.reset();internalPlatforms();
};

// Alteração manual de estado, sem trocar de página.
const statuses = [['queue','Lendo a Receita'],['current','Forjando'],['done','Saiu da Fornalha'],['cancelled','Quebrou a Arma']];
function editor(order, from){
 const wrap=document.createElement('div');wrap.className='edit-status';
 const select=document.createElement('select');select.setAttribute('aria-label','Estado de '+order.id);
 for(const [value,label] of statuses) select.add(new Option(label,value));
 select.value=from;
 const button=document.createElement('button');button.textContent='Atualizar estado';
 button.onclick=()=>changeStatus(order.id,select.value);
 wrap.append(select,button);return wrap;
}
function renderEditors(){
 $('currentEdit').replaceChildren();for(const order of state.active){const card=document.createElement('div');card.className='stage-order';const info=document.createElement('p');info.textContent=order.id+' • '+order.game+' / '+order.platform+' • Balcão '+order.desk;const actions=document.createElement('div');actions.className='controls';for(const [label,to] of [['Saiu da Fornalha','done'],['Quebrou a Arma','cancelled']]){const btn=document.createElement('button');btn.textContent=label;btn.onclick=()=>changeStatus(order.id,to);actions.append(btn);}card.append(info,editor(order,'current'),actions);$('currentEdit').append(card);}
 for(const [stage,id] of [['queue','adminQueue'],['history','history']]){
 const items=state[stage];const list=$(id);list.replaceChildren();
 if(!items.length)list.textContent='Nenhum pedido.';
 for(const order of items){const card=document.createElement('div');card.className='stage-order';const info=document.createElement('p');info.textContent=order.id+' • '+order.name+' — '+order.game+' / '+order.platform+(stage==='history'?' • '+(order.result==='Concluído'?'Saiu da Fornalha':'Quebrou a Arma')+' • '+order.time:'');card.append(info,editor(order,stage==='history'?(order.result==='Concluído'?'done':'cancelled'):stage));list.append(card);}
 }
}
function changeStatus(id,to){
 state=load();let from,order;
 if(state.active.some(x=>x.id===id)){from='current';order=state.active.find(x=>x.id===id);}
 else for(const stage of ['queue','history']){const found=state[stage].find(x=>x.id===id);if(found){from=stage;order=found;break;}}
 if(!order)return;
 if(from===to||(from==='history'&&order.result===(to==='done'?'Concluído':to==='cancelled'?'Cancelado':'')))return;
 if(from==='current')state.active=state.active.filter(x=>x.id!==id);else state[from]=state[from].filter(x=>x.id!==id);
 const {result,time,desk,...clean}=order;
 if(to==='current'){state.active.push({...clean,desk:$('desk').value});beep();}
 else if(to==='done'||to==='cancelled')state.history.unshift({...clean,result:to==='done'?'Concluído':'Cancelado',time:new Date().toLocaleTimeString('pt-BR')});
 else state[to].push(clean);
 save();$('status').textContent=id+' atualizado: '+statuses.find(x=>x[0]===to)[1];
}

render();
