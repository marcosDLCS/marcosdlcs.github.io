import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getSeasonForDate, resolveSeason } from '../src/utils/season.ts';

function localDate(year, monthIndex, day) {
  return new Date(year, monthIndex, day, 12, 0, 0);
}

describe('Seasonal calendar boundaries and overrides', () => {
  it('activates Christmas mode from Dec 1 through Jan 6 inclusive', () => {
    assert.equal(getSeasonForDate(localDate(2026, 10, 30)), 'none'); // Nov 30
    assert.equal(getSeasonForDate(localDate(2026, 11, 1)), 'christmas'); // Dec 1
    assert.equal(getSeasonForDate(localDate(2026, 11, 25)), 'christmas'); // Dec 25
    assert.equal(getSeasonForDate(localDate(2026, 11, 31)), 'christmas'); // Dec 31
    assert.equal(getSeasonForDate(localDate(2027, 0, 1)), 'christmas'); // Jan 1
    assert.equal(getSeasonForDate(localDate(2027, 0, 6)), 'christmas'); // Jan 6
    assert.equal(getSeasonForDate(localDate(2027, 0, 7)), 'none'); // Jan 7
  });

  it('activates Summer mode throughout July and August inclusive', () => {
    assert.equal(getSeasonForDate(localDate(2026, 5, 30)), 'none'); // Jun 30
    assert.equal(getSeasonForDate(localDate(2026, 6, 1)), 'summer'); // Jul 1
    assert.equal(getSeasonForDate(localDate(2026, 6, 20)), 'summer'); // Jul 20
    assert.equal(getSeasonForDate(localDate(2026, 7, 31)), 'summer'); // Aug 31
    assert.equal(getSeasonForDate(localDate(2026, 8, 1)), 'none'); // Sep 1
  });

  it('supports ?season= query overrides and auto reset', () => {
    const springDay = localDate(2026, 3, 15);
    const xmasDay = localDate(2026, 11, 13);

    assert.deepEqual(resolveSeason(springDay, 'christmas', null), {
      season: 'christmas',
      nextStoredOverride: 'christmas',
    });

    assert.deepEqual(resolveSeason(xmasDay, 'summer', null), {
      season: 'summer',
      nextStoredOverride: 'summer',
    });

    assert.deepEqual(resolveSeason(xmasDay, 'off', null), {
      season: 'none',
      nextStoredOverride: 'none',
    });

    assert.deepEqual(resolveSeason(xmasDay, 'none', null), {
      season: 'none',
      nextStoredOverride: 'none',
    });

    assert.deepEqual(resolveSeason(xmasDay, 'auto', 'summer'), {
      season: 'christmas',
      nextStoredOverride: null,
    });

    assert.deepEqual(resolveSeason(springDay, null, 'summer'), {
      season: 'summer',
      nextStoredOverride: 'summer',
    });
  });
});
