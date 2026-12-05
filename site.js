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
  const words=['Photography','Graphic Design','Illustration','Social Media','Content Creation','Video Production','SEO'];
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
const mb=document.getElementById('menubtn'),mp=document.getElementById('menupanel');
if(mb&&mp){
  const closeMenu=()=>{mp.classList.remove('open');mb.setAttribute('aria-expanded','false');};
  mb.addEventListener('click',e=>{e.stopPropagation();const open=mp.classList.toggle('open');mb.setAttribute('aria-expanded',String(open));});
  document.addEventListener('click',e=>{if(!mp.contains(e.target))closeMenu();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
}
const ph=document.querySelector('.pagehero h1');
if(ph&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const segs=[];
  ph.childNodes.forEach(n=>{
    if(n.nodeType===3&&n.textContent)segs.push({t:n.textContent,em:false});
    else if(n.nodeType===1)segs.push({t:n.textContent,em:true});
  });
  const total=segs.reduce((a,s)=>a+s.t.length,0);
  let shown=0;
  const render=()=>{
    let left=shown,out='';
    for(const s of segs){
      const take=Math.max(0,Math.min(left,s.t.length));
      const part=s.t.slice(0,take).replace(/&/g,'&amp;').replace(/</g,'&lt;');
      if(part)out+=s.em?'<em>'+part+'</em>':part;
      left-=take;
      if(left<=0)break;
    }
    ph.innerHTML=out+'<span class="caret"></span>';
  };
  render();
  const step=()=>{
    shown++;
    render();
    if(shown<total)setTimeout(step,46);
    else setTimeout(()=>{const c=ph.querySelector('.caret');if(c)c.classList.add('done');},2400);
  };
  setTimeout(step,350);
}
const simEl=document.getElementById('sim');
if(simEl){
  const STOPS=[1.4,1.8,2,2.8,4,5.6,8,11,16,22];
  const COC={'ff':0.029,'apsc':0.019,'mft':0.015,'mf':0.043};
  const SNAME={'ff':'Full Frame','apsc':'APS-C','mft':'Micro Four Thirds','mf':'Medium Format'};
  const state={dist:6,focal:85,apIdx:1,sensor:'ff',subject:'human'};
  const $=id=>document.getElementById(id);
  const distR=$('sim-dist'),focalR=$('sim-focal'),apR=$('sim-ap');
  const FT=304.8;
  const fmtD=mm=>{
    if(!isFinite(mm))return 'Infinity';
    const ft=mm/FT;
    if(ft<1)return (mm/25.4).toFixed(1)+' in';
    if(ft<20)return ft.toFixed(1)+' ft';
    return Math.round(ft)+' ft';
  };
  const xOf=ft=>{
    const lo=Math.log10(0.5),hi=Math.log10(300);
    const c=Math.max(0.5,Math.min(300,ft));
    return 110+(Math.log10(c)-lo)/(hi-lo)*830;
  };
  const silhouettes={
    human:'<circle cx="0" cy="-118" r="13"/><path d="M-11 -104 Q0 -110 11 -104 L14 -58 L8 -58 L10 0 L3 0 L0 -52 L-3 0 L-10 0 L-8 -58 L-14 -58 Z"/>',
    desk:'<circle cx="-6" cy="-104" r="12"/><path d="M-16 -90 Q-4 -96 6 -90 L9 -52 L4 -52 L5 -30 L-10 -30 L-11 -52 L-17 -52 Z"/><rect x="-34" y="-32" width="72" height="6" rx="2"/><rect x="-30" y="-26" width="5" height="26"/><rect x="29" y="-26" width="5" height="26"/>',
    dog:'<path d="M-38 -38 Q-40 -52 -28 -54 L-14 -56 Q-8 -70 4 -68 L10 -58 L34 -54 Q44 -52 42 -42 L40 -30 L34 -30 L32 -8 L26 -8 L24 -28 L-22 -28 L-24 -8 L-30 -8 L-32 -30 L-38 -30 Z"/><circle cx="34" cy="-58" r="9"/>',
    product:'<rect x="-24" y="-58" width="48" height="58" rx="4"/><rect x="-24" y="-40" width="48" height="5"/><circle cx="0" cy="-66" r="7"/>'
  };
  function compute(){
    const f=state.focal,N=STOPS[state.apIdx],c=COC[state.sensor];
    const s=state.dist*FT;
    const H=f+(f*f)/(N*c);
    const Dn=s*(H-f)/(H+s-2*f);
    const Df=(H-s)>0? s*(H-f)/(H-s) : Infinity;
    return {f,N,c,s,H,Dn,Df,total:isFinite(Df)?Df-Dn:Infinity};
  }
  function blurAt(dmm,r){
    const f=r.f,N=r.N,s=r.s;
    let coc;
    if(!isFinite(dmm))coc=(f*f)/(N*(s-f));
    else coc=(f*f)*Math.abs(dmm-s)/(N*dmm*(s-f));
    const ratio=coc/r.c;
    return ratio<=1?0:Math.min(16,(ratio-1)*2.6);
  }
  function render(){
    const r=compute();
    distR.value=state.dist; focalR.value=state.focal; apR.value=state.apIdx;
    const setFill=(el,min,max)=>{el.style.setProperty('--fill',((el.value-min)/(max-min)*100)+'%')};
    setFill(distR,1,100); setFill(focalR,14,200); setFill(apR,0,STOPS.length-1);
    $('sim-dist-v').textContent=state.dist+' ft';
    $('sim-focal-v').textContent=state.focal+' mm';
    $('sim-ap-v').textContent='f/'+STOPS[state.apIdx];
    $('r-near').textContent=fmtD(r.Dn);
    $('r-far').textContent=fmtD(r.Df);
    $('r-total').textContent=isFinite(r.total)?fmtD(r.total):'To infinity';
    $('r-hyper').textContent=fmtD(r.H);
    $('r-sensor-note').textContent=SNAME[state.sensor]+' · circle of confusion '+COC[state.sensor]+' mm';
    const xn=xOf(r.Dn/FT),xf=isFinite(r.Df)?xOf(r.Df/FT):985,xs=xOf(state.dist),xh=xOf(r.H/FT);
    const zone=$('dof-zone'); zone.setAttribute('x',xn); zone.setAttribute('width',Math.max(4,xf-xn));
    const nearL=$('dof-near'); nearL.setAttribute('x1',xn); nearL.setAttribute('x2',xn);
    const farL=$('dof-far'); farL.setAttribute('x1',xf); farL.setAttribute('x2',xf);
    const hyp=$('dof-hyp'); hyp.setAttribute('x1',xh); hyp.setAttribute('x2',xh);
    $('dof-hyp-g').style.display=(r.H/FT<=300)?'block':'none';
    $('dof-subj').setAttribute('transform','translate('+xs+',272)');
    $('dof-subj-shape').innerHTML=silhouettes[state.subject];
    const put=(id,x,txt)=>{const e=$(id);e.setAttribute('x',Math.max(56,Math.min(944,x)));e.textContent=txt};
    put('lab-near',xn,'Near '+fmtD(r.Dn));
    put('lab-focus',xs,'Focus '+fmtD(r.s));
    put('lab-far',xf,isFinite(r.Df)?'Far '+fmtD(r.Df):'Far Infinity');
    put('lab-hyp',xh,'Hyperfocal '+fmtD(r.H));
    $('pv-fg').style.filter='blur('+blurAt(r.s/3,r).toFixed(1)+'px)';
    $('pv-bg').style.filter='blur('+blurAt(Infinity,r).toFixed(1)+'px)';
    let v;
    if(!isFinite(r.total))v='From '+fmtD(r.Dn)+' to infinity, everything is sharp. The background holds its detail — the scene tells the whole story.';
    else if(r.total/FT<0.3)v='A razor-thin slice of focus. Only the exact plane you focus on is sharp — at '+('f/'+r.N)+', the rest melts away.';
    else if(r.total/FT<1.5)v='A thin band of sharpness around your subject. Eyes sharp, ears soft — the classic portrait look.';
    else if(r.total/FT<6)v='Your subject and its immediate surroundings are sharp, while the distance softens into a clean backdrop.';
    else if(r.total/FT<30)v='A deep field of focus. Most of the scene reads clearly, with only the far distance going gentle.';
    else v='Nearly everything is sharp, front to back. This is landscape territory — detail everywhere you look.';
    $('sim-verdict').textContent=v;
  }
  const onSlide=()=>{state.dist=+distR.value;state.focal=+focalR.value;state.apIdx=+apR.value;clearPresets();render()};
  distR.addEventListener('input',onSlide); focalR.addEventListener('input',onSlide); apR.addEventListener('input',onSlide);
  function clearPresets(){document.querySelectorAll('#sim-presets .chip').forEach(b=>b.classList.remove('on'))}
  const PRESETS={
    macro:{dist:2,focal:100,apIdx:3,subject:'product'},
    portrait:{dist:6,focal:85,apIdx:1,subject:'human'},
    group:{dist:14,focal:35,apIdx:5,subject:'human'},
    landscape:{dist:30,focal:24,apIdx:7,subject:'human'}
  };
  document.querySelectorAll('#sim-presets .chip').forEach(b=>{
    b.addEventListener('click',()=>{
      const p=PRESETS[b.dataset.preset]; if(!p)return;
      Object.assign(state,p); clearPresets(); b.classList.add('on'); setSubject(); render();
    });
  });
  function setSubject(){
    document.querySelectorAll('#sim-subject button').forEach(b=>b.classList.toggle('on',b.dataset.subject===state.subject));
  }
  document.querySelectorAll('#sim-subject button').forEach(b=>b.addEventListener('click',()=>{state.subject=b.dataset.subject;setSubject();render()}));
  document.querySelectorAll('#sim-sensor button').forEach(b=>b.addEventListener('click',()=>{
    state.sensor=b.dataset.sensor;
    document.querySelectorAll('#sim-sensor button').forEach(x=>x.classList.toggle('on',x===b));
    render();
  }));
  render();
}
