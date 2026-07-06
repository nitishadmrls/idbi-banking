"use client";

import React, { useState } from "react";
import {
  Users,
  Target,
  ArrowUpRight,
  Activity,
  Award,
  ChevronRight,
  ArrowLeft,
  Search,
  Filter,
  Home,
  CreditCard,
  Briefcase,
  Wheat,
  Zap,
  PlusIcon
} from "lucide-react";

// --- Types & Interfaces ---
export type TagColor = "sage" | "butter" | "sky" | "coral";

interface CampaignData {
  id: string;
  name: string;
  category: string;
  targetPopulation: number;
  avgCreditBand: string;
  matchingTags: string[];
  color: TagColor;
  icon: React.ElementType;
}

interface CustomerLead {
  id: string;
  campaignId: string;
  name: string;
  circle: string;
  cpi: number; // Credit Profile Index
  fitTriggers: string[];
  preApprovedLimit: number;
}

// --- Data: Campaigns ---
const CAMPAIGNS: CampaignData[] = [
  {
    id: "cmp-maxgain",
    name: "IDBI Home Loan Interest Saver",
    category: "Retail Assets",
    targetPopulation: 14250,
    avgCreditBand: "750 - 820",
    matchingTags: ["High CASA Balance", "No Active Mortgages"],
    color: "sky",
    icon: Home,
  },
  {
    id: "cmp-elite",
    name: "IDBI Royale Signature Credit Card",
    category: "Premium Cards",
    targetPopulation: 8940,
    avgCreditBand: "780 - 850",
    matchingTags: ["High Forex Spend", "Salary > ₹1.5L/mo"],
    color: "sage",
    icon: CreditCard,
  },
  {
    id: "cmp-mudra",
    name: "IDBI Mudra Loan – Tarun",
    category: "SME Credit",
    targetPopulation: 22100,
    avgCreditBand: "680 - 750",
    matchingTags: ["High B2B Velocity", "GST Registered"],
    color: "coral",
    icon: Briefcase,
  },
  {
    id: "cmp-kcc",
    name: "IDBI Kisan Credit Card",
    category: "Agri Banking",
    targetPopulation: 45000,
    avgCreditBand: "N/A (Asset Backed)",
    matchingTags: ["Kharif Sowing Season", "PM-KISAN Beneficiary"],
    color: "butter",
    icon: Wheat,
  },
];

