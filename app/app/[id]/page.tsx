import AIOptimizationDashboard from "@/components/ab-test/page";
import SchedulingCalendar from "@/components/calendar/page";
import CardCrossSellEngine from "@/components/cards/page";
import CommercialLendingIntelligence from "@/components/corporate/page";
import InteractiveCampaignSuite from "@/components/customer-profiling/page";
import RemittanceAcquisitionDashboard from "@/components/international/page";
import SbiMfAcquisition from "@/components/investing/page";
import SalesTreemapDashboard from "@/components/marketing/page";
import RevenuePerArea from "@/components/revenue-per-area/page";
import { notFound } from "next/navigation";


const PAGE_COMPONENTS: Record<string, React.ElementType> = {
    "calendar-scheduling": SchedulingCalendar,
    "schemes-map": RevenuePerArea,
    "investing-mf": SbiMfAcquisition,
    "customer-profiling": InteractiveCampaignSuite,
    "international-transfer": RemittanceAcquisitionDashboard,
    "ab-tests": AIOptimizationDashboard,
    "advertising": SalesTreemapDashboard,
    "cards": CardCrossSellEngine,
    "corporate-lending": CommercialLendingIntelligence,
};

export default async function AppPage({ 
    params 
}: { 
    params: Promise<{ id: string }> 
}) {
    const resolvedParams = await params; 
    const Component = PAGE_COMPONENTS[resolvedParams.id];

    if (!Component) {
        notFound(); 
    }

    return <Component />;
}