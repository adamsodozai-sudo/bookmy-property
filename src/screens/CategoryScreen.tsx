import { Building2, Car, PencilRuler, ArrowRight, Verified, Home } from 'lucide-react';
import { motion } from 'motion/react';

export default function CategoryScreen({ onSelect }: { onSelect: (cat: string) => void }) {
  const categories = [
    {
      id: 'property',
      title: 'Property',
      icon: <Building2 size={32} />,
      desc: 'Rent out your residential or commercial property. From luxury villas to modern apartments.',
      img: 'https://picsum.photos/seed/property/600/400'
    },
    {
      id: 'hotel-room',
      title: 'Hotel Room',
      icon: <Verified size={32} />,
      desc: 'List your hotel rooms or boutique stays. Provide guests with a premium experience worldwide.',
      img: 'https://picsum.photos/seed/hotel/600/400',
      offset: true
    },
    {
      id: 'guest-house',
      title: 'Guest House',
      icon: <Home size={32} />,
      desc: 'Offer cozy, personalized stays in your guest house. Perfect for travelers seeking a local experience.',
      img: 'https://picsum.photos/seed/guesthouse/600/400'
    },
    {
      id: 'asset',
      title: 'High-Value Asset',
      icon: <Car size={32} />,
      desc: 'Rent out luxury vehicles, professional equipment, or other high-value assets to verified clients.',
      img: 'https://picsum.photos/seed/asset/600/400',
      offset: true
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <header className="mb-16 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-primary mb-6 leading-tight">
          What are you listing?
        </h1>
        <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto">
          Choose a category to get started with your listing. Experience our curated architectural ecosystem.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((cat) => (
          <motion.div 
            key={cat.id}
            whileHover={{ y: -8 }}
            onClick={() => onSelect(cat.id)}
            className={`group relative flex flex-col bg-white rounded-xl overflow-hidden shadow-[0px_12px_32px_rgba(26,27,34,0.06)] hover:shadow-[0px_20px_48px_rgba(26,27,34,0.1)] transition-all duration-300 cursor-pointer border border-outline-variant/15 ${cat.offset ? 'lg:translate-y-8' : ''}`}
          >
            <div className="h-64 overflow-hidden">
              <img 
                src={cat.img} 
                alt={cat.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow bg-gradient-to-br from-white to-surface-container-low">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  {cat.icon}
                </div>
                <h2 className="text-2xl font-bold text-on-surface">{cat.title}</h2>
              </div>
              <p className="text-on-surface-variant mb-6 flex-grow">
                {cat.desc}
              </p>
              <div className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                Start Listing <ArrowRight className="ml-2" size={18} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-24 text-center">
        <div className="inline-flex items-center gap-3 px-4 py-2 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-sm font-semibold tracking-wide uppercase">
          <Verified size={18} fill="currentColor" fillOpacity={0.2} />
          Verified Architectural Network
        </div>
        <p className="mt-4 text-on-surface-variant text-sm italic">
          All listings undergo a mandatory quality assurance review to maintain marketplace integrity.
        </p>
      </div>
    </div>
  );
}
