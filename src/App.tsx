import React, { useEffect, useState } from 'react';
import {
  Link,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router';
import { Toaster } from 'sonner';
import { ShieldAlert } from 'lucide-react';
import {
  ActivityItem,
  BusItem,
  HotelItem,
  HotelRoom,
  ServiceCategory,
  TourItem,
} from './types';
import {
  ACTIVITIES_DATA,
  BUSES_DATA,
  HOTELS_DATA,
  TOURS_DATA,
} from './data/mockData';
import { useBookings } from './context/BookingsContext';
import { useSession, UserRole } from './context/SessionContext';
import { buildSearchPath } from './domain/routing';

// Layout & Common
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { NotFoundPage } from './components/common/NotFoundPage';
import { DevRoleSwitcher } from './components/common/DevRoleSwitcher';

// Home Views
import { HeroSearch } from './components/home/HeroSearch';
import { DestinationGrid } from './components/home/DestinationGrid';
import { FeaturedTours } from './components/home/FeaturedTours';
import { BusRoutesSection } from './components/home/BusRoutesSection';
import { FeaturedStays } from './components/home/FeaturedStays';
import { ActivitiesSection } from './components/home/ActivitiesSection';
import { TrustAndReassurance } from './components/home/TrustAndReassurance';

// Search & Details
import { SearchResultsPage } from './components/search/SearchResultsPage';
import { TourDetailPage } from './components/details/TourDetailPage';
import { HotelDetailPage } from './components/details/HotelDetailPage';
import { BusDetailPage } from './components/details/BusDetailPage';
import { ActivityDetailPage } from './components/details/ActivityDetailPage';

// Booking & Account
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { BookingSuccessPage } from './components/checkout/BookingSuccessPage';
import { MyTripsPage } from './components/account/MyTripsPage';
import { ProfilePage } from './components/account/ProfilePage';

// Portals
import { SupplierPortalPage } from './components/supplier/SupplierPortalPage';
import { AdminDashboardPage } from './components/admin/AdminDashboardPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const DocumentTitleSync: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const base = 'Ghumio — Nepal Travel Marketplace';
    if (pathname === '/') {
      document.title = 'Ghumio — Discover & Book Nepal: Tours, Stays, Buses & Activities';
      return;
    }
    if (pathname.startsWith('/search/tours')) {
      document.title = `Himalayan Tours & Treks | ${base}`;
    } else if (pathname.startsWith('/search/hotels')) {
      document.title = `Hotels & Lakeside Stays | ${base}`;
    } else if (pathname.startsWith('/search/bus')) {
      document.title = `Tourist Bus Tickets | ${base}`;
    } else if (pathname.startsWith('/search/activities')) {
      document.title = `Nepal Activities & Adventures | ${base}`;
    } else if (pathname.startsWith('/tours/')) {
      const id = decodeURIComponent(pathname.replace('/tours/', ''));
      const tour = TOURS_DATA.find((t) => t.id === id);
      document.title = tour ? `${tour.title} | Ghumio` : `Tour Not Found | Ghumio`;
    } else if (pathname.startsWith('/hotels/')) {
      const id = decodeURIComponent(pathname.replace('/hotels/', ''));
      const hotel = HOTELS_DATA.find((h) => h.id === id);
      document.title = hotel ? `${hotel.title} | Ghumio` : `Stay Not Found | Ghumio`;
    } else if (pathname.startsWith('/buses/')) {
      const id = decodeURIComponent(pathname.replace('/buses/', ''));
      const bus = BUSES_DATA.find((b) => b.id === id);
      document.title = bus ? `${bus.operator} (${bus.from} to ${bus.to}) | Ghumio` : `Bus Not Found | Ghumio`;
    } else if (pathname.startsWith('/activities/')) {
      const id = decodeURIComponent(pathname.replace('/activities/', ''));
      const act = ACTIVITIES_DATA.find((a) => a.id === id);
      document.title = act ? `${act.title} | Ghumio` : `Activity Not Found | Ghumio`;
    } else if (pathname === '/checkout') {
      document.title = `Checkout | ${base}`;
    } else if (pathname.startsWith('/bookings/')) {
      document.title = `Booking Confirmed | ${base}`;
    } else if (pathname === '/trips') {
      document.title = `My Trips & Reservations | ${base}`;
    } else if (pathname === '/profile') {
      document.title = `Customer Profile | ${base}`;
    } else if (pathname.startsWith('/partner')) {
      document.title = `Supplier Portal | Ghumio`;
    } else if (pathname.startsWith('/admin')) {
      document.title = `Operations Admin | Ghumio`;
    } else {
      document.title = `Page Not Found | ${base}`;
    }
  }, [pathname]);

  return null;
};

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleSearch = (category: ServiceCategory, query?: string, destination?: string) => {
    navigate(buildSearchPath(category, { query, destination }));
  };

  return (
    <>
      <HeroSearch onSearch={handleSearch} />
      <DestinationGrid
        onSelectDestination={(dest) => handleSearch('tours', dest, dest)}
      />
      <FeaturedTours
        onSelectTour={(id) => navigate(`/tours/${encodeURIComponent(id)}`)}
        onExploreMore={() => navigate('/search/tours')}
      />
      <BusRoutesSection
        onSelectBus={(id) => navigate(`/buses/${encodeURIComponent(id)}`)}
        onExploreMore={() => navigate('/search/bus')}
      />
      <FeaturedStays
        onSelectHotel={(id) => navigate(`/hotels/${encodeURIComponent(id)}`)}
        onExploreMore={() => navigate('/search/hotels')}
      />
      <ActivitiesSection
        onSelectActivity={(id) => navigate(`/activities/${encodeURIComponent(id)}`)}
        onExploreMore={() => navigate('/search/activities')}
      />
      <TrustAndReassurance />
    </>
  );
};

