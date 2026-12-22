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
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.querySelectorAll('.secttl,.band .in,.card,footer .giant').forEach(el=>{
    if(!el.classList.contains('rv')&&el.getBoundingClientRect().top>window.innerHeight*.92)el.classList.add('rv');
  });
}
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
const bw=document.getElementById('bgword');
if(bw){
  const bwords=['Designer','Photographer','Illustrator'];
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    bw.textContent=bwords[1];
  }else{
    let bwi=1,bci=bwords[1].length,bdel=true;
    const btick=()=>{
      const w=bwords[bwi];
      bw.textContent=w.slice(0,bci);
      let wait=bdel?42:95;
      if(!bdel&&bci===w.length){wait=1700;bdel=true;}
      else if(bdel&&bci===0){bdel=false;bwi=(bwi+1)%bwords.length;wait=380;}
      else bci+=bdel?-1:1;
      setTimeout(btick,wait);
    };
    setTimeout(btick,1200);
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
    if(!isFinite(r.total))v='From '+fmtD(r.Dn)+' to infinity, everything is sharp. The background holds its detail, and the scene tells the whole story.';
    else if(r.total/FT<0.3)v='A razor-thin slice of focus. Only the exact plane you focus on is sharp. At '+('f/'+r.N)+', the rest melts away.';
    else if(r.total/FT<1.5)v='A thin band of sharpness around your subject. Eyes sharp, ears soft: the classic portrait look.';
    else if(r.total/FT<6)v='Your subject and its immediate surroundings are sharp, while the distance softens into a clean backdrop.';
    else if(r.total/FT<30)v='A deep field of focus. Most of the scene reads clearly, with only the far distance going gentle.';
    else v='Nearly everything is sharp, front to back. This is landscape territory, detail everywhere you look.';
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
const simUp=document.getElementById('sim-upload');
if(simUp){
  simUp.addEventListener('change',()=>{
    const f=simUp.files&&simUp.files[0]; if(!f)return;
    const r=new FileReader();
    r.onload=()=>{['pv-fg','pv-subj','pv-bg'].forEach(id=>{const im=document.getElementById(id); if(im)im.src=r.result;});};
    r.readAsDataURL(f);
  });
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
    const ov2=$('exp-over2');
    if(ov2){ov2.setAttribute('opacity',off>0?Math.min(0.72,off*0.30).toFixed(2):0);$('exp-under2').setAttribute('opacity',off<0?Math.min(0.85,-off*0.32).toFixed(2):0);}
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
    const eph=$('exp-photo');
    if(eph&&eph.dataset.on)eph.style.filter='blur('+((mBlur*0.22)+shake).toFixed(1)+'px)';
    const motSubs=['Frozen solid','Frozen solid','Frozen','Mostly sharp','A hint of blur on movers','Noticeable streaks','Long streaks','Light trails','Light trails','Light trails','Light trails'];
    $('e-mot').textContent=SHL[st.sh]; $('e-mot-s').textContent=shake>0.3?'Camera shake creeps in':motSubs[st.sh];
    const nOp=[0,0.02,0.05,0.09,0.14,0.20,0.27,0.35][st.iso];
    $('exp-noise').setAttribute('opacity',nOp);
    const nz2=$('exp-noise2'); if(nz2)nz2.setAttribute('opacity',nOp);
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
    if(!trades.length)tw.innerHTML='<span class="muted-note" style="font-size:13px">At the edge of the dials. No equal trade from here.</span>';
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
  const expUp=$('exp-upload');
  if(expUp)expUp.addEventListener('change',()=>{
    const f=expUp.files&&expUp.files[0]; if(!f)return;
    const r=new FileReader();
    r.onload=()=>{const ph=$('exp-photo'); ph.src=r.result; ph.dataset.on='1'; $('exp-photowrap').classList.add('on'); $('exp-scene').style.display='none'; $('exp-reset').style.display=''; render();};
    r.readAsDataURL(f);
  });
  const expRs=$('exp-reset');
  if(expRs)expRs.addEventListener('click',()=>{
    const ph=$('exp-photo'); ph.dataset.on=''; ph.style.filter='';
    $('exp-photowrap').classList.remove('on'); $('exp-scene').style.display=''; expRs.style.display='none'; render();
  });
  render();
}
const ftEl=document.getElementById('ftsim');
if(ftEl){
  const FONTS={
    'Instrument Serif':{fam:"'Instrument Serif',Georgia,serif",cls:'Serif · Editorial voice',grp:'Serif'},
    'Bodoni Moda':{fam:"'Bodoni Moda',Georgia,serif",cls:'Serif · High contrast Didone',grp:'Serif'},
    'Fraunces':{fam:"'Fraunces',Georgia,serif",cls:'Serif · Soft old style',grp:'Serif'},
    'Inter':{fam:"'Inter',Helvetica,Arial,sans-serif",cls:'Sans · Body text',grp:'Sans'},
    'Bricolage Grotesque':{fam:"'Bricolage Grotesque',Helvetica,sans-serif",cls:'Sans · Expressive grotesque',grp:'Sans'},
    'Space Grotesk':{fam:"'Space Grotesk',Helvetica,sans-serif",cls:'Sans · Technical grotesque',grp:'Sans'},
    'Anton':{fam:"'Anton',Impact,sans-serif",cls:'Display · Condensed impact',grp:'Display'},
    'Geist Mono':{fam:"'Geist Mono',monospace",cls:'Mono · Labels and code',grp:'Mono'}
  };
  const STAGES={bone:{bg:'#F7F4EE',ink:'#121212'},midnight:{bg:'#0C0C0C',ink:'#F7F4EE'},bronze:{bg:'#A68152',ink:'#0C0C0C'}};
  const st={h:'Instrument Serif',b:'Inter',size:88,track:0,lead:110,stage:'bone',kase:'asis'};
  const $=id=>document.getElementById(id);
  const sizeR=$('ft-size'),trackR=$('ft-track'),leadR=$('ft-lead');
  function segSet(id,key,val){document.querySelectorAll('#'+id+' button').forEach(x=>x.classList.toggle('on',x.dataset[key]===val));}
  function render(){
    sizeR.value=st.size; trackR.value=st.track; leadR.value=st.lead;
    const setFill=(el,min,max)=>{el.style.setProperty('--fill',((el.value-min)/(max-min)*100)+'%')};
    setFill(sizeR,28,150); setFill(trackR,-2,30); setFill(leadR,90,180);
    $('ft-size-v').textContent=st.size+' px';
    $('ft-track-v').textContent=st.track+' px';
    $('ft-lead-v').textContent=st.lead+'%';
    const stage=$('ft-stage'),pal=STAGES[st.stage];
    if(!stage.classList.contains('onphoto')){stage.style.background=pal.bg; stage.style.color=pal.ink;}
    const H=$('ft-h'),B=$('ft-b'),K=$('ft-kick');
    H.style.fontFamily=FONTS[st.h].fam; H.style.fontSize=st.size+'px';
    H.style.letterSpacing=st.track+'px'; H.style.lineHeight=st.lead/100;
    H.style.textTransform=st.kase==='upper'?'uppercase':(st.kase==='lower'?'lowercase':'none');
    K.style.fontFamily=FONTS[st.h].fam;
    const bodyPx=Math.max(14,Math.min(26,Math.round(st.size*0.21)));
    B.style.fontFamily=FONTS[st.b].fam; B.style.fontSize=bodyPx+'px';
    $('f-h-name').textContent=st.h; $('f-h-cls').textContent=FONTS[st.h].cls;
    $('f-b-name').textContent=st.b; $('f-b-cls').textContent=FONTS[st.b].cls;
    $('f-scale').textContent='1 to '+(st.size/bodyPx).toFixed(1);
    $('f-scale-s').textContent='Headline '+st.size+' px · Body '+bodyPx+' px';
    segSet('ft-hfonts','font',st.h); segSet('ft-bfonts','font',st.b);
    segSet('ft-stage-seg','stage',st.stage); segSet('ft-case','kase',st.kase);
    const gh=FONTS[st.h].grp,gb=FONTS[st.b].grp;
    let v;
    if(st.h===st.b)v='One family throughout. Calm and unified, with the contrast carried by size and spacing alone.';
    else if(gh==='Display')v='A display face is a shout. It works because the partner stays quiet and does the reading.';
    else if(gb==='Mono')v='Mono for body text is a deliberate texture. Beautiful in short lines, tiring in long ones, and honest about it.';
    else if(gh==='Mono')v='Mono as the headline gives the page a technical, labelled feel. Keep the lines short and let it be precise.';
    else if(gh!==gb)v='The classic contract: two families that disagree about shape and agree about proportion. Contrast with manners.';
    else if(gh==='Serif')v='Two serifs can sing together when their ages differ. Keep the sizes far apart and watch the x heights.';
    else v='Two sans voices. The contrast has to come from size, weight and spacing, so push the scale until the order is obvious.';
    $('ft-verdict').textContent=v;
  }
  const onSlide=()=>{st.size=+sizeR.value;st.track=+trackR.value;st.lead=+leadR.value;render()};
  sizeR.addEventListener('input',onSlide); trackR.addEventListener('input',onSlide); leadR.addEventListener('input',onSlide);
  const wire=(id,fn)=>{document.querySelectorAll('#'+id+' button').forEach(b=>b.addEventListener('click',()=>{fn(b);render();}));};
  wire('ft-hfonts',b=>{st.h=b.dataset.font;});
  wire('ft-bfonts',b=>{st.b=b.dataset.font;});
  wire('ft-stage-seg',b=>{st.stage=b.dataset.stage;});
  wire('ft-case',b=>{st.kase=b.dataset.kase;});
  const PAIRS={brand:['Instrument Serif','Inter'],editorial:['Bodoni Moda','Space Grotesk'],poster:['Anton','Inter'],soft:['Fraunces','Inter'],tech:['Space Grotesk','Geist Mono']};
  document.querySelectorAll('#ft-pairs .chip').forEach(b=>{
    b.addEventListener('click',()=>{
      const p=PAIRS[b.dataset.pair]; if(!p)return;
      st.h=p[0]; st.b=p[1];
      document.querySelectorAll('#ft-pairs .chip').forEach(x=>x.classList.toggle('on',x===b));
      render();
    });
  });
  $('ft-htext').addEventListener('input',e=>{$('ft-h').textContent=e.target.value||'Light leaves an impression';});
  $('ft-btext').addEventListener('input',e=>{$('ft-b').textContent=e.target.value||'Great design gives it structure. Type is the voice of the page before a single word is read, and pairing two faces is a conversation, not a coincidence.';});
  const ftUp=$('ft-upload');
  if(ftUp)ftUp.addEventListener('change',()=>{
    const f=ftUp.files&&ftUp.files[0]; if(!f)return;
    const r=new FileReader();
    r.onload=()=>{const s=$('ft-stage'); s.style.backgroundImage='url('+r.result+')'; s.style.backgroundSize='cover'; s.style.backgroundPosition='center'; s.classList.add('onphoto'); s.style.color='#F7F4EE'; $('ft-remove').style.display='';};
    r.readAsDataURL(f);
  });
  const ftRm=$('ft-remove');
  if(ftRm)ftRm.addEventListener('click',()=>{const s=$('ft-stage'); s.style.backgroundImage=''; s.classList.remove('onphoto'); ftRm.style.display='none'; render();});
  render();
}
const dlEl=document.getElementById('designlab');
if(dlEl){
  const PALS={
    analogous:{bg:'#EAF2EF',ink:'#17352E',ac:'#2E7D6B',ac2:'#7FB069',name:'Analogous',sub:'Neighbours on the wheel. Calm, natural, low tension.'},
    complementary:{bg:'#FBF3E4',ink:'#22304A',ac:'#E07B39',ac2:'#2F5D8A',name:'Complementary',sub:'Opposites on the wheel. Maximum energy and pop.'},
    triadic:{bg:'#F7F4EE',ink:'#26221F',ac:'#C2432B',ac2:'#2B6CB0',name:'Triadic',sub:'Three hues, evenly spaced. Bold and balanced.'},
    monochrome:{bg:'#ECECEC',ink:'#161616',ac:'#5A5A5A',ac2:'#9A9A9A',name:'Monochrome',sub:'One hue, many values. Structure does the talking.'}
  };
  const st={layout:'centre',hier:56,space:34,pal:'complementary',grid:false};
  const $=id=>document.getElementById(id);
  const hierR=$('dl-hier'),spaceR=$('dl-space');
  function lum(hex){
    const c=hex.replace('#','');
    const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};
    return 0.2126*f(parseInt(c.substr(0,2),16))+0.7152*f(parseInt(c.substr(2,2),16))+0.0722*f(parseInt(c.substr(4,2),16));
  }
  function render(){
    hierR.value=st.hier; spaceR.value=st.space;
    const setFill=(el,min,max)=>{el.style.setProperty('--fill',((el.value-min)/(max-min)*100)+'%')};
    setFill(hierR,30,84); setFill(spaceR,18,64);
    $('dl-hier-v').textContent=st.hier+' px';
    $('dl-space-v').textContent=st.space+' px';
    const P=PALS[st.pal],poster=$('dl-poster');
    poster.style.background=P.bg; poster.style.color=P.ink; poster.style.padding=st.space+'px';
    poster.className='poster lay-'+st.layout;
    $('dl-head').style.fontSize=st.hier+'px';
    $('dl-kick').style.color=P.ac;
    $('dl-dot').style.color=P.ac2;
    const gap=Math.round(st.space*0.55)+'px';
    $('dl-head').style.marginTop=gap;
    document.querySelectorAll('#dl-poster .p-body, #dl-poster .p-foot').forEach(e=>e.style.marginTop=gap);
    document.querySelectorAll('#dl-poster .p-img').forEach(e=>{e.style.marginTop=st.layout==='split'?'0':gap;});
    $('dl-grid').classList.toggle('on',st.grid);
    $('d-grid-r').textContent=st.grid?'Shown':'Hidden';
    const L1=lum(P.ink),L2=lum(P.bg);
    const ratio=(Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);
    $('d-contrast').textContent=ratio.toFixed(1)+' to 1';
    $('d-contrast-s').textContent=ratio>=7?'Passes AAA. Effortless to read.':(ratio>=4.5?'Passes AA for body text.':(ratio>=3?'Large text only. Handle with care.':'Too low. The words fight the ground.'));
    const hr=st.hier/15;
    $('d-hier').textContent=hr.toFixed(1)+' to 1';
    $('d-hier-s').textContent=hr<2?'Gentle. Everything speaks at once.':(hr<3.5?'Clear order of reading.':'Dramatic. The headline owns the page.');
    $('d-harm').textContent=P.name; $('d-harm-s').textContent=P.sub;
    let v;
    if(ratio<3)v='Start here: the headline cannot win against this ground. Change the harmony until the contrast reading passes, then judge the rest.';
    else if(st.layout==='centre')v='Centred and ceremonial. Symmetry reads as occasion, which is why posters and covers love it.';
    else if(st.layout==='left')v='Left aligned and editorial. The uneven right edge gives the eye a rhythm to read by.';
    else v='A split layout argues in two columns at once: the picture as evidence, the words as the verdict.';
    $('dl-verdict').textContent=v;
    document.querySelectorAll('#dl-layout button').forEach(x=>x.classList.toggle('on',x.dataset.layout===st.layout));
    document.querySelectorAll('#dl-pal button').forEach(x=>x.classList.toggle('on',x.dataset.pal===st.pal));
    document.querySelectorAll('#dl-gridseg button').forEach(x=>x.classList.toggle('on',(x.dataset.grid==='on')===st.grid));
  }
  const onSlide=()=>{st.hier=+hierR.value;st.space=+spaceR.value;render()};
  hierR.addEventListener('input',onSlide); spaceR.addEventListener('input',onSlide);
  document.querySelectorAll('#dl-layout button').forEach(b=>b.addEventListener('click',()=>{st.layout=b.dataset.layout;render();}));
  document.querySelectorAll('#dl-pal button').forEach(b=>b.addEventListener('click',()=>{st.pal=b.dataset.pal;render();}));
  document.querySelectorAll('#dl-gridseg button').forEach(b=>b.addEventListener('click',()=>{st.grid=b.dataset.grid==='on';render();}));
  const dlUp=$('dl-upload');
  if(dlUp)dlUp.addEventListener('change',()=>{
    const f=dlUp.files&&dlUp.files[0]; if(!f)return;
    const r=new FileReader();
    r.onload=()=>{$('dl-img').src=r.result; $('dl-reset').style.display='';};
    r.readAsDataURL(f);
  });
  const dlRs=$('dl-reset');
  if(dlRs)dlRs.addEventListener('click',()=>{$('dl-img').src='toronto-skyline-sunset.jpg'; dlRs.style.display='none';});
  render();
}
/* CRFTD-inspired scrubbed statement text and image parallax */
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.querySelectorAll('.scrub p').forEach(p=>{
    p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>'<span class="w">'+w+'</span>').join(' ');
  });
  const scrubs=[...document.querySelectorAll('.scrub')];
  const imgs=[...document.querySelectorAll('.plate .frame img')];
  let ticking=false;
  function frame(){
    const vh=window.innerHeight;
    scrubs.forEach(el=>{
      const r=el.getBoundingClientRect();
      const p=Math.min(1,Math.max(0,(vh-r.top)/(r.height+vh*.55)));
      const ws=el.querySelectorAll('.w'),n=ws.length;
      ws.forEach((w,i)=>{w.style.opacity=String(Math.min(1,Math.max(.16,p*n*1.15-i)))});
    });
    imgs.forEach(img=>{
      const r=img.parentElement.getBoundingClientRect();
      if(r.bottom<0||r.top>vh)return;
      const p=(r.top+r.height/2-vh/2)/vh;
      img.style.transform='translateY('+(-p*22)+'px)';
    });
    ticking=false;
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  frame();
})();

