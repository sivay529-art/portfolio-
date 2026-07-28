/* =========================================================
   PORTFOLIO SCRIPT
   Sections: Nav, Scroll Progress, Typing Effect, Reveal on
   Scroll, Skill Bars, Terminal Log, Project Filter,
   Counters, Ripple, Form Validation, Back To Top
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Sticky nav + scroll progress ---------- */
  const nav = document.getElementById('nav');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  function onScroll(){
    const scrollY = window.scrollY;
    nav.classList.toggle('is-scrolled', scrollY > 20);
    backToTop.classList.toggle('is-visible', scrollY > 500);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = pct + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 2. Mobile menu ---------- */
  const burgerBtn = document.getElementById('burgerBtn');
  const navMobile = document.getElementById('navMobile');

  burgerBtn.addEventListener('click', () => {
    const isOpen = navMobile.classList.toggle('is-open');
    burgerBtn.classList.toggle('is-open', isOpen);
    burgerBtn.setAttribute('aria-expanded', isOpen);
  });

  document.querySelectorAll('[data-nav-mobile]').forEach(link => {
    link.addEventListener('click', () => {
      navMobile.classList.remove('is-open');
      burgerBtn.classList.remove('is-open');
      burgerBtn.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 3. Active nav link + sliding indicator ---------- */
  const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
  const navIndicator = document.getElementById('navIndicator');
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));

  function moveIndicator(link){
    if (!link) return;
    navIndicator.style.width = link.offsetWidth + 'px';
    navIndicator.style.transform = `translateX(${link.offsetLeft - 6}px)`;
  }

  function setActiveLink(link){
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    moveIndicator(link);
  }

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const id = entry.target.getAttribute('id');
        const activeLink = navLinks.find(l => l.getAttribute('href') === '#' + id);
        if (activeLink) setActiveLink(activeLink);
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(sec => { if (sec) sectionObserver.observe(sec); });

  window.addEventListener('load', () => moveIndicator(document.querySelector('.nav__link.active')));
  window.addEventListener('resize', () => moveIndicator(document.querySelector('.nav__link.active')));

  /* ---------- 4. Typing effect ---------- */
  const typedTextEl = document.getElementById('typedText');
  const roles = [
    'Aspiring Full Stack Developer',
    'Learning React.js',
    'Future MERN Stack Developer',
    'AI & Data Science Student'
  ];
  let roleIndex = 0, charIndex = 0, isDeleting = false;

  function typeLoop(){
    const current = roles[roleIndex];
    if (isDeleting){
      charIndex--;
    } else {
      charIndex++;
    }
    typedTextEl.textContent = current.substring(0, charIndex);

    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charIndex === current.length){
      delay = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0){
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }
    setTimeout(typeLoop, delay);
  }
  typeLoop();

  /* ---------- 5. Reveal-on-scroll for major blocks ---------- */
  const revealTargets = document.querySelectorAll(
    '.about__text, .about__card, .about__stats, .edu-card, .skills__group, .terminal, .project-card, .achievement-card, .contact__info, .contact__form, .section__eyebrow, .section__title, .section__lead'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------- 6. Animated skill bars ---------- */
  const skillBars = document.querySelectorAll('.skill-bar__fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const fill = entry.target;
        const pct = fill.getAttribute('data-pct') || 0;
        requestAnimationFrame(() => { fill.style.width = pct + '%'; });
        skillObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.4 });
  skillBars.forEach(bar => skillObserver.observe(bar));

  /* ---------- 7. Terminal log reveal (learning journey) ---------- */
  const logLines = document.querySelectorAll('.log-line');
  const terminalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        logLines.forEach((line, i) => {
          setTimeout(() => line.classList.add('is-visible'), i * 160);
        });
        terminalObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });
  const terminalEl = document.getElementById('terminalLog');
  if (terminalEl) terminalObserver.observe(terminalEl);

  /* ---------- 8. Animated counters ---------- */
  const counters = document.querySelectorAll('.about__stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10) || 0;
        let current = 0;
        const duration = 1000;
        const stepTime = Math.max(Math.floor(duration / Math.max(target, 1)), 30);
        const timer = setInterval(() => {
          current++;
          el.textContent = current;
          if (current >= target){
            clearInterval(timer);
            el.textContent = target;
          }
        }, stepTime);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- 9. Project filtering ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ---------- 10. Ripple effect on buttons ---------- */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      circle.style.width = circle.style.height = size + 'px';
      circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
      circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
      circle.classList.add('ripple-circle');
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  });

  /* ---------- 11. Contact form validation ---------- */
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  function showError(field, message){
    const group = document.getElementById(field).closest('.form-group');
    const errorEl = form.querySelector(`[data-error="${field}"]`);
    group.classList.add('has-error');
    errorEl.textContent = message;
  }

  function clearError(field){
    const group = document.getElementById(field).closest('.form-group');
    const errorEl = form.querySelector(`[data-error="${field}"]`);
    group.classList.remove('has-error');
    errorEl.textContent = '';
  }

  if (form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formSuccess.classList.remove('is-visible');

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      let valid = true;
      ['name','email','subject','message'].forEach(clearError);

      if (name.length < 2){ showError('name', 'Please enter your name.'); valid = false; }
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)){ showError('email', 'Please enter a valid email.'); valid = false; }
      if (subject.length < 3){ showError('subject', 'Subject looks a little short.'); valid = false; }
      if (message.length < 10){ showError('message', 'Message should be at least 10 characters.'); valid = false; }

      if (valid){
        formSuccess.classList.add('is-visible');
        form.reset();
      }
    });

    ['name','email','subject','message'].forEach(field => {
      document.getElementById(field).addEventListener('input', () => clearError(field));
    });
  }

});