const TourRoute: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setCheckoutDraft } = useBookings();
  const tour = TOURS_DATA.find((t) => t.id === id);

  if (!tour) {
    return (
      <NotFoundPage
        title="Tour not found"
        description="We couldn't find that tour or trek package. Browse our active Nepal tours instead."
        backTo="/search/tours"
        backLabel="Browse Tours"
      />
    );
  }

  const handleProceed = (selectedTour: TourItem, date: string, travelers: number) => {
    setCheckoutDraft({
      itemType: 'tours',
      itemData: selectedTour,
      prefillData: { date, travelers },
    });
    navigate('/checkout');
  };

  return <TourDetailPage tour={tour} onProceedCheckout={handleProceed} />;
};

const HotelRoute: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setCheckoutDraft } = useBookings();
  const hotel = HOTELS_DATA.find((h) => h.id === id);

  if (!hotel) {
    return (
      <NotFoundPage
        title="Stay not found"
        description="We couldn't find that hotel or boutique stay. Explore available stays across Nepal."
        backTo="/search/hotels"
        backLabel="Browse Hotels"
      />
    );
  }

  const handleProceed = (
    selectedHotel: HotelItem,
    room: HotelRoom,
    checkIn: string,
    checkOut: string,
    nights: number
  ) => {
    setCheckoutDraft({
      itemType: 'hotels',
      itemData: selectedHotel,
      prefillData: { room, checkIn, checkOut, nights },
    });
    navigate('/checkout');
  };

  return <HotelDetailPage hotel={hotel} onProceedCheckout={handleProceed} />;
};

const BusRoute: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setCheckoutDraft } = useBookings();
  const bus = BUSES_DATA.find((b) => b.id === id);

  if (!bus) {
    return (
      <NotFoundPage
        title="Bus route not found"
        description="We couldn't find that tourist bus schedule. View active routes across Nepal."
        backTo="/search/bus"
        backLabel="Browse Bus Routes"
      />
    );
  }

  const initialDate = searchParams.get('date') || undefined;

  const handleProceed = (
    selectedBus: BusItem,
    selectedSeatNumbers: string[],
    totalFare: number,
    date: string
  ) => {
    setCheckoutDraft({
      itemType: 'bus',
      itemData: selectedBus,
      prefillData: { seats: selectedSeatNumbers, totalFare, date },
    });
    navigate('/checkout');
  };

  return (
    <BusDetailPage
      bus={bus}
      initialTravelDate={initialDate}
      onProceedCheckout={handleProceed}
    />
  );
};

