// The first page: things move once, when you reach them.
{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!still){
  document.documentElement.classList.add('js');
  const S=document.querySelectorAll('[data-in]');S.forEach(s=>s.classList.add('wait'));
  const io=new IntersectionObserver(E=>{for(const e of E)if(e.isIntersecting){io.unobserve(e.target);e.target.classList.remove('wait');const c=e.target.querySelector('[data-to]');if(c)words(e.target,c)}},{threshold:.3});S.forEach(s=>io.observe(s));
  // the number climbs with the words it is counting
  function words(box,c){const W=box.querySelectorAll('.words span'),to=+c.dataset.to,t0=performance.now();W.forEach(w=>w.style.opacity=0);let shown=0;(function f(t){const k=Math.min(1,(t-t0)/2400),n=Math.round(to*(k*k*(3-2*k)));while(shown<n&&shown<W.length)W[shown++].style.opacity=1;c.textContent=n;if(k<1)requestAnimationFrame(f)})(t0)}
  // the label under the vase counts the pins as they land
  const L=document.getElementById('vt'),P=[...document.querySelectorAll('.pin')].map(p=>parseFloat(p.style.animationDelay)*1000+300);
  if(L&&P.length){const end=L.textContent,rest=end.replace(/^\d+/,''),t0=performance.now();(function f(t){const n=P.filter(d=>t-t0>d).length;L.textContent=n+rest;if(n<P.length)requestAnimationFrame(f);else L.textContent=end})(t0)}
}
}
