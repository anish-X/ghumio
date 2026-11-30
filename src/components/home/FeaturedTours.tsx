import React from 'react';
import { Clock, ShieldCheck, Star, Users, MapPin, ArrowRight, HeartHandshake, Compass } from 'lucide-react';
import { TOURS_DATA } from '../../data/mockData';
import { formatNPR } from '../../lib/utils';

interface FeaturedToursProps {
  onSelectTour: (id: string) => void;
  onExploreMore: () => void;
}

export const FeaturedTours: React.FC<FeaturedToursProps> = ({ onSelectTour, onExploreMore }) => {
  return (
    <section className="py-16 sm:py-24 bg-surface-warm border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-orange mb-2">
              <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
              Handcrafted Himalayan Expeditions
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-ink-primary tracking-tight">
              Recommended Trekking & Holiday Journeys
            </h2>
            <p className="mt-2 text-sm sm:text-base text-ink-secondary max-w-2xl">
              Fully supported with licensed Sherpa mountain guides, national park permits & authentic teahouse stays.
            </p>
          </div>

          <button
            onClick={onExploreMore}
            className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:text-brand-blue-hover group"
          >
            <span>View all journeys</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Narrative Journey Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOURS_DATA.map((tour) => {
            const difficultyColors: Record<string, string> = {
              Easy: 'bg-feedback-success-subtle text-feedback-success',
              Moderate: 'bg-brand-blue-subtle text-brand-blue',
              Challenging: 'bg-feedback-warning-subtle text-feedback-warning',
              Strenuous: 'bg-brand-orange-subtle text-brand-orange',
            };

            return (
              <div
                key={tour.id}
                onClick={() => onSelectTour(tour.id)}
                className="group bg-white rounded-3xl overflow-hidden border border-line shadow-card card-hover-lift cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Image Presentation */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={tour.images[0]}
                      alt={tour.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"></div>

                    {/* Top Badges */}
                    <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between z-10">
                      {tour.badge ? (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-navy text-white shadow-sm">
                          {tour.badge}
                        </span>
                      ) : (
                        <span></span>
                      )}

                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${difficultyColors[tour.difficulty] || 'bg-slate-100 text-slate-700'}`}>
                        {tour.difficulty}
                      </span>
                    </div>

                    {/* Duration badge */}
                    <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-md text-white text-xs font-medium">
                      <Clock className="w-3.5 h-3.5 text-brand-yellow" />
                      <span>{tour.duration}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5">
                    
                    <div className="flex items-center justify-between text-xs text-ink-muted mb-2 font-medium">
                      <span className="flex items-center gap-1 text-ink-secondary">
                        <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                        {tour.destination} • {tour.region}
                      </span>
                      <span className="flex items-center gap-1 text-ink-primary font-bold">
                        <Star className="w-3.5 h-3.5 fill-brand-yellow text-brand-yellow" />
                        {tour.rating} <span className="text-ink-muted font-normal">({tour.reviewCount})</span>
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-ink-primary group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
                      {tour.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-ink-secondary line-clamp-2 leading-relaxed font-normal">
                      {tour.overview}
                    </p>

                    {/* Local Guide Stewardship Indicator */}
                    <div className="mt-3.5 pt-3.5 border-t border-line">
                      <div className="text-[11px] font-semibold text-ink-primary flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-brand-cyan-text" />
                        <span>By {tour.provider.name} ({tour.provider.experienceYears}+ yrs exp.)</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Price and Action Footer */}
                <div className="p-5 pt-0 mt-1">
                  <div className="pt-3 border-t border-line flex items-center justify-between">
                    <div>
                      <div className="text-[11px] text-ink-muted">All-inclusive from</div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-lg sm:text-xl font-black text-ink-primary">
                          {formatNPR(tour.priceNPR)}
                        </span>
                        {tour.originalPriceNPR && (
                          <span className="text-xs text-ink-muted line-through">
                            {formatNPR(tour.originalPriceNPR)}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="px-4 py-2 rounded-xl bg-brand-blue/10 group-hover:bg-brand-primary text-brand-blue group-hover:text-white font-bold text-xs transition-all flex items-center gap-1 shadow-2xs"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
