import { MapPin, User, ArrowUpRight, MessageSquare, ShieldCheck } from 'lucide-react';
import { Listing } from '../types';
import { motion } from 'motion/react';

interface ListingCardProps {
  listing: Listing;
  onMessage?: () => void;
  onViewOwner?: () => void;
}

export default function ListingCard({ listing, onMessage, onViewOwner }: ListingCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl overflow-hidden border border-outline-variant/10 shadow-sm hover:shadow-xl transition-all duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={listing.image} 
          alt={listing.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          {listing.verified && (
            <div className="bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
              <ShieldCheck size={12} />
              Verified
            </div>
          )}
          <div className="bg-primary text-on-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
            {listing.category === 'property' ? 'Property' : 
             listing.category === 'hotel-room' ? 'Hotel' : 
             listing.category === 'guest-house' ? 'Guest House' : 'Asset'}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/60 to-transparent">
          <div className="text-white font-black text-2xl tracking-tight">
            {listing.price}
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1">
              {listing.title}
            </h3>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1 text-on-surface-variant text-xs">
                <MapPin size={12} />
                {listing.location}
              </div>
              <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                ★ {listing.rating || '4.8'} <span className="text-on-surface-variant font-normal">({listing.reviewsCount || Math.floor(Math.random() * 50) + 5} reviews)</span>
              </div>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowUpRight size={20} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {listing.specs.map((spec, i) => (
            <div key={i} className="bg-surface-container-low p-2 rounded-lg border border-outline-variant/5">
              <div className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">
                {spec.label}
              </div>
              <div className="text-xs font-black text-on-surface">
                {spec.value}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-outline-variant/10 flex items-center justify-between">
          <button 
            onClick={(e) => { e.stopPropagation(); onViewOwner?.(); }}
            className="flex items-center gap-2 hover:opacity-70 transition-opacity"
          >
            <div className="w-6 h-6 rounded-full overflow-hidden bg-surface-container-highest relative">
              <img src={listing.authorImage} alt={listing.author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              {listing.verified && (
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white flex items-center justify-center text-white">
                  <ShieldCheck size={6} />
                </div>
              )}
            </div>
            <span className="text-xs font-medium text-on-surface-variant">{listing.author}</span>
          </button>
          <div className="flex items-center gap-3">
            <button 
              onClick={(e) => { e.stopPropagation(); onMessage?.(); }}
              className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
            >
              <MessageSquare size={16} />
            </button>
            <span className="text-[10px] text-on-surface-variant/60 font-medium">
              {listing.createdAt}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
