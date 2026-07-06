"use client";

import React, { useState } from "react";
import India from "@svg-maps/india";
import {
  MapPin,
  TrendingUp,
  TrendingDown,
  Target,
  ChevronDown,
  Filter,
  ArrowUpRight,
  Activity,
  Award
} from "lucide-react";

// --- Types & Interfaces ---
export type TagColor = "sage" | "butter" | "sky" | "coral";

interface CircleData {
  id: string;
  name: string;
  cgm: string;
  disbursements: number;
  target: number;
  growth: number;
  topScheme: string;
  schemeCategory: string;
  color: TagColor;
  coordinates: { top: string; left: string }; 
}

// --- Data: 12 Official SBI Administrative Circles ---
const SBI_CIRCLES: CircleData[] = [
  {
    id: "c-delhi",
    name: "Delhi Zone",
    cgm: "Rajeev Kumar",
    disbursements: 845000000, 
    target: 800000000,
    growth: 8.2,
    topScheme: "IDBI Home Loan Interest Saver",
    schemeCategory: "Retail Assets",
    color: "sky",
    coordinates: { top: "27%", left: "33%" }, 
  },
  {
    id: "c-lucknow",
    name: "Lucknow Zone",
    cgm: "Sanjay Srivastava",
    disbursements: 520000000, 
    target: 550000000,
    growth: -1.5,
    topScheme: "IDBI Mudra Loan – Tarun",
    schemeCategory: "SME Credit",
    color: "coral",
    coordinates: { top: "35%", left: "45%" }, 
  },
  {
    id: "c-patna",
    name: "Patna Zone",
    cgm: "Manoj Singh",
    disbursements: 310000000, 
    target: 300000000,
    growth: 14.1,
    topScheme: "IDBI Kisan Credit Card",
    schemeCategory: "Agri Loans",
    color: "sage",
    coordinates: { top: "40%", left: "60%" }, 
  },
  {
    id: "c-kolkata",
    name: "Kolkata Zone",
    cgm: "Pooja Das",
    disbursements: 680000000, 
    target: 650000000,
    growth: 5.6,
    topScheme: "IDBI Aspire Platinum Credit Card",
    schemeCategory: "Credit Cards",
    color: "butter",
    coordinates: { top: "48%", left: "68%" }, 
  },
  {
    id: "c-bhopal",
    name: "Bhopal Zone",
    cgm: "Anil Sharma",
    disbursements: 410000000, 
    target: 400000000,
    growth: 2.3,
    topScheme: "IDBI i_zoomdrive Auto Loan",
    schemeCategory: "Retail Assets",
    color: "sky",
    coordinates: { top: "48%", left: "38%" }, 
  },
  {
    id: "c-ahmedabad",
    name: "Ahmedabad Zone",
    cgm: "Vikram Desai",
    disbursements: 730000000, 
    target: 700000000,
    growth: 9.8,
    topScheme: "IDBI MSME Loan",
    schemeCategory: "SME Credit",
    color: "butter",
    coordinates: { top: "52%", left: "15%" }, 
  },
  {
    id: "c-mumbai",
    name: "Mumbai Metro Zone",
    cgm: "Neha Sharma",
    disbursements: 1250000000, 
    target: 1200000000,
    growth: 11.4,
    topScheme: "IDBI Royale Signature Credit Card",
    schemeCategory: "Premium Cards",
    color: "sage",
    coordinates: { top: "60%", left: "22%" }, 
  },
  {
    id: "c-hyderabad",
    name: "Hyderabad Zone",
    cgm: "K. Reddy",
    disbursements: 890000000, 
    target: 850000000,
    growth: 7.5,
    topScheme: "IDBI Winnings Credit Card",
    schemeCategory: "Credit Cards",
    color: "sky",
    coordinates: { top: "64%", left: "40%" }, 
  },
  {
    id: "c-amaravati",
    name: "Amaravati Zone",
    cgm: "V. Rao",
    disbursements: 460000000, 
    target: 480000000,
    growth: -3.2,
    topScheme: "IDBI Gold Loan",
    schemeCategory: "Agri Loans",
    color: "coral",
    coordinates: { top: "70%", left: "45%" }, 
  },
  {
    id: "c-bengaluru",
    name: "Bengaluru Zone",
    cgm: "Karthik Iyer",
    disbursements: 980000000, 
    target: 950000000,
    growth: 15.2,
    topScheme: "IDBI Personal Loan",
    schemeCategory: "Personal Loans",
    color: "sage",
    coordinates: { top: "75%", left: "30%" }, 
  },
  {
    id: "c-chennai",
    name: "Chennai Zone",
    cgm: "S. Natarajan",
    disbursements: 810000000, 
    target: 800000000,
    growth: 4.1,
    topScheme: "IDBI Home Loan",
    schemeCategory: "Retail Assets",
    color: "butter",
    coordinates: { top: "84%", left: "40%" }, 
  },
  {
    id: "c-thiru",
    name: "Thiruvananthapuram Zone",
    cgm: "R. Menon",
    disbursements: 420000000, 
    target: 400000000,
    growth: 6.7,
    topScheme: "IDBI Home Loan for NRIs",
    schemeCategory: "Retail Assets",
    color: "sky",
    coordinates: { top: "88%", left: "30%" }, 
  },
];

