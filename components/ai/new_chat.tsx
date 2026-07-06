import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export type Message = {
    id: string;
    role: "user" | "assistant";
    text: string;
};

function routerFunc(
    x: Message,
    router: AppRouterInstance,
    pathname: string
): boolean {
    const text = x.text.toLowerCase();

    let targetPath: string | null = null;

    if (text.includes("channel")) {
        targetPath = "/app";
    } if (text.includes("customer") || text.includes("profile")) {
        targetPath = "/app/customer-profiling";
    } else if (text.includes("schedule") || text.includes("assign") || text.includes("calendar")) {
        targetPath = "/app/calendar-scheduling";
    } else if (
        text.includes("a/b") ||
        text.includes("experiment") ||
        text.includes(" ab ") || text.includes("ab ")
    ) {
        targetPath = "/app/ab-tests";
    } else if (text.includes("advertising") || text.includes("campaign") || text.includes(" ads")) {
        targetPath = "/app/advertising";
    } else if (text.includes("scheme") || text.includes("map") || text.includes("region")) {
        targetPath = "/app/schemes-map";
    } else if (text.includes("invest") || text.includes("mutual fund")) {
        targetPath = "/app/investing-mf";
    } else if (text.includes("international transfer")) {
        targetPath = "/app/international-transfer";
    } else if (
        text.includes("card") ||
        text.includes("credit") ||
        text.includes("debit")
    ) {
        targetPath = "/app/cards";
    } else if (text.includes("loan") || text.includes("lending")) {
        targetPath = "/app/corporate-lending";
    }

    if (targetPath && pathname !== targetPath) {
        router.push(targetPath);
        return true;
    }

    return false;
}

function messageResponse(x: Message): Message {
    if (x.text.includes("best performing channel")) {
        return {
            id: crypto.randomUUID(),
            role: "assistant",
            text: "Paid Ads is your top-performing acquisition channel, contributing 900 applications.",
        }
    }

    if (x.text.includes("breakdown") && x.text.includes("ads")) {
        return {
            id: crypto.randomUUID(),
            role: "assistant",
            text: "This performance breakdown categorizes your advertising efforts into four core business segments, revealing a clear dichotomy between high-performing \"Scaling Winners\"—specifically RM Outreach and Dynamic Fee Waivers—and underperforming gamified variants. AI-driven traffic allocation is actively optimizing ROI by prioritizing these winners while simultaneously halting initiatives that generate user friction or fail to resonate with specific demographic cohorts.",
        }
    }

    if (x.text.includes("work on") && x.text.includes("ads")) {
        return {
            id: crypto.randomUUID(),
            role: "assistant",
            text: "Sure, I'll spend the off work time this week researching ad campaigns we can run and send you a report to your email",
        }
    }

    if (x.text.includes("insights") || x.text.includes("region")) {
        return {
            id: crypto.randomUUID(),
            role: "assistant",
            text: "Regions similar to yours are performing better in gold loans, would you like for me to draw up a report on new strategies for gold?",
        }
    }

    if (x.text.includes("top segment") || x.text.includes("profile")) {
        return {
            id: crypto.randomUUID(),
            role: "assistant",
            text: "Your current highest-value segment is 'IDBI Royale Signature Credit Card', with an average credit score of 815. High forex spend and income > ₹1.5L/mo are the most frequent triggers.",
        }
    }

    // --- Scheduling & Assigning Logic ---
    if (x.text.includes("assign") || x.text.includes("schedule")) {
        return {
            id: crypto.randomUUID(),
            role: "assistant",
            text: "I've analyzed the queue. I recommend assigning Eleanor Shellstrop to Janet, as she has experience with complex mortgage documentation, and Michael to Derek for the architectural structural review.",
        }
    }

    const fallbackResponses = [
        "On it.",
        "Working on that for you.",
        "Got it, processing now.",
        "Consider it done.",
        "Right away.",
        "Processing your request."
    ];

    return {
        id: crypto.randomUUID(),
        role: "assistant",
        text: fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)],
    };
}


export function newChat(
    x: Message,
    router: AppRouterInstance,
    pathname: string
): Message {
    const reroute = routerFunc(x, router, pathname);

    return messageResponse(x);
}