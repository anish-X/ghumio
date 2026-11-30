import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { 
  BarChart3, 
  ListPlus, 
  Calendar as CalendarIcon, 
  CreditCard, 
  ArrowLeft, 
  Plus, 
  TrendingUp, 
  X
} from 'lucide-react';
import { SUPPLIER_LISTINGS } from '../../data/mockData';
import { formatNPR } from '../../lib/utils';
import { toast } from 'sonner';
import { Button, Input, Modal, Select } from '../ui';

type SupplierTab = 'overview' | 'listings' | 'availability' | 'finance';
const SUPPLIER_TABS: ReadonlySet<string> = new Set(['overview', 'listings', 'availability', 'finance']);

interface IncomingSupplierBooking {
  id: string;
  refCode: string;
  packageTitle: string;
  travelerName: string;
  travelDate: string;
  amountNPR: number;
  status: string;
  suggestedGuide: string;
  assignedGuide: string | null;
}

const INITIAL_INCOMING_BOOKINGS: IncomingSupplierBooking[] = [
  {
    id: 'sb-1',
    refCode: 'GHM-882190',
    packageTitle: 'Annapurna Circuit Trek (2 Pax)',
    travelerName: 'Aarav Sharma',
    travelDate: '2026-11-15',
    amountNPR: 138850,
    status: 'Confirmed',
    suggestedGuide: 'Ram Sherpa',
    assignedGuide: null,
  },
  {
    id: 'sb-2',
    refCode: 'GHM-771249',
    packageTitle: 'Mardi Himal Ridge (4 Pax)',
    travelerName: 'David Miller (UK)',
    travelDate: '2026-11-20',
    amountNPR: 98000,
    status: 'Confirmed',
    suggestedGuide: 'Pasang Sherpa',
    assignedGuide: null,
  },
];

