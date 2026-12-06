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

  function initProjectDrawer() {
    const data = window.PORTFOLIO_DATA;
    const backdrop = document.querySelector('[data-project-drawer]');
    const drawerTitle = document.querySelector('[data-drawer-title]');
    const drawerEyebrow = document.querySelector('[data-drawer-eyebrow]');
    const drawerBody = document.querySelector('[data-drawer-body]');
    const closeBtn = document.querySelector('[data-drawer-close]');

    if (!data || !backdrop || !drawerTitle || !drawerBody || !closeBtn) return;

    let lastTrigger = null;

    function openDrawer(projectId, triggerEl) {
      const project = data.projects.find((item) => item.id === projectId);
      if (!project) return;

      lastTrigger = triggerEl || document.activeElement;
      drawerEyebrow.textContent = `${project.role} · ${project.categoryLabel}`;
      drawerTitle.textContent = project.title;

      const liveAction = project.liveUrl
        ? `<a class="btn btn--primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Open live deployment (${escapeHtml(project.liveLabel)}) ↗</a>`
        : `<span class="font-mono" style="font-size: 0.8rem; color: var(--ink-muted);">Internal / Local Environment Prototype</span>`;

      drawerBody.innerHTML = `
        <p style="margin: 0; color: var(--ink-secondary);">${escapeHtml(project.summary)}</p>

        <div class="modal-drawer__section">
          <div class="eyebrow" style="margin-bottom: 0.6rem;">Engineering Breakdown</div>
          <ul style="margin: 0; padding-left: 1.2rem; color: var(--ink-secondary);">
            ${project.architectureNotes.map((note) => `<li style="margin-bottom: 0.45rem;">${escapeHtml(note)}</li>`).join('')}
          </ul>
        </div>

        <div class="modal-drawer__section">
          <div class="eyebrow" style="margin-bottom: 0.6rem;">Technology Stack</div>
          <div class="tag-row">
            ${project.stack.map((tech) => `<span class="tag">${escapeHtml(tech)}</span>`).join('')}
          </div>
        </div>

        <div class="modal-drawer__section" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem;">
          ${liveAction}
          <a class="inline-link" href="contact.html?topic=${encodeURIComponent(project.title)}">Discuss this project</a>
        </div>
      `;

      backdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeDrawer() {
      backdrop.hidden = true;
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-open-project]');
      if (trigger) {
        openDrawer(trigger.getAttribute('data-open-project'), trigger);
      }
    });

    closeBtn.addEventListener('click', closeDrawer);

    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closeDrawer();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !backdrop.hidden) {
        closeDrawer();
      }
    });
  }

  function initProjectsCatalog() {
    const data = window.PORTFOLIO_DATA;
    const grid = document.querySelector('[data-projects-grid]');
    const filterButtons = Array.from(document.querySelectorAll('[data-project-filter]'));
    const searchInput = document.querySelector('[data-project-search]');
    const countEl = document.querySelector('[data-project-count]');

    if (!data || !grid) return;

    let activeCategory = 'all';
    let searchQuery = '';

    function matchesFilters(project) {
      const categoryOk = activeCategory === 'all' || project.category === activeCategory;
      if (!categoryOk) return false;
      if (!searchQuery) return true;

      const haystack = [
        project.title,
        project.role,
        project.categoryLabel,
        project.summary,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(searchQuery.toLowerCase());
    }

    function render() {
      const filtered = data.projects.filter(matchesFilters);

      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} of ${data.projects.length} projects`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="project-card" style="grid-column: 1 / -1; align-items: flex-start;">
            <h3 class="h3-title">No projects match "${escapeHtml(searchQuery)}"</h3>
            <p style="margin: 0.4rem 0 1rem; color: var(--ink-secondary);">Try clearing the search query or switching back to all categories.</p>
            <button type="button" class="btn btn--secondary btn--sm" data-reset-project-filters>Reset filters</button>
          </div>
        `;
        const resetBtn = grid.querySelector('[data-reset-project-filters]');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            activeCategory = 'all';
            searchQuery = '';
            if (searchInput) searchInput.value = '';
            filterButtons.forEach((btn) => {
              btn.setAttribute('aria-pressed', String(btn.getAttribute('data-project-filter') === 'all'));
            });
            render();
          });
        }
        return;
      }

      grid.innerHTML = filtered
        .map((project) => {
          const liveLink = project.liveUrl
            ? `<a class="inline-link" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live site ↗</a>`
            : `<span class="font-mono" style="font-size: 0.76rem; color: var(--ink-muted);">Local / Research Build</span>`;

          return `
            <article class="project-card">
              <div>
                <div class="project-card__top">
                  <span class="project-role">${escapeHtml(project.role)}</span>
                  <span class="project-category">${escapeHtml(project.categoryLabel)}</span>
                </div>
                <h2 class="project-card__title">${escapeHtml(project.title)}</h2>
                <p class="project-card__summary">${escapeHtml(project.summary)}</p>
                <div class="tag-row">
                  ${project.stack.map((tech) => `<span class="tag">${escapeHtml(tech)}</span>`).join('')}
                </div>
              </div>
              <div class="project-card__footer">
                ${liveLink}
                <button type="button" class="btn btn--ghost btn--sm" data-open-project="${escapeHtml(project.id)}">
                  Architecture notes
                </button>
              </div>
            </article>
          `;
        })
        .join('');
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-project-filter') || 'all';
        filterButtons.forEach((other) => {
          other.setAttribute('aria-pressed', String(other === btn));
        });
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value.trim();
        render();
      });
    }

    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initProjectDrawer();
    initProjectsCatalog();
  });
})();
