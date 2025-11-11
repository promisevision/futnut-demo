import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Prediction } from "./mockData";
import { initialPredictions } from "./initialPredictions";

interface WalletInfo {
  address: string;
  wallet: string;
  balance: {
    fut: number;
    algo: number;
  };
}

interface StoreState {
  // Wallet
  wallet: WalletInfo | null;
  isWalletModalOpen: boolean;
  connectWallet: (wallet: WalletInfo) => void;
  disconnectWallet: () => void;
  openWalletModal: () => void;
  closeWalletModal: () => void;

  // Predictions
  predictions: Prediction[];
  addPrediction: (prediction: Prediction) => void;
  updatePrediction: (id: string, updates: Partial<Prediction>) => void;

  // UI State
  selectedTab: "predictions" | "my-predictions" | "leaderboard" | "profile";
  setSelectedTab: (tab: StoreState["selectedTab"]) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      // Wallet
      wallet: null,
      isWalletModalOpen: false,
      connectWallet: (wallet) =>
        set((state) => ({
          wallet,
          isWalletModalOpen: false,
          // Load initial predictions only if predictions are empty
          predictions: state.predictions.length === 0 ? initialPredictions : state.predictions,
        })),
      disconnectWallet: () =>
        set({ wallet: null, predictions: [] }),
      openWalletModal: () => set({ isWalletModalOpen: true }),
      closeWalletModal: () => set({ isWalletModalOpen: false }),

      // Predictions
      predictions: [],
      addPrediction: (prediction) =>
        set((state) => ({
          predictions: [prediction, ...state.predictions],
          wallet: state.wallet
            ? {
                ...state.wallet,
                balance: {
                  ...state.wallet.balance,
                  fut: state.wallet.balance.fut - prediction.stake,
                },
              }
            : null,
        })),
      updatePrediction: (id, updates) =>
        set((state) => ({
          predictions: state.predictions.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        })),

      // UI State
      selectedTab: "predictions",
      setSelectedTab: (tab) => set({ selectedTab: tab }),
    }),
    {
      name: "futnut-storage",
      partialize: (state) => ({
        wallet: state.wallet,
        predictions: state.predictions,
      }),
    }
  )
);
