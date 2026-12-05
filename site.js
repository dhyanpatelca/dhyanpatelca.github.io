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
const expEl=document.getElementById('expsim');
if(expEl){
  const APS=[1.4,2,2.8,4,5.6,8,11,16];
  const SHS=[1/1000,1/500,1/250,1/125,1/60,1/30,1/15,1/8,1/4,1/2,1];
  const SHL=['1/1000','1/500','1/250','1/125','1/60','1/30','1/15','1/8','1/4','1/2','1 s'];
  const ISS=[100,200,400,800,1600,3200,6400,12800];
  const SCENES={sun:{ev:15,ap:5,sh:1,iso:0},golden:{ev:11,ap:2,sh:2,iso:0},shade:{ev:12,ap:3,sh:2,iso:0},indoor:{ev:6,ap:1,sh:4,iso:2},night:{ev:3,ap:0,sh:4,iso:4}};
  const st={scene:'golden',ap:2,sh:2,iso:0};
  const $=id=>document.getElementById(id);
  const apR=$('exp-ap'),shR=$('exp-sh'),isoR=$('exp-iso');
  function evCam(){return Math.log2((APS[st.ap]*APS[st.ap])/SHS[st.sh])-Math.log2(ISS[st.iso]/100);}
  function offset(){return SCENES[st.scene].ev-evCam();}
  function render(){
    apR.value=st.ap; shR.value=st.sh; isoR.value=st.iso;
    const setFill=(el,max)=>{el.style.setProperty('--fill',(el.value/max*100)+'%')};
    setFill(apR,APS.length-1); setFill(shR,SHS.length-1); setFill(isoR,ISS.length-1);
    $('exp-ap-v').textContent='f/'+APS[st.ap];
    $('exp-sh-v').textContent=SHL[st.sh];
    $('exp-iso-v').textContent='ISO '+ISS[st.iso];
    const off=offset(),ao=Math.abs(off);
    let ev,evs;
    if(ao<=0.34){ev='Balanced';evs='Right on the meter';}
    else if(off>0){ev=ao.toFixed(1)+' stops over';evs='Brighter than the meter wants';}
    else{ev=ao.toFixed(1)+' stops under';evs='Darker than the meter wants';}
    $('e-exp').textContent=ev; $('e-exp-s').textContent=evs;
    $('exp-needle').style.left=(50+Math.max(-3,Math.min(3,off))/3*46)+'%';
    $('exp-over').setAttribute('opacity',off>0?Math.min(0.72,off*0.30).toFixed(2):0);
    $('exp-under').setAttribute('opacity',off<0?Math.min(0.85,-off*0.32).toFixed(2):0);
    const bgBlur=Math.max(0,(3-st.ap))*2.1, fgBlur=bgBlur*1.6;
    $('exp-fbg-b').setAttribute('stdDeviation',bgBlur.toFixed(1));
    $('exp-ffg-b').setAttribute('stdDeviation',fgBlur.toFixed(1));
    const dofSubs=['Very shallow. One plane only','Shallow. The portrait look','Soft background, subject clear','Moderate depth','Deep and detailed','Deep and detailed','Front to back sharp','Front to back sharp'];
    $('e-dof').textContent='f/'+APS[st.ap]; $('e-dof-s').textContent=dofSubs[st.ap];
    const t=SHS[st.sh];
    const mBlur=Math.min(30,t*300);
    $('exp-fmove-b').setAttribute('stdDeviation',mBlur.toFixed(1)+' 0');
    const shake=st.sh>=5?Math.min(2.6,(t-1/30)*8):0;
    $('exp-fshake-b').setAttribute('stdDeviation',shake.toFixed(1));
    const motSubs=['Frozen solid','Frozen solid','Frozen','Mostly sharp','A hint of blur on movers','Noticeable streaks','Long streaks','Light trails','Light trails','Light trails','Light trails'];
    $('e-mot').textContent=SHL[st.sh]; $('e-mot-s').textContent=shake>0.3?'Camera shake creeps in':motSubs[st.sh];
    const nOp=[0,0.02,0.05,0.09,0.14,0.20,0.27,0.35][st.iso];
    $('exp-noise').setAttribute('opacity',nOp);
    const noiSubs=['Clean','Clean','Fine grain','Fine grain','Visible grain','Strong grain','Heavy grain','Heavy grain'];
    $('e-noise').textContent='ISO '+ISS[st.iso]; $('e-noise-s').textContent=noiSubs[st.iso];
    let v;
    if(off>1.2)v='Far too bright. Highlights are washing out. Stop down, quicken the shutter, or drop the ISO.';
    else if(off>0.34)v='A little bright. One stop from any single dial brings it back.';
    else if(off<-1.2)v='Far too dark. The shadows are empty. Open up, slow the shutter, or raise the ISO.';
    else if(off<-0.34)v='A little dark. One stop from any single dial brings it back.';
    else if(st.scene==='night')v='Balanced in the dark. This is the trade every night photographer makes: a wide aperture, a steady hand, and just enough ISO.';
    else v='Balanced. The meter is satisfied. Now the picture is yours: trade the dials, keep the light, change the look.';
    $('exp-verdict').textContent=v;
    const trades=[];
    const cand=[[st.ap-1,st.sh+1,st.iso],[st.ap+1,st.sh-1,st.iso],[st.ap,st.sh+1,st.iso+1],[st.ap,st.sh-1,st.iso-1],[st.ap-1,st.sh,st.iso-1],[st.ap+1,st.sh,st.iso+1]];
    const seen={};
    cand.forEach(c=>{
      const a=c[0],s=c[1],i=c[2];
      if(a<0||s<0||i<0||a>APS.length-1||s>SHS.length-1||i>ISS.length-1)return;
      const key=a+'-'+s+'-'+i; if(seen[key])return; seen[key]=1;
      const ev2=Math.log2((APS[a]*APS[a])/SHS[s])-Math.log2(ISS[i]/100);
      if(Math.abs(ev2-evCam())<0.05&&trades.length<3)trades.push(c);
    });
    const tw=$('exp-trades'); tw.innerHTML='';
    trades.forEach(c=>{
      const b=document.createElement('button');
      b.textContent='f/'+APS[c[0]]+' · '+SHL[c[1]]+' · ISO '+ISS[c[2]];
      b.addEventListener('click',()=>{st.ap=c[0];st.sh=c[1];st.iso=c[2];render();});
      tw.appendChild(b);
    });
    if(!trades.length)tw.innerHTML='<span style="font-size:13px;color:var(--grey)">At the edge of the dials. No equal trade from here.</span>';
    const bal=ao<=0.5;
    const M={freeze:bal&&st.sh<=2,melt:bal&&st.ap<=1,night:bal&&st.scene==='night'&&st.iso<=5&&st.sh<=4};
    let done=0;
    document.querySelectorAll('#exp-missions .chip').forEach(ch=>{
      const ok=!!M[ch.dataset.mission]; if(ok)done++;
      ch.classList.toggle('done',ok);
    });
    $('exp-mnote').textContent=done===3?'All three challenges complete. You are thinking in stops.':(done===0?'Three challenges wait below the dials. Balance the meter, then chase one.':done+' of three challenges complete.');
  }
  const onSlide=()=>{st.ap=+apR.value;st.sh=+shR.value;st.iso=+isoR.value;render()};
  apR.addEventListener('input',onSlide); shR.addEventListener('input',onSlide); isoR.addEventListener('input',onSlide);
  document.querySelectorAll('#exp-scenes .chip').forEach(b=>{
    b.addEventListener('click',()=>{
      const p=SCENES[b.dataset.scene]; if(!p)return;
      st.scene=b.dataset.scene; st.ap=p.ap; st.sh=p.sh; st.iso=p.iso;
      document.querySelectorAll('#exp-scenes .chip').forEach(x=>x.classList.toggle('on',x===b));
      render();
    });
  });
  render();
}
