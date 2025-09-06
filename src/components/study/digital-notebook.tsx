
"use client";

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Notebook, Plus, Trash2, Edit } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { Input } from '../ui/input';

interface Note {
  id: number;
  createdAt: string;
  title: string;
  content: string;
}

const LOCAL_STORAGE_KEY = 'museflow-digital-notebook-notes';

export function DigitalNotebook() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const { toast } = useToast();
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const savedNotes = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedNotes) {
        const parsedNotes: Note[] = JSON.parse(savedNotes);
        // data migration for users who have old notes structure
        const migratedNotes = parsedNotes.map(note => {
            if (typeof (note as any).title === 'undefined') {
                return {
                    ...note,
                    title: note.content.split('\n')[0] || 'New Note'
                }
            }
            return note;
        });

        setNotes(migratedNotes);
        if (migratedNotes.length > 0) {
            setActiveNote(migratedNotes[0]);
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
    }, 500);

    return () => clearTimeout(timer);
  }, [notes, isLoaded, toast]);
  
  useEffect(() => {
      if (editingNoteId !== null && titleInputRef.current) {
          titleInputRef.current.focus();
          titleInputRef.current.select();
      }
  }, [editingNoteId])

  const handleNewNote = () => {
    const newNote: Note = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      title: 'New Note',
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
  
  const handleSelectNote = (note: Note) => {
    if (editingNoteId === note.id) return;
    setActiveNote(note);
  }

  const handleDeleteNote = (idToDelete: number) => {
      setNotes(prev => {
          const newNotes = prev.filter(n => n.id !== idToDelete);
          if (activeNote?.id === idToDelete) {
              setActiveNote(newNotes.length > 0 ? newNotes[0] : null);
          }
          return newNotes;
      });
      toast({
          title: "Note Deleted",
          description: "Your note has been successfully deleted.",
      })
  }
  
  const handleStartEditingTitle = (note: Note) => {
      setEditingNoteId(note.id);
      setEditingTitle(note.title);
  }
  
  const handleSaveTitle = (noteId: number) => {
      if (!editingTitle.trim()) {
          toast({
              variant: "destructive",
              title: "Invalid Title",
              description: "Note title cannot be empty."
          })
          return;
      }
      setNotes(notes.map(n => n.id === noteId ? {...n, title: editingTitle} : n));
      if (activeNote?.id === noteId) {
          setActiveNote(prev => prev ? {...prev, title: editingTitle} : null);
      }
      setEditingNoteId(null);
  }
  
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
                            <div
                                key={note.id} 
                                className={`group w-full text-left p-3 rounded-lg transition-colors flex justify-between items-center ${activeNote?.id === note.id ? 'bg-muted' : 'hover:bg-muted/50'}`}
                            >
                                {editingNoteId === note.id ? (
                                    <Input 
                                        ref={titleInputRef}
                                        value={editingTitle}
                                        onChange={e => setEditingTitle(e.target.value)}
                                        onBlur={() => handleSaveTitle(note.id)}
                                        onKeyDown={e => {
                                            if (e.key === 'Enter') handleSaveTitle(note.id)
                                            if (e.key === 'Escape') setEditingNoteId(null)
                                        }}
                                        className="h-8 flex-grow"
                                    />
                                ) : (
                                    <button className="flex-grow text-left" onClick={() => handleSelectNote(note)}>
                                        <p className="font-semibold text-base truncate">{note.title}</p>
                                        <p className="text-xs text-muted-foreground">{format(new Date(note.createdAt), 'MMMM d, yyyy')}</p>
                                    </button>
                                )}
                                <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="ghost" size="icon" className="size-8" onClick={() => handleStartEditingTitle(note)}>
                                        <Edit className="size-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="size-8 text-destructive hover:text-destructive" onClick={() => handleDeleteNote(note.id)}>
                                        <Trash2 className="size-4" />
                                    </Button>
                                </div>
                            </div>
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
                <span>{activeNote ? `Editing: ${activeNote.title}` : 'Digital Notebook'}</span>
                </CardTitle>
                <CardDescription>{activeNote ? `Created on ${format(new Date(activeNote.createdAt), 'PP')}. Saved automatically.` : 'Your private space for study notes.'}</CardDescription>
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

    
