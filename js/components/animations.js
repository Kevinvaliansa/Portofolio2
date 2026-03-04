/**
 * animations.js — Scroll-triggered reveals via IntersectionObserver
 * Includes fallback untuk file:// protocol
 */

const Animations = (() => {
  const init = () => {
    const els = DOM.qsa('.reveal');

    // Fallback: browser tidak support IntersectionObserver
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => DOM.addClass(el, 'is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          DOM.addClass(entry.target, 'is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    els.forEach(el => observer.observe(el));

    // Trigger elemen yang sudah di viewport saat halaman pertama dimuat
    // Penting untuk hero section & buka via file://
    const triggerInViewport = () => {
      els.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          DOM.addClass(el, 'is-visible');
        }
      });
    };

    requestAnimationFrame(() => setTimeout(triggerInViewport, 50));
  };

  return { init };
})();

window.Animations = Animations;
