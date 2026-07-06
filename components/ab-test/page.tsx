"use client";

import React, { useState, useEffect, useRef } from "react";
import * as d3 from "d3";
import {
  BrainCircuit,
  Settings,
  Sparkles,
  TrendingUp,
  Zap,
  Target,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight
} from "lucide-react";

// --- Theme Colors ---
// --- Theme Colors ---
const COLORS = {
  nri: "#2B2A28",       // brand-ink
  students: "#8FB7D9",  // brand-sky
  sme: "#F3D17A",       // brand-butter
  wealth: "#8A8780",    // brand-ink-soft
  control: "#C7C3B8",   // brand-ink-faint
  variantUI: "#7FA98E", // brand-sage (Gamification)
  variantRM: "#E8927C", // brand-coral (High Touch)
  variantPromo: "#E3EDE6" // brand-sage-soft (Fee Waiver)
};

const LABELS = [
  "NRI LRS Remitters", 
  "Student Visas", 
  "SME Trade Forex", 
  "Premium Wealth", 
  "Control (Holdout)", 
  "Gamified UI (Var A)", 
  "RM Outreach (Var B)",
  "Fee Waiver (Var C)"
];

// Traffic Flow Matrix (in thousands)
// Symmetric matrix to create uniform bidirectional ribbons
const MATRIX = [
  // NRI, Stu, SME, Wlth, Ctrl, UI,  RM, Promo
  [  0,   0,   0,   0,    20,   40,  60,  0   ], // 0: NRI (Prefers RM & UI)
  [  0,   0,   0,   0,    10,   80,  5,   45  ], // 1: Students (Prefers UI & Promo)
  [  0,   0,   0,   0,    30,   5,   90,  15  ], // 2: SME (Prefers RM heavily)
  [  0,   0,   0,   0,    15,   10,  50,  0   ], // 3: Wealth (Prefers RM heavily)
  [  20,  10,  30,  15,   0,    0,   0,   0   ], // 4: Control flow back
  [  40,  80,  5,   10,   0,    0,   0,   0   ], // 5: UI flow back
  [  60,  5,   90,  50,   0,    0,   0,   0   ], // 6: RM flow back
  [  0,   45,  15,  0,    0,    0,   0,   0   ]  // 7: Promo flow back
];

const NODE_INFO = [
  // --- Audience Nodes ---
  { 
    id: 0, 
    title: "NRI LRS Remitters", 
    audience: "Inward & Outward LRS", 
    status: "Exploiting RM + UI", 
    roi: "+₹4.2M", 
    action: "Targeting high-frequency remitters. AI identified strong affinity for High-Touch RM outreach, but younger NRI cohorts are routing to Gamified UI." 
  },
  { 
    id: 1, 
    title: "Student Visa Apps", 
    audience: "Fall '26 Intake", 
    status: "Exploiting UI + Promo", 
    roi: "+₹7.8M", 
    action: "Highly price-sensitive and digitally native. AI aggressively shifted 85% of traffic away from Control towards Gamified UI and Dynamic Fee Waivers." 
  },
  { 
    id: 2, 
    title: "SME Trade Forex", 
    audience: "B2B Cross-Border", 
    status: "Exploiting RM", 
    roi: "+₹11.1M", 
    action: "High-volume corporate trade. Algorithm isolated RM Outreach as the primary driver. UI variant halted due to friction with corporate approval workflows." 
  },
  { 
    id: 3, 
    title: "Premium Wealth", 
    audience: "Ultra-HNI", 
    status: "Pivoted to RM", 
    roi: "+₹3.5M", 
    action: "Explored Gamified UI initially, but agent detected a 14% bounce rate increase. Dynamically pivoted 75% of flow to direct Branch Manager outreach." 
  },
  
  // --- Variant Nodes ---
  { 
    id: 4, 
    title: "Control (Baseline)", 
    audience: "Holdout Across All", 
    status: "Baseline Active", 
    roi: "Baseline", 
    action: "Maintaining a strict 10-15% holdout group across all segments to measure incremental lift and ensure statistical validity of AI routing." 
  },
  { 
    id: 5, 
    title: "Variant A: Gamified UI", 
    audience: "GO Mobile+ App Redesign", 
    status: "Winning (Retail/Edu)", 
    roi: "+₹8.4M Lift", 
    action: "Progress bars and milestone badges. Massive success with Students (+42% CVR) and younger NRIs, but algorithm naturally starved it of SME traffic." 
  },
  { 
    id: 6, 
    title: "Variant B: RM Outreach", 
    audience: "High-Touch Channel", 
    status: "Winning (B2B/Wealth)", 
    roi: "+₹15.2M Lift", 
    action: "Triggered WhatsApp/Call from dedicated branch relationship managers. Highest overall LTV impact, monopolizing traffic from Wealth and SME tiers." 
  },
  { 
    id: 7, 
    title: "Variant C: Fee Promo", 
    audience: "Dynamic Discounting", 
    status: "Targeted Exploitation", 
    roi: "+₹3.0M Lift", 
    action: "Dynamic upfront fee waiver. AI reserves this exclusively for price-sensitive segments (Students/SME) when abandonment risk exceeds 60%." 
  }
];

