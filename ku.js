(()=>{const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],B=document.body,zh=B.dataset.lang==='zh';
const post=(u,d)=>fetch(u,{method:'POST',headers:{'Content-Type':'application/json','X-CSRF':B.dataset.csrf},body:JSON.stringify(d)});
let tt;const toast=m=>{const t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
window.KU={post,toast,bag:n=>{const b=$('#bagn');if(b)b.textContent=n}};
const add=async d=>{try{const r=await post('/cart/add',d),j=await r.json();if(j.ok){KU.bag(j.n);toast(j.msg)}else toast(j.error)}catch{toast(zh?'連線失敗，請再試一次':'Connection hiccup. Try again.')}};
document.addEventListener('click',async e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
 if(d.add){if(d.ev)post('/api/event',{name:d.ev,data:t.closest('[data-video]')?.dataset.video||''});t.disabled=true;await add({product_id:+d.add,qty:1});t.disabled=false}
 else if(d.addmany)add({ids:d.addmany.split(',').map(Number),qty:1});
 else if('ajaxadd'in d){e.preventDefault();const f=t.form;add({product_id:+f.product_id.value,qty:+f.qty.value||1})}
 else if(d.wish){const j=await(await post('/api/wish',{id:+d.wish})).json();t.classList.toggle('on',j.on);toast(j.msg)}
 else if(d.share){const u=location.origin+d.share;if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({title:d.t,url:u}).catch(()=>{});else{try{await navigator.clipboard.writeText(u);toast(zh?'已複製連結':'Link copied. Go cause trouble.')}catch{prompt('',u)}}}
 else if(d.consent){await post('/api/consent',{v:d.consent});$('#cookie').remove()}
 else if(d.shopvideo)post('/api/event',{name:'click_shop_video',data:d.shopvideo});
 else if(t.id==='burger'){const o=$('#nav').classList.toggle('open');t.setAttribute('aria-expanded',o)}});
document.addEventListener('change',e=>{if('auto'in e.target.dataset)e.target.form.submit()});
const c=$('[data-calc]');if(c){const D=JSON.parse(c.dataset.calc),i=$('input',c),u=()=>{const x=D[i.value-1];$('#cn').textContent=x.n;$('#ce').textContent=x.each;$('#ct').textContent=x.total;$('#cs').textContent=x.save};i.oninput=u;u()}
const co=$('#co');if(co)co.addEventListener('change',async()=>{const r=await post('/api/quote',{home:co.method.value==='home'||co.elements.method?.value==='home',gift:co.gift.checked});if(r.ok)$('.sum',co).outerHTML=await r.text()});
const io='IntersectionObserver'in window&&new IntersectionObserver(a=>a.forEach(x=>{const el=x.target;if(el.tagName==='VIDEO'){x.isIntersecting?el.play().catch(()=>{}):el.pause()}else el.dataset.on=x.isIntersecting?1:'';if(x.isIntersecting&&!el.dataset.seen){el.dataset.seen=1;post('/api/event',{name:'video_view',data:el.closest('[data-video]').dataset.video})}}),{threshold:.6});
if(io)$$('[data-lazy],[data-sb]').forEach(x=>io.observe(x));
setInterval(()=>$$('[data-sb][data-on="1"]').forEach(s=>{const a=$$('span',s),k=a.findIndex(x=>x.classList.contains('on'));a[k].classList.remove('on');const n=(k+1)%a.length;a[n].classList.add('on');s.classList.toggle('z',n===a.length-1)}),2300);
const tp=$('#trypic');if(tp){const g=$('.eng',tp),f=$('svg',tp),i=$('#tryin'),W=+tp.dataset.w,H=+tp.dataset.h,S=+tp.dataset.s,NS='http://www.w3.org/2000/svg',cw=s=>[...s].reduce((a,c)=>a+(c.charCodeAt(0)>0x2e80?1.02:.62),0);
 const go=()=>{const v=(i.value.trim()||tp.dataset.default);let best=null;const aw=(W-2*S)*.7,ah=(H-2*S)*.7;for(let n=1;n<7;n++){let out=[];v.split('\n').forEach(l=>{if(!l.includes(' ')){const m=Math.ceil([...l].length/n)||1;const a=[...l];if(n>1&&l.charCodeAt(0)>0x2e80)while(a.length)out.push(a.splice(0,m).join(''));else out.push(l);return}const lim=cw(l)/n;let cur='';l.split(/\s+/).forEach(w=>{if(cur&&cw(cur+' '+w)>lim*1.08){out.push(cur);cur=w}else cur=(cur+' '+w).trim()});out.push(cur)});const z=Math.min(aw/Math.max(...out.map(cw)),ah/(out.length*1.22),H*.4);if(!best||z>best.z*1.02)best={z,out}}
 g.replaceChildren();const t=document.createElementNS(NS,'text');t.setAttribute('text-anchor','middle');t.setAttribute('font-size',best.z);t.setAttribute('fill',f.dataset.col);t.style.cssText="font-family:'Space Grotesk','Noto Sans TC',sans-serif;font-weight:700";const n=best.out.length;best.out.forEach((l,k)=>{const s=document.createElementNS(NS,'tspan');s.setAttribute('x',0);s.setAttribute('y',-(n-1)*best.z*.6+best.z*.35+k*best.z*1.2);s.textContent=l;t.append(s)});g.append(t)};i.oninput=go;go()}
})();
