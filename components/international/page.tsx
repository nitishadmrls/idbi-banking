"use client";

import React, { useState } from "react";
import {
  Globe,
  Plane,
  Phone,
  Mail,
  Target,
  FileText,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  PieChart,
  ArrowUpRight,
  CreditCard
} from "lucide-react";

// --- Mock Data ---
interface SBIRemittanceLead {
  id: string;
  name: string;
  sbiProgram: string;
  estAnnualVolumeUSD: number;
  propensityScore: 95 | 88 | 82 | 70 | 45; 
  status: "Untouched" | "Nudged" | "FEMA/A2 Pending" | "Transacting";
}

const HIGH_VALUE_LEADS: SBIRemittanceLead[] = [
  { id: "R001", name: "Karthik Subramanian", sbiProgram: "IDBI Fx-Remit (LRS)", estAnnualVolumeUSD: 250000, propensityScore: 95, status: "Untouched" },
  { id: "R002", name: "Priya Sharma", sbiProgram: "IDBI I_learn Education Loan", estAnnualVolumeUSD: 45000, propensityScore: 88, status: "FEMA/A2 Pending" },
  { id: "R003", name: "Dr. Anil Menon", sbiProgram: "IDBI Fx-Remit + NRI Savings Account", estAnnualVolumeUSD: 120000, propensityScore: 95, status: "Transacting" },
  { id: "R004", name: "Sneha Patel", sbiProgram: "IDBI World / Global Currency Card", estAnnualVolumeUSD: 35000, propensityScore: 82, status: "Untouched" },
  { id: "R005", name: "Rajesh Kumar", sbiProgram: "IDBI MSME Current Account", estAnnualVolumeUSD: 150000, propensityScore: 70, status: "Nudged" },
];

