import { create } from 'zustand';

export type Activity = {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAW' | 'DEPLOY_TOKEN' | 'FAUCET';
  description: string;
  timestamp: number;
  hash?: string;
};

interface OSState {
  fiIdScore: number;
  transactionsCount: number;
  tokensDeployed: number;
  activities: Activity[];
  addActivity: (activity: Omit<Activity, 'id' | 'timestamp'>) => void;
  incrementTransactions: () => void;
  incrementTokens: () => void;
  getScoreLabel: () => string;
}

export const useOSStore = create<OSState>((set, get) => ({
  fiIdScore: 0,
  transactionsCount: 0,
  tokensDeployed: 0,
  activities: [],
  
  addActivity: (activity) => {
    set((state) => {
      const newActivity = {
        ...activity,
        id: Math.random().toString(36).substring(7),
        timestamp: Date.now()
      };
      // Score calculation logic (simple MVP)
      const newScore = Math.min(100, state.fiIdScore + 5);
      return {
        activities: [newActivity, ...state.activities].slice(0, 50),
        fiIdScore: newScore
      };
    });
  },

  incrementTransactions: () => set((state) => ({ transactionsCount: state.transactionsCount + 1 })),
  incrementTokens: () => set((state) => ({ tokensDeployed: state.tokensDeployed + 1 })),
  
  getScoreLabel: () => {
    const score = get().fiIdScore;
    if (score < 20) return "Beginner";
    if (score < 50) return "Active User";
    if (score < 80) return "Builder";
    return "Power User";
  }
}));