// --- Data: Enriched Customer Ledger ---
const CUSTOMERS: CustomerLead[] = [
  // --- MaxGain Leads (Retail Assets / Home Loans) ---
  { id: "c01", campaignId: "cmp-maxgain", name: "Ananya Desai", circle: "Mumbai Metro Zone", cpi: 795, fitTriggers: ["Rent transfers > ₹45k/mo via UPI", "Salary acct vintage 6 yrs"], preApprovedLimit: 12500000 },
  { id: "c02", campaignId: "cmp-maxgain", name: "Rahul Verma", circle: "Delhi Zone", cpi: 760, fitTriggers: ["Auto Loan matured last month", "Consistent QAB of ₹4 Lakhs"], preApprovedLimit: 8500000 },
  { id: "c03", campaignId: "cmp-maxgain", name: "Priya Chandran", circle: "Bengaluru Zone", cpi: 810, fitTriggers: ["Recent high-value EPF transfer", "Corporate tie-up employee"], preApprovedLimit: 15000000 },
  { id: "c04", campaignId: "cmp-maxgain", name: "Karthik Natarajan", circle: "Chennai Zone", cpi: 785, fitTriggers: ["Joint savings with spouse > ₹25L", "Zero active unsecured debt"], preApprovedLimit: 18000000 },
  { id: "c05", campaignId: "cmp-maxgain", name: "Sneha Reddy", circle: "Hyderabad Zone", cpi: 805, fitTriggers: ["Salary increment > 30% YoY", "Searched 'Home Loan Interest' on GO Mobile+"], preApprovedLimit: 9500000 },
  { id: "c06", campaignId: "cmp-maxgain", name: "Tarun Banerjee", circle: "Kolkata Zone", cpi: 770, fitTriggers: ["PPF maturity credited", "Age bracket 30-35 prime buyer"], preApprovedLimit: 11000000 },
  { id: "c07", campaignId: "cmp-maxgain", name: "Megha Gupta", circle: "Lucknow Zone", cpi: 790, fitTriggers: ["Monthly SIPs > ₹60k", "No mortgage footprint in CIBIL"], preApprovedLimit: 7500000 },
  { id: "c08", campaignId: "cmp-maxgain", name: "Deepak Chaurasia", circle: "Bhopal Zone", cpi: 765, fitTriggers: ["Large FD prematurely broken recently", "Joint account created with spouse"], preApprovedLimit: 6000000 },
  
  // --- Elite Card Leads (Premium Credit Cards) ---
  { id: "c11", campaignId: "cmp-elite", name: "Vikram Singh", circle: "Delhi Zone", cpi: 825, fitTriggers: ["3+ Intl flight bookings in Q1", "Existing credit card maxed utilization"], preApprovedLimit: 500000 },
  { id: "c12", campaignId: "cmp-elite", name: "Neha Sharma", circle: "Bengaluru Zone", cpi: 790, fitTriggers: ["Monthly dining POS > ₹20k", "Zero missed payments in 4 yrs"], preApprovedLimit: 400000 },
  { id: "c13", campaignId: "cmp-elite", name: "Aditi Rao", circle: "Hyderabad Zone", cpi: 840, fitTriggers: ["HNI Savings segment upgrade", "Frequent Forex card reloads"], preApprovedLimit: 800000 },
  { id: "c14", campaignId: "cmp-elite", name: "Rishabh Jain", circle: "Mumbai Metro Zone", cpi: 815, fitTriggers: ["MakeMyTrip & Taj Hotels frequent POS", "Salary > ₹2.5L/mo"], preApprovedLimit: 1200000 },
  { id: "c15", campaignId: "cmp-elite", name: "Pooja Hegde", circle: "Chennai Zone", cpi: 795, fitTriggers: ["Apparel & Luxury retail spending spike", "Basic tier card upgrade due"], preApprovedLimit: 600000 },
  { id: "c16", campaignId: "cmp-elite", name: "Siddharth Menon", circle: "Thiruvananthapuram Zone", cpi: 830, fitTriggers: ["Regular inward SWIFT remittances", "Golf club membership payments"], preApprovedLimit: 1000000 },
  { id: "c17", campaignId: "cmp-elite", name: "Anushka Das", circle: "Kolkata Zone", cpi: 805, fitTriggers: ["High e-commerce lifestyle spends", "Auto-debits never bounced"], preApprovedLimit: 450000 },
  { id: "c18", campaignId: "cmp-elite", name: "Manish Agarwal", circle: "Ahmedabad Zone", cpi: 785, fitTriggers: ["Business class airfare charges", "Current card limit utilization < 15%"], preApprovedLimit: 750000 },
  
  // --- Tarun Mudra Leads (SME Credit) ---
  { id: "c21", campaignId: "cmp-mudra", name: "Suresh Patel", circle: "Ahmedabad Zone", cpi: 720, fitTriggers: ["Current Acct deposits up 40% YoY", "Textile trading trade-license active"], preApprovedLimit: 1000000 },
  { id: "c22", campaignId: "cmp-mudra", name: "Amara Logistics", circle: "Chennai Zone", cpi: 745, fitTriggers: ["Marine transport B2B NEFTs spiking", "Vendor payouts exceeding ₹8L/mo"], preApprovedLimit: 2500000 },
  { id: "c23", campaignId: "cmp-mudra", name: "Manoj Tiwari", circle: "Lucknow Zone", cpi: 710, fitTriggers: ["Consistent MSME Udyam registration", "Zero OD overdraws in 12 months"], preApprovedLimit: 1500000 },
  { id: "c24", campaignId: "cmp-mudra", name: "Sreeja Electronics", circle: "Hyderabad Zone", cpi: 730, fitTriggers: ["High inventory cycle payments", "IDBI POS terminal throughput > ₹5L/mo"], preApprovedLimit: 1800000 },
  { id: "c25", campaignId: "cmp-mudra", name: "Vikas Auto Parts", circle: "Bhopal Zone", cpi: 695, fitTriggers: ["GST tax payments steady", "Frequent cash deposits at branch"], preApprovedLimit: 800000 },
  { id: "c26", campaignId: "cmp-mudra", name: "Nandini Boutiques", circle: "Bengaluru Zone", cpi: 740, fitTriggers: ["E-commerce settlement credits growing", "Clean repayment on Shishu loan"], preApprovedLimit: 1200000 },
  { id: "c27", campaignId: "cmp-mudra", name: "Rao Hardware & Co", circle: "Amaravati Zone", cpi: 715, fitTriggers: ["Building materials B2B transfers", "Proprietor CIBIL score strong"], preApprovedLimit: 2000000 },
  { id: "c28", campaignId: "cmp-mudra", name: "Dasgupta Printers", circle: "Kolkata Zone", cpi: 725, fitTriggers: ["Equipment purchase invoice detected", "Corporate salary payouts active"], preApprovedLimit: 1500000 },
  
  // --- KCC Leads (Agri Banking) ---
  { id: "c31", campaignId: "cmp-kcc", name: "Ramesh Kumar", circle: "Patna Zone", cpi: 680, fitTriggers: ["Agri-subsidy credited last week", "Previous crop loan fully closed"], preApprovedLimit: 300000 },
  { id: "c32", campaignId: "cmp-kcc", name: "Harish Gowda", circle: "Bengaluru Zone", cpi: 695, fitTriggers: ["Tractor loan EMI spotless", "Linked 4 acres land record via IDBI Agri Portal"], preApprovedLimit: 500000 },
  { id: "c33", campaignId: "cmp-kcc", name: "Santosh Yadav", circle: "Bhopal Zone", cpi: 705, fitTriggers: ["Fertilizer POS purchases frequent", "Mandia account steady inflows"], preApprovedLimit: 450000 },
  { id: "c34", campaignId: "cmp-kcc", name: "Gopal Krishna", circle: "Amaravati Zone", cpi: 710, fitTriggers: ["Kharif crop insurance premium paid", "Rural branch long-term customer"], preApprovedLimit: 600000 },
  { id: "c35", campaignId: "cmp-kcc", name: "Mangesh Shinde", circle: "Mumbai Metro Zone", cpi: 675, fitTriggers: ["Drip irrigation vendor payment", "PM-KISAN regular beneficiary"], preApprovedLimit: 250000 },
  { id: "c36", campaignId: "cmp-kcc", name: "Brijesh Singh", circle: "Lucknow Zone", cpi: 690, fitTriggers: ["Sugarcane mill payment received", "Gold loan closed successfully"], preApprovedLimit: 400000 },
  { id: "c37", campaignId: "cmp-kcc", name: "Venkatraman S", circle: "Chennai Zone", cpi: 715, fitTriggers: ["Paddy procurement direct credit", "Savings account balance growing"], preApprovedLimit: 550000 },
  { id: "c38", campaignId: "cmp-kcc", name: "Dilip Mahato", circle: "Kolkata Zone", cpi: 660, fitTriggers: ["Fisheries society dividend received", "No active agri-credit lines"], preApprovedLimit: 200000 },
];

