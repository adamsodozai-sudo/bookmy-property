import React, { useState } from 'react';
import { 
  ShieldCheck, 
  FileText, 
  Video, 
  Phone, 
  Mail, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  Upload,
  Camera,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VerificationScreenProps {
  onBack: () => void;
  onComplete: () => void;
}

type VerificationStep = 'overview' | 'id' | 'phone' | 'email' | 'property';

export default function VerificationScreen({ onBack, onComplete }: VerificationScreenProps) {
  const [step, setStep] = useState<VerificationStep>('overview');
  const [isUploading, setIsUploading] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  const handleCompleteStep = (stepName: string) => {
    setCompletedSteps([...completedSteps, stepName]);
    setStep('overview');
  };

  const renderStep = () => {
    switch (step) {
      case 'overview':
        return (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mx-auto mb-6">
                <ShieldCheck size={40} />
              </div>
              <h1 className="text-3xl font-black tracking-tighter text-on-surface mb-2">Trust & Safety Verification</h1>
              <p className="text-on-surface-variant max-w-md mx-auto">Complete your identity and property verification to unlock full access and earn the Verified Badge.</p>
            </div>

            <div className="grid gap-4">
              <VerificationItem 
                icon={FileText} 
                title="Government ID" 
                description="Upload a photo of your passport or driver's license."
                status={completedSteps.includes('id') ? 'verified' : 'unverified'}
                onClick={() => setStep('id')}
              />
              <VerificationItem 
                icon={Phone} 
                title="Phone Number" 
                description="Verify your mobile number via SMS."
                status={completedSteps.includes('phone') ? 'verified' : 'unverified'}
                onClick={() => setStep('phone')}
              />
              <VerificationItem 
                icon={Mail} 
                title="Email Address" 
                description="Confirm your email to receive important updates."
                status={completedSteps.includes('email') ? 'verified' : 'unverified'}
                onClick={() => setStep('email')}
              />
              <VerificationItem 
                icon={Video} 
                title="Property Verification" 
                description="Schedule a quick video call or upload property documents."
                status={completedSteps.includes('property') ? 'verified' : 'unverified'}
                onClick={() => setStep('property')}
              />
            </div>

            <div className="pt-8">
              <button 
                onClick={onComplete}
                disabled={completedSteps.length < 3}
                className="w-full py-4 bg-primary text-on-primary rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-50 disabled:grayscale"
              >
                {completedSteps.length >= 3 ? 'Finish Verification' : `Complete ${3 - completedSteps.length} more steps`}
              </button>
            </div>
          </div>
        );

      case 'id':
        return (
          <div className="space-y-8">
            <button onClick={() => setStep('overview')} className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold text-sm">
              <ArrowLeft size={16} /> Back
            </button>
            <div className="space-y-2">
              <h2 className="text-2xl font-black tracking-tight">Government ID Verification</h2>
              <p className="text-on-surface-variant">We use industry-standard encryption to protect your data.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-8 border-2 border-dashed border-outline-variant/20 rounded-3xl flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors cursor-pointer group">
                <div className="w-16 h-16 bg-surface-container-low rounded-2xl flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors mb-4">
                  <Camera size={32} />
                </div>
                <span className="font-bold text-on-surface">Passport</span>
                <span className="text-xs text-on-surface-variant">Take a photo</span>
              </div>
              <div className="p-8 border-2 border-dashed border-outline-variant/20 rounded-3xl flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors cursor-pointer group">
                <div className="w-16 h-16 bg-surface-container-low rounded-2xl flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors mb-4">
                  <Upload size={32} />
                </div>
                <span className="font-bold text-on-surface">Driver's License</span>
                <span className="text-xs text-on-surface-variant">Upload file</span>
              </div>
            </div>
            <button 
              onClick={() => handleCompleteStep('id')}
              className="w-full py-4 bg-primary text-on-primary rounded-2xl font-bold"
            >
              Continue
            </button>
          </div>
        );

      case 'phone':
        return (
          <div className="space-y-8">
            <button onClick={() => setStep('overview')} className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold text-sm">
              <ArrowLeft size={16} /> Back
            </button>
            <div className="space-y-2">
              <h2 className="text-2xl font-black tracking-tight">Verify Phone Number</h2>
              <p className="text-on-surface-variant">We'll send a 6-digit code to your mobile device.</p>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4">
                <input type="text" placeholder="+1" className="w-20 px-4 py-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl font-bold outline-none" />
                <input type="text" placeholder="Phone Number" className="flex-grow px-4 py-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl font-bold outline-none" />
              </div>
              <button 
                onClick={() => handleCompleteStep('phone')}
                className="w-full py-4 bg-primary text-on-primary rounded-2xl font-bold"
              >
                Send Code
              </button>
            </div>
          </div>
        );

      case 'email':
        return (
          <div className="space-y-8">
            <button onClick={() => setStep('overview')} className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold text-sm">
              <ArrowLeft size={16} /> Back
            </button>
            <div className="space-y-2">
              <h2 className="text-2xl font-black tracking-tight">Confirm Email</h2>
              <p className="text-on-surface-variant">A verification link has been sent to your email address.</p>
            </div>
            <div className="p-8 bg-primary/5 rounded-3xl border border-primary/10 text-center">
              <Mail className="mx-auto text-primary mb-4" size={48} />
              <p className="font-bold text-on-surface mb-2">Check your inbox</p>
              <p className="text-sm text-on-surface-variant">We sent a link to adamsodozai@gmail.com</p>
            </div>
            <button 
              onClick={() => handleCompleteStep('email')}
              className="w-full py-4 bg-primary text-on-primary rounded-2xl font-bold"
            >
              I've Verified
            </button>
          </div>
        );

      case 'property':
        return (
          <div className="space-y-8">
            <button onClick={() => setStep('overview')} className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold text-sm">
              <ArrowLeft size={16} /> Back
            </button>
            <div className="space-y-2">
              <h2 className="text-2xl font-black tracking-tight">Property Verification</h2>
              <p className="text-on-surface-variant">Choose your preferred method to verify your property.</p>
            </div>
            <div className="grid gap-4">
              <div className="p-6 bg-white border border-outline-variant/10 rounded-3xl flex items-center gap-4 hover:border-primary transition-all cursor-pointer group">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <Video size={24} />
                </div>
                <div className="flex-grow">
                  <p className="font-bold text-on-surface">Live Video Call</p>
                  <p className="text-xs text-on-surface-variant">Quick 5-min walkthrough with an agent.</p>
                </div>
                <ChevronRight size={20} className="text-on-surface-variant group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="p-6 bg-white border border-outline-variant/10 rounded-3xl flex items-center gap-4 hover:border-primary transition-all cursor-pointer group">
                <div className="w-12 h-12 bg-tertiary/10 rounded-2xl flex items-center justify-center text-tertiary">
                  <FileText size={24} />
                </div>
                <div className="flex-grow">
                  <p className="font-bold text-on-surface">Document Upload</p>
                  <p className="text-xs text-on-surface-variant">Upload ownership or utility documents.</p>
                </div>
                <ChevronRight size={20} className="text-on-surface-variant group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            <button 
              onClick={() => handleCompleteStep('property')}
              className="w-full py-4 bg-primary text-on-primary rounded-2xl font-bold"
            >
              Submit for Review
            </button>
          </div>
        );
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] border border-outline-variant/10 shadow-sm p-12"
      >
        {renderStep()}
      </motion.div>
    </div>
  );
}

function VerificationItem({ icon: Icon, title, description, status, onClick }: { 
  icon: any, 
  title: string, 
  description: string, 
  status: 'verified' | 'unverified' | 'pending',
  onClick: () => void 
}) {
  return (
    <button 
      onClick={onClick}
      disabled={status === 'verified'}
      className={`w-full p-6 rounded-3xl border transition-all flex items-center gap-4 text-left group ${
        status === 'verified' 
          ? 'bg-emerald-50 border-emerald-100 cursor-default' 
          : 'bg-white border-outline-variant/10 hover:border-primary hover:shadow-md'
      }`}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
        status === 'verified' ? 'bg-emerald-500 text-white' : 'bg-surface-container-low text-on-surface-variant group-hover:text-primary transition-colors'
      }`}>
        {status === 'verified' ? <CheckCircle2 size={28} /> : <Icon size={28} />}
      </div>
      <div className="flex-grow">
        <h3 className={`font-bold ${status === 'verified' ? 'text-emerald-900' : 'text-on-surface'}`}>{title}</h3>
        <p className={`text-xs ${status === 'verified' ? 'text-emerald-700' : 'text-on-surface-variant'}`}>{description}</p>
      </div>
      {status !== 'verified' && (
        <ChevronRight size={20} className="text-on-surface-variant group-hover:translate-x-1 transition-transform" />
      )}
    </button>
  );
}
