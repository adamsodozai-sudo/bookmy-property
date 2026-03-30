import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Award, 
  Briefcase, 
  Star, 
  ShieldCheck,
  Edit3,
  Camera,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProfileScreenProps {
  is2FAEnabled: boolean;
  isVerified: boolean;
  onToggle2FA: () => void;
  onStartVerification: () => void;
}

export default function ProfileScreen({ is2FAEnabled, isVerified, onToggle2FA, onStartVerification }: ProfileScreenProps) {
  return (
    <div className="max-w-5xl mx-auto px-6">
      <div className="bg-white rounded-[2.5rem] border border-outline-variant/10 shadow-sm overflow-hidden mb-12">
        <div className="h-48 bg-gradient-to-r from-primary/20 via-tertiary/10 to-primary/20 relative">
          <button className="absolute bottom-6 right-8 px-4 py-2 bg-white/80 backdrop-blur-md rounded-xl text-xs font-bold text-primary flex items-center gap-2 hover:bg-white transition-all">
            <Camera size={16} />
            Change Cover
          </button>
        </div>
        <div className="px-12 pb-12">
          <div className="relative -mt-16 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="flex flex-col md:flex-row md:items-end gap-6">
              <div className="w-32 h-32 rounded-3xl bg-white p-1 shadow-xl relative">
                <img 
                  src="https://picsum.photos/seed/architect/300/300" 
                  alt="Profile" 
                  className="w-full h-full object-cover rounded-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center text-white ${isVerified ? 'bg-emerald-500' : 'bg-amber-500'}`}>
                  {isVerified ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                </div>
              </div>
              <div className="pb-2">
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-3xl font-black tracking-tighter text-on-surface">Julian V. Rossi</h1>
                  {isVerified ? (
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-widest rounded-full">Verified</span>
                  ) : (
                    <button 
                      onClick={onStartVerification}
                      className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-amber-200 transition-colors"
                    >
                      Verify Now
                    </button>
                  )}
                </div>
                <p className="text-on-surface-variant font-medium">Principal Architect at Rossi & Associates</p>
              </div>
            </div>
            <div className="flex gap-3 pb-2">
              <button className="px-6 py-3 bg-primary text-on-primary rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all active:scale-95 flex items-center gap-2">
                <Edit3 size={18} />
                Edit Profile
              </button>
              <button className="p-3 bg-surface-container-low border border-outline-variant/10 rounded-xl text-on-surface-variant hover:text-primary transition-all">
                <Globe size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <section>
                <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-4">Professional Bio</h3>
                <p className="text-on-surface-variant leading-relaxed text-lg">
                  Award-winning architect with over 15 years of experience in modernist residential design and sustainable urban planning. Specializing in concrete-glass structures that harmonize with natural landscapes. Based in Zurich, serving global clients.
                </p>
              </section>

              <section>
                <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-6">Expertise & Focus</h3>
                <div className="flex flex-wrap gap-3">
                  {['Modernist Design', 'Sustainable Materials', 'Luxury Residential', 'Urban Planning', 'Interior Architecture', 'Project Management'].map(tag => (
                    <span key={tag} className="px-4 py-2 bg-surface-container-low border border-outline-variant/10 rounded-xl text-sm font-bold text-on-surface">
                      {tag}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-black uppercase tracking-widest text-primary">Recent Achievements</h3>
                  <button className="text-xs font-bold text-primary hover:underline">View Portfolio</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant/5 flex gap-4">
                    <div className="w-12 h-12 bg-tertiary/10 rounded-xl flex items-center justify-center text-tertiary shrink-0">
                      <Award size={24} />
                    </div>
                    <div>
                      <div className="font-bold text-on-surface">Pritzker Nominee 2023</div>
                      <div className="text-xs text-on-surface-variant">Recognized for innovative use of recycled materials.</div>
                    </div>
                  </div>
                  <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant/5 flex gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <div className="font-bold text-on-surface">Verified Top Seller</div>
                      <div className="text-xs text-on-surface-variant">Consistent 5-star rating across 50+ transactions.</div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <div className="bg-surface-container-low rounded-3xl p-8 border border-outline-variant/10">
                <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-6">Contact Information</h3>
                <div className="space-y-5">
                  <div className="flex items-center gap-4 text-on-surface-variant">
                    <Mail size={18} className="text-primary" />
                    <span className="text-sm font-medium">julian@rossi-arch.com</span>
                  </div>
                  <div className="flex items-center gap-4 text-on-surface-variant">
                    <Phone size={18} className="text-primary" />
                    <span className="text-sm font-medium">+41 44 123 45 67</span>
                  </div>
                  <div className="flex items-center gap-4 text-on-surface-variant">
                    <MapPin size={18} className="text-primary" />
                    <span className="text-sm font-medium">Zurich, Switzerland</span>
                  </div>
                  <div className="flex items-center gap-4 text-on-surface-variant">
                    <Briefcase size={18} className="text-primary" />
                    <span className="text-sm font-medium">Rossi & Associates</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-low rounded-3xl p-8 border border-outline-variant/10">
                <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-6">Seller Rating</h3>
                <div className="flex items-center gap-2 mb-4">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} size={20} className="text-amber-400" fill="currentColor" />
                  ))}
                  <span className="ml-2 font-black text-on-surface">5.0</span>
                </div>
                <div className="text-xs text-on-surface-variant font-medium">Based on 128 verified reviews</div>
                <div className="mt-6 pt-6 border-t border-outline-variant/10">
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="text-on-surface-variant">Response Rate</span>
                    <span className="text-primary">98%</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="w-[98%] h-full bg-primary"></div>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-low rounded-3xl p-8 border border-outline-variant/10">
                <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-6">Security Settings</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-on-surface">Two-Step Verification</div>
                      <div className="text-[10px] text-on-surface-variant">Add an extra layer of security.</div>
                    </div>
                  </div>
                  <button 
                    onClick={onToggle2FA}
                    className={`w-12 h-6 rounded-full p-1 transition-all flex items-center ${is2FAEnabled ? 'bg-primary' : 'bg-surface-container-highest'}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-all ${is2FAEnabled ? 'ml-auto' : 'ml-0'}`}></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
