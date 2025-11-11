import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import WalletModal from "@/components/wallet/WalletModal";
import TabRouter from "@/components/TabRouter";
import BettingGuide from "@/components/BettingGuide";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Futnut - Web3 Football Prediction",
  description: "Predict football matches and earn crypto rewards",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 pb-20 md:pb-8">
            {children}
          </main>
          <BottomNav />
        </div>
        <WalletModal />
        <TabRouter />
        <BettingGuide />
      </body>
    </html>
  );
}
