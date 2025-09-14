// Smooth scroll for anchor links and simple mobile nav toggle + contact handler
document.addEventListener('DOMContentLoaded', function(){
  // Smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
        // close mobile nav if open
        if(window.innerWidth < 720){
          document.getElementById('navLinks').style.display = 'none';
        }
      }
    });
  });

  // Mobile toggle
  const toggle = document.getElementById('mobileToggle');
  toggle.addEventListener('click', ()=>{
    const nav = document.getElementById('navLinks');
    if(nav.style.display === 'flex') nav.style.display = 'none';
    else nav.style.display = 'flex';
  });

  // Reveal on scroll (simple)
  const reveals = document.querySelectorAll('.fade-up');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting) ent.target.style.animationPlayState = 'running';
    });
  }, {threshold:0.15});
  reveals.forEach(r=>obs.observe(r));
});

function handleContact(e){
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const msg = document.getElementById('message').value;
  // This is a frontend demo — show a friendly toast
  alert('Thanks, ' + name + '! Message received. (Demo only — no backend attached)');
  e.target.reset && e.target.reset();
}
