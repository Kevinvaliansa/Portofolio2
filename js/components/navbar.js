/**
 * navbar.js — Navbar: scroll state, mobile menu, smooth scroll
 */

const Navbar = (() => {
  const SCROLL_THRESHOLD = 20;
  let lastScrollY = 0;

  // Elements
  const navbar     = DOM.qs('#navbar');
  const hamburger  = DOM.qs('#hamburger');
  const mobileMenu = DOM.qs('#mobile-menu');
  const navLinks   = DOM.qsa('.nav-link');

  /** Toggle scrolled state */
  const onScroll = () => {
    const scrollY = window.scrollY;

    if (scrollY > SCROLL_THRESHOLD) {
      DOM.addClass(navbar, 'is-scrolled');
    } else {
      DOM.removeClass(navbar, 'is-scrolled');
    }

    lastScrollY = scrollY;
    updateActiveLink();
  };

  /** Highlight active section link */
  const updateActiveLink = () => {
    const sections = DOM.qsa('section[id]');
    let current = '';

    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = DOM.getAttr(link, 'href')?.replace('#', '');
      href === current
        ? DOM.addClass(link, 'is-active')
        : DOM.removeClass(link, 'is-active');
    });
  };

  /** Open/close mobile menu */
  const toggleMenu = () => {
    const isOpen = DOM.getAttr(hamburger, 'aria-expanded') === 'true';
    DOM.setAttr(hamburger, 'aria-expanded', String(!isOpen));
    isOpen ? DOM.hide(mobileMenu) : DOM.show(mobileMenu);
    document.body.style.overflow = isOpen ? '' : 'hidden';
  };

  /** Close mobile menu */
  const closeMenu = () => {
    DOM.setAttr(hamburger, 'aria-expanded', 'false');
    DOM.hide(mobileMenu);
    document.body.style.overflow = '';
  };

  /** Init */
  const init = () => {
    window.addEventListener('scroll', onScroll, { passive: true });
    hamburger?.addEventListener('click', toggleMenu);

    // Close menu on link click
    DOM.qsa('.nav-link', mobileMenu).forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (mobileMenu && !mobileMenu.hidden && !navbar.contains(e.target)) {
        closeMenu();
      }
    });

    // Close on ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu && !mobileMenu.hidden) closeMenu();
    });

    onScroll(); // Initial call
  };

  return { init };
})();

window.Navbar = Navbar;
