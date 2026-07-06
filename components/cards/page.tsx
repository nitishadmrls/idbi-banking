"use client";

import React, { useState, useEffect, useRef } from "react";
import * as d3 from "d3";
import { 
  CreditCard, 
  Wallet, 
  Activity, 
  Target, 
  Zap, 
  Crosshair,
  ChevronLeft,
  Phone,
  MessageSquare,
  CheckCircle2
} from "lucide-react";

// --- Types & Interfaces ---
interface Lead {
  id: string;
  name: string;
  accountSegment: string;
  propensityScore: number;
  status: "Untouched" | "Nudged" | "Converted";
}

interface CardOpportunity {
  id: string;
  name: string;
  segment: string;
  color: string;
  opportunityCount: number;
  predictivePattern: string;
  leads: Lead[];
}

type TabType = "credit" | "debit";

interface RecommendationData {
  credit: CardOpportunity[];
  debit: CardOpportunity[];
}

// --- Mock Predictive Data with Associated Leads ---
const MOCK_LEADS_CLICK: Lead[] = [
  { id: "L01", name: "Rahul Sharma", accountSegment: "Corporate Salary", propensityScore: 94, status: "Untouched" },
  { id: "L02", name: "Priya Patel", accountSegment: "Regular Savings", propensityScore: 89, status: "Nudged" },
  { id: "L03", name: "Amit Kumar", accountSegment: "Corporate Salary", propensityScore: 88, status: "Untouched" },
];

const MOCK_LEADS_ELITE: Lead[] = [
  { id: "L04", name: "Vikram Malhotra", accountSegment: "HNI Savings Plus", propensityScore: 98, status: "Untouched" },
  { id: "L05", name: "Neha Singh", accountSegment: "Current Account", propensityScore: 92, status: "Converted" },
];

const RECOMMENDATION_DATA: RecommendationData = {
  credit: [
    {
      id: "sbi-simplyclick",
      name: "IDBI Winnings Credit Card",
      segment: "Young Professionals",
      color: "var(--color-brand-sage)",
      opportunityCount: 142,
      predictivePattern: "Time-series anomaly: Salary credited 24 months consistently. Current month: Null. High probability of liquidity deficit.",
      leads: MOCK_LEADS_CLICK,
    },
    {
      id: "sbi-elite",
      name: "IDBI Royale Signature Credit Card",
      segment: "High Spenders",
      color: "var(--color-brand-sky)",
      opportunityCount: 68,
      predictivePattern: "Clustering output: 'International Travel Prep' vector (flights, visas) spiked 300% in T-1 month.",
      leads: MOCK_LEADS_ELITE,
    },
    {
      id: "sbi-bpcl-octane",
      name: "IDBI Imperium Platinum Credit Card",
      segment: "Heavy Commuters",
      color: "var(--color-brand-coral)",
      opportunityCount: 115,
      predictivePattern: "Threshold trigger: Recurring fuel category spend exceeded ₹8,000/mo for 3 consecutive quarters.",
      leads: [
        { id: "L06", name: "Arjun Reddy", accountSegment: "Current Account", propensityScore: 85, status: "Untouched" }
      ],
    }
  ],
  debit: [
    {
      id: "sbi-global-nfc",
      name: "IDBI VISA Signature PayWave Debit Card",
      segment: "Frequent Travelers",
      color: "var(--color-brand-sky)",
      opportunityCount: 84,
      predictivePattern: "Forex flag: Current debit card lacks international POS enablement, account shows outward remittance.",
      leads: [
         { id: "L07", name: "Suresh Iyer", accountSegment: "NRE Account", propensityScore: 95, status: "Untouched" }
      ],
    },
    {
      id: "sbi-platinum",
      name: "IDBI VISA Platinum PayWave Debit Card",
      segment: "Mass Affluent",
      color: "var(--color-brand-sage)",
      opportunityCount: 210,
      predictivePattern: "Usage threshold: ATM withdrawal volume exceeds current Classic card limits 3x per month.",
      leads: [
        { id: "L08", name: "Kavita R", accountSegment: "Savings Plus", propensityScore: 90, status: "Nudged" }
      ],
    }
  ]
};

