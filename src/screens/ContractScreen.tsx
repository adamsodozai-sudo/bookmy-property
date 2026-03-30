import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  ShieldCheck, 
  Signature, 
  ArrowRight, 
  Calendar, 
  MapPin, 
  User,
  CheckCircle2,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';
import { motion } from 'motion/react';
import { Listing, RentalAgreement } from '../types';
import { format } from 'date-fns';

interface ContractScreenProps {
  listing: Listing;
  startDate: Date;
  endDate: Date;
  totalPrice: number;
  onSign: (agreement: RentalAgreement) => void;
  onBack: () => void;
}

export default function ContractScreen({ listing, startDate, endDate, totalPrice, onSign, onBack }: ContractScreenProps) {
  const [signature, setSignature] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isSigning, setIsSigning] = useState(false);

  const agreementTerms = `
    RENTAL AGREEMENT

    This Rental Agreement (the "Agreement") is entered into on ${format(new Date(), 'MMMM dd, yyyy')}, between:
    
    OWNER: ${listing.author} (the "Owner")
    RENTER: Adam Sodozai (the "Renter")

    1. PROPERTY: The Owner agrees to rent the following property to the Renter:
       ${listing.title} located at ${listing.location}.

    2. TERM: The rental period shall begin on ${format(startDate, 'MMMM dd, yyyy')} and end on ${format(endDate, 'MMMM dd, yyyy')}.

    3. RENT: The total rent for the term is $${totalPrice.toFixed(2)}.
    
    4. SECURITY DEPOSIT: A security deposit of $${(listing.securityDeposit || 250).toFixed(2)} will be held by the platform. This deposit will be released within 48 hours of checkout if no damage claims are filed.

    5. TERMS AND CONDITIONS:
       a. The Renter agrees to maintain the property in good condition.
       b. No smoking or pets are allowed unless explicitly permitted by the Owner.
       c. The Renter is responsible for any damages caused during the stay.
       d. Cancellation policy: Full refund if cancelled 48 hours before check-in.

    5. DISPUTES: Any disputes arising from this agreement shall be settled through the platform's mediation service.

    6. LEGALLY BINDING: By signing this document, both parties agree to be legally bound by its terms.
  `;

  const handleSign = () => {
    if (!signature || !agreedToTerms) return;
    
    setIsSigning(true);
    
    // Simulate signing process
    setTimeout(() => {
      const agreement: RentalAgreement = {
        id: `AG-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        listingId: listing.id,
        renterId: 'user-123',
        ownerId: 'owner-456',
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        totalPrice: totalPrice,
        securityDeposit: listing.securityDeposit || 250,
        terms: agreementTerms,
        signedAt: new Date().toISOString(),
        signature: signature,
        depositStatus: 'held'
      };
      onSign(agreement);
      setIsSigning(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <button onClick={onBack} className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold text-sm mb-8">
        <ArrowLeft size={16} /> Back to Property
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-[2.5rem] border border-outline-variant/10 shadow-sm overflow-hidden">
            <div className="p-8 bg-surface-container-low border-b border-outline-variant/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <FileText size={24} />
                </div>
                <div>
                  <h1 className="text-xl font-black tracking-tight">Rental Agreement</h1>
                  <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">Legally Binding Document</p>
                </div>
              </div>
              <div className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100 flex items-center gap-2">
                <ShieldCheck size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">Secure</span>
              </div>
            </div>
            
            <div className="p-8 max-h-[500px] overflow-y-auto bg-white font-mono text-sm leading-relaxed whitespace-pre-wrap text-on-surface-variant">
              {agreementTerms}
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-outline-variant/10 shadow-sm p-8 space-y-6">
            <h2 className="text-xl font-black tracking-tight flex items-center gap-2">
              <Signature size={24} className="text-primary" />
              Digital Signature
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-surface-container-low rounded-2xl border border-outline-variant/5">
                <input 
                  type="checkbox" 
                  id="terms" 
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-1 w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer"
                />
                <label htmlFor="terms" className="text-sm text-on-surface-variant cursor-pointer leading-relaxed">
                  I have read and agree to the terms and conditions of this rental agreement. I understand that this is a legally binding contract.
                </label>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-on-surface-variant">Type your full name to sign</label>
                <input 
                  type="text" 
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  placeholder="Adam Sodozai"
                  className="w-full px-6 py-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl font-bold text-lg outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <button 
              onClick={handleSign}
              disabled={!signature || !agreedToTerms || isSigning}
              className="w-full py-5 bg-primary text-on-primary rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-3"
            >
              {isSigning ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Signing...
                </>
              ) : (
                <>
                  Sign & Proceed to Payment
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-[2.5rem] border border-outline-variant/10 shadow-sm p-8 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary">Booking Summary</h3>
            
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
                  <span className="text-sm font-medium">Dates</span>
                </div>
                <span className="text-sm font-bold text-on-surface">
                  {format(startDate, 'MMM dd')} - {format(endDate, 'MMM dd')}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <User size={16} />
                  <span className="text-sm font-medium">Owner</span>
                </div>
                <span className="text-sm font-bold text-on-surface">{listing.author}</span>
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant/10 flex justify-between items-center">
              <span className="text-on-surface-variant font-bold">Total Price</span>
              <span className="text-2xl font-black text-primary">${totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <div className="p-6 bg-primary/5 rounded-3xl border border-primary/10 space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <AlertCircle size={20} />
              <span className="font-bold text-sm">Why sign?</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              A signed agreement protects both you and the owner. It clearly outlines the terms of your stay and provides a legal basis for resolving any potential disputes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
