"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, X, ArrowUp } from "lucide-react";
import { Message, newChat } from "./new_chat";
import { usePathname, useRouter } from "next/navigation";



const INITIAL_MESSAGES: Message[] = [
    {
        id: "greet",
        role: "assistant",
        text: "Hey! Ask me anything about your spending, budgets, or goals.",
    },
];

export default function AiBubbleChat() {
    const router = useRouter();
    const pathname = usePathname();


    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
    const [draft, setDraft] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (open) {
            scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
        }
    }, [open, messages]);

    function handleSend() {
        const text = draft.trim();
        if (!text) return;

        const userMsg: Message = { id: crypto.randomUUID(), role: "user", text };
        setMessages((prev) => [...prev, userMsg]);
        setDraft("");

        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                newChat(userMsg, router, pathname)
            ]);
        }, 600);
    }

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
            {open && (
                <div className="relative flex w-[320px] flex-col gap-3">
                    <div
                        className="pointer-events-none absolute inset-0 -z-10 rounded-brand-lg bg-brand-surface/40 backdrop-blur-[6px]"
                        aria-hidden="true"
                    />

                    <div
                        ref={scrollRef}
                        className="flex max-h-[30vh] flex-col gap-2 overflow-y-auto px-2 py-2 mt-4"
                        style={{ scrollbarWidth: "thin" }}
                    >
                        {messages.map((m) => (
                            <Bubble key={m.id} role={m.role} text={m.text} />
                        ))}
                    </div>

                    <div className="flex items-center gap-2 rounded-brand-pill bg-brand-white px-4 py-2.5 shadow-[0_8px_24px_-8px_rgba(43,42,40,0.18)]">
                        <input
                            value={draft}
                            onChange={(e) => setDraft(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") handleSend();
                            }}
                            placeholder="Ask something..."
                            className="flex-1 bg-transparent text-sm text-brand-ink placeholder:text-brand-ink-faint outline-none"
                        />
                        <button
                            onClick={handleSend}
                            aria-label="Send message"
                            disabled={!draft.trim()}
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-sage text-brand-white transition-opacity disabled:opacity-30"
                        >
                            <ArrowUp className="h-4 w-4" strokeWidth={2.5} />
                        </button>
                    </div>
                </div>
            )}

            <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close chat" : "Open chat"}
                aria-expanded={open}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-sage text-brand-white shadow-[0_8px_20px_-6px_rgba(127,169,142,0.55)] transition-transform hover:scale-105 active:scale-95"
            >
                {open ? (
                    <X className="h-5 w-5" strokeWidth={2.25} />
                ) : (
                    <Sparkles className="h-5 w-5" strokeWidth={2.25} />
                )}
            </button>
        </div>
    );
}

function Bubble({ role, text }: { role: Message["role"]; text: string }) {
    const isUser = role === "user";

    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            <div
                className={[
                    "max-w-[85%] px-4 py-2.5 text-sm leading-snug",
                    isUser
                        ? "rounded-brand-md rounded-br-brand-sm bg-brand-sage text-brand-white"
                        : "rounded-brand-md rounded-bl-brand-sm bg-brand-white text-brand-ink shadow-[0_2px_10px_-4px_rgba(43,42,40,0.12)]",
                ].join(" ")}
            >
                {text}
            </div>
        </div>
    );
}