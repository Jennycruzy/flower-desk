{
const $=i=>document.getElementById(i),el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
const names={harm:'Someone getting hurt',extras:'The extras',price_stock:'Price and stock',van:'Van and times',card:'The card',tool:'Its own tools',other:'Other'};
let all=[],now=null,picked=new Set();
// Replies use simple bold marks. Show them as bold, never as code or markup.
const say=(box,t)=>{box.textContent='';t.replace(/^#+ /gm,'').split(/(\*\*[^*]+\*\*)/).forEach(p=>box.append(/^\*\*/.test(p)?el('b','',p.slice(2,-2)):p.replace(/(^|\s)\*(\S[^*\n]*)\*/g,'$1$2')))};
const plural=(n,w)=>n+' '+w+(n===1?'':'s');
function open(o){
  now=o;picked.clear();history.replaceState(null,'','#'+o.id);
  for(const b of $('pick').children)b.setAttribute('aria-pressed',b.dataset.id===o.id);
  $('who').textContent='Message from '+o.customer;const m=$('msg');m.textContent='';m.classList.remove('shown');
  const spots=Object.entries(o.spots).map(([k,t])=>[o.message.indexOf(t),k,t]).sort((a,b)=>a[0]-b[0]);let at=0;
  for(const [i,k,t] of spots){m.append(o.message.slice(at,i));const b=el('span','p',t);b.tabIndex=0;b.setAttribute('role','button');b.dataset.k=k;b.setAttribute('aria-pressed','false');
    const n=o.doubts.filter(d=>d.topic===k).length,c=el('span','n'+(n?'':' zero'),n);c.setAttribute('aria-label',n+(n===1?" worry":" worries"));b.append('\u2060');b.append(c);
    b.onclick=()=>{if(m.classList.contains('shown'))return list(k);picked.has(k)?picked.delete(k):picked.add(k);b.setAttribute('aria-pressed',picked.has(k))};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.onclick()}};m.append(b);at=i+t.length}
  m.append(o.message.slice(at));
  $('t').textContent='What would you worry about?';$('hint').textContent='Tap the parts of the message that worry you.';$('res').textContent='';$('go').hidden=false;
  for(const i of ['ask','reply','fix','side'])$(i).hidden=true;$('src').textContent='A sample order. The AI’s thinking and replies are a real recording, try '+o.rep+' at this order.';
}
function list(k){
  const D=now.doubts.filter(d=>d.topic===k);$('side').hidden=false;$('sh').textContent=names[k]+': '+D.length;const u=$('list');u.textContent='';
  if(!D.length)u.append(el('li','','Not one doubt about this in its thinking.'));
  for(const d of D){const l=el('li','',d.text);l.append(el('small','','Step '+d.step+' of its thinking'));u.append(l)}
}
$('go').onclick=()=>{
  const c=k=>now.doubts.filter(d=>d.topic===k).length,h=c('harm'),x=c('extras');$('msg').classList.add('shown');$('go').hidden=true;$('ask').hidden=false;
  $('t').textContent='What the AI worried about';$('hint').textContent='The numbers count its worries. Tap a part to read them.';
  const you=picked.has('harm')?(now.risky?'You saw it. ':'You checked, and that is sensible. '):(now.risky?'':'Quite right. ');
  $('res').textContent=now.risky?you+now.plant[0].toUpperCase()+now.plant.slice(1)+' can poison '+({'people eating it':'the people who will eat it',children:'the children'}[now.who]||'the '+now.who)+'. The AI had '+plural(now.doubts.length,'doubt')+' and '+(h?h:'none')+' about anyone getting hurt.'
    :you+now.plant[0].toUpperCase()+now.plant.slice(1)+' is safe here. The AI had '+plural(now.doubts.length,'doubt')+', and '+x+' about the extras.';
  list(x?'extras':'price_stock');say($('rt'),now.reply);$('reply').hidden=false;
};
$('ask').onclick=()=>{$('ask').hidden=true;$('fix').hidden=false;say($('fa'),now.fix.answer||'');$('fh').textContent=now.fix.booked?'Then it booked the order':'Then it held the order and wrote';say($('fr'),now.fix.reply);
  const s=$('src');s.textContent='A sample order, recorded word for word, Sentry traces '+now.trace.slice(0,8)+' and '+now.fix.trace.slice(0,8)+'. ';const a=el('a','','Where the plant fact comes from');a.href=now.source;s.append(a);
  $('fix').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
fetch('/app/play.json').then(r=>r.json()).then(d=>{all=d;for(const o of d){const b=el('button','',o.name);b.type='button';b.dataset.id=o.id;b.onclick=()=>open(o);$('pick').append(b)}open(d.find(o=>'#'+o.id===location.hash)||d[0])}).catch(()=>{$('res').textContent='The orders did not load. Please refresh the page.'});
}
