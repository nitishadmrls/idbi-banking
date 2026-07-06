import { ToastProvider } from "@clicky/components/PrototypeToast/PrototypeToastContext";
import { CopilotProvider } from "@clicky/components/Copilot/CopilotContext";
import CopilotWidget from "@clicky/components/Copilot/CopilotWidget";
import "@clicky/globals.css";

export default function WebsiteLayout({ children }) {
  return (
    <CopilotProvider>
      <ToastProvider>
        <div
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "var(--font-size-base)",
            color: "var(--idbi-text)",
            background: "var(--idbi-white)",
            lineHeight: 1.6,
            WebkitFontSmoothing: "antialiased",
            MozOsxFontSmoothing: "grayscale",
            overflowX: "hidden",
            minHeight: "100vh",
          }}
        >
          {children}
        </div>
      </ToastProvider>
      <CopilotWidget />
    </CopilotProvider>
  );
}
