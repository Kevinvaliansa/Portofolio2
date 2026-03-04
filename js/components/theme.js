/**
 * theme.js — Dark mode toggle with localStorage persistence
 */

const Theme = (() => {
  const STORAGE_KEY = 'nexora-theme';
  const ROOT = document.documentElement;

  const getPreferred = () =>
    localStorage.getItem(STORAGE_KEY) ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  const apply = (theme) => {
    ROOT.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  };

  const toggle = () => {
    const current = ROOT.getAttribute('data-theme') || 'light';
    apply(current === 'dark' ? 'light' : 'dark');
  };

  const init = () => {
    apply(getPreferred());
    DOM.qs('#theme-toggle')?.addEventListener('click', toggle);

    // Sync with OS preference change
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem(STORAGE_KEY)) {
        apply(e.matches ? 'dark' : 'light');
      }
    });
  };

  return { init, toggle, apply };
})();

window.Theme = Theme;