export const SupplierPortalPage: React.FC = () => {
  const { tab } = useParams<{ tab?: string }>();
  const navigate = useNavigate();
  const activeTab: SupplierTab = tab && SUPPLIER_TABS.has(tab) ? (tab as SupplierTab) : 'overview';
  const [listings, setListings] = useState(SUPPLIER_LISTINGS);
  const [incomingBookings, setIncomingBookings] = useState<IncomingSupplierBooking[]>(INITIAL_INCOMING_BOOKINGS);
  const [listingModalOpen, setListingModalOpen] = useState(false);
  const [editingListingId, setEditingListingId] = useState<string | null>(null);

  // Listing Form (Create / Edit)
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState('Tour');
  const [newPrice, setNewPrice] = useState(35000);
  const [newDestination, setNewDestination] = useState('Pokhara');
  const [newStatus, setNewStatus] = useState('Active');

  const openCreateModal = () => {
    setEditingListingId(null);
    setNewTitle('');
    setNewType('Tour');
    setNewPrice(35000);
    setNewDestination('Pokhara');
    setNewStatus('Active');
    setListingModalOpen(true);
  };

  const openEditModal = (listing: (typeof SUPPLIER_LISTINGS)[number]) => {
    setEditingListingId(listing.id);
    setNewTitle(listing.title);
    setNewType(listing.type);
    setNewPrice(listing.priceNPR);
    setNewStatus(listing.status);
    setListingModalOpen(true);
  };

  const handleSaveListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      toast.error('Listing title is required.');
      return;
    }

    if (editingListingId) {
      setListings((prev) =>
        prev.map((item) =>
          item.id === editingListingId
            ? { ...item, title: newTitle.trim(), type: newType, priceNPR: Number(newPrice), status: newStatus }
            : item
        )
      );
      setListingModalOpen(false);
      setEditingListingId(null);
      toast.success(`Updated "${newTitle.trim()}"`);
      return;
    }

    const created = {
      id: `sup-${Date.now()}`,
      title: newTitle.trim(),
      type: newType,
      priceNPR: Number(newPrice),
      status: newStatus,
      rating: 5.0,
      bookingsCount: 0,
      revenueNPR: 0,
      inventory: 'Available (Daily)'
    };

    setListings([created, ...listings]);
    setListingModalOpen(false);
    setNewTitle('');
    toast.success(`"${created.title}" published to mock catalog.`);
  };

  const handleAssignGuide = (bookingId: string) => {
    const target = incomingBookings.find((b) => b.id === bookingId);
    if (!target) return;
    setIncomingBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, assignedGuide: b.suggestedGuide } : b))
    );
    toast.success(`Guide ${target.suggestedGuide} assigned to booking ${target.refCode}.`);
  };

  const totalRevenue = listings.reduce((sum, l) => sum + l.revenueNPR, 0);
  const totalBookings = listings.reduce((sum, l) => sum + l.bookingsCount, 0);

  return (
    <div className="min-h-screen bg-surface-secondary flex flex-col">
      
      {/* Top Professional Portal Header */}
      <header className="bg-brand-navy text-white border-b border-brand-navy-light px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-1.5 text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Marketplace</span>
            </Link>

            <div className="h-4 w-[1px] bg-white/20 hidden sm:block" />

            <div className="flex items-center gap-2">
              <span className="font-black text-lg text-white">Ghumio</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-brand-primary text-white">
                Supplier Hub
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-white">Highland Sherpa Explorations</div>
              <div className="text-[10px] text-brand-cyan-text">Verified Nepal Operator #NP-8821</div>
            </div>
            <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-xs font-bold text-white">
              HS
            </div>
          </div>

        </div>
      </header>

      {/* Main Portal View with Horizontal Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 w-full flex-1">
        
        {/* Navigation Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-line pb-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto min-w-0 flex-1 pb-1 md:pb-0">
            {([
              { id: 'overview', label: 'Dashboard Overview', icon: <BarChart3 className="w-4 h-4" /> },
              { id: 'listings', label: `My Listings (${listings.length})`, icon: <ListPlus className="w-4 h-4" /> },
              { id: 'availability', label: 'Departure Calendar', icon: <CalendarIcon className="w-4 h-4" /> },
              { id: 'finance', label: 'Earnings & Bank Settlements', icon: <CreditCard className="w-4 h-4" /> },
            ] as { id: SupplierTab; label: string; icon: React.ReactNode }[]).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate(tab.id === 'overview' ? '/partner' : `/partner/${tab.id}`)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-brand-navy text-white shadow-sm'
                      : 'bg-white text-ink-secondary border border-line hover:bg-slate-100'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={openCreateModal}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-bold shadow-sm shrink-0 self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>New Listing</span>
          </button>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-line shadow-sm">
                <div className="text-xs font-bold text-ink-muted uppercase tracking-wider">Gross Booking Revenue</div>
                <div className="text-2xl font-black text-ink-primary mt-1">{formatNPR(totalRevenue)}</div>
                <div className="text-xs text-feedback-success font-semibold mt-2 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>+18.4% from last month</span>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-line shadow-sm">
                <div className="text-xs font-bold text-ink-muted uppercase tracking-wider">Confirmed Bookings</div>
                <div className="text-2xl font-black text-ink-primary mt-1">{totalBookings}</div>
                <div className="text-xs text-ink-secondary mt-2">Across 3 active packages</div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-line shadow-sm">
                <div className="text-xs font-bold text-ink-muted uppercase tracking-wider">Customer Satisfaction</div>
                <div className="text-2xl font-black text-brand-yellow mt-1">4.94 ★</div>
                <div className="text-xs text-ink-secondary mt-2">Based on 176 verified reviews</div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-line shadow-sm">
                <div className="text-xs font-bold text-ink-muted uppercase tracking-wider">Next Bank Payout</div>
                <div className="text-2xl font-black text-feedback-success mt-1">{formatNPR(742000)}</div>
                <div className="text-xs text-ink-muted mt-2">Scheduled Nov 1, 2026 (Nabil Bank)</div>
              </div>
            </div>

            {/* Recent Bookings Table */}
            <div className="bg-white rounded-2xl border border-line shadow-sm overflow-hidden">
              <div className="p-5 border-b border-line flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-base text-ink-primary">Incoming Traveler Bookings</h3>
                  <p className="text-xs text-ink-muted">Real-time customer bookings pending guide assignment</p>
                </div>
                <span className="text-xs font-bold text-brand-blue">3 Pending Reviews</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-surface-secondary text-ink-muted uppercase font-bold border-b border-line">
                    <tr>
                      <th className="py-3 px-5">Ref Code</th>
                      <th className="py-3 px-5">Package Title</th>
                      <th className="py-3 px-5">Traveler Name</th>
                      <th className="py-3 px-5">Travel Date</th>
                      <th className="py-3 px-5">Amount</th>
                      <th className="py-3 px-5">Status</th>
                      <th className="py-3 px-5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line text-ink-primary">
                    {incomingBookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-5 font-mono font-bold text-brand-orange">{booking.refCode}</td>
                        <td className="py-3.5 px-5 font-semibold">{booking.packageTitle}</td>
                        <td className="py-3.5 px-5">{booking.travelerName}</td>
                        <td className="py-3.5 px-5">{booking.travelDate}</td>
                        <td className="py-3.5 px-5 font-bold">{formatNPR(booking.amountNPR)}</td>
                        <td className="py-3.5 px-5">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-feedback-success-subtle text-feedback-success">
                            {booking.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          {booking.assignedGuide ? (
                            <span className="px-2.5 py-1 rounded bg-brand-blue-subtle text-brand-blue font-bold inline-block whitespace-nowrap">
                              Guide: {booking.assignedGuide}
                            </span>
                          ) : (
                            <button 
                              type="button"
                              onClick={() => handleAssignGuide(booking.id)}
                              className="px-2.5 py-1 rounded bg-brand-navy text-white font-bold hover:bg-brand-primary"
                            >
                              Assign Guide
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Listings */}
        {activeTab === 'listings' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-base text-ink-primary">Live Market Listings</h3>
                <p className="text-xs text-ink-muted">Manage your active tour packages, seat allocations, and pricing.</p>
              </div>
              <button
                onClick={openCreateModal}
                className="px-4 py-2 rounded-xl bg-brand-primary text-white font-bold text-xs flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Listing</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-line shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[680px]">
                <thead className="bg-surface-secondary text-ink-muted uppercase font-bold border-b border-line">
                  <tr>
                    <th className="py-3 px-5">Service Title</th>
                    <th className="py-3 px-5">Type</th>
                    <th className="py-3 px-5">Base Price</th>
                    <th className="py-3 px-5">Total Bookings</th>
                    <th className="py-3 px-5">Gross Revenue</th>
                    <th className="py-3 px-5">Status</th>
                    <th className="py-3 px-5 text-right">Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-ink-primary">
                  {listings.map((l) => (
                    <tr key={l.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-5 font-bold">{l.title}</td>
                      <td className="py-3.5 px-5">{l.type}</td>
                      <td className="py-3.5 px-5 font-bold">{formatNPR(l.priceNPR)}</td>
                      <td className="py-3.5 px-5 font-semibold">{l.bookingsCount}</td>
                      <td className="py-3.5 px-5 font-black text-ink-primary">{formatNPR(l.revenueNPR)}</td>
                      <td className="py-3.5 px-5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          l.status === 'Active' ? 'bg-feedback-success-subtle text-feedback-success' : 'bg-feedback-warning-subtle text-feedback-warning'
                        }`}>
                          {l.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(l)}
                          className="px-2.5 py-1 rounded border border-line text-xs font-semibold hover:bg-surface-subtle"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Availability Calendar */}
        {activeTab === 'availability' && (
          <div className="bg-white p-6 rounded-2xl border border-line shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-line">
              <div>
                <h3 className="font-bold text-base text-ink-primary">November 2026 Departure Slots</h3>
                <p className="text-xs text-ink-muted">Click on any calendar day to adjust price or freeze departures.</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className="w-3 h-3 rounded-full bg-feedback-success"></span>
                <span className="text-slate-600">Open for Bookings</span>
                <span className="w-3 h-3 rounded-full bg-feedback-error ml-2"></span>
                <span className="text-slate-600">Locked / Full</span>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center text-xs">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d} className="font-bold text-ink-muted py-2 uppercase tracking-wider">{d}</div>
              ))}
              {Array.from({ length: 30 }).map((_, i) => {
                const day = i + 1;
                const isBusy = day === 7 || day === 14 || day === 21;
                return (
                  <button
                    key={day}
                    onClick={() => toast.info(`Day ${day} Nov: Slots open. Base rate NPR 68,500.`)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isBusy ? 'bg-brand-orange-subtle border-brand-orange/30' : 'bg-surface border-line hover:border-brand-navy'
                    }`}
                  >
                    <div className="font-bold text-ink-primary">{day}</div>
                    <div className="text-[10px] text-ink-secondary mt-1">
                      {isBusy ? '4 slots left' : 'Daily Guide'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 4: Finance */}
        {activeTab === 'finance' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-line shadow-sm">
                <div className="text-xs text-ink-muted font-bold uppercase">Total Lifetime Settlements</div>
                <div className="text-2xl font-black text-ink-primary mt-1">{formatNPR(totalRevenue * 0.9)}</div>
                <div className="text-xs text-feedback-success mt-2">Paid after 10% platform facilitation fee</div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-line shadow-sm">
                <div className="text-xs text-ink-muted font-bold uppercase">Linked Bank Account</div>
                <div className="text-base font-black text-ink-primary mt-1">Nabil Bank Nepal</div>
                <div className="text-xs text-ink-secondary font-mono mt-1">A/C: 01900175002931 (Sherpa Expeditions)</div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-line shadow-sm">
                <div className="text-xs text-ink-muted font-bold uppercase">PAN / VAT Status</div>
                <div className="text-base font-black text-feedback-success mt-1">Verified Compliant</div>
                <div className="text-xs text-ink-secondary mt-1">Inland Revenue Dept Nepal #302198012</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-line shadow-sm p-5">
              <h3 className="font-bold text-base text-ink-primary mb-3">Settlement Statement History</h3>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-3 rounded-xl bg-surface-secondary border border-line">
                  <div>
                    <span className="font-bold text-ink-primary">October 2026 Mid-Month Payout</span>
                    <div className="text-[11px] text-ink-muted">Transferred to Nabil Bank • UTR: NBL-992104</div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-feedback-success">{formatNPR(1450000)}</div>
                    <div className="text-[10px] text-ink-muted">Settled on Oct 16</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-surface-secondary border border-line">
                  <div>
                    <span className="font-bold text-ink-primary">September 2026 End-Month Payout</span>
                    <div className="text-[11px] text-ink-muted">Transferred to Nabil Bank • UTR: NBL-881290</div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-feedback-success">{formatNPR(1890000)}</div>
                    <div className="text-[10px] text-ink-muted">Settled on Oct 01</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Create / Edit Listing Modal (Radix Dialog) */}
      <Modal
        open={listingModalOpen}
        onOpenChange={(open) => {
          setListingModalOpen(open);
          if (!open) setEditingListingId(null);
        }}
        title={editingListingId ? 'Edit Marketplace Listing' : 'Publish New Experience'}
        maxWidthClass="max-w-md"
      >
        <form onSubmit={handleSaveListing} className="space-y-3">
          <Input
            label="Listing Title"
            type="text"
            required
            placeholder="e.g. Langtang Valley Gosaikunda Trek"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Service Type"
              value={newType}
              onChange={(e) => setNewType(e.target.value)}
              options={[
                { value: 'Tour', label: 'Trekking Tour' },
                { value: 'Hotel', label: 'Hotel Room' },
                { value: 'Bus', label: 'Bus Seat' },
                { value: 'Activity', label: 'Adventure Activity' },
              ]}
            />

            <Input
              label="Base Price (NPR)"
              type="number"
              value={newPrice}
              onChange={(e) => setNewPrice(Number(e.target.value))}
            />
          </div>

          {editingListingId ? (
            <Select
              label="Listing Status"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              options={[
                { value: 'Active', label: 'Active' },
                { value: 'Under Review', label: 'Under Review' },
                { value: 'Paused', label: 'Paused' },
              ]}
            />
          ) : (
            <Select
              label="Himalayan Region"
              value={newDestination}
              onChange={(e) => setNewDestination(e.target.value)}
              options={[
                { value: 'Pokhara', label: 'Pokhara' },
                { value: 'Annapurna', label: 'Annapurna' },
                { value: 'Everest', label: 'Everest / Khumbu' },
                { value: 'Langtang', label: 'Langtang' },
                { value: 'Mustang', label: 'Mustang' },
              ]}
            />
          )}

          <div className="pt-2 flex gap-2">
            <Button type="submit" className="flex-1">
              {editingListingId ? 'Save Changes' : 'Publish Listing'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setListingModalOpen(false);
                setEditingListingId(null);
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

