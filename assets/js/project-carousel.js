(() => {
  'use strict';
  document.querySelectorAll('[data-project-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('.hp-carousel-track');
    const previous = carousel.querySelector('.hp-carousel-previous');
    const next = carousel.querySelector('.hp-carousel-next');
    const toggle = carousel.querySelector('.hp-carousel-toggle');
    const counter = carousel.querySelector('[data-carousel-position]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileViewport = window.matchMedia('(max-width: 700px)');
    const cards = Array.from(track.children);
    if (cards.length < 2) return;
    // A second copy lets the end join the beginning without reversing or jumping.
    cards.forEach((card) => {
      const copy = card.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.setAttribute('tabindex', '-1');
      copy.setAttribute('data-carousel-copy', '');
      copy.removeAttribute('aria-labelledby');
      copy.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
      track.appendChild(copy);
    });
    let paused = reducedMotion.matches;
    let focused = false;
    let visible = false;
    let frame;
    let lastTime;
    let position = 0;

    const loopWidth = () => track.children[cards.length].offsetLeft - cards[0].offsetLeft;
    const cardSpacing = () => cards[1].offsetLeft - cards[0].offsetLeft;
    const mobileIndex = () => Math.max(0, Math.min(cards.length - 1, Math.round(track.scrollLeft / cardSpacing())));
    const updateControls = () => {
      toggle.textContent = paused ? toggle.dataset.playLabel : toggle.dataset.pauseLabel;
      previous.disabled = mobileViewport.matches && mobileIndex() === 0;
      next.disabled = mobileViewport.matches && mobileIndex() === cards.length - 1;
      if (mobileViewport.matches && counter) {
        const label = `${String(mobileIndex() + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
        if (counter.textContent !== label) counter.textContent = label;
      }
    };
    const move = (step) => {
      const distance = cardSpacing();
      if (mobileViewport.matches) {
        const target = Math.max(0, Math.min(cards.length - 1, mobileIndex() + step));
        track.scrollTo({ left: target * distance, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
        return;
      }
      const width = loopWidth();
      let start = track.scrollLeft % width;
      if (step < 0 && start < distance) start += width;
      track.scrollTo({ left: start, behavior: 'instant' });
      track.scrollTo({
        left: start + step * distance,
        behavior: reducedMotion.matches ? 'instant' : 'smooth'
      });
    };
    const animate = (time) => {
      if (lastTime !== undefined) {
        const pixelsPerSecond = 26;
        // Cap long frames so a busy browser never makes the cards leap forward.
        position = (position + pixelsPerSecond * Math.min(time - lastTime, 64) / 1000) % loopWidth();
        track.scrollLeft = position;
      }
      lastTime = time;
      frame = requestAnimationFrame(animate);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      lastTime = undefined;
      position = track.scrollLeft;
      if (mobileViewport.matches || paused || focused || !visible || document.hidden || loopWidth() <= 0) return;
      frame = requestAnimationFrame(animate);
    };

    previous.hidden = next.hidden = toggle.hidden = false;
    previous.addEventListener('click', () => { move(-1); schedule(); });
    next.addEventListener('click', () => { move(1); schedule(); });
    toggle.addEventListener('click', () => {
      paused = !paused;
      updateControls();
      schedule();
    });
    carousel.addEventListener('focusin', () => { focused = true; schedule(); });
    carousel.addEventListener('focusout', (event) => {
      focused = carousel.contains(event.relatedTarget);
      schedule();
    });
    // A touch gesture gives the visitor control until they choose to resume.
    track.addEventListener('pointerdown', (event) => {
      if (!mobileViewport.matches && event.pointerType !== 'mouse') { paused = true; updateControls(); schedule(); }
    });
    track.addEventListener('scroll', () => {
      if (mobileViewport.matches) updateControls();
    }, { passive: true });
    mobileViewport.addEventListener('change', () => {
      track.scrollTo({ left: 0, behavior: 'instant' });
      updateControls();
      schedule();
    });
    document.addEventListener('visibilitychange', schedule);
    window.addEventListener('resize', () => { updateControls(); schedule(); });
    reducedMotion.addEventListener('change', () => {
      paused = reducedMotion.matches;
      updateControls();
      schedule();
    });
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, { threshold: 0.25 }).observe(carousel);
    updateControls();
  });
})();
