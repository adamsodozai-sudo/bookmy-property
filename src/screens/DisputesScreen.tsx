import React, { useState } from 'react';
import { 
  AlertTriangle, 
  ShieldCheck, 
  Clock, 
  ChevronRight, 
  FileText, 
  Image as ImageIcon, 
  MessageSquare,
  CheckCircle2,
  XCircle,
  Scale,
  ArrowLeft,
  DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RentalAgreement, Dispute } from '../types';
import { format } from 'date-fns';

interface DisputesScreenProps {
  agreements: RentalAgreement[];
  disputes: Dispute[];
  onFileClaim: (agreementId: string, amount: number, reason: string, evidence: string[]) => void;
  onResolveDispute: (disputeId: string, resolution: 'resolved' | 'rejected') => void;
  onBack: () => void;
}

export default function DisputesScreen({ agreements, disputes, onFileClaim, onResolveDispute, onBack }: DisputesScreenProps) {
  const [selectedAgreement, setSelectedAgreement] = useState<RentalAgreement | null>(null);
  const [claimAmount, setClaimAmount] = useState('');
  const [claimReason, setClaimReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeDisputes = disputes.filter(d => d.status === 'pending');
  const resolvedDisputes = disputes.filter(d => d.status !== 'pending');

  const handleFileClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAgreement || !claimAmount || !claimReason) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      onFileClaim(selectedAgreement.id, parseFloat(claimAmount), claimReason, []);
      setSelectedAgreement(null);
      setClaimAmount('');
      setClaimReason('');
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <button onClick={onBack} className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold text-sm mb-4">
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
          <h1 className="text-4xl font-black tracking-tighter text-on-surface">
            Dispute <span className="text-primary">Resolution</span>
          </h1>
          <p className="text-on-surface-variant text-lg">Manage security deposits and damage claims.</p>
        </div>
        <div className="hidden md:flex items-center gap-4 p-4 bg-primary/5 rounded-2xl border border-primary/10">
          <Scale className="text-primary" size={24} />
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-primary">Fair Mediation</p>
            <p className="text-[10px] text-on-surface-variant">Platform-backed dispute handling</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* Active Disputes Section */}
          <section>
            <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              Active Claims ({activeDisputes.length})
            </h3>
            
            <div className="space-y-4">
              {activeDisputes.length === 0 ? (
                <div className="p-12 bg-surface-container-low rounded-[2.5rem] border border-outline-variant/10 text-center">
                  <CheckCircle2 className="mx-auto text-emerald-500 mb-4" size={48} />
                  <p className="text-on-surface font-bold">No active disputes</p>
                  <p className="text-sm text-on-surface-variant">All security deposits are currently secured or released.</p>
                </div>
              ) : (
                activeDisputes.map((dispute) => (
                  <motion.div 
                    key={dispute.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[2rem] border border-outline-variant/10 p-6 shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                      <div className="space-y-4 flex-grow">
                        <div className="flex items-center gap-3">
                          <div className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-[10px] font-black uppercase tracking-widest">
                            Damage Claim
                          </div>
                          <span className="text-xs text-on-surface-variant font-medium">#{dispute.id}</span>
                        </div>
                        <div>
                          <h4 className="text-lg font-black text-on-surface">${dispute.amount.toFixed(2)} Claim</h4>
                          <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">{dispute.reason}</p>
                        </div>
                        <div className="flex items-center gap-6 pt-2">
                          <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                            <Clock size={14} />
                            Filed {format(new Date(dispute.createdAt), 'MMM dd, yyyy')}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                            <ImageIcon size={14} />
                            {dispute.evidence.length} Evidence Files
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 shrink-0">
                        <button 
                          onClick={() => onResolveDispute(dispute.id, 'resolved')}
                          className="px-6 py-3 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                        >
                          <CheckCircle2 size={16} />
                          Approve Claim
                        </button>
                        <button 
                          onClick={() => onResolveDispute(dispute.id, 'rejected')}
                          className="px-6 py-3 bg-surface-container-high text-on-surface rounded-xl text-xs font-bold hover:bg-surface-container-highest transition-all flex items-center justify-center gap-2"
                        >
                          <XCircle size={16} />
                          Reject Claim
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </section>

          {/* File New Claim Section */}
          <section>
            <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              File New Damage Claim
            </h3>
            
            <div className="bg-white rounded-[2.5rem] border border-outline-variant/10 p-8 shadow-sm">
              <form onSubmit={handleFileClaim} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface-variant">Select Agreement</label>
                  <select 
                    className="w-full px-6 py-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl font-bold outline-none focus:border-primary transition-colors appearance-none"
                    value={selectedAgreement?.id || ''}
                    onChange={(e) => setSelectedAgreement(agreements.find(a => a.id === e.target.value) || null)}
                    required
                  >
                    <option value="">Choose a recent rental...</option>
                    {agreements.filter(a => a.depositStatus === 'held').map(agreement => (
                      <option key={agreement.id} value={agreement.id}>
                        {agreement.id} - ${agreement.totalPrice} ({format(new Date(agreement.startDate), 'MMM dd')})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-on-surface-variant">Claim Amount ($)</label>
                    <div className="relative">
                      <div className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant">
                        <DollarSign size={18} />
                      </div>
                      <input 
                        type="number" 
                        placeholder="0.00"
                        className="w-full pl-12 pr-6 py-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl font-bold outline-none focus:border-primary transition-colors"
                        value={claimAmount}
                        onChange={(e) => setClaimAmount(e.target.value)}
                        max={selectedAgreement?.securityDeposit || 1000}
                        required
                      />
                    </div>
                    {selectedAgreement && (
                      <p className="text-[10px] text-on-surface-variant italic">Max claim: ${selectedAgreement.securityDeposit}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-on-surface-variant">Evidence</label>
                    <button type="button" className="w-full px-6 py-4 bg-surface-container-low border border-dashed border-outline-variant/30 rounded-2xl font-bold text-on-surface-variant flex items-center justify-center gap-2 hover:bg-surface-container-high transition-all">
                      <ImageIcon size={18} />
                      Upload Photos/Videos
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface-variant">Reason for Claim</label>
                  <textarea 
                    placeholder="Describe the damage in detail..."
                    className="w-full px-6 py-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl font-bold h-32 outline-none focus:border-primary transition-colors resize-none"
                    value={claimReason}
                    onChange={(e) => setClaimReason(e.target.value)}
                    required
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting || !selectedAgreement}
                  className="w-full py-5 bg-primary text-on-primary rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Submitting Claim...
                    </>
                  ) : (
                    <>
                      <AlertTriangle size={20} />
                      Submit Damage Claim
                    </>
                  )}
                </button>
              </form>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          {/* Deposit Status Card */}
          <div className="bg-white rounded-[2.5rem] border border-outline-variant/10 shadow-sm p-8 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary">Deposit Overview</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-surface-container-low rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
                    <ShieldCheck size={18} />
                  </div>
                  <span className="text-xs font-bold text-on-surface">Total Held</span>
                </div>
                <span className="text-sm font-black text-on-surface">
                  ${agreements.filter(a => a.depositStatus === 'held').reduce((acc, a) => acc + a.securityDeposit, 0).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center p-4 bg-surface-container-low rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                    <Clock size={18} />
                  </div>
                  <span className="text-xs font-bold text-on-surface">Pending Release</span>
                </div>
                <span className="text-sm font-black text-on-surface">
                  ${agreements.filter(a => a.depositStatus === 'held').length * 250}
                </span>
              </div>
            </div>

            <div className="p-6 bg-primary/5 rounded-3xl border border-primary/10 space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <FileText size={20} />
                <span className="font-bold text-sm">Policy Reminder</span>
              </div>
              <p className="text-[10px] text-on-surface-variant leading-relaxed">
                Security deposits are automatically released 48 hours after checkout if no claim is filed. Once a claim is filed, the deposit is held until the dispute is resolved by our mediation team.
              </p>
            </div>
          </div>

          {/* Resolved Disputes */}
          <div className="bg-white rounded-[2.5rem] border border-outline-variant/10 shadow-sm p-8 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary">Recent Resolutions</h3>
            <div className="space-y-4">
              {resolvedDisputes.length === 0 ? (
                <p className="text-xs text-on-surface-variant italic text-center py-4">No recently resolved disputes.</p>
              ) : (
                resolvedDisputes.slice(0, 3).map(dispute => (
                  <div key={dispute.id} className="flex items-center justify-between py-2 border-b border-outline-variant/5 last:border-0">
                    <div>
                      <p className="text-xs font-bold text-on-surface">Claim #{dispute.id.slice(0, 8)}</p>
                      <p className="text-[10px] text-on-surface-variant">{format(new Date(dispute.createdAt), 'MMM dd')}</p>
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${dispute.status === 'resolved' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {dispute.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
