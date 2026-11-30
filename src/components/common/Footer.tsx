import React, { useState } from 'react';
import { Link } from 'react-router';
import { MapPin, ArrowRight, Check } from 'lucide-react';
import { buildSearchPath } from '../../domain/routing';

export const Footer: React.FC = () => {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-12 border-t border-brand-navy-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter / Travel Dispatch Bar */}
        <div className="pb-12 mb-12 border-b border-brand-navy-light grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-yellow block mb-2">
              The Himalayan Dispatch
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Quiet trail notes, seasonal pass reports & secret escapes.
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-lg font-normal">
              Delivered once a month with zero spam. Written directly by certified local Sherpa guides and community hosts.
            </p>
          </div>

          <div className="lg:col-span-5">
            {subscribed ? (
              <div className="flex items-center gap-2.5 p-4 rounded-2xl bg-white/10 border border-brand-cyan/40 text-brand-cyan text-xs font-semibold">
                <Check className="w-4 h-4 text-brand-yellow" />
                <span>You are subscribed to the Dispatch. Welcome to Ghumio.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your personal email..."
                  required
                  className="flex-1 px-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-brand-orange transition-colors"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-2xl bg-brand-primary hover:bg-brand-primary-hover text-white font-bold text-xs tracking-wide flex items-center gap-1.5 shrink-0 shadow-sm transition-all"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-brand-navy-light">
          
          {/* Brand Manifesto */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center overflow-hidden border border-white/20">
                <img src="/assets/ghumio.jpg" alt="Ghumio" className="w-full h-full object-cover" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Ghum<span className="text-white">i</span><span className="text-brand-orange">o</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm font-normal">
              Nepal's dedicated digital travel marketplace. Bridging travelers with authentic Himalayan adventures, lakeside serenity, tourist buses, and mountain boutique stays.
            </p>
            <div className="pt-2 text-xs text-slate-400 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-brand-orange" />
              <span>Thamel Marg, Kathmandu • Lakeside, Pokhara</span>
            </div>
          </div>

          {/* Curated Paths */}
          <div className="md:col-span-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-brand-yellow mb-4">
              Curated Treks & Tours
            </h5>
            <ul className="space-y-2.5 text-xs text-slate-300 font-medium">
              <li>
                <Link
                  to={buildSearchPath('tours', { destination: 'Annapurna' })}
                  className="hover:text-white transition-colors"
                >
                  Annapurna Circuit & Sanctuary
                </Link>
              </li>
              <li>
                <Link
                  to={buildSearchPath('tours', { destination: 'Everest' })}
                  className="hover:text-white transition-colors"
                >
                  Everest Base Camp & Heli Return
                </Link>
              </li>
              <li>
                <Link
                  to={buildSearchPath('tours', { destination: 'Mustang' })}
                  className="hover:text-white transition-colors"
                >
                  Upper Mustang Walled Lo Manthang
                </Link>
              </li>
              <li>
                <Link
                  to={buildSearchPath('tours', { destination: 'Mardi Himal' })}
                  className="hover:text-white transition-colors"
                >
                  Mardi Himal Scenic Ridge
                </Link>
              </li>
              <li>
                <Link
                  to={buildSearchPath('tours', { destination: 'Rara Lake' })}
                  className="hover:text-white transition-colors"
                >
                  Rara Lake Far-West Expedition
                </Link>
              </li>
            </ul>
          </div>

          {/* Stays & Transits */}
          <div className="md:col-span-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-brand-cyan mb-4">
              Stays & Transits
            </h5>
            <ul className="space-y-2.5 text-xs text-slate-300 font-medium">
              <li>
                <Link
                  to={buildSearchPath('hotels', { destination: 'Pokhara' })}
                  className="hover:text-white transition-colors"
                >
                  Fewa Lakeside Luxury Resorts
                </Link>
              </li>
              <li>
                <Link
                  to={buildSearchPath('hotels', { destination: 'Bandipur' })}
                  className="hover:text-white transition-colors"
                >
                  Bandipur Heritage Boutique
                </Link>
              </li>
              <li>
                <Link
                  to="/search/bus"
                  className="hover:text-white transition-colors"
                >
                  Kathmandu ⇄ Pokhara VIP Bus
                </Link>
              </li>
              <li>
                <Link
                  to="/search/activities"
                  className="hover:text-white transition-colors"
                >
                  Tandem Paragliding & Rafting
                </Link>
              </li>
            </ul>
          </div>

          {/* Traveler Account */}
          <div className="md:col-span-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-brand-blue mb-4">
              Traveler Hub
            </h5>
            <ul className="space-y-2.5 text-xs text-slate-300 font-medium">
              <li>
                <Link
                  to="/trips"
                  className="hover:text-white transition-colors"
                >
                  My Booked Trips
                </Link>
              </li>
              <li>
                <Link
                  to="/profile"
                  className="hover:text-white transition-colors"
                >
                  Customer Account
                </Link>
              </li>
              <li>
                <Link
                  to="/search/tours"
                  className="hover:text-white transition-colors"
                >
                  Explore All Tours
                </Link>
              </li>
              <li>
                <Link
                  to="/search/hotels"
                  className="hover:text-white transition-colors"
                >
                  Explore All Stays
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Credits & Prototype Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div className="flex items-center gap-3">
            <span>© 2026 Ghumio Technologies Nepal. All rights reserved.</span>
            <span>•</span>
            <span className="text-brand-yellow">Frontend UI/UX Prototype</span>
          </div>

          <div className="flex items-center gap-6 text-[11px]">
            <span>Local Currency: NPR (रू)</span>
            <span>100% Local Guide Standard</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
