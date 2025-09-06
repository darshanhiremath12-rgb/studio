"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { X, ShieldOff } from 'lucide-react';

export function DistractionBlocker() {
  const [sites, setSites] = useState<string[]>(['youtube.com', 'twitter.com', 'facebook.com']);
  const [newSite, setNewSite] = useState('');

  const addSite = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSite && !sites.includes(newSite.trim())) {
      setSites([...sites, newSite.trim()]);
      setNewSite('');
    }
  };

  const removeSite = (siteToRemove: string) => {
    setSites(sites.filter(site => site !== siteToRemove));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldOff className="text-primary" />
          <span>Distraction Blocker</span>
        </CardTitle>
        <CardDescription>List websites to avoid during focus sessions.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={addSite} className="flex gap-2 mb-4">
          <Input 
            value={newSite}
            onChange={(e) => setNewSite(e.target.value)}
            placeholder="e.g., instagram.com"
          />
          <Button type="submit">Add</Button>
        </form>
        <div className="flex flex-wrap gap-2">
          {sites.length > 0 ? (
            sites.map(site => (
              <Badge key={site} variant="secondary" className="flex items-center gap-1.5 pr-1 text-base">
                {site}
                <button onClick={() => removeSite(site)} className="rounded-full hover:bg-muted-foreground/20 p-0.5" aria-label={`Remove ${site}`}>
                  <X className="size-3" />
                </button>
              </Badge>
            ))
          ) : (
            <p className="text-sm text-muted-foreground w-full text-center py-4">No sites blocked. You're free to roam!</p>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-4 text-center italic">
            Note: This is a visual aid. Actual site blocking requires a browser extension.
        </p>
      </CardContent>
    </Card>
  );
}
