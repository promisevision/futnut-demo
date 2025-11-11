"use client";

import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { formatNumber, formatAddress } from "@/lib/utils";
import {
  Wallet,
  TrendingUp,
  Trophy,
  Target,
  Calendar,
  Award,
} from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { wallet, predictions } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (!wallet) {
      router.push("/");
    }
  }, [wallet, router]);

  if (!wallet) return null;

  const totalPredictions = predictions.length;
  const wonPredictions = predictions.filter((p) => p.status === "won").length;
  const winRate =
    totalPredictions > 0 ? (wonPredictions / totalPredictions) * 100 : 0;
  const totalStaked = predictions.reduce((sum, p) => sum + p.stake, 0);
  const totalReturn = predictions
    .filter((p) => p.status === "won")
    .reduce((sum, p) => sum + p.potentialReturn, 0);

  const stats = [
    {
      icon: Target,
      label: "Total Predictions",
      value: totalPredictions,
      color: "text-blue-400",
    },
    {
      icon: Trophy,
      label: "Win Rate",
      value: `${formatNumber(winRate, 0)}%`,
      color: "text-futnut-gold",
    },
    {
      icon: TrendingUp,
      label: "Total Staked",
      value: `${formatNumber(totalStaked)} FUT`,
      color: "text-purple-400",
    },
    {
      icon: Award,
      label: "Total Profit",
      value: `${formatNumber(totalReturn - totalStaked, 1)} FUT`,
      color: "text-futnut-green",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold mb-2">Profile</h1>
        <p className="text-gray-400">Your stats and wallet information</p>
      </motion.div>

      {/* Wallet Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card bg-gradient-gold mb-6"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-futnut-dark rounded-full flex items-center justify-center">
            <Wallet className="w-8 h-8 text-futnut-gold" />
          </div>
          <div className="flex-1">
            <div className="text-sm text-futnut-dark/70 mb-1">
              Connected Wallet
            </div>
            <div className="font-mono text-lg font-bold text-futnut-dark">
              {formatAddress(wallet.address)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-futnut-dark rounded-xl">
            <div className="text-xs text-gray-400 mb-1">FUT Balance</div>
            <div className="text-2xl font-bold text-futnut-gold">
              {formatNumber(wallet.balance.fut)}
            </div>
          </div>
          <div className="p-4 bg-futnut-dark rounded-xl">
            <div className="text-xs text-gray-400 mb-1">ALGO Balance</div>
            <div className="text-2xl font-bold text-blue-400">
              {formatNumber(wallet.balance.algo)}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="card"
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl bg-futnut-dark-light flex items-center justify-center ${stat.color}`}
              >
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-400 mb-1">{stat.label}</div>
                <div className="text-2xl font-bold">{stat.value}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card"
      >
        <div className="flex items-center gap-3 mb-6">
          <Calendar className="w-6 h-6 text-futnut-gold" />
          <h2 className="text-xl font-bold">Recent Activity</h2>
        </div>

        {predictions.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <p>No activity yet</p>
            <p className="text-sm mt-2">Start making predictions!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {predictions.slice(0, 5).map((prediction, index) => (
              <motion.div
                key={prediction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="flex items-center justify-between p-3 bg-futnut-dark-light rounded-lg"
              >
                <div className="flex-1">
                  <div className="font-semibold text-sm">
                    {prediction.selection}
                  </div>
                  <div className="text-xs text-gray-400">
                    {new Date(prediction.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-futnut-gold">
                    {formatNumber(prediction.stake)} FUT
                  </div>
                  <div
                    className={`text-xs ${
                      prediction.status === "won"
                        ? "text-futnut-green"
                        : prediction.status === "lost"
                        ? "text-futnut-red"
                        : "text-gray-400"
                    }`}
                  >
                    {prediction.status}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Performance Chart Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="card mt-6"
      >
        <h2 className="text-xl font-bold mb-6">Performance Overview</h2>
        <div className="h-48 bg-futnut-dark-light rounded-xl flex items-center justify-center">
          <div className="text-center text-gray-500">
            <TrendingUp className="w-12 h-12 mx-auto mb-2" />
            <p className="text-sm">Chart coming soon</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
