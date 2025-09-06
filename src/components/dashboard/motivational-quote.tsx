"use client";

import { useEffect, useState } from 'react';

const quotes = [
  { quote: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { quote: "It’s not the load that breaks you down, it’s the way you carry it.", author: "Lou Holtz" },
  { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" }
];

export function MotivationalQuote() {
  const [dailyQuote, setDailyQuote] = useState({ quote: "", author: "" });

  useEffect(() => {
    // This effect runs only on the client, after hydration
    const today = new Date();
    // Simple logic to get a "daily" quote based on the day of the year
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    setDailyQuote(quotes[dayOfYear % quotes.length]);
  }, []);

  if (!dailyQuote.quote) {
    // Render a placeholder or null on the server and initial client render
    return <div className="h-10 animate-pulse bg-muted rounded-lg" />;
  }

  return (
    <div className="p-4 rounded-lg bg-secondary">
      <p className="text-sm font-semibold text-foreground">“{dailyQuote.quote}”</p>
      <p className="text-xs text-muted-foreground mt-1 text-right">— {dailyQuote.author}</p>
    </div>
  );
}
