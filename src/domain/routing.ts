import { AppView, ServiceCategory } from '../types';

export type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'rating-desc';

export interface ParsedSearchParams {
  query: string;
  destination: string;
  maxPrice: number;
  difficulty: string;
  propertyType: string;
  busType: string;
  activityCategory: string;
  minRating: number;
  sortBy: SortOption;
  date: string;
}

const VALID_CATEGORIES: ReadonlySet<string> = new Set(['tours', 'hotels', 'bus', 'activities']);
const VALID_SORTS: ReadonlySet<string> = new Set(['recommended', 'price-asc', 'price-desc', 'rating-desc']);

export const DEFAULT_MAX_PRICE = 150000;

export function isValidServiceCategory(value: string | undefined): value is ServiceCategory {
  return Boolean(value && VALID_CATEGORIES.has(value));
}

export function parseSearchQueryParams(params: URLSearchParams): ParsedSearchParams {
  const rawMax = Number(params.get('maxPrice'));
  const maxPrice =
    Number.isFinite(rawMax) && rawMax >= 1000 && rawMax <= DEFAULT_MAX_PRICE
      ? rawMax
      : DEFAULT_MAX_PRICE;

  const rawMinRating = Number(params.get('minRating'));
  const minRating = Number.isFinite(rawMinRating) && rawMinRating >= 0 && rawMinRating <= 5 ? rawMinRating : 0;

  const rawSort = params.get('sort') || 'recommended';
  const sortBy: SortOption = VALID_SORTS.has(rawSort) ? (rawSort as SortOption) : 'recommended';

  return {
    query: params.get('q') || '',
    destination: params.get('dest') || '',
    maxPrice,
    difficulty: params.get('diff') || 'All',
    propertyType: params.get('propType') || 'All',
    busType: params.get('busType') || 'All',
    activityCategory: params.get('actCat') || 'All',
    minRating,
    sortBy,
    date: params.get('date') || '',
  };
}

export function buildSearchQueryParams(state: ParsedSearchParams): URLSearchParams {
  const next = new URLSearchParams();
  if (state.query.trim()) next.set('q', state.query.trim());
  if (state.destination && state.destination !== 'All Nepal') next.set('dest', state.destination);
  if (state.maxPrice < DEFAULT_MAX_PRICE) next.set('maxPrice', String(state.maxPrice));
  if (state.difficulty !== 'All') next.set('diff', state.difficulty);
  if (state.propertyType !== 'All') next.set('propType', state.propertyType);
  if (state.busType !== 'All') next.set('busType', state.busType);
  if (state.activityCategory !== 'All') next.set('actCat', state.activityCategory);
  if (state.minRating > 0) next.set('minRating', String(state.minRating));
  if (state.sortBy !== 'recommended') next.set('sort', state.sortBy);
  if (state.date) next.set('date', state.date);
  return next;
}

export function buildSearchPath(
  category: ServiceCategory,
  opts?: { query?: string; destination?: string; date?: string }
): string {
  const params = new URLSearchParams();
  if (opts?.query?.trim()) params.set('q', opts.query.trim());
  if (opts?.destination && opts.destination !== 'All Nepal') params.set('dest', opts.destination);
  if (opts?.date) params.set('date', opts.date);
  const qs = params.toString();
  return qs ? `/search/${category}?${qs}` : `/search/${category}`;
}

export function appViewToPath(view: AppView): string {
  switch (view.type) {
    case 'home':
      return '/';
    case 'search':
      return buildSearchPath(view.category, {
        query: view.query,
        destination: view.destination,
        date: view.date,
      });
    case 'tour-detail':
      return `/tours/${encodeURIComponent(view.id)}`;
    case 'hotel-detail':
      return `/hotels/${encodeURIComponent(view.id)}`;
    case 'bus-detail': {
      const base = `/buses/${encodeURIComponent(view.id)}`;
      return view.date ? `${base}?date=${encodeURIComponent(view.date)}` : base;
    }
    case 'activity-detail':
      return `/activities/${encodeURIComponent(view.id)}`;
    case 'checkout':
      return '/checkout';
    case 'booking-success':
      return `/bookings/${encodeURIComponent(view.bookingId)}/success`;
    case 'my-trips':
      return '/trips';
    case 'account-profile':
      return '/profile';
    case 'supplier-portal':
      return view.tab && view.tab !== 'overview' ? `/partner/${view.tab}` : '/partner';
    case 'admin-dashboard':
      return view.tab && view.tab !== 'overview' ? `/admin/${view.tab}` : '/admin';
  }
}
