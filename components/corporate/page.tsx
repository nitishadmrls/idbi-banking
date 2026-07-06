"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
    ChevronLeft,
    Newspaper,
    LineChart,
    FileText,
    Globe,
    Users,
    BrainCircuit,
    Phone,
    ArrowUpRight,
    Target,
} from "lucide-react";

// ============================================================================
// Types
// ============================================================================
type SignalImpact = "Positive" | "Negative" | "Neutral";
type AcquisitionStage = "Cold" | "Warm" | "Hot";
type FunnelStage = "Identified" | "Qualified" | "Engaged" | "Converted";

interface EnrichmentSignal {
    id: string;
    source: "Glassdoor" | "News" | "Equity" | "Filings" | "Reddit" | "Industry-Index";
    text: string;
    impact: SignalImpact;
}

interface RadarAxis {
    axis: string;
    value: number; // 0-100
}

interface CompanyLead {
    id: string;
    name: string;
    sector: string;
    facilityOpportunity: string;
    propensityScore: number;
    acquisitionStage: AcquisitionStage;
    funnelStage: FunnelStage;
    color: string;
    trend: number[]; // last 8 weeks of propensity score
    radar: RadarAxis[];
    signals: EnrichmentSignal[];
    aiRecommendation: string;
    estimatedDealSize: number; // in Cr, for scatter
}

