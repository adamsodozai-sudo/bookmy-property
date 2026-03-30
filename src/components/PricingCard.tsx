import { CheckCircle2, Verified } from 'lucide-react';
import { Plan } from '../types';
import { motion } from 'motion/react';

interface PricingCardProps {
  plan: Plan;
  onSelect: (plan: Plan) => void;
  key?: string;
}

export default function PricingCard({ plan, onSelect }: PricingCardProps) {
  const isPro = plan.id === 'pro';

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className={`relative rounded-2xl p-8 flex flex-col h-full border transition-all ${
        isPro 
          ? 'bg-white shadow-[0px_24px_48px_rgba(36,56,156,0.12)] border-primary transform md:scale-105 z-10' 
          : 'bg-surface-container-low border-outline-variant/10 shadow-sm'
      }`}
    >
      {isPro && (
        <div className="absolute top-0 right-0 bg-primary text-on-primary text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-xl">
          Most Popular
        </div>
      )}
      
      <div className="mb-8">
        <h3 className={`text-xl font-bold mb-2 ${isPro ? 'text-primary' : 'text-on-surface'}`}>{plan.name}</h3>
        <p className="text-on-surface-variant text-sm leading-relaxed">{plan.description}</p>
      </div>
      
      <div className="mb-8">
        <span className="text-4xl md:text-5xl font-black text-on-surface">{plan.price}</span>
        <span className="text-on-surface-variant text-sm font-medium"> {plan.period}</span>
      </div>
      
      <ul className="space-y-4 mb-10 flex-grow">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3 text-sm text-on-surface">
            {isPro ? (
              <Verified className="text-tertiary shrink-0" size={18} fill="currentColor" fillOpacity={0.2} />
            ) : (
              <CheckCircle2 className="text-tertiary shrink-0" size={18} fill="currentColor" fillOpacity={0.2} />
            )}
            <span className={isPro && index === 1 ? 'font-semibold' : ''}>{feature}</span>
          </li>
        ))}
      </ul>
      
      <button 
        onClick={() => onSelect(plan)}
        className={`w-full py-4 px-6 rounded-xl font-bold transition-all ${
          isPro 
            ? 'text-on-primary bg-primary hover:bg-primary-container shadow-lg shadow-primary/20 active:scale-95' 
            : 'text-primary bg-surface-container-highest hover:bg-surface-container-high'
        }`}
      >
        {plan.id === 'premium' ? 'Contact Sales' : isPro ? 'Upgrade to Pro' : 'Start for Free'}
      </button>
    </motion.div>
  );
}