/* Lenis smooth scroll (deployed 2026-12-15) */
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(!window.Lenis)return;
  var lenis=new Lenis({lerp:0.1,anchors:true});
  window.__lenis=lenis;
  function raf(t){lenis.raf(t);requestAnimationFrame(raf);}
  requestAnimationFrame(raf);
})();


/* Cursor hero light (2026-12-21): glow + parallax, fine pointer only, reduced-motion off.
   ?herolight=demo parks the light for preview/screenshots. */
(function(){
  var hero=document.querySelector('.hero2'); if(!hero) return;
  var glow=hero.querySelector('.heroglow'); if(!glow) return;
  var demo=/[?&]herolight=demo/.test(location.search);
  if(!demo){
    if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  }
  var tx=.5,ty=.38,cx=tx,cy=ty,raf=null,inside=false;
  function frame(){
    cx+=(tx-cx)*.075; cy+=(ty-cy)*.075;
    var r=hero.getBoundingClientRect();
    glow.style.transform='translate('+(cx*r.width)+'px,'+(cy*r.height)+'px) translate(-50%,-50%)';
    var dx=cx-.5, dy=cy-.42;
    hero.style.setProperty('--bgx',(-dx*16).toFixed(1)+'px');
    hero.style.setProperty('--bgy',(-dy*8).toFixed(1)+'px');
    hero.style.setProperty('--mkx',(dx*10).toFixed(1)+'px');
    hero.style.setProperty('--mky',(dy*6).toFixed(1)+'px');
    if(inside||Math.abs(tx-cx)>.001||Math.abs(ty-cy)>.001){raf=requestAnimationFrame(frame);}
    else{raf=null;}
  }
  function kick(){if(!raf)raf=requestAnimationFrame(frame);}
  if(demo){tx=.30;ty=.34;cx=tx;cy=ty;inside=true;hero.classList.add('lit');kick();return;}
  hero.addEventListener('pointermove',function(e){
    var r=hero.getBoundingClientRect();
    tx=(e.clientX-r.left)/r.width; ty=(e.clientY-r.top)/r.height;
    if(!inside){inside=true;cx=tx;cy=ty;hero.classList.add('lit');}
    kick();
  },{passive:true});
  hero.addEventListener('pointerleave',function(){
    inside=false;hero.classList.remove('lit');tx=.5;ty=.38;kick();
  },{passive:true});
})();


