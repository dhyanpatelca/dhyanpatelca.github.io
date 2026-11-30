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
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
