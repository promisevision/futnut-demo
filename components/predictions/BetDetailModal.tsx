"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, TrendingUp, Crown, CheckCircle, Clock } from "lucide-react";
import type { Prediction } from "@/lib/mockData";
import { formatDate, formatNumber } from "@/lib/utils";

interface Props {
  prediction: Prediction;
  onClose: () => void;
}

export default function BetDetailModal({ prediction, onClose }: Props) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-gradient-dark rounded-2xl border border-futnut-gray shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-futnut-gray rounded-lg transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="p-6 border-b border-futnut-gray">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold">Your Bet</h2>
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
            <p className="text-sm text-gray-400">
              {prediction.homeTeam} vs {prediction.awayTeam}
            </p>
            <p className="text-xs text-gray-500">{prediction.league}</p>
          </div>

          {/* Bet Details */}
          <div className="p-6 space-y-4">
            {/* Selection */}
            <div className="p-4 bg-futnut-dark-light rounded-xl">
              <div className="text-xs text-gray-400 mb-1">Your Prediction</div>
              <div className="flex items-center gap-2">
                <div className="text-xl font-bold text-futnut-gold">
                  {prediction.selection}
                </div>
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
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-futnut-dark-light rounded-xl">
                <div className="text-xs text-gray-400 mb-1">Stake</div>
                <div className="text-xl font-bold">{formatNumber(prediction.stake)} FUT</div>
              </div>
              <div className="p-4 bg-futnut-dark-light rounded-xl">
                <div className="text-xs text-gray-400 mb-1">Odds</div>
                <div className="text-xl font-bold text-futnut-gold">
                  {prediction.odds.toFixed(2)}
                </div>
              </div>
              <div className="col-span-2 p-4 bg-futnut-dark-light rounded-xl">
                <div className="text-xs text-gray-400 mb-1">Potential Return</div>
                <div className="text-2xl font-bold text-futnut-green">
                  {formatNumber(prediction.potentialReturn)} FUT
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  Profit: +{formatNumber(prediction.potentialReturn - prediction.stake)} FUT
                </div>
              </div>
            </div>

            {/* Timestamp */}
            <div className="text-xs text-gray-400">
              Placed on {formatDate(prediction.createdAt)}
            </div>

            {/* Transaction */}
            <div className="pt-4 border-t border-futnut-gray">
              <div className="text-xs text-gray-400 mb-2">Transaction Hash</div>
              <a
                href={`https://testnet.algoexplorer.io/tx/${prediction.txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-futnut-gold hover:underline break-all"
              >
                <span className="font-mono">{prediction.txHash}</span>
                <ExternalLink className="w-4 h-4 flex-shrink-0" />
              </a>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-futnut-gray">
            <button onClick={onClose} className="btn-secondary w-full">
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
