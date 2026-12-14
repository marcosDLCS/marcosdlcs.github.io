export interface CatalogFilterConfig {
  sectionAttr: 'data-category-section' | 'data-ai-section';
  cardSelector: '[data-book-card]' | '[data-ai-card]';
  sectionCountSelector: '[data-category-count]' | '[data-section-count]';
  selectId: 'book-category-filter' | 'ai-section-filter';
  visibleCountId: 'books-visible-count' | 'ai-visible-count';
  resetButtonId: 'books-reset-filters' | 'ai-reset-filters';
  emptyResetButtonId: 'books-empty-reset' | 'ai-empty-reset';
  emptyStateId: 'books-empty-state' | 'ai-empty-state';
  allowEmptySectionsOnly?: boolean;
}

/**
 * Initializes progressive client-side filtering for catalog pages (Reading Club and AI Club).
 */
export function initCatalogFilter(config: CatalogFilterConfig): void {
  const statusButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-status-filter]'));
  const languageButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-language-filter]'));
  const groupSelect = document.getElementById(config.selectId);
  const visibleCountEl = document.getElementById(config.visibleCountId);
  const resetButton = document.getElementById(config.resetButtonId);
  const emptyResetButton = document.getElementById(config.emptyResetButtonId);
  const emptyState = document.getElementById(config.emptyStateId);
  const sections = Array.from(document.querySelectorAll<HTMLElement>(`[${config.sectionAttr}]`));
  const cards = Array.from(document.querySelectorAll<HTMLElement>(config.cardSelector));

  if (config.allowEmptySectionsOnly) {
    if (!cards.length && !sections.length) return;
  } else if (!cards.length) {
    return;
  }

  let activeStatus = 'all';
  let activeLanguage = 'all';
  let activeGroup = 'all';

  const syncSegmentedButtons = (buttons: HTMLButtonElement[], attr: string, activeValue: string) => {
    buttons.forEach((btn) => {
      const selected = btn.getAttribute(attr) === activeValue;
      btn.setAttribute('aria-pressed', String(selected));
      btn.classList.toggle('bg-[var(--accent-soft)]', selected);
      btn.classList.toggle('text-[var(--accent)]', selected);
      btn.classList.toggle('ring-1', selected);
      btn.classList.toggle('ring-[var(--accent)]/30', selected);
      btn.classList.toggle('text-[var(--ink-muted)]', !selected);
      btn.classList.toggle('hover:text-[var(--ink)]', !selected);
    });
  };

  const applyFilters = () => {
    let visibleTotal = 0;
    let visibleSections = 0;
    const hasItemFilters = activeStatus !== 'all' || activeLanguage !== 'all';
    const hasAnyFilter = hasItemFilters || activeGroup !== 'all';

    sections.forEach((section) => {
      const sectionKey = section.getAttribute(config.sectionAttr);
      const sectionCards = Array.from(section.querySelectorAll<HTMLElement>(config.cardSelector));
      const matchesGroup = activeGroup === 'all' || sectionKey === activeGroup;
      let sectionVisible = 0;

      sectionCards.forEach((card) => {
        const matchesStatus = activeStatus === 'all' || card.getAttribute('data-status') === activeStatus;
        const matchesLanguage =
          activeLanguage === 'all' || card.getAttribute('data-language') === activeLanguage;

        const show = matchesStatus && matchesGroup && matchesLanguage;
        card.classList.toggle('hidden', !show);
        if (show) {
          sectionVisible += 1;
          visibleTotal += 1;
        }
      });

      const showSection =
        sectionVisible > 0 || (sectionCards.length === 0 && matchesGroup && !hasItemFilters);
      section.classList.toggle('hidden', !showSection);
      if (showSection) {
        visibleSections += 1;
      }
      const countEl = section.querySelector(config.sectionCountSelector);
      if (countEl) countEl.textContent = String(sectionVisible);
    });

    if (visibleCountEl) {
      visibleCountEl.textContent = String(visibleTotal);
    }
    if (resetButton) {
      resetButton.classList.toggle('hidden', !hasAnyFilter);
    }
    if (emptyState) {
      emptyState.classList.toggle('hidden', visibleSections > 0);
    }
    syncSegmentedButtons(statusButtons, 'data-status-filter', activeStatus);
    syncSegmentedButtons(languageButtons, 'data-language-filter', activeLanguage);
  };

  const resetFilters = () => {
    activeStatus = 'all';
    activeLanguage = 'all';
    activeGroup = 'all';
    if (groupSelect instanceof HTMLSelectElement) {
      groupSelect.value = 'all';
    }
    applyFilters();
  };

  statusButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStatus = btn.getAttribute('data-status-filter') || 'all';
      applyFilters();
    });
  });

  languageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLanguage = btn.getAttribute('data-language-filter') || 'all';
      applyFilters();
    });
  });

  if (groupSelect instanceof HTMLSelectElement) {
    groupSelect.addEventListener('change', () => {
      activeGroup = groupSelect.value || 'all';
      applyFilters();
    });
  }

  resetButton?.addEventListener('click', resetFilters);
  emptyResetButton?.addEventListener('click', resetFilters);
}
