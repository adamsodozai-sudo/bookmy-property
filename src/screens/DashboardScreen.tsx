import { 
  TrendingUp, 
  Users, 
  Eye, 
  MessageSquare, 
  Plus, 
  Settings, 
  Bell, 
  Search, 
  LayoutGrid, 
  List, 
  MoreVertical, 
  ExternalLink,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  DollarSign,
  Scale,
  Sparkles,
  Key
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import SmartCalendar from '../components/SmartCalendar';
import PricingSettings from '../components/PricingSettings';
import { PricingRules } from '../types';

const DEFAULT_PRICING_RULES: PricingRules = {
  basePrice: 450,
  minPrice: 300,
  maxPrice: 1200,
  seasonality: {
    peakMonths: [5, 6, 7, 11], // June, July, August, December
    offPeakMonths: [0, 1, 9, 10], // Jan, Feb, Oct, Nov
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

const STATS = [
  { label: 'Total Views', value: '12,450', change: '+12.5%', trend: 'up', icon: Eye, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Unique Visitors', value: '3,820', change: '+8.2%', trend: 'up', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'Conversion Rate', value: '2.4%', change: '-1.5%', trend: 'down', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Messages', value: '48', change: '+24%', trend: 'up', icon: MessageSquare, color: 'text-orange-600', bg: 'bg-orange-50' },
];

const RECENT_LISTINGS = [
  { id: '1', title: 'Modernist Concrete Villa', status: 'Active', price: '$2.45M', views: '1.2k', inquiries: 12, image: 'https://picsum.photos/seed/villa1/100/100' },
  { id: '2', title: 'Minimalist Glass Pavilion', status: 'Pending', price: '$1.89M', views: '850', inquiries: 5, image: 'https://picsum.photos/seed/pavilion1/100/100' },
  { id: '3', title: 'Brutalist Concrete Loft', status: 'Draft', price: '$950k', views: '0', inquiries: 0, image: 'https://picsum.photos/seed/loft1/100/100' },
];

export default function DashboardScreen({ onNavigate }: { onNavigate: (screen: any) => void }) {
  const [pricingRules, setPricingRules] = useState<PricingRules>(DEFAULT_PRICING_RULES);

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-black tracking-tighter text-on-surface">
              Professional <span className="text-primary">Dashboard</span>
            </h1>
          </div>
          <p className="text-on-surface-variant text-lg">Manage your architectural portfolio and track performance.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => onNavigate('disputes')}
            className="flex items-center gap-2 px-6 py-3 bg-surface-container-low border border-outline-variant/10 text-on-surface rounded-xl font-bold hover:bg-surface-container-high transition-all active:scale-95"
          >
            <Scale size={20} className="text-primary" />
            Disputes
          </button>
          <button 
            onClick={() => onNavigate('ai-assistant')}
            className="flex items-center gap-2 px-6 py-3 bg-surface-container-low border border-outline-variant/10 text-on-surface rounded-xl font-bold hover:bg-surface-container-high transition-all active:scale-95"
          >
            <Sparkles size={20} className="text-primary" />
            AI Assistant
          </button>
          <button 
            onClick={() => onNavigate('smart-lock')}
            className="flex items-center gap-2 px-6 py-3 bg-surface-container-low border border-outline-variant/10 text-on-surface rounded-xl font-bold hover:bg-surface-container-high transition-all active:scale-95"
          >
            <Key size={20} className="text-primary" />
            Active Key
          </button>
          <button 
            onClick={() => onNavigate('category')}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-on-primary rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all active:scale-95"
          >
            <Plus size={20} />
            New Listing
          </button>
          <button className="p-3 bg-surface-container-low border border-outline-variant/10 rounded-xl text-on-surface-variant hover:text-primary transition-all">
            <Settings size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {STATS.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${stat.trend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
                {stat.change}
                {stat.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              </div>
            </div>
            <div className="text-3xl font-black text-on-surface mb-1">{stat.value}</div>
            <div className="text-sm font-medium text-on-surface-variant">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="mb-12">
        <PricingSettings initialRules={pricingRules} onSave={setPricingRules} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl border border-outline-variant/10 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-outline-variant/10 flex items-center justify-between">
              <h3 className="text-xl font-bold text-on-surface">Active Listings</h3>
              <button className="text-primary text-sm font-bold hover:underline flex items-center gap-1">
                View All <ChevronRight size={16} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-low/50 text-on-surface-variant text-[10px] uppercase tracking-widest font-bold">
                    <th className="px-8 py-4">Listing</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4">Price</th>
                    <th className="px-8 py-4">Views</th>
                    <th className="px-8 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {RECENT_LISTINGS.map((listing) => (
                    <tr key={listing.id} className="hover:bg-surface-container-low/30 transition-all group">
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-4">
                          <img src={listing.image} alt={listing.title} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
                          <div className="font-bold text-on-surface group-hover:text-primary transition-colors">{listing.title}</div>
                        </div>
                      </td>
                      <td className="px-8 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          listing.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                          listing.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 
                          'bg-surface-container-highest text-on-surface-variant'
                        }`}>
                          {listing.status}
                        </span>
                      </td>
                      <td className="px-8 py-4 font-bold text-on-surface">{listing.price}</td>
                      <td className="px-8 py-4 text-on-surface-variant font-medium">{listing.views}</td>
                      <td className="px-8 py-4 text-right">
                        <button className="p-2 text-on-surface-variant hover:text-primary transition-all">
                          <MoreVertical size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-3xl border border-outline-variant/10 shadow-sm p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Calendar size={20} />
              </div>
              <h3 className="text-xl font-bold text-on-surface">Smart Sync</h3>
            </div>
            <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
              Sync your property availability with external calendars like Google Calendar or Airbnb.
            </p>
            <SmartCalendar 
              propertyId="1" 
              isOwner={true} 
              initialIcalUrl="https://calendar.google.com/calendar/ical/en.usa%23holiday%40group.v.calendar.google.com/public/basic.ics"
              pricingRules={pricingRules}
            />
          </div>

          <div className="bg-primary rounded-3xl p-8 text-on-primary shadow-xl shadow-primary/20 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-black mb-4 leading-tight">Upgrade to Pro for Advanced Analytics</h3>
              <p className="text-on-primary/80 mb-8 text-sm leading-relaxed">
                Get deeper insights into your audience, heatmaps for your listings, and priority support.
              </p>
              <button 
                onClick={() => onNavigate('pricing')}
                className="w-full py-4 bg-white text-primary rounded-xl font-bold shadow-lg hover:scale-105 transition-all active:scale-95"
              >
                Upgrade Now
              </button>
            </div>
            <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          </div>

          <div className="bg-white rounded-3xl border border-outline-variant/10 shadow-sm p-8">
            <h3 className="text-xl font-bold text-on-surface mb-6">Recent Messages</h3>
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden shrink-0">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-1">
                      <div className="font-bold text-sm text-on-surface group-hover:text-primary transition-colors">Client Inquiry #{i}</div>
                      <div className="text-[10px] text-on-surface-variant">2h ago</div>
                    </div>
                    <p className="text-xs text-on-surface-variant line-clamp-1">Is the Modernist Concrete Villa still available for viewing next week?</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 bg-surface-container-low text-primary text-sm font-bold rounded-xl hover:bg-surface-container-high transition-all">
              View All Messages
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
