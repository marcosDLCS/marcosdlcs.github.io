import {
  DEFAULT_PAGE_SIZE,
  buildPaginationSearch,
  computePagination,
  formatRange,
  getPaginationItems,
  parsePageNumber,
  parsePageSize,
  type PageSize,
} from '../utils/pagination';

const ACTIVE_SIZE_CLASSES = [
  'bg-[var(--accent-soft)]',
  'text-[var(--accent)]',
  'ring-1',
  'ring-[var(--accent)]/30',
];
const INACTIVE_SIZE_CLASSES = ['text-[var(--ink-muted)]', 'hover:text-[var(--ink)]'];

const PAGE_BTN_BASE_CLASS =
  'min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] cursor-pointer rounded-md px-2.5 font-mono text-xs tabular-nums transition-colors';
const PAGE_BTN_ACTIVE_CLASS =
  'bg-[var(--accent-soft)] font-semibold text-[var(--accent)] ring-1 ring-[var(--accent)]/30';
const PAGE_BTN_INACTIVE_CLASS =
  'border border-[var(--border)] bg-[var(--surface-elevated)] font-medium text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]';
const ELLIPSIS_CLASS = 'px-1.5 font-mono text-xs text-[var(--ink-muted)]';

function syncSizeButtons(buttons: HTMLButtonElement[], activeSize: PageSize): void {
  const activeKey = String(activeSize);
  for (const btn of buttons) {
    const selected = btn.getAttribute('data-page-size') === activeKey;
    btn.setAttribute('aria-pressed', String(selected));
    for (const cls of ACTIVE_SIZE_CLASSES) {
      btn.classList.toggle(cls, selected);
    }
    for (const cls of INACTIVE_SIZE_CLASSES) {
      btn.classList.toggle(cls, !selected);
    }
  }
}

/**
 * Initializes progressive client-side pagination and entries-per-page selection
 * on the blog index page while keeping URL query params in sync.
 */
