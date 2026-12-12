// ROSĒ · Interacción de la página: pestañas del menú, buscador y menú móvil
// Necesita que menu.js se cargue antes.
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ITEMS=[];
for(const [ck,c] of Object.entries(M)) c.tabs.forEach(([tn,secs],ti)=>secs.forEach(([sn,its,cols])=>its.forEach(a=>ITEMS.push({cat:ck,ti,sec:sn,cols,n:a[0],d:a[1],p:a[2],from:a[3],opts:a[4]}))));
let cat='alimentos',tab={alimentos:0,bebidas:0,postres:0};
const itemHTML=it=>{
  const two=Array.isArray(it.p);
  const pr=two?`<span class="pr">${it.p[0]?'$'+it.p[0]:''}</span><span class="pr">${it.p[1]?'$'+it.p[1]:''}</span>`:`<span class="pr">${it.from?'<small>desde</small>':''}$${it.p}</span>`;
  const ul=it.opts&&it.cat==='postres'?`<ul>${it.opts.map(o=>`<li>${esc(o)}</li>`).join('')}</ul>`:'';
  return `<div class="it"><div class="tx"><h3>${esc(it.n)}</h3><p>${esc(it.d)}</p>${ul}</div>${pr}</div>`;
};
const secHTML=(name,items,cols)=>`<div class="sec"><h3 class="sh">${esc(name)}${cols?'<i>Caliente</i><i>Frío</i>':''}</h3>${items.map(itemHTML).join('')}</div>`;
function render(){
  $$('#cats .cat').forEach(b=>b.setAttribute('aria-selected',b.dataset.c===cat));
  const c=M[cat];
  $('#sub').innerHTML=c.tabs.length>1?c.tabs.map(([n],i)=>`<button role="tab" data-t="${i}" aria-selected="${i===tab[cat]}">${esc(n)}</button>`).join(''):'';
  const secs=c.tabs[tab[cat]][1];
  $('#list').innerHTML=secs.map(([sn,_,cols])=>secHTML(sn,ITEMS.filter(x=>x.cat===cat&&x.ti===tab[cat]&&x.sec===sn),cols)).join('');
}
$('#cats').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;$('#q').value='';search();render()});
$('#sub').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;tab[cat]=+b.dataset.t;render()});
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function search(){
  const raw=$('#q').value.trim(),q=norm(raw);
  $('#cats').style.display=$('#sub').style.display=q?'none':'';
  if(!q){render();return}
  const r=ITEMS.filter(i=>norm(i.n+' '+i.d+' '+i.sec+' '+(i.opts||[]).join(' ')).includes(q));
  $('#list').innerHTML=r.length?secHTML(`${r.length} resultado${r.length>1?'s':''}`,r,r.some(i=>Array.isArray(i.p))):`<p class="empty">No encontramos “${esc(raw)}”. Prueba con otra palabra.</p>`;
}
$('#q').addEventListener('input',search);
const top=$('#top'),bg=$('#burger');
bg.onclick=()=>{const o=top.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
$('#nav').addEventListener('click',e=>{if(e.target.closest('a')){top.classList.remove('open');bg.setAttribute('aria-expanded',false)}});
render();
}
