"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Notebook } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const LOCAL_STORAGE_KEY = 'museflow-digital-notebook';

export function DigitalNotebook() {
  const [content, setContent] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedContent = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedContent) {
        setContent(JSON.parse(savedContent));
      }
    } catch (error) {
        console.error("Failed to load from local storage", error);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(content));
      } catch (error) {
          console.error("Failed to save to local storage", error);
          toast({
              variant: "destructive",
              title: "Save Error",
              description: "Could not save your note to local storage.",
          });
      }
    }, 1500); // Debounce saving

    return () => clearTimeout(timer);

  }, [content, isLoaded, toast]);
  
  if (!isLoaded) {
      return (
        <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Notebook className="text-primary" />
                <span>Digital Notebook</span>
              </CardTitle>
              <CardDescription>Loading your notes...</CardDescription>
            </CardHeader>
            <CardContent className="h-full">
                <Skeleton className="w-full h-full min-h-[400px]" />
            </CardContent>
        </Card>
      )
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Notebook className="text-primary" />
          <span>Digital Notebook</span>
        </CardTitle>
        <CardDescription>Your private space for study notes. Saved automatically.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <Textarea 
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start writing your notes here..."
          className="w-full h-full min-h-[400px] resize-none text-base leading-relaxed bg-background"
        />
      </CardContent>
    </Card>
  );
}
