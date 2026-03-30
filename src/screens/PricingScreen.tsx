import { useState } from 'react';
import PricingCard from '../components/PricingCard';
import { Plan } from '../types';
import { Shield, Headset } from 'lucide-react';
import Logo from '../components/Logo';

const plans: Plan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 'Free',
    period: '/ forever',
    description: 'Perfect for independent designers getting started.',
    features: [
      '5 Listings per month',
      'Standard Search Visibility',
      'Basic Analytics'
    ]
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$29',
    period: '/ month',
    description: 'Designed for growing studios and high-volume sellers.',
    features: [
      '50 Listings per month',
      'Featured "Pro" Badge',
      'Advanced Seller Dashboard',
      'Priority Search Placement',
      'Ad-free experience',
      'Custom SEO Tags'
    ],
    isPopular: true
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$99',
    period: '/ month',
    description: 'The ultimate suite for industry-leading architecture firms.',
    features: [
      'Unlimited Listings',
      'Ad-free experience',
      'Dedicated Account Manager',
      'Escrow Management Tools',
      'Early Access to RFPs',
      'Global Network Events'
    ]
  }
];

export default function PricingScreen({ onSelectPlan }: { onSelectPlan: (plan: Plan) => void }) {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex justify-center mb-12">
        <Logo size={32} />
      </div>
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-on-surface leading-tight">
          Scale Your Architectural <br/> <span className="text-primary">Presence</span>
        </h1>
        <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
          Choose the plan that fits your firm's growth. From individual portfolios to international agencies, we provide the infrastructure for the curated monolith.
        </p>
        
        <div className="flex items-center justify-center gap-4 pt-8">
          <span className={`text-sm font-medium ${!isAnnual ? 'text-on-surface' : 'text-on-surface-variant'}`}>Monthly</span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-14 h-7 bg-surface-container-highest rounded-full p-1 flex items-center transition-all"
          >
            <div className={`w-5 h-5 bg-primary rounded-full shadow-sm transition-all ${isAnnual ? 'ml-auto' : 'ml-0'}`}></div>
          </button>
          <span className={`text-sm font-bold flex items-center gap-2 ${isAnnual ? 'text-on-surface' : 'text-on-surface-variant'}`}>
            Annual Billing
            <span className="px-2 py-0.5 bg-tertiary-fixed text-on-tertiary-fixed-variant text-[10px] uppercase tracking-wider rounded-full">Save 20%</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
        {plans.map(plan => (
          <PricingCard key={plan.id} plan={plan} onSelect={onSelectPlan} />
        ))}
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-surface-container-low rounded-3xl p-10 flex items-center gap-8 border border-outline-variant/10">
          <div className="w-20 h-20 bg-tertiary-fixed rounded-2xl flex items-center justify-center shrink-0">
            <Shield className="text-on-tertiary-fixed-variant" size={40} fill="currentColor" fillOpacity={0.2} />
          </div>
          <div>
            <h4 className="text-xl font-bold mb-2 text-on-surface">Secure Transactions</h4>
            <p className="text-on-surface-variant text-sm leading-relaxed">Every transaction on our platform is protected by institutional-grade encryption and secure escrow systems.</p>
          </div>
        </div>
        <div className="bg-surface-container-low rounded-3xl p-10 flex items-center gap-8 border border-outline-variant/10">
          <div className="w-20 h-20 bg-primary-fixed rounded-2xl flex items-center justify-center shrink-0">
            <Headset className="text-on-primary-fixed-variant" size={40} fill="currentColor" fillOpacity={0.2} />
          </div>
          <div>
            <h4 className="text-xl font-bold mb-2 text-on-surface">Expert Concierge</h4>
            <p className="text-on-surface-variant text-sm leading-relaxed">Our team of architectural consultants is available 24/7 to help you optimize your listings and visibility.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
