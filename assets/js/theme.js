(() => {
  'use strict';
  const navbar = document.getElementById('MagicMenu');
  const menu = document.getElementById('navbarColor02');
  const toggler = navbar.querySelector('.navbar-toggler');
  const backToTop = document.getElementById('backToTop');
  const mobile = window.matchMedia('(max-width: 991px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let menuOpen = false;
  let previousScroll = Math.max(0, window.scrollY);
  let framePending = false;

  function setMenu(open) {
    menuOpen = open;
    menu.classList.toggle('show', open);
    toggler.classList.toggle('collapsed', !open);
    toggler.setAttribute('aria-expanded', String(open));
    if (open) navbar.style.top = '0px';
  }

  toggler.addEventListener('click', () => setMenu(!menuOpen));
  navbar.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuOpen) {
      setMenu(false);
      toggler.focus();
    }
  });
  navbar.addEventListener('focusin', () => { navbar.style.top = '0px'; });
  mobile.addEventListener('change', () => setMenu(false));

  function updateScrollControls() {
    framePending = false;
    const currentScroll = Math.max(0, window.scrollY);
    if (backToTop) backToTop.style.display = currentScroll > 10 ? 'block' : 'none';
    if (currentScroll <= navbar.offsetHeight || menuOpen || navbar.contains(document.activeElement)) {
      navbar.style.top = '0px';
    } else if (Math.abs(currentScroll - previousScroll) > 5) {
      navbar.style.top = currentScroll > previousScroll ? `-${navbar.offsetHeight}px` : '0px';
    } else {
      return;
    }
    previousScroll = currentScroll;
  }

  window.addEventListener('scroll', () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(updateScrollControls);
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    });
  }
  updateScrollControls();
})();
