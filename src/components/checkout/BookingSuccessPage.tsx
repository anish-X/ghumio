import React from 'react';
import { Link, useParams } from 'react-router';
import { 
  CheckCircle2, 
  Download, 
  Printer, 
  MapPin, 
  QrCode, 
  Luggage, 
  ArrowRight,
} from 'lucide-react';
import { formatNPR } from '../../lib/utils';
import { toast } from 'sonner';
import { useBookings } from '../../context/BookingsContext';
import { NotFoundPage } from '../common/NotFoundPage';

export const BookingSuccessPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getBookingById } = useBookings();
  const booking = id ? getBookingById(id) : undefined;

  if (!booking) {
    return (
      <NotFoundPage
        title="Booking reference not found"
        description="We could not locate that booking confirmation. View your saved trips or return home."
        backTo="/trips"
        backLabel="Go to My Trips"
      />
    );
  }
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadVoucher = () => {
    toast.success(`Digital E-Voucher (${booking.bookingCode}.pdf) saved to downloads.`);
  };

  return (
    <div className="min-h-screen bg-surface-warm py-10 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Success Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-line shadow-card text-center">
          
          <div className="w-16 h-16 rounded-full bg-feedback-success-subtle text-feedback-success mx-auto flex items-center justify-center mb-4">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-bold bg-feedback-success-subtle text-feedback-success inline-block mb-2">
            ✓ Instant Booking Confirmed
          </span>

          <h1 className="text-2xl sm:text-3xl font-black text-ink-primary tracking-tight">
            Thank you, {booking.traveler.fullName}!
          </h1>

          <p className="text-xs sm:text-sm text-ink-secondary mt-1">
            Your booking confirmation has been issued and sent to <strong>{booking.traveler.email}</strong>.
          </p>

          {/* Reference Banner */}
          <div className="my-6 p-4 rounded-2xl bg-surface-secondary border border-line flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <div className="text-xs text-ink-muted font-semibold">Ghumio Booking Reference</div>
              <div className="text-xl font-mono font-black text-ink-primary">{booking.bookingCode}</div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadVoucher}
                className="px-3.5 py-2 rounded-xl bg-white border border-line text-xs font-bold text-ink-primary hover:bg-surface-subtle flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF Voucher</span>
              </button>
              <button
                onClick={handlePrint}
                className="px-3.5 py-2 rounded-xl bg-white border border-line text-xs font-bold text-ink-primary hover:bg-surface-subtle flex items-center gap-1.5 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
            </div>
          </div>

          {/* Booking Summary Box */}
          <div className="text-left p-6 rounded-2xl border border-line bg-white space-y-4">
            <div className="flex items-start gap-4 pb-4 border-b border-line">
              {booking.itemImage && (
                <img
                  src={booking.itemImage}
                  alt={booking.itemTitle}
                  className="w-16 h-16 rounded-xl object-cover border border-line shrink-0"
                />
              )}
              <div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-blue-subtle text-brand-blue">
                  {booking.serviceType}
                </span>
                <h3 className="font-bold text-base text-ink-primary mt-1">{booking.itemTitle}</h3>
                <div className="text-xs text-ink-secondary flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-brand-orange" />
                  <span>{booking.destination}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs text-ink-secondary">
              <div>
                <div className="text-ink-muted font-medium">Travel Date</div>
                <div className="font-bold text-ink-primary text-sm mt-0.5">{booking.travelDate}</div>
              </div>

              <div>
                <div className="text-ink-muted font-medium">Booking Scope</div>
                <div className="font-bold text-ink-primary text-sm mt-0.5">{booking.quantityText}</div>
              </div>

              <div>
                <div className="text-ink-muted font-medium">Payment Method</div>
                <div className="font-bold text-ink-primary capitalize mt-0.5">{booking.paymentMethod} (Authorized)</div>
              </div>

              <div>
                <div className="text-ink-muted font-medium">Total Amount Paid</div>
                <div className="font-black text-brand-orange text-sm mt-0.5">{formatNPR(booking.pricing.totalAmountNPR)}</div>
              </div>
            </div>

            {/* QR Code Voucher Graphic */}
            <div className="pt-4 border-t border-line flex items-center justify-between">
              <div className="text-xs text-ink-secondary">
                <div className="font-bold text-ink-primary">Check-in QR Code</div>
                <p className="text-[11px] text-ink-muted">Show this code on departure or check-in.</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-slate-900 text-white flex items-center justify-center p-1">
                <QrCode className="w-10 h-10" />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/trips"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-brand-navy hover:bg-brand-navy-light text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <Luggage className="w-4 h-4 text-brand-orange" />
              <span>Go to My Trips</span>
            </Link>

            <Link
              to="/"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white border border-line hover:bg-surface-secondary text-ink-primary font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>Explore More of Nepal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-6 text-[11px] text-ink-muted">
            Need immediate changes? Call our 24/7 Kathmandu operations desk at <strong>+977 1 4412345</strong>.
          </div>

        </div>

      </div>
    </div>
  );
};

