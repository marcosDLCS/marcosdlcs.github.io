export type Season = 'christmas' | 'summer' | 'none';

/**
 * Returns the active calendar season for a given local Date:
 * - 'christmas': December 1 through January 6 (inclusive)
 * - 'summer': July 1 through August 31 (inclusive)
 * - 'none': all other dates
 */
export function getSeasonForDate(date: Date): Season {
  const month = date.getMonth(); // 0 = Jan, 6 = Jul, 7 = Aug, 11 = Dec
  const day = date.getDate();

  if ((month === 11 && day >= 1) || (month === 0 && day <= 6)) {
    return 'christmas';
  }

  if (month === 6 || month === 7) {
    return 'summer';
  }

  return 'none';
}

const VALID_OVERRIDES = new Set<string>(['christmas', 'summer', 'none']);

/**
 * Resolves the effective season from a calendar date, optional `?season=` query
 * parameter (`christmas` | `summer` | `off` | `none` | `auto`), and optional
 * previously stored session override.
 */
export function resolveSeason(
  date: Date,
  querySeason?: string | null,
  storedOverride?: string | null,
): { season: Season; nextStoredOverride: string | null } {
  const normalizedQuery = querySeason?.trim().toLowerCase() ?? '';

  if (normalizedQuery === 'auto') {
    return {
      season: getSeasonForDate(date),
      nextStoredOverride: null,
    };
  }

  if (normalizedQuery === 'off' || normalizedQuery === 'none') {
    return {
      season: 'none',
      nextStoredOverride: 'none',
    };
  }

  if (normalizedQuery === 'christmas' || normalizedQuery === 'summer') {
    return {
      season: normalizedQuery,
      nextStoredOverride: normalizedQuery,
    };
  }

  const normalizedStored = storedOverride?.trim().toLowerCase() ?? '';
  if (VALID_OVERRIDES.has(normalizedStored)) {
    return {
      season: normalizedStored as Season,
      nextStoredOverride: normalizedStored,
    };
  }

  return {
    season: getSeasonForDate(date),
    nextStoredOverride: null,
  };
}
