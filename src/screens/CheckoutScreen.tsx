import { Lock, CreditCard, ArrowRight, CheckCircle2, Headset, Wallet, Smartphone, Landmark, ShieldCheck, AlertCircle } from 'lucide-react';
import { Plan, RentalAgreement } from '../types';
import { useState, FormEvent } from 'react';
import Logo from '../components/Logo';

type PaymentMethod = 'card' | 'easypaisa' | 'jazzcash';

export default function CheckoutScreen({ 
  plan, 
  agreement,
  onSubscribe, 
  onFail,
  onBack
}: { 
  plan?: Plan, 
  agreement?: RentalAgreement,
  onSubscribe: () => void, 
  onFail: () => void,
  onBack?: () => void
}) {
  const [activeMethod, setActiveMethod] = useState<PaymentMethod>('card');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate a random failure for demonstration purposes (10% chance)
    if (Math.random() < 0.1) {
      onFail();
    } else {
      onSubscribe();
    }
  };

  const totalDueToday = plan ? parseFloat(plan.price.replace('$', '')) : (agreement?.totalPrice || 0);
  const securityDeposit = agreement?.securityDeposit || 0;

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex items-center justify-between mb-12">
        <Logo size={28} />
        {onBack && (
          <button 
            onClick={onBack}
            className="px-4 py-2 text-sm font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2"
          >
            <ArrowRight className="rotate-180" size={18} />
            Back
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-5 space-y-8">
        <div>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-[11px] font-bold tracking-wider uppercase mb-4">
            {plan ? 'SELECTED PLAN' : 'BOOKING SUMMARY'}
          </span>
          <h1 className="text-4xl font-extrabold text-on-surface tracking-tight leading-tight">
            {plan ? 'Elevate your practice with Pro Services.' : 'Secure your stay with a verified booking.'}
          </h1>
        </div>

        <div className="bg-surface-container-low rounded-xl p-8 shadow-sm relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-primary">{plan ? `${plan.name} Plan` : 'Rental Booking'}</h2>
              <p className="text-on-surface-variant text-sm mt-1">{plan ? plan.description : 'Luxury property rental'}</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black text-on-surface">${totalDueToday.toFixed(2)}</span>
              <span className="text-on-surface-variant text-sm block">{plan ? plan.period : 'total'}</span>
            </div>
          </div>
          
          {plan && (
            <div className="space-y-4 pt-6 border-t border-outline-variant/20">
              {plan.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-tertiary shrink-0" size={20} fill="currentColor" fillOpacity={0.2} />
                  <div>
                    <p className="text-on-surface font-semibold text-sm">{feature}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {agreement && (
            <div className="space-y-4 pt-6 border-t border-outline-variant/20">
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant text-sm">Rental Amount</span>
                <span className="text-on-surface font-bold text-sm">${agreement.totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-primary/5 rounded-xl border border-primary/10">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="text-primary" size={20} />
                  <div>
                    <p className="text-on-surface font-bold text-sm">Security Deposit Hold</p>
                    <p className="text-[10px] text-on-surface-variant">Released 48h after checkout</p>
                  </div>
                </div>
                <span className="text-primary font-black">${securityDeposit.toFixed(2)}</span>
              </div>
              <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-lg border border-amber-100">
                <AlertCircle className="text-amber-600 shrink-0" size={16} />
                <p className="text-[10px] text-amber-700 leading-tight">
                  The security deposit is a temporary hold on your card. It is not a charge and will be released if no damage is reported.
                </p>
              </div>
            </div>
          )}
          
          <div className="mt-8 pt-6 border-t border-outline-variant/20 flex justify-between items-center">
            <span className="text-on-surface-variant font-medium text-sm">Total due today</span>
            <span className="text-xl font-bold text-on-surface">${totalDueToday.toFixed(2)}</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-outline-variant/10 shadow-[0px_12px_32px_rgba(26,27,34,0.04)]">
          <div className="flex items-center gap-4 mb-3">
            <img 
              src="https://picsum.photos/seed/architect/100/100" 
              alt="Marcus Sterling" 
              className="w-10 h-10 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-on-surface font-bold text-sm">Marcus Sterling</p>
              <p className="text-on-surface-variant text-xs">Lead Architect, Monolith Studio</p>
            </div>
          </div>
          <p className="text-on-surface-variant text-sm italic leading-relaxed">
            "Switching to Pro tripled our inbound inquiries in the first month. The visibility on this platform is unmatched for boutique firms."
          </p>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="bg-white rounded-xl p-8 md:p-12 shadow-[0px_12px_32px_rgba(26,27,34,0.06)] border border-outline-variant/10">
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-2xl font-bold text-on-surface mb-2">Secure Payment</h2>
            <div className="flex items-center justify-center lg:justify-start gap-2 text-on-surface-variant text-sm">
              <Lock size={18} fill="currentColor" />
              <span>Transactions are encrypted and secured.</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-10">
            <button 
              onClick={() => setActiveMethod('card')}
              className={`flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all ${activeMethod === 'card' ? 'border-primary bg-primary/5 text-primary' : 'border-outline-variant/10 hover:border-primary/30 text-on-surface-variant'}`}
            >
              <CreditCard size={24} />
              <span className="text-xs font-bold uppercase tracking-widest">Card</span>
            </button>
            <button 
              onClick={() => setActiveMethod('easypaisa')}
              className={`flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all ${activeMethod === 'easypaisa' ? 'border-primary bg-primary/5 text-primary' : 'border-outline-variant/10 hover:border-primary/30 text-on-surface-variant'}`}
            >
              <Smartphone size={24} />
              <span className="text-xs font-bold uppercase tracking-widest">EasyPaisa</span>
            </button>
            <button 
              onClick={() => setActiveMethod('jazzcash')}
              className={`flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all ${activeMethod === 'jazzcash' ? 'border-primary bg-primary/5 text-primary' : 'border-outline-variant/10 hover:border-primary/30 text-on-surface-variant'}`}
            >
              <Wallet size={24} />
              <span className="text-xs font-bold uppercase tracking-widest">JazzCash</span>
            </button>
          </div>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            {activeMethod === 'card' && (
              <>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-on-surface-variant">Card Number</label>
                  <div className="relative">
                    <input 
                      className="w-full h-14 px-4 bg-surface-container-highest border-none rounded-lg text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 transition-all outline-none" 
                      placeholder="0000 0000 0000 0000" 
                      type="text"
                      required
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <CreditCard className="text-outline" size={20} />
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="space-y-2 col-span-1">
                    <label className="block text-sm font-semibold text-on-surface-variant">Expiry Date</label>
                    <input className="w-full h-14 px-4 bg-surface-container-highest border-none rounded-lg text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 transition-all outline-none" placeholder="MM / YY" type="text" required/>
                  </div>
                  <div className="space-y-2 col-span-1">
                    <label className="block text-sm font-semibold text-on-surface-variant">CVC</label>
                    <input className="w-full h-14 px-4 bg-surface-container-highest border-none rounded-lg text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 transition-all outline-none" placeholder="123" type="text" required/>
                  </div>
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <label className="block text-sm font-semibold text-on-surface-variant">Billing Zip</label>
                    <input className="w-full h-14 px-4 bg-surface-container-highest border-none rounded-lg text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 transition-all outline-none" placeholder="90210" type="text" required/>
                  </div>
                </div>
              </>
            )}

            {(activeMethod === 'easypaisa' || activeMethod === 'jazzcash') && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-on-surface-variant">Mobile Number</label>
                  <div className="relative">
                    <input 
                      className="w-full h-14 px-4 bg-surface-container-highest border-none rounded-lg text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 transition-all outline-none" 
                      placeholder="03XX XXXXXXX" 
                      type="tel"
                      required
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <Smartphone className="text-outline" size={20} />
                    </div>
                  </div>
                  <p className="text-[10px] text-on-surface-variant/60 italic">You will receive a push notification on your mobile to authorize the payment.</p>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-on-surface-variant">Account Holder Name</label>
                  <input className="w-full h-14 px-4 bg-surface-container-highest border-none rounded-lg text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 transition-all outline-none" placeholder="Full Name" type="text" required/>
                </div>
              </div>
            )}
            
            <div className="flex items-center gap-3 py-4">
              <input className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer" id="save-card" type="checkbox"/>
              <label className="text-sm text-on-surface-variant cursor-pointer" htmlFor="save-card">Save payment details for future billing</label>
            </div>
            
            <button className="w-full h-16 bg-primary text-on-primary font-bold text-lg rounded-lg shadow-lg shadow-primary/20 hover:bg-primary-container transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
              {plan ? `Pay ${plan.price} Now` : `Pay $${totalDueToday.toFixed(2)} Now`}
              <ArrowRight size={20} />
            </button>
            
            <div className="flex items-center justify-center gap-6 pt-4 grayscale opacity-50">
              <Landmark size={24} />
              <CreditCard size={24} />
              <Smartphone size={24} />
            </div>
            
            <p className="text-center text-xs text-on-surface-variant leading-relaxed px-4">
              By subscribing, you agree to the Book My Property <a className="underline text-primary" href="#">Terms of Service</a> and <a className="underline text-primary" href="#">Privacy Policy</a>. Billing starts immediately.
            </p>
          </form>
        </div>

        <div className="mt-8 flex items-center justify-between p-6 bg-surface-container-low rounded-xl">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Headset size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-on-surface">Need help with checkout?</p>
              <p className="text-xs text-on-surface-variant">Our concierge is available for immediate assistance.</p>
            </div>
          </div>
          <button className="px-4 py-2 text-sm font-bold text-primary hover:bg-primary/5 rounded-lg transition-colors">
            Chat Now
          </button>
        </div>
      </div>
    </div>
  </div>
  );
}
