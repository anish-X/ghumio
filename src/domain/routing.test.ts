import { describe, expect, it } from 'vitest';
import {
  appViewToPath,
  buildSearchPath,
  buildSearchQueryParams,
  isValidServiceCategory,
  parseSearchQueryParams,
} from './routing';

describe('routing domain helpers', () => {
  it('validates service categories strictly', () => {
    expect(isValidServiceCategory('tours')).toBe(true);
    expect(isValidServiceCategory('hotels')).toBe(true);
    expect(isValidServiceCategory('bus')).toBe(true);
    expect(isValidServiceCategory('activities')).toBe(true);
    expect(isValidServiceCategory('flights')).toBe(false);
    expect(isValidServiceCategory(undefined)).toBe(false);
  });

  it('parses and serializes search query parameters cleanly', () => {
    const params = new URLSearchParams('q=Annapurna&dest=Pokhara&maxPrice=45000&diff=Moderate&minRating=4.5&sort=price-asc');
    const parsed = parseSearchQueryParams(params);
    expect(parsed).toEqual({
      query: 'Annapurna',
      destination: 'Pokhara',
      maxPrice: 45000,
      difficulty: 'Moderate',
      propertyType: 'All',
      busType: 'All',
      activityCategory: 'All',
      minRating: 4.5,
      sortBy: 'price-asc',
      date: '',
    });

    const rebuilt = buildSearchQueryParams(parsed);
    expect(rebuilt.get('q')).toBe('Annapurna');
    expect(rebuilt.get('maxPrice')).toBe('45000');
    expect(rebuilt.get('propType')).toBeNull();
  });

  it('falls back safely on out-of-bounds query parameters', () => {
    const params = new URLSearchParams('maxPrice=notanumber&minRating=99&sort=hack');
    const parsed = parseSearchQueryParams(params);
    expect(parsed.maxPrice).toBe(150000);
    expect(parsed.minRating).toBe(0);
    expect(parsed.sortBy).toBe('recommended');
  });

  it('maps AppView values to canonical URLs', () => {
    expect(appViewToPath({ type: 'home' })).toBe('/');
    expect(buildSearchPath('bus', { destination: 'Pokhara', date: '2026-11-04' })).toBe(
      '/search/bus?dest=Pokhara&date=2026-11-04'
    );
    expect(appViewToPath({ type: 'tour-detail', id: 'tour-ebc-heli' })).toBe('/tours/tour-ebc-heli');
    expect(appViewToPath({ type: 'booking-success', bookingId: 'book-gh-1094' })).toBe(
      '/bookings/book-gh-1094/success'
    );
    expect(appViewToPath({ type: 'supplier-portal', tab: 'listings' })).toBe('/partner/listings');
    expect(appViewToPath({ type: 'admin-dashboard' })).toBe('/admin');
  });
});
