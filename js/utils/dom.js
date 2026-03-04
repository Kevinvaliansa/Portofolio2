/**
 * dom.js — Lightweight DOM utilities
 * Centralizes element selection and manipulation
 */

const DOM = {
  /** Select single element */
  qs: (selector, parent = document) => parent.querySelector(selector),

  /** Select all elements */
  qsa: (selector, parent = document) => [...parent.querySelectorAll(selector)],

  /** Add class(es) */
  addClass: (el, ...classes) => el?.classList.add(...classes),

  /** Remove class(es) */
  removeClass: (el, ...classes) => el?.classList.remove(...classes),

  /** Toggle class */
  toggleClass: (el, cls) => el?.classList.toggle(cls),

  /** Check if has class */
  hasClass: (el, cls) => el?.classList.contains(cls),

  /** Set attribute */
  setAttr: (el, attr, val) => el?.setAttribute(attr, val),

  /** Get attribute */
  getAttr: (el, attr) => el?.getAttribute(attr),

  /** Show element (remove hidden) */
  show: (el) => { if (el) el.hidden = false; },

  /** Hide element (add hidden) */
  hide: (el) => { if (el) el.hidden = true; },

  /** Set text content safely */
  setText: (el, text) => { if (el) el.textContent = text; },
};

// Expose globally
window.DOM = DOM;