const ActivityRoute: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setCheckoutDraft } = useBookings();
  const activity = ACTIVITIES_DATA.find((a) => a.id === id);

  if (!activity) {
    return (
      <NotFoundPage
        title="Activity not found"
        description="We couldn't find that adventure activity. Browse available Nepal activities."
        backTo="/search/activities"
        backLabel="Browse Activities"
      />
    );
  }

  const handleProceed = (
    selectedActivity: ActivityItem,
    date: string,
    timeSlot: string,
    participants: number
  ) => {
    setCheckoutDraft({
      itemType: 'activities',
      itemData: selectedActivity,
      prefillData: { date, timeSlot, participants },
    });
    navigate('/checkout');
  };

  return <ActivityDetailPage activity={activity} onProceedCheckout={handleProceed} />;
};

const RoleGuard: React.FC<{ requiredRole: UserRole; children: React.ReactNode }> = ({
  requiredRole,
  children,
}) => {
  const { role } = useSession();

  if (role !== requiredRole) {
    return (
      <div className="min-h-[70vh] bg-[#FFFCF7] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-2xl border border-[#E8EAF0] p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-[#FFF4EE] text-[#F45B18] flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-[#101D45]">
            Restricted Portal
          </h1>
          <p className="text-sm text-[#657084] mt-2 leading-relaxed">
            This area is reserved for <span className="font-semibold text-[#101D45] capitalize">{requiredRole}</span> accounts.
            {import.meta.env.DEV
              ? ' Use the Dev Role switcher in the bottom-left corner to preview this portal.'
              : ''}
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#101D45] hover:bg-[#1A2A5E] text-white text-sm font-semibold transition-colors"
            >
              Return to Marketplace
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export function App() {
  const { pathname } = useLocation();
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1023px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobileViewport(e.matches);
    setIsMobileViewport(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isDedicatedPortal =
    pathname.startsWith('/partner') || pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFCF7] text-[#101D45] selection:bg-[#F45B18]/15 selection:text-[#F45B18]">
      <ScrollToTop />
      <DocumentTitleSync />
      <Toaster
        position={isMobileViewport ? 'bottom-center' : 'top-right'}
        offset={{ top: 92 }}
        mobileOffset={{ bottom: 'calc(5.5rem + env(safe-area-inset-bottom))', left: 16, right: 16 }}
        richColors
      />

      {!isDedicatedPortal && <Header />}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search/:category" element={<SearchResultsPage />} />
          <Route path="/tours/:id" element={<TourRoute />} />
          <Route path="/hotels/:id" element={<HotelRoute />} />
          <Route path="/buses/:id" element={<BusRoute />} />
          <Route path="/activities/:id" element={<ActivityRoute />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/bookings/:id/success" element={<BookingSuccessPage />} />
          <Route path="/trips" element={<MyTripsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route
            path="/partner"
            element={
              <RoleGuard requiredRole="supplier">
                <SupplierPortalPage />
              </RoleGuard>
            }
          />
          <Route
            path="/partner/:tab"
            element={
              <RoleGuard requiredRole="supplier">
                <SupplierPortalPage />
              </RoleGuard>
            }
          />
          <Route
            path="/admin"
            element={
              <RoleGuard requiredRole="admin">
                <AdminDashboardPage />
              </RoleGuard>
            }
          />
          <Route
            path="/admin/:tab"
            element={
              <RoleGuard requiredRole="admin">
                <AdminDashboardPage />
              </RoleGuard>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {!isDedicatedPortal && <Footer />}
      <DevRoleSwitcher />
    </div>
  );
}

export default App;
