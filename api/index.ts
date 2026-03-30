import express from "express";
import ical from "node-ical";
import axios from "axios";
import { addDays, subDays, eachDayOfInterval, format, parseISO, isWeekend } from "date-fns";

const app = express();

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

    // 2. Weekend Adjustment
    if (isWeekend(targetDate)) {
      price *= rules.weekendMultiplier;
    }

    // 3. Special Events
    const event = rules.events.find((e: any) => e.date === dateStr);
    if (event) {
      price *= event.multiplier;
    }

    // 4. Occupancy Adjustment (Discount if empty for a while)
    if (daysSinceLastBooking >= rules.occupancyAdjustment.daysEmptyThreshold) {
      price *= rules.occupancyAdjustment.discountMultiplier;
    }

    // Ensure within bounds
    price = Math.max(rules.minPrice, Math.min(price, rules.maxPrice));

    res.json({ price: Math.round(price), date: dateStr });
  } catch (error) {
    res.status(500).json({ error: "Failed to calculate price" });
  }
});

// API Route for iCal Sync
app.post("/api/calendar/sync", async (req, res) => {
  const { icalUrls, bufferDays = 0 } = req.body;

  if (!icalUrls || !Array.isArray(icalUrls)) {
    return res.status(400).json({ error: "icalUrls array is required" });
  }

  try {
    const blockedDates: string[] = [];

    for (const url of icalUrls) {
      const response = await axios.get(url);
      const data = ical.parseICS(response.data);

      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          const ev = data[k];
          if (ev.type === 'VEVENT') {
            const start = new Date(ev.start as Date);
            const end = new Date(ev.end as Date);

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
    }

    // Remove duplicates
    const uniqueBlockedDates = Array.from(new Set(blockedDates));

    res.json({ blockedDates: uniqueBlockedDates });
  } catch (error) {
    console.error("Error syncing calendar:", error);
    res.status(500).json({ error: "Failed to sync calendar" });
  }
});

export default app;
