export interface PagefindResultData {
  url?: string;
  excerpt?: string;
  meta?: {
    title?: string;
  };
}

export interface PagefindSearchResult {
  data: () => Promise<PagefindResultData>;
}

export interface PagefindModule {
  init?: () => Promise<void>;
  search: (query: string) => Promise<{ results: PagefindSearchResult[] }>;
}

export interface SearchMessages {
  minChars: string;
  noResults: string;
  resultsOne: string;
  resultsMany: string;
  buildHint: string;
}

export interface SearchRenderConfig {
  limit: number;
  messageClassName: string;
  linkClassName: string;
  titleTag: 'div' | 'h2';
  titleClassName: string;
  excerptClassName: string;
  activeClasses?: string[];
  inactiveClasses?: string[];
  autoSelectFirst?: boolean;
}

export interface PagefindSearchOptions {
  input: HTMLInputElement;
  resultsBox: HTMLElement;
  statusEl?: HTMLElement | null;
  messages: SearchMessages;
  render: SearchRenderConfig;
  debounceMs?: number;
}

let pagefindPromise: Promise<PagefindModule> | null = null;

/**
 * Lazily imports and initializes the Pagefind runtime once per page load.
 */
export function loadPagefind(): Promise<PagefindModule> {
  if (!pagefindPromise) {
    pagefindPromise = (async () => {
      const pagefindUrl = '/pagefind/pagefind.js';
      const pf = (await import(/* @vite-ignore */ pagefindUrl)) as PagefindModule;
      if (typeof pf.init === 'function') {
        await pf.init();
      }
      return pf;
    })();
  }
  return pagefindPromise;
}

/**
 * Validates search result URLs to allow only safe http(s) or relative links.
 */
export function sanitizeUrl(rawUrl: unknown): string {
  if (typeof rawUrl !== 'string') return '#';
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('//')) return '#';
  try {
    const parsed = new URL(trimmed, window.location.origin);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '#';
    return parsed.origin === window.location.origin
      ? `${parsed.pathname}${parsed.search}${parsed.hash}`
      : parsed.href;
  } catch {
    return '#';
  }
}

/**
 * Parses a Pagefind HTML excerpt safely, preserving only text and <mark> tags.
 */
export function appendSafeExcerpt(container: HTMLElement, rawExcerpt: unknown): void {
  if (typeof rawExcerpt !== 'string' || !rawExcerpt) return;
  const doc = new DOMParser().parseFromString(rawExcerpt, 'text/html');
  const walk = (nodes: Node[], target: HTMLElement) => {
    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        target.appendChild(document.createTextNode(node.textContent || ''));
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as Element;
        if (element.tagName === 'MARK') {
          const mark = document.createElement('mark');
          mark.textContent = element.textContent || '';
          target.appendChild(mark);
        } else {
          walk(Array.from(element.childNodes), target);
        }
      }
    });
  };
  walk(Array.from(doc.body.childNodes), container);
}

/**
 * Wires debounced Pagefind queries, safe DOM rendering, and keyboard navigation.
 */
export function createPagefindSearchController({
  input,
  resultsBox,
  statusEl,
  messages,
  render,
  debounceMs = 160,
}: PagefindSearchOptions): { runQuery: (query: string) => Promise<void> } {
  let debounceTimer: ReturnType<typeof setTimeout> | null = null;
  let selectedIndex = -1;
  let requestSeq = 0;

  const setStatus = (msg: string) => {
    if (statusEl) statusEl.textContent = msg;
  };

  const setMessage = (msg: string) => {
    const p = document.createElement('p');
    p.className = render.messageClassName;
    p.textContent = msg;
    resultsBox.replaceChildren(p);
    selectedIndex = -1;
  };

  const updateSelection = () => {
    const items = Array.from(resultsBox.querySelectorAll<HTMLAnchorElement>('[data-search-result]'));
    items.forEach((el, index) => {
      const active = index === selectedIndex;
      render.activeClasses?.forEach((cls) => el.classList.toggle(cls, active));
      render.inactiveClasses?.forEach((cls) => el.classList.toggle(cls, !active));
    });
  };

  const runQuery = async (query: string): Promise<void> => {
    const currentSeq = ++requestSeq;
    const trimmed = query.trim();

    if (trimmed.length < 2) {
      setMessage(messages.minChars);
      setStatus('');
      return;
    }

    try {
      const pf = await loadPagefind();
      const search = await pf.search(trimmed);
      if (currentSeq !== requestSeq) return;

      if (!search.results.length) {
        const noResultsMsg = messages.noResults.replace('{query}', trimmed);
        setMessage(noResultsMsg);
        setStatus(noResultsMsg);
        return;
      }

      const top = await Promise.all(search.results.slice(0, render.limit).map((r) => r.data()));
      if (currentSeq !== requestSeq) return;

      const fragment = document.createDocumentFragment();
      top.forEach((item) => {
        const link = document.createElement('a');
        link.href = sanitizeUrl(item.url);
        link.setAttribute('data-search-result', '');
        link.className = render.linkClassName;

        const titleEl = document.createElement(render.titleTag);
        titleEl.className = render.titleClassName;
        titleEl.textContent = item.meta?.title || item.url || '';

        const excerptEl = document.createElement('p');
        excerptEl.className = render.excerptClassName;
        appendSafeExcerpt(excerptEl, item.excerpt || '');

        link.appendChild(titleEl);
        link.appendChild(excerptEl);
        fragment.appendChild(link);
      });

      resultsBox.replaceChildren(fragment);
      setStatus(
        search.results.length === 1
          ? messages.resultsOne
          : messages.resultsMany.replace('{count}', String(search.results.length)),
      );
      selectedIndex = render.autoSelectFirst ? 0 : -1;
      updateSelection();
    } catch {
      if (currentSeq !== requestSeq) return;
      setMessage(messages.buildHint);
      setStatus(messages.buildHint);
    }
  };

  input.addEventListener('input', () => {
    if (debounceTimer !== null) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      void runQuery(input.value);
    }, debounceMs);
  });

  input.addEventListener('keydown', (e) => {
    const items = Array.from(resultsBox.querySelectorAll<HTMLAnchorElement>('[data-search-result]'));
    if (e.key === 'ArrowDown' && items.length) {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % items.length;
      updateSelection();
    } else if (e.key === 'ArrowUp' && items.length) {
      e.preventDefault();
      selectedIndex = selectedIndex <= 0 ? items.length - 1 : selectedIndex - 1;
      updateSelection();
    } else if (e.key === 'Enter' && selectedIndex >= 0 && items[selectedIndex]) {
      e.preventDefault();
      items[selectedIndex].click();
    }
  });

  return { runQuery };
}
