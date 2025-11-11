"use client";

import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { formatDate, formatNumber } from "@/lib/utils";
import { ExternalLink, TrendingUp, Crown, CheckCircle, Clock, Filter, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function MyPredictionsPage() {
  const { wallet, predictions, setSelectedTab } = useStore();
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "pending" | "won" | "lost">("all");

  useEffect(() => {
    if (!wallet) {
      router.push("/");
    }
  }, [wallet, router]);

  if (!wallet) return null;

  const filteredPredictions = filter === "all"
    ? predictions
    : predictions.filter(p => p.status === filter);

  // Calculate stats
  const totalStaked = predictions.reduce((sum, p) => sum + p.stake, 0);
  const totalPotentialReturn = predictions.reduce((sum, p) => sum + p.potentialReturn, 0);
  const pendingCount = predictions.filter(p => p.status === "pending").length;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Back Button */}
      <button
        onClick={() => setSelectedTab("predictions")}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to matches</span>
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold mb-2">My Predictions</h1>
        <p className="text-gray-400">
          Track your active and past predictions
        </p>
      </motion.div>

      {predictions.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card text-center py-12"
        >
          <div className="text-6xl mb-4">⚽</div>
          <h3 className="text-xl font-bold mb-2">No predictions yet</h3>
          <p className="text-gray-400 mb-6">
            Start making predictions to see them here
          </p>
          <button
            onClick={() => setSelectedTab("predictions")}
            className="btn-primary"
          >
            Make a Prediction
          </button>
        </motion.div>
      ) : (
        <>
          {/* Stats Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
          >
            <div className="card">
              <div className="text-xs text-gray-400 mb-1">Total Bets</div>
              <div className="text-2xl font-bold text-futnut-gold">{predictions.length}</div>
            </div>
            <div className="card">
              <div className="text-xs text-gray-400 mb-1">Pending</div>
              <div className="text-2xl font-bold text-futnut-green">{pendingCount}</div>
            </div>
            <div className="card">
              <div className="text-xs text-gray-400 mb-1">Total Staked</div>
              <div className="text-2xl font-bold">{formatNumber(totalStaked)} FUT</div>
            </div>
            <div className="card">
              <div className="text-xs text-gray-400 mb-1">Potential Win</div>
              <div className="text-2xl font-bold text-futnut-gold">{formatNumber(totalPotentialReturn)} FUT</div>
            </div>
          </motion.div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
            <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
            {["all", "pending", "won", "lost"].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status as any)}
                className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                  filter === status
                    ? "bg-gradient-gold text-futnut-dark"
                    : "bg-futnut-gray text-gray-400 hover:text-white"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
                {status !== "all" && (
                  <span className="ml-2 text-xs">
                    ({predictions.filter(p => p.status === status).length})
                  </span>
                )}
                {status === "all" && (
                  <span className="ml-2 text-xs">({predictions.length})</span>
                )}
              </button>
            ))}
          </div>

          {/* Predictions List */}
          <div className="space-y-4">
            {filteredPredictions.map((prediction, index) => (
              <motion.div
                key={prediction.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="card hover:border-futnut-gold transition-all"
              >
                {/* Header with Match Info */}
                <div className="flex items-start justify-between mb-4 pb-4 border-b border-futnut-gray">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">⚽</span>
                      <div>
                        <div className="font-bold">
                          {prediction.homeTeam} vs {prediction.awayTeam}
                        </div>
                        <div className="text-xs text-gray-400">{prediction.league}</div>
                      </div>
                    </div>
                  </div>
                  <div className={`badge ${
                    prediction.status === "pending"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : prediction.status === "won"
                      ? "bg-futnut-green/20 text-futnut-green"
                      : "bg-futnut-red/20 text-futnut-red"
                  }`}>
                    {prediction.status === "pending" && (
                      <Clock className="w-3 h-3 mr-1 inline-block" />
                    )}
                    {prediction.status === "won" && (
                      <CheckCircle className="w-3 h-3 mr-1 inline-block" />
                    )}
                    {prediction.status.toUpperCase()}
                  </div>
                </div>

                {/* Prediction Details */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-400">Your prediction:</span>
                    <span className="font-bold text-futnut-gold text-lg">{prediction.selection}</span>
                    {prediction.isNAV && (
                      <span className="badge-gold flex items-center gap-1 text-xs">
                        <TrendingUp className="w-3 h-3" />
                        NAV
                      </span>
                    )}
                    {prediction.isBanker && (
                      <span className="badge bg-purple-500/20 text-purple-400 flex items-center gap-1 text-xs">
                        <Crown className="w-3 h-3" />
                        BANKER
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-400">
                    Placed on {formatDate(prediction.createdAt)}
                  </div>
                </div>

                {/* Bet Info Grid */}
                <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-futnut-dark-light rounded-xl">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Stake</div>
                    <div className="font-semibold text-lg">
                      {formatNumber(prediction.stake)} FUT
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Odds</div>
                    <div className="font-semibold text-lg text-futnut-gold">
                      {prediction.odds.toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Potential Return</div>
                    <div className="font-semibold text-lg text-futnut-green">
                      {formatNumber(prediction.potentialReturn)} FUT
                    </div>
                  </div>
                </div>

                {/* Transaction Link */}
                <div className="pt-4 border-t border-futnut-gray">
                  <a
                    href={`https://testnet.algoexplorer.io/tx/${prediction.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-futnut-gold hover:underline"
                  >
                    <span className="text-xs text-gray-500">Transaction:</span>
                    <span className="font-mono text-xs">{prediction.txHash.slice(0, 20)}...</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredPredictions.length === 0 && (
            <div className="card text-center py-12">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2">No {filter} predictions</h3>
              <p className="text-gray-400">
                Try selecting a different filter
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