export default function CardCrossSellEngine() {
  const [activeTab, setActiveTab] = useState<TabType>("credit");
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const chartRef = useRef<HTMLDivElement | null>(null);
  
  const currentData = RECOMMENDATION_DATA[activeTab];
  const totalOpportunities = currentData.reduce((sum, item) => sum + item.opportunityCount, 0);

  // Reset selected card when switching tabs
  useEffect(() => {
    setSelectedCardId(null);
  }, [activeTab]);

  // D3 Chart Effect
  useEffect(() => {
    if (!chartRef.current) return;
    d3.select(chartRef.current).selectAll("*").remove();

    const width = 220;
    const height = 220;
    const margin = 10;
    const radius = Math.min(width, height) / 2 - margin;

    const svg = d3
      .select(chartRef.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);

    const colorScale = d3
      .scaleOrdinal<string, string>()
      .domain(currentData.map((d) => d.name))
      .range(currentData.map((d) => d.color));

    const pie = d3
      .pie<CardOpportunity>()
      .value((d) => d.opportunityCount)
      .sort(null)
      .padAngle(0.04);

    const arc = d3
      .arc<d3.PieArcDatum<CardOpportunity>>()
      .innerRadius(radius * 0.60) 
      .outerRadius(radius)
      .cornerRadius(0);

    const arcHover = d3
      .arc<d3.PieArcDatum<CardOpportunity>>()
      .innerRadius(radius * 0.60)
      .outerRadius(radius * 1.05)
      .cornerRadius(0);

    const dataReady = pie(currentData);

    const paths = svg
      .selectAll("path")
      .data(dataReady)
      .enter()
      .append("path")
      .attr("d", arc)
      .attr("fill", (d) => colorScale(d.data.name))
      .style("transition", "all 0.2s ease")
      .style("cursor", "pointer");

    paths
      .on("mouseover", function (this: SVGPathElement, event: MouseEvent, d: d3.PieArcDatum<CardOpportunity>) {
        d3.select(this).transition().duration(150).attr("d", arcHover as any);
        svg.select(".center-text-value").text(d.data.opportunityCount.toString());
        svg.select(".center-text-label").text("Targets");
      })
      .on("mouseout", function (this: SVGPathElement) {
        d3.select(this).transition().duration(150).attr("d", arc as any);
        svg.select(".center-text-value").text(totalOpportunities.toString());
        svg.select(".center-text-label").text("Total Targets");
      });

    svg
      .append("text")
      .attr("class", "center-text-value")
      .attr("text-anchor", "middle")
      .attr("y", 2)
      .style("font-family", "inherit")
      .style("font-size", "24px")
      .style("font-weight", "bold")
      .style("fill", "var(--color-brand-ink)")
      .text(totalOpportunities.toString());

    svg
      .append("text")
      .attr("class", "center-text-label")
      .attr("text-anchor", "middle")
      .attr("y", 22)
      .style("font-family", "inherit")
      .style("font-size", "11px")
      .style("text-transform", "uppercase")
      .style("letter-spacing", "0.05em")
      .style("fill", "var(--color-brand-ink-soft)")
      .text("Total Targets");

  }, [activeTab, currentData, totalOpportunities]);

  const activeCard = currentData.find(c => c.id === selectedCardId);

  return (
    <div className="w-full rounded-brand-lg bg-brand-white p-8">
      
      {/* --- Header & Tabs Layout --- */}
      <div className="flex items-end justify-between gap-6 pb-6">
        <div className="pl-2 flex items-center gap-3.5">
          <div>
            <h2 className="font-heading text-[28px] leading-tight text-brand-ink flex items-center gap-3">
              Card Cross-Sell Propensity
            </h2>
            <p className="font-body text-sm text-brand-ink-soft mt-1">
              Predictive modeling for card issuance based on transaction vectors.
            </p>
          </div>
        </div>

        <div className="flex bg-brand-surface p-1 rounded-brand-pill">
          <button
            onClick={() => setActiveTab("credit")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-brand-pill font-body text-sm font-medium transition-all ${
              activeTab === "credit"
                ? "bg-brand-white text-brand-ink"
                : "text-brand-ink-soft hover:text-brand-ink"
            }`}
          >
            <CreditCard className="h-4 w-4" />
            Credit Cards
          </button>
          <button
            onClick={() => setActiveTab("debit")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-brand-pill font-body text-sm font-medium transition-all ${
              activeTab === "debit"
                ? "bg-brand-white text-brand-ink"
                : "text-brand-ink-soft hover:text-brand-ink"
            }`}
          >
            <Wallet className="h-4 w-4" />
            Debit Cards
          </button>
        </div>
      </div>

      {/* --- Surface Inner Wrapper --- */}
      <div className="w-full rounded-brand-md bg-brand-surface/60 p-6 flex flex-col lg:flex-row gap-6">
        
        {/* Left Panel: D3 Chart & Overview */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6">
          <div className="rounded-brand-md bg-brand-white p-6 flex flex-col items-center">
            <h3 className="font-heading text-sm font-bold text-brand-ink mb-6 w-full text-left">
              Portfolio Distribution
            </h3>
            <div ref={chartRef} className="z-10"></div>
          </div>
          
          <div className="rounded-brand-md bg-brand-white p-5">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="h-4 w-4 text-brand-sage" />
              <span className="font-heading text-xs font-bold text-brand-ink">Model Status</span>
            </div>
            <p className="font-body text-xs text-brand-ink-soft leading-relaxed">
              Weights updated at 02:00 IST. Pattern recognition engine processed 2.4M transaction nodes.
            </p>
          </div>
        </div>

        {/* Right Panel: Dynamic Content (List or Table) */}
        <div className="w-full lg:w-2/3 flex flex-col bg-brand-white rounded-brand-md">
          
          {!activeCard ? (
            /* STATE 1: List of Predictive Insights */
            <div className="p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between pb-2">
                <h3 className="font-heading text-base font-bold text-brand-ink">
                  Target Segments & Triggers
                </h3>
                <span className="font-body text-xs text-brand-ink-soft font-medium">Sorted by Propensity</span>
              </div>

              <div className="flex flex-col gap-3">
                {currentData.map((card) => (
                  <div 
                    key={card.id}
                    onClick={() => setSelectedCardId(card.id)}
                    className="group relative flex flex-col gap-3 rounded-brand-md bg-brand-surface/30 p-5 cursor-pointer transition-colors hover:bg-brand-surface/70"
                  >
                    <div 
                      className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-brand-md" 
                      style={{ backgroundColor: card.color }}
                    />

                    <div className="pl-2 flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <h4 className="font-heading text-lg font-bold text-brand-ink mb-1 group-hover:text-brand-sage transition-colors">
                          {card.name}
                        </h4>
                        <div className="flex items-center gap-2">
                          <Crosshair className="h-3 w-3 text-brand-ink-soft" />
                          <span className="font-body text-xs font-medium text-brand-ink-soft uppercase tracking-wide">
                            {card.segment}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="font-heading text-2xl font-bold text-brand-ink leading-none">
                          {card.opportunityCount}
                        </span>
                        <span className="font-body text-[10px] uppercase font-bold text-brand-ink-soft mt-1">
                          Identified Targets
                        </span>
                      </div>
                    </div>

                    <div className="pl-2 mt-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Zap className="h-3 w-3 text-brand-ink-soft" />
                        <span className="font-heading text-[10px] font-bold text-brand-ink-soft uppercase tracking-wider">
                          Statistical Pattern Match
                        </span>
                      </div>
                      <p className="font-body text-sm text-brand-ink leading-relaxed">
                        {card.predictivePattern}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* STATE 2: Drill-down Lead Table */
            <div className="flex flex-col">
              <div className="flex items-center justify-between p-5 flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setSelectedCardId(null)}
                    className="flex h-8 w-8 items-center justify-center rounded-brand-pill bg-brand-surface text-brand-ink transition-colors hover:bg-brand-surface/70"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div>
                    <h2 className="font-heading text-base font-bold text-brand-ink">Target Book: {activeCard.name}</h2>
                    <p className="text-xs text-brand-ink-soft mt-0.5">{activeCard.opportunityCount} Total Matches</p>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left font-body text-sm">
                  <thead className="bg-brand-surface/30 text-brand-ink-soft">
                    <tr>
                      <th className="px-5 py-3.5 font-medium">Client Info</th>
                      <th className="px-5 py-3.5 font-medium">Model Propensity</th>
                      <th className="px-5 py-3.5 font-medium text-right">Disposition</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeCard.leads.map((lead) => (
                      <tr key={lead.id} className="transition-colors hover:bg-brand-surface/30">
                        <td className="px-5 py-4">
                          <p className="font-heading font-medium text-brand-ink">{lead.name}</p>
                          <p className="text-xs text-brand-ink-soft mt-0.5">{lead.accountSegment}</p>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 w-20 rounded-brand-pill bg-brand-surface">
                              <div 
                                className={`h-full rounded-brand-pill ${lead.propensityScore >= 90 ? 'bg-brand-sage' : lead.propensityScore >= 75 ? 'bg-brand-butter' : 'bg-brand-line'}`} 
                                style={{ width: `${lead.propensityScore}%`, backgroundColor: lead.propensityScore >= 90 ? undefined : activeCard.color }}
                              />
                            </div>
                            <span className="text-xs font-bold text-brand-ink">{lead.propensityScore}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          {lead.status === "Converted" ? (
                            <span className="inline-flex items-center gap-1 rounded-brand-pill bg-brand-sage-soft px-3 py-1 text-xs font-bold text-brand-sage">
                              <CheckCircle2 className="h-3 w-3" /> Application Sent
                            </span>
                          ) : (
                            <div className="flex items-center justify-end gap-2">
                              <button className="flex h-8 w-8 items-center justify-center rounded-brand-pill bg-brand-white text-brand-ink transition-colors hover:bg-brand-surface" title="Log Interaction">
                                <Phone className="h-3.5 w-3.5 text-brand-ink-soft" />
                              </button>
                              <button className="flex h-8 items-center gap-1.5 rounded-brand-pill bg-brand-ink px-3 text-xs font-medium text-brand-white transition-colors hover:bg-brand-ink/90">
                                <MessageSquare className="h-3.5 w-3.5" />
                                Nudge
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}