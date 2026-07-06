"use client"

import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function AppNotFound() {
    return (
        <div className="h-full flex w-full flex-col items-center justify-center p-8 text-center">
            <h2 className="mb-2 font-heading text-2xl font-bold text-brand-ink">
                Page Not Found
            </h2>
            <p className="mb-6 max-w-md font-body text-brand-ink-soft">
                We couldn't find the specific dashboard or tool you were looking for. It might have been moved or doesn't exist.
            </p>
            <Link
                href="/app"
                className="rounded-brand-md bg-brand-ink px-5 py-2.5 font-body text-sm font-medium text-brand-white transition-opacity hover:opacity-90"
            >
                Back to Dashboard
            </Link>
        </div>
    );
}