// --- Helpers ---
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
    notation: "compact",
    compactDisplay: "short",
  }).format(amount);
};

const getTagClasses = (color: TagColor, type: "bg" | "text" | "fill" | "ring") => {
  const maps = {
    bg: {
      sage: "bg-brand-sage-soft",
      butter: "bg-brand-butter-soft",
      sky: "bg-brand-sky-soft",
      coral: "bg-brand-coral-soft",
    },
    text: {
      sage: "text-brand-sage",
      butter: "text-brand-butter",
      sky: "text-brand-sky",
      coral: "text-brand-coral",
    },
    fill: {
      sage: "bg-brand-sage",
      butter: "bg-brand-butter",
      sky: "bg-brand-sky",
      coral: "bg-brand-coral",
    },
    ring: {
      sage: "ring-brand-sage/40",
      butter: "ring-brand-butter/40",
      sky: "ring-brand-sky/40",
      coral: "ring-brand-coral/40",
    }
  };
  return maps[type][color] || maps[type].sage;
};

export default function CircleDisbursementMap() {
  const [timeframe, setTimeframe] = useState("Q2 FY26");
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  // Metrics Calculations
  const totalDisbursements = SBI_CIRCLES.reduce((sum, r) => sum + r.disbursements, 0);
  const totalTarget = SBI_CIRCLES.reduce((sum, r) => sum + r.target, 0);
  const averageGrowth = (SBI_CIRCLES.reduce((sum, r) => sum + r.growth, 0) / SBI_CIRCLES.length).toFixed(1);
  const maxDisbursement = Math.max(...SBI_CIRCLES.map((r) => r.disbursements));
  const topRegion = SBI_CIRCLES.reduce((prev, current) => (prev.disbursements > current.disbursements) ? prev : current);

  // Hero format (e.g. 830.5 Cr)
  const heroDisbValue = (totalDisbursements / 10000000).toFixed(1);

  return (
    <div className="w-full rounded-brand-lg bg-brand-white p-8">
      
      {/* --- Header Layout --- */}
      <div className="flex items-end justify-between gap-6 pb-6">
        <div className="pl-2 flex items-center gap-3.5">
          <div>
            <h2 className="font-heading text-[28px] leading-tight text-brand-ink">
              Zone Originations Map
            </h2>
            <p className="font-body text-sm text-brand-ink-soft mt-1">
              Geographical distribution of retail assets, credit cards, and SME scheme disbursements
            </p>
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1.5 rounded-brand-pill bg-brand-sage-soft px-3 py-1 text-brand-sage">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span className="font-body text-xs font-medium">+{averageGrowth}% vs last quarter</span>
          </div>
          <span className="mt-2 font-heading text-[40px] leading-none text-brand-ink">
            ₹{heroDisbValue}<span className="text-[28px] text-brand-ink-soft ml-0.5">Cr</span>
          </span>
        </div>
      </div>

      {/* --- Surface Inner Wrapper (Flat Design) --- */}
      <div className="w-full rounded-brand-md bg-brand-surface/60 p-6 flex flex-col gap-6">
        
        {/* --- Top Utility Bar --- */}
        <div className="flex justify-end gap-3">
          <button className="flex h-10 items-center gap-2 rounded-brand-md bg-brand-white px-4 font-body text-sm font-medium text-brand-ink transition-colors hover:bg-brand-surface">
            <Filter className="h-4 w-4 text-brand-ink-soft" />
            All Loan Products
          </button>
          <button className="flex h-10 items-center gap-2 rounded-brand-md bg-brand-white px-4 font-body text-sm font-medium text-brand-ink transition-colors hover:bg-brand-surface">
            {timeframe}
            <ChevronDown className="h-4 w-4 text-brand-ink-soft" />
          </button>
        </div>

        {/* --- KPI Mini-Grid --- */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          
          {/* Average Growth */}
          <div className="rounded-brand-md bg-brand-white p-5">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="h-4 w-4 text-brand-sage" />
              <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-ink-soft">Average Zone Growth</p>
            </div>
            <p className="font-heading text-xl font-bold text-brand-ink">+{averageGrowth}%</p>
            <span className="font-body text-[10px] text-brand-ink-soft uppercase tracking-wide">YoY across all zones</span>
          </div>

          {/* Target Attainment */}
          <div className="rounded-brand-md bg-brand-white p-5">
            <div className="flex items-center gap-3 mb-2">
              <Target className="h-4 w-4 text-brand-sky" />
              <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-ink-soft">Disbursement Target</p>
            </div>
            <p className="font-heading text-xl font-bold text-brand-ink">{((totalDisbursements / totalTarget) * 100).toFixed(1)}%</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-brand-pill bg-brand-surface">
              <div 
                className="h-full bg-brand-sky rounded-brand-pill transition-all duration-1000" 
                style={{ width: `${Math.min((totalDisbursements / totalTarget) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Top Scheme Overall */}
          <div className="rounded-brand-md bg-brand-white p-5">
            <div className="flex items-center gap-3 mb-2">
              <Award className="h-4 w-4 text-brand-butter" />
              <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-ink-soft">Most Issued Scheme</p>
            </div>
            <p className="font-heading text-xl font-bold text-brand-ink truncate" title={topRegion.topScheme}>{topRegion.topScheme}</p>
            <span className="font-body text-[10px] text-brand-ink-soft uppercase tracking-wide">Dominating {topRegion.name}</span>
          </div>

        </div>

        {/* --- Main Dashboard Area (Map + Fixed-Height Scrollable List) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left: The Map Container */}
          <div className="lg:col-span-7 flex flex-col rounded-brand-md bg-brand-white p-5 h-[530px]">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-heading text-base font-bold text-brand-ink">Geographic Distribution</h3>
              <span className="font-body text-xs text-brand-ink-soft bg-brand-surface px-3 py-1 rounded-brand-pill">India</span>
            </div>
            
            <div className="relative flex-1 w-full rounded-brand-md bg-brand-surface/40 flex items-center justify-center overflow-hidden p-6">
              <div className="relative w-full max-w-[340px]">
                {/* Dynamic Map */}
                <svg 
                  viewBox={India.viewBox} 
                  className="w-full h-auto text-brand-white fill-brand-surface stroke-brand-white stroke-[2]"
                  xmlns="http://www.w3.org/2000/svg"
                >
                    {India.locations.map((location: any) => (
                    <path 
                      key={location.id} 
                      id={location.id} 
                      name={location.name} 
                      d={location.path}
                      className="transition-colors hover:fill-brand-line" 
                    />
                  ))}
                </svg>

                {/* Map Markers */}
                {SBI_CIRCLES.map((circle) => {
                  const isHovered = hoveredRegion === circle.id;
                  
                  return (
                    <div
                      key={circle.id}
                      className="absolute flex flex-col items-center group cursor-default"
                      style={{ 
                        top: circle.coordinates.top, 
                        left: circle.coordinates.left,
                        transform: 'translate(-50%, -50%)' 
                      }}
                      onMouseEnter={() => setHoveredRegion(circle.id)}
                      onMouseLeave={() => setHoveredRegion(null)}
                    >
                      {/* Tooltip */}
                      <div className={`absolute bottom-full mb-3 whitespace-nowrap rounded-brand-md bg-brand-ink px-4 py-3 transition-all duration-200 z-10
                        ${isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"}
                      `}>
                        <p className="font-heading text-sm font-bold text-brand-white">{circle.name}</p>
                        <p className="font-body text-xs text-brand-sage-soft mt-1">{circle.topScheme}</p>
                        <p className="font-body text-xs text-brand-ink-faint mt-0.5">Vol: {formatCurrency(circle.disbursements)}</p>
                      </div>
                      
                      {/* Pin */}
                      <div className={`relative flex h-5 w-5 items-center justify-center rounded-full transition-all duration-300 shadow-sm
                        ${getTagClasses(circle.color, "fill")} 
                        text-brand-white
                        ${isHovered ? `scale-125 ring-4 ${getTagClasses(circle.color, "ring")}` : "scale-100"}
                      `}>
                        <span className={`absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping ${getTagClasses(circle.color, "fill")}`}></span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Fixed Height List Container (Shows exactly 5 items cleanly, scrollable for the rest) */}
          <div className="lg:col-span-5 flex flex-col rounded-brand-md bg-brand-white p-5 h-[530px]">
            <div className="flex items-center justify-between mb-4 shrink-0">
              <h3 className="font-heading text-base font-bold text-brand-ink">Top Schemes by Zone</h3>
              <span className="font-body text-xs text-brand-ink-soft bg-brand-surface px-2 py-0.5 rounded">
                {SBI_CIRCLES.length} Zones Mapped
              </span>
            </div>
            
            <div className="flex flex-col flex-1 gap-2 overflow-y-auto pr-1 select-none custom-scrollbar overflow-auto">
              {SBI_CIRCLES.map((circle) => {
                const isHovered = hoveredRegion === circle.id;
                const isNegative = circle.growth < 0;
                const targetMet = circle.disbursements >= circle.target;
                const barPercentage = (circle.disbursements / maxDisbursement) * 100;

                return (
                  <div 
                    key={circle.id} 
                    className={`flex flex-col p-4 rounded-brand-md transition-colors cursor-default shrink-0
                      ${isHovered ? "bg-brand-surface" : "bg-brand-surface/30 hover:bg-brand-surface/70"}
                    `}
                    onMouseEnter={() => setHoveredRegion(circle.id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                  >
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div className="flex items-start gap-3">
                        <div className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-brand-pill ${getTagClasses(circle.color, "bg")} ${getTagClasses(circle.color, "text")}`}>
                          <MapPin className="h-4 w-4" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-heading text-sm font-bold text-brand-ink truncate">{circle.name}</span>
                          <span className="font-body text-xs text-brand-ink-soft truncate">{circle.topScheme}</span>
                          <span className="font-body text-[10px] text-brand-ink-faint uppercase tracking-wide mt-1">{circle.schemeCategory}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end shrink-0">
                        <span className="font-heading text-base font-bold text-brand-ink">{formatCurrency(circle.disbursements)}</span>
                        <div className={`flex items-center gap-1 text-[10px] uppercase tracking-wide font-bold mt-0.5
                          ${isNegative ? "text-brand-coral" : "text-brand-sage"}
                        `}>
                          {isNegative ? <TrendingDown className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
                          <span>{isNegative ? "" : "+"}{circle.growth}% YoY</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-brand-ink-soft mb-1.5 font-body">
                      <span>Zone Target: {formatCurrency(circle.target)}</span>
                      <span className={targetMet ? "text-brand-sage font-bold" : "font-medium"}>
                        {((circle.disbursements / circle.target) * 100).toFixed(1)}%
                      </span>
                    </div>
                    
                    <div className="relative flex h-1.5 w-full items-center rounded-brand-pill bg-brand-white">
                      <div 
                        className={`h-full rounded-brand-pill ${getTagClasses(circle.color, "fill")} transition-all duration-700`}
                        style={{ width: `${barPercentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}