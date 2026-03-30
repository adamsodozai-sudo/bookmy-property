import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import ical from "node-ical";
import axios from "axios";
import { addDays, subDays, eachDayOfInterval, format, parseISO, isWeekend } from "date-fns";

// Types for pricing (redefined for server)
interface PricingRules {
  basePrice: number;
  minPrice: number;
  maxPrice: number;
  seasonality: {
    peakMonths: number[];
    offPeakMonths: number[];
    peakMultiplier: number;
    offPeakMultiplier: number;
  };
  weekendMultiplier: number;
  occupancyAdjustment: {
    daysEmptyThreshold: number;
    discountMultiplier: number;
  };
  events: {
    date: string;
    multiplier: number;
    name: string;
  }[];
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Dynamic Pricing
  app.post("/api/pricing/calculate", (req, res) => {
    const { date, rules, daysSinceLastBooking = 0 } = req.body;
    
    if (!date || !rules) {
      return res.status(400).json({ error: "Date and rules are required" });
    }

    try {
      const targetDate = parseISO(date);
      let price = rules.basePrice;
      const month = targetDate.getMonth();
      const dateStr = format(targetDate, 'yyyy-MM-dd');

      // 1. Seasonality
      if (rules.seasonality.peakMonths.includes(month)) {
        price *= rules.seasonality.peakMultiplier;
      } else if (rules.seasonality.offPeakMonths.includes(month)) {
        price *= rules.seasonality.offPeakMultiplier;
      }

      // 2. Weekend
      if (isWeekend(targetDate)) {
        price *= rules.weekendMultiplier;
      }

      // 3. Local Events
      const event = rules.events.find((e: any) => e.date === dateStr);
      if (event) {
        price *= event.multiplier;
      }

      // 4. Occupancy Rate
      if (daysSinceLastBooking >= rules.occupancyAdjustment.daysEmptyThreshold) {
        price *= rules.occupancyAdjustment.discountMultiplier;
      }

      // 5. Min/Max Limits
      price = Math.max(rules.minPrice, Math.min(rules.maxPrice, price));

      res.json({ 
        price: Math.round(price),
        appliedRules: {
          isPeak: rules.seasonality.peakMonths.includes(month),
          isWeekend: isWeekend(targetDate),
          event: event ? event.name : null,
          isDiscounted: daysSinceLastBooking >= rules.occupancyAdjustment.daysEmptyThreshold
        }
      });
    } catch (error) {
      console.error("Error calculating price:", error);
      res.status(500).json({ error: "Failed to calculate price" });
    }
  });

  // API Route for Calendar Sync
  app.post("/api/calendar/sync", async (req, res) => {
    const { icalUrl, bufferDays = 0 } = req.body;

    if (!icalUrl) {
      return res.status(400).json({ error: "iCal URL is required" });
    }

    try {
      // Fetch iCal data
      const response = await axios.get(icalUrl);
      const data = ical.parseICS(response.data);

      const blockedDates: string[] = [];

      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          const ev = data[k];
          if (ev.type === 'VEVENT' && ev.start && ev.end) {
            const start = new Date(ev.start);
            const end = new Date(ev.end);

            // Apply buffer days
            const bufferedStart = subDays(start, bufferDays);
            const bufferedEnd = addDays(end, bufferDays);

            const days = eachDayOfInterval({
              start: bufferedStart,
              end: bufferedEnd
            });

            days.forEach(day => {
              blockedDates.push(format(day, 'yyyy-MM-dd'));
            });
          }
        }
      }

      // Remove duplicates
      const uniqueBlockedDates = Array.from(new Set(blockedDates));

      res.json({ blockedDates: uniqueBlockedDates });
    } catch (error) {
      console.error("Error syncing calendar:", error);
      res.status(500).json({ error: "Failed to sync calendar" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
