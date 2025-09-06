"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { X, ShieldOff, ShieldCheck } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { AnimatePresence, motion } from 'framer-motion';


export function DistractionBlocker() {
  const [sites, setSites] = useState<string[]>(['youtube.com', 'twitter.com', 'facebook.com']);
  const [newSite, setNewSite] = useState('');
  const [isBlocking, setIsBlocking] = useState(false);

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
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-semibold tracking-wider">
            {isBlocking ? <ShieldCheck className="text-green-500" /> : <ShieldOff className="text-primary" />}
          <span>Distraction Blocker</span>
        </CardTitle>
        <CardDescription>
            {isBlocking 
                ? "Focus mode is active. Great job!" 
                : "List websites to avoid during focus sessions."
            }
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow gap-6">
        <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/30">
            <Label htmlFor="focus-mode-switch" className="font-medium text-base">
              {isBlocking ? 'Focus Mode Active' : 'Activate Focus Mode'}
            </Label>
            <Switch
              id="focus-mode-switch"
              checked={isBlocking}
              onCheckedChange={setIsBlocking}
              aria-label="Toggle focus mode"
            />
        </div>

        <AnimatePresence>
        {!isBlocking && (
            <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex-grow flex flex-col"
            >
                <form onSubmit={addSite} className="flex gap-2 mb-4">
                <Input 
                    value={newSite}
                    onChange={(e) => setNewSite(e.target.value)}
                    placeholder="e.g., instagram.com"
                />
                <Button type="submit">Add</Button>
                </form>
                <div className="flex flex-wrap gap-2 flex-grow">
                {sites.length > 0 ? (
                    sites.map(site => (
                    <Badge key={site} variant="secondary" className="flex items-center gap-1.5 pr-1 text-base py-1 px-3">
                        {site}
                        <button onClick={() => removeSite(site)} className="rounded-full hover:bg-muted-foreground/20 p-0.5" aria-label={`Remove ${site}`}>
                        <X className="size-3" />
                        </button>
                    </Badge>
                    ))
                ) : (
                    <div className="text-sm text-muted-foreground w-full text-center py-4 flex-grow flex items-center justify-center rounded-lg bg-background/50">
                        <p>No sites on your blocklist.</p>
                    </div>
                )}
                </div>
            </motion.div>
        )}
        </AnimatePresence>
        
        {isBlocking && (
             <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-center flex-grow flex flex-col items-center justify-center p-4 bg-green-500/10 rounded-lg"
            >
                <ShieldCheck className="size-16 text-green-500 mb-4" />
                <h3 className="text-lg font-bold text-foreground">Stay Focused!</h3>
                <p className="text-muted-foreground text-sm">Your listed sites are now being 'blocked'.</p>
            </motion.div>
        )}

      </CardContent>
      <div className="p-6 pt-0">
        <p className="text-xs text-muted-foreground mt-4 text-center italic">
            Note: This is a visual aid. Actual site blocking requires a browser extension.
        </p>
      </div>
    </Card>
  );
}
