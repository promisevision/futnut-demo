"use client";

import { useState } from "react";
import type { Fixture } from "@/lib/mockData";
import { formatDate } from "@/lib/utils";
import { Calendar, Crown, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import PredictionModal from "./PredictionModal";
import { cn } from "@/lib/utils";

interface Props {
  fixture: Fixture;
}

export default function FixtureCard({ fixture }: Props) {
  const [selectedPrediction, setSelectedPrediction] = useState<{
    type: "match_result" | "both_to_score";
    selection: string;
  } | null>(null);

  const handleSelection = (
    type: "match_result" | "both_to_score",
    selection: string
  ) => {
    setSelectedPrediction({ type, selection });
  };

  return (
    <>
      <div className="card hover:shadow-gold transition-shadow duration-300">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-futnut-gray">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(fixture.kickoffTime)}</span>
          </div>
          <span className="text-xs px-3 py-1 bg-futnut-dark-light rounded-full text-futnut-gold">
            {fixture.league}
          </span>
        </div>

        {/* Teams */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex-1 text-center">
            <div className="text-5xl mb-3">{fixture.homeTeamLogo}</div>
            <div className="font-semibold">{fixture.homeTeam}</div>
          </div>

          <div className="px-6">
            <div className="text-2xl font-bold text-futnut-gold">VS</div>
          </div>

          <div className="flex-1 text-center">
            <div className="text-5xl mb-3">{fixture.awayTeamLogo}</div>
            <div className="font-semibold">{fixture.awayTeam}</div>
          </div>
        </div>

        {/* Match Result */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-gray-300">
              MATCH RESULT
            </span>
            <button className="group flex items-center gap-1 text-xs px-2 py-1 bg-futnut-gold/10 text-futnut-gold rounded-lg hover:bg-futnut-gold/20 transition-colors">
              <TrendingUp className="w-3 h-3" />
              <span>NAV</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "1", value: "1", odds: fixture.odds.home },
              { label: "X", value: "X", odds: fixture.odds.draw },
              { label: "2", value: "2", odds: fixture.odds.away },
            ].map((option) => (
              <motion.button
                key={option.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelection("match_result", option.value)}
                className={cn(
                  "p-4 rounded-xl transition-all group",
                  "bg-futnut-dark-light hover:bg-futnut-gray",
                  "border-2 border-transparent hover:border-futnut-gold"
                )}
              >
                <div className="text-xl font-bold mb-1 group-hover:text-futnut-gold transition-colors">
                  {option.label}
                </div>
                <div className="text-sm text-gray-400 group-hover:text-futnut-gold transition-colors">
                  {option.odds.toFixed(2)}
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Both to Score */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-gray-300">
              BOTH TO SCORE
            </span>
            <button className="group flex items-center gap-1 text-xs px-2 py-1 bg-purple-500/10 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-colors">
              <Crown className="w-3 h-3" />
              <span>BANKER</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "YES", value: "yes", odds: fixture.odds.bothYes },
              { label: "NO", value: "no", odds: fixture.odds.bothNo },
            ].map((option) => (
              <motion.button
                key={option.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelection("both_to_score", option.value)}
                className={cn(
                  "p-4 rounded-xl transition-all group",
                  "bg-futnut-dark-light hover:bg-futnut-gray",
                  "border-2 border-transparent hover:border-purple-400"
                )}
              >
                <div className="text-lg font-bold mb-1 group-hover:text-purple-400 transition-colors">
                  {option.label}
                </div>
                <div className="text-sm text-gray-400 group-hover:text-purple-400 transition-colors">
                  {option.odds.toFixed(2)}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {selectedPrediction && (
        <PredictionModal
          fixture={fixture}
          predictionType={selectedPrediction.type}
          selection={selectedPrediction.selection}
          onClose={() => setSelectedPrediction(null)}
        />
      )}
    </>
  );
}
