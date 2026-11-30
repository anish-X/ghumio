import { describe, expect, it } from 'vitest';
import { TOURS_DATA, HOTELS_DATA, BUSES_DATA, ACTIVITIES_DATA } from '../data/mockData';
import {
  DEFAULT_MAX_PRICE,
  SearchFilterState,
  filterAndSortActivities,
  filterAndSortBuses,
  filterAndSortHotels,
  filterAndSortTours,
} from './filters';

const baseState = (category: SearchFilterState['category']): SearchFilterState => ({
  category,
  query: '',
  destination: '',
  maxPrice: DEFAULT_MAX_PRICE,
  difficulty: 'All',
  propertyType: 'All',
  busType: 'All',
  activityCategory: 'All',
  minRating: 0,
  sortBy: 'recommended',
});

describe('domain search filters', () => {
  it('filters tours by difficulty and sorts by ascending price', () => {
    const res = filterAndSortTours(TOURS_DATA, {
      ...baseState('tours'),
      difficulty: 'Moderate',
      sortBy: 'price-asc',
    });
    expect(res.length).toBeGreaterThan(0);
    expect(res.every((t) => t.difficulty === 'Moderate')).toBe(true);
    for (let i = 1; i < res.length; i++) {
      expect(res[i].priceNPR).toBeGreaterThanOrEqual(res[i - 1].priceNPR);
    }
  });

  it('filters hotels by property type and min rating', () => {
    const res = filterAndSortHotels(HOTELS_DATA, {
      ...baseState('hotels'),
      propertyType: 'Heritage Stay',
      minRating: 4.8,
    });
    expect(res.length).toBeGreaterThan(0);
    expect(res.every((h) => h.propertyType === 'Heritage Stay' && h.rating >= 4.8)).toBe(true);
  });

  it('filters buses by coach class', () => {
    const res = filterAndSortBuses(BUSES_DATA, {
      ...baseState('bus'),
      busType: 'Sofa',
    });
    expect(res.length).toBeGreaterThan(0);
    expect(res.every((b) => b.busType.includes('Sofa'))).toBe(true);
  });

  it('filters activities by genre and maxPrice', () => {
    const res = filterAndSortActivities(ACTIVITIES_DATA, {
      ...baseState('activities'),
      activityCategory: 'Paragliding',
      maxPrice: 12000,
    });
    expect(res.length).toBeGreaterThan(0);
    expect(res.every((a) => a.category === 'Paragliding' && a.priceNPR <= 12000)).toBe(true);
  });
});
