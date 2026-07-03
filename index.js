 // Nav scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // Typewriter
  const phrases = [
    'beautiful interfaces.',
    'fast web apps.',
    'scalable APIs.',
    'seamless experiences.',
    'things people love.'
  ];
  let pi = 0, ci = 0, deleting = false;
  const el = document.getElementById('typewriter');

  function type() {
    const word = phrases[pi];
    el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
    let delay = deleting ? 55 : 95;
    if (!deleting && ci > word.length) { delay = 1800; deleting = true; }
    if (deleting && ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; delay = 400; }
    setTimeout(type, delay);
  }
  type();

  // Skill bars animate on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-bar-fill').forEach((bar, i) => {
          setTimeout(() => {
            bar.style.transform = `scaleX(${getComputedStyle(bar).getPropertyValue('--w') || bar.style.getPropertyValue('--w') || 1})`;
            bar.classList.add('animate');
          }, i * 120);
        });
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-card').forEach(c => observer.observe(c));

  // Skill bar width fix — read inline style --w
  document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    const w = bar.getAttribute('style').match(/--w:([\d.]+)/)?.[1] || '1';
    bar._w = parseFloat(w);
  });

  // Re-do skill bar with JS directly
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-bar-fill').forEach((bar, i) => {
          const wStr = bar.getAttribute('style').match(/--w:([\d.]+)/)?.[1] || '1';
          const w = parseFloat(wStr);
          setTimeout(() => {
            bar.style.transform = `scaleX(${w})`;
          }, 200 + i * 150);
        });
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.skill-card').forEach(c => skillObserver.observe(c));

  // Contact form submit
  function handleSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = '#059669';
      setTimeout(() => {
        btn.textContent = 'Send Message →';
        btn.style.background = '';
        btn.disabled = false;
        e.target.reset();
      }, 3000);
    }, 1400);
  }