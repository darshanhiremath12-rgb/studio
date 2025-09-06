"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Lightbulb, Trash2 } from 'lucide-react';

interface Idea {
  id: number;
  text: string;
}

export function IdeaCaptureBoard() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [newIdea, setNewIdea] = useState('');

  const addIdea = () => {
    if (newIdea.trim()) {
      setIdeas([{ id: Date.now(), text: newIdea.trim() }, ...ideas]);
      setNewIdea('');
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      addIdea();
    }
  };
  
  const removeIdea = (id: number) => {
    setIdeas(ideas.filter(idea => idea.id !== id));
  };
  
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-semibold tracking-wider">
          <Lightbulb className="text-primary" />
          <span>Idea Capture</span>
        </CardTitle>
        <CardDescription>Quickly jot down content ideas. Press Enter to add.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Textarea 
            value={newIdea}
            onChange={(e) => setNewIdea(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="A new idea..."
            rows={3}
          />
          <Button onClick={addIdea} className="w-full">Add Idea</Button>
        </div>
        <ScrollArea className="flex-grow h-40 rounded-lg border bg-background">
            <div className="p-2 space-y-2">
            {ideas.length > 0 ? (
                ideas.map(idea => (
                <div key={idea.id} className="group flex items-center justify-between p-3 bg-muted/50 rounded-lg animate-in fade-in-0 slide-in-from-top-2">
                    <p className="text-base text-secondary-foreground flex-1 pr-2">{idea.text}</p>
                    <Button variant="ghost" size="icon" className="size-8 opacity-0 group-hover:opacity-100 shrink-0" onClick={() => removeIdea(idea.id)}>
                        <Trash2 className="size-4" />
                        <span className="sr-only">Delete idea</span>
                    </Button>
                </div>
                ))
            ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No ideas captured yet.</p>
            )}
            </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
