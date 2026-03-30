import React, { useState, useEffect } from 'react';
import { DayPicker } from 'react-day-picker';
import { format, isSameDay, parseISO } from 'date-fns';
import { Calendar as CalendarIcon, RefreshCw, Settings, ShieldCheck, TrendingUp, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import axios from 'axios';
import { PricingRules } from '../types';

interface SmartCalendarProps {
  propertyId: string;
  initialIcalUrl?: string;
  initialBufferDays?: number;
  isOwner?: boolean;
  pricingRules?: PricingRules;
  onBook?: (startDate: Date, endDate: Date, totalPrice: number) => void;
}

export default function SmartCalendar({ 
  propertyId, 
  initialIcalUrl = '', 
  initialBufferDays = 1, 
  isOwner = false,
  pricingRules,
  onBook
}: SmartCalendarProps) {
  const [icalUrl, setIcalUrl] = useState(initialIcalUrl);
  const [bufferDays, setBufferDays] = useState(initialBufferDays);
  const [blockedDates, setBlockedDates] = useState<Date[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedRange, setSelectedRange] = useState<{ from: Date | undefined; to: Date | undefined }>({ from: undefined, to: undefined });
  const [dynamicPrice, setDynamicPrice] = useState<{ price: number; appliedRules: any } | null>(null);
  const [isCalculatingPrice, setIsCalculatingPrice] = useState(false);

  const syncCalendar = async () => {
    if (!icalUrl) return;
    setIsSyncing(true);
    try {
      const response = await axios.post('/api/calendar/sync', {
        icalUrl,
        bufferDays
      });
      const dates = response.data.blockedDates.map((d: string) => parseISO(d));
      setBlockedDates(dates);
    } catch (error) {
      console.error("Failed to sync calendar:", error);
    } finally {
      setIsSyncing(false);
    }
  };

  const calculatePrice = async (date: Date) => {
    if (!pricingRules) return;
    setIsCalculatingPrice(true);
    try {
      const response = await axios.post('/api/pricing/calculate', {
        date: format(date, 'yyyy-MM-dd'),
        rules: pricingRules,
        daysSinceLastBooking: 10 // Mock occupancy for demo
      });
      setDynamicPrice(response.data);
    } catch (error) {
      console.error("Failed to calculate price:", error);
    } finally {
      setIsCalculatingPrice(false);
    }
  };

  useEffect(() => {
    if (icalUrl) {
      syncCalendar();
    }
  }, [icalUrl, bufferDays]);

  useEffect(() => {
    if (selectedRange.from) {
      calculatePrice(selectedRange.from);
    } else {
      setDynamicPrice(null);
    }
  }, [selectedRange.from, pricingRules]);

  const isDateBlocked = (date: Date) => {
    return blockedDates.some(blockedDate => isSameDay(date, blockedDate));
  };

  return (
    <div className="bg-white rounded-3xl border border-outline-variant/10 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between bg-surface-container-low">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <CalendarIcon size={20} />
          </div>
          <div>
            <h3 className="font-bold text-on-surface">Availability Calendar</h3>
            <p className="text-xs text-on-surface-variant">Real-time sync with Google/iCal</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isOwner && (
            <button 
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 hover:bg-surface-container-high rounded-lg transition-colors text-on-surface-variant"
            >
              <Settings size={20} />
            </button>
          )}
          <button 
            onClick={syncCalendar}
            disabled={isSyncing || !icalUrl}
            className={`p-2 hover:bg-surface-container-high rounded-lg transition-colors text-on-surface-variant ${isSyncing ? 'animate-spin' : ''}`}
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showSettings && isOwner && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-surface-container-lowest border-b border-outline-variant/10"
          >
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">iCal URL</label>
                <input 
                  type="text" 
                  value={icalUrl}
                  onChange={(e) => setIcalUrl(e.target.value)}
                  placeholder="https://calendar.google.com/calendar/ical/..."
                  className="w-full px-4 py-3 bg-white border border-outline-variant/10 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Buffer Days (Cleaning/Maintenance)</label>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" 
                    min="0" 
                    max="5" 
                    value={bufferDays}
                    onChange={(e) => setBufferDays(parseInt(e.target.value))}
                    className="flex-grow accent-primary"
                  />
                  <span className="w-12 text-center font-bold text-primary bg-primary/10 py-1 rounded-lg">{bufferDays}d</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-6 flex flex-col md:flex-row gap-8">
        <div className="flex-grow">
          <DayPicker
            mode="range"
            selected={selectedRange}
            onSelect={(range) => setSelectedRange({ from: range?.from, to: range?.to })}
            disabled={isDateBlocked}
            modifiers={{
              blocked: isDateBlocked
            }}
            modifiersStyles={{
              blocked: { backgroundColor: '#fef2f2', color: '#ef4444', textDecoration: 'line-through' }
            }}
            className="border-none"
            classNames={{
              day_selected: "bg-primary text-on-primary rounded-lg",
              day_today: "font-bold text-primary underline",
              day: "h-10 w-10 text-center text-sm p-0 relative focus-within:relative focus-within:z-20 hover:bg-surface-container-high rounded-lg transition-colors",
              head_cell: "text-on-surface-variant font-bold text-[10px] uppercase tracking-widest pb-4",
              nav_button: "p-2 hover:bg-surface-container-high rounded-lg transition-colors text-on-surface-variant",
              caption: "flex justify-between items-center mb-4 px-2",
              caption_label: "font-bold text-on-surface",
            }}
          />
        </div>

        <div className="md:w-64 space-y-6">
          <div className="p-4 bg-surface-container-low rounded-2xl border border-outline-variant/5">
            <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-4">Legend</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-white border border-outline-variant/20 rounded"></div>
                <span className="text-xs text-on-surface-variant font-medium">Available</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-red-50 border border-red-100 rounded"></div>
                <span className="text-xs text-on-surface-variant font-medium">Blocked / Booked</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-primary rounded"></div>
                <span className="text-xs text-on-surface-variant font-medium">Your Selection</span>
              </div>
            </div>
          </div>

          {!isOwner && (
            <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <div className="flex items-center gap-2 text-primary mb-2">
                <ShieldCheck size={16} />
                <span className="text-xs font-bold uppercase tracking-widest">Verified Dates</span>
              </div>
              <p className="text-[10px] text-on-surface-variant leading-relaxed">
                This calendar is synced in real-time with the owner's verified calendar.
              </p>
            </div>
          )}

          {selectedRange.from && selectedRange.to && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-tertiary/5 rounded-2xl border border-tertiary/10"
            >
              <h4 className="text-xs font-black uppercase tracking-widest text-tertiary mb-2">Selection</h4>
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-sm font-bold text-on-surface">
                    {format(selectedRange.from, 'MMM d')} - {format(selectedRange.to, 'MMM d')}
                  </p>
                  {dynamicPrice && (
                    <div className="flex items-center gap-1.5 mt-1">
                      <TrendingUp size={12} className="text-primary" />
                      <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Dynamic Rate</span>
                    </div>
                  )}
                </div>
                <div className="text-right">
                  {isCalculatingPrice ? (
                    <div className="h-6 w-12 bg-surface-container-highest animate-pulse rounded"></div>
                  ) : (
                    <p className="text-lg font-black text-on-surface">
                      ${dynamicPrice?.price || '---'}
                    </p>
                  )}
                  <span className="text-[10px] text-on-surface-variant uppercase font-bold">/ night</span>
                </div>
              </div>

              {dynamicPrice?.appliedRules && (
                <div className="mb-4 space-y-1">
                  {dynamicPrice.appliedRules.isPeak && (
                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-on-surface-variant uppercase">
                      <div className="w-1 h-1 bg-primary rounded-full"></div>
                      Peak Season Adjustment
                    </div>
                  )}
                  {dynamicPrice.appliedRules.isWeekend && (
                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-on-surface-variant uppercase">
                      <div className="w-1 h-1 bg-primary rounded-full"></div>
                      Weekend Premium
                    </div>
                  )}
                  {dynamicPrice.appliedRules.event && (
                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-primary uppercase">
                      <div className="w-1 h-1 bg-primary rounded-full"></div>
                      Event: {dynamicPrice.appliedRules.event}
                    </div>
                  )}
                  {dynamicPrice.appliedRules.isDiscounted && (
                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-tertiary uppercase">
                      <div className="w-1 h-1 bg-tertiary rounded-full"></div>
                      Low Occupancy Discount
                    </div>
                  )}
                </div>
              )}

              <button 
                onClick={() => onBook?.(selectedRange.from!, selectedRange.to!, dynamicPrice?.price || 0)}
                className="w-full py-2 bg-tertiary text-on-tertiary rounded-xl text-xs font-bold shadow-lg shadow-tertiary/20 hover:scale-105 transition-all active:scale-95"
              >
                Request Booking
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
