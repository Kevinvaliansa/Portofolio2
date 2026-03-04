/**
 * main.js — Entry point
 */
const App = (() => {
  const init = () => {
    Theme.init();
    Navbar.init();
    Animations.init();
  };
  return { init };
})();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', App.init);
} else {
  App.init();
}
