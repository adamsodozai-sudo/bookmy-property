import React, { useState } from 'react';
import { 
  Sparkles, 
  Image as ImageIcon, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Globe, 
  DollarSign, 
  Layout, 
  Zap,
  Loader2,
  RefreshCcw,
  Languages
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI, Type } from "@google/genai";

interface AIListingResult {
  title: string;
  description: string;
  suggestedPrice: number;
  amenities: string[];
  translations: {
    [key: string]: {
      title: string;
      description: string;
    }
  };
}

export default function AIListingAssistantScreen({ onBack, onSave }: { onBack: () => void, onSave: (result: AIListingResult) => void }) {
  const [images, setImages] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AIListingResult | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const analyzeImages = async () => {
    if (images.length === 0) return;
    setIsAnalyzing(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const imageParts = images.map(img => ({
        inlineData: {
          data: img.split(',')[1],
          mimeType: "image/jpeg"
        }
      }));

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-image",
        contents: {
          parts: [
            ...imageParts,
            { text: "Analyze these property photos and generate a professional listing. Include a catchy title, a detailed description, a suggested nightly price based on the luxury/quality of the space, and a list of key amenities visible. Also provide translations for the title and description in Spanish (es) and French (fr). Return the result in JSON format." }
          ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              suggestedPrice: { type: Type.NUMBER },
              amenities: { type: Type.ARRAY, items: { type: Type.STRING } },
              translations: {
                type: Type.OBJECT,
                properties: {
                  es: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      description: { type: Type.STRING }
                    }
                  },
                  fr: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      description: { type: Type.STRING }
                    }
                  }
                }
              }
            },
            required: ["title", "description", "suggestedPrice", "amenities", "translations"]
          }
        }
      });

      const data = JSON.parse(response.text);
      setResult(data);
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const currentContent = selectedLanguage === 'en' ? result : result?.translations[selectedLanguage];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <button onClick={onBack} className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold text-sm mb-4">
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
          <h1 className="text-4xl font-black tracking-tighter text-on-surface">
            AI Listing <span className="text-primary">Assistant</span>
          </h1>
          <p className="text-on-surface-variant text-lg">Upload photos and let AI craft your perfect listing.</p>
        </div>
        <div className="hidden md:flex items-center gap-4 p-4 bg-primary/5 rounded-2xl border border-primary/10">
          <Sparkles className="text-primary" size={24} />
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-primary">Powered by Gemini</p>
            <p className="text-[10px] text-on-surface-variant">Intelligent property analysis</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <section className="bg-white rounded-[2.5rem] border border-outline-variant/10 p-8 shadow-sm">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
              <ImageIcon size={18} />
              Property Photos
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              {images.map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="aspect-square rounded-2xl overflow-hidden relative group"
                >
                  <img src={img} alt="Property" className="w-full h-full object-cover" />
                  <button 
                    onClick={() => setImages(prev => prev.filter((_, idx) => idx !== i))}
                    className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <RefreshCcw size={14} />
                  </button>
                </motion.div>
              ))}
              <label className="aspect-square rounded-2xl border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-surface-container-low transition-all">
                <ImageIcon size={24} className="text-on-surface-variant" />
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Add Photo</span>
                <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            </div>

            <button 
              onClick={analyzeImages}
              disabled={images.length === 0 || isAnalyzing}
              className="w-full py-5 bg-primary text-on-primary rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Analyzing Property...
                </>
              ) : (
                <>
                  <Zap size={20} />
                  Generate Listing with AI
                </>
              )}
            </button>
          </section>

          <AnimatePresence>
            {result && (
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-primary/5 rounded-[2.5rem] border border-primary/10 p-8 space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
                    <DollarSign size={18} />
                    Pricing Suggestion
                  </h3>
                  <div className="px-4 py-2 bg-white rounded-xl border border-primary/10">
                    <span className="text-2xl font-black text-primary">${result.suggestedPrice}</span>
                    <span className="text-xs text-on-surface-variant font-bold"> / night</span>
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Based on the architectural quality, amenities, and visual appeal of your photos, we suggest a premium nightly rate of ${result.suggestedPrice}.
                </p>
              </motion.section>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-8">
          <AnimatePresence>
            {result ? (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-[2.5rem] border border-outline-variant/10 shadow-sm overflow-hidden"
              >
                <div className="p-8 border-b border-outline-variant/10 flex items-center justify-between bg-surface-container-low">
                  <div className="flex items-center gap-3">
                    <Layout size={20} className="text-primary" />
                    <h3 className="text-sm font-black uppercase tracking-widest text-on-surface">AI Draft</h3>
                  </div>
                  <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-outline-variant/10">
                    {['en', 'es', 'fr'].map(lang => (
                      <button 
                        key={lang}
                        onClick={() => setSelectedLanguage(lang)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${selectedLanguage === lang ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-8 space-y-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-primary">Title</label>
                    <h2 className="text-2xl font-black text-on-surface tracking-tight leading-tight">
                      {currentContent?.title}
                    </h2>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-primary">Description</label>
                    <p className="text-on-surface-variant leading-relaxed">
                      {currentContent?.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-primary">Highlighted Amenities</label>
                    <div className="flex flex-wrap gap-2">
                      {result.amenities.map((amenity, i) => (
                        <div key={i} className="px-4 py-2 bg-surface-container-low rounded-xl text-xs font-bold text-on-surface-variant flex items-center gap-2">
                          <CheckCircle2 size={14} className="text-emerald-500" />
                          {amenity}
                        </div>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => onSave(result)}
                    className="w-full py-5 bg-tertiary text-on-tertiary rounded-2xl font-bold shadow-xl shadow-tertiary/20 hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center gap-3"
                  >
                    Use this Listing
                    <ArrowRight size={20} />
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="h-full min-h-[400px] bg-surface-container-low rounded-[2.5rem] border border-dashed border-outline-variant/30 flex flex-col items-center justify-center p-12 text-center">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-outline mb-6">
                  <Sparkles size={40} />
                </div>
                <h3 className="text-xl font-black text-on-surface mb-2">Ready to assist</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Upload your property photos and I'll help you create a high-converting listing with optimized pricing and multilingual support.
                </p>
              </div>
            )}
          </AnimatePresence>

          <div className="p-8 bg-surface-container-low rounded-[2.5rem] border border-outline-variant/10 space-y-4">
            <div className="flex items-center gap-3 text-primary">
              <Languages size={20} />
              <span className="font-black text-xs uppercase tracking-widest">Global Reach</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Our AI automatically translates your listing into multiple languages, allowing you to reach international travelers and increase your booking potential.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
