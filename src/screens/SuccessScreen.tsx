import { CheckCircle2, BadgeCheck, TrendingUp, BarChart3, Headset } from 'lucide-react';
import { motion } from 'motion/react';
import Logo from '../components/Logo';

export default function SuccessScreen({ onDashboard }: { onDashboard: () => void }) {
  return (
    <div className="max-w-4xl w-full mx-auto">
      <div className="flex justify-center mb-8">
        <Logo size={32} />
      </div>
      <div className="bg-white border border-outline-variant/15 rounded-xl shadow-[0px_12px_32px_rgba(26,27,34,0.06)] overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-5/12 bg-primary p-12 flex flex-col justify-center items-center text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-24 h-24 bg-tertiary-fixed text-on-tertiary-fixed rounded-full flex items-center justify-center mb-8 shadow-xl"
            >
              <CheckCircle2 size={48} fill="currentColor" fillOpacity={0.2} />
            </motion.div>
            <h2 className="text-on-primary font-black text-4xl tracking-tighter mb-4">Success</h2>
            <p className="text-primary-fixed text-lg leading-relaxed">Your professional journey begins now.</p>
          </div>
          
          <div className="md:w-7/12 p-8 md:p-14 bg-white">
            <div className="mb-10">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-[10px] font-bold uppercase tracking-wider mb-4">
                Subscription Active
              </div>
              <h1 className="text-on-surface font-bold text-3xl mb-4 tracking-tight">Welcome to Pro</h1>
              <p className="text-on-surface-variant text-base leading-relaxed">
                You have successfully unlocked the full power of Book My Property. Your account is now elevated with premium visibility and exclusive tools designed for industry leaders.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                { icon: <BadgeCheck className="text-primary" />, title: 'Pro Badge', desc: 'Verified status on all your listings and profile.' },
                { icon: <TrendingUp className="text-primary" />, title: 'Priority Reach', desc: 'Appear 3x more often in buyer search results.' },
                { icon: <BarChart3 className="text-primary" />, title: 'Advanced Analytics', desc: 'Deep insights into viewer intent and engagement.' },
                { icon: <Headset className="text-primary" />, title: 'VIP Support', desc: 'Dedicated success manager for your business.' }
              ].map((benefit, i) => (
                <div key={i} className="p-4 bg-surface-container-low rounded-lg transition-all duration-300 hover:bg-surface-container">
                  <div className="mb-2">{benefit.icon}</div>
                  <h4 className="font-semibold text-sm mb-1">{benefit.title}</h4>
                  <p className="text-on-surface-variant text-xs">{benefit.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-primary text-on-primary font-semibold py-4 px-6 rounded-lg text-sm transition-transform active:scale-95 shadow-lg shadow-primary/20 hover:bg-primary-container">
                Create My First Pro Listing
              </button>
              <button 
                onClick={onDashboard}
                className="flex-1 bg-surface-container-high text-on-surface font-semibold py-4 px-6 rounded-lg text-sm transition-transform active:scale-95 hover:bg-surface-container-highest"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8 text-center">
        <p className="text-on-surface-variant text-sm">
          A confirmation email with your invoice has been sent to your registered address. 
          <a className="text-primary font-semibold hover:underline underline-offset-4 decoration-2 ml-1" href="#">Manage Billing</a>
        </p>
      </div>
    </div>
  );
}
