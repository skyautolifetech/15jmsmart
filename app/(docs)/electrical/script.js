// progress bar
  const bar=document.getElementById('bar');
  addEventListener('scroll',()=>{const h=document.documentElement;const s=h.scrollTop/(h.scrollHeight-h.clientHeight);bar.style.width=(s*100)+'%';},{passive:true});

  // reveal on scroll
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.16});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // count-up stats
  function countUp(el){const t=+el.dataset.count;let n=0;const step=Math.max(1,Math.round(t/40));const id=setInterval(()=>{n+=step;if(n>=t){n=t;clearInterval(id);}el.textContent=n;},26);}
  const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.target.dataset.count){countUp(e.target);cio.unobserve(e.target);}}),{threshold:.5});
  document.querySelectorAll('.stat .n[data-count]').forEach(el=>cio.observe(el));

  // leakage gauge animation
  const TOTAL=38; // illustrative mA across 21 circuits
  const arc=document.getElementById('arc'), leak=document.getElementById('leak'), status=document.getElementById('status'), ltot=document.getElementById('ltot');
  const C=2*Math.PI*92;
  function runGauge(){
    let v=0;const id=setInterval(()=>{
      v+=0.6; if(v>=TOTAL){v=TOTAL;clearInterval(id);}
      leak.textContent=v.toFixed(0);
      const frac=Math.min(v/30,1.18);
      arc.style.strokeDashoffset=C-(C*Math.min(frac,1)*0.795); // 0.795 ~ visible 286deg sweep
      if(v<9){status.textContent='WITHIN BUDGET';status.style.color='var(--ok)';}
      else if(v<15){status.textContent='OVER 30% BUDGET';status.style.color='var(--warn)';}
      else if(v<30){status.textContent='HALF-TRIP ZONE — RANDOM TRIPS';status.style.color='var(--danger2)';}
      else{status.textContent='⚠ NUISANCE TRIP';status.style.color='var(--danger)';leak.style.color='var(--danger2)';}
      ltot.textContent='≈ '+v.toFixed(0)+' mA';
    },34);
  }
  const gio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){runGauge();gio.disconnect();}}),{threshold:.5});
  gio.observe(document.querySelector('.sim'));

  // lightbox
  const lb=document.getElementById('lb'),lbi=document.getElementById('lbi'),lbc=document.getElementById('lbc');
  document.querySelectorAll('.card').forEach(c=>c.addEventListener('click',()=>{
    const img=c.querySelector('.ph img');
    if(img && img.style.display==='none')return; // pending photo, ignore
    lbi.src=c.dataset.full;lbc.textContent=c.dataset.cap;lb.classList.add('open');
  }));
  function close(){lb.classList.remove('open');}
  document.getElementById('lbx').onclick=close;lb.onclick=e=>{if(e.target===lb)close();};
  addEventListener('keydown',e=>{if(e.key==='Escape')close();});
