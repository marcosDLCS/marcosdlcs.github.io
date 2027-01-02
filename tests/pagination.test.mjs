import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  buildPaginationSearch,
  computePagination,
  formatRange,
  getPaginationItems,
  parsePageNumber,
  parsePageSize,
} from '../src/utils/pagination.ts';

describe('Blog pagination helpers', () => {
  it('exposes expected page size options and default', () => {
    assert.deepEqual(PAGE_SIZE_OPTIONS, [10, 25, 'all']);
    assert.equal(DEFAULT_PAGE_SIZE, 10);
  });

  it('parses page sizes safely with default fallback to 10', () => {
    assert.equal(parsePageSize('10'), 10);
    assert.equal(parsePageSize('25'), 25);
    assert.equal(parsePageSize('all'), 'all');
    assert.equal(parsePageSize('  ALL  '), 'all');
    assert.equal(parsePageSize(' 25 '), 25);
    assert.equal(parsePageSize('5'), 10);
    assert.equal(parsePageSize('100'), 10);
    assert.equal(parsePageSize('invalid'), 10);
    assert.equal(parsePageSize(''), 10);
    assert.equal(parsePageSize(null), 10);
    assert.equal(parsePageSize(undefined), 10);
  });

  it('parses positive integer page numbers with fallback to 1', () => {
    assert.equal(parsePageNumber('1'), 1);
    assert.equal(parsePageNumber('2'), 2);
    assert.equal(parsePageNumber(' 12 '), 12);
    assert.equal(parsePageNumber('0'), 1);
    assert.equal(parsePageNumber('-3'), 1);
    assert.equal(parsePageNumber('2.5'), 1);
    assert.equal(parsePageNumber('abc'), 1);
    assert.equal(parsePageNumber(''), 1);
    assert.equal(parsePageNumber(null), 1);
    assert.equal(parsePageNumber(undefined), 1);
  });

  it('computes pagination windows and clamps out-of-range pages', () => {
    assert.deepEqual(computePagination(0, 10, 2), {
      pageSize: 10,
      currentPage: 1,
      totalItems: 0,
      totalPages: 1,
      startIndex: 0,
      endIndex: 0,
      rangeStart: 0,
      rangeEnd: 0,
    });

    assert.deepEqual(computePagination(15, 10, 1), {
      pageSize: 10,
      currentPage: 1,
      totalItems: 15,
      totalPages: 2,
      startIndex: 0,
      endIndex: 10,
      rangeStart: 1,
      rangeEnd: 10,
    });

    assert.deepEqual(computePagination(15, 10, 2), {
      pageSize: 10,
      currentPage: 2,
      totalItems: 15,
      totalPages: 2,
      startIndex: 10,
      endIndex: 15,
      rangeStart: 11,
      rangeEnd: 15,
    });

    assert.deepEqual(computePagination(15, 10, 99), {
      pageSize: 10,
      currentPage: 2,
      totalItems: 15,
      totalPages: 2,
      startIndex: 10,
      endIndex: 15,
      rangeStart: 11,
      rangeEnd: 15,
    });

    assert.deepEqual(computePagination(15, 25, 2), {
      pageSize: 25,
      currentPage: 1,
      totalItems: 15,
      totalPages: 1,
      startIndex: 0,
      endIndex: 15,
      rangeStart: 1,
      rangeEnd: 15,
    });

    assert.deepEqual(computePagination(15, 'all', 3), {
      pageSize: 'all',
      currentPage: 1,
      totalItems: 15,
      totalPages: 1,
      startIndex: 0,
      endIndex: 15,
      rangeStart: 1,
      rangeEnd: 15,
    });

    assert.deepEqual(computePagination(60, 25, 3), {
      pageSize: 25,
      currentPage: 3,
      totalItems: 60,
      totalPages: 3,
      startIndex: 50,
      endIndex: 60,
      rangeStart: 51,
      rangeEnd: 60,
    });
  });

  it('builds compact pagination item sequences with ellipses for large page counts', () => {
    assert.deepEqual(getPaginationItems(1, 1), [1]);
    assert.deepEqual(getPaginationItems(1, 2), [1, 2]);
    assert.deepEqual(getPaginationItems(4, 7), [1, 2, 3, 4, 5, 6, 7]);
    assert.deepEqual(getPaginationItems(1, 10), [1, 2, 3, 4, 5, 'ellipsis', 10]);
    assert.deepEqual(getPaginationItems(4, 10), [1, 2, 3, 4, 5, 'ellipsis', 10]);
    assert.deepEqual(getPaginationItems(5, 10), [1, 'ellipsis', 4, 5, 6, 'ellipsis', 10]);
    assert.deepEqual(getPaginationItems(8, 15), [1, 'ellipsis', 7, 8, 9, 'ellipsis', 15]);
    assert.deepEqual(getPaginationItems(12, 15), [1, 'ellipsis', 11, 12, 13, 14, 15]);
    assert.deepEqual(getPaginationItems(15, 15), [1, 'ellipsis', 11, 12, 13, 14, 15]);
  });

  it('formats visible ranges cleanly', () => {
    assert.equal(formatRange(0, 0), '0');
    assert.equal(formatRange(1, 1), '1');
    assert.equal(formatRange(1, 10), '1–10');
    assert.equal(formatRange(11, 15), '11–15');
  });

  it('builds minimal query strings while preserving unrelated params', () => {
    assert.equal(buildPaginationSearch(10, 1, ''), '');
    assert.equal(buildPaginationSearch(10, 2, ''), '?page=2');
    assert.equal(buildPaginationSearch(25, 1, ''), '?size=25');
    assert.equal(buildPaginationSearch(25, 3, ''), '?size=25&page=3');
    assert.equal(buildPaginationSearch('all', 4, '?size=10&page=4'), '?size=all');
    assert.equal(buildPaginationSearch(10, 1, '?season=summer&size=25&page=2'), '?season=summer');
    assert.equal(buildPaginationSearch(25, 2, '?season=christmas'), '?season=christmas&size=25&page=2');
  });
});
