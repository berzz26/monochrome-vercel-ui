// Reference shell for the Monochrome Vercel UI skill. Adapt names/routes.
// Shows: fixed sidebar, breadcrumb topbar, animated page transitions, mobile
// drawer, layout-animated nav pill, toast. Copy the parts you need.

import { useEffect, useState } from 'react';
import type React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Inbox,
  ListChecks,
  Mail,
  Menu,
  Moon,
  Send,
  Settings as SettingsIcon,
  Sun,
  Workflow,
} from 'lucide-react';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';
import { Separator } from './components/ui/separator';
import { cn } from './lib/utils';

type Page = 'overview' | 'sent' | 'outbox' | 'queue' | 'automation' | 'settings';

const NAV = [
  { id: 'overview', label: 'Overview', icon: Inbox },
  { id: 'sent', label: 'Sent emails', icon: Send },
  { id: 'queue', label: 'Follow-up queue', icon: ListChecks },
  { id: 'outbox', label: 'Outbox', icon: Mail },
  { id: 'automation', label: 'Automation', icon: Workflow },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
] as const;

const EASE = [0.32, 0.72, 0, 1] as const;

export function AppShell({ children }: { children: (page: Page) => React.ReactNode }) {
  const [page, setPage] = useState<Page>('overview');
  const [mobileNav, setMobileNav] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('app_theme') || 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  const renderSidebar = (scope: string) => (
    <div className="flex h-full w-full flex-col p-3">
      <div className="flex items-center gap-2.5 px-2 pb-6 pt-2">
        <div className="grid size-7 place-items-center rounded-md bg-foreground text-[13px] font-bold text-background">A</div>
        <span className="text-[15px] font-semibold tracking-tight">App</span>
        <Badge variant="outline" className="ml-auto hidden lg:inline-flex">Beta</Badge>
      </div>

      <div className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        Workspace
      </div>
      <nav className="flex flex-col gap-0.5">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setPage(item.id);
                setMobileNav(false);
              }}
              className={cn(
                'group relative flex h-9 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-[13px] font-medium transition-colors',
                active ? 'bg-accent text-foreground' : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
              )}
            >
              {active && (
                <motion.span
                  layoutId={`nav-active-${scope}`}
                  className="absolute inset-0 rounded-md bg-accent"
                  transition={{ duration: 0.18, ease: EASE }}
                />
              )}
              <Icon className="relative z-10 size-4 shrink-0" />
              <span className="relative z-10 truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-border pt-3">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="flex h-9 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-[13px] font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
        >
          {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <aside className="hidden w-[248px] shrink-0 border-r border-border bg-background md:flex">
        {renderSidebar('desktop')}
      </aside>

      <AnimatePresence>
        {mobileNav && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/40 md:hidden"
            onClick={() => setMobileNav(false)}
          >
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="flex h-full w-[260px] flex-col border-r border-border bg-background"
              onClick={(event) => event.stopPropagation()}
            >
              {renderSidebar('mobile')}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-4 sm:px-6">
          <Button variant="ghost" size="icon-sm" className="md:hidden" onClick={() => setMobileNav(true)}>
            <Menu className="size-4" />
          </Button>
          <div className="flex min-w-0 items-center gap-2 text-sm">
            <span className="hidden text-muted-foreground sm:inline">App</span>
            <span className="hidden text-muted-foreground/50 sm:inline">/</span>
            <span className="truncate font-medium text-foreground">{page}</span>
          </div>
          <Separator orientation="vertical" className="mx-1 h-4" />
          <div className="flex-1" />
          <button
            title="Toggle theme"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="grid size-8 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </header>

        <div className="flex-1 overflow-x-hidden overflow-y-auto">
          <div className="mx-auto w-full max-w-[1180px] px-4 py-6 sm:px-8 sm:py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE }}
              >
                {children(page)}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}

export function Toast({ message }: { message: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.18, ease: EASE }}
          className="fixed bottom-5 right-5 z-[100] flex max-w-sm items-start gap-2.5 rounded-lg border border-border bg-card px-4 py-3 text-[13px] text-foreground shadow-xl"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-foreground" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