export function initBlogPagination(): void {
  const root = document.querySelector<HTMLElement>('[data-blog-pagination-root]');
  if (!root || root.dataset.bound === 'true') return;
  root.dataset.bound = 'true';

  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-post-item]'));
  const sizeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-page-size]'));
  const rangeEl = root.querySelector<HTMLElement>('[data-pagination-range]');
  const navEl = root.querySelector<HTMLElement>('[data-blog-pagination]');
  const summaryEl = root.querySelector<HTMLElement>('[data-pagination-summary]');
  const prevBtn = root.querySelector<HTMLButtonElement>('[data-page-prev]');
  const nextBtn = root.querySelector<HTMLButtonElement>('[data-page-next]');
  const numbersEl = root.querySelector<HTMLElement>('[data-page-numbers]');
  const scrollAnchor = root.querySelector<HTMLElement>('[data-blog-controls]') ?? root;

  const labelPageOf = root.dataset.labelPageOf || 'Page {current} of {total}';
  const labelGoToPage = root.dataset.labelGoToPage || 'Go to page {page}';

  let currentSize: PageSize = DEFAULT_PAGE_SIZE;
  let currentPage = 1;
  let currentTotalPages = computePagination(items.length, DEFAULT_PAGE_SIZE, 1).totalPages;

  const buildPageNodes = (activePage: number, totalPages: number): HTMLElement[] => {
    const tokens = getPaginationItems(activePage, totalPages);
    return tokens.map((token) => {
      if (token === 'ellipsis') {
        const span = document.createElement('span');
        span.setAttribute('aria-hidden', 'true');
        span.className = ELLIPSIS_CLASS;
        span.textContent = '…';
        return span;
      }

      const btn = document.createElement('button');
      const isCurrent = token === activePage;
      btn.type = 'button';
      btn.setAttribute('data-page-number', String(token));
      btn.setAttribute('aria-label', labelGoToPage.replace('{page}', String(token)));
      if (isCurrent) {
        btn.setAttribute('aria-current', 'page');
      }
      btn.className = `${PAGE_BTN_BASE_CLASS} ${
        isCurrent ? PAGE_BTN_ACTIVE_CLASS : PAGE_BTN_INACTIVE_CLASS
      }`;
      btn.textContent = String(token);
      return btn;
    });
  };

  const scrollToListStart = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollAnchor.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const render = (
    pageSize: PageSize,
    requestedPage: number,
    options: { updateHistory: 'none' | 'push' | 'replace'; scrollToTop: boolean },
  ) => {
    const state = computePagination(items.length, pageSize, requestedPage);
    currentSize = state.pageSize;
    currentPage = state.currentPage;
    currentTotalPages = state.totalPages;

    items.forEach((item, index) => {
      const hidden = index < state.startIndex || index >= state.endIndex;
      item.classList.toggle('hidden', hidden);
    });

    if (rangeEl) {
      rangeEl.textContent = formatRange(state.rangeStart, state.rangeEnd);
    }

    syncSizeButtons(sizeButtons, state.pageSize);

    if (navEl) {
      navEl.classList.toggle('hidden', state.totalPages <= 1);
    }

    if (summaryEl) {
      summaryEl.textContent = labelPageOf
        .replace('{current}', String(state.currentPage))
        .replace('{total}', String(state.totalPages));
    }

    if (prevBtn) {
      prevBtn.disabled = state.currentPage <= 1;
    }

    if (nextBtn) {
      nextBtn.disabled = state.currentPage >= state.totalPages;
    }

    if (numbersEl) {
      numbersEl.replaceChildren(...buildPageNodes(state.currentPage, state.totalPages));
    }

    if (options.updateHistory !== 'none') {
      const nextSearch = buildPaginationSearch(
        state.pageSize,
        state.currentPage,
        window.location.search,
      );
      if (nextSearch !== window.location.search) {
        const nextUrl = `${window.location.pathname}${nextSearch}${window.location.hash}`;
        if (options.updateHistory === 'push') {
          history.pushState(null, '', nextUrl);
        } else {
          history.replaceState(null, '', nextUrl);
        }
      }
    }

    if (options.scrollToTop) {
      scrollToListStart();
    }
  };

  sizeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextSize = parsePageSize(btn.getAttribute('data-page-size'));
      if (nextSize === currentSize) return;
      render(nextSize, 1, { updateHistory: 'push', scrollToTop: false });
    });
  });

  prevBtn?.addEventListener('click', () => {
    if (currentPage <= 1) return;
    render(currentSize, currentPage - 1, { updateHistory: 'push', scrollToTop: true });
  });

  nextBtn?.addEventListener('click', () => {
    if (currentPage >= currentTotalPages) return;
    render(currentSize, currentPage + 1, { updateHistory: 'push', scrollToTop: true });
  });

  numbersEl?.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const btn = target.closest<HTMLButtonElement>('[data-page-number]');
    if (!btn) return;
    const nextPage = parsePageNumber(btn.getAttribute('data-page-number'));
    if (nextPage === currentPage) return;
    render(currentSize, nextPage, { updateHistory: 'push', scrollToTop: true });
  });

  window.addEventListener('popstate', () => {
    const params = new URLSearchParams(window.location.search);
    const nextSize = parsePageSize(params.get('size'));
    const nextPage = parsePageNumber(params.get('page'));
    render(nextSize, nextPage, { updateHistory: 'none', scrollToTop: false });
  });

  const params = new URLSearchParams(window.location.search);
  const initialSize = parsePageSize(params.get('size'));
  const initialPage = parsePageNumber(params.get('page'));

  if (
    initialSize !== DEFAULT_PAGE_SIZE ||
    initialPage !== 1 ||
    params.has('size') ||
    params.has('page')
  ) {
    render(initialSize, initialPage, { updateHistory: 'replace', scrollToTop: false });
  }
}