// ============================================================================
// Mock Data — reframed for customer acquisition (banker outreach lens)
// ============================================================================
const COMMERCIAL_LEADS: CompanyLead[] = [
    {
        id: "C-001",
        name: "Nebula Systems",
        sector: "Cloud Infra",
        facilityOpportunity: "₹12 Cr Working Capital",
        propensityScore: 86,
        acquisitionStage: "Hot",
        funnelStage: "Engaged",
        color: "var(--color-brand-sage)",
        trend: [52, 58, 61, 67, 74, 79, 83, 86],
        estimatedDealSize: 12,
        radar: [
            { axis: "Financial Health", value: 88 },
            { axis: "Digital Engagement", value: 91 },
            { axis: "Market Momentum", value: 84 },
            { axis: "Workforce Stability", value: 79 },
            { axis: "Wallet Potential", value: 82 },
        ],
        aiRecommendation:
            "High propensity to convert. Recent funding event signals imminent banking-relationship review — outreach window is now. Lead with treasury + forex bundle.",
        signals: [
            { id: "s1", source: "Equity", impact: "Positive", text: "Raised ₹50 Cr Series B at favorable valuation — likely opening a new banking relationship." },
            { id: "s2", source: "Glassdoor", impact: "Positive", text: "Employee sentiment index up 15% YoY; high retention in key engineering roles." },
            { id: "s3", source: "Industry-Index", impact: "Positive", text: "Cloud spend in mid-market segment grew 12% this quarter — sector tailwind." },
        ],
    },
    {
        id: "C-002",
        name: "Flux Logistics",
        sector: "Supply Chain",
        facilityOpportunity: "₹25 Cr CAPEX Loan",
        propensityScore: 54,
        acquisitionStage: "Warm",
        funnelStage: "Qualified",
        color: "var(--color-brand-butter)",
        trend: [61, 59, 57, 55, 53, 55, 54, 54],
        estimatedDealSize: 25,
        radar: [
            { axis: "Financial Health", value: 48 },
            { axis: "Digital Engagement", value: 62 },
            { axis: "Market Momentum", value: 51 },
            { axis: "Workforce Stability", value: 39 },
            { axis: "Wallet Potential", value: 67 },
        ],
        aiRecommendation:
            "Moderate propensity — fleet expansion plans make this a live CAPEX opportunity, but incumbent lender relationship looks sticky. Approach with a rate-and-tenure comparison, not a cold pitch.",
        signals: [
            { id: "s4", source: "News", impact: "Negative", text: "Fuel surcharge volatility impacting margin by 300bps." },
            { id: "s5", source: "Reddit", impact: "Negative", text: "Drivers union discussing potential labor action in hub regions." },
            { id: "s6", source: "Filings", impact: "Positive", text: "Filed for fleet expansion permits across 3 new states — financing need likely imminent." },
        ],
    },
    {
        id: "C-003",
        name: "Titan Steelworks",
        sector: "Heavy Mfg",
        facilityOpportunity: "₹80 Cr Term Loan",
        propensityScore: 22,
        acquisitionStage: "Cold",
        funnelStage: "Identified",
        color: "var(--color-brand-coral)",
        trend: [34, 31, 29, 28, 25, 24, 23, 22],
        estimatedDealSize: 80,
        radar: [
            { axis: "Financial Health", value: 19 },
            { axis: "Digital Engagement", value: 24 },
            { axis: "Market Momentum", value: 31 },
            { axis: "Workforce Stability", value: 15 },
            { axis: "Wallet Potential", value: 28 },
        ],
        aiRecommendation:
            "Low near-term propensity. Distress signals suggest this is a credit risk, not an acquisition target, right now. Deprioritize outreach; revisit if turnaround signals emerge.",
        signals: [
            { id: "s7", source: "Filings", impact: "Negative", text: "Auditor resignation cited 'inconsistent inventory valuation'." },
            { id: "s8", source: "Glassdoor", impact: "Negative", text: "Reviews report delayed salary payments for 3 months." },
            { id: "s9", source: "News", impact: "Negative", text: "Regulatory fine imposed for environmental non-compliance in Tamil Nadu plant." },
        ],
    },
    {
        id: "C-004",
        name: "Orbit Retail Co.",
        sector: "Retail Chain",
        facilityOpportunity: "₹8 Cr POS + OD",
        propensityScore: 71,
        acquisitionStage: "Warm",
        funnelStage: "Qualified",
        color: "var(--color-brand-sage)",
        trend: [40, 45, 49, 55, 60, 64, 68, 71],
        estimatedDealSize: 8,
        radar: [
            { axis: "Financial Health", value: 70 },
            { axis: "Digital Engagement", value: 76 },
            { axis: "Market Momentum", value: 74 },
            { axis: "Workforce Stability", value: 65 },
            { axis: "Wallet Potential", value: 69 },
        ],
        aiRecommendation:
            "Rapid store-count growth is outpacing current banking infrastructure. Strong fit for bundled POS settlement + overdraft — competitor banks haven't engaged yet.",
        signals: [
            { id: "s10", source: "News", impact: "Positive", text: "Announced 18 new store openings across Tier-2 cities this fiscal year." },
            { id: "s11", source: "Industry-Index", impact: "Positive", text: "Organised retail footfall index up 9% in target catchment areas." },
            { id: "s12", source: "Equity", impact: "Neutral", text: "No new external funding round in past 12 months — self-financed growth." },
        ],
    },
    {
        id: "C-005",
        name: "Verdant Agritech",
        sector: "AgriTech",
        facilityOpportunity: "₹15 Cr Term Loan",
        propensityScore: 64,
        acquisitionStage: "Warm",
        funnelStage: "Engaged",
        color: "var(--color-brand-butter)",
        trend: [38, 42, 47, 53, 58, 60, 62, 64],
        estimatedDealSize: 15,
        radar: [
            { axis: "Financial Health", value: 61 },
            { axis: "Digital Engagement", value: 58 },
            { axis: "Market Momentum", value: 70 },
            { axis: "Workforce Stability", value: 55 },
            { axis: "Wallet Potential", value: 66 },
        ],
        aiRecommendation:
            "Government PLI scheme exposure makes this a policy-aligned lending opportunity. Relationship manager has already made first contact — move to formal proposal stage.",
        signals: [
            { id: "s13", source: "News", impact: "Positive", text: "Selected as a beneficiary under the PLI scheme for agri-processing." },
            { id: "s14", source: "Equity", impact: "Positive", text: "Closed a ₹20 Cr pre-Series A round from an agri-focused fund." },
            { id: "s15", source: "Industry-Index", impact: "Neutral", text: "AgriTech lending demand index flat quarter-on-quarter." },
        ],
    },
    {
        id: "C-006",
        name: "Pinnacle Pharma Distributors",
        sector: "Pharma Distribution",
        facilityOpportunity: "₹30 Cr Trade Finance",
        propensityScore: 38,
        acquisitionStage: "Cold",
        funnelStage: "Identified",
        color: "var(--color-brand-coral)",
        trend: [45, 43, 41, 40, 39, 38, 39, 38],
        estimatedDealSize: 30,
        radar: [
            { axis: "Financial Health", value: 44 },
            { axis: "Digital Engagement", value: 30 },
            { axis: "Market Momentum", value: 35 },
            { axis: "Workforce Stability", value: 50 },
            { axis: "Wallet Potential", value: 31 },
        ],
        aiRecommendation:
            "Stable but stagnant — low digital footprint suggests an entrenched, relationship-driven incumbent banking partner. Long sales cycle; low priority for this quarter's outreach capacity.",
        signals: [
            { id: "s16", source: "Filings", impact: "Neutral", text: "Revenue flat YoY; no major capital expenditure filed." },
            { id: "s17", source: "News", impact: "Neutral", text: "No major news coverage in the past 6 months." },
            { id: "s18", source: "Glassdoor", impact: "Positive", text: "Long employee tenure average of 7.2 years signals organisational stability." },
        ],
    },
];

