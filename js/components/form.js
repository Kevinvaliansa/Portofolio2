/**
 * form.js — Contact form with validation and submit handling
 */

const ContactForm = (() => {
  const FIELDS_TO_VALIDATE = ['name', 'email', 'message'];

  // Elements
  let form, submitBtn, successMsg;

  /** Show error for a field */
  const showError = (name, message) => {
    const input = DOM.qs(`#${name}`);
    const errorEl = DOM.qs(`#${name}-error`);

    DOM.addClass(input, 'is-invalid');
    DOM.setText(errorEl, message);
  };

  /** Clear error for a field */
  const clearError = (name) => {
    const input = DOM.qs(`#${name}`);
    const errorEl = DOM.qs(`#${name}-error`);

    DOM.removeClass(input, 'is-invalid');
    DOM.setText(errorEl, '');
  };

  /** Clear all errors */
  const clearAllErrors = () => FIELDS_TO_VALIDATE.forEach(clearError);

  /** Set loading state */
  const setLoading = (isLoading) => {
    submitBtn.disabled = isLoading;
    isLoading
      ? DOM.addClass(submitBtn, 'is-loading')
      : DOM.removeClass(submitBtn, 'is-loading');
  };

  /** Collect form data */
  const getFormData = () => {
    const data = {};
    FIELDS_TO_VALIDATE.forEach((name) => {
      data[name] = (DOM.qs(`#${name}`, form)?.value ?? '');
    });
    return data;
  };

  /** Simulate async submit (replace with real API call) */
  const submitForm = () =>
    new Promise((resolve) => setTimeout(resolve, 1500));

  /** Handle blur validation (real-time feedback) */
  const onBlur = (e) => {
    const { name, value } = e.target;
    if (!FIELDS_TO_VALIDATE.includes(name)) return;

    const error = Validator.validateField(name, value);
    error ? showError(name, error) : clearError(name);
  };

  /** Handle form submit */
  const onSubmit = async (e) => {
    e.preventDefault();
    clearAllErrors();

    const formData = getFormData();
    const { isValid, errors } = Validator.validateForm(formData);

    if (!isValid) {
      // Show all errors and focus first invalid field
      Object.entries(errors).forEach(([name, msg]) => showError(name, msg));
      DOM.qs('.is-invalid', form)?.focus();
      return;
    }

    setLoading(true);

    try {
      await submitForm();

      form.reset();
      DOM.show(successMsg);
      DOM.hide(form);
    } catch {
      showError('name', 'Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const init = () => {
    form       = DOM.qs('#contact-form');
    submitBtn  = DOM.qs('#submit-btn');
    successMsg = DOM.qs('#form-success');

    if (!form) return;

    form.addEventListener('submit', onSubmit);
    form.addEventListener('blur', onBlur, true); // Capture for blur delegation
  };

  return { init };
})();

window.ContactForm = ContactForm;
