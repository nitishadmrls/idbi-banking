"use client";

import { ArrowUpRight } from "lucide-react";
import AcquisitionChannelsChart from "./AcquisitionChannelsChart";

export default function AcquisitionChannelsCard() {
  return (
    <div className="w-full rounded-brand-lg bg-brand-white p-8">
      <div className="flex items-end justify-between gap-6 pb-6">
        <div className="pl-2 flex items-center gap-3.5">
          <div>
            <h2 className="font-heading text-[28px] leading-tight text-brand-ink">
              Acquisition Channels
            </h2>
            <p className="font-body text-sm text-brand-ink-soft">
              Where this month&apos;s new accounts originated
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1.5 rounded-brand-pill bg-brand-sage-soft px-3 py-1 text-brand-sage">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span className="font-body text-xs font-medium">18% vs last month</span>
          </div>
          <span className="mt-2 font-heading text-[40px] leading-none text-brand-ink">
            +1,245
          </span>
        </div>
      </div>

      <div className="h-[520px] w-full rounded-brand-md bg-brand-surface/60 p-2">
        <AcquisitionChannelsChart />
      </div>
    </div>
  );
}