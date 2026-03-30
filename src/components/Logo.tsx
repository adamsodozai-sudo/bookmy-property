import { Home, Key } from 'lucide-react';

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  onClick?: () => void;
}

export default function Logo({ className = "", size = 24, showText = true, onClick }: LogoProps) {
  return (
    <div 
      className={`flex items-center gap-3 cursor-pointer group ${className}`}
      onClick={onClick}
    >
      <div className="relative">
        <div 
          className="bg-primary rounded-xl flex items-center justify-center text-on-primary shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform"
          style={{ width: size * 1.8, height: size * 1.8 }}
        >
          <div className="relative">
            <Home size={size} strokeWidth={2.5} />
            <div className="absolute -bottom-1 -right-1 bg-tertiary text-on-tertiary rounded-full p-0.5 border-2 border-primary shadow-sm">
              <Key size={size * 0.4} strokeWidth={3} />
            </div>
          </div>
        </div>
      </div>
      {showText && (
        <div className="flex flex-col -space-y-1">
          <span className="text-xl font-black tracking-tighter text-primary font-headline uppercase leading-none">
            Book My <span className="text-tertiary">Property</span>
          </span>
          <span className="text-[10px] font-bold tracking-[0.2em] text-on-surface-variant/60 uppercase">
            Global Rentals
          </span>
        </div>
      )}
    </div>
  );
}
