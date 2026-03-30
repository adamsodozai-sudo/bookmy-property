import { Bell, ShoppingCart, Menu, User, MessageSquare } from 'lucide-react';
import Logo from './Logo';

interface NavbarProps {
  onNavigate: (screen: any) => void;
  minimal?: boolean;
  isLoggedIn: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
}

export default function Navbar({ onNavigate, minimal = false, isLoggedIn, onSignIn, onSignOut }: NavbarProps) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-[0px_12px_32px_rgba(26,27,34,0.06)]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Logo 
            size={24} 
            className="cursor-pointer"
            onClick={() => onNavigate('browse')} 
          />
          {!minimal && (
            <div className="hidden md:flex items-center gap-8 font-headline font-medium text-sm tracking-tight">
              <button 
                className="text-on-surface-variant hover:text-primary transition-all duration-300"
                onClick={() => onNavigate('browse')}
              >
                Browse
              </button>
              <button 
                className="text-on-surface-variant hover:text-primary transition-all duration-300"
                onClick={() => onNavigate('dashboard')}
              >
                Dashboard
              </button>
              <button 
                className="text-on-surface-variant hover:text-primary transition-all duration-300"
                onClick={() => onNavigate('pricing')}
              >
                Pricing
              </button>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          {!minimal && (
            <>
              <div className="hidden lg:flex items-center gap-2 mr-4">
                <button className="p-2 text-on-surface-variant hover:bg-primary/5 rounded-full transition-all">
                  <Bell size={20} />
                </button>
                <button className="p-2 text-on-surface-variant hover:bg-primary/5 rounded-full transition-all">
                  <ShoppingCart size={20} />
                </button>
                <button 
                  className="p-2 text-on-surface-variant hover:bg-primary/5 rounded-full transition-all"
                  onClick={() => onNavigate('messages')}
                >
                  <MessageSquare size={20} />
                </button>
                <button 
                  className="p-2 text-on-surface-variant hover:bg-primary/5 rounded-full transition-all"
                  onClick={() => onNavigate('profile')}
                >
                  <User size={20} />
                </button>
              </div>
              {isLoggedIn ? (
                <button 
                  onClick={onSignOut}
                  className="px-5 py-2 text-sm font-semibold text-error hover:bg-error/5 rounded-lg transition-all"
                >
                  Sign Out
                </button>
              ) : (
                <button 
                  onClick={onSignIn}
                  className="px-5 py-2 text-sm font-semibold text-primary hover:bg-primary/5 rounded-lg transition-all"
                >
                  Sign In
                </button>
              )}
              <button 
                className="px-6 py-2.5 text-sm font-bold bg-primary text-on-primary rounded-lg shadow-md hover:bg-primary-container transition-transform active:scale-95"
                onClick={() => onNavigate('category')}
              >
                Post Listing
              </button>
            </>
          )}
          {minimal && (
            <button 
              className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-all text-sm font-medium"
              onClick={() => onNavigate('pricing')}
            >
              Back to Pricing
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
