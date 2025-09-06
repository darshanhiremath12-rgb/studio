"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrainCircuit, LayoutDashboard, Book, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/study', label: 'Study Zone', icon: Book },
];

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 h-20 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-full max-w-screen-2xl items-center px-4 md:px-8">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <BrainCircuit className="h-8 w-8 text-primary" />
          <span className="text-3xl font-bold inline-block">MuseFlow</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm lg:gap-6 mx-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'transition-colors hover:text-foreground/80 relative',
                  isActive ? 'text-foreground' : 'text-foreground/60'
                )}
              >
                {item.label}
                 {isActive && (
                  <span className="absolute left-0 -bottom-2 block h-0.5 w-full bg-primary animate-in fade-in-0 slide-in-from-left-1 duration-300" />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="flex flex-1 items-center justify-end gap-4">
          <Link href="/login">
            <Button variant="outline" size="sm">Login</Button>
          </Link>
          <Avatar className="h-12 w-12">
            <AvatarImage src="https://picsum.photos/100" data-ai-hint="avatar" />
            <AvatarFallback>
              <User />
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
