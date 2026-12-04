const lb=document.getElementById('lb'),lbimg=document.getElementById('lbimg'),lbcap=document.getElementById('lbcap'),lbsub=document.getElementById('lbsub');
document.querySelectorAll('.plate,.feature .frame').forEach(el=>{
  el.addEventListener('click',()=>{
    lbimg.src=el.dataset.full||el.querySelector('img').src;
    lbcap.textContent=el.dataset.title||'';
    lbsub.textContent=el.dataset.sub||'';
    lb.classList.add('open');
  });
});
if(lb){
  document.getElementById('lbx').onclick=()=>lb.classList.remove('open');
  lb.onclick=e=>{if(e.target===lb)lb.classList.remove('open')};
  document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('open')});
}
const hd=document.querySelector('header');
const onScroll=()=>hd.classList.toggle('scrolled',window.scrollY>10);
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
const stagger=new Map();
document.querySelectorAll('.rv').forEach(el=>{
  const p=el.parentElement,i=stagger.get(p)||0;
  stagger.set(p,i+1);
  el.style.transitionDelay=Math.min(i*70,350)+'ms';
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const tw=document.getElementById('tw');
if(tw){
  const words=['Photography','Design','Illustration','Social Media'];
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    tw.textContent=words[0];
  }else{
    let wi=0,ci=0,del=false;
    const tick=()=>{
      const w=words[wi];
      tw.textContent=w.slice(0,ci);
      let wait=del?38:78;
      if(!del&&ci===w.length){wait=1700;del=true;}
      else if(del&&ci===0){del=false;wi=(wi+1)%words.length;wait=380;}
      else ci+=del?-1:1;
      setTimeout(tick,wait);
    };
    tick();
  }
}
