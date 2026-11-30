import React, { useState } from 'react';
import { Link } from 'react-router';
import { 
  Clock, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Check, 
  X as XIcon, 
  Calendar, 
  Users, 
  ChevronDown, 
  ChevronUp, 
  ArrowLeft,
  Share2,
  Heart
} from 'lucide-react';
import { TourItem } from '../../types';
import { formatNPR } from '../../lib/utils';
import { toast } from 'sonner';
import { useWishlist } from '../../context/WishlistContext';

interface TourDetailPageProps {
  tour: TourItem;
  onProceedCheckout: (tour: TourItem, date: string, travelers: number) => void;
}

export const TourDetailPage: React.FC<TourDetailPageProps> = ({ tour, onProceedCheckout }) => {
  const [selectedDate, setSelectedDate] = useState('2026-11-15');
  const [travelersCount, setTravelersCount] = useState(2);
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const { isSaved, toggleSaved } = useWishlist();
  const saved = isSaved(tour.id);

  const totalPrice = tour.priceNPR * travelersCount;

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: tour.title,
          text: `${tour.title} (${tour.duration}) on Ghumio`,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        toast.success('Tour link copied to clipboard!');
        return;
      } catch {
        // Fall through to error toast
      }
    }

    toast.error('Unable to copy link in this browser.');
  };

  const handleSave = () => {
    const added = toggleSaved(tour.id);
    if (added) {
      toast.success('Saved to your Ghumio wishlist (stored locally).');
    } else {
      toast.info('Removed from your saved wishlist.');
    }
  };

  return (
    <div className="min-h-screen bg-surface-warm py-6 pb-24 lg:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb & Back */}
        <div className="flex items-center justify-between pb-6 border-b border-line">
          <Link
            to="/search/tours"
            className="inline-flex items-center gap-2 text-xs font-bold text-ink-primary hover:text-brand-blue transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Himalayan Tours</span>
          </Link>

          <div className="flex items-center gap-2">
            <button 
              type="button"
              onClick={handleShare}
              className="p-2.5 rounded-xl bg-white border border-line text-ink-secondary hover:text-ink-primary hover:bg-surface-secondary"
              title="Share Tour"
              aria-label="Share Tour"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button 
              type="button"
              onClick={handleSave}
              aria-pressed={saved}
              aria-label={saved ? 'Remove from saved wishlist' : 'Save to wishlist'}
              className={`p-2.5 rounded-xl bg-white border transition-colors ${
                saved
                  ? 'border-feedback-error/30 text-feedback-error-text bg-feedback-error-subtle/30'
                  : 'border-line text-ink-secondary hover:text-feedback-error-text hover:bg-surface-secondary'
              }`}
              title={saved ? 'Saved in Wishlist' : 'Save Tour'}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-feedback-error' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title Header */}
        <div className="pt-6 pb-6">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-navy text-white">
              {tour.difficulty} Grade
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-orange-subtle text-brand-orange border border-brand-orange/20">
              {tour.travelStyle}
            </span>
            {tour.badge && (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-feedback-warning-subtle text-feedback-warning">
                {tour.badge}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-ink-primary tracking-tight leading-tight">
            {tour.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3 text-xs sm:text-sm text-ink-secondary">
            <span className="flex items-center gap-1.5 font-semibold text-ink-primary">
              <Star className="w-4 h-4 fill-brand-yellow text-brand-yellow shrink-0" />
              {tour.rating} ({tour.reviewCount} verified trekker reviews)
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
              {tour.destination}, {tour.region}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-brand-blue shrink-0" />
              {tour.duration}
            </span>
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 rounded-3xl overflow-hidden shadow-card border border-line bg-white p-2">
          <div className="lg:col-span-8 aspect-[16/10] overflow-hidden rounded-2xl relative">
            <img
              src={tour.images[activeImageIndex] || tour.images[0]}
              alt={tour.title}
              className="w-full h-full object-cover transition-all duration-300"
            />
          </div>
          <div className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible">
            {tour.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative flex-1 aspect-[16/10] lg:aspect-auto rounded-xl overflow-hidden border-2 transition-all min-w-[120px] lg:min-w-0 ${
                  activeImageIndex === idx ? 'border-brand-orange ring-2 ring-brand-orange/20' : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Main Content & Sticky Booking Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
          
          {/* Left Column: Details, Itinerary, Inclusions */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Overview */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-line shadow-sm">
              <h2 className="text-xl font-black text-ink-primary mb-3">Trek Overview</h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {tour.overview}
              </p>

              {/* Key Highlights */}
              <div className="mt-6 pt-6 border-t border-line">
                <h3 className="text-sm font-bold uppercase tracking-wider text-ink-primary mb-3">
                  Trek Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tour.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-primary">
                      <span className="w-5 h-5 rounded-full bg-feedback-success-subtle text-feedback-success flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                        ✓
                      </span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Day by Day Itinerary */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-line shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-black text-ink-primary">Daily Trek Itinerary</h2>
                  <p className="text-xs text-ink-muted mt-0.5">Step-by-step route and acclimatization schedule</p>
                </div>
                <button
                  onClick={() => setExpandedDay(expandedDay === null ? 1 : null)}
                  className="text-xs font-bold text-brand-blue hover:underline"
                >
                  {expandedDay === null ? 'Expand Days' : 'Collapse All'}
                </button>
              </div>

              <div className="space-y-3">
                {tour.itinerary.map((day) => {
                  const isOpen = expandedDay === day.day;
                  return (
                    <div
                      key={day.day}
                      className="border border-line rounded-2xl overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => setExpandedDay(isOpen ? null : day.day)}
                        className="w-full flex items-center justify-between p-4 text-left bg-surface hover:bg-surface-secondary"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-xl bg-brand-navy text-white flex items-center justify-center text-xs font-black shrink-0">
                            D{day.day}
                          </span>
                          <div>
                            <span className="text-sm font-bold text-ink-primary">{day.title}</span>
                            {day.altitude && (
                              <span className="ml-2 text-xs font-semibold text-brand-orange">
                                (Alt. {day.altitude})
                              </span>
                            )}
                          </div>
                        </div>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-ink-muted" /> : <ChevronDown className="w-4 h-4 text-ink-muted" />}
                      </button>

                      {isOpen && (
                        <div className="p-4 pt-1 bg-white text-xs sm:text-sm text-ink-secondary leading-relaxed border-t border-line">
                          {day.desc}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-line shadow-sm">
              <h2 className="text-xl font-black text-ink-primary mb-6">What's Included & Excluded</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-feedback-success flex items-center gap-1.5 mb-3">
                    <Check className="w-4 h-4 text-feedback-success" />
                    <span>Included in Package</span>
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-ink-secondary">
                    {tour.included.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-feedback-success font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-feedback-error-text flex items-center gap-1.5 mb-3">
                    <XIcon className="w-4 h-4 text-feedback-error-text" />
                    <span>Not Included</span>
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-ink-secondary">
                    {tour.excluded.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-feedback-error-text font-bold">✗</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Provider Trust Card */}
            <div className="p-6 rounded-3xl bg-white border border-line flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-blue-subtle text-brand-blue flex items-center justify-center font-black text-lg">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-ink-muted font-semibold">Organized & Guided By</div>
                  <div className="font-bold text-ink-primary">{tour.provider.name}</div>
                  <div className="text-xs text-ink-secondary">
                    Government Licensed • {tour.provider.experienceYears} Years Himalayan Experience
                  </div>
                </div>
              </div>

              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-feedback-success">Verified Operator</div>
                <div className="text-[11px] text-ink-muted">TIMS & ACAP Compliant</div>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Booking Widget (Desktop) */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white rounded-3xl p-6 sm:p-7 border border-line shadow-card space-y-6">
              
              <div className="flex items-baseline justify-between pb-4 border-b border-line">
                <div>
                  <div className="text-xs text-ink-muted">Standard Package Fare</div>
                  <div className="text-2xl sm:text-3xl font-black text-ink-primary">
                    {formatNPR(tour.priceNPR)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-feedback-success font-bold">All-inclusive</div>
                  <div className="text-[11px] text-ink-muted">Per person in NPR</div>
                </div>
              </div>

              {/* Date Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5">
                  Departure Date from Kathmandu
                </label>
                <div className="flex items-center gap-2 p-3 rounded-2xl border border-line bg-surface">
                  <Calendar className="w-4 h-4 text-brand-blue shrink-0" />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full bg-transparent text-sm font-bold text-ink-primary focus:outline-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Number of Trekkers */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5">
                  Number of Trekkers
                </label>
                <div className="flex items-center justify-between p-3 rounded-2xl border border-line bg-surface">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-brand-cyan-text" />
                    <span className="text-sm font-bold text-ink-primary">{travelersCount} Person(s)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTravelersCount(Math.max(1, travelersCount - 1))}
                      className="w-7 h-7 rounded-lg bg-surface-secondary border border-line text-ink-primary font-bold text-sm flex items-center justify-center hover:bg-line"
                    >
                      -
                    </button>
                    <span className="font-bold text-sm text-ink-primary w-4 text-center">{travelersCount}</span>
                    <button
                      type="button"
                      onClick={() => setTravelersCount(travelersCount + 1)}
                      className="w-7 h-7 rounded-lg bg-surface-secondary border border-line text-ink-primary font-bold text-sm flex items-center justify-center hover:bg-line"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-2 pt-2 border-t border-line text-xs text-ink-secondary">
                <div className="flex justify-between">
                  <span>{formatNPR(tour.priceNPR)} × {travelersCount} trekker(s)</span>
                  <span className="font-semibold text-ink-primary">{formatNPR(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Permits, Guide & Lodging</span>
                  <span className="font-semibold text-feedback-success">Included</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-line text-sm font-bold text-ink-primary">
                  <span>Total Amount (NPR)</span>
                  <span className="text-lg font-black text-brand-orange">{formatNPR(totalPrice)}</span>
                </div>
              </div>

              {/* CTA Button */}
              <button
                type="button"
                onClick={() => onProceedCheckout(tour, selectedDate, travelersCount)}
                className="w-full py-4 rounded-2xl bg-brand-primary hover:bg-brand-primary-hover text-white font-bold text-sm shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
              </button>

              <div className="text-[11px] text-center text-ink-muted leading-tight">
                🔒 Instant Booking Confirmation • Free cancellation up to 7 days prior
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Sticky Mobile Booking Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-line px-4 pt-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))] z-40 shadow-2xl flex items-center justify-between">
        <div>
          <div className="text-[10px] text-ink-muted">Total for {travelersCount} person(s)</div>
          <div className="text-lg font-black text-ink-primary">{formatNPR(totalPrice)}</div>
        </div>
        <button
          onClick={() => onProceedCheckout(tour, selectedDate, travelersCount)}
          className="px-6 py-3 rounded-2xl bg-brand-primary text-white font-bold text-sm shadow-sm hover:bg-brand-primary-hover"
        >
          Book Expedition
        </button>
      </div>

    </div>
  );
};