const FUNNEL_ORDER: FunnelStage[] = ["Identified", "Qualified", "Engaged", "Converted"];

const STAGE_COLOR: Record<AcquisitionStage, string> = {
    Hot: "var(--color-brand-sage)",
    Warm: "var(--color-brand-butter)",
    Cold: "var(--color-brand-coral)",
};

const getSourceIcon = (source: string) => {
    switch (source) {
        case "Glassdoor":
            return <Users className="h-4 w-4" />;
        case "News":
            return <Newspaper className="h-4 w-4" />;
        case "Equity":
            return <LineChart className="h-4 w-4" />;
        case "Filings":
            return <FileText className="h-4 w-4" />;
        case "Reddit":
            return <Globe className="h-4 w-4" />;
        default:
            return <BrainCircuit className="h-4 w-4" />;
    }
};

// ============================================================================
// D3 Sparkline — propensity trend, inline in each list row
// ============================================================================
function Sparkline({ data, color }: { data: number[]; color: string }) {
    const ref = useRef<SVGSVGElement>(null);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            const d3 = await import("d3");
            if (cancelled || !ref.current) return;
            const svg = d3.select(ref.current);
            svg.selectAll("*").remove();

            const width = 96;
            const height = 32;
            const margin = 3;

            const x = d3
                .scaleLinear()
                .domain([0, data.length - 1])
                .range([margin, width - margin]);
            const y = d3
                .scaleLinear()
                .domain([d3.min(data) ?? 0, d3.max(data) ?? 100])
                .range([height - margin, margin]);

            const line = d3
                .line<number>()
                .x((_, i) => x(i))
                .y((d) => y(d))
                .curve(d3.curveMonotoneX);

            const area = d3
                .area<number>()
                .x((_, i) => x(i))
                .y0(height - margin)
                .y1((d) => y(d))
                .curve(d3.curveMonotoneX);

            svg
                .append("path")
                .datum(data)
                .attr("d", area)
                .attr("fill", color)
                .attr("opacity", 0.12);

            svg
                .append("path")
                .datum(data)
                .attr("d", line)
                .attr("fill", "none")
                .attr("stroke", color)
                .attr("stroke-width", 2)
                .attr("stroke-linecap", "round")
                .attr("stroke-linejoin", "round");

            svg
                .append("circle")
                .attr("cx", x(data.length - 1))
                .attr("cy", y(data[data.length - 1]))
                .attr("r", 2.75)
                .attr("fill", color);
        })();
        return () => {
            cancelled = true;
        };
    }, [data, color]);

    return <svg ref={ref} width={96} height={32} className="overflow-visible" />;
}

