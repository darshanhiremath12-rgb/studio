"use client";

import { useState } from 'react';
import { aiSummarizeResearch } from '@/ai/flows/ai-summarize-research';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { FlaskConical } from 'lucide-react';

export function ResearchAssistant() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) {
      setError('Please enter a research query.');
      return;
    }
    setError('');
    setIsLoading(true);
    setResult('');

    try {
      const response = await aiSummarizeResearch({ query });
      setResult(response.summary);
    } catch (err) {
      setError('Failed to get summary. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-semibold tracking-wider">
          <FlaskConical className="text-primary" />
          <span>AI Research Assistant</span>
        </CardTitle>
        <CardDescription>Get summarized, sourced answers to complex questions.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="query">Research Query</Label>
            <Textarea
              id="query"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., What are the long-term psychological effects of social media?"
              disabled={isLoading}
              rows={3}
            />
            {error && <p className="text-sm font-medium text-destructive mt-2">{error}</p>}
          </div>
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? 'Researching...' : 'Get Summary'}
          </Button>
        </form>
        
        {(isLoading || result) && (
          <ScrollArea className="flex-grow h-64 mt-4 rounded-md border p-4 bg-background">
            {isLoading ? (
               <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full mt-4" />
                <Skeleton className="h-4 w-5/6" />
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
