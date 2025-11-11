"use client";

import { useStore } from "@/lib/store";
import { Home, ListChecks, Trophy, User } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function BottomNav() {
  const { selectedTab, setSelectedTab, wallet } = useStore();

  if (!wallet) return null;

  const tabs = [
    { id: "predictions" as const, icon: Home, label: "Predictions" },
    { id: "my-predictions" as const, icon: ListChecks, label: "My Bets" },
    { id: "leaderboard" as const, icon: Trophy, label: "Leaderboard" },
    { id: "profile" as const, icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-futnut-dark-light/95 backdrop-blur-lg border-t border-futnut-gray md:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map((tab) => {
          const isActive = selectedTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={cn(
                "relative flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all",
                isActive
                  ? "text-futnut-gold"
                  : "text-gray-400 hover:text-white"
              )}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs font-medium">{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-futnut-gray rounded-xl -z-10"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
