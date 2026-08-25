document.addEventListener('DOMContentLoaded',function(){
  // Hamburger toggle
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  toggle && toggle.addEventListener('click', ()=>{
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length > 1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
        // close mobile nav
        if(nav.classList.contains('open')){
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Set copyright year
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  // Lightweight animation: reveal on scroll
  const observers = document.querySelectorAll('.section, .project-card, .card, .timeline-item');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('reveal');
    });
  }, {threshold:0.12});
  observers.forEach(s=>io.observe(s));
});
