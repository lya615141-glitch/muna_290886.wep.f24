// Lavender Dark Theme toggler with persistence
(function(){
  const KEY = "cityevents-theme";
  const root = document.documentElement;

  // Apply saved or system preference
  const saved = localStorage.getItem(KEY);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);

  function setTheme(next) {
    root.setAttribute('data-theme', next);
    try { localStorage.setItem(KEY, next); } catch(e) {}
  }

  // Generic click handler for many possible toggle buttons/icons
  document.addEventListener('click', function(e){
    const t = e.target.closest('[data-theme-toggle], .theme-toggle, #themeToggle, .toggle-dark, .mode-toggle, .dark-toggle, .sun-moon, [data-bs-theme-toggle]');
    if (!t) return;
    const current = root.getAttribute('data-theme') || 'light';
    setTheme(current === 'dark' ? 'light' : 'dark');
  }, true);

  // In case there is an existing toggle element, ensure it has a pointer cursor
  const style = document.createElement('style');
  style.textContent = '[data-theme-toggle], .theme-toggle, #themeToggle, .toggle-dark, .mode-toggle, .dark-toggle, .sun-moon, [data-bs-theme-toggle]{cursor:pointer;}';
  document.head.appendChild(style);
})();