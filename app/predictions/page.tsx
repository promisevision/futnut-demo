"use client";

import { useStore } from "@/lib/store";
import { enhancedFixtures } from "@/lib/enhancedMockData";
import CompactFixtureCard from "@/components/predictions/CompactFixtureCard";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Calendar, Filter, History, Info, TrendingUp, Crown, Target } from "lucide-react";

export default function PredictionsPage() {
  const { wallet, predictions, setSelectedTab } = useStore();
  const router = useRouter();
  const [selectedLeague, setSelectedLeague] = useState("all");

  useEffect(() => {
    if (!wallet) {
      router.push("/");
    }
  }, [wallet, router]);

  if (!wallet) return null;

  const leagues = ["all", ...Array.from(new Set(enhancedFixtures.map(f => f.league)))];
  const filteredFixtures = selectedLeague === "all"
    ? enhancedFixtures
    : enhancedFixtures.filter(f => f.league === selectedLeague);

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Upcoming Matches</h1>
            <p className="text-gray-400">
              {filteredFixtures.length} matches available • Make predictions to earn FUT tokens
            </p>
          </div>
          <div className="flex items-center gap-3">
            {predictions.length > 0 && (
              <button
                onClick={() => setSelectedTab("my-predictions")}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-gold text-futnut-dark font-semibold rounded-xl hover:shadow-gold transition-all"
              >
                <History className="w-4 h-4" />
                <span>My Bets ({predictions.length})</span>
              </button>
            )}
            <div className="flex items-center gap-2 text-gray-400">
              <Calendar className="w-5 h-5" />
              <span className="text-sm">Saturday, Mar 15</span>
            </div>
          </div>
        </div>

        {/* League Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
          {leagues.map((league) => (
            <button
              key={league}
              onClick={() => setSelectedLeague(league)}
              className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                selectedLeague === league
                  ? "bg-gradient-gold text-futnut-dark"
                  : "bg-futnut-gray text-gray-400 hover:text-white"
              }`}
            >
              {league === "all" ? "All Leagues" : league}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Betting Explanation Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card mb-6 bg-gradient-to-br from-futnut-dark-light to-futnut-dark border-futnut-gold/30"
      >
        <div className="flex items-start gap-3 mb-4">
          <div className="p-2 bg-futnut-gold/20 rounded-lg">
            <Info className="w-5 h-5 text-futnut-gold" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-2 text-futnut-gold">How Betting Works</h3>
            <p className="text-sm text-gray-300 mb-3">
              Place predictions on upcoming football matches and earn FUT tokens when you win. Click any match to view detailed betting markets.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-3 bg-futnut-dark rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-futnut-gold" />
              <span className="font-semibold text-sm">Betting Markets</span>
            </div>
            <p className="text-xs text-gray-400">
              Choose from Match Winner, Both Teams to Score, Over/Under Goals, and Correct Score predictions.
            </p>
          </div>

          <div className="p-3 bg-futnut-dark rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-futnut-gold" />
              <span className="font-semibold text-sm">NAV Boost</span>
            </div>
            <p className="text-xs text-gray-400">
              Activate NAV boost for +20% bonus on your potential winnings. Higher risk, higher reward.
            </p>
          </div>

          <div className="p-3 bg-futnut-dark rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Crown className="w-4 h-4 text-purple-400" />
              <span className="font-semibold text-sm">Banker Bets</span>
            </div>
            <p className="text-xs text-gray-400">
              Mark your most confident predictions as Banker for +50% bonus. Use wisely for maximum profit.
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-futnut-gray">
          <p className="text-xs text-gray-500 text-center">
            <strong className="text-futnut-gold">Formula:</strong> Your Winnings = Stake × Odds × (1 + Boosts) • All transactions are secured on the Algorand blockchain
          </p>
        </div>
      </motion.div>

      <div className="space-y-6">
        {filteredFixtures.map((fixture, index) => (
          <motion.div
            key={fixture.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <CompactFixtureCard fixture={fixture} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
