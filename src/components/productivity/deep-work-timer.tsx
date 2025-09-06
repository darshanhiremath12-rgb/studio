"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, Pause, RefreshCw, Timer } from 'lucide-react';
import { SmartBreaks } from './smart-breaks';
import { useToast } from '@/hooks/use-toast';

const SESSIONS = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

type SessionType = keyof typeof SESSIONS;

export function DeepWorkTimer() {
  const [session, setSession] = useState<SessionType>('pomodoro');
  const [time, setTime] = useState(SESSIONS[session]);
  const [isActive, setIsActive] = useState(false);
  const [pomodorosCompleted, setPomodorosCompleted] = useState(0);
  const { toast } = useToast();

  const handleSessionChange = useCallback((value: string) => {
    const newSession = value as SessionType;
    setSession(newSession);
    setTime(SESSIONS[newSession]);
    setIsActive(false);
  }, []);
  
  const resetTimer = useCallback(() => {
    setIsActive(false);
    setTime(SESSIONS[session]);
  }, [session]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (isActive && time === 0) {
      setIsActive(false);

      if (session === 'pomodoro') {
        const newPomodoros = pomodorosCompleted + 1;
        setPomodorosCompleted(newPomodoros);
        toast({ title: "Session Complete!", description: "Time for a well-deserved break." });
        if (newPomodoros % 4 === 0) {
          handleSessionChange('longBreak');
        } else {
          handleSessionChange('shortBreak');
        }
      } else {
        toast({ title: "Break's Over!", description: "Let's get back to it." });
        handleSessionChange('pomodoro');
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, time, session, pomodorosCompleted, handleSessionChange, toast]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const progress = (SESSIONS[session] - time) / SESSIONS[session] * 100;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-semibold tracking-wider">
          <Timer className="text-primary" />
          <span>Deep Work Timer</span>
        </CardTitle>
        <CardDescription>Focus with Pomodoro or custom sessions.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-6 h-full">
        <Tabs value={session} onValueChange={handleSessionChange} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pomodoro">Pomodoro</TabsTrigger>
            <TabsTrigger value="shortBreak">Short Break</TabsTrigger>
            <TabsTrigger value="longBreak">Long Break</TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center my-auto">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                <circle className="text-muted" strokeWidth="8" stroke="currentColor" fill="transparent" r="42" cx="50" cy="50" />
                <circle
                    className="text-primary"
                    strokeWidth="8"
                    strokeDasharray={2 * Math.PI * 42}
                    strokeDashoffset={2 * Math.PI * 42 * (1 - progress / 100)}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="42"
                    cx="50"
                    cy="50"
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 0.5s linear' }}
                />
            </svg>
             <div className="text-5xl md:text-6xl font-bold font-mono tracking-tighter text-foreground">
                {formatTime(time)}
            </div>
        </div>
        
        <div className="flex items-center gap-4 w-full">
          <Button size="lg" onClick={() => setIsActive(!isActive)} className="w-full">
            <div className="flex items-center justify-center">
                {isActive ? <Pause className="mr-2" /> : <Play className="mr-2" />}
                <span>{isActive ? 'Pause' : 'Start'}</span>
            </div>
          </Button>
          <Button size="lg" variant="outline" onClick={resetTimer} className="px-4">
            <RefreshCw />
          </Button>
        </div>

        { (session === 'shortBreak' || session === 'longBreak') && (
          <div className="w-full">
            <SmartBreaks />
          </div>
        )}

        <p className="text-sm text-muted-foreground">Pomodoros completed: {pomodorosCompleted}</p>
      </CardContent>
    </Card>
  );
}
