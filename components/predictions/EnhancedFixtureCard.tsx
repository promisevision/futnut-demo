"use client";

import { useState } from "react";
import type { EnhancedFixture } from "@/lib/enhancedMockData";
import { formatDate } from "@/lib/utils";
import { Calendar, MapPin, Users, TrendingUp, Crown, Info, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PredictionModal from "./PredictionModal";
import MatchDetailModal from "./MatchDetailModal";
import { cn } from "@/lib/utils";

interface Props {
  fixture: EnhancedFixture;
}

export default function EnhancedFixtureCard({ fixture }: Props) {
  const [selectedPrediction, setSelectedPrediction] = useState<{
    type: "match_result" | "both_to_score" | "over_under";
    selection: string;
  } | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showMoreMarkets, setShowMoreMarkets] = useState(false);

  const getFormIcon = (result: "W" | "D" | "L") => {
    if (result === "W") return "🟢";
    if (result === "D") return "🟡";
    return "🔴";
  };

  const handlePredictFromDetail = (
    type: "match_result" | "both_to_score" | "over_under",
    selection: string
  ) => {
    setShowDetails(false);
    setSelectedPrediction({ type, selection });
  };

  return (
    <>
      <div className="card hover:shadow-gold-lg transition-all duration-300 overflow-hidden">
        {/* Header with League & Stadium */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-futnut-gray">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{fixture.leagueLogo}</span>
            <div>
              <div className="font-semibold">{fixture.league}</div>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <MapPin className="w-3 h-3" />
                <span>{fixture.stadium}, {fixture.city}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-sm text-gray-400">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(fixture.kickoffTime)}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
              <Users className="w-3 h-3" />
              <span>{fixture.attendance?.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Teams */}
        <div className="grid grid-cols-3 gap-4 items-center mb-6">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-3 bg-gradient-dark rounded-2xl flex items-center justify-center text-4xl border border-futnut-gray">
              {fixture.homeTeamLogo}
            </div>
            <div className="font-bold text-lg mb-1">{fixture.homeTeam}</div>
            <div className="text-xs text-gray-400">
              {fixture.homeForm.position}th • {fixture.homeForm.points} pts
            </div>
            {/* Form */}
            <div className="flex justify-center gap-1 mt-2">
              {fixture.homeForm.lastFive.map((result, i) => (
                <div key={i} className="w-5 h-5 text-xs flex items-center justify-center">
                  {getFormIcon(result)}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <div className="text-4xl font-bold text-futnut-gold mb-2">VS</div>
            <button
              onClick={() => setShowDetails(true)}
              className="text-xs px-3 py-1 bg-futnut-dark-light hover:bg-futnut-gray rounded-full transition-colors flex items-center gap-1 mx-auto"
            >
              <Info className="w-3 h-3" />
              Match Info
            </button>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-3 bg-gradient-dark rounded-2xl flex items-center justify-center text-4xl border border-futnut-gray">
              {fixture.awayTeamLogo}
            </div>
            <div className="font-bold text-lg mb-1">{fixture.awayTeam}</div>
            <div className="text-xs text-gray-400">
              {fixture.awayForm.position}th • {fixture.awayForm.points} pts
            </div>
            {/* Form */}
            <div className="flex justify-center gap-1 mt-2">
              {fixture.awayForm.lastFive.map((result, i) => (
                <div key={i} className="w-5 h-5 text-xs flex items-center justify-center">
                  {getFormIcon(result)}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2 mb-6 text-xs">
          <div className="text-center p-2 bg-futnut-dark-light rounded">
            <div className="text-gray-400">Goals</div>
            <div className="font-bold">{fixture.homeForm.goalsFor}</div>
          </div>
          <div className="text-center p-2 bg-futnut-dark-light rounded">
            <div className="text-gray-400">H2H</div>
            <div className="font-bold text-futnut-gold">{fixture.headToHead.homeWins}-{fixture.headToHead.draws}-{fixture.headToHead.awayWins}</div>
          </div>
          <div className="text-center p-2 bg-futnut-dark-light rounded">
            <div className="text-gray-400">Goals</div>
            <div className="font-bold">{fixture.awayForm.goalsFor}</div>
          </div>
        </div>

        {/* Main Markets */}
        <div className="space-y-4">
          {/* Match Result */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-300 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-futnut-gold" />
                MATCH RESULT
              </span>
              <button className="group flex items-center gap-1 text-xs px-2 py-1 bg-futnut-gold/10 text-futnut-gold rounded-lg hover:bg-futnut-gold/20 transition-colors">
                <TrendingUp className="w-3 h-3" />
                <span>NAV</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: fixture.homeTeamShort, value: "1", odds: fixture.odds.matchResult.home },
                { label: "Draw", value: "X", odds: fixture.odds.matchResult.draw },
                { label: fixture.awayTeamShort, value: "2", odds: fixture.odds.matchResult.away },
              ].map((option) => (
                <motion.button
                  key={option.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedPrediction({ type: "match_result", selection: option.value })}
                  className={cn(
                    "p-4 rounded-xl transition-all group relative overflow-hidden",
                    "bg-gradient-dark hover:bg-futnut-gray",
                    "border-2 border-transparent hover:border-futnut-gold"
                  )}
                >
                  <div className="relative z-10">
                    <div className="text-sm font-bold mb-1 group-hover:text-futnut-gold transition-colors">
                      {option.label}
                    </div>
                    <div className="text-lg font-bold text-futnut-gold">
                      {option.odds.toFixed(2)}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Both Teams to Score */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-300">
                BOTH TEAMS TO SCORE
              </span>
              <button className="group flex items-center gap-1 text-xs px-2 py-1 bg-purple-500/10 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-colors">
                <Crown className="w-3 h-3" />
                <span>BANKER</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "YES", value: "yes", odds: fixture.odds.bothTeamsScore.yes },
                { label: "NO", value: "no", odds: fixture.odds.bothTeamsScore.no },
              ].map((option) => (
                <motion.button
                  key={option.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedPrediction({ type: "both_to_score", selection: option.value })}
                  className={cn(
                    "p-4 rounded-xl transition-all group",
                    "bg-gradient-dark hover:bg-futnut-gray",
                    "border-2 border-transparent hover:border-purple-400"
                  )}
                >
                  <div className="text-sm font-bold mb-1 group-hover:text-purple-400 transition-colors">
                    {option.label}
                  </div>
                  <div className="text-lg font-bold text-purple-400">
                    {option.odds.toFixed(2)}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* More Markets Toggle */}
          <button
            onClick={() => setShowMoreMarkets(!showMoreMarkets)}
            className="w-full flex items-center justify-center gap-2 py-3 text-sm text-gray-400 hover:text-futnut-gold transition-colors"
          >
            <span>{showMoreMarkets ? "Less Markets" : "More Markets (O/U, Handicap, etc)"}</span>
            {showMoreMarkets ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {/* Additional Markets */}
          <AnimatePresence>
            {showMoreMarkets && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="space-y-4 overflow-hidden"
              >
                {/* Over/Under 2.5 */}
                <div>
                  <div className="text-sm font-semibold text-gray-300 mb-3">OVER / UNDER 2.5 GOALS</div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedPrediction({ type: "over_under", selection: "over25" })}
                      className="p-3 bg-gradient-dark hover:bg-futnut-gray rounded-xl transition-all border-2 border-transparent hover:border-futnut-gold"
                    >
                      <div className="text-sm mb-1">Over 2.5</div>
                      <div className="text-lg font-bold text-futnut-gold">
                        {fixture.odds.overUnder.over25.toFixed(2)}
                      </div>
                    </button>
                    <button
                      onClick={() => setSelectedPrediction({ type: "over_under", selection: "under25" })}
                      className="p-3 bg-gradient-dark hover:bg-futnut-gray rounded-xl transition-all border-2 border-transparent hover:border-futnut-gold"
                    >
                      <div className="text-sm mb-1">Under 2.5</div>
                      <div className="text-lg font-bold text-futnut-gold">
                        {fixture.odds.overUnder.under25.toFixed(2)}
                      </div>
                    </button>
                  </div>
                </div>

                {/* Asian Handicap */}
                <div>
                  <div className="text-sm font-semibold text-gray-300 mb-3">ASIAN HANDICAP</div>
                  <div className="grid grid-cols-2 gap-2">
                    {fixture.odds.asianHandicap.home.slice(0, 2).map((h) => (
                      <button
                        key={h.line}
                        className="p-3 bg-gradient-dark hover:bg-futnut-gray rounded-xl transition-all border-2 border-transparent hover:border-futnut-gold text-left"
                      >
                        <div className="text-xs text-gray-400">{fixture.homeTeamShort} {h.line}</div>
                        <div className="text-lg font-bold text-futnut-gold">{h.odds.toFixed(2)}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {selectedPrediction && (
        <PredictionModal
          fixture={{
            id: fixture.id,
            homeTeam: fixture.homeTeam,
            awayTeam: fixture.awayTeam,
            homeTeamLogo: fixture.homeTeamLogo,
            awayTeamLogo: fixture.awayTeamLogo,
            kickoffTime: fixture.kickoffTime,
            league: fixture.league,
            odds: {
              home: fixture.odds.matchResult.home,
              draw: fixture.odds.matchResult.draw,
              away: fixture.odds.matchResult.away,
              bothYes: fixture.odds.bothTeamsScore.yes,
              bothNo: fixture.odds.bothTeamsScore.no,
            },
          }}
          predictionType={selectedPrediction.type}
          selection={selectedPrediction.selection}
          onClose={() => setSelectedPrediction(null)}
        />
      )}

      {showDetails && (
        <MatchDetailModal
          fixture={fixture}
          onClose={() => setShowDetails(false)}
          onPredict={handlePredictFromDetail}
        />
      )}
    </>
  );
}