// --- Helpers ---
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

const getTagClasses = (color: TagColor, type: "bg" | "text" | "fill") => {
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
    }
  };
  return maps[type][color] || maps[type].sage;
};

export default function InteractiveCampaignSuite() {
  const [activeCampaignId, setActiveCampaignId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const activeCampaign = CAMPAIGNS.find((c) => c.id === activeCampaignId);

  const filteredCustomers = CUSTOMERS.filter(
    (c) =>
      c.campaignId === activeCampaignId &&
      (c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.circle.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="w-full rounded-brand-lg bg-brand-white p-8">

      {/* --- Header Layout --- */}
      <div className="flex items-end justify-between gap-6 pb-6">
        <div className="pl-2 flex items-center gap-3.5">
          <div>
            <h2 className="font-heading text-[28px] leading-tight text-brand-ink">
              Smart Profiling Engine
            </h2>
            <p className="font-body text-sm text-brand-ink-soft mt-1">
              Hyper-targeted cross-sell alignment based on behavioral banking triggers
            </p>
          </div>
        </div>

        {/* Dynamic Top Stat based on view */}
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1.5 rounded-brand-pill bg-brand-sage-soft px-3 py-1 text-brand-sage">
            <Activity className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span className="font-body text-xs font-medium">Live Intelligence</span>
          </div>
          <span className="mt-2 font-heading text-[40px] leading-none text-brand-ink">
            {activeCampaignId ? filteredCustomers.length : "90.2"}
            <span className="text-[28px] text-brand-ink-soft ml-0.5">
              {activeCampaignId ? " Leads" : "k Pool"}
            </span>
          </span>
        </div>
      </div>

      {/* --- Surface Inner Wrapper --- */}
      <div className="w-full min-h-[600px] rounded-brand-md bg-brand-surface/60 p-6 flex flex-col gap-6">

        {/* VIEW 1: CAMPAIGN OVERVIEW GRID */}
        {!activeCampaignId && (
          <>
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold text-brand-ink">Active Acquisition Campaigns</h3>
              <div className="flex items-center gap-3">
                <button className="flex h-10 items-center gap-2 rounded-brand-md bg-brand-white px-4 font-body text-sm font-medium text-brand-ink transition-colors hover:bg-brand-surface">
                  <Filter className="h-4 w-4 text-brand-ink-soft" />
                  All Verticals
                </button>
                <button className="flex h-10 items-center gap-2 rounded-brand-md bg-brand-white px-4 font-body text-sm font-medium text-brand-ink transition-colors hover:bg-brand-surface">
                  <PlusIcon className="h-4 w-4 text-brand-ink-soft" />
                  New Campaign
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CAMPAIGNS.map((campaign) => {
                const Icon = campaign.icon;
                return (
                  <div
                    key={campaign.id}
                    onClick={() => setActiveCampaignId(campaign.id)}
                    className="flex flex-col justify-between rounded-brand-md bg-brand-white p-6 cursor-pointer transition-all hover:bg-brand-surface/80 group gap-5"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-brand-pill ${getTagClasses(campaign.color, "bg")} ${getTagClasses(campaign.color, "text")}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-heading text-lg font-bold text-brand-ink group-hover:text-brand-ink/80 transition-colors">{campaign.name}</h4>
                          <span className="font-body text-xs text-brand-ink-soft">{campaign.category}</span>
                        </div>
                      </div>
                      <div className="flex h-8 w-8 items-center justify-center rounded-brand-pill bg-brand-surface text-brand-ink transition-transform group-hover:translate-x-1">
                        <ChevronRight className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft mb-1">Target Pool</p>
                        <p className="font-heading text-xl font-bold text-brand-ink">{campaign.targetPopulation.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft mb-1">Avg Credit Band</p>
                        <p className="font-heading text-xl font-bold text-brand-ink">{campaign.avgCreditBand}</p>
                      </div>
                    </div>

                    <div className="pt-2">
                      <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft mb-2">Core Matching Triggers</p>
                      <div className="flex flex-wrap gap-2">
                        {campaign.matchingTags.map((tag, idx) => (
                          <span key={idx} className="font-body text-xs font-medium text-brand-ink bg-brand-surface px-2.5 py-1 rounded-brand-pill">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* VIEW 2: INTERACTIVE DRILL-DOWN GRID */}
        {activeCampaignId && activeCampaign && (
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-300">

            {/* Context Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    setActiveCampaignId(null);
                    setSearchTerm("");
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-brand-md bg-brand-white text-brand-ink transition-colors hover:bg-brand-surface"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`h-2 w-2 rounded-full ${getTagClasses(activeCampaign.color, "fill")}`} />
                    <span className="font-body text-xs font-bold uppercase tracking-wider text-brand-ink-soft">{activeCampaign.category}</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-brand-ink">{activeCampaign.name} Target Ledger</h3>
                </div>
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-ink-faint" />
                <input
                  type="text"
                  placeholder="Search Name or Circle..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-10 w-full md:w-64 rounded-brand-md bg-brand-white pl-9 pr-4 font-body text-sm text-brand-ink outline-none focus:ring-2 focus:ring-brand-sage transition-all"
                />
              </div>
            </div>

            {/* Grid-based Leads Display */}
            {filteredCustomers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredCustomers.map((lead) => (
                  <div key={lead.id} className="flex flex-col rounded-brand-md bg-brand-white p-5 group transition-colors hover:bg-brand-surface/80">
                    <div className="mb-4">
                      <p className="font-heading text-lg font-bold text-brand-ink">{lead.name}</p>
                      <p className="font-body text-xs text-brand-ink-soft flex items-center gap-1 mt-0.5">
                        {lead.circle}
                      </p>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between items-end mb-1.5">
                         <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft">Pre-Approved Limit</span>
                         <span className="font-heading text-lg font-bold text-brand-ink leading-none">{formatCurrency(lead.preApprovedLimit)}</span>
                      </div>
                    </div>

                    <div className="mb-5">
                       <div className="flex justify-between items-center mb-1.5">
                          <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft">Credit Index</span>
                          <span className="font-heading text-sm font-bold text-brand-ink leading-none">{lead.cpi}</span>
                       </div>
                       <div className="h-1.5 w-full rounded-brand-pill bg-brand-surface">
                          <div
                            className={`h-full rounded-brand-pill ${lead.cpi > 800 ? "bg-brand-sage" : lead.cpi > 700 ? "bg-brand-butter" : "bg-brand-coral"}`}
                            style={{ width: `${Math.min((lead.cpi / 900) * 100, 100)}%` }}
                          />
                       </div>
                    </div>

                    <div className="flex flex-col gap-2 flex-1 mb-6">
                      <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-brand-ink-soft mb-1">Semantic Fit Triggers</span>
                      {lead.fitTriggers.map((trigger, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Zap className="h-3.5 w-3.5 text-brand-butter shrink-0 mt-0.5" />
                          <span className="font-body text-xs text-brand-ink">{trigger}</span>
                        </div>
                      ))}
                    </div>

                    <button className="mt-auto flex h-10 items-center justify-center rounded-brand-md bg-brand-ink px-4 text-sm font-medium text-brand-white transition-colors hover:bg-brand-ink/90 w-full opacity-0 group-hover:opacity-100 focus:opacity-100">
                      Send E-Offer
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-brand-md bg-brand-white py-16 px-6 text-center">
                <Users className="h-8 w-8 text-brand-ink-faint mb-3" />
                <p className="font-heading text-base font-medium text-brand-ink">No exact profile matches found.</p>
                <p className="font-body text-sm text-brand-ink-soft mt-1">Adjust search parameters or select a different circle.</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}