import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import {
  Compass,
  Hotel,
  Bus,
  Sparkles,
  Luggage,
  Menu,
  X,
} from 'lucide-react';
import { ServiceCategory } from '../../types';
import { useBookings } from '../../context/BookingsContext';
import { buildSearchPath } from '../../domain/routing';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { activeBookingsCount } = useBookings();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems: { label: string; category: ServiceCategory; icon: React.ReactNode }[] = [
    { label: 'Tours', category: 'tours', icon: <Compass className="w-4 h-4" /> },
    { label: 'Hotels', category: 'hotels', icon: <Hotel className="w-4 h-4" /> },
    { label: 'Bus Tickets', category: 'bus', icon: <Bus className="w-4 h-4" /> },
    { label: 'Activities', category: 'activities', icon: <Sparkles className="w-4 h-4" /> },
  ];

  const isCategoryActive = (category: ServiceCategory) => {
    const path = location.pathname;
    if (path.startsWith(`/search/${category}`)) return true;
    if (category === 'tours' && path.startsWith('/tours/')) return true;
    if (category === 'hotels' && path.startsWith('/hotels/')) return true;
    if (category === 'bus' && path.startsWith('/buses/')) return true;
    if (category === 'activities' && path.startsWith('/activities/')) return true;
    return false;
  };

  const isHome = location.pathname === '/';
  const isTrips = location.pathname === '/trips';
  const isProfile = location.pathname === '/profile';

  const handleMobileNav = (to: string) => {
    setMobileMenuOpen(false);
    navigate(to);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-line transition-shadow duration-200">
      {/* Top Banner Notice */}
      <div className="bg-brand-navy text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></span>
            <span className="font-medium text-slate-200">
              Nepal Travel Season Active: Special Autumn & Spring Rates in NPR • 100% Local Operator Guarantee
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-slate-300 text-xs">
            <span>24/7 Nepal Desk: +977 1 4412345</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-xl p-1"
              aria-label="Ghumio Home"
            >
              <div className="relative w-10 h-10 rounded-full overflow-hidden shadow-sm flex items-center justify-center bg-white border border-line">
                <img
                  src="/assets/ghumio.jpg"
                  alt="Ghumio Logo"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-2xl font-black tracking-tight text-ink-primary leading-none flex items-center">
                  Ghum<span className="text-ink-primary">i</span>
                  <span className="text-brand-orange">o</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-ink-muted mt-0.5">
                  Nepal Travel Marketplace
                </span>
              </div>
            </Link>

            {/* Desktop Category Nav (1024px+ so 768px/820px tablets never clip) */}
            <nav className="hidden lg:flex items-center gap-1 ml-2" aria-label="Main Navigation">
              <Link
                to="/"
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                  isHome
                    ? 'text-ink-primary bg-surface-subtle'
                    : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-secondary'
                }`}
              >
                Discover
              </Link>

              {navItems.map((item) => {
                const active = isCategoryActive(item.category);
                return (
                  <Link
                    key={item.category}
                    to={buildSearchPath(item.category)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                      active
                        ? 'text-brand-blue bg-brand-blue-subtle'
                        : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-secondary'
                    }`}
                  >
                    <span className={active ? 'text-brand-blue' : 'text-ink-muted'}>
                      {item.icon}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* My Trips Action */}
            <Link
              to="/trips"
              className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold border transition-all ${
                isTrips
                  ? 'border-brand-blue text-brand-blue bg-brand-blue-subtle'
                  : 'border-line text-ink-primary hover:border-line-strong hover:bg-surface-secondary'
              }`}
            >
              <Luggage className="w-4 h-4 text-brand-orange" />
              <span className="hidden sm:inline">My Trips</span>
              {activeBookingsCount > 0 && (
                <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-brand-primary rounded-full">
                  {activeBookingsCount}
                </span>
              )}
            </Link>

            {/* Account Profile Action */}
            <Link
              to="/profile"
              className={`flex items-center gap-2 p-2 sm:px-3 sm:py-2 rounded-xl text-sm font-semibold border transition-all ${
                isProfile
                  ? 'border-brand-navy bg-brand-navy text-white'
                  : 'border-line text-ink-primary hover:bg-surface-secondary'
              }`}
              title="Customer Account"
            >
              <div className="w-6 h-6 rounded-full bg-brand-navy text-white flex items-center justify-center text-xs font-bold">
                AS
              </div>
              <span className="hidden md:inline font-medium">Aarav S.</span>
            </Link>

            {/* Mobile & Tablet Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-ink-primary hover:bg-surface-secondary focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-line bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleMobileNav('/')}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-secondary text-sm font-semibold text-ink-primary"
            >
              <Compass className="w-4 h-4 text-brand-orange" />
              Discover Home
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav('/search/tours')}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-secondary text-sm font-semibold text-ink-primary"
            >
              <Compass className="w-4 h-4 text-brand-blue" />
              Tours & Treks
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav('/search/hotels')}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-secondary text-sm font-semibold text-ink-primary"
            >
              <Hotel className="w-4 h-4 text-brand-cyan-text" />
              Hotels & Stays
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav('/search/bus')}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-secondary text-sm font-semibold text-ink-primary"
            >
              <Bus className="w-4 h-4 text-brand-yellow" />
              Bus Tickets
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav('/search/activities')}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-secondary text-sm font-semibold text-ink-primary"
            >
              <Sparkles className="w-4 h-4 text-brand-orange" />
              Activities
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav('/trips')}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-brand-blue-subtle text-sm font-semibold text-brand-blue"
            >
              <Luggage className="w-4 h-4 text-brand-blue" />
              My Trips ({activeBookingsCount})
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
