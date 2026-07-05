// lightbox for the as-built site photographs
  const lb=document.getElementById('lb'),lbi=document.getElementById('lbi'),lbc=document.getElementById('lbc');
  if(lb){
    document.querySelectorAll('.photo-card').forEach(c=>c.addEventListener('click',()=>{
      const img=c.querySelector('.ph img');
      if(img && img.style.display==='none')return; // missing photo, ignore
      lbi.src=c.dataset.full;lbc.textContent=c.dataset.cap;lb.classList.add('open');
    }));
    const close=()=>lb.classList.remove('open');
    document.getElementById('lbx').onclick=close;
    lb.onclick=e=>{if(e.target===lb)close();};
    addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  }
