import { 
  MapPin, 
  Globe, 
  Award, 
  Star, 
  ShieldCheck,
  MessageSquare,
  ChevronRight,
  ArrowUpRight,
  LayoutGrid,
  List,
  Zap,
  Shield
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import ListingCard from '../components/ListingCard';
import SmartCalendar from '../components/SmartCalendar';
import { Listing, PricingRules } from '../types';

const DEFAULT_PRICING_RULES: PricingRules = {
  basePrice: 450,
  minPrice: 300,
  maxPrice: 1200,
  seasonality: {
    peakMonths: [5, 6, 7, 11],
    offPeakMonths: [0, 1, 9, 10],
    peakMultiplier: 1.5,
    offPeakMultiplier: 0.8
  },
  weekendMultiplier: 1.2,
  occupancyAdjustment: {
    daysEmptyThreshold: 7,
    discountMultiplier: 0.85
  },
  events: [
    { date: '2026-07-04', multiplier: 2.0, name: 'Independence Day' },
    { date: '2026-12-31', multiplier: 2.5, name: 'New Year\'s Eve' },
    { date: '2026-04-15', multiplier: 1.8, name: 'Local Music Festival' }
  ]
};

const OWNER_LISTINGS: Listing[] = [
  {
    id: '1',
    title: 'Luxury Beachfront Villa',
    price: '$450 / night',
    location: 'Malibu, California',
    category: 'property',
    image: 'https://picsum.photos/seed/villa1/1200/800',
    author: 'Malibu Rentals',
    authorImage: 'https://picsum.photos/seed/author1/100/100',
    verified: true,
    specs: [
      { label: 'Guests', value: '8' },
      { label: 'Beds', value: '4' }
    ],
    createdAt: '2 hours ago',
    securityDeposit: 500
  },
  {
    id: '4',
    title: 'Modern Alpine Chalet',
    price: '$380 / night',
    location: 'Zermatt, Switzerland',
    category: 'property',
    image: 'https://picsum.photos/seed/chalet1/1200/800',
    author: 'Malibu Rentals',
    authorImage: 'https://picsum.photos/seed/author1/100/100',
    verified: true,
    specs: [
      { label: 'Guests', value: '6' },
      { label: 'Spa', value: 'Private' }
    ],
    createdAt: '3 days ago',
    securityDeposit: 300
  }
];

export default function OwnerProfileScreen({ 
  onMessage, 
  onBook 
}: { 
  onMessage: () => void, 
  onBook: (listing: Listing, startDate: Date, endDate: Date, totalPrice: number) => void 
}) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="max-w-6xl mx-auto px-6 pb-24">
      {/* Header Section */}
      <div className="bg-white rounded-[2.5rem] border border-outline-variant/10 shadow-sm overflow-hidden mb-12">
        <div className="h-64 bg-gradient-to-br from-primary/30 via-tertiary/20 to-primary/10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-white/20 rounded-full blur-3xl"></div>
          
          <div className="absolute top-6 right-8 flex gap-2">
            <div className="px-4 py-2 bg-white/80 backdrop-blur-md rounded-xl text-xs font-bold text-primary flex items-center gap-2">
              <Shield size={16} />
              Verified Identity
            </div>
            <div className="px-4 py-2 bg-amber-400 text-amber-950 rounded-xl text-xs font-black flex items-center gap-2 shadow-lg shadow-amber-400/20">
              <Zap size={16} fill="currentColor" />
              SUPERHOST
            </div>
          </div>
        </div>
        
        <div className="px-12 pb-12 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 -mt-20 mb-10">
            <div className="flex flex-col md:flex-row md:items-end gap-8">
              <div className="w-40 h-40 rounded-[2.5rem] bg-white p-1.5 shadow-2xl relative">
                <img 
                  src="https://picsum.photos/seed/owner1/400/400" 
                  alt="Owner" 
                  className="w-full h-full object-cover rounded-[2rem]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 rounded-full border-4 border-white flex items-center justify-center text-white shadow-lg">
                  <ShieldCheck size={20} />
                </div>
              </div>
              <div className="pb-4">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl font-black tracking-tighter text-on-surface">Malibu Rentals</h1>
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-widest rounded-full">
                    <ShieldCheck size={10} />
                    Verified
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-on-surface-variant font-medium text-sm">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={16} className="text-primary" />
                    Malibu, CA
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star size={16} className="text-amber-400 fill-amber-400" />
                    4.9 (124 reviews)
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Award size={16} className="text-tertiary" />
                    Superhost
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-4 pb-4">
              <button 
                onClick={onMessage}
                className="px-8 py-4 bg-primary text-on-primary rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all active:scale-95 flex items-center gap-3"
              >
                <MessageSquare size={20} />
                Contact Owner
              </button>
              <button className="p-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl text-on-surface-variant hover:text-primary transition-all">
                <Globe size={24} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-3 space-y-12">
              <section>
                <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  About the Owner
                </h3>
                <p className="text-on-surface-variant leading-relaxed text-lg max-w-3xl">
                  We specialize in high-end luxury rentals in the Malibu area. With over 10 years of experience, we provide curated experiences for our guests, ensuring every stay is memorable. Our properties are hand-picked for their architectural significance and stunning views.
                </p>
              </section>

              <section>
                <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Property Availability
                </h3>
                <SmartCalendar 
                  propertyId="1" 
                  isOwner={false} 
                  initialIcalUrl="https://calendar.google.com/calendar/ical/en.usa%23holiday%40group.v.calendar.google.com/public/basic.ics"
                  pricingRules={DEFAULT_PRICING_RULES}
                  onBook={(start, end, price) => onBook(OWNER_LISTINGS[0], start, end, price)}
                />
              </section>

              <section>
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    Active Portfolio
                  </h3>
                  <div className="flex bg-surface-container-low p-1 rounded-xl border border-outline-variant/10">
                    <button 
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'}`}
                    >
                      <LayoutGrid size={18} />
                    </button>
                    <button 
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'}`}
                    >
                      <List size={18} />
                    </button>
                  </div>
                </div>
                
                <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                  {OWNER_LISTINGS.map((listing, index) => (
                    <motion.div
                      key={listing.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <ListingCard listing={listing} onMessage={onMessage} />
                    </motion.div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <div className="bg-surface-container-low rounded-[2rem] p-8 border border-outline-variant/10">
                <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-6">Quick Stats</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-on-surface-variant">Response Rate</span>
                    <span className="text-sm font-bold text-on-surface">100%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-on-surface-variant">Response Time</span>
                    <span className="text-sm font-bold text-on-surface">&lt; 1 hour</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-on-surface-variant">Total Bookings</span>
                    <span className="text-sm font-bold text-on-surface">1,240+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-on-surface-variant">Member Since</span>
                    <span className="text-sm font-bold text-on-surface">2018</span>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 rounded-[2rem] p-8 border border-primary/10">
                <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-6">Verified Host</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-emerald-600">
                    <ShieldCheck size={18} />
                    <span className="text-xs font-bold">Identity Verified</span>
                  </div>
                  <div className="flex items-center gap-3 text-emerald-600">
                    <ShieldCheck size={18} />
                    <span className="text-xs font-bold">Email Verified</span>
                  </div>
                  <div className="flex items-center gap-3 text-emerald-600">
                    <ShieldCheck size={18} />
                    <span className="text-xs font-bold">Phone Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
