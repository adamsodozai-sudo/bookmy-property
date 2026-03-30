import { Search, Filter, SlidersHorizontal, ChevronDown, Grid, List } from 'lucide-react';
import { Listing } from '../types';
import ListingCard from '../components/ListingCard';
import { motion } from 'motion/react';
import { useState } from 'react';

const MOCK_LISTINGS: Listing[] = [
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
    createdAt: '2 hours ago'
  },
  {
    id: '2',
    title: 'Grand Hyatt Presidential Suite',
    price: '$1,200 / night',
    location: 'Tokyo, Japan',
    category: 'hotel-room',
    image: 'https://picsum.photos/seed/hotel1/1200/800',
    author: 'Grand Hyatt',
    authorImage: 'https://picsum.photos/seed/author2/100/100',
    verified: true,
    specs: [
      { label: 'Type', value: 'Suite' },
      { label: 'View', value: 'City Skyline' }
    ],
    createdAt: '5 hours ago'
  },
  {
    id: '3',
    title: 'Professional Camera Rig',
    price: '$150 / day',
    location: 'New York, NY',
    category: 'asset',
    image: 'https://picsum.photos/seed/camera1/1200/800',
    author: 'NYC Gear Hire',
    authorImage: 'https://picsum.photos/seed/author3/100/100',
    verified: false,
    specs: [
      { label: 'Model', value: 'RED V-Raptor' },
      { label: 'Includes', value: '3 Lenses' }
    ],
    createdAt: '1 day ago'
  },
  {
    id: '4',
    title: 'Modern Alpine Chalet',
    price: '$380 / night',
    location: 'Zermatt, Switzerland',
    category: 'property',
    image: 'https://picsum.photos/seed/chalet1/1200/800',
    author: 'Alpine Stays',
    authorImage: 'https://picsum.photos/seed/author4/100/100',
    verified: true,
    specs: [
      { label: 'Guests', value: '6' },
      { label: 'Spa', value: 'Private' }
    ],
    createdAt: '3 days ago'
  },
  {
    id: '5',
    title: 'Boutique Hotel Double Room',
    price: '$180 / night',
    location: 'Paris, France',
    category: 'hotel-room',
    image: 'https://picsum.photos/seed/hotel2/1200/800',
    author: 'L\'Hotel Paris',
    authorImage: 'https://picsum.photos/seed/author5/100/100',
    verified: true,
    specs: [
      { label: 'Size', value: '25 sqm' },
      { label: 'Breakfast', value: 'Included' }
    ],
    createdAt: '1 day ago'
  },
  {
    id: '6',
    title: 'Tesla Model S Plaid',
    price: '$250 / day',
    location: 'Los Angeles, CA',
    category: 'asset',
    image: 'https://picsum.photos/seed/car1/1200/800',
    author: 'LA Luxury Rentals',
    authorImage: 'https://picsum.photos/seed/author6/100/100',
    verified: false,
    specs: [
      { label: 'Range', value: '390 miles' },
      { label: 'Autopilot', value: 'Full' }
    ],
    createdAt: '4 days ago'
  },
  {
    id: '7',
    title: 'Margalla Hills Guest House',
    price: '$60 / night',
    location: 'Islamabad, Pakistan',
    category: 'guest-house',
    image: 'https://picsum.photos/seed/islamabad/1200/800',
    author: 'Pak Stays',
    authorImage: 'https://picsum.photos/seed/author7/100/100',
    verified: true,
    specs: [
      { label: 'Guests', value: '2' },
      { label: 'Breakfast', value: 'Included' }
    ],
    createdAt: '1 hour ago'
  },
  {
    id: '8',
    title: 'Neelum Valley Retreat',
    price: '$80 / night',
    location: 'Muzaffarabad, Azad Jammu and Kashmir',
    category: 'guest-house',
    image: 'https://picsum.photos/seed/kashmir/1200/800',
    author: 'Kashmir Escapes',
    authorImage: 'https://picsum.photos/seed/author8/100/100',
    verified: true,
    specs: [
      { label: 'View', value: 'River' },
      { label: 'Heating', value: 'Wood Stove' }
    ],
    createdAt: '5 hours ago'
  },
  {
    id: '9',
    title: 'Lahore Heritage Haveli',
    price: '$120 / night',
    location: 'Lahore, Pakistan',
    category: 'property',
    image: 'https://picsum.photos/seed/lahore/1200/800',
    author: 'Heritage Rentals',
    authorImage: 'https://picsum.photos/seed/author9/100/100',
    verified: true,
    specs: [
      { label: 'Guests', value: '6' },
      { label: 'Style', value: 'Mughal' }
    ],
    createdAt: '2 days ago'
  }
];

