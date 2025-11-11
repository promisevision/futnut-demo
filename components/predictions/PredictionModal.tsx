"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, Crown, Wallet, CheckCircle, Loader2, History } from "lucide-react";
import type { Fixture } from "@/lib/mockData";
import { getOddsBySelection } from "@/lib/mockData";
import { formatNumber, generateTxHash, sleep } from "@/lib/utils";
import { useStore } from "@/lib/store";

interface Props {
  fixture: Fixture;
  predictionType: "match_result" | "both_to_score" | "over_under";
  selection: string;
  onClose: () => void;
}

type Step = "form" | "signing" | "confirming" | "success";

export default function PredictionModal({
  fixture,
  predictionType,
  selection,
  onClose,
}: Props) {
  const { wallet, addPrediction, setSelectedTab } = useStore();
  const [stake, setStake] = useState(5);
  const [isNAV, setIsNAV] = useState(false);
  const [isBanker, setIsBanker] = useState(false);
  const [step, setStep] = useState<Step>("form");
  const [txHash, setTxHash] = useState("");

  const odds = getOddsBySelection(fixture, selection, predictionType);
  const potentialReturn = stake * odds;
  const profit = potentialReturn - stake;

  const getSelectionLabel = () => {
    if (predictionType === "match_result") {
      if (selection === "1") return `${fixture.homeTeam} Win`;
      if (selection === "X") return "Draw";
      if (selection === "2") return `${fixture.awayTeam} Win`;
    } else if (predictionType === "both_to_score") {
      return selection === "yes" ? "Both Teams Score" : "Both Teams Don't Score";
    } else if (predictionType === "over_under") {
      return selection === "over25" ? "Over 2.5 Goals" : "Under 2.5 Goals";
    }
    return selection;
  };

  const handleConfirm = async () => {
    if (!wallet) return;

    // Step 1: Signing
    setStep("signing");
    await sleep(1500);

    // Step 2: Confirming
    setStep("confirming");
    const hash = generateTxHash();
    setTxHash(hash);
    await sleep(3000);

    // Step 3: Success
    const prediction = {
      id: Date.now().toString(),
      fixtureId: fixture.id,
      homeTeam: fixture.homeTeam,
      awayTeam: fixture.awayTeam,
      league: fixture.league,
      selection: getSelectionLabel(),
      predictionType,
      stake,
      odds,
      isNAV,
      isBanker,
      txHash: hash,
      status: "pending" as const,
      createdAt: new Date(),
      potentialReturn,
    };

    addPrediction(prediction);
    setStep("success");
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={(e) => {
          // Only close if clicking the backdrop, not during transaction steps
          if (step === "form" && e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-gradient-dark rounded-2xl border border-futnut-gray shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {step === "form" && (
            <>
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-futnut-gray rounded-lg transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="p-6 border-b border-futnut-gray">
                <h2 className="text-2xl font-bold mb-2">Confirm Prediction</h2>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <span>{fixture.homeTeam}</span>
                  <span>vs</span>
                  <span>{fixture.awayTeam}</span>
                </div>
              </div>

              {/* Selection Info */}
              <div className="p-6 space-y-4">
                <div className="p-4 bg-futnut-dark-light rounded-xl">
                  <div className="text-sm text-gray-400 mb-1">Your Selection</div>
                  <div className="text-xl font-bold text-futnut-gold">
                    {getSelectionLabel()}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">
                    Odds: {odds.toFixed(2)}
                  </div>
                </div>

                {/* Stake Slider */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-semibold">Stake Amount</label>
                    <span className="text-lg font-bold text-futnut-gold">
                      {stake} FUT
                    </span>
                  </div>

                  <input
                    type="range"
                    min="1"
                    max="50"
                    step="0.5"
                    value={stake}
                    onChange={(e) => setStake(parseFloat(e.target.value))}
                    className="w-full h-2 bg-futnut-gray rounded-lg appearance-none cursor-pointer accent-futnut-gold"
                  />

                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>1 FUT</span>
                    <span>50 FUT</span>
                  </div>
                </div>

                {/* Boosts */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setIsNAV(!isNAV)}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      isNAV
                        ? "bg-futnut-gold/10 border-futnut-gold"
                        : "bg-futnut-dark-light border-futnut-gray hover:border-futnut-gold/50"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <TrendingUp className={`w-4 h-4 ${isNAV ? "text-futnut-gold" : "text-gray-400"}`} />
                      <span className={`text-sm font-semibold ${isNAV ? "text-futnut-gold" : "text-gray-300"}`}>
                        NAV
                      </span>
                    </div>
                    <div className="text-xs text-gray-400">+20% bonus</div>
                  </button>

                  <button
                    onClick={() => setIsBanker(!isBanker)}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      isBanker
                        ? "bg-purple-500/10 border-purple-400"
                        : "bg-futnut-dark-light border-futnut-gray hover:border-purple-400/50"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Crown className={`w-4 h-4 ${isBanker ? "text-purple-400" : "text-gray-400"}`} />
                      <span className={`text-sm font-semibold ${isBanker ? "text-purple-400" : "text-gray-300"}`}>
                        BANKER
                      </span>
                    </div>
                    <div className="text-xs text-gray-400">+50% bonus</div>
                  </button>
                </div>

                {/* Summary */}
                <div className="p-4 bg-gradient-gold rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-futnut-dark font-semibold">
                      Potential Return
                    </span>
                    <span className="text-2xl font-bold text-futnut-dark">
                      {formatNumber(potentialReturn)} FUT
                    </span>
                  </div>
                  <div className="text-sm text-futnut-dark/70">
                    Profit: +{formatNumber(profit)} FUT
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <button onClick={onClose} className="btn-secondary flex-1">
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirm}
                    disabled={stake > (wallet?.balance.fut || 0)}
                    className="btn-primary flex-1"
                  >
                    <Wallet className="inline-block mr-2 w-4 h-4" />
                    Confirm
                  </button>
                </div>

                <p className="text-xs text-center text-gray-500">
                  ⚠️ Wallet signature will be required
                </p>
              </div>
            </>
          )}

          {step === "signing" && (
            <div className="p-12 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-24 h-24 mx-auto mb-6 bg-gradient-gold rounded-full flex items-center justify-center"
              >
                <Wallet className="w-12 h-12 text-futnut-dark" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">Sign Transaction</h3>
              <p className="text-gray-400">Check your wallet to approve...</p>
            </div>
          )}

          {step === "confirming" && (
            <div className="p-12 text-center">
              <Loader2 className="w-16 h-16 mx-auto mb-6 text-futnut-gold animate-spin" />
              <h3 className="text-2xl font-bold mb-2">Confirming on Blockchain</h3>
              <p className="text-gray-400 mb-6">
                Waiting for block confirmation...
              </p>

              <div className="space-y-2 text-sm">
                {[1, 2, 3, 4].map((block) => (
                  <motion.div
                    key={block}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: block * 0.5 }}
                    className="flex items-center gap-2 text-futnut-green"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Block {block}/4 confirmed</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 p-3 bg-futnut-dark-light rounded-lg">
                <div className="text-xs text-gray-500 mb-1">Transaction Hash</div>
                <div className="font-mono text-xs text-futnut-gold break-all">
                  {txHash}
                </div>
              </div>
            </div>
          )}

          {step === "success" && (
            <div className="p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div className="w-24 h-24 mx-auto mb-6 bg-futnut-green rounded-full flex items-center justify-center glow-gold-lg">
                  <CheckCircle className="w-16 h-16 text-futnut-dark" />
                </div>
              </motion.div>
              <h3 className="text-3xl font-bold text-futnut-gold mb-2">
                Success!
              </h3>
              <p className="text-gray-400 mb-6">
                Your prediction has been confirmed on the blockchain
              </p>

              <div className="flex gap-3">
                <button onClick={onClose} className="btn-secondary flex-1">
                  Close
                </button>
                <button
                  onClick={() => {
                    setSelectedTab("my-predictions");
                    onClose();
                  }}
                  className="btn-primary flex-1"
                >
                  <History className="inline-block mr-2 w-4 h-4" />
                  View My Bets
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
