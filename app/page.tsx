"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-brand-surface font-body min-h-screen p-8">
      {/* Logo & Title */}
      <div className="flex items-center gap-3 mb-2">
        <Image src="/logo.png" alt="Admrls Logo" width={36} height={36} style={{ width: "auto" }} />
        <h1 className="font-heading text-3xl font-bold text-brand-ink tracking-tight">
          Admrls BankingIQ
        </h1>
      </div>
      <p className="text-brand-ink-soft text-base mb-12 text-center max-w-md">
        Select where you&apos;d like to go
      </p>

      {/* Cards */}
      <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl">
        {/* Dashboard Card */}
        <Link
          href="/app"
          className="group flex-1 relative overflow-hidden rounded-[20px] bg-brand-white border border-brand-line p-8 flex flex-col items-center gap-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
          onMouseEnter={() => setHoveredCard("dashboard")}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div
            className="flex items-center justify-center w-16 h-16 rounded-[16px] transition-all duration-300"
            style={{
              background:
                hoveredCard === "dashboard"
                  ? "linear-gradient(135deg, #7FA98E, #8FB7D9)"
                  : "#E3EDE6",
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke={hoveredCard === "dashboard" ? "#fff" : "#7FA98E"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-colors duration-300"
            >
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
          </div>
          <div className="text-center">
            <h2 className="font-heading text-xl font-semibold text-brand-ink mb-1.5">
              Banker&apos;s View
            </h2>
            <p className="text-brand-ink-soft text-sm leading-relaxed">
              Analytics, campaigns, customer insights &amp; internal tools
            </p>
          </div>
          <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-brand-sage opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Open Banker&apos;s View
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </Link>

        {/* Website Card */}
        <Link
          href="/website"
          className="group flex-1 relative overflow-hidden rounded-[20px] bg-brand-white border border-brand-line p-8 flex flex-col items-center gap-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
          onMouseEnter={() => setHoveredCard("website")}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div
            className="flex items-center justify-center w-16 h-16 rounded-[16px] transition-all duration-300"
            style={{
              background:
                hoveredCard === "website"
                  ? "linear-gradient(135deg, #1a3a7a, #2d6bc4)"
                  : "#E7F0F7",
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke={hoveredCard === "website" ? "#fff" : "#8FB7D9"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-colors duration-300"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <div className="text-center">
            <h2 className="font-heading text-xl font-semibold text-brand-ink mb-1.5">
              Customer View
            </h2>
            <p className="text-brand-ink-soft text-sm leading-relaxed">
              Banking portal with accounts, cards, loans &amp; services
            </p>
          </div>
          <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-brand-sky opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Open Customer View
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </Link>
      </div>
    </div>
  );
}