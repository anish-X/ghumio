import React from 'react';
import { Sparkles, Clock, MapPin, Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { ACTIVITIES_DATA } from '../../data/mockData';
import { formatNPR } from '../../lib/utils';

interface ActivitiesSectionProps {
  onSelectActivity: (id: string) => void;
  onExploreMore: () => void;
}

export const ActivitiesSection: React.FC<ActivitiesSectionProps> = ({ onSelectActivity, onExploreMore }) => {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-orange mb-2">
              <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
              High-Thrill & Cultural Adventures
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-ink-primary tracking-tight">
              Unforgettable Nepal Activities & Day Tours
            </h2>
            <p className="mt-2 text-sm sm:text-base text-ink-secondary max-w-xl">
              From tandem paragliding over Fewa Lake to 228m canyon bungee jumps and Everest sightseeing flights.
            </p>
          </div>

          <button
            onClick={onExploreMore}
            className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:text-brand-blue-hover group"
          >
            <span>View all activities</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACTIVITIES_DATA.map((act) => {
            return (
              <div
                key={act.id}
                onClick={() => onSelectActivity(act.id)}
                className="group bg-surface-warm hover:bg-white rounded-3xl overflow-hidden border border-line shadow-xs hover:shadow-card card-hover-lift cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={act.images[0]}
                      alt={act.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute top-3.5 left-3.5 z-10">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-navy text-white shadow-sm">
                        {act.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[11px] font-semibold">
                      <Clock className="w-3.5 h-3.5 text-brand-yellow" />
                      <span>{act.duration}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-ink-muted mb-1.5 font-medium">
                      <span>{act.location}</span>
                      <span className="flex items-center gap-1 text-ink-primary font-bold">
                        <Star className="w-3.5 h-3.5 fill-brand-yellow text-brand-yellow" />
                        {act.rating}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-ink-primary group-hover:text-brand-blue transition-colors line-clamp-1 leading-snug">
                      {act.title}
                    </h3>

                    <p className="mt-2 text-xs text-ink-secondary line-clamp-2 leading-relaxed font-normal">
                      {act.overview}
                    </p>
                  </div>
                </div>

                {/* Footer with Price */}
                <div className="p-5 pt-0 mt-1">
                  <div className="pt-3 border-t border-line flex items-center justify-between">
                    <div>
                      <div className="text-[11px] text-ink-muted">Per person</div>
                      <div className="text-lg font-black text-ink-primary">
                        {formatNPR(act.priceNPR)}
                      </div>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-brand-navy text-white group-hover:bg-brand-primary flex items-center justify-center transition-colors shadow-2xs">
                      <ArrowRight className="w-4 h-4" />
                    </div>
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
