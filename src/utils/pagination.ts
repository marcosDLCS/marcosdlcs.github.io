export const PAGE_SIZE_OPTIONS = [10, 25, 'all'] as const;
export type PageSize = (typeof PAGE_SIZE_OPTIONS)[number];
export const DEFAULT_PAGE_SIZE: PageSize = 10;

export interface PaginationState {
  pageSize: PageSize;
  currentPage: number;
  totalItems: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  rangeStart: number;
  rangeEnd: number;
}

export type PaginationItem = number | 'ellipsis';

export function parsePageSize(raw?: string | null): PageSize {
  const normalized = raw?.trim().toLowerCase() ?? '';
  if (normalized === '10') return 10;
  if (normalized === '25') return 25;
  if (normalized === 'all') return 'all';
  return DEFAULT_PAGE_SIZE;
}

export function parsePageNumber(raw?: string | null): number {
  const normalized = raw?.trim() ?? '';
  if (!/^\d+$/.test(normalized)) return 1;
  const parsed = Number.parseInt(normalized, 10);
  return parsed >= 1 ? parsed : 1;
}

export function computePagination(
  totalItems: number,
  pageSize: PageSize,
  requestedPage: number,
): PaginationState {
  const safeTotal = Math.max(0, Math.floor(totalItems));

  if (safeTotal === 0) {
    return {
      pageSize,
      currentPage: 1,
      totalItems: 0,
      totalPages: 1,
      startIndex: 0,
      endIndex: 0,
      rangeStart: 0,
      rangeEnd: 0,
    };
  }

  if (pageSize === 'all') {
    return {
      pageSize,
      currentPage: 1,
      totalItems: safeTotal,
      totalPages: 1,
      startIndex: 0,
      endIndex: safeTotal,
      rangeStart: 1,
      rangeEnd: safeTotal,
    };
  }

  const totalPages = Math.max(1, Math.ceil(safeTotal / pageSize));
  const currentPage = Math.min(Math.max(1, Math.floor(requestedPage) || 1), totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, safeTotal);

  return {
    pageSize,
    currentPage,
    totalItems: safeTotal,
    totalPages,
    startIndex,
    endIndex,
    rangeStart: startIndex + 1,
    rangeEnd: endIndex,
  };
}

export function getPaginationItems(currentPage: number, totalPages: number): PaginationItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, 'ellipsis', totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      'ellipsis',
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [1, 'ellipsis', currentPage - 1, currentPage, currentPage + 1, 'ellipsis', totalPages];
}

export function formatRange(rangeStart: number, rangeEnd: number): string {
  if (rangeStart === 0) return '0';
  if (rangeStart === rangeEnd) return String(rangeStart);
  return `${rangeStart}–${rangeEnd}`;
}

export function buildPaginationSearch(
  pageSize: PageSize,
  currentPage: number,
  existingSearch = '',
): string {
  const params = new URLSearchParams(existingSearch);

  if (pageSize === DEFAULT_PAGE_SIZE) {
    params.delete('size');
  } else {
    params.set('size', String(pageSize));
  }

  if (pageSize === 'all' || currentPage <= 1) {
    params.delete('page');
  } else {
    params.set('page', String(currentPage));
  }

  const query = params.toString();
  return query ? `?${query}` : '';
}
