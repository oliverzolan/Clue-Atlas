'use strict';

const $=id=>document.getElementById(id),canvas=$('canvas'),ctx=canvas.getContext('2d'),geo=Object.keys(M).sort((a,b)=>M[a][0].localeCompare(M[b][0]));
const colors=['#d5e2e4','#d6acdb','#f1dd95','#ffb164','#48d4d3','#9cebc4','#ffe65a','#f6abd9','#ff9188','#79ed70'];
const explorer=new Set(Object.values(continents).flat());let pool=[],worldRows=[],localRows=[],region='',practiceLocal=false;
const detailed=new Set(['BR','DE','AT','US','BO','PE','EC','CO']);
const continentBounds={'Europe':[-25,35,45,71.5],'South America':[-82,-56,-34,13.8],'North America':[-168,7,-42,77],'Asia':[32,-11,151,64],'Africa':[-18,-35,52,38],'Oceania':[111,-48,198,22]};
const shortcuts={'Europe':['DE','AT','ES','IT','GB','FR'],'South America':['BR','AR','CO','PE','CL','UY','BO','EC','PY'],'Asia':['JP','KR','IN','ID'],'Africa':['ZA','KE','GH','NG'],'North America':['US','CA','MX'],'Oceania':['AU','NZ'],'':['BR','JP','US','DE']};
const sampleOnly=c=>!M[c][4].length;
const zoneCache={};
function countryZones(c){return zoneCache[c]??=(areas[c]||[]).map(([d,path,digit,n])=>({...make(path),d,digit,n,c}))}
function activeRegion(){return !C&&!!region}
function overview(){return region||'World overview'}
function shownRows(){return !C&&mode==='local'?localRows:rows}
const allWorldRows=geo.map(c=>['+'+M[c][1],M[c][0],...M[c][2],M[c][3],c,M[c][1][0]]);
const allLocalRows=geo.flatMap(c=>M[c][4].map(r=>[r[0],r[1]+' · '+M[c][0],r[2],r[3],r[4],c,r[6]]));
const nfmt=n=>n.toLocaleString('en-US'), norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[ø]/g,'o').replace(/[ł]/g,'l').replace(/[\s()-]/g,'');
const total=geo.reduce((v,c)=>v+M[c][4].length,0),nr=geo.filter(c=>M[c][4].length).length;
$('total').textContent=geo.length+' countries and territories have international codes. '+nr+' have domestic examples, with '+nfmt(total)+' entries in all. This is a study collection, not an exhaustive numbering directory.';
for(const link of $('docs').querySelectorAll('a')){link.target='_blank';link.rel='noopener'}
const markerCache=new Map();
let plates=false,road=true,roadQ=null,roadLast='',revealed=false;
const plain=r=>['name','ref'].includes(r[6]);
const roadKind=r=>r[6]==='name'?'Street name':r[6]==='ref'?'Route reference':r[7].length?'Mapped section':'Example location';
function marker(r){
 const [num,,,,,cc,s]=r,key=s+'|'+num+'|'+cc;
 if(markerCache.has(key))return markerCache.get(key);
 const white='#fff',black='#171c22',blue='#0954a2',red='#ce2335',green='#087048',yellow='#ffce28';
 let t=num,bg=blue,ink=white,edge=white,shape='',top='',cap='',inside='',fs=34,y=49;
 let w=100,h=70;
 const path=d=>'<path d="'+d+'"/>',rect=(x,y,w,h,rad)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rad+'"/>';
 const poly=d=>'<polygon points="'+d+'"/>';
 const crest=path('M14 9 Q32 14 50 5 Q68 14 86 9 L85 34 Q84 56 50 66 Q16 56 15 34 Z');
 const capShield=path('M15 6 Q33 12 50 5 Q67 12 85 6 L88 15 L85 35 Q82 56 50 66 Q18 56 15 35 L12 15 Z');
 const whiteShield=()=>{bg=white;edge=ink=black;shape=crest};
 const digits=num.replace(/^[^0-9]*/,'');
 if(['de','ch'].includes(s)||(s==='y'&&cc==='DE')||(s==='b'&&cc==='HR'))t=digits;
 if(s==='r')bg=red;
 if(['gy','g','as','dub'].includes(s)){bg=green;if(s==='gy')ink=yellow}
 if(['y','qa','my'].includes(s)){bg=yellow;edge=ink=black}
 if(['w','il','ilr'].includes(s)){bg=white;edge=ink=s==='w'?black:s==='il'?blue:red}
 if(['de','ch','gh'].includes(s)){bg=s==='ch'?red:s==='de'?blue:green;shape=poly('5,15 50,5 95,15 95,55 50,65 5,55');y=47}
 if(['it','my'].includes(s)){if(s==='it')bg=green;shape=poly('20,7 80,7 94,21 94,49 80,63 20,63 6,49 6,21');y=47}
 if(s==='hu'){bg=green;shape=poly('10,6 90,6 90,48 50,65 10,48');y=43}
 if(['as','qa'].includes(s))shape=rect(20,5,60,60,4);
 if(['za','na','pr'].includes(s)){shape=poly('50,4 89,19 80,62 20,62 11,19');bg=s==='na'?green:blue;ink=s==='pr'?white:yellow;y=49;if(s==='pr'){top='PUERTO RICO';t=digits;y=53;fs=29}}
 if(s==='diamond'){shape=poly('50,4 96,35 50,66 4,35');bg=green;ink=yellow;fs=25;y=44}
 if(['oval','gu'].includes(s)){shape='<ellipse cx="50" cy="35" rx="43" ry="29"/>';if(s==='gu'){top='GUAM';y=54;fs=30}}
 if(['jp','pref'].includes(s)){shape=s==='jp'?path('M14 8 Q50 3 86 8 Q97 10 89 23 L60 60 Q50 72 40 60 L11 23 Q3 10 14 8Z'):poly('29,5 71,5 91,35 71,65 29,65 9,35');top=s==='jp'?'国 道':'府 道';fs=27;y=42;inside='<text x="50" y="52" fill="white" font-size="7">'+(s==='jp'?'ROUTE':'京都')+'</text>'}
 if(s==='tw'){shape=path('M34 17 C34 0 66 0 66 17 C91 7 98 34 78 40 C92 60 65 75 50 57 C35 75 8 60 22 40 C2 34 9 7 34 17Z');bg=white;ink=black;edge=green;y=46;fs=31}
 if(['mp','federal'].includes(s)){whiteShield();shape=s==='mp'?'<circle cx="50" cy="35" r="28"/>':path('M24 8 Q36 13 50 6 Q64 13 76 8 L84 17 Q77 24 83 37 Q88 52 68 57 Q54 59 50 64 Q46 59 32 57 Q12 52 17 37 Q23 24 16 17 Z');t=digits;fs=31;y=47}
 if(['us','do','ec','kr','qc'].includes(s)){shape=capShield;cap=s==='ec'?'#ffcd21':red;top=({us:'INTERSTATE',do:'R. DOMINICANA',ec:'ECUADOR',kr:'고속국도',qc:'QUÉBEC'})[s];t=s==='us'?digits:num;fs=30;y=51}
 if(['br','ar','mx','sp','pe','co','kh','ph','cr','th','id','on'].includes(s)){
  whiteShield();t=digits;top=({br:'BR',ar:'ARGENTINA',mx:'MÉXICO',sp:num.slice(0,2),pe:'PERÚ',co:'COLOMBIA',kh:'ជាតិ',ph:'',cr:'COSTA RICA',th:'',id:'INDONESIA',on:'ONTARIO'})[s];y=51;fs=30;
  if(s==='br'||s==='co')shape=path('M15 12 Q34 14 50 5 Q66 14 85 12 L83 46 Q82 57 50 64 Q18 57 17 46Z');
  if(s==='sp')shape=poly('13,6 87,6 87,51 50,65 13,51');
  if(s==='ar')shape=path('M18 7 L82 7 L82 36 Q82 57 50 65 Q18 57 18 36Z');
  if(s==='ph'){y=46;fs=33}
  if(s==='th'){shape=rect(18,5,64,60,7);y=57;fs=30;inside='<path fill="#171c22" d="M36 11L46 16L50 9L54 16L64 11L58 21L53 20L57 26L50 24L43 26L47 20L42 21Z"/>'}
  if(s==='id'){shape=poly('20,7 80,7 91,35 80,63 20,63 9,35');cap=red}
  if(s==='on')shape=path('M14 13 L26 22 L34 6 L43 18 L50 5 L57 18 L66 6 L74 22 L86 13 L79 60 L21 60 Z');
 }
 if(['cl','bo','py','uy','au','nz','in','ro','dj','twp','hk','ca'].includes(s)){
  shape=crest;bg=['bo','py','au','ca'].includes(s)?green:['nz','ro'].includes(s)?red:blue;
  if(s==='in'||s==='hk'){bg=s==='in'?yellow:'#f5a41d';ink=edge=black}
  top=({cl:'CHILE',bo:'BOLIVIA',py:'PARAGUAY',uy:'URUGUAY',au:'NATIONAL',in:'NH',ca:'CANADA'})[s]||'';
  t=['py','in','nz','ro','dj'].includes(s)?digits:num;fs=31;y=top?52:45;
  if(s==='au')ink=edge=yellow;
  if(s==='nz')shape=path('M18 6 H82 V33 Q82 55 50 65 Q18 55 18 33Z');
  if(s==='ca'){shape=rect(17,4,66,62,5);inside='<path fill="white" d="M50 13L55 22L61 19L59 30L73 24L69 32L76 35L64 45L67 51L52 50L51 59H49L48 50L33 51L36 45L24 35L31 32L27 24L41 30L39 19L45 22Z"/>';ink=green;fs=20;y=46;top='';}
 }
 if(s==='ae'){shape=path('M8 5 L41 14 L50 7 L59 14 L92 5 L84 40 L65 55 L50 64 L35 55 L16 40Z');fs=26;y=45}
 if(s==='dub')shape=poly('10,7 23,7 23,16 35,16 35,7 44,7 44,16 56,16 56,7 65,7 65,16 77,16 77,7 90,7 90,62 10,62');
 if(plain(r)){bg='#f7faf9';edge='#657b7b';ink='#304f51';if(s==='name'){t=cc;fs=30}}
 if(!shape)shape=rect(5,9,90,52,5);
 fs=Math.min(fs,(shape===crest||top?84:119)/Math.max(1,t.length));
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="300" height="210" viewBox="0 0 100 70"><defs><clipPath id="c">'+shape+'</clipPath></defs><g font-family="Arial, sans-serif" font-weight="bold" text-anchor="middle">'+
 (s==='mp'||s==='federal'?'<rect x="13" y="1" width="74" height="68" rx="2" fill="#14181c"/>':'')+
 '<g stroke-linejoin="round" fill="'+bg+'" stroke="'+(edge===white?'#153539':'white')+'" stroke-width="5">'+shape+'</g>'+
 (cap?'<g clip-path="url(#c)"><rect width="100" height="23" fill="'+cap+'"/><path stroke="white" stroke-width="1.8" d="M0 23H100"/></g>':'')+
 '<g fill="none" stroke-linejoin="round" stroke="'+edge+'" stroke-width="'+(s.startsWith('il')?5:2.6)+'" '+(plain(r)?'stroke-dasharray="6 4"':'')+'>'+shape+'</g>'+inside+
 (top?'<text x="50" y="'+(s==='on'?29:19)+'" fill="'+(s==='id'?white:s==='ec'?black:ink)+'" font-size="'+Math.min(11,91/top.length)+'">'+top+'</text>':'')+
 '<text x="50" y="'+(y-(fs<25&&s!=='ca'?4:0))+'" fill="'+ink+'" font-size="'+fs+'">'+t+'</text></g></svg>';
 const img=new Image();img.onload=render;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);markerCache.set(key,img);return img
}
const roadImg=(r,cl='')=>{const img=marker(r).cloneNode();img.alt=r[0];img.className=cl;return img};
const placeOf=r=>M[r[5]][0], rand=a=>a[Math.floor(Math.random()*a.length)];
function studyLayer(next){
 const old=C;
 plates=next==='plates';
 road=next===true;
 document.querySelector('main').hidden=plates;
 $('platePage').hidden=!plates;
 $('plateTab').setAttribute('aria-pressed',plates);
 $('compare').hidden=!road;
 const anchor=plates?'#plates':road?'#highways':'#area-codes';
 if(location.hash!==anchor&&(plates||location.hash))history.replaceState(null,'',anchor);
 window.scrollTo(0,0);
 $('highways').setAttribute('aria-pressed',road);$('phones').setAttribute('aria-pressed',!road&&!plates);
 $('scope').querySelector('[value=all]').disabled=road||plates;
 if((road||plates)&&$('scope').value==='all')$('scope').value='explorer';
 $('canvas').setAttribute('aria-label',(road?'Highway marker':'Phone code')+' map. Zoom with plus or minus, pan with arrow keys or choose a location from the list.');
 $('search').setAttribute('aria-label',road?'Search for a route, country or place':'Search for a code or place');
 $('roadCard').hidden=true;$('roadTest').hidden=true;
 $('local').hidden=road;$('names').textContent='Places';
 applyScope();openCountry(pool.includes(old)?old:'')
}
$('plateTab').onclick=()=>studyLayer('plates');
$('phones').onclick=()=>studyLayer(false);$('highways').onclick=()=>studyLayer(true);
function roadOpen(c){
 C=c;zones=[];rows=(C?[C]:pool).flatMap(k=>roadData[k][1]);$('picker').value=C;
 $('quick').replaceChildren();for(const k of shortcuts[region]){let b=document.createElement('button');b.textContent=M[k][0];b.onclick=()=>openCountry(k);$('quick').append(b)}
 for(const b of $('nav').children)b.classList.toggle('on',b.dataset.view===(region||'explorer')&&!C);
 $('back').hidden=!C;$('back').textContent=region||'World map';$('cc').textContent='';$('title').textContent=C?M[C][0]:overview();
 $('labels').textContent='Road signs';$('local').hidden=true;$('names').disabled=false;$('recall').disabled=false;$('groups').hidden=true;$('example').hidden=true;$('focus').hidden=true;
 $('search').placeholder=C?'Find a route or place':'Route, place or country';
 roadMode('labels')
}
function roadMode(s){
 mode=s;sel=group=quiz=roadQ=null;group='';answer=revealed=false;limit=75;$('search').value='';$('tip').hidden=true;
 for(const z of ['labels','local','names','recall'])$(z).setAttribute('aria-pressed',z===mode);
 const test=s==='recall';
 $('quick').hidden=!!C||test;$('search').hidden=$('info').hidden=test;$('roadTest').hidden=!test;
 $('level').textContent=test?'Sign practice':C?'Route guide':'Highway markers';
 $('desc').textContent=test?(C?'Recall a place along this route.':'Think of a country where you might see this marker. A design can be shared.'):(C?roadData[C][0]:'Choose a sign to see a route and a nearby place. Compare the outline, color and letters. Dashed boxes show references only.');
 $('hint').textContent=test?'Study the marker, then reveal the location':C&&rows.some(r=>r[7].length)?'Lines show selected sections · Pins show examples':'Approximate locations · Zoom for more';
 $('stats').textContent=C?rows.length+' road '+(rows.length===1?'example':'examples'):pool.length+' locations';
 if(test)roadRound();else{fit();roadPanel()}
}
function roadRound(){
 const cc=C||rand(pool.filter(k=>k!==roadLast&&roadData[k][1].some(r=>!plain(r))));
 const all=roadData[cc][1], art=all.filter(r=>!plain(r)),opts=C?all:art;
 roadQ=rand(opts.length>1?opts.filter(r=>r!==roadQ):opts);roadLast=cc;
 sel=null;revealed=false;fit();roadPanel()
}
function roadTestPanel(){
 const r=roadQ,box=$('roadTest');box.replaceChildren(roadImg(r));const title=document.createElement('strong');
 title.textContent=revealed?placeOf(r)+' · '+r[0]:C?'Where does this road go?':'Which country uses this sign?';
 const sub=document.createElement('span');sub.textContent=revealed?r[1]:plain(r)?r[0]+' · '+roadKind(r):'Look at the shape, colors and number.';
 box.append(title,sub);
 const btn=document.createElement('button');btn.className='solid';btn.textContent=revealed?C&&rows.length===1?'Try again':'Next sign':'Reveal location';
 btn.onclick=()=>{if(revealed)roadRound();else{revealed=true;panTo(r);roadPanel()}};box.append(btn);
 if(revealed){const el=document.createElement('div');el.className='studyNote';el.textContent=roadData[r[5]][0];$('list').append(el)}
}
function roadPanel(){
 const q=norm($('search').value),l=$('list'),card=$('roadCard'),test=mode==='recall';
 $('clear').hidden=!(sel||q);l.replaceChildren();card.hidden=!sel||test;
 if(test){filtered=[roadQ];roadTestPanel();render();return}
 const match=x=>norm(x).replace(/м/g,'m').replace(/р/g,'r').replace(/с/g,'s').replace(/ს/g,'s');
 filtered=rows.filter(r=>!q||match([r[0],r[1],placeOf(r)].join(' ')).includes(match(q))||r[5].toLowerCase()===q);
 if(q)filtered.sort((a,b)=>Number(match(b[0])===match(q))-Number(match(a[0])===match(q)));
 if(sel){let words=document.createElement('div'),b=document.createElement('b'),small=document.createElement('span');b.textContent=sel[0]+' · '+sel[1];small.textContent=roadKind(sel)+(plain(sel)?' only':' · simplified marker');words.append(b,small);card.replaceChildren(roadImg(sel),words)}
 $('count').textContent=nfmt(filtered.length)+(filtered.length===1?' road example':' road examples');
 if(!filtered.length){let t=document.createElement('div');t.className='empty';t.textContent='No matches. Try a shorter number or change the map area.';l.append(t)}
 const order=sel?[sel,...filtered.filter(r=>r!==sel)]:filtered;
 for(const r of order.slice(0,limit)){
  let b=document.createElement('button');b.className='row roadRow'+(r===sel?' selected':'');const words=document.createElement('span'),small=document.createElement('small'),tail=document.createElement('span');tail.className='chev';tail.textContent=r===sel?'✓':'›';
  words.textContent=C?r[0]:placeOf(r)+' · '+r[0];small.textContent=r[1]+(plain(r)?' · '+roadKind(r):'');words.append(small);b.append(roadImg(r),words,tail);b.onclick=()=>roadSelect(r);l.append(b)
 }
 if(order.length>limit){let b=document.createElement('button');b.id='more';b.textContent='Show more';b.onclick=()=>{const pos=l.scrollTop;limit+=75;roadPanel();l.scrollTop=pos};l.append(b)}
 l.scrollTop=0;render()
}
function roadSelect(r){
 if(!C){openCountry(r[5]);if(!r[7])return}
 if(sel===r){sel=null;fit()}else{sel=r;panTo(r)}
 roadPanel()
}
function roadPaint(){
 const test=mode==='recall',marked=test&&revealed?roadQ:sel;
 for(const g of land){
  if(!visible(g))continue;
  const active=C?g.c===C:pool.includes(g.c);
  fill(g,marked&&marked[5]===g.c?'#c2e5cf':active?'#f8f7eb':'#dfe8e5',active?'#77978f':'#a9bdb7',active?.9:.55)
 }
 if(region==='Oceania'&&!C){ctx.save();ctx.translate(360,0);for(const g of land)if(g.c==='AS')fill(g,'#f8f7eb','#71908a',.8);ctx.restore()}
 ctx.restore();targets=[];
 if(test&&!revealed){
  const z=marker(roadQ),width=Math.min(W*.58,285);
  ctx.fillStyle='rgba(231,241,240,.73)';ctx.fillRect(0,0,W,H);
  if(z.naturalWidth)ctx.drawImage(z,(W-width)/2,(H-width*.7)/2,width,width*.7);
  if(plain(roadQ)){ctx.fillStyle='#153d38';ctx.textAlign='center';ctx.font='bold 17px sans-serif';ctx.fillText(roadQ[0],W/2,H/2+width*.35+22,W-24)}
  return
 }
 let items=filtered.slice();if(!C&&!test){const seen=new Set();const first=[],after=[];for(let r of items){if(seen.has(r[5]))after.push(r);else{seen.add(r[5]);first.push(r)}}items=[...first.sort((a,b)=>Number(plain(a))-Number(plain(b))||M[b[5]][3]-M[a[5]][3]),...after]}
 if(marked)items=[marked,...items.filter(r=>r!==marked)];
 for(const r of items.slice().reverse()){
  if(!r[7]?.length)continue;
  const active=r===marked;if(!active&&!C&&scale<4)continue;
  ctx.beginPath();for(const path of r[7]){for(let i=0;i<path.length;i+=2){const p=xy(path[i],path[i+1]);if(!i)ctx.moveTo(...p);else ctx.lineTo(...p)}}
  ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=active?5:C?2:1.15;ctx.strokeStyle=active?'#e57826':marked?'#bbc9c4':C?'#93b7ac':'#acc8bf';ctx.stroke()
 }
 const compact=W<500,seeNames=mode==='names';
 for(const r of items){
  const [x,y]=xy(r[2],r[3]),active=marked===r;if(x<0||x>W||y<0||y>H)continue;
  const str=C?r[1].split(' · ').pop():placeOf(r);ctx.font='600 12px Arial';
  const w=seeNames?Math.min(161,ctx.measureText(str).width+14):active?75:C?(compact?47:60):compact?39:47,h=seeNames?24:w*.7;
  let pos;
  const choices=active?1:C?(rows.length>30?13:58):1;
  for(let i=0;i<choices;i++){
   const rad=i?27+Math.floor((i-1)/12)*14:0,a=i*Math.PI/6,xx=x+rad*Math.cos(a),yy=y+rad*Math.sin(a);
   if(!active&&(xx<w/2||xx>W-w/2||yy<h/2+4||yy>H-38-h/2||(xx<335&&yy<65+h/2)||(xx>W-88&&yy<150+h/2)||targets.some(o=>Math.abs(o.x-xx)<(o.w+w)*.48&&Math.abs(o.y-yy)<(o.h+h)*.5)))continue;
   pos={x:xx,y:yy,w,h,r,str,active};break
  }
  if(!pos){if(C||scale>15){ctx.beginPath();ctx.arc(x,y,2.1,0,7);ctx.fillStyle='#4d8375';ctx.fill()}continue}
  if(Math.hypot(pos.x-x,pos.y-y)>6){ctx.strokeStyle='#67887e';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(pos.x,pos.y);ctx.stroke();ctx.fillStyle='#145246';ctx.beginPath();ctx.arc(x,y,2.5,0,7);ctx.fill()}
  targets.push(pos)
 }
 for(const {x,y,w,h,r,str,active} of targets.slice().reverse()){
  if(active||seeNames){ctx.fillStyle=active?'#0e5149':'white';ctx.beginPath();ctx.roundRect(x-w/2-2,y-h/2-2,w+4,h+4,8);ctx.fill()}
  if(seeNames){ctx.font='600 12px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=active?'white':'#1c3e39';ctx.fillText(str,x,y,w-7)}
  else{const img=marker(r);if(img.naturalWidth)ctx.drawImage(img,x-w/2,y-h/2,w,h)}
 }
}

function showGallery(){
 const box=$('galleryItems'),q=norm($('gallerySearch').value);
 box.replaceChildren();
 for(const c of C?[C]:pool){
  const title=M[c][0],section=document.createElement('section'),h=document.createElement('h3'),grid=document.createElement('div');
  grid.className='galleryGrid';h.textContent=title;section.append(h,grid);
  const seen=new Set();
  for(const r of roadData[c][1]){
   if(q&&!norm([r[0],title,r[1]].join(' ')).includes(q))continue;
   const k=r[6]+(r[6]==='ref'||r[6]==='name'?'':r[0].replace(/[0-9-]/g,''));
   if(!C&&!q&&seen.has(k))continue;
   seen.add(k);
   const b=document.createElement('button'),sub=document.createElement('span'),num=document.createElement('b');
   num.textContent=r[0];sub.textContent=plain(r)?roadKind(r)+' · '+r[1]:r[1];
   b.append(roadImg(r),num,sub);b.onclick=()=>{$('gallery').close();openCountry(c);roadSelect(r)};grid.append(b)
  }
  if(grid.childElementCount)box.append(section);
 }
 if(!box.childElementCount)box.textContent='No matches in this view. Try a shorter route number.';
 $('gallery').scrollTop=0
}
$('compare').onclick=()=>{
 $('galleryTitle').textContent=(C?M[C][0]:region||'World')+' · Sign guide';
 $('galleryDesc').textContent=(C?'All study examples in this location.':'One example per marker style and prefix. Search to include other numbers.')+' Dashed frames are reference labels. Select a card to find it on the map.';
 $('gallerySearch').value='';showGallery();$('gallery').showModal()
}
$('gallerySearch').oninput=showGallery;
$('galleryClose').onclick=()=>$('gallery').close()

function applyScope(){
 const scope=$('scope').value;region=continents[scope]?scope:'';
 pool=geo.filter(c=>region?continents[region].includes(c):scope==='all'||explorer.has(c));
 worldRows=allWorldRows.filter(r=>pool.includes(r[5]));
 localRows=allLocalRows.filter(r=>pool.includes(r[5]));
 for(const r of worldRows)if(sampleOnly(r[5]))localRows.push([...r.slice(0,6),'']);
 $('picker').replaceChildren(new Option('Choose location…',''));
 for(const c of pool)$('picker').append(new Option(road||plates?M[c][0]:M[c][0]+'  +'+M[c][1]+(sampleOnly(c)?'  · national':''),c))
}
function chooseRegion(view){$('scope').value=view;applyScope();openCountry('')}
$('scope').onchange=()=>chooseRegion($('scope').value);
let localQuery='',C='',rows=[],sel=null,group='',mode='labels',scale=1,base=1,ox=0,oy=0,W=0,H=0,ratio=1,targets=[],filtered=[],quiz=null,answer=false,land=[],zones=[],pending=false,limit=100;
const shiftLon=x=>((region==='Oceania'&&!C&&x< -155)?x+360:x);
const proj=(x,y)=>[x,-1.25*180/Math.PI*Math.log(Math.tan(Math.PI/4+Math.max(-86,Math.min(86,y))*Math.PI/450))];
const xy=(x,y)=>{const [a,b]=proj(shiftLon(x),y);return [ox+a*scale,oy+b*scale]};
function make(rings){let p=new Path2D(),lo=1e4,hi=-1e4,top=1e4,end=-1e4;for(const ring of rings){for(let i=0;i<ring.length;i+=2){const [x,y]=proj(ring[i],ring[i+1]);lo=Math.min(lo,x);hi=Math.max(hi,x);top=Math.min(top,y);end=Math.max(end,y);if(i===0)p.moveTo(x,y);else p.lineTo(x,y)}p.closePath()}return {p,lo,hi,top,end}}
for(const c in earth)land.push({...make(earth[c]),c});
const frames={VA:[12.437,41.895,12.466,41.912],US:[-125,24.2,-66.5,49.8],RU:[19,40,180,75],JP:[122.5,24,146.6,46],NZ:[166,-47.6,179,-34],AU:[112,-44,154,-10],NO:[4,57.7,31.5,71.4],CA:[-141,41,-52,73],FR:[-5.3,41,10,51.4],PT:[-9.65,36.8,-6.1,42.3],ES:[-9.5,35.7,4.6,44],GB:[-8.4,49.7,2.3,59],FI:[20,59.5,32,70.4],BR:[-74,-34,-34,5.5],CL:[-76,-56,-66,-17],EC:[-81.5,-5.2,-75,1.8],KI:[172,.8,173.7,2.2],MU:[55.6,-21,64.4,-9.8],TW:[117.8,21.6,122.3,26.7],FJ:[176,-20,181,-15],ZA:[16,-35,33,-22],IN:[68,6,97.5,36],MX:[-118,14,-86,33]};
function fit(){let [l,t,r,b]=[-180,proj(0,81)[1],180,proj(0,-56)[1]];
if(activeRegion()){const [west,south,east,north]=continentBounds[region];[l,t]=proj(west,north);[r,b]=proj(east,south)}
if(C){const q=land.find(v=>v.c===C);if(frames[C]){const [a,z,k,h]=frames[C];[l,t]=proj(a,h);[r,b]=proj(k,z)}else if(q&&q.hi>q.lo){l=q.lo;r=q.hi;t=q.top;b=q.end}else{let [x,y]=proj(...M[C][2]);l=x-1;r=x+1;t=y-1;b=y+1}}
base=scale=Math.min((W-(W<500?32:62))/Math.max(.02,r-l),(H-118)/Math.max(.02,b-t));ox=W/2-(l+r)/2*scale;oy=H/2+11-(b+t)/2*scale;render()}
function resize(){if(plates)return;const rect=canvas.getBoundingClientRect();W=rect.width;H=rect.height;ratio=Math.min(2,window.devicePixelRatio||1);canvas.width=W*ratio;canvas.height=H*ratio;fit();if(sel)panTo(sel);else if(mode==='recall'&&(road?revealed:quiz))panTo(road?roadQ:quiz)}
function render(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;paint()})}}
function visible(g){return g.hi*scale+ox>=0&&g.lo*scale+ox<=W&&g.top*scale+oy<=H&&g.end*scale+oy>=0}
function fill(g,bg,stroke,l){ctx.fillStyle=bg;ctx.fill(g.p,'evenodd');ctx.lineWidth=l/scale;ctx.strokeStyle=stroke;ctx.stroke(g.p)}
function paint(){
if(plates)return;
ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,W,H);ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);ctx.lineJoin='round';
ctx.lineWidth=.6/scale;ctx.strokeStyle='#d8e8ec';ctx.beginPath();for(let i=-180;i<=180;i+=15){ctx.moveTo(i,-150);ctx.lineTo(i,150)}for(let i=-75;i<=75;i+=15){let y=proj(0,i)[1];ctx.moveTo(-180,y);ctx.lineTo(180,y)}ctx.stroke();
if(road)return roadPaint();
for(const g of land){if(!visible(g))continue;let f=C?g.c===C?'#f8f8ef':'#dce5e1':M[g.c]?colors[M[g.c][1][0]]:'#e1e8e8';if(!C&&mode==='local')f=M[g.c]?.[4].length?'#dceadf':'#e7eae8';if(!C&&mode!=='local'&&group&&M[g.c]?.[1][0]!==group)f='#e0e6e3';if(!C&&!pool.includes(g.c))f='#dce5e1';fill(g,f,C?'#acbdb8':'#5e7774',C?.68:.75)}
const real=detailed.has(C);
if(!C&&mode==='local'){
 for(const c of pool){
  const countryShape=land.find(v=>v.c===c);
  if(!countryShape||!visible(countryShape))continue;
  if((c==='DE'||c==='AT')&&scale<5)continue;
  for(const z of countryZones(c)){
   if(!visible(z)||!z.d)continue;
   const active=!group||group===z.digit;
   const col=active?colors[z.digit]:'#e4e9e7';
   const dense=c==='DE'||c==='AT';
   fill(z,col,dense&&scale<95?col:'#55766e',dense?.35:.48);
  }
 }
 for(const g of land)if(pool.includes(g.c)&&visible(g)){ctx.strokeStyle='#284642';ctx.lineWidth=1.15/scale;ctx.stroke(g.p)}
 if(region==='Oceania'){ctx.save();ctx.translate(360,0);for(const g of land)if(g.c==='AS')fill(g,'#bde7d4','#577570',.8);ctx.restore()}
}

