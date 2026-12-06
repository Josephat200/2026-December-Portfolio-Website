'use strict';

(function () {
  const THEME_STORAGE_KEY = 'josphat_portfolio_theme';

  function getPreferredTheme() {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const toggleButtons = document.querySelectorAll('[data-theme-toggle]');
    toggleButtons.forEach((btn) => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      const labelEl = btn.querySelector('[data-theme-label]');
      if (labelEl) {
        labelEl.textContent = isDark ? 'Light mode' : 'Dark mode';
      }
    });
  }

  function initThemeToggle() {
    applyTheme(getPreferredTheme());
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_STORAGE_KEY, next);
        applyTheme(next);
      });
    });
  }

  function initMobileNav() {
    const toggleBtn = document.querySelector('[data-mobile-menu-toggle]');
    const drawer = document.querySelector('[data-mobile-drawer]');
    if (!toggleBtn || !drawer) return;

    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        drawer.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.focus();
      }
    });
  }

  function initCopyButtons() {
    document.querySelectorAll('[data-copy-text]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy-text');
        if (!value) return;

        const feedbackTarget = btn.querySelector('[data-copy-feedback]');
        const originalText = feedbackTarget ? feedbackTarget.textContent : '';

        try {
          await navigator.clipboard.writeText(value);
        } catch {
          const tempInput = document.createElement('input');
          tempInput.value = value;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        btn.classList.add('is-copied');
        if (feedbackTarget) {
          feedbackTarget.textContent = 'Copied';
        }

        window.setTimeout(() => {
          btn.classList.remove('is-copied');
          if (feedbackTarget) {
            feedbackTarget.textContent = originalText;
          }
        }, 1800);
      });
    });
  }

  function initPrintButtons() {
    document.querySelectorAll('[data-print-cv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.print();
      });
    });
  }

  function initYearStamp() {
    document.querySelectorAll('[data-current-year]').forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileNav();
    initCopyButtons();
    initPrintButtons();
    initYearStamp();
  });
})();
