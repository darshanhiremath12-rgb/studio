"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrainCircuit, LayoutDashboard, Book, User, Settings, LogOut } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { ThemeToggle } from './theme-toggle';
import { MotivationalQuote } from '../dashboard/motivational-quote';
import { useIsMobile } from '@/hooks/use-mobile';
import { SheetClose } from '../ui/sheet';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/study', label: 'Study Zone', icon: Book },
];


export function AppSidebarNav({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();

  const navLink = (item: typeof navItems[0]) => {
    const isActive = pathname === item.href;
    const linkContent = (
      <div
          className={cn(
            'flex items-center gap-3 px-4 py-2.5 rounded-lg text-base font-medium transition-all duration-200 ease-in-out',
            isActive 
              ? 'bg-primary/10 text-primary' 
              : 'text-muted-foreground hover:bg-white/5 hover:text-foreground hover:translate-x-1'
          )}
      >
          <item.icon className="h-5 w-5" />
          <span>{item.label}</span>
      </div>
    );

    if (isMobile) {
      return (
        <SheetClose asChild key={item.href}>
          <Link href={item.href}>
            {linkContent}
          </Link>
        </SheetClose>
      );
    }

    return (
      <Link key={item.href} href={item.href}>
        {linkContent}
      </Link>
    );
  };
  
  return (
    <>
      <div className="flex items-center gap-3 p-6 border-b h-20 border-white/5">
          <Link href="/" className="flex items-center space-x-3">
            <BrainCircuit className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold inline-block">MuseFlow</span>
          </Link>
      </div>
    
      <nav className="flex-1 px-4 py-6 space-y-1">
          <p className="px-4 pb-2 text-xs font-semibold uppercase text-muted-foreground tracking-wider">Menu</p>
          {navItems.map(navLink)}
      </nav>

      <div className="px-4 py-6 mt-auto space-y-4">
           <MotivationalQuote />

          <div className="border-t border-white/5 pt-4">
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
    </>
  );
}
