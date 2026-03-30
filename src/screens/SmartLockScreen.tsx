import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  Unlock, 
  Key, 
  Clock, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  ArrowLeft, 
  Smartphone,
  AlertCircle,
  RefreshCcw,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RentalAgreement, Listing } from '../types';
import { format, isAfter, isBefore } from 'date-fns';

interface SmartLockScreenProps {
  agreement: RentalAgreement;
  listing: Listing;
  onBack: () => void;
}

export default function SmartLockScreen({ agreement, listing, onBack }: SmartLockScreenProps) {
  const [isLocked, setIsLocked] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const startDate = new Date(agreement.startDate);
  const endDate = new Date(agreement.endDate);
  const isActive = isAfter(currentTime, startDate) && isBefore(currentTime, endDate);
  const isExpired = isAfter(currentTime, endDate);

  const handleToggleLock = () => {
    if (!isActive) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsLocked(!isLocked);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <button onClick={onBack} className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold text-sm mb-4">
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
          <h1 className="text-4xl font-black tracking-tighter text-on-surface">
            Digital <span className="text-primary">Key</span>
          </h1>
          <p className="text-on-surface-variant text-lg">Your secure access to {listing.title}.</p>
        </div>
        <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-2xl border border-primary/10">
          <Smartphone className="text-primary" size={24} />
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-primary">Smart Access</p>
            <p className="text-[10px] text-on-surface-variant">{listing.smartLock?.provider.toUpperCase()} Integrated</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-white rounded-[3rem] border border-outline-variant/10 shadow-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-tertiary/5 opacity-50"></div>
            
            <div className="p-12 relative flex flex-col items-center justify-center text-center space-y-8">
              <div className="relative">
                <motion.div 
                  animate={{ 
                    scale: isProcessing ? [1, 1.1, 1] : 1,
                    rotate: isProcessing ? [0, 10, -10, 0] : 0
                  }}
                  transition={{ repeat: isProcessing ? Infinity : 0, duration: 1 }}
                  className={`w-48 h-48 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 ${isLocked ? 'bg-rose-500 text-white shadow-rose-500/30' : 'bg-emerald-500 text-white shadow-emerald-500/30'}`}
                >
                  {isLocked ? <Lock size={80} /> : <Unlock size={80} />}
                </motion.div>
                
                {isProcessing && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-56 h-56 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h2 className={`text-3xl font-black tracking-tight ${isLocked ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {isLocked ? 'LOCKED' : 'UNLOCKED'}
                </h2>
                <p className="text-on-surface-variant font-bold text-sm uppercase tracking-widest">
                  {listing.location}
                </p>
              </div>

              <button 
                onClick={handleToggleLock}
                disabled={!isActive || isProcessing}
                className={`w-full py-6 rounded-3xl font-black text-lg shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale ${isLocked ? 'bg-primary text-on-primary shadow-primary/20' : 'bg-surface-container-highest text-on-surface shadow-black/5'}`}
              >
                {isLocked ? 'Tap to Unlock' : 'Tap to Lock'}
              </button>
            </div>

            {!isActive && !isExpired && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-md flex flex-col items-center justify-center p-12 text-center">
                <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-3xl flex items-center justify-center mb-6">
                  <Clock size={40} />
                </div>
                <h3 className="text-xl font-black text-on-surface mb-2">Key not yet active</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Your digital key will activate automatically on {format(startDate, 'MMM dd, yyyy')} at {format(startDate, 'hh:mm a')}.
                </p>
              </div>
            )}

            {isExpired && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-md flex flex-col items-center justify-center p-12 text-center">
                <div className="w-20 h-20 bg-rose-100 text-rose-600 rounded-3xl flex items-center justify-center mb-6">
                  <AlertCircle size={40} />
                </div>
                <h3 className="text-xl font-black text-on-surface mb-2">Key Expired</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Your access to this property expired on {format(endDate, 'MMM dd, yyyy')} at {format(endDate, 'hh:mm a')}.
                </p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-[2.5rem] border border-outline-variant/10 p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
                <Key size={18} />
                Backup Access Code
              </h3>
              <button 
                onClick={() => setShowCode(!showCode)}
                className="text-xs font-bold text-primary hover:underline"
              >
                {showCode ? 'Hide Code' : 'Show Code'}
              </button>
            </div>
            
            <div className="flex justify-center">
              <div className={`px-12 py-6 bg-surface-container-low rounded-3xl border-2 border-dashed border-outline-variant/30 flex items-center justify-center gap-4 transition-all ${showCode ? 'opacity-100' : 'opacity-50 blur-sm'}`}>
                {showCode ? (
                  <span className="text-4xl font-black tracking-[0.5em] text-on-surface">8429</span>
                ) : (
                  <span className="text-4xl font-black tracking-[0.5em] text-on-surface">••••</span>
                )}
              </div>
            </div>
            <p className="text-[10px] text-on-surface-variant text-center italic">
              Use this code on the physical keypad if the digital key fails.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-[2.5rem] border border-outline-variant/10 shadow-sm p-8 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary">Stay Details</h3>
            
            <div className="flex gap-4">
              <img 
                src={listing.image} 
                alt={listing.title} 
                className="w-20 h-20 rounded-2xl object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-bold text-on-surface line-clamp-1">{listing.title}</p>
                <div className="flex items-center gap-1 text-xs text-on-surface-variant mt-1">
                  <MapPin size={12} />
                  {listing.location}
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-outline-variant/10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <Calendar size={16} />
                  <span className="text-sm font-medium">Check-in</span>
                </div>
                <span className="text-sm font-bold text-on-surface">
                  {format(startDate, 'MMM dd, hh:mm a')}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <Calendar size={16} />
                  <span className="text-sm font-medium">Check-out</span>
                </div>
                <span className="text-sm font-bold text-on-surface">
                  {format(endDate, 'MMM dd, hh:mm a')}
                </span>
              </div>
            </div>
          </div>

          <div className="p-8 bg-emerald-50 rounded-[2.5rem] border border-emerald-100 space-y-4">
            <div className="flex items-center gap-3 text-emerald-600">
              <ShieldCheck size={24} />
              <span className="font-black text-xs uppercase tracking-widest">Secure Access</span>
            </div>
            <p className="text-xs text-emerald-700 leading-relaxed">
              Your digital key is encrypted and uniquely tied to your booking. It will automatically expire at checkout, ensuring the property remains secure for the next guest.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600">
              <CheckCircle2 size={14} />
              No physical key exchange needed
            </div>
          </div>

          <button className="w-full py-4 bg-surface-container-low text-on-surface-variant rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-surface-container-high transition-all">
            <RefreshCcw size={18} />
            Refresh Connection
          </button>
        </div>
      </div>
    </div>
  );
}
