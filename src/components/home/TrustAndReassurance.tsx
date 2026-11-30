import React from 'react';
import { Link } from 'react-router';
import { ShieldCheck, Headphones, Sparkles, Building2, ArrowRight } from 'lucide-react';
import { useSession } from '../../context/SessionContext';

export const TrustAndReassurance: React.FC = () => {
  const { role } = useSession();
  return (
    <section className="py-16 sm:py-24 bg-surface-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Badges Bar */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-line shadow-card">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
              Built for Nepal Travel
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-ink-primary tracking-tight mt-1">
              Why Mindful Travelers Book with Ghumio
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary mt-2">
              We eliminate multiple middlemen and opaque cash quotes with transparent local NPR rates and pre-screened certified partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-orange-subtle flex items-center justify-center text-brand-orange">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-ink-primary">Verified Sherpa & Tourist Operators</h3>
              <p className="text-sm text-ink-secondary leading-relaxed font-normal">
                All mountain guides carry government licenses, ACAP/TIMS registration compliance, and wilderness first aid qualifications.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-blue-subtle flex items-center justify-center text-brand-blue">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-ink-primary">Real-time Seat & Room Locks</h3>
              <p className="text-sm text-ink-secondary leading-relaxed font-normal">
                Select your exact bus seat (front window, solo VIP sofa) or specific lake-view resort room before paying.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-cyan-subtle flex items-center justify-center text-brand-cyan-text">
                <Headphones className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-ink-primary">On-ground Help in Pokhara & KTM</h3>
              <p className="text-sm text-ink-secondary leading-relaxed font-normal">
                Direct helpline for mountain weather updates, highway bus station pickups, flight delays, and itinerary adjustments.
              </p>
            </div>
          </div>
        </div>

        {/* Partner with Us Callout Banner */}
        <div className="mt-12 rounded-3xl bg-brand-navy p-8 sm:p-12 text-white relative overflow-hidden shadow-card">
          <img
            src="/assets/Banner.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/85 to-brand-navy/60"
          />
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-brand-yellow mb-4 border border-white/15">
              <Building2 className="w-3.5 h-3.5" />
              For Travel Businesses & Fleet Operators
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
              Are you a hotelier, trekking company, or bus operator in Nepal?
            </h3>
            
            <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed font-normal">
              List your tours, rooms, or coach seats on Ghumio. Gain direct access to local and international travelers with automated digital payouts and inventory management.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              {role === 'supplier' ? (
                <Link
                  to="/partner"
                  className="px-6 py-3 rounded-2xl bg-brand-primary hover:bg-brand-primary-hover text-white font-bold text-sm shadow-sm transition-all flex items-center gap-2"
                >
                  <span>Open Supplier Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <Link
                  to="/search/tours"
                  className="px-6 py-3 rounded-2xl bg-brand-primary hover:bg-brand-primary-hover text-white font-bold text-sm shadow-sm transition-all flex items-center gap-2"
                >
                  <span>Browse Verified Operators</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
