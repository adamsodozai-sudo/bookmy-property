import { XCircle, ArrowLeft, RefreshCcw, Headset } from 'lucide-react';
import { motion } from 'motion/react';

export default function PaymentFailedScreen({ onRetry, onBackToPricing }: { onRetry: () => void, onBackToPricing: () => void }) {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 12 }}
        className="w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-8 text-rose-600 shadow-lg shadow-rose-200"
      >
        <XCircle size={48} strokeWidth={2.5} />
      </motion.div>

      <h1 className="text-4xl font-black tracking-tighter text-on-surface mb-4">
        Payment <span className="text-rose-600">Failed</span>
      </h1>
      <p className="text-on-surface-variant text-lg max-w-md mx-auto mb-12">
        We couldn't process your transaction. This might be due to insufficient funds, an expired card, or a temporary network issue.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
        <button 
          onClick={onRetry}
          className="w-full sm:w-auto px-8 py-4 bg-primary text-on-primary rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all flex items-center justify-center gap-2 active:scale-95"
        >
          <RefreshCcw size={20} />
          Try Again
        </button>
        <button 
          onClick={onBackToPricing}
          className="w-full sm:w-auto px-8 py-4 bg-surface-container-low border border-outline-variant/10 rounded-xl font-bold text-on-surface hover:bg-surface-container-high transition-all flex items-center justify-center gap-2 active:scale-95"
        >
          <ArrowLeft size={20} />
          Back to Pricing
        </button>
      </div>

      <div className="bg-surface-container-low rounded-3xl p-8 border border-outline-variant/10 max-w-xl mx-auto">
        <div className="flex items-center gap-6 text-left">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
            <Headset size={32} />
          </div>
          <div>
            <h4 className="text-lg font-bold text-on-surface mb-1">Need immediate assistance?</h4>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Our support team is available 24/7 to help you resolve payment issues. 
              <button className="text-primary font-bold ml-1 hover:underline">Chat with us now</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
