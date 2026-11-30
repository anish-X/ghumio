import React, { useState, useMemo, useEffect } from 'react';
import { 
  Compass, 
  Hotel, 
  Bus, 
  Sparkles, 
  Filter, 
  X, 
  Star, 
  MapPin, 
  Clock, 
  RotateCcw,
  SlidersHorizontal,
  Armchair
} from 'lucide-react';
import { ServiceCategory, AppView } from '../../types';
import { TOURS_DATA, HOTELS_DATA, BUSES_DATA, ACTIVITIES_DATA } from '../../data/mockData';
import { formatNPR } from '../../lib/utils';
import {
  DEFAULT_MAX_PRICE,
  SortOption,
  filterAndSortActivities,
  filterAndSortBuses,
  filterAndSortHotels,
  filterAndSortTours,
} from '../../domain/filters';
import { FilterPanel } from './FilterPanel';

interface SearchResultsPageProps {
  initialCategory: ServiceCategory;
  initialQuery?: string;
  initialDestination?: string;
  onNavigate: (view: AppView) => void;
}

export const SearchResultsPage: React.FC<SearchResultsPageProps> = ({
  initialCategory,
  initialQuery = '',
  initialDestination = '',
  onNavigate,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedDestination, setSelectedDestination] = useState(initialDestination);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');

  // Filter States
  const [maxPrice, setMaxPrice] = useState<number>(DEFAULT_MAX_PRICE);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedPropertyType, setSelectedPropertyType] = useState<string>('All');
  const [selectedBusType, setSelectedBusType] = useState<string>('All');
  const [selectedActivityCategory, setSelectedActivityCategory] = useState<string>('All');
  const [minRating, setMinRating] = useState<number>(0);

  // Sync state whenever props change (e.g. clicking Tours, Hotels, Bus Tickets in Header)
  useEffect(() => {
    setActiveCategory(initialCategory);
    setSearchQuery(initialQuery);
    setSelectedDestination(initialDestination);
    setMaxPrice(DEFAULT_MAX_PRICE);
    setSelectedDifficulty('All');
    setSelectedPropertyType('All');
    setSelectedBusType('All');
    setSelectedActivityCategory('All');
    setMinRating(0);
  }, [initialCategory, initialQuery, initialDestination]);

  // Reset Filters
  const handleResetFilters = () => {
    setMaxPrice(DEFAULT_MAX_PRICE);
    setSelectedDifficulty('All');
    setSelectedPropertyType('All');
    setSelectedBusType('All');
    setSelectedActivityCategory('All');
    setMinRating(0);
    setSearchQuery('');
    setSelectedDestination('');
  };

  const filterState = useMemo(
    () => ({
      category: activeCategory,
      query: searchQuery,
      destination: selectedDestination,
      maxPrice,
      difficulty: selectedDifficulty,
      propertyType: selectedPropertyType,
      busType: selectedBusType,
      activityCategory: selectedActivityCategory,
      minRating,
      sortBy,
    }),
    [
      activeCategory,
      searchQuery,
      selectedDestination,
      maxPrice,
      selectedDifficulty,
      selectedPropertyType,
      selectedBusType,
      selectedActivityCategory,
      minRating,
      sortBy,
    ]
  );

  const filteredTours = useMemo(() => filterAndSortTours(TOURS_DATA, filterState), [filterState]);
  const filteredHotels = useMemo(() => filterAndSortHotels(HOTELS_DATA, filterState), [filterState]);
  const filteredBuses = useMemo(() => filterAndSortBuses(BUSES_DATA, filterState), [filterState]);
  const filteredActivities = useMemo(
    () => filterAndSortActivities(ACTIVITIES_DATA, filterState),
    [filterState]
  );

  const currentCount = 
    activeCategory === 'tours' ? filteredTours.length :
    activeCategory === 'hotels' ? filteredHotels.length :
    activeCategory === 'bus' ? filteredBuses.length :
    filteredActivities.length;

  return (
    <div className="min-h-screen bg-[#FFFCF7] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Breadcrumb & Category Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E8EAF0]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#8F9BB3] mb-1">
              <button onClick={() => onNavigate({ type: 'home' })} className="hover:text-[#101D45]">Home</button>
              <span>/</span>
              <span className="capitalize text-[#101D45]">{activeCategory}</span>
              {selectedDestination && (
                <>
                  <span>/</span>
                  <span className="text-[#F45B18]">{selectedDestination}</span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-[#101D45] tracking-tight flex items-center gap-2.5">
              <span>Explore Nepal</span>
              <span className="text-[#F45B18] capitalize">{activeCategory}</span>
              <span className="text-sm font-semibold text-[#8F9BB3] bg-white px-2.5 py-1 rounded-full border border-[#E8EAF0]">
                {currentCount} results
              </span>
            </h1>
          </div>

          {/* Category Switcher Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            {[
              { id: 'tours', label: 'Tours', icon: <Compass className="w-4 h-4" /> },
              { id: 'hotels', label: 'Hotels', icon: <Hotel className="w-4 h-4" /> },
              { id: 'bus', label: 'Buses', icon: <Bus className="w-4 h-4" /> },
              { id: 'activities', label: 'Activities', icon: <Sparkles className="w-4 h-4" /> },
            ].map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id as ServiceCategory);
                    onNavigate({ type: 'search', category: cat.id as ServiceCategory });
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#101D45] text-white shadow-sm'
                      : 'bg-white text-[#57647E] border border-[#E8EAF0] hover:bg-[#F7F8FA]'
                  }`}
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search Filter Bar (Secondary) */}
        <div className="py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E8EAF0] text-xs font-bold text-[#101D45]"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#F45B18]" />
              <span>Filters ({currentCount})</span>
            </button>

            {/* Quick Filter: Region */}
            <select
              value={selectedDestination}
              onChange={(e) => setSelectedDestination(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white border border-[#E8EAF0] text-xs font-semibold text-[#101D45] focus:outline-none"
            >
              <option value="">All Regions</option>
              <option value="Pokhara">Pokhara</option>
              <option value="Annapurna">Annapurna</option>
              <option value="Kathmandu">Kathmandu</option>
              <option value="Everest">Everest</option>
              <option value="Chitwan">Chitwan</option>
              <option value="Mustang">Mustang</option>
              <option value="Bandipur">Bandipur</option>
            </select>

            {(selectedDestination || searchQuery || selectedDifficulty !== 'All' || minRating > 0) && (
              <button
                onClick={handleResetFilters}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#DC2626] hover:bg-[#FEE2E2]/40 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset all</span>
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#8F9BB3] font-medium hidden sm:inline">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3.5 py-2 rounded-xl bg-white border border-[#E8EAF0] text-xs font-bold text-[#101D45] focus:outline-none cursor-pointer"
            >
              <option value="recommended">Featured / Most Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Guest Rating: Highest First</option>
            </select>
          </div>
        </div>

        {/* Main Content Layout (Sidebar Filters + Results List) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-4">
          
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block space-y-6 bg-white p-6 rounded-3xl border border-[#E8EAF0] shadow-sm h-fit">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8EAF0]">
              <div className="flex items-center gap-2 font-bold text-sm text-[#101D45]">
                <Filter className="w-4 h-4 text-[#F45B18]" />
                <span>Filter Experiences</span>
              </div>
              <button onClick={handleResetFilters} className="text-xs text-[#1769F5] hover:underline font-semibold">
                Clear all
              </button>
            </div>

            <FilterPanel
              activeCategory={activeCategory}
              maxPrice={maxPrice}
              onMaxPriceChange={setMaxPrice}
              selectedDifficulty={selectedDifficulty}
              onDifficultyChange={setSelectedDifficulty}
              selectedPropertyType={selectedPropertyType}
              onPropertyTypeChange={setSelectedPropertyType}
              selectedBusType={selectedBusType}
              onBusTypeChange={setSelectedBusType}
              selectedActivityCategory={selectedActivityCategory}
              onActivityCategoryChange={setSelectedActivityCategory}
              minRating={minRating}
              onMinRatingChange={setMinRating}
              radioNamePrefix="desktop"
            />
          </aside>

          {/* Results Grid List */}
          <div className="lg:col-span-3">
            
            {/* If zero results */}
            {currentCount === 0 && (
              <div className="p-12 text-center bg-white rounded-3xl border border-[#E8EAF0] shadow-sm">
                <div className="w-16 h-16 rounded-full bg-[#FFF2EB] text-[#F45B18] mx-auto flex items-center justify-center mb-4">
                  <Filter className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#101D45]">No matches found</h3>
                <p className="text-sm text-[#57647E] mt-1 max-w-sm mx-auto">
                  Try widening your price range, clearing specific filters, or searching another Himalayan destination.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-6 px-5 py-2.5 rounded-xl bg-[#F45B18] text-white font-bold text-xs shadow-sm hover:bg-[#DF4810]"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {/* Tours Results */}
            {activeCategory === 'tours' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredTours.map((tour) => (
                  <div
                    key={tour.id}
                    onClick={() => onNavigate({ type: 'tour-detail', id: tour.id })}
                    className="group bg-white rounded-3xl overflow-hidden border border-[#E8EAF0] shadow-card card-hover-lift cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                        <img src={tour.images[0]} alt={tour.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-3 left-3 z-10">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#101D45] text-white">
                            {tour.difficulty}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/50 backdrop-blur-md text-white text-xs font-medium">
                          <Clock className="w-3.5 h-3.5 text-[#FFB91F]" />
                          <span>{tour.duration}</span>
                        </div>
                      </div>

                      <div className="p-5">
                        <div className="flex items-center justify-between text-xs text-[#8F9BB3] mb-2 font-medium">
                          <span className="flex items-center gap-1 text-[#57647E]">
                            <MapPin className="w-3.5 h-3.5 text-[#F45B18]" />
                            {tour.destination}
                          </span>
                          <span className="flex items-center gap-1 text-[#101D45] font-bold">
                            <Star className="w-3.5 h-3.5 fill-[#FFB91F] text-[#FFB91F]" />
                            {tour.rating} ({tour.reviewCount})
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-[#101D45] group-hover:text-[#1769F5] transition-colors line-clamp-2">
                          {tour.title}
                        </h3>

                        <p className="mt-2 text-xs text-[#57647E] line-clamp-2">
                          {tour.overview}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <div className="pt-3 border-t border-[#E8EAF0] flex items-center justify-between">
                        <div>
                          <div className="text-[11px] text-[#8F9BB3]">From / person</div>
                          <div className="text-lg font-black text-[#101D45]">{formatNPR(tour.priceNPR)}</div>
                        </div>
                        <button className="px-4 py-2 rounded-xl bg-[#1769F5] text-white font-bold text-xs hover:bg-[#0E56D1]">
                          View Itinerary
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Hotels Results */}
            {activeCategory === 'hotels' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredHotels.map((hotel) => (
                  <div
                    key={hotel.id}
                    onClick={() => onNavigate({ type: 'hotel-detail', id: hotel.id })}
                    className="group bg-white rounded-3xl overflow-hidden border border-[#E8EAF0] shadow-card card-hover-lift cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                        <img src={hotel.images[0]} alt={hotel.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-3 left-3 z-10">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#101D45] text-white">
                            {hotel.propertyType}
                          </span>
                        </div>
                        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/90 backdrop-blur-md text-[#101D45] text-xs font-bold">
                          <Star className="w-3.5 h-3.5 fill-[#FFB91F] text-[#FFB91F]" />
                          <span>{hotel.rating}</span>
                        </div>
                      </div>

                      <div className="p-5">
                        <div className="text-xs text-[#57647E] mb-1 font-medium flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#F45B18]" />
                          <span>{hotel.location}</span>
                        </div>
                        <h3 className="text-base font-bold text-[#101D45] group-hover:text-[#1769F5] transition-colors line-clamp-1">
                          {hotel.title}
                        </h3>
                        <p className="mt-2 text-xs text-[#57647E] line-clamp-2">{hotel.overview}</p>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <div className="pt-3 border-t border-[#E8EAF0] flex items-center justify-between">
                        <div>
                          <div className="text-[11px] text-[#8F9BB3]">From / night</div>
                          <div className="text-lg font-black text-[#101D45]">{formatNPR(hotel.startingPriceNPR)}</div>
                        </div>
                        <button className="px-4 py-2 rounded-xl bg-[#101D45] text-white font-bold text-xs hover:bg-[#F45B18]">
                          Select Rooms
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Buses Results */}
            {activeCategory === 'bus' && (
              <div className="space-y-4">
                {filteredBuses.map((bus) => (
                  <div
                    key={bus.id}
                    onClick={() => onNavigate({ type: 'bus-detail', id: bus.id })}
                    className="group bg-white rounded-3xl p-5 border border-[#E8EAF0] hover:border-[#1769F5]/40 shadow-sm hover:shadow-card transition-all cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#EEF4FE] text-[#1769F5] font-bold text-xs">
                            {bus.busType}
                          </span>
                          <span className="text-xs text-[#8F9BB3]">Reg: {bus.busNumber}</span>
                        </div>
                        <h3 className="text-lg font-bold text-[#101D45] mt-1">{bus.operator}</h3>
                        <div className="text-xs text-[#57647E] mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span>
                            Departure: <span className="font-bold text-[#101D45] whitespace-nowrap">{bus.departureTime}</span> from {bus.from}
                          </span>
                          <span>
                            Arrival: <span className="font-bold text-[#101D45] whitespace-nowrap">{bus.arrivalTime}</span> in {bus.to}
                          </span>
                        </div>
                      </div>

                      <div className="text-left sm:text-right w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-3 sm:pt-0 border-[#E8EAF0]">
                        <div>
                          <div className="text-[11px] text-[#8F9BB3]">Seat Fare</div>
                          <div className="text-xl font-black text-[#101D45]">{formatNPR(bus.priceNPR)}</div>
                        </div>
                        <button className="px-4 py-2 mt-2 rounded-xl bg-[#F45B18] text-white font-bold text-xs hover:bg-[#DF4810] flex items-center gap-1.5">
                          <Armchair className="w-3.5 h-3.5" />
                          <span>Pick Seat</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Activities Results */}
            {activeCategory === 'activities' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredActivities.map((act) => (
                  <div
                    key={act.id}
                    onClick={() => onNavigate({ type: 'activity-detail', id: act.id })}
                    className="group bg-white rounded-3xl overflow-hidden border border-[#E8EAF0] shadow-card card-hover-lift cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                        <img src={act.images[0]} alt={act.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-3 left-3 z-10">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#101D45] text-white">
                            {act.category}
                          </span>
                        </div>
                        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-md text-white text-xs font-bold">
                          <Star className="w-3.5 h-3.5 fill-[#FFB91F] text-[#FFB91F]" />
                          <span>{act.rating}</span>
                        </div>
                      </div>

                      <div className="p-5">
                        <div className="text-xs text-[#57647E] mb-1 font-medium flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#F45B18]" />
                          <span>{act.location}</span>
                        </div>
                        <h3 className="text-base font-bold text-[#101D45] group-hover:text-[#1769F5] transition-colors line-clamp-2">
                          {act.title}
                        </h3>
                        <p className="mt-2 text-xs text-[#57647E] line-clamp-2">{act.overview}</p>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <div className="pt-3 border-t border-[#E8EAF0] flex items-center justify-between">
                        <div>
                          <div className="text-[11px] text-[#8F9BB3]">Per person</div>
                          <div className="text-lg font-black text-[#101D45]">{formatNPR(act.priceNPR)}</div>
                        </div>
                        <button className="px-4 py-2 rounded-xl bg-[#F45B18] text-white font-bold text-xs hover:bg-[#DF4810]">
                          Book Experience
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter Experiences"
          className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-sm lg:hidden"
        >
          <div className="ml-auto w-full max-w-xs bg-white h-full p-6 overflow-y-auto space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#E8EAF0]">
                <h3 className="font-bold text-base text-[#101D45]">Filters</h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="text-xs text-[#1769F5] font-semibold"
                  >
                    Clear all
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(false)}
                    aria-label="Close Filters"
                    className="p-2 text-[#57647E]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <FilterPanel
                activeCategory={activeCategory}
                maxPrice={maxPrice}
                onMaxPriceChange={setMaxPrice}
                selectedDifficulty={selectedDifficulty}
                onDifficultyChange={setSelectedDifficulty}
                selectedPropertyType={selectedPropertyType}
                onPropertyTypeChange={setSelectedPropertyType}
                selectedBusType={selectedBusType}
                onBusTypeChange={setSelectedBusType}
                selectedActivityCategory={selectedActivityCategory}
                onActivityCategoryChange={setSelectedActivityCategory}
                minRating={minRating}
                onMinRatingChange={setMinRating}
                radioNamePrefix="mobile"
                showReassurance={false}
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="w-full py-3 rounded-2xl bg-[#F45B18] text-white font-bold text-sm shadow-sm shrink-0"
            >
              Apply Filters ({currentCount})
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

