import { Camera, Verified, ChevronDown, MapPin, ArrowLeft, ArrowRight, Globe } from 'lucide-react';

export default function CreatePropertyScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="max-w-5xl mx-auto px-6">
      <header className="mb-12 relative">
        <div className="absolute -left-4 top-0 w-1 h-12 bg-primary rounded-full"></div>
        <h1 className="text-5xl font-extrabold text-primary tracking-tight leading-tight mb-2">Rent Your Property</h1>
        <div className="flex items-center space-x-4">
          <span className="text-lg font-semibold text-tertiary">Step 1 of 3</span>
          <span className="h-px w-8 bg-outline-variant"></span>
          <span className="text-on-surface-variant font-medium">Property Details</span>
        </div>
      </header>

      <div className="flex gap-2 mb-12 h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
        <div className="w-1/3 bg-primary rounded-full"></div>
        <div className="w-1/3 bg-transparent"></div>
        <div className="w-1/3 bg-transparent"></div>
      </div>

      <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-8">
            <label className="block text-sm font-bold text-on-surface mb-4 uppercase tracking-widest">Property Gallery</label>
            <div className="relative group cursor-pointer aspect-[16/7] bg-surface-container-low rounded-xl overflow-hidden transition-all hover:bg-surface-container">
              <div className="absolute inset-0 flex flex-col items-center justify-center border-2 border-dashed border-outline-variant rounded-xl m-2 group-hover:border-primary/50 transition-colors">
                <Camera className="text-outline mb-2" size={32} />
                <p className="text-on-surface-variant font-medium">Upload high-quality property photos</p>
                <p className="text-outline text-xs mt-1">Showcase your space to the world</p>
              </div>
            </div>
          </div>
          <div className="md:col-span-4 hidden md:block">
            <div className="p-6 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-xl shadow-sm">
              <Verified className="mb-3" size={24} fill="currentColor" fillOpacity={0.2} />
              <h4 className="font-bold mb-1">Global Reach</h4>
              <p className="text-sm leading-relaxed opacity-90">Our platform connects you with clients from over 150 countries looking for premium stays.</p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="md:col-span-2 space-y-2">
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">Listing Title</label>
            <input 
              className="w-full h-14 px-6 bg-surface-container-highest border-none rounded-lg focus:ring-2 focus:ring-primary/40 text-lg font-medium transition-all outline-none placeholder:text-outline-variant" 
              placeholder="e.g. Modernist Beachfront Villa in Malibu" 
              type="text"
            />
          </div>

          <div className="md:col-span-2 space-y-2">
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">Description</label>
            <textarea 
              className="w-full p-6 bg-surface-container-highest border-none rounded-lg focus:ring-2 focus:ring-primary/40 transition-all outline-none placeholder:text-outline-variant" 
              placeholder="Describe the amenities, location highlights, and guest experience..." 
              rows={5}
            ></textarea>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">Rental Type</label>
            <div className="relative">
              <select className="w-full h-14 pl-6 pr-12 bg-surface-container-highest border-none rounded-lg appearance-none focus:ring-2 focus:ring-primary/40 transition-all outline-none font-medium">
                <option>Entire House</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Penthouse</option>
              </select>
              <ChevronDown className="absolute right-4 top-4 text-outline pointer-events-none" size={20} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">Max Guests</label>
            <div className="relative">
              <input className="w-full h-14 pl-6 pr-16 bg-surface-container-highest border-none rounded-lg focus:ring-2 focus:ring-primary/40 transition-all outline-none font-medium" placeholder="0" type="number"/>
              <span className="absolute right-6 top-4 text-xs font-bold text-outline uppercase">Guests</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">Price per Night</label>
            <div className="relative">
              <span className="absolute left-6 top-4 text-primary font-bold">$</span>
              <input className="w-full h-14 pl-12 pr-6 bg-surface-container-highest border-none rounded-lg focus:ring-2 focus:ring-primary/40 transition-all outline-none font-medium text-primary" placeholder="0.00" type="number"/>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">Location (Global)</label>
            <div className="relative">
              <Globe className="absolute left-6 top-4 text-outline" size={20} />
              <input className="w-full h-14 pl-14 pr-6 bg-surface-container-highest border-none rounded-lg focus:ring-2 focus:ring-primary/40 transition-all outline-none font-medium" placeholder="Enter city, country or address..." type="text"/>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-xl overflow-hidden h-64 bg-surface-container-low shadow-sm relative group">
          <div className="absolute inset-0 bg-primary/5 z-10 pointer-events-none"></div>
          <img 
            src="https://picsum.photos/seed/globalmap/1200/400" 
            alt="Global Map" 
            className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-6 left-6 z-20 bg-white/80 backdrop-blur-md p-4 rounded-lg flex items-center space-x-3 shadow-lg">
            <MapPin className="text-primary" size={20} fill="currentColor" fillOpacity={0.2} />
            <span className="text-sm font-semibold text-primary">Access clients worldwide with precise mapping</span>
          </div>
        </div>

        <div className="pt-12 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="px-8 py-4 font-semibold text-primary hover:bg-primary/5 rounded-lg transition-all flex items-center gap-2" 
            type="button"
          >
            <ArrowLeft size={18} />
            Back
          </button>
          <div className="flex gap-4">
            <button className="px-8 py-4 bg-surface-container-high text-on-surface font-semibold rounded-lg hover:bg-surface-container-highest transition-all" type="button">
              Save Draft
            </button>
            <button className="px-12 py-4 bg-primary text-on-primary font-bold rounded-lg shadow-lg shadow-primary/20 hover:bg-primary-container transition-all flex items-center gap-2" type="submit">
              Continue
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
