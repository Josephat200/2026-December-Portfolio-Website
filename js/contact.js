'use strict';

(function () {
  const RECIPIENT_EMAIL = 'omondijosephat431@gmail.com';

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function validateField(name, value) {
    const trimmed = value.trim();
    if (name === 'name') {
      if (trimmed.length < 2 || trimmed.length > 100) {
        return 'Please enter your name (2 to 100 characters).';
      }
    }
    if (name === 'email') {
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!pattern.test(trimmed) || trimmed.length > 160) {
        return 'Please enter a valid email address.';
      }
    }
    if (name === 'organization') {
      if (trimmed.length > 120) {
        return 'Organization name must be 120 characters or fewer.';
      }
    }
    if (name === 'inquiryType') {
      if (!trimmed) {
        return 'Please select an inquiry type.';
      }
    }
    if (name === 'message') {
      if (trimmed.length < 15 || trimmed.length > 2000) {
        return 'Please write a message between 15 and 2000 characters.';
      }
    }
    return '';
  }

  function initContactForm() {
    const form = document.querySelector('[data-contact-form]');
    if (!form) return;

    const statusBanner = document.querySelector('[data-form-status]');
    const submitBtn = form.querySelector('[data-submit-btn]');
    const messageInput = form.querySelector('[name="message"]');
    const charCount = document.querySelector('[data-message-count]');

    const params = new URLSearchParams(window.location.search);
    const topicParam = params.get('topic');
    if (topicParam && messageInput && !messageInput.value) {
      messageInput.value = `Hello Josphat, I would like to discuss "${topicParam}" and potential collaboration.`;
    }

    function updateCharCount() {
      if (!messageInput || !charCount) return;
      charCount.textContent = `${messageInput.value.length} / 2000`;
    }
    updateCharCount();

    function setFieldError(fieldName, errorMessage) {
      const input = form.querySelector(`[name="${fieldName}"]`);
      const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
      if (input) {
        input.setAttribute('aria-invalid', errorMessage ? 'true' : 'false');
      }
      if (errorEl) {
        errorEl.textContent = errorMessage || '';
      }
    }

    function showBanner(kind, htmlContent) {
      if (!statusBanner) return;
      statusBanner.hidden = false;
      statusBanner.className = `form-banner form-banner--${kind}`;
      statusBanner.innerHTML = htmlContent;
    }

    function clearBanner() {
      if (!statusBanner) return;
      statusBanner.hidden = true;
      statusBanner.innerHTML = '';
    }

    const fields = ['name', 'email', 'organization', 'inquiryType', 'message'];
    fields.forEach((fieldName) => {
      const input = form.querySelector(`[name="${fieldName}"]`);
      if (!input) return;

      input.addEventListener('blur', () => {
        setFieldError(fieldName, validateField(fieldName, input.value));
      });

      input.addEventListener('input', () => {
        if (fieldName === 'message') {
          updateCharCount();
        }
        if (input.getAttribute('aria-invalid') === 'true') {
          setFieldError(fieldName, validateField(fieldName, input.value));
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearBanner();

      const payload = {};
      let firstInvalidInput = null;

      fields.forEach((fieldName) => {
        const input = form.querySelector(`[name="${fieldName}"]`);
        const value = input ? input.value : '';
        payload[fieldName] = value.trim();
        const err = validateField(fieldName, value);
        setFieldError(fieldName, err);
        if (err && !firstInvalidInput && input) {
          firstInvalidInput = input;
        }
      });

      if (firstInvalidInput) {
        showBanner('error', 'Please fix the highlighted fields before continuing.');
        firstInvalidInput.focus();
        return;
      }

      const subject = `[Portfolio Inquiry] ${payload.inquiryType} — ${payload.name}`;
      const formattedBody = [
        `Name: ${payload.name}`,
        `Reply Email: ${payload.email}`,
        `Organization: ${payload.organization || 'Not specified'}`,
        `Topic: ${payload.inquiryType}`,
        '',
        payload.message,
      ].join('\n');

      const mailtoHref = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBody)}`;

      submitBtn.disabled = true;
      const originalBtnLabel = submitBtn.textContent;
      submitBtn.textContent = 'Preparing email...';

      window.setTimeout(() => {
        showBanner(
          'success',
          `
            <div><strong>Your inquiry is formatted and ready to send.</strong></div>
            <p style="margin: 0.4rem 0 0.75rem;">This portfolio has no backend database — use your email client below or copy the message to send via webmail.</p>
            <div style="display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center;">
              <a class="btn btn--primary btn--sm" href="${escapeHtml(mailtoHref)}">Open email app ↗</a>
              <button type="button" class="btn btn--secondary btn--sm" data-copy-formatted>Copy formatted message</button>
              <button type="button" class="btn btn--ghost btn--sm" data-reset-inquiry>Clear form</button>
            </div>
          `
        );

        const copyFormattedBtn = statusBanner.querySelector('[data-copy-formatted]');
        if (copyFormattedBtn) {
          copyFormattedBtn.addEventListener('click', async () => {
            const clipboardText = `To: ${RECIPIENT_EMAIL}\nSubject: ${subject}\n\n${formattedBody}`;
            try {
              await navigator.clipboard.writeText(clipboardText);
            } catch {
              const temp = document.createElement('textarea');
              temp.value = clipboardText;
              document.body.appendChild(temp);
              temp.select();
              document.execCommand('copy');
              document.body.removeChild(temp);
            }
            copyFormattedBtn.textContent = 'Copied to clipboard';
          });
        }

        const resetBtn = statusBanner.querySelector('[data-reset-inquiry]');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            form.reset();
            updateCharCount();
            clearBanner();
          });
        }

        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnLabel;
      }, 150);
    });
  }

  document.addEventListener('DOMContentLoaded', initContactForm);
})();
