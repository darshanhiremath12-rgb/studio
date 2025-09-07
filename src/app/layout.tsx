import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { AppSidebar } from '@/components/layout/app-sidebar';
import { ThemeProvider } from '@/components/layout/theme-provider';
import { AppHeader } from '@/components/layout/app-header';

export const metadata: Metadata = {
  title: 'MuseFlow',
  description: 'Your all-in-one studio for focused content creation and deep work.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="bg-bubbles">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="bubble" />
            ))}
          </div>
          <div className="flex min-h-screen">
            <AppSidebar />
            <div className="flex flex-col flex-1 lg:pl-72">
              <AppHeader />
              <main className="flex-1">
                <div className="p-4 sm:p-6 lg:p-8">
                  {children}
                </div>
              </main>
            </div>
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
