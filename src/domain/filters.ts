import {
  ActivityItem,
  BusItem,
  HotelItem,
  ServiceCategory,
  TourItem,
} from '../types';

export type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'rating-desc';

export interface SearchFilterState {
  category: ServiceCategory;
  query: string;
  destination: string;
  maxPrice: number;
  difficulty: string;
  propertyType: string;
  busType: string;
  activityCategory: string;
  minRating: number;
  sortBy: SortOption;
}

export const DEFAULT_MAX_PRICE = 150000;

export function filterAndSortTours(tours: TourItem[], state: SearchFilterState): TourItem[] {
  const dest = state.destination.trim().toLowerCase();
  const q = state.query.trim().toLowerCase();

  return tours
    .filter((tour) => {
      const matchDest =
        !dest ||
        dest === 'all nepal' ||
        tour.destination.toLowerCase().includes(dest) ||
        tour.region.toLowerCase().includes(dest);
      const matchQuery =
        !q ||
        tour.title.toLowerCase().includes(q) ||
        tour.destination.toLowerCase().includes(q) ||
        tour.region.toLowerCase().includes(q);
      const matchPrice = tour.priceNPR <= state.maxPrice;
      const matchDiff = state.difficulty === 'All' || tour.difficulty === state.difficulty;
      const matchRating = tour.rating >= state.minRating;
      return matchDest && matchQuery && matchPrice && matchDiff && matchRating;
    })
    .sort((a, b) => {
      if (state.sortBy === 'price-asc') return a.priceNPR - b.priceNPR;
      if (state.sortBy === 'price-desc') return b.priceNPR - a.priceNPR;
      if (state.sortBy === 'rating-desc') return b.rating - a.rating;
      return b.reviewCount - a.reviewCount;
    });
}

export function filterAndSortHotels(hotels: HotelItem[], state: SearchFilterState): HotelItem[] {
  const dest = state.destination.trim().toLowerCase();
  const q = state.query.trim().toLowerCase();

  return hotels
    .filter((hotel) => {
      const matchDest =
        !dest ||
        dest === 'all nepal' ||
        hotel.destination.toLowerCase().includes(dest) ||
        hotel.location.toLowerCase().includes(dest);
      const matchQuery =
        !q ||
        hotel.title.toLowerCase().includes(q) ||
        hotel.destination.toLowerCase().includes(q) ||
        hotel.location.toLowerCase().includes(q);
      const matchPrice = hotel.startingPriceNPR <= state.maxPrice;
      const matchType =
        state.propertyType === 'All' || hotel.propertyType === state.propertyType;
      const matchRating = hotel.rating >= state.minRating;
      return matchDest && matchQuery && matchPrice && matchType && matchRating;
    })
    .sort((a, b) => {
      if (state.sortBy === 'price-asc') return a.startingPriceNPR - b.startingPriceNPR;
      if (state.sortBy === 'price-desc') return b.startingPriceNPR - a.startingPriceNPR;
      if (state.sortBy === 'rating-desc') return b.rating - a.rating;
      return b.reviewCount - a.reviewCount;
    });
}

export function filterAndSortBuses(buses: BusItem[], state: SearchFilterState): BusItem[] {
  const dest = state.destination.trim().toLowerCase();
  const q = state.query.trim().toLowerCase();

  return buses
    .filter((bus) => {
      const matchDest =
        !dest ||
        dest === 'all nepal' ||
        bus.to.toLowerCase().includes(dest) ||
        bus.from.toLowerCase().includes(dest);
      const matchQuery =
        !q ||
        bus.operator.toLowerCase().includes(q) ||
        bus.from.toLowerCase().includes(q) ||
        bus.to.toLowerCase().includes(q) ||
        `${bus.from} to ${bus.to}`.toLowerCase().includes(q);
      const matchPrice = bus.priceNPR <= state.maxPrice;
      const matchType = state.busType === 'All' || bus.busType.includes(state.busType);
      const matchRating = bus.rating >= state.minRating;
      return matchDest && matchQuery && matchPrice && matchType && matchRating;
    })
    .sort((a, b) => {
      if (state.sortBy === 'price-asc') return a.priceNPR - b.priceNPR;
      if (state.sortBy === 'price-desc') return b.priceNPR - a.priceNPR;
      if (state.sortBy === 'rating-desc') return b.rating - a.rating;
      return b.reviewCount - a.reviewCount;
    });
}

export function filterAndSortActivities(
  activities: ActivityItem[],
  state: SearchFilterState
): ActivityItem[] {
  const dest = state.destination.trim().toLowerCase();
  const q = state.query.trim().toLowerCase();

  return activities
    .filter((act) => {
      const matchDest =
        !dest ||
        dest === 'all nepal' ||
        act.destination.toLowerCase().includes(dest) ||
        act.location.toLowerCase().includes(dest);
      const matchQuery =
        !q ||
        act.title.toLowerCase().includes(q) ||
        act.destination.toLowerCase().includes(q) ||
        act.location.toLowerCase().includes(q);
      const matchPrice = act.priceNPR <= state.maxPrice;
      const matchCat =
        state.activityCategory === 'All' || act.category === state.activityCategory;
      const matchRating = act.rating >= state.minRating;
      return matchDest && matchQuery && matchPrice && matchCat && matchRating;
    })
    .sort((a, b) => {
      if (state.sortBy === 'price-asc') return a.priceNPR - b.priceNPR;
      if (state.sortBy === 'price-desc') return b.priceNPR - a.priceNPR;
      if (state.sortBy === 'rating-desc') return b.rating - a.rating;
      return b.reviewCount - a.reviewCount;
    });
}
