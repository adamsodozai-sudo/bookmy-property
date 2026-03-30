import React, { useState } from 'react';
import { TrendingUp, DollarSign, Calendar, Zap, Info, Save } from 'lucide-react';
import { motion } from 'motion/react';
import { PricingRules } from '../types';

interface PricingSettingsProps {
  initialRules: PricingRules;
  onSave: (rules: PricingRules) => void;
}

export default function PricingSettings({ initialRules, onSave }: PricingSettingsProps) {
  const [rules, setRules] = useState<PricingRules>(initialRules);

  const handleSave = () => {
    onSave(rules);
  };

  return (
    <div className="bg-white rounded-3xl border border-outline-variant/10 shadow-sm overflow-hidden">
      <div className="p-8 border-b border-outline-variant/10 flex items-center justify-between bg-surface-container-low">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <TrendingUp size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-on-surface tracking-tight">Dynamic Pricing Engine</h3>
            <p className="text-sm text-on-surface-variant">Auto-adjust rates based on market demand</p>
          </div>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-on-primary rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all active:scale-95"
        >
          <Save size={18} />
          Save Rules
        </button>
      </div>

      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Base Pricing */}
        <div className="space-y-8">
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
              <DollarSign size={14} />
              Base Limits
            </h4>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase">Min Price</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">$</span>
                  <input 
                    type="number" 
                    value={rules.minPrice}
                    onChange={(e) => setRules({...rules, minPrice: parseInt(e.target.value)})}
                    className="w-full pl-8 pr-4 py-3 bg-surface-container-lowest border border-outline-variant/10 rounded-xl font-bold focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase">Max Price</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">$</span>
                  <input 
                    type="number" 
                    value={rules.maxPrice}
                    onChange={(e) => setRules({...rules, maxPrice: parseInt(e.target.value)})}
                    className="w-full pl-8 pr-4 py-3 bg-surface-container-lowest border border-outline-variant/10 rounded-xl font-bold focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
              <Calendar size={14} />
              Seasonality
            </h4>
            <div className="space-y-6">
              <div className="p-4 bg-surface-container-low rounded-2xl border border-outline-variant/5">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold">Peak Season Multiplier</span>
                  <span className="text-sm font-black text-primary">{rules.seasonality.peakMultiplier}x</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="3" 
                  step="0.1"
                  value={rules.seasonality.peakMultiplier}
                  onChange={(e) => setRules({...rules, seasonality: {...rules.seasonality, peakMultiplier: parseFloat(e.target.value)}})}
                  className="w-full accent-primary"
                />
              </div>
              <div className="p-4 bg-surface-container-low rounded-2xl border border-outline-variant/5">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold">Off-Peak Multiplier</span>
                  <span className="text-sm font-black text-primary">{rules.seasonality.offPeakMultiplier}x</span>
                </div>
                <input 
                  type="range" 
                  min="0.5" 
                  max="1" 
                  step="0.05"
                  value={rules.seasonality.offPeakMultiplier}
                  onChange={(e) => setRules({...rules, seasonality: {...rules.seasonality, offPeakMultiplier: parseFloat(e.target.value)}})}
                  className="w-full accent-primary"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Demand Rules */}
        <div className="space-y-8">
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
              <Zap size={14} />
              Demand Adjustments
            </h4>
            <div className="space-y-6">
              <div className="p-6 bg-primary/5 rounded-3xl border border-primary/10">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <span className="text-sm font-bold block">Weekend Premium</span>
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">Fri, Sat, Sun</span>
                  </div>
                  <span className="text-lg font-black text-primary">{rules.weekendMultiplier}x</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="2" 
                  step="0.05"
                  value={rules.weekendMultiplier}
                  onChange={(e) => setRules({...rules, weekendMultiplier: parseFloat(e.target.value)})}
                  className="w-full accent-primary"
                />
              </div>

              <div className="p-6 bg-tertiary/5 rounded-3xl border border-tertiary/10">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <span className="text-sm font-bold block">Low Occupancy Discount</span>
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">If empty for {rules.occupancyAdjustment.daysEmptyThreshold}+ days</span>
                  </div>
                  <span className="text-lg font-black text-tertiary">{rules.occupancyAdjustment.discountMultiplier}x</span>
                </div>
                <input 
                  type="range" 
                  min="0.5" 
                  max="1" 
                  step="0.05"
                  value={rules.occupancyAdjustment.discountMultiplier}
                  onChange={(e) => setRules({...rules, occupancyAdjustment: {...rules.occupancyAdjustment, discountMultiplier: parseFloat(e.target.value)}})}
                  className="w-full accent-tertiary"
                />
              </div>
            </div>
          </div>

          <div className="p-6 bg-surface-container-highest rounded-3xl border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-4">
              <Info className="text-primary" size={20} />
              <h5 className="font-bold text-sm">How it works</h5>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              The engine calculates your daily rate by applying multipliers in sequence. For example, a weekend in peak season with a local concert will compound all three multipliers, but will never exceed your set <strong>Max Price</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