for(const g of zones){if(!visible(g))continue;let f=g.d?colors[g.digit]:'#f8f8f1';if((group&&g.digit!==group)||(sel&&real&&g.d!==sel[0]))f='#e2e8e4';fill(g,f,(C==='DE'||C==='AT')&&scale<94?f:real?'#344044':'#778d85',C==='BR'?1.05:.64)}
if(sel&&real)for(const g of zones)if(g.d===sel[0])fill(g,colors[g.digit],'#123431',2.6)
ctx.restore();
targets=[];const occupied=[];const small=W<520;const items=(mode==='recall'?[quiz]:filtered).filter(Boolean).sort((a,b)=>a===sel?-1:b===sel?1:b[4]-a[4]);
const labelsize=small?12:C==='BR'?Math.max(12,Math.min(18,scale*1.05)):14;
const codes=mode==='labels'||mode==='local'; const dots=[];
if(mode==='local'&&!C){const seen=new Set(),first=[],rest=[];for(const v of items){if(seen.has(v[5]))rest.push(v);else{seen.add(v[5]);first.push(v)}}items.splice(0,items.length,...first,...rest)}

for(const r of items){
 let [x,y]=xy(r[2],r[3]);if(x<1||x>W-1||y<1||y>H-1)continue
 const focus=r===sel||mode==='recall',showcase=['BR','CO','EC','PE','BO','UY','CL','PY'].includes(C)&&codes;
 const text=mode==='recall'?(answer?r[0]:'?'):codes?r[0]:r[1].split(/[,·/]/)[0].trim();
 let fs=focus?17:showcase?Math.min(labelsize,scale<18?13:16):C?13:12;
 ctx.font=(focus?'750 ':showcase?'600 ':'650 ')+fs+'px -apple-system,BlinkMacSystemFont,Arial,sans-serif';
 let width=ctx.measureText(text).width+(showcase&&!focus?2:12),h=fs+(showcase&&!focus?1:8);
 let tx=x,ty=y,placed=false;
 if(!focus&&C&&C!=='BR'&&(!(C==='DE'||C==='AT')||scale>150))dots.push([x,y,r]);
 const off=showcase?[[0,0],[0,-10],[9,5],[-9,5],[0,12],[14,-8],[-15,-9],[16,12],[-16,12],...Array.from({length:72},(_,i)=>{const a=i*Math.PI/8,r=22+Math.floor(i/16)*9;return [Math.cos(a)*r,Math.sin(a)*r]})]:[[0,0]];
 for(const [dx,dy] of off){tx=x+dx;ty=y+dy;if(!focus&&((!C&&(ty+h/2>H-42||ty-h/2<55))||ty-h/2<0||tx-width/2<0||tx+width/2>W||ty+h/2>H||occupied.some(k=>Math.abs(k[0]-tx)<(k[2]+width)/2+2&&Math.abs(k[1]-ty)<(k[3]+h)/2+1)))continue;placed=true;break}
 if(!placed)continue;
 occupied.push([tx,ty,width,h]);targets.push({x:tx,y:ty,w:width,h,r,fs,text,focus,showcase});
}
for(const [x,y,r] of dots){ctx.fillStyle='#1a454c9a';ctx.beginPath();ctx.arc(x,y,2,0,Math.PI*2);ctx.fill()}
for(const o of targets){if(!o.showcase)continue;const [a,b]=xy(o.r[2],o.r[3]);if(Math.hypot(a-o.x,b-o.y)>7){ctx.strokeStyle='#253e45';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(o.x,o.y);ctx.stroke();ctx.beginPath();ctx.arc(a,b,1.7,0,7);ctx.fillStyle='#243d46';ctx.fill()}}
for(const {x,y,w,h,r,fs,text,focus,showcase} of targets.slice().reverse()){
 if(!showcase||focus){ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,focus?7:5);ctx.fillStyle=focus?'#102f39':mode==='local'&&r[6]?colors[r[6]]:'#ffffffef';ctx.fill();ctx.lineWidth=focus?2:1;ctx.strokeStyle=focus?'white':'#38595577';ctx.stroke()}
 ctx.font=(focus?'750 ':showcase?'600 ':'650 ')+fs+'px -apple-system,BlinkMacSystemFont,Arial,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
 if(showcase&&!focus){ctx.lineWidth=2.5;ctx.strokeStyle='#ffffffb5';ctx.strokeText(text,x,y+.5)}
 ctx.fillStyle=focus?'white':'#132f37';ctx.fillText(text,x,y+.5);
}
if(C&&!rows.length&&mode!=='recall'){ctx.textAlign='center';const [x,y]=xy(...M[C][2]);ctx.fillStyle='#0b4942';ctx.font='bold 20px system-ui';ctx.fillText('+'+M[C][1],x,y)}
}
function hit(x,y){
 const pt=targets.find(q=>Math.abs(q.x-x)<q.w/2+2&&Math.abs(q.y-y)<q.h/2+2);
 if(pt)return pt.r;
 const test=g=>visible(g)&&ctx.isPointInPath(g.p,(x-ox)/scale,(y-oy)/scale,'evenodd');
 ctx.save();ctx.resetTransform();let r=null;
 if(!C){let g=land.find(v=>pool.includes(v.c)&&test(v));if(g){r=worldRows.find(v=>v[5]===g.c);
 if(!road&&mode==='local'&&detailed.has(g.c)){const z=countryZones(g.c).findLast(o=>test(o)&&o.d&&(!group||o.digit===group));if(z)r=filtered.find(v=>v[5]===g.c&&v[0]===z.d)||r}
}}
 else {const g=zones.findLast(v=>v.d&&(!group||v.digit===group)&&test(v));if(g)r=filtered.find(v=>v[0]===g.d)}
 ctx.restore();return r
}
function panTo(r,zoom=false){
 const [x,y]=xy(r[2],r[3]);if(zoom||x<44||x>W-44||y<77||y>H-50){if(zoom)scale=Math.max(scale,base*2.1);const [a,b]=proj(shiftLon(r[2]),r[3]);ox=W/2-a*scale;oy=H/2-b*scale}render()
}
function zoom(f,x=W/2,y=H/2){let z=Math.max(base*.65,Math.min(base*140,scale*f));ox=x-(x-ox)*z/scale;oy=y-(y-oy)*z/scale;scale=z;render()}
function select(r,fromList=false){if(road){$('tip').hidden=true;return roadSelect(r)}
 if(!C){const local=mode==='local'&&!r[0].startsWith('+');openCountry(r[5]);if(local){const row=rows.find(t=>t[0]===r[0]);if(row)select(row,true)}return}
 if(sel===r&&!fromList){resetFilters();return}
 sel=r;panTo(r,fromList&&rows.length>120);panel()
 if(!fromList){let i=filtered.indexOf(r);if(i>=limit){limit=i+1;list()}const el=$('list').querySelector('.selected');if(el)$('list').scrollTop=el.offsetTop-$('list').offsetTop-42}
}
function resetFilters(){sel=null;group='';$('search').value='';limit=100;panel();render()}
let countryTip='',countryNote='';
function modeSet(s){if(road)return roadMode(s);
 $('tip').hidden=true;
 for(const opt of $('picker').options)if(opt.value){
  const k=opt.value;
  opt.textContent=s==='recall'?M[k][0]:M[k][0]+'  +'+M[k][1]+(sampleOnly(k)?'  · national':'');
 }
 if(C){
  $('hint').textContent=countryTip;
  $('desc').textContent=s==='recall'?'Name a local prefix for the marked place. More than one may be valid.':countryNote;
 }
 if(s==='recall'&&mode!=='recall')practiceLocal=!C&&mode==='local';mode=s;$('local').hidden=!!C;$('labels').textContent=C?'Codes':'+Codes';if(!C){$('level').textContent=s==='local'?'Domestic prefixes':$('scope').value==='explorer'?'GeoGuessr Explorer':'International calling codes';$('search').placeholder=s==='local'?'Local code, city or country':'Country, city, +code or local prefix';$('hint').textContent=s==='local'?'Local prefixes · Zoom in or choose a label':'Select a country · + means international';$('desc').textContent=s==='local'?'Zoom in to separate local prefixes. Select a colored label for the country view, or search a code to compare countries.':'Choose a country for local prefixes. Search +81 for a calling code or 011 for regional matches worldwide.'}
sel=null;group='';$('search').value='';quiz=null;answer=false;
 $('quick').hidden=!!C||s==='recall';$('example').hidden=!C||rows.length>0||s==='recall';
 if(!C){
  $('title').textContent=overview();
  if(s==='local'){
   const count=pool.filter(c=>!sampleOnly(c)).length;
   $('desc').textContent=count+' of '+pool.length+' locations have local examples. A + marks a national clue. Select a country to see how its colors work.';
   $('hint').textContent='Regional examples · Zoom in for more codes';
  }else if(s==='recall'){$('desc').textContent=practiceLocal?'Recall a local prefix. Locations without local data use their international code.':'Recall the international calling code for the marked location.'}
  else if(region)$('desc').textContent='Select a country or choose Local to compare regional prefixes across '+region+'.';
 }
 if(s==='recall'){$('hint').textContent='Recall the code, then reveal it';if(C&&!rows.length){$('cc').textContent='';$('stats').textContent=M[C][0];$('desc').textContent='Try to recall the international calling code.'}}
 else if(C&&!rows.length){$('cc').textContent='+'+M[C][1];$('stats').textContent=C+' · National format'}

 for(const z of ['labels','local','names','recall'])$(z).setAttribute('aria-pressed',z===mode);
 if(s==='recall')nextRound();else{fit();panel()}
}
function nextRound(){
 let options=rows;
 if(!C&&practiceLocal){const cs=pool.filter(c=>c!==quiz?.[5]);const code=cs[Math.floor(Math.random()*cs.length)];options=localRows.filter(r=>r[5]===code)}
 if(C&&!rows.length)options=allWorldRows.filter(r=>r[5]===C);
 const pick=options.length>1?options.filter(v=>v!==quiz):options;
 quiz=pick[Math.floor(Math.random()*pick.length)];answer=false;fit();if(quiz)panTo(quiz);panel()
}
function openCountry(c){$('tip').hidden=true;if(plates){C=c;$('picker').value=c;plateBook.open();return}if(road)return roadOpen(c);
 C=c;rows=C?M[C][4]:worldRows;zones=C?countryZones(C):[];
 $('picker').value=C;$('tip').hidden=true;
 for(const b of $('nav').children)b.classList.toggle('on',b.dataset.view===(region||'explorer')&&!C)
 $('level').textContent=!C?'International calling codes':C==='BR'?'Municipal DDD areas':C==='US'?'Numbering plan areas':C==='FR'?'Historical regions':rows.length?'Regional examples':'Calling code only';
 $('title').textContent=C?M[C][0]:'World overview';$('cc').textContent=C?'+'+M[C][1]:'';
 $('desc').textContent=!C?'Choose a country for local prefixes. Search +81 for a calling code or 011 for regional matches worldwide.':C==='BR'?'Each outlined area shares a two-digit DDD. Colors group the first digit.':C==='US'?'Overlapping codes can serve the same area. Select a code to bring its boundary or example location forward.':C==='FR'?'Historical patterns only. Since 2023, a landline beginning with 01–05 can move anywhere in mainland France.':!rows.length?'This atlas has the international code only. Local prefixes are unavailable here or have little geographic value.':C==='CX'?'Shared with parts of Australia. The longer 08 9164 prefix is especially useful on local signs.':C==='JP'?'Read the digit after 0. Look for 01 in Hokkaido and 09 in the southwest. Shading shows a prefecture example.':C==='CA'?'Many codes overlap. Pins show sample places. A province color represents just one example.':C==='AU'||C==='NZ'||C==='KR'?'Colors follow broad landline patterns by administrative region. Local exceptions occur near borders.':'Use labels for local clues. Each shaded administrative region shows one example. Other codes can occur inside it.';
 $('hint').textContent=!C?'Select a country · + means international':C==='BR'?'DDD boundaries · Color by first digit':C==='US'?'Some area codes overlap · Zoom for detail':!rows.length?'No domestic examples in this view':C==='FR'?'Historical patterns · Before 2023':'Study colors · Administrative borders only';
 $('stats').textContent=C?'+'+M[C][1]+'  ·  '+C:nfmt(localRows.length-pool.filter(sampleOnly).length)+' local prefixes';$('back').hidden=!C;
 $('search').placeholder=C?'Find a code or place':'Country, city, +code or local prefix';
 $('recall').disabled=false;$('names').disabled=!rows.length;
 $('quick').replaceChildren();for(const key of shortcuts[region]){const b=document.createElement('button');b.textContent=M[key][0];b.onclick=()=>openCountry(key);$('quick').append(b)}
 $('back').textContent=region||'World map';
 if(C&&!rows.length){$('example').replaceChildren('Example landline format');const b=document.createElement('strong');b.textContent=M[C][5]||'+'+M[C][1];$('example').append(b);$('desc').textContent='Use the country code and number length as clues. This view has no reliable local split. The example shows one possible format.'}
 const notes={
 DE:['5,200 dialing areas','The digit after 0 sets the color. Try 030 for Berlin, 040 for Hamburg and 089 for Munich. Zoom in for individual service areas.'],
 AT:['1,022 dialing areas','01 is Vienna. Compare 0316 in Graz with 0512 in Innsbruck. Boundaries follow the published RTR file from 2009.'],
 AR:['300 area codes','011 covers greater Buenos Aires. Compare 02 in much of the south and west with 03 in the north and northeast. The pins locate towns.'],
 CO:['7 regional groups','Look at the last digit of 60X. Bogotá uses 601, Medellín 604 and the Caribbean coast 605.'],
 PE:['Department groups','Lima and Callao share 01. Compare 084 around Cusco with 054 in Arequipa.'],
 EC:['Province groups','02 covers Quito and Santo Domingo. Look for 04 in Guayaquil and 07 around Cuenca.'],
 BO:['Department groups','2 covers the western highlands, 3 the eastern and northern lowlands, and 4 the central and southern group.'],
 UY:['Local prefixes','2 suggests greater Montevideo. Numbers starting with 4 point inland or to other coastal cities. Longer prefixes narrow it down further.'],
 CL:['24 area codes','Look for 5X in the north and 6X in the far south. Santiago uses 2. Several regions have multiple area codes.'],
 PY:['Local examples','021 points to greater Asunción, 061 to Ciudad del Este and 071 to Encarnación. Shading uses one example per department.'],
 IT:['Regional examples','Italy keeps the initial 0 even after +39. Look for 02 around Milan and 06 around Rome. Provincial colors show examples.'],
 ES:['Provincial examples','Read the second digit for the color. Madrid uses 91, Barcelona 93. Many provinces have both 8 and 9 prefixes.'],
 GB:['Area examples','020 is London. Compare 0131 in Edinburgh, 0141 in Glasgow and 028 in Northern Ireland. The colors follow administrative examples.'],
 RO:['County examples','Bucharest and Ilfov use 021 or 031. Several counties use matching pairs beginning 02 and 03.']
 };
 if(notes[C]){[$('level').textContent,$('desc').textContent]=notes[C]}
 if(['DE','AT'].includes(C))$('hint').textContent='Dialing boundaries · Zoom for outlines';
 if(['CO','BO','EC','PE'].includes(C))$('hint').textContent='Regional codes · Administrative boundaries';

 countryNote=$('desc').textContent;countryTip=$('hint').textContent;
 limit=100;modeSet(activeRegion()?'local':'labels')
}
function panel(){if(road)return roadPanel();
 const q=norm($('search').value);localQuery=q;const grouped=[...new Set(shownRows().map(r=>r[6]).filter(Boolean))].sort();
 $('groups').replaceChildren();$('groups').hidden=mode==='recall'||!rows.length||grouped.length<2;
 for(const d of grouped){const b=document.createElement('button');b.textContent=d;b.style.backgroundColor=colors[d];b.setAttribute('aria-pressed',group===d);b.className=group&&group!==d?'off':'';b.title='Filter color group '+d;b.onclick=()=>{group=group===d?'':d;sel=null;limit=100;$('search').value='';panel();render()};$('groups').append(b)}
 filtered=rows.filter(r=>(!group||r[6]===group)&&(!q||r[0].startsWith(q)||norm(r[1]).includes(q)||(!C&&norm(r[5])===q)));
 if(mode==='local')filtered=localRows.filter(r=>(!group||r[6]===group)&&(!q||r[0].startsWith(q)||norm(r[1]).includes(q)));
 if(q)filtered.sort((a,b)=>Number(b[0]===q)-Number(a[0]===q)||Number(norm(b[1])===q)-Number(norm(a[1])===q));
 $('focus').hidden=!sel;$('search').hidden=mode==='recall'||!rows.length;
 if(sel){$('focus').replaceChildren();const label=document.createElement('b');label.textContent=sel[0];$('focus').append(label,'  ·  '+sel[1])}
 $('clear').hidden=!(sel||group||q);$('info').hidden=mode==='recall';
 $('count').textContent=nfmt(filtered.length)+' '+(mode==='local'?'map entries':C?(['BR','DE','AT','AR'].includes(C)?'area codes':'prefix examples'):'countries and territories');
 list();render()
}
function list(){
 const l=$('list'),y=l.scrollTop;l.replaceChildren();
 if(mode==='recall'&&quiz){$('count').textContent=quiz[0].startsWith('+')?'International calling code':'Regional practice';const box=document.createElement('div');box.id='study';const p=document.createElement('p'),btn=document.createElement('button');p.textContent=answer?quiz[0]+'  ·  '+quiz[1]:(quiz[0].startsWith('+')?'What is the calling code for '+quiz[1]+'?':'Name a local prefix for '+quiz[1]+'.');btn.className='solid';btn.textContent=answer?(C&&rows.length<2?'Try again':'Next place'):'Reveal code';btn.onclick=()=>{if(answer)nextRound();else{answer=true;list();render()}};box.append(p,btn);l.append(box);return}
 if(C&&!rows.length){const t=document.createElement('div');t.className='empty';t.textContent='Use Practice to test the country code, or choose another location from the menu.';l.append(t);$('count').textContent='National clue';return}
 const row=(r,other)=>{const btn=document.createElement('button'),code=document.createElement('span'),name=document.createElement('span'),tail=document.createElement('span');btn.className='row'+(sel===r?' selected':'');code.className='code';code.style.backgroundColor=colors[r[6]]||'#edf2f3';code.textContent=r[0];name.textContent=r[1];tail.className='chev';tail.textContent=sel===r?'✓':'›';
 if(other){let small=document.createElement('small');small.textContent=M[other][0]+'  +'+M[other][1];name.append(small)}
 btn.append(code,name,tail);btn.onclick=()=>{if(other)openCountry(other);select(r,true)};l.append(btn)};
 const q=norm($('search').value);
 for(const r of filtered.slice(0,limit))row(r);
 let extra=[];
 if(!C&&mode!=='local'&&q&&!q.startsWith('+')&&!group){for(const c of pool)for(const r of M[c][4])if(r[0]===q||(q.length>=3&&norm(r[1]).includes(q)))extra.push([r,c]);
 if(extra.length){let h=document.createElement('div');h.className='empty';h.textContent=nfmt(extra.length)+' regional matches';l.append(h);for(const [r,c] of extra.slice(0,limit))row(r,c)}}
 if(!filtered.length&&!extra.length){let div=document.createElement('div');div.className='empty';div.textContent=rows.length?'No matches here. Clear the filter or try the world search.':'Try another country from the menu or return to the world map.';l.append(div)}
 if(Math.max(filtered.length,extra.length)>limit){const b=document.createElement('button');b.id='more';b.textContent='Show more';b.onclick=()=>{limit+=150;list()};l.append(b)}
 l.scrollTop=sel||limit>100?y:0
}
$('nav').onclick=e=>{if(e.target.dataset.view)chooseRegion(e.target.dataset.view)};
$('picker').onchange=e=>openCountry(e.target.value);$('back').onclick=()=>openCountry('');
$('about').onclick=$('about2').onclick=()=>$('docs').showModal();$('close').onclick=()=>$('docs').close();
$('search').oninput=()=>{group='';sel=null;limit=100;panel();if(filtered.length===1&&(C||road))panTo(filtered[0])};
$('search').onkeydown=e=>{if(e.key==='Enter')$('list').querySelector('.row')?.click()};
$('clear').onclick=()=>{resetFilters();fit()};
for(const z of ['labels','local','names','recall'])$(z).onclick=()=>modeSet(z);
$('plus').onclick=()=>zoom(1.45);$('minus').onclick=()=>zoom(1/1.45);$('fit').onclick=()=>{fit();if(mode==='recall'&&(!road||revealed))panTo(road?roadQ:quiz)};
canvas.onwheel=e=>{e.preventDefault();$('tip').hidden=true;zoom(Math.exp(Math.max(-.6,Math.min(.6,-e.deltaY*.002))),e.offsetX,e.offsetY)};
canvas.onkeydown=e=>{const k=e.key;if(k==='+'||k==='=')zoom(1.4);else if(k==='-')zoom(1/1.4);else if(k.startsWith('Arrow')){e.preventDefault();ox+=(k==='ArrowLeft'?1:k==='ArrowRight'?-1:0)*65;oy+=(k==='ArrowUp'?1:k==='ArrowDown'?-1:0)*65;render()}else if(k==='Home')fit()};
const pointers=new Map();let moved=false,dist=0,start=[];
canvas.onpointerdown=e=>{pointers.set(e.pointerId,[e.offsetX,e.offsetY]);canvas.setPointerCapture(e.pointerId);start=[e.offsetX,e.offsetY];moved=pointers.size>1;dist=0;$('tip').hidden=true};
canvas.onpointermove=e=>{
 let x=e.offsetX,y=e.offsetY;
 if(pointers.has(e.pointerId)){const [px,py]=pointers.get(e.pointerId);pointers.set(e.pointerId,[x,y]);if(pointers.size===2){const [[a,b],[c,d]]=[...pointers.values()],v=Math.hypot(a-c,b-d);if(dist&&v)zoom(v/dist,(a+c)/2,(b+d)/2);dist=v;moved=true}else{if(Math.hypot(x-start[0],y-start[1])>3)moved=true;if(moved){ox+=x-px;oy+=y-py;render()}}return}
 if(mode==='recall'||e.pointerType==='touch')return;
 const t=$('tip'),r=hit(x,y);t.hidden=!r;if(r){t.textContent=road?(r[7]?placeOf(r)+' · '+r[0]+' · '+r[1]:r[1]):r[0]+'  ·  '+r[1];t.style.left=Math.max(6,Math.min(W-t.offsetWidth-7,x+14))+'px';t.style.top=(y<85?y+20:y-t.offsetHeight-12)+'px'}
};
canvas.onpointerleave=()=>$('tip').hidden=true;
canvas.onpointercancel=e=>{pointers.delete(e.pointerId);moved=true};
canvas.onpointerup=e=>{pointers.delete(e.pointerId);if(!moved&&mode!=='recall'){const r=hit(e.offsetX,e.offsetY);if(r)select(r);else if(sel)resetFilters()}$('tip').hidden=true};
new ResizeObserver(resize).observe(canvas);resize();$('scope').value='Europe';studyLayer(location.hash==='#plates'?'plates':location.hash!=='#area-codes');
