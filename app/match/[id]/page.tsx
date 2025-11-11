"use client";

import { useStore } from "@/lib/store";
import { enhancedFixtures } from "@/lib/enhancedMockData";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState, useMemo } from "react";
import { ArrowLeft, TrendingUp, Crown, MapPin, Calendar, Users, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import PredictionModal from "@/components/predictions/PredictionModal";
import BetDetailModal from "@/components/predictions/BetDetailModal";
import { formatDate } from "@/lib/utils";
import type { Prediction } from "@/lib/mockData";

export default function MatchDetailPage() {
  const { wallet, predictions } = useStore();
  const router = useRouter();
  const params = useParams();
  const [selectedPrediction, setSelectedPrediction] = useState<{
    type: "match_result" | "both_to_score" | "over_under";
    selection: string;
  } | null>(null);
  const [viewingBet, setViewingBet] = useState<Prediction | null>(null);

  const fixture = enhancedFixtures.find((f) => f.id === params.id);

  useEffect(() => {
    if (!wallet) {
      router.push("/");
    }
  }, [wallet, router]);

  // Get bets for this fixture
  const fixtureBets = useMemo(() => {
    return predictions.filter(p => p.fixtureId === fixture?.id);
  }, [predictions, fixture?.id]);

  // Check if user has bet on a specific option
  const hasBetOn = (type: string, selection: string) => {
    return fixtureBets.find(
      bet => bet.predictionType === type &&
      (bet.selection.includes(selection) || selection === "any")
    );
  };

  if (!wallet || !fixture) return null;

  const getFormIcon = (result: "W" | "D" | "L") => {
    if (result === "W") return "🟢";
    if (result === "D") return "🟡";
    return "🔴";
  };

  const handleBetClick = (
    type: "match_result" | "both_to_score" | "over_under",
    selection: string
  ) => {
    const existingBet = hasBetOn(type, selection);
    if (existingBet) {
      setViewingBet(existingBet);
    } else {
      setSelectedPrediction({ type, selection });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to matches</span>
      </button>

      {/* Match Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card mb-6"
      >
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-futnut-gray">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{fixture.leagueLogo}</span>
            <div>
              <div className="font-semibold text-lg">{fixture.league}</div>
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
            <div className="text-xs text-gray-400">
              H2H: {fixture.headToHead.homeWins}-{fixture.headToHead.draws}-{fixture.headToHead.awayWins}
            </div>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-3 bg-gradient-dark rounded-2xl flex items-center justify-center text-4xl border border-futnut-gray">
              {fixture.awayTeamLogo}
            </div>
            <div className="font-bold text-lg mb-1">{fixture.awayTeam}</div>
            <div className="text-xs text-gray-400">
              {fixture.awayForm.position}th • {fixture.awayForm.points} pts
            </div>
            <div className="flex justify-center gap-1 mt-2">
              {fixture.awayForm.lastFive.map((result, i) => (
                <div key={i} className="w-5 h-5 text-xs flex items-center justify-center">
                  {getFormIcon(result)}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Match Preview */}
        {fixture.matchPreview && (
          <div className="mt-4 p-4 bg-futnut-dark-light rounded-xl border border-futnut-gray">
            <h3 className="text-sm font-semibold text-futnut-gold mb-2">Match Preview</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {fixture.matchPreview}
            </p>
          </div>
        )}

        {/* Active Bets Notice */}
        {fixtureBets.length > 0 && (
          <div className="mt-4 p-3 bg-futnut-green/10 border border-futnut-green/30 rounded-xl">
            <div className="flex items-center gap-2 text-futnut-green text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>You have {fixtureBets.length} active bet{fixtureBets.length > 1 ? 's' : ''} on this match</span>
            </div>
          </div>
        )}
      </motion.div>

      {/* Betting Markets - Polymarket Style */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-4"
      >
        {/* Match Result */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <span className="font-semibold flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-futnut-gold" />
              Match Winner
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: fixture.homeTeam, value: "1", odds: fixture.odds.matchResult.home },
              { label: "Draw", value: "X", odds: fixture.odds.matchResult.draw },
              { label: fixture.awayTeam, value: "2", odds: fixture.odds.matchResult.away },
            ].map((option) => {
              const bet = hasBetOn("match_result", option.value);
              return (
                <motion.button
                  key={option.value}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleBetClick("match_result", option.value)}
                  className="p-4 rounded-xl transition-all border-2 relative bg-gradient-dark hover:bg-futnut-gray border-transparent hover:border-futnut-gold"
                >
                  {bet && (
                    <div className="absolute top-2 right-2">
                      <CheckCircle2 className="w-5 h-5 text-futnut-green" />
                    </div>
                  )}
                  <div className="text-sm mb-2 truncate">{option.label}</div>
                  <div className="text-2xl font-bold text-futnut-gold">
                    {option.odds.toFixed(2)}
                  </div>
                  {bet && (
                    <div className="text-xs text-gray-400 mt-1">
                      Bet: {bet.stake} FUT
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Both Teams to Score */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <span className="font-semibold">Both Teams to Score</span>
            <button className="flex items-center gap-1 text-xs px-2 py-1 bg-purple-500/10 text-purple-400 rounded-lg">
              <Crown className="w-3 h-3" />
              <span>BANKER</span>
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "YES", value: "yes", odds: fixture.odds.bothTeamsScore.yes },
              { label: "NO", value: "no", odds: fixture.odds.bothTeamsScore.no },
            ].map((option) => {
              const bet = hasBetOn("both_to_score", option.value);
              return (
                <motion.button
                  key={option.value}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleBetClick("both_to_score", option.value)}
                  className="p-4 rounded-xl transition-all border-2 relative bg-gradient-dark hover:bg-futnut-gray border-transparent hover:border-purple-400"
                >
                  {bet && (
                    <div className="absolute top-2 right-2">
                      <CheckCircle2 className="w-5 h-5 text-futnut-green" />
                    </div>
                  )}
                  <div className="text-sm mb-2">{option.label}</div>
                  <div className="text-2xl font-bold text-purple-400">
                    {option.odds.toFixed(2)}
                  </div>
                  {bet && (
                    <div className="text-xs text-gray-400 mt-1">
                      Bet: {bet.stake} FUT
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Over/Under 2.5 */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <span className="font-semibold">Over / Under 2.5 Goals</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Over 2.5", value: "over25", odds: fixture.odds.overUnder.over25 },
              { label: "Under 2.5", value: "under25", odds: fixture.odds.overUnder.under25 },
            ].map((option) => {
              const bet = hasBetOn("over_under", option.value);
              return (
                <motion.button
                  key={option.value}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleBetClick("over_under", option.value)}
                  className="p-4 rounded-xl transition-all border-2 relative bg-gradient-dark hover:bg-futnut-gray border-transparent hover:border-futnut-gold"
                >
                  {bet && (
                    <div className="absolute top-2 right-2">
                      <CheckCircle2 className="w-5 h-5 text-futnut-green" />
                    </div>
                  )}
                  <div className="text-sm mb-2">{option.label}</div>
                  <div className="text-2xl font-bold text-futnut-gold">
                    {option.odds.toFixed(2)}
                  </div>
                  {bet && (
                    <div className="text-xs text-gray-400 mt-1">
                      Bet: {bet.stake} FUT
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Correct Score */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <span className="font-semibold">Correct Score</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {fixture.odds.correctScore.slice(0, 8).map((option) => (
              <motion.button
                key={option.score}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-gradient-dark hover:bg-futnut-gray rounded-lg transition-all border border-futnut-gray hover:border-futnut-gold"
              >
                <div className="text-xs mb-1">{option.score}</div>
                <div className="text-lg font-bold text-futnut-gold">
                  {option.odds.toFixed(1)}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Modals */}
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
              over25: fixture.odds.overUnder.over25,
              under25: fixture.odds.overUnder.under25,
            },
          }}
          predictionType={selectedPrediction.type}
          selection={selectedPrediction.selection}
          onClose={() => setSelectedPrediction(null)}
        />
      )}

      {viewingBet && (
        <BetDetailModal
          prediction={viewingBet}
          onClose={() => setViewingBet(null)}
        />
      )}
    </div>
  );
}
