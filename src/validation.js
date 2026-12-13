(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CSKValidation = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateFanName(name) {
    return typeof name === 'string' && name.trim().length >= 2;
  }

  function validateFanEmail(email) {
    return typeof email === 'string' && EMAIL_REGEX.test(email.trim());
  }

  function validateFanMessage(message) {
    return typeof message === 'string' && message.trim().length >= 10;
  }

  function validateFanForm({ name, email, message }) {
    const nameValid = validateFanName(name);
    const emailValid = validateFanEmail(email);
    const messageValid = validateFanMessage(message);
    return {
      valid: nameValid && emailValid && messageValid,
      fields: {
        fanName: nameValid,
        fanEmail: emailValid,
        fanMessage: messageValid,
      },
    };
  }

  return {
    validateFanName,
    validateFanEmail,
    validateFanMessage,
    validateFanForm,
  };
});
