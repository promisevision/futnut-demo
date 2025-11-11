"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, Crown, Coins, Target, Award, HelpCircle } from "lucide-react";

export default function BettingGuide() {
  const [isOpen, setIsOpen] = useState(false);

  const features = [
    {
      icon: Target,
      title: "Make Predictions",
      description: "Choose from various betting markets: Match Winner, Both Teams to Score, Over/Under Goals, and more."
    },
    {
      icon: Coins,
      title: "Stake FUT Tokens",
      description: "Place your bets using FUT tokens. Higher stakes mean higher potential returns based on the odds."
    },
    {
      icon: TrendingUp,
      title: "NAV Boost",
      description: "Activate NAV (Net Asset Value) boost for increased odds. This multiplies your potential winnings!"
    },
    {
      icon: Crown,
      title: "Banker Bets",
      description: "Mark certain bets as 'Bankers' - highly confident predictions that can be part of accumulator strategies."
    },
    {
      icon: Award,
      title: "Win Rewards",
      description: "When your predictions are correct, earn FUT tokens based on the odds. All transactions are on-chain!"
    }
  ];

  const bettingTypes = [
    {
      name: "Match Result (1X2)",
      description: "Predict the outcome: Home Win (1), Draw (X), or Away Win (2)"
    },
    {
      name: "Both Teams to Score",
      description: "Will both teams score at least one goal? Choose Yes or No"
    },
    {
      name: "Over/Under Goals",
      description: "Predict if total goals will be over or under a specific number (e.g., 2.5 goals)"
    },
    {
      name: "Correct Score",
      description: "Predict the exact final score for higher odds and bigger rewards"
    }
  ];

  return (
    <>
      {/* Help Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-30 w-14 h-14 bg-gradient-gold text-futnut-dark rounded-full shadow-gold-lg hover:scale-110 transition-transform flex items-center justify-center"
      >
        <HelpCircle className="w-6 h-6" />
      </button>

      {/* Guide Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl bg-gradient-dark rounded-2xl border border-futnut-gray shadow-2xl my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-futnut-gray rounded-lg transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="p-6 border-b border-futnut-gray">
                <h2 className="text-3xl font-bold mb-2 text-gradient-gold">How to Bet on Futnut</h2>
                <p className="text-gray-400">
                  Learn how to make predictions and earn FUT tokens through blockchain-based football betting
                </p>
              </div>

              {/* Content */}
              <div className="p-6 space-y-8 max-h-[70vh] overflow-y-auto">
                {/* Getting Started */}
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-futnut-gold">📚</span>
                    Getting Started
                  </h3>
                  <div className="space-y-4">
                    {features.map((feature, index) => (
                      <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex gap-4 p-4 bg-futnut-dark-light rounded-xl"
                      >
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-gold rounded-xl flex items-center justify-center">
                            <feature.icon className="w-6 h-6 text-futnut-dark" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-bold mb-1">{feature.title}</h4>
                          <p className="text-sm text-gray-400">{feature.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Betting Types */}
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-futnut-gold">⚽</span>
                    Betting Markets
                  </h3>
                  <div className="grid gap-3">
                    {bettingTypes.map((type, index) => (
                      <motion.div
                        key={type.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 bg-futnut-dark-light rounded-xl border border-futnut-gray"
                      >
                        <h4 className="font-bold text-futnut-gold mb-1">{type.name}</h4>
                        <p className="text-sm text-gray-400">{type.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Understanding Odds */}
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-futnut-gold">💰</span>
                    Understanding Odds
                  </h3>
                  <div className="p-4 bg-futnut-dark-light rounded-xl space-y-3">
                    <p className="text-sm text-gray-400">
                      Odds represent the potential return on your bet:
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between p-3 bg-futnut-gray rounded-lg">
                        <span>Odds 2.00 × 10 FUT stake</span>
                        <span className="text-futnut-gold font-bold">= 20 FUT return</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-futnut-gray rounded-lg">
                        <span>Odds 1.50 × 20 FUT stake</span>
                        <span className="text-futnut-gold font-bold">= 30 FUT return</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-futnut-gray rounded-lg">
                        <span>Odds 3.50 × 10 FUT stake</span>
                        <span className="text-futnut-gold font-bold">= 35 FUT return</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-3">
                      💡 Tip: Lower odds = higher probability but lower returns. Higher odds = lower probability but higher returns.
                    </p>
                  </div>
                </div>

                {/* Tips */}
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-futnut-gold">💡</span>
                    Pro Tips
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="p-3 bg-futnut-green/10 border border-futnut-green/30 rounded-lg text-futnut-green">
                      ✓ Check team form and head-to-head statistics before betting
                    </div>
                    <div className="p-3 bg-futnut-green/10 border border-futnut-green/30 rounded-lg text-futnut-green">
                      ✓ Start with small stakes to learn the platform
                    </div>
                    <div className="p-3 bg-futnut-green/10 border border-futnut-green/30 rounded-lg text-futnut-green">
                      ✓ Use the My Bets page to track your predictions
                    </div>
                    <div className="p-3 bg-futnut-green/10 border border-futnut-green/30 rounded-lg text-futnut-green">
                      ✓ All transactions are secured on the Algorand blockchain
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-futnut-gray">
                <button
                  onClick={() => setIsOpen(false)}
                  className="btn-primary w-full"
                >
                  Got it! Let&apos;s start betting
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
