import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ActivityItem,
  BookingRecord,
  BusItem,
  CheckoutPrefill,
  HotelItem,
  ServiceCategory,
  TourItem,
} from '../types';
import { INITIAL_BOOKINGS } from '../data/mockData';

const BOOKINGS_STORAGE_KEY = 'ghumio_mock_bookings_v1';
const CHECKOUT_DRAFT_STORAGE_KEY = 'ghumio_mock_checkout_draft_v1';

export type CheckoutItemData = TourItem | HotelItem | BusItem | ActivityItem;

export interface CheckoutDraft {
  itemType: ServiceCategory;
  itemData: CheckoutItemData;
  prefillData: CheckoutPrefill;
}

interface BookingsContextValue {
  bookings: BookingRecord[];
  activeBookingsCount: number;
  addBooking: (booking: BookingRecord) => void;
  cancelBooking: (bookingId: string) => void;
  getBookingById: (idOrCode: string) => BookingRecord | undefined;
  checkoutDraft: CheckoutDraft | null;
  setCheckoutDraft: (draft: CheckoutDraft | null) => void;
}

const BookingsContext = createContext<BookingsContextValue | null>(null);

function loadInitialBookings(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return INITIAL_BOOKINGS;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as BookingRecord[];
    }
    return INITIAL_BOOKINGS;
  } catch {
    return INITIAL_BOOKINGS;
  }
}

function loadInitialDraft(): CheckoutDraft | null {
  try {
    const raw = localStorage.getItem(CHECKOUT_DRAFT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CheckoutDraft;
  } catch {
    return null;
  }
}

export const BookingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookings, setBookings] = useState<BookingRecord[]>(loadInitialBookings);
  const [checkoutDraft, setCheckoutDraftState] = useState<CheckoutDraft | null>(loadInitialDraft);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors in mock prototype mode
    }
  }, [bookings]);

  const setCheckoutDraft = (draft: CheckoutDraft | null) => {
    setCheckoutDraftState(draft);
    try {
      if (draft) {
        localStorage.setItem(CHECKOUT_DRAFT_STORAGE_KEY, JSON.stringify(draft));
      } else {
        localStorage.removeItem(CHECKOUT_DRAFT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const addBooking = (newBooking: BookingRecord) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const cancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
  };

  const getBookingById = (idOrCode: string) =>
    bookings.find((b) => b.id === idOrCode || b.bookingCode === idOrCode);

  const activeBookingsCount = bookings.filter(
    (b) => b.status === 'confirmed' || b.status === 'pending'
  ).length;

  return (
    <BookingsContext.Provider
      value={{
        bookings,
        activeBookingsCount,
        addBooking,
        cancelBooking,
        getBookingById,
        checkoutDraft,
        setCheckoutDraft,
      }}
    >
      {children}
    </BookingsContext.Provider>
  );
};

export function useBookings(): BookingsContextValue {
  const ctx = useContext(BookingsContext);
  if (!ctx) {
    throw new Error('useBookings must be used within a BookingsProvider');
  }
  return ctx;
}
