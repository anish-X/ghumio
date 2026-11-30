import { describe, expect, it } from 'vitest';
import { calculateNights, validateStayDates } from './hotel';

describe('calculateNights', () => {
  it('calculates exact nights within the same month', () => {
    expect(calculateNights('2026-11-10', '2026-11-13')).toBe(3);
    expect(calculateNights('2026-11-10', '2026-11-11')).toBe(1);
  });

  it('handles month and year boundaries accurately', () => {
    expect(calculateNights('2026-11-29', '2026-12-02')).toBe(3);
    expect(calculateNights('2026-12-30', '2027-01-03')).toBe(4);
  });

  it('enforces a minimum of 1 night when checkout is same day or before checkin', () => {
    expect(calculateNights('2026-11-10', '2026-11-10')).toBe(1);
    expect(calculateNights('2026-11-15', '2026-11-10')).toBe(1);
  });

  it('returns 1 for malformed or impossible calendar dates', () => {
    expect(calculateNights('', '2026-11-12')).toBe(1);
    expect(calculateNights('2026-02-30', '2026-03-02')).toBe(1);
  });
});

describe('validateStayDates', () => {
  it('marks valid multi-night ranges as valid', () => {
    expect(validateStayDates('2026-11-10', '2026-11-15')).toEqual({
      valid: true,
      nights: 5,
    });
  });

  it('rejects same-day or reversed ranges while returning minimum 1 night', () => {
    const sameDay = validateStayDates('2026-11-10', '2026-11-10');
    expect(sameDay.valid).toBe(false);
    expect(sameDay.nights).toBe(1);
    expect(sameDay.error).toBeTruthy();

    const reversed = validateStayDates('2026-11-12', '2026-11-10');
    expect(reversed.valid).toBe(false);
    expect(reversed.nights).toBe(1);
  });

  it('rejects invalid date formats', () => {
    const invalid = validateStayDates('invalid', '2026-11-12');
    expect(invalid.valid).toBe(false);
    expect(invalid.nights).toBe(1);
  });
});