// ============================================================================
// D3 Radar Chart — acquisition signal shape, in the dossier panel
// ============================================================================
function RadarChart({ data, color }: { data: RadarAxis[]; color: string }) {
    const ref = useRef<SVGSVGElement>(null);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            const d3 = await import("d3");
            if (cancelled || !ref.current) return;

            const svg = d3.select(ref.current);
            svg.selectAll("*").remove();

            const size = 280;
            const center = size / 2;
            const radius = size / 2 - 44;
            const levels = 4;
            const angleSlice = (Math.PI * 2) / data.length;

            const rScale = d3.scaleLinear().domain([0, 100]).range([0, radius]);

            const g = svg
                .attr("viewBox", `0 0 ${size} ${size}`)
                .append("g")
                .attr("transform", `translate(${center}, ${center})`);

            // grid rings
            const ringColor = "var(--color-brand-ink-faint)";
            for (let lvl = 1; lvl <= levels; lvl++) {
                const r = (radius / levels) * lvl;
                const points = data.map((_, i) => {
                    const angle = angleSlice * i - Math.PI / 2;
                    return [r * Math.cos(angle), r * Math.sin(angle)];
                });
                g.append("polygon")
                    .attr("points", points.map((p) => p.join(",")).join(" "))
                    .attr("fill", "none")
                    .attr("stroke", ringColor)
                    .attr("stroke-width", 1)
                    .attr("opacity", 0.35);
            }

            // axis lines + labels
            data.forEach((d, i) => {
                const angle = angleSlice * i - Math.PI / 2;
                const lineX = radius * Math.cos(angle);
                const lineY = radius * Math.sin(angle);

                g.append("line")
                    .attr("x1", 0)
                    .attr("y1", 0)
                    .attr("x2", lineX)
                    .attr("y2", lineY)
                    .attr("stroke", ringColor)
                    .attr("stroke-width", 1)
                    .attr("opacity", 0.35);

                const labelR = radius + 24;
                const lx = labelR * Math.cos(angle);
                const ly = labelR * Math.sin(angle);

                g.append("text")
                    .attr("x", lx)
                    .attr("y", ly)
                    .attr("text-anchor", "middle")
                    .attr("dominant-baseline", "middle")
                    .attr("font-size", "10.5")
                    .attr("font-weight", "700")
                    .attr("letter-spacing", "0.03em")
                    .attr("fill", "var(--color-brand-ink-soft)")
                    .text(d.axis.toUpperCase());
            });

            // data shape — angle offset by -90deg so the first axis points up
            const lineGen = d3
                .lineRadial<RadarAxis>()
                .radius((d) => rScale(d.value))
                .angle((_, i) => angleSlice * i - Math.PI / 2)
                .curve(d3.curveLinearClosed);

            g.append("path")
                .datum(data)
                .attr("d", lineGen)
                .attr("fill", color)
                .attr("fill-opacity", 0.18)
                .attr("stroke", color)
                .attr("stroke-width", 2.5);

            // dots
            data.forEach((d, i) => {
                const angle = angleSlice * i - Math.PI / 2;
                const r = rScale(d.value);
                g.append("circle")
                    .attr("cx", r * Math.cos(angle))
                    .attr("cy", r * Math.sin(angle))
                    .attr("r", 4)
                    .attr("fill", "var(--color-brand-white)")
                    .attr("stroke", color)
                    .attr("stroke-width", 2.5);
            });
        })();
        return () => {
            cancelled = true;
        };
    }, [data, color]);

    return <svg ref={ref} width={280} height={280} />;
}

