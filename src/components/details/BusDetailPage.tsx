import React, { useState } from 'react';
import { Link } from 'react-router';
import { 
  Bus, 
  MapPin, 
  Calendar,
  ArrowLeft, 
  Armchair, 
  Check, 
  Disc,
  Ticket
} from 'lucide-react';
import { BusItem, BusSeat } from '../../types';
import { formatNPR } from '../../lib/utils';
import { toast } from 'sonner';

interface BusDetailPageProps {
  bus: BusItem;
  initialTravelDate?: string;
  onProceedCheckout: (bus: BusItem, selectedSeatNumbers: string[], totalFare: number, travelDate: string) => void;
}

export const BusDetailPage: React.FC<BusDetailPageProps> = ({
  bus,
  initialTravelDate = '2026-11-04',
  onProceedCheckout,
}) => {
  const [selectedSeatNumbers, setSelectedSeatNumbers] = useState<string[]>([]);
  const [travelDate, setTravelDate] = useState<string>(initialTravelDate);

  const toggleSeat = (seat: BusSeat) => {
    if (seat.isBooked) {
      toast.error(`Seat ${seat.seatNumber} is already reserved by another passenger.`);
      return;
    }

    if (selectedSeatNumbers.includes(seat.seatNumber)) {
      setSelectedSeatNumbers(selectedSeatNumbers.filter((s) => s !== seat.seatNumber));
    } else {
      if (selectedSeatNumbers.length >= 6) {
        toast.warning('Maximum 6 seats per booking.');
        return;
      }
      setSelectedSeatNumbers([...selectedSeatNumbers, seat.seatNumber]);
    }
  };

  const totalFare = selectedSeatNumbers.reduce((sum, seatNum) => {
    const seatObj = bus.seats.find((s) => s.seatNumber === seatNum);
    return sum + (seatObj ? seatObj.priceNPR : bus.priceNPR);
  }, 0);

  // Group seats by row for layout rendering
  const maxRow = Math.max(...bus.seats.map((s) => s.row));
  const isSofa2x1 = bus.busType.includes('Sofa');

  return (
    <div className="min-h-screen bg-surface-warm py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <div className="pb-6 border-b border-line">
          <Link
            to="/search/bus"
            className="inline-flex items-center gap-2 text-xs font-bold text-ink-primary hover:text-brand-blue transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Tourist Bus Schedules</span>
          </Link>
        </div>

        {/* Header Route & Coach Summary */}
        <div className="pt-6 pb-6">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-navy text-white">
              {bus.busType}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-blue-subtle text-brand-blue">
              Coach #{bus.busNumber}
            </span>
            {bus.featured && (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-feedback-warning-subtle text-feedback-warning">
                ★ Top Rated Tourist Fleet
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-ink-primary tracking-tight">
            {bus.operator}
          </h1>

          <div className="mt-4 p-5 rounded-3xl bg-white border border-line shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center justify-between sm:justify-start gap-3 sm:gap-6">
              <div className="min-w-0">
                <div className="text-xs text-ink-muted font-semibold">Departure</div>
                <div className="text-lg sm:text-xl font-black text-ink-primary whitespace-nowrap">{bus.departureTime}</div>
                <div className="text-xs font-bold text-ink-secondary">{bus.from}</div>
                <div className="text-[11px] text-ink-muted">{bus.departureStation}</div>
              </div>

              <div className="flex flex-col items-center shrink-0">
                <span className="text-[11px] font-bold text-ink-muted mb-1 whitespace-nowrap">{bus.duration}</span>
                <div className="w-16 sm:w-28 h-[2px] bg-line flex items-center justify-between">
                  <span className="w-2 h-2 rounded-full bg-brand-navy"></span>
                  <Bus className="w-3.5 h-3.5 text-brand-orange" />
                  <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
                </div>
                <span className="text-[10px] text-feedback-success font-bold mt-1 whitespace-nowrap">Air Suspended</span>
              </div>

              <div className="min-w-0 text-right sm:text-left">
                <div className="text-xs text-ink-muted font-semibold whitespace-nowrap">Est. Arrival</div>
                <div className="text-lg sm:text-xl font-black text-ink-primary whitespace-nowrap">{bus.arrivalTime}</div>
                <div className="text-xs font-bold text-ink-secondary">{bus.to}</div>
                <div className="text-[11px] text-ink-muted">{bus.arrivalStation}</div>
              </div>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-line pt-4 md:pt-0 md:pl-6">
              <div className="text-xs text-ink-muted">Standard Fare</div>
              <div className="text-2xl font-black text-ink-primary">{formatNPR(bus.priceNPR)}</div>
              <div className="text-[11px] text-feedback-success font-semibold">Snack box & mineral water included</div>
            </div>
          </div>
        </div>

        {/* Seat Selection & Booking Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-6">
          
          {/* Left Column: Interactive Seat Layout */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-line shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-line">
              <div>
                <h2 className="text-xl font-black text-ink-primary">Select Your Seat(s)</h2>
                <p className="text-xs text-ink-muted mt-0.5">
                  Click on an available seat to lock your reservation.
                </p>
              </div>

              {/* Seat Legend */}
              <div className="flex items-center gap-4 text-xs font-semibold">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-md border-2 border-line-strong bg-white"></span>
                  <span className="text-ink-secondary">Available</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-md bg-brand-primary text-white flex items-center justify-center text-[10px]">✓</span>
                  <span className="text-ink-primary">Selected</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-md bg-slate-200 text-slate-400"></span>
                  <span className="text-ink-muted">Booked</span>
                </div>
              </div>
            </div>

            {/* Coach Cabin Visualization */}
            <div className="mt-8 max-w-sm mx-auto bg-surface-secondary p-6 rounded-3xl border-2 border-dashed border-line-strong relative">
              
              {/* Front Dashboard & Steering */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b-2 border-line text-xs font-bold text-ink-muted">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-ink-primary">
                    <Disc className="w-4 h-4" />
                  </span>
                  <span>Driver Cabin</span>
                </div>
                <div className="text-[11px] text-ink-secondary bg-white px-2.5 py-1 rounded-lg border border-line">
                  Door Entrance
                </div>
              </div>

              {/* Seats Grid */}
              <div className="space-y-3">
                {Array.from({ length: maxRow }).map((_, rIdx) => {
                  const rowNum = rIdx + 1;
                  const rowSeats = bus.seats.filter((s) => s.row === rowNum);

                  return (
                    <div key={rowNum} className="flex items-center justify-between gap-2">
                      
                      {/* Left Pair (Columns 0, 1) */}
                      <div className="flex items-center gap-2">
                        {rowSeats.filter((s) => s.col <= 1).map((seat) => {
                          const isSelected = selectedSeatNumbers.includes(seat.seatNumber);
                          return (
                            <button
                              key={seat.seatNumber}
                              type="button"
                              onClick={() => toggleSeat(seat)}
                              disabled={seat.isBooked}
                              className={`w-11 h-12 rounded-xl text-xs font-bold flex flex-col items-center justify-center transition-all ${
                                seat.isBooked
                                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                  : isSelected
                                  ? 'bg-brand-primary text-white shadow-md scale-105 ring-2 ring-brand-orange/30'
                                  : 'bg-white border-2 border-line-strong text-ink-primary hover:border-brand-orange hover:bg-brand-orange-subtle/20'
                              }`}
                            >
                              <Armchair className="w-3.5 h-3.5 mb-0.5" />
                              <span>{seat.seatNumber}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Walkway Aisle */}
                      <div className="text-[10px] text-slate-400 font-mono tracking-widest px-2">
                        {rowNum}
                      </div>

                      {/* Right Single (VIP Sofa) or Right Pair (Standard 2x2) */}
                      <div className="flex items-center gap-2">
                        {rowSeats.filter((s) => s.col >= 2).map((seat) => {
                          const isSelected = selectedSeatNumbers.includes(seat.seatNumber);
                          return (
                            <button
                              key={seat.seatNumber}
                              type="button"
                              onClick={() => toggleSeat(seat)}
                              disabled={seat.isBooked}
                              className={`w-11 h-12 rounded-xl text-xs font-bold flex flex-col items-center justify-center transition-all ${
                                seat.isBooked
                                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                  : isSelected
                                  ? 'bg-brand-primary text-white shadow-md scale-105 ring-2 ring-brand-orange/30'
                                  : 'bg-white border-2 border-line-strong text-ink-primary hover:border-brand-orange hover:bg-brand-orange-subtle/20'
                              }`}
                            >
                              <Armchair className="w-3.5 h-3.5 mb-0.5" />
                              <span>{seat.seatNumber}</span>
                            </button>
                          );
                        })}
                      </div>

                    </div>
                  );
                })}
              </div>

              {/* Rear info */}
              <div className="text-center text-[10px] text-ink-muted font-semibold mt-6 pt-4 border-t border-line">
                Rear Emergency Exit • Luggage Deck Below
              </div>

            </div>

            {/* Coach Amenities */}
            <div className="mt-8 pt-6 border-t border-line">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink-primary mb-3">
                Onboard Amenities & Inclusions
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-ink-secondary">
                {bus.amenities.map((a, i) => (
                  <div key={i} className="flex items-center gap-1.5 font-medium">
                    <Check className="w-3.5 h-3.5 text-feedback-success shrink-0" />
                    <span>{a}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Fare Calculation & Passenger CTA */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 bg-white rounded-3xl p-6 sm:p-7 border border-line shadow-card space-y-6">
              
              <div className="pb-4 border-b border-line">
                <h3 className="text-lg font-black text-ink-primary">Trip Fare Summary</h3>
                <div className="text-xs text-ink-muted mt-0.5">
                  Route: {bus.from} ➔ {bus.to} • Departure: {travelDate}
                </div>
              </div>

              {/* Travel Date Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5">
                  Travel Date
                </label>
                <div className="flex items-center gap-2 p-3 rounded-2xl border border-line bg-surface">
                  <Calendar className="w-4 h-4 text-brand-blue shrink-0" />
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    aria-label="Bus travel date"
                    className="w-full bg-transparent text-sm font-bold text-ink-primary focus:outline-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Selected Seats Badges */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
                  Selected Seats ({selectedSeatNumbers.length})
                </label>
                {selectedSeatNumbers.length === 0 ? (
                  <p className="text-xs text-ink-secondary p-3 rounded-xl bg-surface-secondary border border-dashed border-line-strong">
                    No seats selected yet. Tap an available seat on the coach layout.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {selectedSeatNumbers.map((seatNum) => (
                      <span
                        key={seatNum}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-orange-subtle border border-brand-orange/30 text-brand-orange font-bold text-xs"
                      >
                        <Armchair className="w-3.5 h-3.5" />
                        <span>Seat {seatNum}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Boarding Point Info */}
              <div className="p-4 rounded-2xl bg-surface-secondary border border-line text-xs text-ink-secondary space-y-1">
                <div className="font-bold text-ink-primary flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Boarding Station:</span>
                </div>
                <p className="font-semibold text-ink-primary">{bus.departureStation}</p>
                <p className="text-[11px] text-ink-muted">
                  Please arrive 25 minutes prior to {bus.departureTime} departure on {travelDate}.
                </p>
              </div>

              {/* Fare Calculation */}
              <div className="space-y-2 pt-2 border-t border-line text-xs text-ink-secondary">
                <div className="flex justify-between">
                  <span>Base Coach Fare ({selectedSeatNumbers.length} seat[s])</span>
                  <span className="font-semibold text-ink-primary">{formatNPR(totalFare)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Highway Toll & Insurance</span>
                  <span className="font-semibold text-feedback-success">Included</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-line text-sm font-bold text-ink-primary">
                  <span>Total Amount (NPR)</span>
                  <span className="text-xl font-black text-brand-orange">{formatNPR(totalFare)}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={selectedSeatNumbers.length === 0 || !travelDate}
                onClick={() => onProceedCheckout(bus, selectedSeatNumbers, totalFare, travelDate)}
                className="w-full py-4 rounded-2xl bg-brand-primary hover:bg-brand-primary-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md transition-all active:scale-[0.98]"
              >
                {selectedSeatNumbers.length === 0
                  ? 'Select at least 1 seat'
                  : `Proceed to Book Seats (${selectedSeatNumbers.length})`}
              </button>

              <div className="text-[11px] text-center text-ink-muted flex items-center justify-center gap-1.5">
                <Ticket className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                <span>SMS & E-Ticket Voucher sent instantly • Show on boarding</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

