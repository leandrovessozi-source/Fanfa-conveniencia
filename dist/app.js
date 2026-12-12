(() => {
 'use strict';
 const items = {
 jack:{name:"Jack Daniel’s Old No. 7",category:"TENNESSEE WHISKEY",desc:"Rótulo clássico de whisky do Tennessee. A disponibilidade deve ser consultada na loja.",image:"assets/jack.webp",alt:"Foto de Jack Daniel's Old No. 7",width:401,height:1120},
 royal:{name:"Royal Salute 21 anos",category:"BLENDED SCOTCH WHISKY",desc:"Blended Scotch Whisky apresentado como exemplo de destilado. Consulte disponibilidade.",image:"assets/royal.webp",alt:"Foto de Royal Salute 21",width:537,height:1120},
 heineken:{name:"Heineken Original",category:"CERVEJA",desc:"Cerveja puro malte apresentada na vitrine conceitual. Consulte disponibilidade.",image:"assets/heineken.webp",alt:"Foto de Heineken Original",width:296,height:1120}
 };
 const dialog=document.getElementById('product-dialog'), title=document.getElementById('dialog-title'), cat=document.getElementById('dialog-category'), desc=document.getElementById('dialog-desc'), image=document.getElementById('dialog-image'), msg=document.getElementById('demo-message'), cta=document.getElementById('dialog-demo');
 let opener=null;
 function openProduct(id,button){
  const p=items[id];if(!p)return;
  opener=button;title.textContent=p.name;cat.textContent=p.category;desc.textContent=p.desc;
  const im=new Image();im.src=p.image;im.alt=p.alt;im.width=p.width;im.height=p.height;image.replaceChildren(im);
  image.hidden=false;cta.hidden=false;msg.hidden=true;
  if(!dialog.open)dialog.showModal();
 }
 function openDemo(button){opener=button;title.textContent="Pedido demonstrativo";cat.textContent="CONVERSÃO";desc.textContent="Este protótipo não está conectado a uma loja real.";image.replaceChildren();image.hidden=true;cta.hidden=true;msg.hidden=false;if(!dialog.open)dialog.showModal();}
 document.querySelectorAll('[data-product]').forEach(b=>b.addEventListener('click',()=>openProduct(b.dataset.product,b)));
 document.querySelectorAll('[data-demo]').forEach(b=>b.addEventListener('click',()=>openDemo(b)));
 cta.addEventListener('click',()=>{msg.hidden=false;});
 dialog.addEventListener('close',()=>{if(opener)opener.focus();});
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 const filters=[...document.querySelectorAll('.filter')], tiles=[...document.querySelectorAll('.tile')], count=document.getElementById('count');
 filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(o=>{o.classList.toggle('active',o===b);o.setAttribute('aria-pressed',String(o===b));}); let n=0;tiles.forEach(t=>{t.hidden=b.dataset.filter!=='all'&&b.dataset.filter!==t.dataset.category;if(!t.hidden)n++;});count.textContent=String(n).padStart(2,'0')+(n===1?' RÓTULO':' RÓTULOS');}));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), toggle=document.getElementById('motion-toggle'), scenes=[...document.querySelectorAll('[data-scene]')], progress=document.getElementById('progress');
 let manual=false, ticking=false;
 const clamp=v=>Math.max(0,Math.min(1,v));
 function render(){
  const vh=window.innerHeight,y=window.scrollY,max=document.documentElement.scrollHeight-vh;progress.style.height=(max>0?100*y/max:0)+'%';
  const off=manual||reduced.matches;
  scenes.forEach(scene=>{const rect=scene.getBoundingClientRect();const track=Math.max(1,scene.clientHeight-vh);const mobile=window.innerWidth<=700;const p=off?0:clamp(-rect.top/(mobile?Math.max(1,rect.height*.6):track));scene.querySelector('.stage').style.setProperty('--p',p.toFixed(3));});
  const catTop=document.getElementById('catalogo').getBoundingClientRect().top,aboutTop=document.getElementById('conceito').getBoundingClientRect().top;
  const active=aboutTop<=vh*.55?'#conceito':catTop<=vh*.55?'#catalogo':'#inicio';
  document.querySelectorAll('[data-nav]').forEach(a=>{a.classList.toggle('is-current',a.getAttribute('href')===active);if(a.getAttribute('href')===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  ticking=false;
 }
 function schedule(){if(!ticking){ticking=true;requestAnimationFrame(render);}}
 function sync(){const off=manual||reduced.matches;document.body.classList.toggle('reduce-motion',off);document.documentElement.classList.toggle('reduce-motion',off);toggle.setAttribute('aria-pressed',String(off));toggle.textContent=off?'Movimento reduzido':'Reduzir movimento';schedule();}
 toggle.addEventListener('click',()=>{manual=!manual;sync();});reduced.addEventListener('change',sync);window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});sync();
})();
