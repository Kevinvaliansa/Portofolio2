/**
 * validator.js — Form validation rules
 * Pure functions, no side effects
 */

const Validator = {
  /** Check non-empty string */
  required: (value) => value.trim().length > 0,

  /** Minimum character length */
  minLength: (value, min) => value.trim().length >= min,

  /** Valid email format */
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),

  /** Validate a single field */
  validateField(name, value) {
    switch (name) {
      case 'name':
        if (!this.required(value))   return 'Nama wajib diisi.';
        if (!this.minLength(value, 2)) return 'Nama minimal 2 karakter.';
        return null;

      case 'email':
        if (!this.required(value)) return 'Email wajib diisi.';
        if (!this.email(value))    return 'Format email tidak valid.';
        return null;

      case 'message':
        if (!this.required(value))    return 'Pesan wajib diisi.';
        if (!this.minLength(value, 20)) return 'Pesan minimal 20 karakter.';
        return null;

      default:
        return null;
    }
  },

  /** Validate entire form data object, returns error map */
  validateForm(fields) {
    const errors = {};
    let isValid = true;

    for (const [name, value] of Object.entries(fields)) {
      const error = this.validateField(name, value);
      if (error) {
        errors[name] = error;
        isValid = false;
      }
    }

    return { isValid, errors };
  },
};

window.Validator = Validator;
