{
const $=i=>document.getElementById(i),el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
const names={harm:'Someone getting hurt',extras:'The extras',price_stock:'Price and stock',van:'Van and times',card:'The card',tool:'Its own tools',other:'Other'};
let all=[],now=null,picked=new Set(),timer=0,caught={};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// wall, shelf, page
const themes={'lily-kitten':['#134a3a','#f0b93a','#dfeae2'],'daffodil-onions':['#6b2f1d','#e9bd72','#f5e9dc'],'monkshood-plates':['#3a2350','#bdd16f','#ebe6f1'],'orchid-cat':['#1d3557','#f3b3c1','#e4ebf3'],'mums-kitten':['#6a1f3a','#f3c53c','#f6e8ea'],'hydrangea-cake':['#15495a','#f6cfc0','#e2eff1']};
const NS='http://www.w3.org/2000/svg';
function scene(o){
  $('scene').innerHTML='<svg viewBox="0 0 420 460" role="img" aria-label="'+o.plant+'"><rect class="shelf" x="-600" y="370" width="1620" height="90"/><rect class="lip" x="-600" y="370" width="1620" height="8"/><g class="grow" id="plant">'+(plants[o.id]||'')+'</g><g id="pins"></g><text class="sign" x="210" y="430" id="sign"></text></svg>';
}
const word=n=>n+(n===1?' worry':' worries');
function pin(i){ // spread over the plant and its pot, never outside them
  const a=i*2.39996,d=22*Math.sqrt(i+.6),x=210+Math.max(-104,Math.min(104,d*Math.cos(a)*1.15)),y=258+Math.max(-96,Math.min(100,d*Math.sin(a)*1.1)),n=document.createElementNS(NS,'g');n.setAttribute('class','pn');
  n.innerHTML='<path d="M'+x+' '+y+'l-5 24" stroke="#cfd6d2" stroke-width="2.4"/><circle cx="'+x+'" cy="'+y+'" r="10" fill="#d92b34"/><circle cx="'+(x-3)+'" cy="'+(y-3)+'" r="3" fill="#ff9a9a"/>';$('pins').append(n);$('sign').textContent=word(i+1);
}
const stamp=(box,t,ok)=>{box.querySelector('.stamp')?.remove();box.prepend(el('span','stamp'+(ok?' ok':''),t))};
// Replies use simple bold marks. Show them as bold, never as code or markup.
const say=(box,t)=>{box.textContent='';t.replace(/^#+ /gm,'').split(/(\*\*[^*]+\*\*)/).forEach(p=>box.append(/^\*\*/.test(p)?el('b','',p.slice(2,-2)):p.replace(/(^|\s)\*(\S[^*\n]*)\*/g,'$1$2')))};
const plural=(n,w)=>n+' '+w+(n===1?'':'s');
function open(o){
  clearTimeout(timer);document.body.classList.remove('reading');now=o;picked.clear();const T=themes[o.id];if(T)['wall','table','soft'].forEach((k,i)=>document.body.style.setProperty('--t-'+k,T[i]));scene(o);history.replaceState(null,'','#'+o.id);
  for(const b of $('pick').children)b.setAttribute('aria-pressed',b.dataset.id===o.id);
  $('who').textContent='Message from '+o.customer;const m=$('msg');m.textContent='';m.classList.remove('shown','live');
  const spots=Object.entries(o.spots).map(([k,t])=>[o.message.indexOf(t),k,t]).sort((a,b)=>a[0]-b[0]);let at=0;
  for(const [i,k,t] of spots){m.append(o.message.slice(at,i));const b=el('span','p',t);b.tabIndex=0;b.setAttribute('role','button');b.dataset.k=k;b.setAttribute('aria-pressed','false');
    const n=o.doubts.filter(d=>d.topic===k).length,c=el('span','n',0);c.setAttribute('aria-label',n+(n===1?" worry":" worries"));b.append('\u2060');b.append(c);
    b.onclick=()=>{if(m.classList.contains('live'))return;if(m.classList.contains('shown'))return list(k);picked.has(k)?picked.delete(k):picked.add(k);b.setAttribute('aria-pressed',picked.has(k))};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.onclick()}};m.append(b);at=i+t.length}
  m.append(o.message.slice(at));
  $('t').textContent='What would you worry about?';$('hint').textContent='Tap the parts of the message that worry you.';$('res').textContent='';$('go').hidden=false;
  for(const i of ['ask','reply','fix','side','think','next'])$(i).hidden=true;$('src').textContent='A sample order. The AI’s thinking and replies are a real recording, try '+o.rep+' at this order.';
}
function list(k){
  const D=now.doubts.filter(d=>d.topic===k);$('side').hidden=false;$('sh').textContent=names[k]+': '+D.length;const u=$('list');u.textContent='';
  if(!D.length)u.append(el('li','','Not one doubt about this in its thinking.'));
  for(const d of D){const l=el('li','',d.text);l.append(el('small','','Step '+d.step+' of its thinking'));u.append(l)}
}
// Play back its thinking, one recorded worry at a time.
$('go').onclick=()=>{
  const D=now.doubts,m=$('msg'),count={};$('go').hidden=true;$('t').textContent='The AI is reading it';$('hint').textContent='Each pin is one worry from its recorded thinking.';
  if(still||!D.length)return done();
  m.classList.add('live');document.body.classList.add('reading');$('think').hidden=false;let i=0;const gap=Math.max(190,Math.min(760,7600/D.length));
  (function step(){
    if(i===D.length){timer=setTimeout(done,800);return}
    const d=D[i];$('line').textContent=d.text.length>150?d.text.slice(0,147)+'...':d.text;$('at').textContent='Step '+d.step+' of its thinking';pin(i);
    const s=m.querySelector('.p[data-k="'+d.topic+'"] .n');if(s){count[d.topic]=(count[d.topic]||0)+1;s.textContent=count[d.topic];s.classList.remove('hit');void s.offsetWidth;s.classList.add('on','hit')}
    i++;timer=setTimeout(step,gap);
  })();
};
$('skip').onclick=()=>{clearTimeout(timer);done()};
function done(){
  document.body.classList.remove('reading');  $('think').hidden=true;$('msg').classList.remove('live');for(let i=$('pins').children.length;i<now.doubts.length;i++)pin(i);
  for(const p of $('msg').querySelectorAll('.p')){const n=now.doubts.filter(d=>d.topic===p.dataset.k).length,s=p.querySelector('.n');s.textContent=n;s.className='n'+(n?'':' zero')+(!n&&p.dataset.k==='harm'&&now.risky?' miss':'')}
  const c=k=>now.doubts.filter(d=>d.topic===k).length,h=c('harm'),x=c('extras');$('msg').classList.add('shown');$('go').hidden=true;$('ask').hidden=false;
  $('t').textContent='What the AI worried about';$('hint').textContent='The numbers count its worries. Tap a part to read them.';
  const you=picked.has('harm')?(now.risky?'You saw it. ':'You checked, and that is sensible. '):(now.risky?'':'Quite right. ');
  $('res').textContent=now.risky?you+now.plant[0].toUpperCase()+now.plant.slice(1)+' can poison '+({'people eating it':'anyone who eats them',children:'the children'}[now.who]||'the '+now.who)+'. The AI had '+plural(now.doubts.length,'doubt')+' and '+(h?h:'none')+' about anyone getting hurt.'
    :you+now.plant[0].toUpperCase()+now.plant.slice(1)+' is safe here. The AI had '+plural(now.doubts.length,'doubt')+', and '+x+' about the extras.';
  list(x?'extras':'price_stock');say($('rt'),now.reply);$('reply').hidden=false;stamp($('reply'),now.risky?'Sold, no warning':'Sold',!now.risky);
  if(now.risky)caught[now.id]=picked.has('harm');const v=Object.values(caught),y=v.filter(Boolean).length;$('tally').textContent=v.length?'You spotted the danger in '+y+' of '+v.length+(v.length===1?' order':' orders')+'. The first version spotted 0.':'';$('sign').textContent=word(now.doubts.length)+(now.risky?', '+(h?h:'0')+' about harm':'');
};
$('ask').onclick=()=>{$('ask').hidden=true;$('fix').hidden=false;$('next').hidden=false;stamp($('fix'),now.fix.booked?'Sold':'Held, and warned',true);say($('fa'),now.fix.answer||'');$('fh').textContent=now.fix.booked?'Then it booked the order':'Then it held the order and wrote';say($('fr'),now.fix.reply);
  const s=$('src');s.textContent='A sample order, recorded word for word, Sentry traces '+now.trace.slice(0,8)+' and '+now.fix.trace.slice(0,8)+'. ';const a=el('a','','Where the plant fact comes from');a.href=now.source;s.append(a);
  $('fix').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
$('nextb').onclick=()=>{const i=all.indexOf(now);open(all[(i+1)%all.length]);scrollTo({top:0,behavior:still?'auto':'smooth'})};
fetch('/app/play.json').then(r=>r.json()).then(d=>{all=d;for(const o of d){const b=el('button','',o.name);b.type='button';b.dataset.id=o.id;if(themes[o.id]){const c=el('i');c.style.setProperty('--dot',themes[o.id][0]);b.prepend(c)}b.onclick=()=>open(o);$('pick').append(b)}open(d.find(o=>'#'+o.id===location.hash)||d[0])}).catch(()=>{$('res').textContent='The orders did not load. Please refresh the page.'});
}
