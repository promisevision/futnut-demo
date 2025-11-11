"use client";

import { useStore } from "@/lib/store";
import { formatAddress, formatNumber } from "@/lib/utils";
import { Wallet, LogOut, TrophyIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Header() {
  const { wallet, openWalletModal, disconnectWallet } = useStore();
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();

  const handleLogoClick = () => {
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-40 bg-futnut-dark-light/95 backdrop-blur-lg border-b border-futnut-gray">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-gradient-gold rounded-xl flex items-center justify-center">
              <TrophyIcon className="w-6 h-6 text-futnut-dark" />
            </div>
            <span className="text-xl font-bold text-gradient-gold">
              Futnut
            </span>
          </button>

          {/* Wallet Section */}
          <div>
            {wallet ? (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-3 px-4 py-2 bg-futnut-gray rounded-xl hover:bg-futnut-gray-light transition-colors"
                >
                  <div className="text-right hidden sm:block">
                    <div className="text-xs text-gray-400">Balance</div>
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <span className="text-futnut-gold">
                        {formatNumber(wallet.balance.fut)} FUT
                      </span>
                      <span className="text-gray-500">|</span>
                      <span className="text-blue-400">
                        {formatNumber(wallet.balance.algo)} ALGO
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-futnut-green rounded-full animate-pulse" />
                    <span className="font-mono text-sm">
                      {formatAddress(wallet.address)}
                    </span>
                  </div>
                </button>

                <AnimatePresence>
                  {showDropdown && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setShowDropdown(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 mt-2 w-64 bg-futnut-gray rounded-xl border border-futnut-gray-light shadow-xl overflow-hidden z-20"
                      >
                        <div className="p-4 bg-gradient-dark">
                          <div className="text-xs text-gray-400 mb-2">
                            Connected with {wallet.wallet}
                          </div>
                          <div className="font-mono text-sm break-all">
                            {wallet.address}
                          </div>
                        </div>
                        <div className="p-2">
                          <button
                            onClick={() => {
                              disconnectWallet();
                              setShowDropdown(false);
                            }}
                            className="w-full flex items-center gap-2 px-4 py-2 text-red-400 hover:bg-futnut-dark-light rounded-lg transition-colors"
                          >
                            <LogOut className="w-4 h-4" />
                            Disconnect
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button onClick={openWalletModal} className="btn-primary">
                <Wallet className="inline-block mr-2 w-4 h-4" />
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
