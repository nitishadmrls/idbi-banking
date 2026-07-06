"use client";

import { Search, Bell, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-6 px-2 py-2">
      <div className="flex flex-col">
        <h1 className="font-heading text-2xl text-brand-ink">
          Good morning, Amara
        </h1>
        <p className="font-body text-sm text-brand-ink-soft">
          What are we looking at today?
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="flex items-center gap-2 rounded-brand-pill bg-brand-white px-4 py-2.5">
          <Search className="h-4 w-4 text-brand-ink-faint" strokeWidth={2} />
          <input
            type="text"
            placeholder="Search Functions"
            className="w-44 bg-transparent font-body text-sm text-brand-ink placeholder:text-brand-ink-faint focus:outline-none"
          />
        </div>

        {/* Notifications */}
        <button className="relative flex h-11 w-11 items-center justify-center rounded-full bg-brand-white text-brand-ink-soft transition-colors hover:text-brand-ink">
          <Bell className="h-[18px] w-[18px]" strokeWidth={2} />
          <span className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-brand-coral" />
        </button>

        {/* Profile chip */}
        <button className="flex items-center gap-2 rounded-brand-pill bg-brand-white px-2 py-1.5 pr-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-butter-soft font-heading text-xs text-brand-ink">
            AJ
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-brand-ink-soft" strokeWidth={2} />
        </button>
      </div>
    </header>
  );
}