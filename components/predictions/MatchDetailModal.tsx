"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, Users, Activity, AlertCircle, Trophy, Calendar, MapPin, User, Cloud, Droplets } from "lucide-react";
import type { EnhancedFixture } from "@/lib/enhancedMockData";
import { formatDate } from "@/lib/utils";
import { useState } from "react";

interface Props {
  fixture: EnhancedFixture;
  onClose: () => void;
  onPredict: (type: "match_result" | "both_to_score" | "over_under", selection: string) => void;
}

export default function MatchDetailModal({ fixture, onClose, onPredict }: Props) {
  const [activeTab, setActiveTab] = useState<"overview" | "stats" | "h2h" | "odds">("overview");

  const getFormIcon = (result: "W" | "D" | "L") => {
    if (result === "W") return "🟢";
    if (result === "D") return "🟡";
    return "🔴";
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-6xl bg-gradient-dark rounded-2xl border border-futnut-gray shadow-2xl my-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-futnut-gray rounded-lg transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Header */}
          <div className="p-6 border-b border-futnut-gray bg-gradient-to-r from-futnut-dark-light to-futnut-gray">
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
              <span className="text-2xl">{fixture.leagueLogo}</span>
              <span>{fixture.league}</span>
              <span>•</span>
              <span>Matchweek {fixture.matchweek}</span>
            </div>

            {/* Teams */}
            <div className="grid grid-cols-3 gap-4 items-center mb-6">
              <div className="text-center">
                <div className="text-6xl mb-3">{fixture.homeTeamLogo}</div>
                <h3 className="text-2xl font-bold">{fixture.homeTeam}</h3>
                <div className="text-sm text-gray-400 mt-1">
                  {fixture.homeForm.position}th • {fixture.homeForm.points} pts
                </div>
              </div>

              <div className="text-center">
                <div className="text-sm text-gray-400 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  {formatDate(fixture.kickoffTime)}
                </div>
                <div className="text-4xl font-bold text-futnut-gold">VS</div>
                <div className="text-sm text-gray-400 mt-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  {fixture.stadium}
                </div>
              </div>

              <div className="text-center">
                <div className="text-6xl mb-3">{fixture.awayTeamLogo}</div>
                <h3 className="text-2xl font-bold">{fixture.awayTeam}</h3>
                <div className="text-sm text-gray-400 mt-1">
                  {fixture.awayForm.position}th • {fixture.awayForm.points} pts
                </div>
              </div>
            </div>

            {/* Match Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div className="flex items-center gap-2 bg-futnut-dark p-2 rounded-lg">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-gray-400">Ref:</span>
                <span>{fixture.referee}</span>
              </div>
              <div className="flex items-center gap-2 bg-futnut-dark p-2 rounded-lg">
                <Users className="w-4 h-4 text-gray-400" />
                <span className="text-gray-400">Attendance:</span>
                <span>{fixture.attendance?.toLocaleString()}</span>
              </div>
              {fixture.weather && (
                <>
                  <div className="flex items-center gap-2 bg-futnut-dark p-2 rounded-lg">
                    <Cloud className="w-4 h-4 text-gray-400" />
                    <span>{fixture.weather.condition} • {fixture.weather.temp}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-futnut-dark p-2 rounded-lg">
                    <Droplets className="w-4 h-4 text-gray-400" />
                    <span>Humidity: {fixture.weather.humidity}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-futnut-gray">
            {[
              { id: "overview" as const, label: "Overview", icon: Activity },
              { id: "stats" as const, label: "Team Stats", icon: TrendingUp },
              { id: "h2h" as const, label: "Head to Head", icon: Trophy },
              { id: "odds" as const, label: "All Markets", icon: TrendingUp },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "text-futnut-gold border-b-2 border-futnut-gold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Form */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="card">
                    <h4 className="font-bold mb-3">{fixture.homeTeam} Form</h4>
                    <div className="flex gap-1 mb-3">
                      {fixture.homeForm.lastFive.map((result, i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold bg-futnut-dark-light"
                        >
                          {getFormIcon(result)}
                        </div>
                      ))}
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Played:</span>
                        <span>{fixture.homeForm.played}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Won:</span>
                        <span className="text-futnut-green">{fixture.homeForm.won}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Goals:</span>
                        <span>{fixture.homeForm.goalsFor} - {fixture.homeForm.goalsAgainst}</span>
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <h4 className="font-bold mb-3">{fixture.awayTeam} Form</h4>
                    <div className="flex gap-1 mb-3">
                      {fixture.awayForm.lastFive.map((result, i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold bg-futnut-dark-light"
                        >
                          {getFormIcon(result)}
                        </div>
                      ))}
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Played:</span>
                        <span>{fixture.awayForm.played}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Won:</span>
                        <span className="text-futnut-green">{fixture.awayForm.won}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Goals:</span>
                        <span>{fixture.awayForm.goalsFor} - {fixture.awayForm.goalsAgainst}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Injuries & Suspensions */}
                {(fixture.injuries.home.length > 0 || fixture.injuries.away.length > 0 ||
                  fixture.suspensions.home.length > 0 || fixture.suspensions.away.length > 0) && (
                  <div className="card bg-red-500/5 border-red-500/20">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle className="w-5 h-5 text-red-400" />
                      <h4 className="font-bold">Injuries & Suspensions</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-semibold mb-2">{fixture.homeTeam}</div>
                        {fixture.injuries.home.map((inj, i) => (
                          <div key={i} className="text-red-400 mb-1">
                            🚑 {inj.player} ({inj.position}) - {inj.reason}
                          </div>
                        ))}
                        {fixture.suspensions.home.map((player, i) => (
                          <div key={i} className="text-yellow-400 mb-1">
                            🟨 {player} - Suspended
                          </div>
                        ))}
                      </div>
                      <div>
                        <div className="font-semibold mb-2">{fixture.awayTeam}</div>
                        {fixture.injuries.away.map((inj, i) => (
                          <div key={i} className="text-red-400 mb-1">
                            🚑 {inj.player} ({inj.position}) - {inj.reason}
                          </div>
                        ))}
                        {fixture.suspensions.away.map((player, i) => (
                          <div key={i} className="text-yellow-400 mb-1">
                            🟨 {player} - Suspended
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Top Scorers */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="card">
                    <h4 className="font-bold mb-3">Top Scorers - {fixture.homeTeam}</h4>
                    {fixture.topScorers.home.map((scorer, i) => (
                      <div key={i} className="flex justify-between items-center mb-2 p-2 bg-futnut-dark-light rounded">
                        <span className="text-sm">{scorer.name}</span>
                        <span className="badge-gold">{scorer.goals} ⚽</span>
                      </div>
                    ))}
                  </div>
                  <div className="card">
                    <h4 className="font-bold mb-3">Top Scorers - {fixture.awayTeam}</h4>
                    {fixture.topScorers.away.map((scorer, i) => (
                      <div key={i} className="flex justify-between items-center mb-2 p-2 bg-futnut-dark-light rounded">
                        <span className="text-sm">{scorer.name}</span>
                        <span className="badge-gold">{scorer.goals} ⚽</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Add other tab contents here (stats, h2h, odds) */}
          </div>

          {/* Quick Bet Actions */}
          <div className="p-6 border-t border-futnut-gray bg-futnut-dark-light">
            <div className="text-sm font-semibold mb-3">Quick Bet</div>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => onPredict("match_result", "1")}
                className="p-3 bg-futnut-gray hover:bg-futnut-gold hover:text-futnut-dark rounded-xl transition-all font-semibold"
              >
                <div className="text-xs text-gray-400 mb-1">Home Win</div>
                <div className="text-lg">{fixture.odds.matchResult.home.toFixed(2)}</div>
              </button>
              <button
                onClick={() => onPredict("match_result", "X")}
                className="p-3 bg-futnut-gray hover:bg-futnut-gold hover:text-futnut-dark rounded-xl transition-all font-semibold"
              >
                <div className="text-xs text-gray-400 mb-1">Draw</div>
                <div className="text-lg">{fixture.odds.matchResult.draw.toFixed(2)}</div>
              </button>
              <button
                onClick={() => onPredict("match_result", "2")}
                className="p-3 bg-futnut-gray hover:bg-futnut-gold hover:text-futnut-dark rounded-xl transition-all font-semibold"
              >
                <div className="text-xs text-gray-400 mb-1">Away Win</div>
                <div className="text-lg">{fixture.odds.matchResult.away.toFixed(2)}</div>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
