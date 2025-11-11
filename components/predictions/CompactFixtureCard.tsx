"use client";

import { useState, useMemo } from "react";
import type { EnhancedFixture } from "@/lib/enhancedMockData";
import { formatDate } from "@/lib/utils";
import { TrendingUp, Users, CheckCircle2, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import BetDetailModal from "./BetDetailModal";

interface Props {
  fixture: EnhancedFixture;
}

export default function CompactFixtureCard({ fixture }: Props) {
  const router = useRouter();
  const { predictions } = useStore();
  const [viewingBet, setViewingBet] = useState(false);

  // Check if user has bet on this fixture
  const fixtureBets = useMemo(() => {
    return predictions.filter(p => p.fixtureId === fixture.id);
  }, [predictions, fixture.id]);

  const hasBets = fixtureBets.length > 0;

  const handleCardClick = () => {
    if (hasBets && fixtureBets.length === 1) {
      // If user has exactly one bet, show bet details
      setViewingBet(true);
    } else {
      // Otherwise go to match detail page
      router.push(`/match/${fixture.id}`);
    }
  };

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.01 }}
        onClick={handleCardClick}
        className="card cursor-pointer transition-all duration-300 relative overflow-hidden hover:border-futnut-gold"
      >
        {/* Bet Indicator Badge */}
        {hasBets && (
          <div className="absolute top-4 right-4 z-10">
            <div className="flex items-center gap-1 px-3 py-1 bg-futnut-green/20 border border-futnut-green rounded-full">
              <CheckCircle2 className="w-4 h-4 text-futnut-green" />
              <span className="text-xs font-bold text-futnut-green">
                {fixtureBets.length} Active Bet{fixtureBets.length > 1 ? 's' : ''}
              </span>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">{fixture.leagueLogo}</span>
            <span className="text-sm text-gray-400">{fixture.league}</span>
          </div>
          <div className="text-xs text-gray-500">
            {formatDate(fixture.kickoffTime)}
          </div>
        </div>

        {/* Teams */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-dark rounded-lg flex items-center justify-center text-2xl border border-futnut-gray">
                {fixture.homeTeamLogo}
              </div>
              <div className="flex-1">
                <div className="font-semibold">{fixture.homeTeam}</div>
                <div className="text-xs text-gray-400">
                  {fixture.homeForm.position}th • {fixture.homeForm.points} pts
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-dark rounded-lg flex items-center justify-center text-2xl border border-futnut-gray">
                {fixture.awayTeamLogo}
              </div>
              <div className="flex-1">
                <div className="font-semibold">{fixture.awayTeam}</div>
                <div className="text-xs text-gray-400">
                  {fixture.awayForm.position}th • {fixture.awayForm.points} pts
                </div>
              </div>
            </div>
          </div>

          {/* Quick Odds Preview */}
          <div className="flex flex-col gap-2 ml-4">
            <div className="text-center px-4 py-2 rounded-lg border transition-colors bg-futnut-dark-light border-futnut-gray hover:border-futnut-gold">
              <div className="text-xs text-gray-400 mb-1">Home</div>
              <div className="text-lg font-bold text-futnut-gold">
                {fixture.odds.matchResult.home.toFixed(2)}
              </div>
            </div>
            <div className="text-center px-4 py-2 rounded-lg border transition-colors bg-futnut-dark-light border-futnut-gray hover:border-futnut-gold">
              <div className="text-xs text-gray-400 mb-1">Away</div>
              <div className="text-lg font-bold text-futnut-gold">
                {fixture.odds.matchResult.away.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Active Bets Display */}
        {hasBets && (
          <div className="mb-4 p-3 bg-futnut-dark-light border border-futnut-gray rounded-xl">
            <div className="text-xs text-gray-400 mb-2">Your Bets:</div>
            <div className="space-y-1">
              {fixtureBets.slice(0, 2).map((bet) => (
                <div key={bet.id} className="flex items-center justify-between text-sm">
                  <span className="text-futnut-gold font-semibold truncate">
                    {bet.selection}
                  </span>
                  <span className="text-gray-400 ml-2">
                    {bet.stake} FUT @ {bet.odds.toFixed(2)}
                  </span>
                </div>
              ))}
              {fixtureBets.length > 2 && (
                <div className="text-xs text-gray-400">
                  +{fixtureBets.length - 2} more...
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer Stats */}
        <div className="flex items-center justify-between pt-3 border-t border-futnut-gray">
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>{fixture.attendance?.toLocaleString()}</span>
            </div>
            <div>H2H: {fixture.headToHead.homeWins}-{fixture.headToHead.draws}-{fixture.headToHead.awayWins}</div>
          </div>
          <div className="flex items-center gap-2">
            {!hasBets && (
              <div className="flex items-center gap-1 text-xs px-2 py-1 bg-futnut-gold/10 text-futnut-gold rounded">
                <TrendingUp className="w-3 h-3" />
                <span>{Object.keys(fixture.odds).length} markets</span>
              </div>
            )}
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </motion.div>

      {/* Bet Detail Modal - only shown when single bet exists */}
      {viewingBet && fixtureBets.length === 1 && (
        <BetDetailModal
          prediction={fixtureBets[0]}
          onClose={() => setViewingBet(false)}
        />
      )}
    </>
  );
}
