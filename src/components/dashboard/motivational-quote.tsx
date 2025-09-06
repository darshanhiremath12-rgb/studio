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
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    setDailyQuote(quotes[dayOfYear % quotes.length]);
  }, []);

  if (!dailyQuote.quote) {
    return null;
  }

  return (
    <div className="text-center p-6 border border-dashed border-border rounded-lg bg-card shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
      <p className="text-lg italic text-foreground">“{dailyQuote.quote}”</p>
      <p className="text-right text-sm text-muted-foreground mt-2">- {dailyQuote.author}</p>
    </div>
  );
}
