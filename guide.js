(()=>{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
let messageTimer;
function message(text){
  $('#toast').textContent=text;
  clearTimeout(messageTimer);
  messageTimer=setTimeout(()=>$('#toast').textContent='',2600)
}
const jumps=all('.jump a'), panels=jumps.map(link=>$(link.hash)), bar=$('.jump nav');
let last=null;
function track(){
  $('#back').hidden=window.scrollY<550;
  let i=panels.findLastIndex(p=>p.getBoundingClientRect().top<126);
  if(last===i)return;
  last=i;
  jumps.forEach((a,j)=>{
    a.classList.toggle('active',i===j);
    if(i===j)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
  });
  if(i<0){bar.scrollLeft=0;return}
  const active=jumps[i];
  if(bar.scrollWidth>bar.clientWidth)bar.scrollLeft+=active.getBoundingClientRect().left-bar.getBoundingClientRect().left-bar.clientWidth/2+active.offsetWidth/2
}
track();window.addEventListener('scroll',track,{passive:true});window.addEventListener('resize',track);
$('#back').onclick=()=>{window.scrollTo({top:0});history.replaceState(null,'',location.pathname+location.search)};
const statusKey='tour-one-saved-'+location.host+'-the-golf-record';
function saved(){try{return localStorage.getItem(statusKey)==='yes'}catch{return false}}
function updateSave(){
 const yes=saved();
 all('.save').forEach(b=>{b.setAttribute('aria-pressed',String(yes));b.setAttribute('aria-label',yes?'Remove saved article':'Save article on this device');b.querySelector('span').textContent=yes?'Saved':'Save'})
}
updateSave();all('.save').forEach(b=>b.onclick=()=>{
  try{localStorage.setItem(statusKey,saved()?'no':'yes');updateSave();message(saved()?'Saved on this device':'Removed from saved articles')}catch{message('Use your browser bookmark to save this guide.')}
});
const search=$('#search input'), results=$('#results');
function find(){
  const q=search.value.trim().toLowerCase();
  results.replaceChildren();
  const seen=new Set();
  all('#menu nav a').forEach(a=>{
    const dest=$(a.hash);
    const area=dest.matches('h2')?dest.closest('section')||dest.nextElementSibling:dest;
    const text=a.textContent+' '+dest.innerText.split('\n')[0]+' '+(area?.innerText||'');
    if(q&&a.hash==='#guide')return;
    if(q&&!text.toLowerCase().includes(q)||seen.has(a.hash))return;
    results.append(a.cloneNode(true));seen.add(a.hash)
  });
  if(!results.children.length)results.textContent='No matching section. Try “price”, “wedge” or “18”.'
}
search.oninput=find;search.onkeydown=e=>{if(e.key==='Enter')results.querySelector('a')?.click()};
all('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target.closest('[data-close],a')||e.target===d&&(e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom))d.close()}));
all('[data-dialog]').forEach(b=>b.onclick=()=>{if(b.dataset.dialog==='search'){search.value='';find()}$('#'+b.dataset.dialog).showModal()});
all('[data-photo]').forEach(b=>b.onclick=()=>{let img=b.querySelector('img');$('#zoom img').src=img.src;$('#zoom img').alt=img.alt;$('#zoom').showModal()});
const shareUrl=location.href.split('#')[0],u=encodeURIComponent(shareUrl),title=encodeURIComponent(document.title);
$('#share input').value=shareUrl;$('#email').href='mailto:?subject='+title+'&body='+u;$('#tweet').href='https://twitter.com/intent/tweet?text='+title+'&url='+u;$('#facebook').href='https://www.facebook.com/sharer/sharer.php?u='+u;
all('.share').forEach(b=>b.onclick=()=>$('#share').showModal());
$('[data-copy]').onclick=async()=>{try{await navigator.clipboard.writeText(shareUrl);$('#share').close();message('Article link copied')}catch{$('#share input').select();$('[data-copy]').textContent='Select and copy the link below'}};
all('[data-count]').forEach(btn=>btn.onclick=()=>{
  all('[data-count]').forEach(t=>t.setAttribute('aria-pressed',String(t===btn)));
  const n=Number(btn.dataset.count),p=({12:60,24:90,48:160})[n],d=n/12,cost=d*58,gap=cost-p,discount=d*53-p;
  $('#unit').textContent='$'+(p/n).toFixed(2); $('#dozen').textContent='$'+(p/d);
  $('#price').textContent='$'+p; $('#comp').textContent='$'+cost;
  $('#diff').textContent=gap>0?'Save $'+gap+' on '+n+' balls ('+Math.round(100*gap/cost)+'%).':'Tour One costs $'+(-gap)+' more for one dozen.';
  $('#sale').textContent='At Titleist’s $53 holiday price per dozen, '+(discount>0?'the saving is $'+discount+'.':'Tour One costs $'+(-discount)+' more.')
});
})();
