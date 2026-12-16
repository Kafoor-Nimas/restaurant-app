"use client";

import { ReactNode } from "react";

interface AdminTopbarProps {
  title: string;
  subtitle?: string;
  showSearch?: boolean;
  showNotifications?: boolean;
  rightAction?: ReactNode;
  onOpenMenu: () => void;
}

export default function AdminTopbar({
  title,
  subtitle,
  showSearch = false,
  showNotifications = true,
  rightAction,
  onOpenMenu,
}: AdminTopbarProps) {
  return (
    <header className="h-20 bg-surface-card border-b border-outline-variant px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open sidebar"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant text-on-surface"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            menu
          </span>
        </button>
        <div>
          <h1 className="font-headline text-headline-sm text-on-surface-card">
            {title}
          </h1>
          {subtitle && (
            <p className="hidden sm:block font-body text-body-sm text-on-surface-muted">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        {rightAction}

        {showSearch && (
          <div className="hidden md:block relative w-64">
            <span
              className="material-symbols-outlined text-title-md text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              aria-label="Search dashboard"
              placeholder="Search dishes..."
              className="w-full pl-9 pr-3 py-2 rounded bg-surface-muted border border-outline-variant text-on-surface placeholder:text-on-surface-muted font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>
        )}

        {showNotifications && (
          <button
            type="button"
            aria-label="Notifications"
            className="relative w-10 h-10 rounded-full bg-surface-muted text-on-surface flex items-center justify-center hover:bg-outline-variant transition-colors"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              notifications
            </span>
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-accent" />
          </button>
        )}

        <div className="flex items-center gap-2.5 pl-2 border-l border-outline-variant">
          <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-lg">
            NK
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-label text-label-lg text-on-surface-card leading-tight">
              Nimas Kafoor
            </span>
            <span className="font-body text-body-sm text-on-surface-muted leading-tight">
              Head Manager
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
