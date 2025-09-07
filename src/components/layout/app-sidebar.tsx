"use client";

import { AppSidebarNav } from './app-sidebar-nav';

export function AppSidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-72 flex-col bg-card/80 border-r border-white/10 backdrop-blur-lg hidden lg:flex">
      <AppSidebarNav />
    </aside>
  );
}
