'use strict';

const plateBook = (() => {
  const el=id=>document.getElementById(id);
  const grid=el('plateGrid'), quizBox=el('plateQuiz'), filter=el('plateFilter'), find=el('plateFind');
  const frontColors=['WW','WY','YY','KK','-W'];
  let previous=null, featured=null;
  let matches=[], deck=[], current=null, index=0, blurred=false;
  const country=c=>M[c][0];
  function pair(c,p,hide=false){
    const pair=document.createElement('div');
    pair.className='platePair';
    for(const [i,side] of ['Front','Rear'].entries()){
      const slot=document.createElement('div');
      slot.className='plateSlot';
      if(!i&&['IT','CH','LI','MC'].includes(c))slot.classList.add('shortFront');
      const text=p.pair[i]==='-'?'no plate':plateArt.names[p.pair[i]]+' plate';
      slot.setAttribute('aria-label',side+' - '+text+(hide||p.pair[i]==='-'?'':' · '+p.number.replace('@',' ')));
      slot.innerHTML='<div class="plateSurface">'+plateArt.draw(c,p,i===1)+'</div><span>'+side+'</span>';
      pair.append(slot);
    }
    return pair;
  }
  function renderCards(){
    if(current)return;
    matches=[];
    const q=norm(find.value),choice=filter.value,items=document.createDocumentFragment();
    for(const c of C?[C]:pool){
      const examples=featured&&plateData[c].includes(featured)
        ?[featured,...plateData[c].filter(p=>p!==featured)]:plateData[c];
      for(const p of examples){
        if(choice&&!(choice==='other'?!frontColors.includes(p.pair):p.pair===choice))continue;
        const text=[c,country(c),p.label,p.top,p.bottom,p.number,p.note,...[...p.pair].map(k=>plateArt.names[k])].join(' ');
        if(q&&!norm(text).includes(q))continue;
        matches.push([c,p]);
        const card=document.createElement(C?'article':'button');
        card.className='plateCard';
        const head=document.createElement('div');head.className='plateHead';
        const title=document.createElement('strong');title.textContent=C?p.label:country(c);
        const small=document.createElement('span');small.textContent=C?country(c):p.label;
        const note=document.createElement('p');note.textContent=p.note;
        head.append(title,small);
        if(!C){
          const arrow=document.createElement('b');arrow.textContent='›';head.append(arrow);
          card.onclick=()=>{
            const saved={query:find.value,color:filter.value,scroll:window.scrollY};
            openCountry(c);
            previous=saved;featured=p;renderCards();
          };
        }
        card.append(head,pair(c,p),note);items.append(card);
      }
    }
    const n=matches.length;
    el('plateCount').textContent=n+(n===1?' example':' examples');
    el('platePractice').disabled=!n;
    grid.classList.toggle('countryBook',!!C);
    if(!n){
      const reset=document.createElement('button');reset.textContent='No matches. Clear filters';reset.onclick=()=>{filter.value=find.value='';renderCards()};
      items.append(reset);
    }
    grid.replaceChildren(items);
  }
  function showRound(){
    const [c,p]=deck[index];
    current=p;
    const box=document.createElement('div');box.className='plateRound';
    const step=document.createElement('div');step.className='eyebrow';step.textContent='Example '+(index+1)+' of '+deck.length;
    const prompt=document.createElement('h3');prompt.textContent=C?'What clues stand out on this pair?':'Where could you see this pair?';
    const button=document.createElement('button');button.className='solid';button.textContent='Reveal answer';
    const clue=document.createElement('p');clue.textContent='Study the two ends, the proportions and any colored bands.';
    box.append(step,prompt,pair(c,p,true),clue,button);quizBox.replaceChildren(box);
    button.onclick=()=>{
      if(box.classList.contains('revealed')){
        if(index+1===deck.length){stop();return}
        index++;showRound();return;
      }
      prompt.textContent=country(c)+' · '+p.label;clue.textContent=p.note;
      box.classList.add('revealed');
      button.textContent=index+1===deck.length?'Finish practice':'Next pair';
    };
  }
  function practice(){
    if(current){stop();return}
    if(!matches.length)return;
    deck=matches.slice();index=0;
    for(let j=deck.length-1;j>0;j--){
      const k=Math.floor(Math.random()*(j+1));[deck[k],deck[j]]=[deck[j],deck[k]];
    }
    grid.hidden=el('plateTools').hidden=true;quizBox.hidden=false;
    el('platePractice').textContent='End practice';showRound();
  }
  function stop(){
    current=null;quizBox.hidden=true;grid.hidden=el('plateTools').hidden=false;
    quizBox.replaceChildren();el('platePractice').textContent='Practice';
  }
  function open(){
    stop();previous=featured=null;filter.value=find.value='';
    el('plateBack').hidden=!C;
    el('plateBack').textContent='‹ '+(region||'All locations');
    el('plateTitle').textContent=C?country(C):(region||'World')+' license plates';
    el('plateKicker').textContent=C?'Passenger plates':pool.length+' locations · Front and rear';
    el('plateTools').classList.toggle('singlePlate',!!C);
    for(const b of el('nav').children)b.classList.toggle('on',b.dataset.view===(region||'explorer'));
    renderCards();window.scrollTo(0,0);
  }
  el('blurPlates').onclick=()=>{
    blurred=!blurred;
    el('blurPlates').setAttribute('aria-pressed',blurred);
    el('platePage').classList.toggle('fuzzy',blurred);
  };
  el('plateBack').onclick=()=>{
    const saved=previous;
    openCountry('');
    if(saved){
      find.value=saved.query;filter.value=saved.color;renderCards();
      window.scrollTo(0,saved.scroll);
    }
  };
  el('platePractice').onclick=practice;
  el('plateSources').onclick=()=>el('docs').showModal();
  find.oninput=filter.onchange=renderCards;
  return {open};
})();
