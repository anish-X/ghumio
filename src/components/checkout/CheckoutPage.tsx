import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { 
  ShieldCheck, 
  ArrowLeft, 
  Lock, 
  QrCode, 
  CreditCard, 
  Wallet, 
  Building, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  MapPin,
  Calendar,
  Users,
  Armchair
} from 'lucide-react';
import { BookingRecord, TourItem, HotelItem, BusItem, ActivityItem } from '../../types';
import { formatNPR } from '../../lib/utils';
import { toast } from 'sonner';
import { useBookings } from '../../context/BookingsContext';
import { NotFoundPage } from '../common/NotFoundPage';

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { checkoutDraft, addBooking, setCheckoutDraft } = useBookings();

  // Form fields
  const [fullName, setFullName] = useState('Aarav Sharma');
  const [email, setEmail] = useState('aarav.sharma@example.com');
  const [phone, setPhone] = useState('+977 9841234567');
  const [nationality, setNationality] = useState('Nepali');
  const [specialRequests, setSpecialRequests] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(0);

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState<'fonepay' | 'esewa' | 'khalti' | 'card' | 'pay_at_desk'>('fonepay');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!checkoutDraft) {
    return (
      <NotFoundPage
        title="No active checkout session"
        description="Please choose a tour, hotel room, bus seat, or activity first to proceed to checkout."
        backTo="/"
        backLabel="Browse Marketplace"
      />
    );
  }

  const { itemType, itemData, prefillData = {} } = checkoutDraft;

  // Calculation based on itemType
  const title =
    itemType === 'bus'
      ? (itemData as BusItem).operator
      : (itemData as TourItem | HotelItem | ActivityItem).title;
  const image = itemData.images?.[0] || '/assets/placeholders/ghumio-placeholder.svg';
  const destination =
    itemType === 'bus'
      ? (itemData as BusItem).to
      : (itemData as TourItem | HotelItem | ActivityItem).destination;
  const travelDate = prefillData.date || prefillData.checkIn || '2026-11-15';
  const returnDate = prefillData.checkOut || undefined;

  let baseAmount = 0;
  let quantityText = '';

  if (itemType === 'tours') {
    const trekkers = prefillData.travelers || 2;
    baseAmount = (itemData as TourItem).priceNPR * trekkers;
    quantityText = `${trekkers} Adult Trekker(s)`;
  } else if (itemType === 'hotels') {
    const nights = prefillData.nights || 3;
    const roomPrice = prefillData.room?.priceNPR || (itemData as HotelItem).startingPriceNPR;
    baseAmount = roomPrice * nights;
    quantityText = `${prefillData.room?.name || 'Selected Room'} (${nights} Nights)`;
  } else if (itemType === 'bus') {
    const seats = prefillData.seats || [];
    baseAmount = prefillData.totalFare || (itemData as BusItem).priceNPR * Math.max(1, seats.length);
    quantityText = `${seats.length} VIP Seat(s): ${seats.join(', ')}`;
  } else {
    const count = prefillData.participants || 1;
    baseAmount = (itemData as ActivityItem).priceNPR * count;
    quantityText = `${count} Participant(s) • ${prefillData.timeSlot || '09:30 AM'}`;
  }

  const taxesFee = Math.round(baseAmount * 0.05); // 5% service & conservation permit processing
  const totalAmount = baseAmount + taxesFee - discountApplied;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'GHUMIO2026' || promoCode.trim().toUpperCase() === 'NAMASTE') {
      const discount = Math.min(2000, Math.round(baseAmount * 0.1));
      setDiscountApplied(discount);
      toast.success(`Coupon code ${promoCode.toUpperCase()} applied! You saved ${formatNPR(discount)}.`);
    } else {
      toast.error('Invalid coupon. Try using GHUMIO2026 for a prototype discount.');
    }
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !email || !phone) {
      toast.error('Please complete all required traveler contact fields.');
      return;
    }

    setIsProcessing(true);

    // Simulate payment transaction
    setTimeout(() => {
      setIsProcessing(false);

      const newBooking: BookingRecord = {
        id: `book-gh-${Date.now().toString().slice(-4)}`,
        bookingCode: `GHM-${Math.floor(100000 + Math.random() * 900000)}`,
        serviceType: itemType,
        itemId: itemData.id,
        itemTitle: title,
        itemImage: image,
        destination: destination,
        travelDate: travelDate,
        returnDate: returnDate,
        quantityText: quantityText,
        selectedSeats: prefillData.seats,
        selectedRoomName: prefillData.room?.name,
        traveler: {
          fullName,
          email,
          phone,
          nationality,
          specialRequests
        },
        pricing: {
          baseAmountNPR: baseAmount,
          taxesAndServiceFeeNPR: taxesFee,
          discountNPR: discountApplied,
          totalAmountNPR: totalAmount
        },
        paymentMethod,
        paymentStatus: paymentMethod === 'pay_at_desk' ? 'pending' : 'paid',
        status: 'confirmed',
        confirmationType: 'instant',
        createdAt: new Date().toISOString().split('T')[0]
      };

      addBooking(newBooking);
      setCheckoutDraft(null);
      toast.success('Simulated booking confirmed! Voucher generated.');
      navigate(`/bookings/${encodeURIComponent(newBooking.id)}/success`);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-surface-warm py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation */}
        <div className="pb-6 border-b border-line flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-ink-primary hover:text-brand-blue transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Cancel and return to marketplace</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-bold text-feedback-success">
            <ShieldCheck className="w-4 h-4" />
            <span>Secure 256-Bit SSL Checkout</span>
          </div>
        </div>

        {/* Header */}
        <div className="pt-6 pb-8">
          <h1 className="text-2xl sm:text-3xl font-black text-ink-primary tracking-tight">
            Review Booking & Confirm
          </h1>
          <p className="text-xs sm:text-sm text-ink-secondary mt-1">
            Complete traveler contact details and select payment option to finalize your reservation.
          </p>
        </div>

        <form onSubmit={handleSubmitPayment} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Traveler Info & Payment Methods */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Traveler Information Form */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-line shadow-sm">
              <h2 className="text-lg font-black text-ink-primary mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-brand-orange" />
                <span>Primary Traveler / Contact Details</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-ink-primary mb-1">
                    Full Name (As on Passport / Citizenship) *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-line text-sm text-ink-primary font-semibold focus:outline-none focus:border-brand-orange"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink-primary mb-1">
                    Email Address (For E-Ticket & Voucher) *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-line text-sm text-ink-primary font-semibold focus:outline-none focus:border-brand-orange"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink-primary mb-1">
                    Mobile Phone (Nepal WhatsApp / SMS) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-line text-sm text-ink-primary font-semibold focus:outline-none focus:border-brand-orange"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink-primary mb-1">
                    Nationality
                  </label>
                  <select
                    value={nationality}
                    onChange={(e) => setNationality(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-line text-sm text-ink-primary font-semibold focus:outline-none focus:border-brand-orange"
                  >
                    <option value="Nepali">Nepali Citizen</option>
                    <option value="International">International Tourist</option>
                    <option value="SAARC">SAARC Resident</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-ink-primary mb-1">
                    Special Requests / Dietary Requirements (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="e.g. Vegetarian meal during trek, window seat preference, late arrival notes..."
                    className="w-full px-4 py-2.5 rounded-xl border border-line text-xs text-ink-primary focus:outline-none focus:border-brand-orange"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-line shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-ink-primary flex items-center gap-2">
                  <Lock className="w-5 h-5 text-feedback-success" />
                  <span>Choose Payment Method</span>
                </h2>
                <span className="text-[11px] font-bold text-brand-yellow bg-feedback-warning-subtle px-2.5 py-1 rounded-full">
                  Prototype Sandbox
                </span>
              </div>

              {/* Payment Options Grid */}
              <div className="space-y-3">
                
                {/* Fonepay QR */}
                <label className={`flex flex-col gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'fonepay' ? 'border-brand-orange bg-brand-orange-subtle/20 shadow-sm' : 'border-line hover:border-line-strong'
                }`}>
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="payMethod"
                      checked={paymentMethod === 'fonepay'}
                      onChange={() => setPaymentMethod('fonepay')}
                      className="mt-1 accent-brand-primary"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-ink-primary">Fonepay QR (Recommended in Nepal)</span>
                        <span className="text-[11px] font-bold text-brand-cyan-text bg-brand-cyan-subtle px-2 py-0.5 rounded-md">Instant Lock</span>
                      </div>
                      <p className="text-xs text-ink-secondary mt-0.5">
                        Scan QR directly from Global IME, Nabil, NIC Asia, Everest, or any Nepal bank mobile banking app.
                      </p>
                    </div>
                  </div>

                  {paymentMethod === 'fonepay' && (
                    <div className="mt-2 p-4 bg-white rounded-2xl border border-brand-orange/30 flex flex-col sm:flex-row items-center gap-4 animate-in fade-in-50">
                      <div className="w-24 h-24 bg-brand-navy text-white rounded-xl flex flex-col items-center justify-center p-1.5 shadow-sm">
                        <QrCode className="w-16 h-16 text-brand-cyan-text" />
                        <span className="text-[8px] font-bold tracking-wider text-slate-300 uppercase">Fonepay Test</span>
                      </div>
                      <div className="text-xs text-ink-secondary text-center sm:text-left space-y-1">
                        <div className="font-bold text-ink-primary">Ghumio Merchant Terminal #NP-88219</div>
                        <div>Amount: <strong className="text-brand-orange">{formatNPR(totalAmount)}</strong></div>
                        <div className="text-[11px] text-feedback-success font-semibold">
                          ✓ Dynamic Nepal Pay QR generated. Click "Confirm & Pay" below to simulate scan authorization.
                        </div>
                      </div>
                    </div>
                  )}
                </label>

                {/* eSewa */}
                <label className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'esewa' ? 'border-brand-orange bg-brand-orange-subtle/20' : 'border-line hover:border-line-strong'
                }`}>
                  <input
                    type="radio"
                    name="payMethod"
                    checked={paymentMethod === 'esewa'}
                    onChange={() => setPaymentMethod('esewa')}
                    className="mt-1 accent-brand-primary"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-ink-primary">eSewa Mobile Wallet</span>
                      <span className="text-[11px] font-bold text-feedback-success bg-feedback-success-subtle px-2 py-0.5 rounded-md">Nepal Wallet</span>
                    </div>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      Direct digital settlement with your registered eSewa mobile ID.
                    </p>
                  </div>
                </label>

                {/* Khalti */}
                <label className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'khalti' ? 'border-brand-orange bg-brand-orange-subtle/20' : 'border-line hover:border-line-strong'
                }`}>
                  <input
                    type="radio"
                    name="payMethod"
                    checked={paymentMethod === 'khalti'}
                    onChange={() => setPaymentMethod('khalti')}
                    className="mt-1 accent-brand-primary"
                  />
                  <div className="flex-1">
                    <span className="font-bold text-sm text-ink-primary">Khalti Digital Wallet</span>
                    <p className="text-xs text-ink-secondary mt-0.5">Pay via Khalti balance or Khalti bank portal.</p>
                  </div>
                </label>

                {/* Credit / Debit Card */}
                <label className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'card' ? 'border-brand-orange bg-brand-orange-subtle/20' : 'border-line hover:border-line-strong'
                }`}>
                  <input
                    type="radio"
                    name="payMethod"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="mt-1 accent-brand-primary"
                  />
                  <div className="flex-1">
                    <span className="font-bold text-sm text-ink-primary">Credit / Debit Card (Visa / Mastercard)</span>
                    <p className="text-xs text-ink-secondary mt-0.5">Supports both domestic SCT and international foreign cards.</p>
                  </div>
                </label>

                {/* Pay at Desk */}
                <label className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'pay_at_desk' ? 'border-brand-orange bg-brand-orange-subtle/20' : 'border-line hover:border-line-strong'
                }`}>
                  <input
                    type="radio"
                    name="payMethod"
                    checked={paymentMethod === 'pay_at_desk'}
                    onChange={() => setPaymentMethod('pay_at_desk')}
                    className="mt-1 accent-brand-primary"
                  />
                  <div className="flex-1">
                    <span className="font-bold text-sm text-ink-primary">Pay at Departure Desk / Hotel Check-in</span>
                    <p className="text-xs text-ink-secondary mt-0.5">Reserve online; pay cash in NPR directly to the bus or hotel counter.</p>
                  </div>
                </label>

              </div>

              {/* Prototype Simulation Notice */}
              <div className="p-3.5 rounded-2xl bg-surface-secondary border border-line text-xs text-ink-secondary flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5" />
                <span>
                  <strong>Prototype Simulation Mode:</strong> Submitting will instantly simulate an authorized transaction and create a valid test voucher. No actual funds are deducted.
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Order Summary & Total */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 bg-white rounded-3xl p-6 sm:p-7 border border-line shadow-card space-y-6">
              
              <h3 className="text-lg font-black text-ink-primary pb-4 border-b border-line">
                Reservation Summary
              </h3>

              {/* Item Card */}
              <div className="flex items-start gap-4">
                <img
                  src={image}
                  alt={title}
                  className="w-20 h-20 rounded-2xl object-cover border border-line shrink-0"
                />
                <div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-blue-subtle text-brand-blue">
                    {itemType}
                  </span>
                  <h4 className="font-bold text-sm text-ink-primary mt-1 line-clamp-2">
                    {title}
                  </h4>
                  <div className="text-xs text-ink-secondary mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-brand-orange" />
                    <span>{destination}</span>
                  </div>
                </div>
              </div>

              {/* Detail Items */}
              <div className="p-4 rounded-2xl bg-surface-secondary border border-line space-y-2 text-xs text-ink-secondary">
                <div className="flex justify-between">
                  <span>Travel Date:</span>
                  <span className="font-bold text-ink-primary">{travelDate}</span>
                </div>
                {returnDate && (
                  <div className="flex justify-between">
                    <span>Return / Check-out:</span>
                    <span className="font-bold text-ink-primary">{returnDate}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Booking Scope:</span>
                  <span className="font-bold text-ink-primary">{quantityText}</span>
                </div>
              </div>

              {/* Promo Code Input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5">
                  Have a Promo Voucher?
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter GHUMIO2026"
                    className="flex-1 px-3 py-2 rounded-xl border border-line text-xs text-ink-primary font-semibold focus:outline-none focus:border-brand-orange"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-4 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold hover:bg-brand-primary transition-colors"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Price Calculation */}
              <div className="space-y-2.5 pt-4 border-t border-line text-xs text-ink-secondary">
                <div className="flex justify-between">
                  <span>Base Rate</span>
                  <span className="font-semibold text-ink-primary">{formatNPR(baseAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Permits, Taxes & Service Fee</span>
                  <span className="font-semibold text-ink-primary">{formatNPR(taxesFee)}</span>
                </div>
                {discountApplied > 0 && (
                  <div className="flex justify-between text-feedback-success font-bold">
                    <span>Voucher Discount</span>
                    <span>-{formatNPR(discountApplied)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-3 border-t border-line text-base font-black text-ink-primary">
                  <span>Total Due (NPR)</span>
                  <span className="text-xl text-brand-orange">{formatNPR(totalAmount)}</span>
                </div>
              </div>

              {/* Confirm Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 rounded-2xl bg-brand-primary hover:bg-brand-primary-hover disabled:opacity-75 text-white font-bold text-sm shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Authorizing Simulated Voucher...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Confirm & Pay {formatNPR(totalAmount)}</span>
                  </>
                )}
              </button>

              <div className="text-[11px] text-center text-ink-muted">
                By confirming, you agree to Ghumio's Nepal Operator Cancellation Policy.
              </div>

            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
