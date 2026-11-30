/** Pure date and stay-duration helpers for hotel bookings (framework-agnostic). */

const MS_PER_DAY = 86_400_000;

function parseIsoDateUtc(dateStr: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return null;
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  const utcMs = Date.UTC(y, m - 1, d);
  const check = new Date(utcMs);
  if (
    check.getUTCFullYear() !== y ||
    check.getUTCMonth() !== m - 1 ||
    check.getUTCDate() !== d
  ) {
    return null;
  }
  return utcMs;
}

export interface StayDateValidation {
  valid: boolean;
  nights: number;
  error?: string;
}

/**
 * Computes the number of hotel nights between ISO dates, enforcing a minimum of 1 night.
 */
export function calculateNights(checkIn: string, checkOut: string): number {
  const start = parseIsoDateUtc(checkIn);
  const end = parseIsoDateUtc(checkOut);
  if (start === null || end === null) {
    return 1;
  }
  const diffDays = Math.round((end - start) / MS_PER_DAY);
  return Math.max(1, diffDays);
}

/**
 * Validates that both dates are valid calendar dates and check-out is strictly after check-in.
 */
export function validateStayDates(checkIn: string, checkOut: string): StayDateValidation {
  const start = parseIsoDateUtc(checkIn);
  const end = parseIsoDateUtc(checkOut);

  if (start === null || end === null) {
    return { valid: false, nights: 1, error: 'Please select valid check-in and check-out dates.' };
  }

  const diffDays = Math.round((end - start) / MS_PER_DAY);
  if (diffDays < 1) {
    return {
      valid: false,
      nights: 1,
      error: 'Check-out date must be at least 1 day after check-in.',
    };
  }

  return { valid: true, nights: diffDays };
}
