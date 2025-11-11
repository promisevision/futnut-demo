"use client";

import { useStore } from "@/lib/store";
import { mockWallets } from "@/lib/mockData";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, Star } from "lucide-react";
import { useState } from "react";
import { generateWalletAddress, sleep } from "@/lib/utils";

export default function WalletModal() {
  const { isWalletModalOpen, closeWalletModal, connectWallet } = useStore();
  const [connecting, setConnecting] = useState<string | null>(null);

  const handleConnect = async (walletId: string) => {
    setConnecting(walletId);

    // Simulate wallet connection
    await sleep(2000);

    const fakeAddress = generateWalletAddress();

    connectWallet({
      address: fakeAddress,
      wallet: walletId,
      balance: {
        fut: 125.5,
        algo: 2.5,
      },
    });

    setConnecting(null);
  };

  return (
    <AnimatePresence>
      {isWalletModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={closeWalletModal}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative w-full max-w-md bg-gradient-dark rounded-2xl border border-futnut-gray shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeWalletModal}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-futnut-gray rounded-lg transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="p-6 border-b border-futnut-gray">
              <h2 className="text-2xl font-bold mb-2">Connect Wallet</h2>
              <p className="text-sm text-gray-400">
                Choose your preferred wallet to get started
              </p>
            </div>

            {/* Wallet Options */}
            <div className="p-6 space-y-3">
              {mockWallets.map((wallet, index) => (
                <motion.button
                  key={wallet.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleConnect(wallet.id)}
                  disabled={connecting !== null}
                  className={cn(
                    "w-full flex items-center gap-4 p-4 rounded-xl transition-all group",
                    connecting === wallet.id
                      ? "bg-futnut-gold/10 border-2 border-futnut-gold"
                      : "bg-futnut-dark-light hover:bg-futnut-gray border-2 border-transparent",
                    connecting !== null && connecting !== wallet.id
                      ? "opacity-50 cursor-not-allowed"
                      : "cursor-pointer"
                  )}
                >
                  <div className="text-4xl">{wallet.icon}</div>

                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold group-hover:text-futnut-gold transition-colors">
                        {wallet.name}
                      </span>
                      {wallet.popular && (
                        <span className="badge-gold flex items-center gap-1 text-xs">
                          <Star className="w-3 h-3 fill-current" />
                          Popular
                        </span>
                      )}
                    </div>
                    {connecting === wallet.id && (
                      <div className="text-xs text-futnut-gold mt-1">
                        Connecting...
                      </div>
                    )}
                  </div>

                  {connecting === wallet.id ? (
                    <Loader2 className="w-5 h-5 text-futnut-gold animate-spin" />
                  ) : (
                    <span className="text-gray-400 group-hover:text-futnut-gold transition-colors">
                      →
                    </span>
                  )}
                </motion.button>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 bg-futnut-dark-light border-t border-futnut-gray">
              <p className="text-xs text-gray-500 text-center">
                New to crypto?{" "}
                <a
                  href="#"
                  className="text-futnut-gold hover:underline"
                  onClick={(e) => e.preventDefault()}
                >
                  Learn about wallets
                </a>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
