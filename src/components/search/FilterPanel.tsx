import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { ServiceCategory } from '../../types';
import { formatNPR } from '../../lib/utils';

interface FilterPanelProps {
  activeCategory: ServiceCategory;
  maxPrice: number;
  onMaxPriceChange: (price: number) => void;
  selectedDifficulty: string;
  onDifficultyChange: (val: string) => void;
  selectedPropertyType: string;
  onPropertyTypeChange: (val: string) => void;
  selectedBusType: string;
  onBusTypeChange: (val: string) => void;
  selectedActivityCategory: string;
  onActivityCategoryChange: (val: string) => void;
  minRating: number;
  onMinRatingChange: (val: number) => void;
  radioNamePrefix: string;
  showReassurance?: boolean;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  activeCategory,
  maxPrice,
  onMaxPriceChange,
  selectedDifficulty,
  onDifficultyChange,
  selectedPropertyType,
  onPropertyTypeChange,
  selectedBusType,
  onBusTypeChange,
  selectedActivityCategory,
  onActivityCategoryChange,
  minRating,
  onMinRatingChange,
  radioNamePrefix,
  showReassurance = true,
}) => {
  return (
    <div className="space-y-6">
      {/* Price Range Slider */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold text-ink-primary mb-2">
          <span>Maximum Price</span>
          <span className="text-brand-orange font-black">{formatNPR(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={1000}
          max={150000}
          step={1000}
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          aria-label="Maximum Price in NPR"
          className="w-full accent-brand-primary cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-ink-muted mt-1 font-medium">
          <span>NPR 1,000</span>
          <span>NPR 1,50,000</span>
        </div>
      </div>

      {/* Category-Specific Filters */}
      {activeCategory === 'tours' && (
        <div className="pt-4 border-t border-line">
          <div className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
            Trek Difficulty
          </div>
          <div className="space-y-2">
            {['All', 'Easy', 'Moderate', 'Challenging', 'Strenuous'].map((diff) => (
              <label
                key={diff}
                className="flex items-center gap-2.5 text-xs font-semibold text-ink-secondary cursor-pointer hover:text-ink-primary py-0.5"
              >
                <input
                  type="radio"
                  name={`${radioNamePrefix}-difficulty`}
                  checked={selectedDifficulty === diff}
                  onChange={() => onDifficultyChange(diff)}
                  className="accent-brand-primary w-4 h-4"
                />
                <span>{diff}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {activeCategory === 'hotels' && (
        <div className="pt-4 border-t border-line">
          <div className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
            Property Type
          </div>
          <div className="space-y-2">
            {['All', 'Resort', 'Heritage Stay', 'Eco Lodge', 'Boutique Hotel'].map((type) => (
              <label
                key={type}
                className="flex items-center gap-2.5 text-xs font-semibold text-ink-secondary cursor-pointer hover:text-ink-primary py-0.5"
              >
                <input
                  type="radio"
                  name={`${radioNamePrefix}-propType`}
                  checked={selectedPropertyType === type}
                  onChange={() => onPropertyTypeChange(type)}
                  className="accent-brand-primary w-4 h-4"
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {activeCategory === 'bus' && (
        <div className="pt-4 border-t border-line">
          <div className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
            Coach Class
          </div>
          <div className="space-y-2">
            {['All', 'Sofa', 'Super Deluxe', 'Tourist Express'].map((bType) => (
              <label
                key={bType}
                className="flex items-center gap-2.5 text-xs font-semibold text-ink-secondary cursor-pointer hover:text-ink-primary py-0.5"
              >
                <input
                  type="radio"
                  name={`${radioNamePrefix}-busClass`}
                  checked={selectedBusType === bType}
                  onChange={() => onBusTypeChange(bType)}
                  className="accent-brand-primary w-4 h-4"
                />
                <span>{bType === 'Sofa' ? '2x1 VIP Sofa Seater' : bType}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {activeCategory === 'activities' && (
        <div className="pt-4 border-t border-line">
          <div className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
            Activity Genre
          </div>
          <div className="space-y-2">
            {['All', 'Paragliding', 'Bungee & Canyon', 'White Water Rafting', 'Helicopter Tour'].map(
              (genre) => (
                <label
                  key={genre}
                  className="flex items-center gap-2.5 text-xs font-semibold text-ink-secondary cursor-pointer hover:text-ink-primary py-0.5"
                >
                  <input
                    type="radio"
                    name={`${radioNamePrefix}-actGenre`}
                    checked={selectedActivityCategory === genre}
                    onChange={() => onActivityCategoryChange(genre)}
                    className="accent-brand-primary w-4 h-4"
                  />
                  <span>{genre}</span>
                </label>
              )
            )}
          </div>
        </div>
      )}

      {/* Minimum Rating Filter */}
      <div className="pt-4 border-t border-line">
        <div className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
          Minimum Guest Rating
        </div>
        <div className="space-y-2">
          {[
            { label: 'Any Rating', val: 0 },
            { label: '4.8★ & above (Superb)', val: 4.8 },
            { label: '4.5★ & above (Very Good)', val: 4.5 },
          ].map((item) => (
            <label
              key={item.val}
              className="flex items-center gap-2.5 text-xs font-semibold text-ink-secondary cursor-pointer hover:text-ink-primary py-0.5"
            >
              <input
                type="radio"
                name={`${radioNamePrefix}-minRate`}
                checked={minRating === item.val}
                onChange={() => onMinRatingChange(item.val)}
                className="accent-brand-primary w-4 h-4"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {showReassurance && (
        <div className="pt-4 border-t border-line">
          <div className="p-3.5 rounded-2xl bg-surface-secondary border border-line text-xs text-ink-secondary">
            <div className="font-bold text-ink-primary flex items-center gap-1.5 mb-1">
              <ShieldCheck className="w-4 h-4 text-feedback-success" />
              <span>Transparent Rates</span>
            </div>
            All prices are fixed in Nepalese Rupees (NPR). No tourist double-pricing markups.
          </div>
        </div>
      )}
    </div>
  );
};
