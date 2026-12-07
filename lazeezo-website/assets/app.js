const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const WA=document.body.dataset.wa;
let cart={};
try{cart=JSON.parse(localStorage.getItem('lz-cart'))||{}}catch(e){}
const send=t=>{const u='https://wa.me/'+WA+'?text='+encodeURIComponent(t);if(!window.open(u,'_blank'))location.href=u};
const total=()=>Object.values(cart).reduce((a,i)=>a+i.p*i.q,0);
function draw(){
  try{localStorage.setItem('lz-cart',JSON.stringify(cart))}catch(e){}
  $('#count').textContent=Object.values(cart).reduce((a,i)=>a+i.q,0);
  $('#total').textContent='₹'+total();
  const box=$('#lines');box.textContent='';
  for(const [n,i] of Object.entries(cart)){
    const d=document.createElement('div');d.className='line-item';
    const s=document.createElement('span');s.textContent=n+' — ₹'+i.p*i.q;d.append(s);
    const b=(t,k)=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.onclick=()=>{i.q+=k;if(i.q<1)delete cart[n];draw()};return x};
    d.append(b('−',-1),String(i.q),b('+',1));box.append(d);
  }
  const empty=!Object.keys(cart).length;
  if(empty)box.textContent='Your cart is empty. Add something tasty from the menu.';
  $('#send').disabled=empty;
}
$$('button.add').forEach(b=>b.onclick=()=>{
  const n=b.dataset.name;cart[n]=cart[n]||{p:+b.dataset.price,q:0};cart[n].q++;draw();
  b.textContent='Added ✓';setTimeout(()=>b.textContent='+ Add',900);
});
$('[data-open]').onclick=()=>$('#drawer').hidden=false;
$('#drawer').onclick=e=>{if(e.target.id==='drawer'||e.target.closest('[data-close]'))$('#drawer').hidden=true};
$('#order').onsubmit=e=>{
  e.preventDefault();const f=e.target.elements;
  const lines=Object.entries(cart).map(([n,i])=>`• ${i.q} x ${n} = ₹${i.p*i.q}`).join('\n');
  send(`Hi LAZEEZO! I want to order:\n${lines}\n\nTotal: ₹${total()}\nName: ${f.n.value}\nAddress: ${f.a.value}${f.x.value?'\nNote: '+f.x.value:''}`);
};
const m=$('#msg');
if(m)m.onsubmit=e=>{e.preventDefault();send(`Hi LAZEEZO! I am ${m.elements.n.value}.\n${m.elements.m.value}`)};
function filter(k){
  const btn=$(`.filters [data-f="${k}"]`);if(!btn)return;
  $$('.filters button').forEach(x=>x.classList.toggle('on',x===btn));
  $$('.card[data-cat]').forEach(c=>c.hidden=k!=='all'&&c.dataset.cat!==k);
}
$$('.filters button').forEach(b=>b.onclick=()=>filter(b.dataset.f));
if(location.hash)filter(location.hash.slice(1));
draw();
