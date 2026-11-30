import React, { useState } from 'react';
import { Link } from 'react-router';
import { 
  Sparkles, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Star, 
  ArrowLeft, 
  Calendar, 
  Users, 
  Video, 
  Check, 
  AlertTriangle 
} from 'lucide-react';
import { ActivityItem } from '../../types';
import { formatNPR } from '../../lib/utils';

interface ActivityDetailPageProps {
  activity: ActivityItem;
  onProceedCheckout: (act: ActivityItem, date: string, timeSlot: string, participants: number) => void;
}

export const ActivityDetailPage: React.FC<ActivityDetailPageProps> = ({ activity, onProceedCheckout }) => {
  const [selectedDate, setSelectedDate] = useState('2026-11-05');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(activity.timeSlots[0] || '09:30 AM');
  const [participantsCount, setParticipantsCount] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const totalAmount = activity.priceNPR * participantsCount;

  return (
    <div className="min-h-screen bg-surface-warm py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <div className="pb-6 border-b border-line">
          <Link
            to="/search/activities"
            className="inline-flex items-center gap-2 text-xs font-bold text-ink-primary hover:text-brand-blue transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Nepal Activities</span>
          </Link>
        </div>

        {/* Title Header */}
        <div className="pt-6 pb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-navy text-white">
              {activity.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-cyan-subtle text-brand-cyan-text">
              CAAN / NTA Certified
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-ink-primary tracking-tight">
            {activity.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-2 text-xs sm:text-sm text-ink-secondary">
            <span className="flex items-center gap-1.5 font-bold text-ink-primary">
              <Star className="w-4 h-4 fill-brand-yellow text-brand-yellow shrink-0" />
              {activity.rating} ({activity.reviewCount} verified reviews)
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
              {activity.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-brand-blue shrink-0" />
              {activity.duration}
            </span>
          </div>
        </div>

        {/* Image Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 rounded-3xl overflow-hidden shadow-card border border-line bg-white p-2">
          <div className="lg:col-span-8 aspect-[16/10] overflow-hidden rounded-2xl">
            <img
              src={activity.images[activeImageIndex] || activity.images[0]}
              alt={activity.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible">
            {activity.images.map((img, idx) => (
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

        {/* Content & Booking Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
          
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-8">
            
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-line shadow-sm">
              <h2 className="text-xl font-black text-ink-primary mb-3">Experience Description</h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {activity.overview}
              </p>

              {/* Highlights */}
              <div className="mt-6 pt-6 border-t border-line">
                <h3 className="text-sm font-bold uppercase tracking-wider text-ink-primary mb-3">
                  Key Experience Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activity.highlights.map((h, i) => (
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

            {/* Inclusions & Requirements */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-line shadow-sm">
              <h2 className="text-xl font-black text-ink-primary mb-6">Inclusions & Safety Requirements</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-feedback-success mb-3">
                    What's Included
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-ink-secondary">
                    {activity.included.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-feedback-success shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-feedback-warning mb-3">
                    Participant Guidelines
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-ink-secondary">
                    {activity.requirements.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-feedback-warning shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Provider License */}
            <div className="p-6 rounded-3xl bg-white border border-line flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-cyan-subtle text-brand-cyan-text flex items-center justify-center font-black">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-ink-muted font-semibold">Authorized Adventure Partner</div>
                  <div className="font-bold text-ink-primary">{activity.provider.name}</div>
                  <div className="text-xs text-ink-secondary">License Reg: {activity.provider.license}</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Slot & Booking Widget */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white rounded-3xl p-6 sm:p-7 border border-line shadow-card space-y-6">
              
              <div className="flex items-baseline justify-between pb-4 border-b border-line">
                <div>
                  <div className="text-xs text-ink-muted">Experience Fare</div>
                  <div className="text-2xl font-black text-ink-primary">
                    {formatNPR(activity.priceNPR)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-feedback-success font-bold">Photos & Video Included</div>
                  <div className="text-[10px] text-ink-muted">Per participant</div>
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5">
                  Select Date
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

              {/* Time Slots */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5">
                  Select Time Slot
                </label>
                <div className="space-y-2">
                  {activity.timeSlots.map((slot) => {
                    const isSelected = selectedTimeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`w-full p-3 rounded-xl border text-xs font-bold text-left transition-all flex items-center justify-between ${
                          isSelected
                            ? 'border-brand-orange bg-brand-orange-subtle text-brand-orange shadow-sm'
                            : 'border-line bg-white text-ink-primary hover:bg-surface-secondary'
                        }`}
                      >
                        <span>{slot}</span>
                        {isSelected && <Check className="w-4 h-4 text-brand-orange" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Participants Counter */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5">
                  Participants
                </label>
                <div className="flex items-center justify-between p-3 rounded-2xl border border-line bg-surface">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-brand-cyan-text" />
                    <span className="text-sm font-bold text-ink-primary">{participantsCount} Participant(s)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setParticipantsCount(Math.max(1, participantsCount - 1))}
                      className="w-7 h-7 rounded-lg bg-surface-secondary border border-line text-ink-primary font-bold text-sm hover:bg-line"
                    >
                      -
                    </button>
                    <span className="font-bold text-sm text-ink-primary w-4 text-center">{participantsCount}</span>
                    <button
                      type="button"
                      onClick={() => setParticipantsCount(participantsCount + 1)}
                      className="w-7 h-7 rounded-lg bg-surface-secondary border border-line text-ink-primary font-bold text-sm hover:bg-line"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Pricing */}
              <div className="space-y-2 pt-2 border-t border-line text-xs text-ink-secondary">
                <div className="flex justify-between">
                  <span>{formatNPR(activity.priceNPR)} × {participantsCount}</span>
                  <span className="font-semibold text-ink-primary">{formatNPR(totalAmount)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-line text-sm font-bold text-ink-primary">
                  <span>Total Amount (NPR)</span>
                  <span className="text-xl font-black text-brand-orange">{formatNPR(totalAmount)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onProceedCheckout(activity, selectedDate, selectedTimeSlot, participantsCount)}
                className="w-full py-4 rounded-2xl bg-brand-primary hover:bg-brand-primary-hover text-white font-bold text-sm shadow-md transition-all active:scale-[0.98]"
              >
                Book Activity Slot
              </button>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

