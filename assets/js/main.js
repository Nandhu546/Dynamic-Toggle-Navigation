(() => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');
  if (!toggle || !menu) return;

  const mobileQuery = window.matchMedia('(max-width: 800px)');
  const backdrop = document.createElement('div');
  backdrop.className = 'menu-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.appendChild(backdrop);

  function setMenu(open) {
    const shouldOpen = Boolean(open && mobileQuery.matches);
    menu.classList.toggle('open', shouldOpen);
    toggle.classList.toggle('active', shouldOpen);
    backdrop.classList.toggle('show', shouldOpen);
    toggle.setAttribute('aria-expanded', String(shouldOpen));
    toggle.setAttribute('aria-label', shouldOpen ? 'Close navigation menu' : 'Open navigation menu');
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
  }

  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  backdrop.addEventListener('click', () => setMenu(false));
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      setMenu(false);
      toggle.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (!mobileQuery.matches) setMenu(false);
  });

  const currentPage = location.pathname.split('/').pop() || 'index.html';
  menu.querySelectorAll('.nav-link').forEach(link => {
    const target = link.getAttribute('href');
    if (target === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });

  const form = document.querySelector('#contact-form');
  if (form) {
    const feedback = document.querySelector('#form-feedback');
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.checkValidity()) {
        feedback.textContent = 'Please complete all fields with valid information.';
        feedback.classList.add('error');
        form.reportValidity();
        return;
      }
      feedback.textContent = 'Thank you! Your demo message has been validated successfully.';
      feedback.classList.remove('error');
      form.reset();
    });
  }
})();
