"use client";

import { useState } from 'react';
import { generateScrollStoppingHooks } from '@/ai/flows/generate-scroll-stopping-hooks';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Wand2 } from 'lucide-react';

export function ScriptwritingCoPilot() {
  const [niche, setNiche] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche) {
      setError('Please enter a niche.');
      return;
    }
    setError('');
    setIsLoading(true);
    setResult('');

    try {
      const response = await generateScrollStoppingHooks({ niche });
      setResult(response.hooks);
    } catch (err) {
      setError('Failed to generate hooks. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex flex-col h-full bg-gradient-to-br from-card to-secondary/20 p-[1px]">
        <div className='bg-card rounded-xl h-full flex flex-col'>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="text-primary" />
          <span>AI Scriptwriting Co-Pilot</span>
        </CardTitle>
        <CardDescription>Generate scroll-stopping hooks for your content niche.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="niche">Your Niche</Label>
            <Input
              id="niche"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="e.g., Personal Finance for Millennials"
              disabled={isLoading}
            />
             {error && <p className="text-sm font-medium text-destructive mt-2">{error}</p>}
          </div>
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? 'Generating...' : 'Generate Hooks'}
          </Button>
        </form>
        
        {(isLoading || result) && (
          <ScrollArea className="flex-grow h-64 mt-4 rounded-md border p-4 bg-background/50">
            {isLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-5 w-2/5" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-3/5" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-5 w-1/3 mt-4" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-3/5" />
              </div>
            ) : (
              <pre className="whitespace-pre-wrap text-sm text-foreground font-body">{result}</pre>
            )}
          </ScrollArea>
        )}
      </CardContent>
      </div>
    </Card>
  );
}
