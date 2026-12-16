document.documentElement.classList.add('js');
  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Nav scroll
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40), { passive: true });

  // Mobile burger
  const burger = document.getElementById('nav-burger');
  const drawer = document.getElementById('nav-drawer');
  burger.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    burger.querySelectorAll('span')[0].style.transform = open ? 'rotate(45deg) translate(4px,4px)' : '';
    burger.querySelectorAll('span')[1].style.opacity   = open ? '0' : '';
    burger.querySelectorAll('span')[2].style.transform = open ? 'rotate(-45deg) translate(4px,-4px)' : '';
  });
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    drawer.classList.remove('open');
    burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }));

  // Scroll reveal
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Toast
  function showToast(msg, type = 'success') {
    const c = document.getElementById('toast-container');
    const t = document.createElement('div');
    t.className = 'toast' + (type === 'error' ? ' error' : '');
    t.textContent = msg;
    c.appendChild(t);
    setTimeout(() => t.remove(), 4000);
  }

  // Contact form
  document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = document.getElementById('form-submit');
    const fd  = new FormData(this);
    if (!fd.get('name') || !fd.get('email') || !fd.get('subject') || !fd.get('message')) {
      showToast('Please fill in all fields.', 'error'); return;
    }
    btn.textContent = 'Sending…'; btn.disabled = true;
    fetch(this.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
      .then(r => {
        if (r.ok) { showToast('Message sent. I\'ll be in touch.'); this.reset(); }
        else showToast('Something went wrong. Try again.', 'error');
      })
      .catch(() => showToast('Error sending message.', 'error'))
      .finally(() => { btn.textContent = 'Send message →'; btn.disabled = false; });
  });