// ============================================================================
// D3 Funnel — acquisition pipeline overview strip
// ============================================================================
function FunnelStrip({
    leads,
    onStageClick,
    activeStage,
}: {
    leads: CompanyLead[];
    onStageClick: (stage: FunnelStage | null) => void;
    activeStage: FunnelStage | null;
}) {
    const counts = useMemo(() => {
        return FUNNEL_ORDER.map((stage) => ({
            stage,
            count: leads.filter((l) => l.funnelStage === stage).length,
        }));
    }, [leads]);

    const maxCount = Math.max(...counts.map((c) => c.count), 1);

    return (
        <div className="flex items-stretch gap-2 mb-6">
            {counts.map((c, i) => {
                const widthPct = 100 - i * 14;
                const isActive = activeStage === c.stage;
                return (
                    <button
                        key={c.stage}
                        onClick={() => onStageClick(isActive ? null : c.stage)}
                        className={`flex-1 group relative rounded-brand-sm transition-all px-4 py-3 text-left ${isActive
                            ? "bg-brand-surface"
                            : "bg-brand-surface/30 hover:bg-brand-surface/60"
                            }`}
                    >
                        <p className="text-[10px] uppercase font-bold tracking-wide text-brand-ink-soft mb-1">
                            {c.stage}
                        </p>
                        <p className="text-2xl font-heading font-bold text-brand-ink">{c.count}</p>
                        <div className="mt-2 h-1.5 rounded-full bg-brand-ink-faint/20 overflow-hidden">
                            <div
                                className="h-full rounded-full bg-brand-ink/70 transition-all"
                                style={{ width: `${(c.count / maxCount) * 100}%` }}
                            />
                        </div>
                    </button>
                );
            })}
        </div>
    );
}

// ============================================================================
// D3 Opportunity Scatter — propensity vs deal size, the "where to focus" view
// ============================================================================
function OpportunityScatter({
    leads,
    onSelect,
    selectedId,
}: {
    leads: CompanyLead[];
    onSelect: (id: string) => void;
    selectedId: string | null;
}) {
    const ref = useRef<SVGSVGElement>(null);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            const d3 = await import("d3");
            if (cancelled || !ref.current) return;

            const svg = d3.select(ref.current);
            svg.selectAll("*").remove();

            const width = 520;
            const height = 220;
            const margin = { top: 16, right: 20, bottom: 36, left: 40 };

            const x = d3
                .scaleLinear()
                .domain([0, 100])
                .range([margin.left, width - margin.right]);
            const y = d3
                .scaleLinear()
                .domain([0, 90])
                .range([height - margin.bottom, margin.top]);
            const r = d3
                .scaleSqrt()
                .domain([0, d3.max(leads, (d) => d.estimatedDealSize) ?? 80])
                .range([6, 26]);

            // axes
            const xAxis = d3.axisBottom(x).ticks(5).tickSize(0);
            const yAxis = d3.axisLeft(y).ticks(4).tickSize(0);

            const gx = svg
                .append("g")
                .attr("transform", `translate(0, ${height - margin.bottom})`)
                .call(xAxis);
            gx.selectAll("text")
                .attr("fill", "var(--color-brand-ink-soft)")
                .attr("font-size", "10px")
                .attr("font-weight", "600");
            gx.select(".domain").attr("stroke", "var(--color-brand-ink-faint)");

            const gy = svg
                .append("g")
                .attr("transform", `translate(${margin.left}, 0)`)
                .call(yAxis);
            gy.selectAll("text")
                .attr("fill", "var(--color-brand-ink-soft)")
                .attr("font-size", "10px")
                .attr("font-weight", "600");
            gy.select(".domain").attr("stroke", "var(--color-brand-ink-faint)");

            // gridlines
            svg
                .append("g")
                .selectAll("line")
                .data(x.ticks(5))
                .join("line")
                .attr("x1", (d) => x(d))
                .attr("x2", (d) => x(d))
                .attr("y1", margin.top)
                .attr("y2", height - margin.bottom)
                .attr("stroke", "var(--color-brand-ink-faint)")
                .attr("stroke-opacity", 0.25);

            // axis labels
            svg
                .append("text")
                .attr("x", (width - margin.left - margin.right) / 2 + margin.left)
                .attr("y", height - 2)
                .attr("text-anchor", "middle")
                .attr("font-size", "10px")
                .attr("font-weight", "700")
                .attr("letter-spacing", "0.03em")
                .attr("fill", "var(--color-brand-ink-soft)")
                .text("PROPENSITY SCORE →");

            svg
                .append("text")
                .attr("transform", `translate(12, ${margin.top + (height - margin.top - margin.bottom) / 2}) rotate(-90)`)
                .attr("text-anchor", "middle")
                .attr("font-size", "10px")
                .attr("font-weight", "700")
                .attr("letter-spacing", "0.03em")
                .attr("fill", "var(--color-brand-ink-soft)")
                .text("DEAL SIZE (₹ CR) →");

            // bubbles
            const nodes = svg
                .append("g")
                .selectAll("g")
                .data(leads)
                .join("g")
                .style("cursor", "pointer")
                .on("click", (_, d: any) => onSelect(d.id));

            nodes
                .append("circle")
                .attr("cx", (d) => x(d.propensityScore))
                .attr("cy", (d) => y(d.estimatedDealSize))
                .attr("r", (d) => r(d.estimatedDealSize))
                .attr("fill", (d) => d.color)
                .attr("fill-opacity", (d) => (d.id === selectedId ? 0.55 : 0.3))
                .attr("stroke", (d) => d.color)
                .attr("stroke-width", (d) => (d.id === selectedId ? 2.5 : 1.5));

            nodes
                .append("text")
                .attr("x", (d) => x(d.propensityScore))
                .attr("y", (d) => y(d.estimatedDealSize) - r(d.estimatedDealSize) - 6)
                .attr("text-anchor", "middle")
                .attr("font-size", "10px")
                .attr("font-weight", "700")
                .attr("fill", "var(--color-brand-ink)")
                .text((d) => d.name);
        })();
        return () => {
            cancelled = true;
        };
    }, [leads, selectedId, onSelect]);

    return <svg ref={ref} viewBox="0 0 520 220" className="w-full h-full" />;
}

