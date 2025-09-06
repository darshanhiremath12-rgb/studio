"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ListTodo, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

const LOCAL_STORAGE_KEY_TODO = 'museflow-todo-list';

export function TodoList() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    try {
      const savedTodos = localStorage.getItem(LOCAL_STORAGE_KEY_TODO);
      if (savedTodos) {
        setTodos(JSON.parse(savedTodos));
      }
    } catch (error) {
      console.error("Failed to load todos from local storage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_TODO, JSON.stringify(todos));
    } catch (error) {
      console.error("Failed to save todos to local storage", error);
    }
  }, [todos]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) {
      setTodos([{ id: Date.now(), text: newTodo.trim(), completed: false }, ...todos]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const removeTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-semibold tracking-wider">
          <ListTodo className="text-primary" />
          <span>Today's To-Do List</span>
        </CardTitle>
        <CardDescription>What are your top priorities for today?</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <form onSubmit={addTodo} className="flex gap-2">
          <Input 
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="e.g., Finish script for video"
          />
          <Button type="submit">Add</Button>
        </form>
        <ScrollArea className="flex-grow h-40 rounded-lg border bg-background/50">
          <div className="p-2 space-y-2">
            <AnimatePresence>
              {todos.length > 0 ? (
                todos.map(todo => (
                  <motion.div
                    key={todo.id}
                    layout
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="group flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <div className="flex items-center gap-3 flex-1">
                        <Checkbox
                            id={`todo-${todo.id}`}
                            checked={todo.completed}
                            onCheckedChange={() => toggleTodo(todo.id)}
                        />
                        <label
                            htmlFor={`todo-${todo.id}`}
                            className={`text-base flex-1 ${todo.completed ? 'text-muted-foreground line-through' : 'text-secondary-foreground'}`}
                        >
                            {todo.text}
                        </label>
                    </div>
                    <Button variant="ghost" size="icon" className="size-8 opacity-0 group-hover:opacity-100 shrink-0" onClick={() => removeTodo(todo.id)}>
                      <Trash2 className="size-4" />
                      <span className="sr-only">Delete item</span>
                    </Button>
                  </motion.div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No tasks yet. Add one!</p>
              )}
            </AnimatePresence>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
