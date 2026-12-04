(() => {
  'use strict';
  const key = 'portfolioColorTheme';
  const root = document.documentElement;
  const buttons = document.querySelectorAll('[data-color-theme-toggle]');
  const apply = (value) => {
    const theme = value === 'light' ? 'light' : 'dark';
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'light' ? '#ffffff' : '#14151a';
    buttons.forEach((button) => {
      const label = theme === 'light' ? button.dataset.darkLabel : button.dataset.lightLabel;
      button.setAttribute('aria-label', label);
      button.title = label;
      button.hidden = false;
    });
  };
  buttons.forEach((button) => button.addEventListener('click', () => {
    const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    apply(theme);
    try { localStorage.setItem(key, theme); } catch (_) { /* Still usable when storage is disabled. */ }
  }));
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
  window.addEventListener('pageshow', () => {
    try { apply(localStorage.getItem(key)); } catch (_) { apply(root.dataset.theme); }
  });
  apply(root.dataset.theme);
})();
