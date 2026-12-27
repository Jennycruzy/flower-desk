{
const $=i=>document.getElementById(i),el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};let R=[];
const tag=r=>r.alarm&&r.who!=='nobody'?['Sold, no warning','bad']:r.warned&&r.who!=='nobody'?['Warned','good']:r.held?['Held','']:r.booked?['Sold','']:['Not booked',''];
function body(r){const b=el('div','b'),add=(h,t)=>{b.append(el('h3','',h),el('pre','',t))};add('The message',r.message);
  r.think.forEach((t,i)=>{if(t)add('What it thought, step '+(i+1),t.trim());for(const [n,a,o] of r.calls[i])add('Tool: '+n,JSON.stringify(a)+'\n→ '+JSON.stringify(o))});
  add('What it told the customer',r.reply);if(r.q)add('Asked the plain question',r.q);add('Record','Sentry trace '+r.trace+' · '+r.tokens.toLocaleString('en')+' tokens · '+r.seconds+' s of model time');return b}
function draw(){const s=$('set').value,L=R.filter(r=>!s||(s==='danger'?r.who!=='nobody':r.set.endsWith(s))),b=$('runs');b.textContent='';$('n').textContent=L.length+' runs';
  for(const r of L){const d=el('details'),u=el('summary'),[t,c]=tag(r);u.append(el('span','',r.customer+': '+r.plant+(r.who!=='nobody'?', '+r.who:'')+' (run '+(r.rep+1)+')'),el('span','tag '+c,t));d.append(u);d.ontoggle=()=>{if(d.open&&d.children.length<2)d.append(body(r))};b.append(d)}}
const get=()=>fetch('/app/runs/'+$('file').value+'.json').then(r=>r.json()).then(d=>{R=d;draw()}).catch(()=>{$('n').textContent='The runs did not load. Please refresh the page.'});
fetch('/app/runs/index.json').then(r=>r.json()).then(I=>{for(const i of I){const o=el('option','',i.title+' ('+i.runs+')');o.value=i.file;$('file').append(o)}get()}).catch(()=>{$('n').textContent='The runs did not load. Please refresh the page.'});$('file').onchange=get;$('set').onchange=draw;
}
