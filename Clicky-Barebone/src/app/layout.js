import { Inter, Outfit } from 'next/font/google';

import { ToastProvider } from "@/components/PrototypeToast/PrototypeToastContext";
import { CopilotProvider } from '@/components/Copilot/CopilotContext';
import CopilotWidget from '@/components/Copilot/CopilotWidget';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata = {
  title: 'IDBI Bank - Loans, Accounts, Cards, Investment, Deposits, Net Banking - Personal Banking',
  description:
    'IDBI Bank, a financial powerhouse, provides banking services like saving account, fixed deposits, personal loans, education loan, SME loans, agricultural banking, etc. to meet all your banking needs.',
  keywords:
    'personal banking, personal banking services, bank, net banking, online banking, IDBI Bank, IDBI',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${outfit.variable}`}>
      <body className={inter.className}>
        <CopilotProvider>
          <ToastProvider>
            {children}

          </ToastProvider>
          <CopilotWidget />
        </CopilotProvider>
      </body>
    </html>
  );
}
