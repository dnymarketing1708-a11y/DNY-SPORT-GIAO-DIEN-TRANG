(() => {
  const nav = document.querySelector('nav.dny-shared-navigation');
  const header = document.querySelector('header.dny-masthead');
  if (!nav || !header) return;
  const favorite = nav.querySelector('.dny-nav-favorites');
  const next = favorite?.nextSibling;
  const phone = matchMedia('(max-width: 760px)');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'dny-menu-toggle';
  const triggers = [...nav.querySelectorAll('.dny-about-menu > a, .dny-policy-menu > a')];
  const original = triggers.map(a => a.getAttribute('aria-expanded'));

  function expand(active) {
    triggers.forEach(a => {
      a.parentElement.classList.toggle('is-open', a === active);
      a.setAttribute('aria-expanded', String(a === active));
    });
  }

  function show(open) {
    nav.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    if (!open) expand(null);
  }

  function update() {
    show(false);
    nav.classList.toggle('dny-phone', phone.matches);
    if (phone.matches) {
      header.append(toggle);
      if (favorite) header.append(favorite);
    } else {
      if (favorite) nav.insertBefore(favorite, next);
      toggle.remove();
      triggers.forEach((a,i) => original[i] === null
        ? a.removeAttribute('aria-expanded') : a.setAttribute('aria-expanded', original[i]));
    }
  }

  toggle.addEventListener('click', () => show(!nav.classList.contains('menu-open')));
  nav.addEventListener('click', e => {
    if (!phone.matches) return;
    const a = e.target.closest('a');
    if (!a) return;
    if (triggers.includes(a)) {
      e.preventDefault();
      e.stopPropagation();
      expand(a.getAttribute('aria-expanded') === 'true' ? null : a);
    } else show(false);
  });
  document.addEventListener('click', e => {
    if (phone.matches && !toggle.contains(e.target) && !nav.contains(e.target)) show(false);
  });
  document.addEventListener('keydown', e => {
    if (phone.matches && nav.classList.contains('menu-open') && e.key === 'Escape') {
      show(false);
      toggle.focus();
    }
  });
  phone.addEventListener('change', update);
  if (phone.matches) update();
})();