/* --- Eclipse ink theme transition (staging proof, 2026-12-19) --- */
(function(){
  var root=document.documentElement;
  var btn=document.getElementById('themebtn');
  if(!btn)return;
  var mqDark=window.matchMedia('(prefers-color-scheme: dark)');
  var mqReduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  var FIELD={dark:'#0C0C0C',light:'#F7F4EE'};
  var animating=false;
  function stored(){try{var t=localStorage.getItem('dp-theme');return (t==='dark'||t==='light')?t:null;}catch(e){return null;}}
  function effective(){return root.dataset.theme||(mqDark.matches?'dark':'light');}
  function syncMarks(t){
    var img=document.getElementById('heromark');
    if(img){var src=document.getElementById('heromark-src');if(src)src.remove();img.src=(t==='dark'?'mark-fade-ivory.png':'mark-fade-obsidian.png');}
  }
  function syncChrome(t){
    document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute('content',FIELD[t]);});
    btn.setAttribute('aria-pressed',t==='dark'?'true':'false');
    btn.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');
    var lab=btn.querySelector('.tlab');if(lab)lab.textContent=(t==='dark'?'Light':'Dark');
  }
  function apply(t,persist){
    root.dataset.theme=t;
    if(persist){try{localStorage.setItem('dp-theme',t);}catch(e){}}
    syncMarks(t);syncChrome(t);
  }
  function canAnimate(){
    if(mqReduce.matches)return false;
    try{return typeof SVGFETurbulenceElement!=='undefined';}catch(e){return false;}
  }
  function eclipseTo(next){
    var r=btn.getBoundingClientRect();
    var cx=r.left+r.width/2, cy=r.top+r.height/2;
    var vw=window.innerWidth, vh=window.innerHeight;
    var maxR=Math.ceil(Math.hypot(Math.max(cx,vw-cx),Math.max(cy,vh-cy)))+160;
    var scale=Math.round(Math.min(130,Math.max(46,vw*0.09)));
    var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('class','eclipse-fx');svg.setAttribute('aria-hidden','true');
    svg.setAttribute('viewBox','0 0 '+vw+' '+vh);svg.setAttribute('preserveAspectRatio','none');
    var f=FIELD[next];
    svg.innerHTML='<defs><radialGradient id="efx-g"><stop offset="0%" stop-color="'+f+'"/><stop offset="76%" stop-color="'+f+'"/><stop offset="89%" stop-color="#A68152"/><stop offset="96%" stop-color="'+f+'" stop-opacity="0.6"/><stop offset="100%" stop-color="'+f+'" stop-opacity="0"/></radialGradient>'
      +'<filter id="efx-f" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.011 0.017" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="'+scale+'"/></filter></defs>'
      +'<circle id="efx-c" cx="'+cx+'" cy="'+cy+'" r="0" fill="url(#efx-g)" filter="url(#efx-f)"/>';
    document.body.appendChild(svg);
    var circle=svg.querySelector('#efx-c');
    var DUR=900, flipped=false, t0=null;
    animating=true;
    function ease(t){return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
    function frame(ts){
      if(!t0)t0=ts;
      var t=Math.min(1,(ts-t0)/DUR);
      circle.setAttribute('r',(ease(t)*maxR).toFixed(1));
      if(!flipped&&t>=0.45){flipped=true;apply(next,true);}
      if(t<1){requestAnimationFrame(frame);}
      else{
        svg.style.transition='opacity 260ms ease';svg.style.opacity='0';
        setTimeout(function(){svg.remove();animating=false;},300);
      }
    }
    requestAnimationFrame(frame);
  }
  btn.addEventListener('click',function(){
    if(animating)return;
    var next=effective()==='dark'?'light':'dark';
    if(canAnimate())eclipseTo(next);else apply(next,true);
  });
  mqDark.addEventListener('change',function(){
    if(!stored()){var t=mqDark.matches?'dark':'light';syncMarks(t);syncChrome(t);}
  });
  syncMarks(effective());syncChrome(effective());
})();
