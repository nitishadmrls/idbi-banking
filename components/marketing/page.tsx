"use client";

import React, { useState, useEffect, useRef } from "react";
import * as d3 from "d3";
import {
  MapPin,
  TrendingUp,
  TrendingDown,
  BarChart3,
  MousePointerClick,
  Filter,
  CheckCircle2,
  AlertCircle,
  Target
} from "lucide-react";

// --- Types ---
interface AdVariant {
  name: string;
  value?: number;
  lift?: string;
  liftValue?: number;
  roas?: string;
  status?: string;
  insight?: string;
  bgColor?: string;
  textColor?: string;
  children?: AdVariant[];
}

// --- Data ---
const AD_PERFORMANCE_DATA: AdVariant = {
  name: "Total Ad Spend & Sales",
  children: [
    {
      name: "SME Trade Forex",
      children: [
        {
          name: "RM Outreach (Dedicated Call)",
          value: 6200000,
          lift: "+45%", liftValue: 45,
          roas: "6.8x",
          status: "Scaling Winner",
          insight: "Highest overall LTV. AI is routing 90% of B2B forex traffic to direct relationship manager queues.",
          bgColor: "#7FA98E", textColor: "#FFFFFF"
        },
        {
          name: "Email Newsletter Promo",
          value: 1500000,
          lift: "+12%", liftValue: 12,
          roas: "2.4x",
          status: "Active Exploration",
          insight: "Solid performance for lower-tier SMEs. Maintaining 15% traffic allocation to capture long-tail leads.",
          bgColor: "#8FB7D9", textColor: "#FFFFFF"
        },
        {
          name: "Control (Standard Web)",
          value: 1100000,
          lift: "0%", liftValue: 0,
          roas: "2.0x",
          status: "Baseline Active",
          insight: "Standard baseline group for statistical validity.",
          bgColor: "#C7C3B8", textColor: "#2B2A28"
        }
      ]
    },
    {
      name: "Global Ed-Vantage (Students)",
      children: [
        {
          name: "Dynamic Fee Waiver",
          value: 4800000,
          lift: "+38%", liftValue: 38,
          roas: "5.1x",
          status: "Scaling Winner",
          insight: "Price sensitivity is high. Upfront fee waivers are drastically outperforming all other ad copies.",
          bgColor: "#7FA98E", textColor: "#FFFFFF"
        },
        {
          name: "Visual Journey Timeline",
          value: 2100000,
          lift: "+18%", liftValue: 18,
          roas: "3.2x",
          status: "Active Exploration",
          insight: "Gamified UI is reducing application drop-offs by 22%. AI is isolating variables for further testing.",
          bgColor: "#F3D17A", textColor: "#2B2A28"
        },
        {
          name: "Control (Text Guidelines)",
          value: 900000,
          lift: "0%", liftValue: 0,
          roas: "1.8x",
          status: "Baseline Active",
          insight: "Used as holdout to measure incrementality.",
          bgColor: "#C7C3B8", textColor: "#2B2A28"
        }
      ]
    },
    {
      name: "IDBI Fx-Remit (LRS)",
      children: [
        {
          name: "Control (Standard Rates)",
          value: 2800000,
          lift: "0%", liftValue: 0,
          roas: "2.8x",
          status: "Baseline Active",
          insight: "Control group is currently absorbing the majority of halted variant traffic.",
          bgColor: "#C7C3B8", textColor: "#2B2A28"
        },
        {
          name: "Gamified Progress UI",
          value: 850000,
          lift: "-14%", liftValue: -14,
          roas: "1.4x",
          status: "Halted Underperformer",
          insight: "Older NRI cohorts found the gamified UI confusing. AI auto-halted traffic allocation.",
          bgColor: "#E8927C", textColor: "#FFFFFF"
        }
      ]
    },
    {
      name: "Multi-Currency Card",
      children: [
        {
          name: "GO Mobile+ Push Notification",
          value: 1400000,
          lift: "0%", liftValue: 0,
          roas: "2.1x",
          status: "Baseline Active",
          insight: "Standard baseline for frequent flyers.",
          bgColor: "#C7C3B8", textColor: "#2B2A28"
        },
        {
          name: "Branch Promo Banner",
          value: 450000,
          lift: "-42%", liftValue: -42,
          roas: "0.8x",
          status: "Halted Underperformer",
          insight: "Generated friction and high bounce rates. Deactivated globally.",
          bgColor: "#E8927C", textColor: "#FFFFFF"
        }
      ]
    }
  ]
};

