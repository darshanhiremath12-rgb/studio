"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrainCircuit, LayoutDashboard, Book, User, Settings, LogOut } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { ThemeToggle } from './theme-toggle';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/study', label: 'Study Zone', icon: Book },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-72 flex flex-col bg-card border-r border-border">
        <div className="flex items-center gap-3 p-6 border-b border-border h-24">
            <Link href="/" className="flex items-center space-x-3">
              <BrainCircuit className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold inline-block">MuseFlow</span>
            </Link>
        </div>
      
        <nav className="flex-1 px-4 py-6 space-y-2">
            <p className="px-4 text-xs font-semibold uppercase text-muted-foreground tracking-wider">Menu</p>
            {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200',
                    isActive ? 'bg-primary/10 text-primary' : 'text-foreground/70 hover:bg-accent hover:text-foreground'
                    )}
                >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                </Link>
                );
            })}
        </nav>

        <div className="px-4 py-6 mt-auto space-y-4">
             <div className="p-4 rounded-lg bg-muted">
                <p className="text-sm font-semibold">Motivational Quote</p>
                <p className="text-xs text-muted-foreground mt-1 italic">"The secret of getting ahead is getting started."</p>
             </div>

            <div className="border-t border-border pt-4">
                <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                        <AvatarImage src="https://picsum.photos/100" data-ai-hint="avatar" />
                        <AvatarFallback>
                        <User />
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <p className="font-semibold text-sm">Jane Doe</p>
                        <p className="text-xs text-muted-foreground">janedoe@example.com</p>
                    </div>
                    <ThemeToggle />
                    <Link href="/login">
                        <Button variant="ghost" size="icon">
                            <LogOut className="size-5" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    </aside>
  );
}
