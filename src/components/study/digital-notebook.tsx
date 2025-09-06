"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Notebook, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

interface Note {
  id: number;
  createdAt: string;
  content: string;
}

const LOCAL_STORAGE_KEY = 'museflow-digital-notebook-notes';

export function DigitalNotebook() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedNotes = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedNotes) {
        const parsedNotes: Note[] = JSON.parse(savedNotes);
        setNotes(parsedNotes);
        if (parsedNotes.length > 0) {
            setActiveNote(parsedNotes[0]);
        }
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
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notes));
      } catch (error) {
          console.error("Failed to save to local storage", error);
          toast({
              variant: "destructive",
              title: "Save Error",
              description: "Could not save your notes to local storage.",
          });
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [notes, isLoaded, toast]);

  const handleNewNote = () => {
    const newNote: Note = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      content: ''
    };
    setNotes([newNote, ...notes]);
    setActiveNote(newNote);
  };

  const handleNoteContentChange = (content: string) => {
    if (!activeNote) return;

    const updatedNote = { ...activeNote, content };
    setActiveNote(updatedNote);
    
    setNotes(notes.map(n => n.id === activeNote.id ? updatedNote : n));
  };
  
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
    <div className="flex flex-col h-full gap-6">
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                    <span className="text-2xl font-semibold tracking-wider">Saved Notes</span>
                    <Button variant="ghost" size="icon" onClick={handleNewNote}>
                        <Plus className="size-5"/>
                        <span className="sr-only">New Note</span>
                    </Button>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow p-2">
                <ScrollArea className="h-48">
                    <div className="space-y-2 p-2">
                    {notes.length > 0 ? (
                        notes.map(note => (
                            <button 
                                key={note.id} 
                                className={`w-full text-left p-3 rounded-lg transition-colors ${activeNote?.id === note.id ? 'bg-muted' : 'hover:bg-muted/50'}`}
                                onClick={() => setActiveNote(note)}
                            >
                                <p className="font-semibold text-base truncate">{note.content.split('\n')[0] || 'New Note'}</p>
                                <p className="text-xs text-muted-foreground">{format(new Date(note.createdAt), 'MMMM d, yyyy')}</p>
                            </button>
                        ))
                    ) : (
                        <p className="text-sm text-muted-foreground text-center py-4">No notes yet.</p>
                    )}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
        <Card className="flex-grow flex flex-col">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl font-semibold tracking-wider">
                <Notebook className="text-primary" />
                <span>{activeNote ? `Editing Note from ${format(new Date(activeNote.createdAt), 'PP')}` : 'Digital Notebook'}</span>
                </CardTitle>
                <CardDescription>Your private space for study notes. Saved automatically.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                {activeNote ? (
                    <Textarea 
                        value={activeNote.content}
                        onChange={(e) => handleNoteContentChange(e.target.value)}
                        placeholder="Start writing your notes here..."
                        className="w-full h-full min-h-[400px] resize-none text-base leading-relaxed bg-background"
                    />
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                        <p>Select a note or create a new one to start writing.</p>
                        <Button onClick={handleNewNote} className="mt-4">
                            <Plus className="mr-2" />
                            Create New Note
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    </div>
  );
}
