"use client";

import { motion } from "framer-motion";
import { useStore } from "@/lib/store";
import { TrophyIcon, Wallet, Zap, Shield, Globe } from "lucide-react";
import { useEffect } from "react";

export default function Home() {
  const { wallet, openWalletModal, setSelectedTab } = useStore();

  useEffect(() => {
    if (wallet) {
      setSelectedTab("predictions");
    }
  }, [wallet, setSelectedTab]);

  if (wallet) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mb-8 inline-block"
          >
            <div className="w-24 h-24 bg-gradient-gold rounded-3xl flex items-center justify-center glow-gold-lg mx-auto">
              <TrophyIcon className="w-12 h-12 text-futnut-dark" />
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            <span className="text-gradient-gold">Futnut</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-400 mb-12"
          >
            Predict Football Matches. Earn Crypto Rewards.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <button
              onClick={openWalletModal}
              className="btn-primary text-lg px-12 py-4 glow-gold"
            >
              <Wallet className="inline-block mr-2 w-6 h-6" />
              Connect Wallet to Start
            </button>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: Zap,
                title: "Instant Rewards",
                desc: "Automated token distribution via smart contracts",
              },
              {
                icon: Shield,
                title: "Transparent",
                desc: "All predictions verified on Algorand blockchain",
              },
              {
                icon: Globe,
                title: "Global Access",
                desc: "Play from anywhere with crypto wallet",
              },
              {
                icon: TrophyIcon,
                title: "Compete",
                desc: "Weekly & monthly leaderboards with prizes",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="card glass"
              >
                <feature.icon className="w-8 h-8 text-futnut-gold mb-3 mx-auto" />
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* New to Crypto */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 text-sm text-gray-500"
          >
            New to crypto?{" "}
            <a href="#" className="text-futnut-gold hover:underline">
              Learn how to get started
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
