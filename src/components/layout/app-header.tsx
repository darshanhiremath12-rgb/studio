"use client"

import Link from "next/link"
import { BrainCircuit, Menu } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { AppSidebarNav } from "./app-sidebar-nav"
import { useIsMobile } from "@/hooks/use-mobile"

export function AppHeader() {
    const isMobile = useIsMobile();

    if (!isMobile) {
        return null;
    }

    return (
        <header className="flex h-20 items-center justify-between gap-4 border-b border-white/10 bg-card/80 px-4 backdrop-blur-lg lg:hidden">
          <Link href="/" className="flex items-center gap-2">
            <BrainCircuit className="h-6 w-6 text-primary" />
            <span className="font-bold">MuseFlow</span>
          </Link>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Navigation</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 bg-card border-r border-white/10 p-0">
               <AppSidebarNav isMobile={true} />
            </SheetContent>
          </Sheet>
        </header>
    )
}