// ============================================================================
// Main Component
// ============================================================================
export default function CommercialAcquisitionIntelligence() {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [activeFunnelStage, setActiveFunnelStage] = useState<FunnelStage | null>(null);

    const activeCompany = COMMERCIAL_LEADS.find((c) => c.id === selectedId);

    const filteredLeads = useMemo(() => {
        if (!activeFunnelStage) return COMMERCIAL_LEADS;
        return COMMERCIAL_LEADS.filter((l) => l.funnelStage === activeFunnelStage);
    }, [activeFunnelStage]);

    return (
        <div className="w-full rounded-brand-md bg-brand-white p-6 md:p-8 font-body">
            {/* Header */}
            <div className="mb-8 flex items-start justify-between flex-wrap gap-4">
                <div>
                    <h2 className="text-[28px] font-heading text-brand-ink flex items-center gap-3">
                        Customer Acquisition
                    </h2>
                    <p className="text-sm text-brand-ink-soft mt-1">
                        AI-enriched outreach intelligence — who to call, why, and what to lead with.
                    </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-brand-sm bg-brand-surface/40">
                    <Target className="h-4 w-4 text-brand-ink-soft" />
                    <p className="text-xs font-bold text-brand-ink-soft">
                        {COMMERCIAL_LEADS.filter((l) => l.acquisitionStage === "Hot").length} hot leads this week
                    </p>
                </div>
            </div>

            {/* Funnel overview */}
            <FunnelStrip
                leads={COMMERCIAL_LEADS}
                onStageClick={setActiveFunnelStage}
                activeStage={activeFunnelStage}
            />

            {!activeCompany && (<div className="mb-6 p-5 bg-brand-surface/30 rounded-brand-md">
                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Opportunity Map */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-3">
                            <h5 className="text-[10px] uppercase font-bold text-brand-ink-soft">
                                Opportunity Map
                            </h5>
                            <p className="text-[10px] text-brand-ink-faint">
                                bubble size = deal size
                            </p>
                        </div>

                        <OpportunityScatter
                            leads={filteredLeads}
                            onSelect={setSelectedId}
                            selectedId={selectedId}
                        />
                    </div>

                    {/* Pipeline List */}
                    <div className="flex-1 min-w-0">
                        <h5 className="text-[10px] uppercase font-bold text-brand-ink-soft mb-3">
                            Pipeline
                        </h5>

                        <div className="flex flex-col gap-3 max-h-[360px] overflow-y-auto pr-1">
                            {filteredLeads.map((c) => (
                                <div
                                    key={c.id}
                                    onClick={() => setSelectedId(c.id)}
                                    className={`flex items-center justify-between gap-4 p-4 rounded-brand-sm cursor-pointer transition-all ${selectedId === c.id
                                        ? "bg-brand-surface"
                                        : "bg-brand-white hover:bg-brand-surface/60"
                                        }`}
                                >
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div
                                            className="w-1.5 h-12 rounded-full flex-shrink-0"
                                            style={{ backgroundColor: c.color }}
                                        />

                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <h4 className="font-heading font-bold text-brand-ink truncate">
                                                    {c.name}
                                                </h4>

                                                <span
                                                    className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded-full flex-shrink-0"
                                                    style={{
                                                        backgroundColor: `color-mix(in srgb, ${STAGE_COLOR[c.acquisitionStage]} 25%, transparent)`,
                                                        color: "var(--color-brand-ink)",
                                                    }}
                                                >
                                                    {c.acquisitionStage}
                                                </span>
                                            </div>

                                            <p className="text-xs text-brand-ink-soft truncate">
                                                {c.sector} • {c.facilityOpportunity}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 flex-shrink-0">
                                        <Sparkline data={c.trend} color={c.color} />

                                        <div className="text-right w-14">
                                            <p className="text-2xl font-heading text-brand-ink font-bold">
                                                {c.propensityScore}
                                            </p>
                                            <p className="text-[9px] uppercase font-bold text-brand-ink-soft">
                                                Propensity
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>)}

            {/* Dossier Panel — radar left, details right */}
            {activeCompany && (
                <div className="bg-brand-surface/30 rounded-brand-md p-6">
                    <button
                        onClick={() => setSelectedId(null)}
                        className="mb-4 flex items-center text-sm font-bold text-brand-ink-soft hover:text-brand-ink"
                    >
                        <ChevronLeft className="h-4 w-4" /> Back to Pipeline
                    </button>

                    <div className="flex items-start justify-between mb-1">
                        <h3 className="text-2xl font-heading font-bold text-brand-ink">{activeCompany.name}</h3>
                        <span
                            className="text-[10px] uppercase font-bold px-2 py-1 rounded-full"
                            style={{
                                backgroundColor: `color-mix(in srgb, ${STAGE_COLOR[activeCompany.acquisitionStage]} 25%, transparent)`,
                                color: "var(--color-brand-ink)",
                            }}
                        >
                            {activeCompany.acquisitionStage} Lead
                        </span>
                    </div>
                    <p className="text-xs text-brand-ink-soft mb-6">
                        {activeCompany.sector} • {activeCompany.facilityOpportunity}
                    </p>

                    <div className="flex flex-col lg:flex-row gap-6">
                        {/* Radar chart */}
                        <div className="lg:w-[300px] flex-shrink-0 flex justify-center">
                            <RadarChart data={activeCompany.radar} color={activeCompany.color} />
                        </div>

                        {/* Recommendation + Signals + CTA */}
                        <div className="flex-1 min-w-0">
                            <div className="mb-6 p-4 bg-brand-white rounded-brand-sm">
                                <h5 className="text-[10px] uppercase font-bold text-brand-ink-soft mb-2">
                                    Outreach Strategy
                                </h5>
                                <p className="text-sm text-brand-ink leading-relaxed">{activeCompany.aiRecommendation}</p>
                            </div>

                            <div className="space-y-3 mb-6">
                                {activeCompany.signals.map((s) => (
                                    <div key={s.id} className="flex gap-4 p-3 bg-brand-white rounded-brand-sm">
                                        <div className="text-brand-ink-faint">{getSourceIcon(s.source)}</div>
                                        <div>
                                            <p className="text-xs font-bold text-brand-ink uppercase">{s.source}</p>
                                            <p className="text-xs text-brand-ink-soft">{s.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button className="w-full flex items-center justify-center gap-2 py-3 rounded-brand-sm bg-brand-ink text-brand-white font-bold text-sm hover:opacity-90 transition-opacity">
                                <Phone className="h-4 w-4" />
                                Schedule Outreach
                                <ArrowUpRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}