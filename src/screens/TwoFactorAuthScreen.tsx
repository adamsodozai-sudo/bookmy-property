import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { ShieldCheck, ArrowRight, RefreshCw, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

export default function TwoFactorAuthScreen({ onVerify, onCancel }: { onVerify: () => void, onCancel: () => void }) {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newCode = [...code];
    newCode[index] = value.slice(-1); // Only take last character
    setCode(newCode);
    setError('');

    // Auto-focus next input
    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0 && inputRefs.current[index - 1]) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const fullCode = code.join('');
    if (fullCode.length < 6) {
      setError('Please enter the full 6-digit code.');
      return;
    }

    setIsVerifying(true);
    // Simulate API call
    setTimeout(() => {
      if (fullCode === '123456') { // Mock success code
        onVerify();
      } else {
        setError('Invalid verification code. Please try again.');
        setIsVerifying(false);
      }
    }, 1500);
  };

  return (
    <div className="max-w-md w-full mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border border-outline-variant/15 rounded-3xl p-8 shadow-2xl shadow-primary/5 text-center"
      >
        <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
          <ShieldCheck size={40} />
        </div>
        
        <h1 className="text-3xl font-black tracking-tighter text-on-surface mb-2">Two-Step Verification</h1>
        <p className="text-on-surface-variant text-sm mb-8">
          We've sent a 6-digit verification code to your registered device. Please enter it below to continue.
        </p>

        <div className="flex justify-between gap-2 mb-8">
          {code.map((digit, i) => (
            <input
              key={i}
              ref={el => inputRefs.current[i] = el}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className={`w-12 h-16 text-center text-2xl font-bold bg-surface-container-low border-2 rounded-xl focus:outline-none transition-all ${
                error ? 'border-error/50 focus:border-error' : 'border-outline-variant/20 focus:border-primary'
              }`}
            />
          ))}
        </div>

        {error && (
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-error text-xs font-bold mb-6"
          >
            {error}
          </motion.p>
        )}

        <button
          onClick={handleVerify}
          disabled={isVerifying}
          className="w-full py-4 bg-primary text-on-primary font-bold rounded-2xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center gap-2 mb-4 disabled:opacity-50 disabled:scale-100"
        >
          {isVerifying ? (
            <>
              <RefreshCw size={20} className="animate-spin" />
              Verifying...
            </>
          ) : (
            <>
              Verify & Continue
              <ArrowRight size={20} />
            </>
          )}
        </button>

        <button 
          onClick={onCancel}
          className="text-on-surface-variant text-sm font-bold hover:text-on-surface transition-colors"
        >
          Cancel and go back
        </button>

        <div className="mt-10 pt-8 border-t border-outline-variant/10 flex items-center justify-center gap-4 text-on-surface-variant">
          <Smartphone size={20} />
          <p className="text-xs">Didn't receive a code? <button className="text-primary font-bold hover:underline">Resend Code</button></p>
        </div>
      </motion.div>
      
      <p className="mt-8 text-center text-xs text-on-surface-variant/60">
        For your security, we use two-step verification to protect your account from unauthorized access.
      </p>
    </div>
  );
}
