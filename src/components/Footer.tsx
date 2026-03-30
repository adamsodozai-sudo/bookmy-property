import { Globe, Rss, Mail, Languages } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="w-full py-16 border-t border-outline-variant/20 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-12">
        <div className="col-span-2 md:col-span-1">
          <Logo size={20} className="mb-4" />
          <p className="text-on-surface-variant mb-6 text-sm leading-relaxed">
            Connecting owners with clients worldwide for seamless property and asset rentals.
          </p>
        </div>
        <div>
          <h5 className="font-bold text-primary mb-6 text-sm uppercase tracking-widest">Platform</h5>
          <ul className="space-y-4 text-sm">
            <li><a className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-opacity" href="#">Browse Listings</a></li>
            <li><a className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-opacity" href="#">Pro Services</a></li>
            <li><a className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-opacity" href="#">Sellers Hub</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold text-primary mb-6 text-sm uppercase tracking-widest">Legal</h5>
          <ul className="space-y-4 text-sm">
            <li><a className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-opacity" href="#">Privacy Policy</a></li>
            <li><a className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-opacity" href="#">Terms of Service</a></li>
            <li><a className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-opacity" href="#">Trust & Safety</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold text-primary mb-6 text-sm uppercase tracking-widest">Support</h5>
          <ul className="space-y-4 text-sm">
            <li><a className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-opacity" href="#">Help Center</a></li>
            <li><a className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-opacity" href="#">Community</a></li>
            <li><a className="text-on-surface-variant hover:text-primary underline decoration-2 underline-offset-4 transition-opacity" href="#">API Docs</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 mt-16 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-on-surface-variant text-xs">© 2024 Book My Property. Global Rental Solutions.</p>
        <div className="flex gap-6 text-on-surface-variant">
          <Globe size={18} className="cursor-pointer hover:text-primary transition-colors" />
          <Rss size={18} className="cursor-pointer hover:text-primary transition-colors" />
          <Mail size={18} className="cursor-pointer hover:text-primary transition-colors" />
          <div className="flex items-center gap-2 ml-4">
            <Languages size={18} />
            <span className="text-xs">English (US)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