export default function AIOptimizationDashboard() {
  const d3Container = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [showSettings, setShowSettings] = useState(false);

  // --- D3 Chord Graph Effect ---
  useEffect(() => {
    if (!d3Container.current) return;

    d3.select(d3Container.current).selectAll("*").remove();

    const width = d3Container.current.clientWidth;
    const height = 400;
    const innerRadius = Math.min(width, height) * 0.5 - 90;
    const outerRadius = innerRadius + 16;

    const svg = d3.select(d3Container.current)
      .append("svg")
      .attr("viewBox", `0 0 ${width} ${height}`)
      .attr("width", "100%")
      .attr("height", "100%")
      .style("font-family", "inherit");

    const g = svg.append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);

    const chord = d3.chord()
      .padAngle(0.08)
      .sortSubgroups(d3.descending)(MATRIX);

    // FIX: Fallback to any to avoid strict tuple/argument mismatch in D3 types
    const arc = d3.arc<any, d3.ChordGroup>()
      .innerRadius(innerRadius)
      .outerRadius(outerRadius);

    // FIX: Define ribbon with <any, any> to satisfy TS overload requirements
    const ribbon = d3.ribbon<any, any>()
      .radius(innerRadius - 4);

    const colorScale = d3.scaleOrdinal()
      .domain(d3.range(6).map(String))
      .range(Object.values(COLORS));

    // --- Draw Ribbons (Connections) ---
    g.append("g")
      .attr("fill-opacity", 0.8)
      .selectAll("path")
      .data(chord)
      .join("path")
      .attr("d", d => ribbon(d) as any)
      .attr("fill", d => colorScale(String(d.target.index)) as string)
      .style("transition", "opacity 0.3s ease")
      .attr("class", d => `ribbon source-${d.source.index} target-${d.target.index}`)
      .style("opacity", d => {
        if (hoveredIndex === null) return 0.7;
        return (d.source.index === hoveredIndex || d.target.index === hoveredIndex) ? 0.9 : 0.05;
      });

    // --- Draw Arcs (Nodes) ---
    const group = g.append("g")
      .selectAll("g")
      .data(chord.groups)
      .join("g");

    group.append("path")
      .attr("d", arc)
      .attr("fill", d => colorScale(String(d.index)) as string)
      .style("cursor", "pointer")
      .style("transition", "transform 0.2s ease")
      .on("mouseenter", (event, d) => {
        setHoveredIndex(d.index);
        d3.select(event.currentTarget).style("transform", "scale(1.03)");
      })
      .on("mouseleave", (event) => {
        setHoveredIndex(null);
        d3.select(event.currentTarget).style("transform", "scale(1)");
      })
      .on("click", (event, d) => {
        setSelectedIndex(d.index);
      });

    // --- Labels ---
    group.append("text")
      .each(d => {
        const angle = (d.startAngle + d.endAngle) / 2;
        (d as any).angle = angle;
      })
      .attr("dy", ".35em")
      .attr("transform", d => `
        rotate(${((d as any).angle * 180 / Math.PI - 90)})
        translate(${outerRadius + 16})
        ${(d as any).angle > Math.PI ? "rotate(180)" : ""}
      `)
      .attr("text-anchor", d => (d as any).angle > Math.PI ? "end" : "start")
      .attr("fill", "#2B2A28")
      .style("font-size", "12px")
      .style("font-weight", "600")
      .style("pointer-events", "none")
      .style("opacity", d => {
         if (hoveredIndex === null) return 1;
         return d.index === hoveredIndex ? 1 : 0.3;
      })
      .style("transition", "opacity 0.3s ease")
      .text(d => LABELS[d.index]);

  }, [hoveredIndex]);

  const activeNode = NODE_INFO[selectedIndex];

  return (
    <div className="w-full rounded-[28px] bg-brand-surface p-8">
      
      {/* --- Header Layout --- */}
      <div className="flex items-end justify-between gap-6 pb-6">
        <div className="pl-2 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-[20px] bg-brand-white text-brand-sage">
            <Sparkles className="h-6 w-6" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="font-heading text-[28px] leading-tight text-brand-ink">
              AI Marketing Flow
            </h2>
            <p className="font-body text-sm text-brand-ink-soft mt-1">
              Autonomous A/B testing and dynamic traffic allocation
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1.5 rounded-full bg-brand-sage-soft px-3 py-1 text-brand-sage">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span className="font-body text-xs font-medium">Est. AI Impact ROI</span>
          </div>
          <span className="mt-2 font-heading text-[40px] leading-none text-brand-ink">
            +₹18.5<span className="text-[28px] text-brand-ink-soft">M</span>
          </span>
        </div>
      </div>

      {/* --- Main Dashboard Area --- */}
      <div className="mt-6 flex flex-col lg:flex-row gap-6">
        
        {/* Left Col: D3 Chart */}
        <div className="flex-1 flex flex-col gap-6">
          
          {/* Flat KPI Mini-Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-[20px] bg-brand-white p-5 flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-sky-soft">
                  <BrainCircuit className="h-4 w-4 text-brand-sky" />
                </div>
                <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft">Active Tests</p>
              </div>
              <p className="font-heading text-3xl font-bold text-brand-ink leading-none">3</p>
            </div>
            <div className="rounded-[20px] bg-brand-white p-5 flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-butter-soft">
                  <Zap className="h-4 w-4 text-brand-butter" />
                </div>
                <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft">Traffic Routed</p>
              </div>
              <p className="font-heading text-3xl font-bold text-brand-ink leading-none">450<span className="text-xl">k</span></p>
            </div>
            <div className="rounded-[20px] bg-brand-white p-5 flex flex-col justify-between">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-sage-soft">
                  <TrendingUp className="h-4 w-4 text-brand-sage" />
                </div>
                <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft">Avg Lift</p>
              </div>
              <p className="font-heading text-3xl font-bold text-brand-ink leading-none">+24.5%</p>
            </div>
          </div>

          {/* D3 Chord Container */}
          <div className="rounded-[20px] bg-brand-white p-6 flex-1 flex flex-col">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <h3 className="font-heading text-lg font-bold text-brand-ink">Traffic Distribution Flow</h3>
                <p className="text-sm font-body text-brand-ink-soft mt-1">Hover to isolate flows. Click an arc to inspect AI logic.</p>
              </div>
              <button 
                onClick={() => setShowSettings(!showSettings)}
                className="flex items-center gap-2 rounded-full bg-brand-surface px-4 py-2 text-sm font-medium text-brand-ink hover:bg-brand-line transition-colors"
              >
                <Settings className="h-4 w-4" />
                Global Rules
              </button>
            </div>
            
            <div ref={d3Container} className="w-full flex-1 min-h-[350px]" />
          </div>
        </div>

        {/* Right Col: AI Reasoning Panel & Settings */}
        <div className="w-full lg:w-[420px] flex flex-col shrink-0">
          
          {showSettings ? (
            <div className="rounded-[20px] bg-brand-ink p-8 text-brand-white h-full flex flex-col">
              <div className="flex items-center justify-between mb-8 pb-4">
                <h3 className="font-heading text-lg font-bold flex items-center gap-2 text-brand-white">
                  <Settings className="h-5 w-5 text-brand-sky" />
                  Strategy Parameters
                </h3>
                <button onClick={() => setShowSettings(false)} className="text-brand-white/50 hover:text-white text-sm font-medium transition-colors">Close</button>
              </div>
              
              <div className="space-y-8 flex-1">
                <div>
                  <label className="text-xs font-bold text-brand-white/60 uppercase tracking-wide">Traffic Split Algorithm</label>
                  <div className="mt-4 h-2 w-full bg-brand-white/10 rounded-full overflow-hidden flex">
                    <div className="h-full bg-brand-sky w-[20%]"></div>
                    <div className="h-full bg-brand-sage w-[80%]"></div>
                  </div>
                  <div className="flex justify-between text-xs mt-3 font-medium text-brand-white/50">
                    <span>20% Explore</span>
                    <span className="text-brand-sage">80% Exploit</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-brand-white/60 uppercase tracking-wide">Confidence Threshold</label>
                  <select className="mt-3 w-full bg-brand-white/5 rounded-[12px] px-4 py-3 text-sm text-brand-white outline-none appearance-none border-0">
                    <option>95% Statistical Significance</option>
                    <option defaultValue="99%">99% Statistical Significance</option>
                  </select>
                </div>

                <div className="p-6 rounded-[16px] bg-brand-coral/10">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertCircle className="h-4 w-4 text-brand-coral" />
                    <span className="font-bold text-sm text-brand-coral">Auto-Halt Enabled</span>
                  </div>
                  <p className="text-sm text-brand-white/70 leading-relaxed">
                    Agent will instantly halt variants exhibiting a &gt;20% drop in CVR within any rolling 24-hour window.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-[20px] bg-brand-white p-8 h-full flex flex-col">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-surface px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-brand-ink mb-6 w-fit">
                <BrainCircuit className="h-4 w-4 text-brand-sky" /> Inspection Focus
              </div>
              
              <h3 className="font-heading text-2xl font-bold text-brand-ink mb-1">{activeNode.title}</h3>
              <p className="text-sm font-body text-brand-ink-soft mb-8">Node context: <span className="font-medium text-brand-ink">{activeNode.audience}</span></p>

              <div className="space-y-6 flex-1">
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-5 rounded-[16px] bg-brand-surface">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft mb-2">State</span>
                    <span className="text-sm font-bold text-brand-ink flex items-center gap-2">
                      {activeNode.status.includes("Winner") && <CheckCircle2 className="h-4 w-4 text-brand-sage" />}
                      {activeNode.status.includes("Exploring") && <Target className="h-4 w-4 text-brand-sky" />}
                      {(activeNode.status.includes("Halted") || activeNode.status.includes("Deactivated")) && <AlertCircle className="h-4 w-4 text-brand-coral" />}
                      {!activeNode.status.includes("Winner") && !activeNode.status.includes("Exploring") && !activeNode.status.includes("Halted") && !activeNode.status.includes("Deactivated") && <div className="h-2 w-2 rounded-full bg-brand-ink-faint"/>}
                      <span className="truncate">{activeNode.status}</span>
                    </span>
                  </div>

                  <div className="p-5 rounded-[16px] bg-brand-surface">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft mb-2">Est. ROI</span>
                    <span className={`text-lg font-bold ${activeNode.roi.includes('-') ? 'text-brand-coral' : activeNode.roi.includes('+') ? 'text-brand-sage' : 'text-brand-ink'}`}>
                      {activeNode.roi}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <h4 className="text-[10px] font-bold text-brand-ink-soft uppercase tracking-wider mb-3">Agent Action Log</h4>
                  <div className="p-5 rounded-[16px] bg-brand-sky-soft/40 text-sm text-brand-ink leading-relaxed">
                    {activeNode.action}
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}