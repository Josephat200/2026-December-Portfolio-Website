'use strict';

(function () {
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initExperienceTabs() {
    const data = window.PORTFOLIO_DATA;
    const tabList = document.querySelector('[data-exp-tablist]');
    const panel = document.querySelector('[data-exp-panel]');
    if (!data || !tabList || !panel) return;

    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

    function renderExperience(expId) {
      const exp = data.experiences.find((item) => item.id === expId) || data.experiences[0];
      if (!exp) return;

      tabs.forEach((tab) => {
        const isSelected = tab.getAttribute('data-exp-id') === exp.id;
        tab.setAttribute('aria-selected', String(isSelected));
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      });

      panel.innerHTML = `
        <div class="experience-panel__header">
          <div>
            <span class="eyebrow">${escapeHtml(exp.type)} · ${escapeHtml(exp.duration)}</span>
            <h3 class="h3-title" style="margin-top: 0.35rem; font-size: 1.25rem;">${escapeHtml(exp.role)}</h3>
            <p style="margin: 0.2rem 0 0; color: var(--accent-primary); font-weight: 500;">${escapeHtml(exp.organization)}</p>
          </div>
          <div style="text-align: right;">
            <div class="font-mono" style="font-size: 0.8rem; color: var(--ink-primary);">${escapeHtml(exp.period)}</div>
            <div style="font-size: 0.84rem; color: var(--ink-muted); margin-top: 0.15rem;">${escapeHtml(exp.location)}</div>
          </div>
        </div>
        <p style="margin: 1rem 0 0; color: var(--ink-secondary);">${escapeHtml(exp.summary)}</p>
        <ul class="experience-panel__bullets">
          ${exp.responsibilities.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
        <div class="tag-row" aria-label="Technologies and methods used">
          ${exp.tools.map((tool) => `<span class="tag">${escapeHtml(tool)}</span>`).join('')}
        </div>
      `;
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        renderExperience(tab.getAttribute('data-exp-id'));
      });

      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        }
        if (nextIndex !== null) {
          event.preventDefault();
          tabs[nextIndex].focus();
          renderExperience(tabs[nextIndex].getAttribute('data-exp-id'));
        }
      });
    });

    renderExperience(data.experiences[0].id);
  }

  function initCapabilityMatrix() {
    const data = window.PORTFOLIO_DATA;
    const navList = document.querySelector('[data-matrix-nav]');
    const detailPanel = document.querySelector('[data-matrix-detail]');
    const interactiveWrap = document.querySelector('[data-matrix-interactive]');
    const fullTableWrap = document.querySelector('[data-matrix-full]');
    const viewToggleBtn = document.querySelector('[data-matrix-view-toggle]');

    if (!data || !navList || !detailPanel) return;

    const buttons = Array.from(navList.querySelectorAll('[role="tab"]'));

    function renderCapability(capId) {
      const cap = data.capabilities.find((item) => item.id === capId) || data.capabilities[0];
      if (!cap) return;

      buttons.forEach((btn) => {
        const selected = btn.getAttribute('data-cap-id') === cap.id;
        btn.setAttribute('aria-selected', String(selected));
      });

      detailPanel.innerHTML = `
        <span class="eyebrow">Domain ${escapeHtml(cap.index)} / 08</span>
        <h3 class="h2-section" style="margin-top: 0.45rem; font-size: 1.55rem;">${escapeHtml(cap.category)}</h3>
        <p style="margin: 0.8rem 0 1.2rem; color: var(--ink-secondary);">${escapeHtml(cap.context)}</p>
        <div style="border-top: 1px solid var(--border-subtle); padding-top: 1rem;">
          <div class="eyebrow" style="margin-bottom: 0.65rem;">Core Competencies</div>
          <div class="tag-row">
            ${cap.skills.map((skill) => `<span class="tag">${escapeHtml(skill)}</span>`).join('')}
          </div>
        </div>
      `;
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        renderCapability(btn.getAttribute('data-cap-id'));
      });
    });

    if (viewToggleBtn && interactiveWrap && fullTableWrap) {
      viewToggleBtn.addEventListener('click', () => {
        const showingFull = !fullTableWrap.hidden;
        if (showingFull) {
          fullTableWrap.hidden = true;
          interactiveWrap.hidden = false;
          viewToggleBtn.setAttribute('aria-pressed', 'false');
          viewToggleBtn.textContent = 'View full matrix';
        } else {
          fullTableWrap.hidden = false;
          interactiveWrap.hidden = true;
          viewToggleBtn.setAttribute('aria-pressed', 'true');
          viewToggleBtn.textContent = 'Interactive view';
        }
      });
    }

    renderCapability(data.capabilities[0].id);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initExperienceTabs();
    initCapabilityMatrix();
  });
})();
