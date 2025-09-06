"use client";

import { useEffect, useState } from 'react';
import { Lightbulb } from 'lucide-react';

const suggestions = [
  "Stretch your legs and back.",
  "Do some quick neck and shoulder rolls.",
  "Hydrate! Drink a glass of water.",
  "Look out the window and focus on a distant object for 20 seconds.",
  "Tidy up one small area of your desk.",
  "Practice mindful breathing for one minute.",
  "Jot down three things you're grateful for.",
  "Listen to one of your favorite upbeat songs.",
];

export function SmartBreaks() {
  const [suggestion, setSuggestion] = useState('');

  useEffect(() => {
    // This will only run on the client, after initial hydration
    setSuggestion(suggestions[Math.floor(Math.random() * suggestions.length)]);
  }, []);

  if (!suggestion) {
    return (
        <div className="p-4 bg-secondary/50 rounded-lg text-center animate-pulse">
            <div className="h-4 bg-muted-foreground/20 rounded w-3/4 mx-auto"></div>
            <div className="h-3 bg-muted-foreground/20 rounded w-1/2 mx-auto mt-2"></div>
        </div>
    );
  }

  return (
    <div className="p-4 bg-secondary/50 rounded-lg text-center">
      <p className="font-semibold text-secondary-foreground flex items-center justify-center gap-2">
        <Lightbulb className="text-primary"/>
        Smart Break Idea
      </p>
      <p className="text-muted-foreground mt-1 text-sm">{suggestion}</p>
    </div>
  );
}
