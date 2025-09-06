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
import { Badge } from '../ui/badge';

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
    <Card className="flex flex-col h-full border-2 border-primary/20 relative overflow-hidden">
        <Badge variant="outline" className="absolute top-4 right-4 border-primary/50 text-primary">✨ AI Powered</Badge>
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-2xl font-semibold tracking-wider">
          <Wand2 className="text-primary size-7" />
          <span>AI Scriptwriting Co-Pilot</span>
        </CardTitle>
        <CardDescription>Generate scroll-stopping hooks for your content niche.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-6">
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
          <ScrollArea className="flex-grow h-64 mt-4 rounded-lg border p-4 bg-background/50">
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
              <pre className="whitespace-pre-wrap text-base leading-relaxed font-body">{result}</pre>
            )}
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
