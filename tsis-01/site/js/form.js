/* Demo contact form: validates locally, sends and stores nothing. */
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form || !window.siteI18n) return;

  var nameInput = document.getElementById('name');
  var messageInput = document.getElementById('message');
  var nameError = document.getElementById('name-error');
  var messageError = document.getElementById('message-error');
  var successBox = document.getElementById('form-success');
  var githubLink = document.getElementById('form-github');

  function setError(input, box, message) {
    box.textContent = message;
    box.hidden = false;
    input.setAttribute('aria-invalid', 'true');
  }

  function showError(input, errorEl, message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
    input.setAttribute('aria-invalid', 'true');
  }

  function clearError(input, errorEl) {
    errorEl.textContent = '';
    errorEl.hidden = true;
    input.removeAttribute('aria-invalid');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = nameInput.value.trim();
    var message = messageInput.value.trim();
    var isValid = true;

    clearError(nameInput, nameError);
    clearError(messageInput, messageError);
    successBox.hidden = true;
    githubLink.hidden = true;

    if (name.length < 2) {
      setError(nameInput, nameError, window.siteI18n.t('contact.nameError'));
      isValid = false;
    }
    if (message.length < 10) {
      setError(messageInput, messageError, window.siteI18n.t('contact.messageError'));
      isValid = false;
    }
    if (!isValid) return;

    form.reset();
    successBox.hidden = false;
    githubLink.hidden = false;
    successBox.focus();
  });

  nameInput.addEventListener('input', function () {
    clearError(nameInput, nameError);
  });

  messageInput.addEventListener('input', function () {
    clearError(messageInput, messageError);
  });
})();