const formatUSD = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function SBIForexAcquisitionDashboard() {
  const [activeTab, setActiveTab] = useState<"hot" | "all">("hot");

  return (
    <div className="w-full rounded-brand-lg bg-brand-white p-8">
      
      {/* --- Header Layout --- */}
      <div className="flex items-end justify-between gap-6 pb-6">
        <div className="pl-2 flex items-center gap-3.5">
          <div>
            <h2 className="font-heading text-[28px] leading-tight text-brand-ink">
              IDBI Fx-Remit & Remittance Acquisition
            </h2>
            <p className="font-body text-sm text-brand-ink-soft mt-1">
              Cross-selling IDBI World / Global Currency Cards & Fx-Remit to high-propensity segments
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1.5 rounded-brand-pill bg-brand-sage-soft px-3 py-1 text-brand-sage">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span className="font-body text-xs font-medium">Est. 2.8% of Branch Rev</span>
          </div>
          <span className="mt-2 font-heading text-[40px] leading-none text-brand-ink">
            $4.2<span className="text-[28px] text-brand-ink-soft">M</span>
          </span>
        </div>
      </div>

      {/* --- Surface Inner Wrapper --- */}
      <div className="w-full rounded-brand-md bg-brand-surface/60 p-6 flex flex-col gap-6">
        
        {/* --- Top Utility Bar (Search & KPIs) --- */}
        <div className="flex flex-col xl:flex-row gap-6">
          
          {/* KPI Mini-Grid */}
          <div className="flex-1 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Target Progress */}
            <div className="rounded-brand-md bg-brand-white p-4">
              <div className="flex items-center gap-3 mb-2">
                <Target className="h-4 w-4 text-brand-butter" />
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-ink-soft">FXout Target</p>
              </div>
              <p className="font-heading text-xl font-bold text-brand-ink">128 <span className="text-xs font-medium text-brand-ink-soft">/ 150 a/cs</span></p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-brand-pill bg-brand-surface">
                <div className="h-full w-[85%] bg-brand-butter rounded-brand-pill" />
              </div>
            </div>

            {/* Cross-Sell Ratio */}
            <div className="rounded-brand-md bg-brand-white p-4">
              <div className="flex items-center gap-3 mb-2">
                <Globe className="h-4 w-4 text-brand-sky" />
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-ink-soft">LRS Conversion</p>
              </div>
              <p className="font-heading text-xl font-bold text-brand-ink">18.4%</p>
              <span className="font-body text-[10px] text-brand-ink-soft uppercase tracking-wide">From targeted LRS base</span>
            </div>

            {/* Overdue */}
            <div className="rounded-brand-md bg-brand-white p-4">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="h-4 w-4 text-brand-coral" />
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-ink-soft">Pending FEMA/A2</p>
              </div>
              <p className="font-heading text-xl font-bold text-brand-ink">24</p>
              <span className="font-body text-[10px] text-brand-coral font-medium uppercase tracking-wide">Requires branch action</span>
            </div>
          </div>

          {/* Search Tools */}
          <div className="flex xl:flex-col justify-end gap-3 shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-ink-faint" />
              <input 
                type="text" 
                placeholder="Search CIF or Passport No..." 
                className="h-10 w-full xl:w-64 rounded-brand-md bg-brand-white pl-9 pr-4 font-body text-sm text-brand-ink outline-none focus:ring-2 focus:ring-brand-sage transition-all"
              />
            </div>
            <button className="flex h-10 items-center justify-center gap-2 rounded-brand-md bg-brand-white px-4 font-body text-sm font-medium text-brand-ink transition-colors hover:bg-brand-surface xl:w-64">
              <Filter className="h-4 w-4 text-brand-ink-soft" />
              Advanced Filters
            </button>
          </div>
        </div>

        {/* --- Main Dashboard Area --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left: Lead Engine Table (Takes up 2 columns) */}
          <div className="lg:col-span-2 rounded-brand-md bg-brand-white flex flex-col">
            <div className="flex items-center justify-between p-5 flex-wrap gap-4">
              <h2 className="font-heading text-base font-bold text-brand-ink">High Propensity Remitters</h2>
              
              {/* Tabs */}
              <div className="flex space-x-1 rounded-brand-pill bg-brand-surface p-1">
                <button 
                  onClick={() => setActiveTab("hot")}
                  className={`rounded-brand-pill px-4 py-1.5 font-body text-xs font-medium transition-all ${activeTab === "hot" ? "bg-brand-white text-brand-ink" : "text-brand-ink-soft hover:text-brand-ink"}`}
                >
                  Top Decile
                </button>
                <button 
                  onClick={() => setActiveTab("all")}
                  className={`rounded-brand-pill px-4 py-1.5 font-body text-xs font-medium transition-all ${activeTab === "all" ? "bg-brand-white text-brand-ink" : "text-brand-ink-soft hover:text-brand-ink"}`}
                >
                  Entire Book
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-body text-sm">
                <thead className="bg-brand-surface/30 text-brand-ink-soft">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Client Info</th>
                    <th className="px-5 py-3.5 font-medium">Est. Annual Volume</th>
                    <th className="px-5 py-3.5 font-medium">IDBI Product Match</th>
                    <th className="px-5 py-3.5 font-medium text-right">Disposition</th>
                  </tr>
                </thead>
                <tbody>
                  {HIGH_VALUE_LEADS.map((lead) => (
                    <tr key={lead.id} className="transition-colors hover:bg-brand-surface/30">
                      <td className="px-5 py-4">
                        <p className="font-heading font-medium text-brand-ink">{lead.name}</p>
                        <p className="text-xs text-brand-ink-soft mt-0.5">{lead.sbiProgram}</p>
                      </td>
                      <td className="px-5 py-4 font-medium text-brand-ink">
                        {formatUSD(lead.estAnnualVolumeUSD)}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 w-20 rounded-brand-pill bg-brand-surface">
                            <div 
                              className={`h-full rounded-brand-pill ${lead.propensityScore >= 90 ? 'bg-brand-sage' : lead.propensityScore >= 75 ? 'bg-brand-butter' : 'bg-brand-line'}`} 
                              style={{ width: `${lead.propensityScore}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold text-brand-ink">{lead.propensityScore}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right">
                        {lead.status === "Transacting" ? (
                          <span className="inline-flex items-center gap-1 rounded-brand-pill bg-brand-sage-soft px-3 py-1 text-xs font-bold text-brand-sage">
                            <CheckCircle2 className="h-3 w-3" /> Transacting
                          </span>
                        ) : lead.status === "FEMA/A2 Pending" ? (
                          <span className="inline-flex items-center gap-1 rounded-brand-pill bg-brand-coral/10 px-3 py-1 text-xs font-bold text-brand-coral">
                            <FileText className="h-3 w-3" /> A2/KYC Pending
                          </span>
                        ) : (
                          <div className="flex items-center justify-end gap-2">
                            <button className="flex h-8 w-8 items-center justify-center rounded-brand-pill bg-brand-white text-brand-ink transition-colors hover:bg-brand-surface" title="Log Interaction">
                              <Phone className="h-3.5 w-3.5 text-brand-ink-soft" />
                            </button>
                            <button className="flex h-8 items-center gap-1.5 rounded-brand-pill bg-brand-ink px-3 text-xs font-medium text-brand-white transition-colors hover:bg-brand-ink/90">
                              <CreditCard className="h-3.5 w-3.5" />
                              Offer Forex Card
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

          {/* Right: Quick Insights & Batch Actions */}
          <div className="flex flex-col gap-6">
            
            {/* Action Card */}
            <div className="rounded-brand-md bg-brand-white p-5">
              <h3 className="font-heading text-base font-bold text-brand-ink mb-4">Batch Campaigns</h3>
              <div className="rounded-brand-md bg-brand-surface/50 p-4 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-brand-pill bg-brand-sky-soft text-brand-sky mb-3">
                  <Plane className="h-5 w-5" />
                </div>
                <h4 className="font-heading text-sm font-bold text-brand-ink">IDBI I_learn Ed Fall '26</h4>
                <p className="mt-1 font-body text-xs text-brand-ink-soft leading-relaxed">
                  312 IDBI I_learn loan accounts have upcoming tuition fee deadlines in August.
                </p>
                <button className="mt-4 w-full rounded-brand-pill bg-brand-sky px-4 py-2 font-body text-sm font-medium text-brand-white transition-colors hover:bg-brand-sky/90">
                  Push GO Mobile+ Fx-Remit Offer
                </button>
              </div>
            </div>

            {/* Mini Funnel Chart */}
            <div className="rounded-brand-md bg-brand-white p-5 flex-1">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-heading text-base font-bold text-brand-ink">Acquisition Funnel</h3>
                <PieChart className="h-4 w-4 text-brand-ink-faint" />
              </div>
              
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-body text-brand-ink-soft">Targeted Base (NRE/LRS/Edu)</span>
                    <span className="font-bold text-brand-ink">850</span>
                  </div>
                  <div className="h-3 w-full rounded-brand-sm bg-brand-surface overflow-hidden">
                    <div className="h-full bg-brand-line w-full"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-body text-brand-ink-soft">GO Mobile+/Branch Engagement</span>
                    <span className="font-bold text-brand-ink">340</span>
                  </div>
                  <div className="h-3 w-full rounded-brand-sm bg-brand-surface overflow-hidden">
                    <div className="h-full bg-brand-butter w-[40%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-body text-brand-ink-soft">FXout Executed</span>
                    <span className="font-bold text-brand-ink">128</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-full rounded-brand-sm bg-brand-surface overflow-hidden flex-1">
                      <div className="h-full bg-brand-sage w-[15%] transition-all"></div>
                    </div>
                    <span className="text-xs font-bold text-brand-sage">15% CVR</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}