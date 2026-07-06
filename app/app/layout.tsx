import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import "../globals.css";
import AiBubbleChat from "@/components/ai/chat";

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body suppressHydrationWarning>
                <div className="flex h-screen bg-brand-surface font-body">
                    <Sidebar />

                    <main className="flex min-h-0 flex-1 flex-col px-6 py-5 gap-8">
                        <Header />

                        <div className="min-h-0 flex-1 overflow-y-auto">
                            {children}
                        </div>
                    </main>
                </div>
                <AiBubbleChat />
            </body>
        </html>
    );
}