const formatINR = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function SalesTreemapDashboard() {
  const d3Container = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<any>(AD_PERFORMANCE_DATA.children![0].children![0]);
  const [selectedBranch, setSelectedBranch] = useState<string>("All India (Global)");

  useEffect(() => {
    if (!d3Container.current) return;

    // Clear previous renders entirely
    d3.select(d3Container.current).selectAll("*").remove();

    const width = d3Container.current.clientWidth;
    const height = 480;

    const svg = d3.select(d3Container.current)
      .append("svg")
      .attr("viewBox", `0 0 ${width} ${height}`)
      .attr("width", "100%")
      .attr("height", "100%")
      .style("font-family", "inherit");

    const root = d3.hierarchy<AdVariant>(AD_PERFORMANCE_DATA)
      .sum(d => d.value || 0)
      .sort((a, b) => (b.value || 0) - (a.value || 0));

    d3.treemap<AdVariant>()
      .size([width, height])
      .paddingInner(8)
      .paddingOuter(0)
      .round(true)(root);

    const leaves = root.leaves();

    // 1. Create a <g> for each node
    const cell = svg.selectAll("g")
      .data(leaves)
      .join("g")
      .attr("transform", d => `translate(${(d as any).x0},${(d as any).y0})`)
      .style("cursor", "pointer")
      .on("click", (event, d) => {
        const nodeData = { ...d.data, parentName: d.parent?.data.name };
        setSelectedNode(nodeData);
      })
      .on("mouseover", function () {
        d3.select(this).select("rect").style("opacity", 0.85);
      })
      .on("mouseout", function () {
        d3.select(this).select("rect").style("opacity", 1);
      });

    // 2. Append native SVG <rect>
    cell.append("rect")
      .attr("id", (d, i) => `rect-${i}`)
      .attr("width", d => Math.max(0, (d as any).x1 - (d as any).x0))
      .attr("height", d => Math.max(0, (d as any).y1 - (d as any).y0))
      .attr("rx", 16)
      .attr("fill", d => d.data.bgColor || "#C7C3B8")
      .style("transition", "opacity 0.2s ease");

    // 3. Create ClipPaths to prevent text from spilling over rect bounds
    cell.append("clipPath")
      .attr("id", (d, i) => `clip-${i}`)
      .append("rect")
      .attr("width", d => Math.max(0, ((d as any).x1 - (d as any).x0) - 24)) // 12px padding left/right
      .attr("height", d => Math.max(0, ((d as any).y1 - (d as any).y0) - 24)) // 12px padding top/bottom
      .attr("x", 12)
      .attr("y", 12);

    // 4. Append native SVG text (Top Left - Parent/Name)
    const textGroup = cell.append("g")
      .attr("clip-path", (d, i) => `url(#clip-${i})`);

    textGroup.append("text")
      .attr("x", 12)
      .attr("y", 22)
      .attr("font-size", "10px")
      .attr("font-weight", "700")
      .attr("text-transform", "uppercase")
      .attr("letter-spacing", "0.05em")
      .attr("fill", d => d.data.textColor === "#FFFFFF" ? "rgba(255,255,255,0.7)" : "rgba(43,42,40,0.7)");

    textGroup.append("text")
      .attr("x", 12)
      .attr("y", 40)
      .attr("font-size", "14px")
      .attr("font-weight", "700")
      .attr("fill", d => d.data.textColor || "#2B2A28")
      .text(d => {
        const w = (d as any).x1 - (d as any).x0;
        const h = (d as any).y1 - (d as any).y0;
        return (w > 100 && h > 60) ? d.data.name : "";
      });

    // 5. Append native SVG text (Bottom Left - Value)
    cell.append("text")
      .attr("x", 12)
      .attr("y", d => Math.max(12, ((d as any).y1 - (d as any).y0) - 16))
      .attr("font-size", "13px")
      .attr("font-weight", "700")
      .attr("fill", d => d.data.textColor || "#2B2A28")
      .text(d => {
        const w = (d as any).x1 - (d as any).x0;
        const h = (d as any).y1 - (d as any).y0;
        return (w > 140 && h > 90) ? formatINR(d.data.value || 0) : "";
      })
      .attr("clip-path", (d, i) => `url(#clip-${i})`);

  }, [selectedBranch]);

  return (
    <div className="w-full rounded-[28px] bg-brand-surface p-8">

      {/* --- Header & Branch Filter --- */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="font-heading text-[28px] leading-tight text-brand-ink">
              Sales Distribution Matrix
            </h2>
            <p className="font-body text-sm text-brand-ink-soft mt-1">
              Treemap area represents sales volume. Color indicates A/B test lift.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-brand-white p-2 rounded-full">
          <MapPin className="h-4 w-4 text-brand-ink-soft ml-2" />
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="bg-transparent text-sm font-medium text-brand-ink outline-none pr-4 cursor-pointer appearance-none"
          >
            <option>Padur Branch</option>
            <option>Mumbai Metro Region</option>
            <option>Delhi NCR Circle</option>
            <option>Chennai South Hub</option>
            <option>Bangalore IT Corridor</option>
          </select>
          <div className="h-8 w-8 flex items-center justify-center bg-brand-surface rounded-full">
            <Filter className="h-3.5 w-3.5 text-brand-ink" />
          </div>
        </div>
      </div>

      {/* --- Main Dashboard Area --- */}
      <div className="mt-6 flex flex-col xl:flex-row gap-6">

        {/* Left Col: Treemap & Legends */}
        <div className="flex-1 flex flex-col gap-6">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-[20px] bg-brand-white p-5 flex flex-col justify-between">
              <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft mb-2">Total Attributed Sales</p>
              <p className="font-heading text-3xl font-bold text-brand-ink leading-none">₹2.2<span className="text-xl text-brand-ink-soft">Cr</span></p>
            </div>
            <div className="rounded-[20px] bg-brand-white p-5 flex flex-col justify-between">
              <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft mb-2">Blended ROAS</p>
              <p className="font-heading text-3xl font-bold text-brand-ink leading-none">3.4x</p>
            </div>
            <div className="rounded-[20px] bg-brand-white p-5 flex flex-col justify-between">
              <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft mb-2">Active Variants</p>
              <p className="font-heading text-3xl font-bold text-brand-ink leading-none">9</p>
            </div>
          </div>

          <div className="rounded-[20px] bg-brand-white p-6 flex-1 flex flex-col">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold text-brand-ink">Live Performance Map</h3>

              {/* Heatmap Legend */}
              <div className="flex items-center gap-3 bg-brand-surface px-3 py-1.5 rounded-full">
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#7FA98E]"></div>
                  <span className="text-[10px] font-bold text-brand-ink-soft uppercase tracking-wider">Winner</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#8FB7D9]"></div>
                  <span className="text-[10px] font-bold text-brand-ink-soft uppercase tracking-wider">Testing</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#C7C3B8]"></div>
                  <span className="text-[10px] font-bold text-brand-ink-soft uppercase tracking-wider">Baseline</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#E8927C]"></div>
                  <span className="text-[10px] font-bold text-brand-ink-soft uppercase tracking-wider">Halted</span>
                </div>
              </div>
            </div>

            {/* Pure SVG Target */}
            <div ref={d3Container} className="w-full flex-1 min-h-[480px]" />
          </div>
        </div>

        {/* Right Col: Node Inspector Panel */}
        <div className="w-full xl:w-[380px] shrink-0">
          <div className="rounded-[20px] bg-brand-white p-8 h-full flex flex-col">

            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-surface px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-brand-ink mb-6 w-fit">
              <MousePointerClick className="h-3.5 w-3.5 text-brand-sky" /> Selection Focus
            </div>

            <p className="text-xs font-bold text-brand-ink-soft uppercase tracking-wider mb-1">
              {selectedNode?.parentName || "Advertising Program"}
            </p>
            <h3 className="font-heading text-2xl font-bold text-brand-ink mb-8 leading-tight">
              {selectedNode?.name}
            </h3>

            <div className="space-y-4 flex-1">

              <div className="flex items-center justify-between p-4 rounded-[16px] bg-brand-surface">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-ink-soft">Sales Vol.</span>
                <span className="text-lg font-bold text-brand-ink">{formatINR(selectedNode?.value || 0)}</span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-[16px] bg-brand-surface">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-ink-soft">Conv. Lift</span>
                <span className={`text-lg font-bold flex items-center gap-1 ${selectedNode?.liftValue > 0 ? 'text-[#7FA98E]' : selectedNode?.liftValue < 0 ? 'text-[#E8927C]' : 'text-brand-ink'}`}>
                  {selectedNode?.liftValue > 0 && <TrendingUp className="h-4 w-4" />}
                  {selectedNode?.liftValue < 0 && <TrendingDown className="h-4 w-4" />}
                  {selectedNode?.lift}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-[16px] bg-brand-surface">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-ink-soft">ROAS</span>
                <span className="text-lg font-bold text-brand-ink">{selectedNode?.roas}</span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-[16px] bg-brand-surface">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-ink-soft">AI Status</span>
                <span className="text-sm font-bold text-brand-ink flex items-center gap-1.5">
                  {selectedNode?.status?.includes("Winner") && <CheckCircle2 className="h-4 w-4 text-[#7FA98E]" />}
                  {selectedNode?.status?.includes("Exploration") && <Target className="h-4 w-4 text-[#8FB7D9]" />}
                  {selectedNode?.status?.includes("Halted") && <AlertCircle className="h-4 w-4 text-[#E8927C]" />}
                  {!selectedNode?.status?.includes("Winner") && !selectedNode?.status?.includes("Exploration") && !selectedNode?.status?.includes("Halted") && <div className="h-2 w-2 rounded-full bg-[#C7C3B8]" />}
                  {selectedNode?.status}
                </span>
              </div>

              <div className="mt-4 pt-4 border-t border-brand-surface">
                <h4 className="text-[10px] font-bold text-brand-ink-soft uppercase tracking-wider mb-3">Agent Reasoning</h4>
                <p className="text-sm text-brand-ink leading-relaxed">
                  {selectedNode?.insight}
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}