export default function BrowseScreen({ isPro = false, onGoPro, onMessage, onViewOwner }: { isPro?: boolean, onGoPro?: () => void, onMessage?: () => void, onViewOwner?: () => void }) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'property' | 'hotel-room' | 'asset' | 'guest-house'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredListings = MOCK_LISTINGS.filter(listing => {
    const matchesCategory = activeCategory === 'all' || listing.category === activeCategory;
    const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          listing.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6">
      {!isPro && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 p-6 bg-surface-container-low border border-primary/20 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative"
        >
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
              <SlidersHorizontal size={32} />
            </div>
            <div>
              <h4 className="text-xl font-bold text-on-surface">Tired of seeing ads?</h4>
              <p className="text-on-surface-variant text-sm">Upgrade to a Pro plan for an ad-free experience and exclusive architectural tools.</p>
            </div>
          </div>
          <button 
            onClick={onGoPro}
            className="px-8 py-3 bg-primary text-on-primary font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-105 transition-all active:scale-95 relative z-10"
          >
            Go Pro Now
          </button>
        </motion.div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div>
          <h1 className="text-5xl font-black tracking-tighter text-on-surface mb-4">
            Book Your <span className="text-primary">Next Stay</span> <span className="text-tertiary">Globally</span>
          </h1>
          <p className="text-on-surface-variant max-w-xl text-lg leading-relaxed">
            Access properties, hotel rooms, and high-value assets from verified owners in over 150 countries.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex bg-surface-container-low p-1 rounded-xl border border-outline-variant/10">
            <button 
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeCategory === 'all' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              All
            </button>
            <button 
              onClick={() => setActiveCategory('property')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeCategory === 'property' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Properties
            </button>
            <button 
              onClick={() => setActiveCategory('hotel-room')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeCategory === 'hotel-room' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Hotels
            </button>
            <button 
              onClick={() => setActiveCategory('guest-house')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeCategory === 'guest-house' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Guest Houses
            </button>
            <button 
              onClick={() => setActiveCategory('asset')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeCategory === 'asset' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Assets
            </button>
          </div>
        </div>
      </div>

      <div className="sticky top-24 z-30 bg-white/80 backdrop-blur-md py-4 mb-12 border-b border-outline-variant/10">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
            <input 
              type="text" 
              placeholder="Search by city, country, or property name..."
              className="w-full pl-12 pr-4 py-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl font-bold text-on-surface hover:bg-surface-container-high transition-all">
              <SlidersHorizontal size={20} />
              Filters
            </button>
            <div className="flex items-center gap-2 px-6 py-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl font-bold text-on-surface">
              Sort: <span className="text-primary">Newest</span>
              <ChevronDown size={16} />
            </div>
            <div className="flex bg-surface-container-low p-1 rounded-2xl border border-outline-variant/10">
              <button className="p-3 rounded-xl bg-white text-primary shadow-sm">
                <Grid size={20} />
              </button>
              <button className="p-3 rounded-xl text-on-surface-variant hover:text-on-surface">
                <List size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredListings.map((listing, index) => (
          <motion.div
            key={listing.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <ListingCard listing={listing} onMessage={onMessage} onViewOwner={onViewOwner} />
          </motion.div>
        ))}
      </div>

      {filteredListings.length === 0 && (
        <div className="text-center py-32">
          <div className="w-20 h-20 bg-surface-container-low rounded-full flex items-center justify-center mx-auto mb-6 text-on-surface-variant">
            <Search size={40} />
          </div>
          <h3 className="text-2xl font-bold text-on-surface mb-2">No results found</h3>
          <p className="text-on-surface-variant">Try adjusting your search or filters to find what you're looking for.</p>
        </div>
      )}
    </div>
  );
}
