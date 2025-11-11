"use client";

import { useStore } from "@/lib/store";
import { mockLeaderboard } from "@/lib/mockData";
import { motion } from "framer-motion";
import { formatNumber } from "@/lib/utils";
import { Trophy, TrendingUp, TrendingDown, Medal } from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LeaderboardPage() {
  const wallet = useStore((s) => s.wallet);
  const router = useRouter();

  useEffect(() => {
    if (!wallet) {
      router.push("/");
    }
  }, [wallet, router]);

  if (!wallet) return null;

  const getRankIcon = (rank: number) => {
    if (rank === 1)
      return <Trophy className="w-8 h-8 text-yellow-400 fill-yellow-400" />;
    if (rank === 2)
      return <Medal className="w-8 h-8 text-gray-300 fill-gray-300" />;
    if (rank === 3)
      return <Medal className="w-8 h-8 text-amber-600 fill-amber-600" />;
    return null;
  };

  const getRankBg = (rank: number) => {
    if (rank === 1) return "from-yellow-500/20 to-yellow-600/5";
    if (rank === 2) return "from-gray-400/20 to-gray-500/5";
    if (rank === 3) return "from-amber-600/20 to-amber-700/5";
    return "";
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold mb-2">Leaderboard</h1>
        <p className="text-gray-400">Top players this season</p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        {["Weekly", "Monthly", "Season"].map((tab, i) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded-xl font-semibold transition-colors whitespace-nowrap ${
              i === 1
                ? "bg-gradient-gold text-futnut-dark"
                : "bg-futnut-gray text-gray-400 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {mockLeaderboard.map((user, index) => (
          <motion.div
            key={user.rank}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`relative overflow-hidden rounded-xl border transition-all hover:scale-[1.02] ${
              user.rank <= 3
                ? `bg-gradient-to-r ${getRankBg(user.rank)} border-futnut-gold/30`
                : "bg-futnut-gray border-futnut-gray hover:border-futnut-gold/20"
            }`}
          >
            <div className="p-4 flex items-center gap-4">
              {/* Rank */}
              <div className="w-16 flex items-center justify-center">
                {getRankIcon(user.rank) || (
                  <div className="text-2xl font-bold text-gray-500">
                    {user.rank}
                  </div>
                )}
              </div>

              {/* Avatar & Name */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="text-4xl">{user.avatar}</div>
                <div className="min-w-0">
                  <div className="font-bold text-lg truncate">
                    {user.username}
                  </div>
                  {user.rank <= 3 && (
                    <div className="text-xs text-futnut-gold">
                      🏆 Prize Winner
                    </div>
                  )}
                </div>
              </div>

              {/* Points & Change */}
              <div className="text-right">
                <div className="text-2xl font-bold text-futnut-gold">
                  {formatNumber(user.points, 1)}
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.05 + 0.2 }}
                  className={`text-sm font-semibold flex items-center gap-1 justify-end ${
                    user.change > 0 ? "text-futnut-green" : "text-futnut-red"
                  }`}
                >
                  {user.change > 0 ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {user.change > 0 ? "+" : ""}
                  {formatNumber(user.change, 1)}
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Your Rank */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 card bg-gradient-gold"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-futnut-dark/70 mb-1">Your Rank</div>
            <div className="text-2xl font-bold text-futnut-dark">#42</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-futnut-dark/70 mb-1">Your Points</div>
            <div className="text-2xl font-bold text-futnut-dark">
              {formatNumber(wallet?.balance.fut || 0, 1)}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
