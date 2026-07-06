"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { 
    Network, Users, Calendar, Beaker, Megaphone, Map, 
    TrendingUp, Globe, CreditCard, Landmark, Briefcase, Wallet, 
    Settings
} from 'lucide-react'; // Ensure you have these imported!

const NAV_GROUPS = [
    {
        title: "Insights & Metrics",
        activeClasses: "bg-brand-sky-soft text-brand-sky",
        items: [
            { id: "/", label: "Acquisition Channels", icon: Network },
            { id: "customer-profiling", label: "Customer Profiling", icon: Users },
            { id: "calendar-scheduling", label: "Scheduling & Assigning", icon: Calendar },
        ],
    },
    {
        title: "Campaigns & Marketing",
        activeClasses: "bg-brand-coral-soft text-brand-coral",
        items: [
            { id: "ab-tests", label: "A/B Tests", icon: Beaker },
            { id: "advertising", label: "Advertising", icon: Megaphone },
        ],
    },
    {
        title: "Agri Schemes",
        activeClasses: "bg-brand-sage-soft text-brand-sage", // Sage fits agriculture perfectly
        items: [
            { id: "schemes-map", label: "Schemes per Area", icon: Map },
        ],
    },
    {
        title: "Personal Finance",
        activeClasses: "bg-brand-butter-soft text-brand-butter",
        items: [
            { id: "investing-mf", label: "Investing & MF", icon: TrendingUp },
            { id: "international-transfer", label: "International Transfer", icon: Globe },
            { id: "cards", label: "Debit & Credit Cards", icon: CreditCard },
        ],
    },
    {
        title: "Corporate Finance",
        activeClasses: "bg-brand-sky-soft text-brand-sky", // Reusing sky, or you can use ink
        items: [
            { id: "corporate-lending", label: "Commercial Lending", icon: Landmark }, // Placeholder ID
            { id: "msme-banking", label: "MSME Banking", icon: Briefcase },           // Placeholder ID
        ],
    },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden md:flex w-[248px] shrink-0 flex-col h-screen">
            
            <div className="shrink-0 p-4 pb-2">
                <div className="flex items-center gap-2.5 px-2 pt-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-brand-md">
                        <Image src={"/logo.png"} alt={"Admrls AIQ Logo"} width={18} height={18} style={{ width: 'auto' }} />
                    </div>
                    <span className="font-heading text-xl text-brand-ink">BIQ By Admrls</span>
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-8 overflow-y-auto p-4 custom-scrollbar">
                <nav className="flex flex-col gap-6 pb-4">
                    {NAV_GROUPS.map((group, groupIndex) => (
                        <div key={groupIndex} className="flex flex-col gap-1">
                            <h3 className="px-3.5 pb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                                {group.title}
                            </h3>

                            {group.items.map(({ id, label, icon: Icon }) => {
                                // 1. Construct targetPath cleanly (prevents /app//)
                                const targetPath = id === "/" ? "/app" : `/app/${id}`;

                                // 2. Exact match for home so it doesn't stay highlighted everywhere,
                                // but keep startsWith for other paths to support nested routing.
                                const isActive = id === "/"
                                    ? pathname === "/app" || pathname === "/app/"
                                    : pathname?.startsWith(targetPath);

                                return (
                                    <Link
                                        key={id}
                                        href={targetPath}
                                        className={[
                                            "group flex items-center gap-3 rounded-brand-md px-3.5 py-2.5 text-left transition-colors duration-150",
                                            isActive
                                                ? `${group.activeClasses} font-medium`
                                                : "text-brand-ink-soft hover:bg-brand-white hover:text-brand-ink",
                                        ].join(" ")}
                                    >
                                        <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={isActive ? 2.5 : 2} />
                                        <span className="font-body text-[15px] truncate">{label}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    ))}
                </nav>
            </div>
            {/* Pinned Footer: settings + profile */}
            <div className="shrink-0 flex flex-col gap-1 p-4">
                <div className="mt-2 flex items-center gap-3 rounded-brand-md bg-brand-white px-3.5 py-3 shadow-sm border border-gray-50">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-butter-soft font-heading text-sm text-brand-ink">
                        AJ
                    </div>

                    <div className="flex flex-1 flex-col leading-tight overflow-hidden">
                        <span className="font-body text-sm text-brand-ink font-medium truncate">Amara J</span>
                        <span className="font-body text-xs text-brand-ink-soft truncate">
                            Personal
                        </span>
                    </div>

                    <Settings
                        className="ml-auto h-[18px] w-[18px] shrink-0 text-brand-ink-soft hover:text-brand-ink cursor-pointer transition-colors"
                        strokeWidth={2}
                    />
                </div>
            </div>

        </aside>
    );
}