export interface Fixture {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeTeamLogo: string;
  awayTeamLogo: string;
  kickoffTime: string;
  league: string;
  odds: {
    home: number;
    draw: number;
    away: number;
    bothYes: number;
    bothNo: number;
    over25?: number;
    under25?: number;
  };
}

export interface Wallet {
  id: string;
  name: string;
  icon: string;
  popular?: boolean;
}

export interface LeaderboardUser {
  rank: number;
  username: string;
  avatar: string;
  points: number;
  change: number;
}

export interface Prediction {
  id: string;
  fixtureId: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  selection: string;
  predictionType: "match_result" | "both_to_score" | "over_under";
  stake: number;
  odds: number;
  isNAV: boolean;
  isBanker: boolean;
  txHash: string;
  status: "pending" | "won" | "lost";
  createdAt: Date;
  potentialReturn: number;
}

export const mockFixtures: Fixture[] = [
  {
    id: "1",
    homeTeam: "Manchester United",
    awayTeam: "Arsenal",
    homeTeamLogo: "🔴",
    awayTeamLogo: "🔴",
    kickoffTime: "2025-03-15T15:00:00Z",
    league: "Premier League",
    odds: {
      home: 2.26,
      draw: 3.65,
      away: 3.60,
      bothYes: 1.85,
      bothNo: 2.15,
    },
  },
  {
    id: "2",
    homeTeam: "Liverpool",
    awayTeam: "Chelsea",
    homeTeamLogo: "🔴",
    awayTeamLogo: "🔵",
    kickoffTime: "2025-03-15T17:30:00Z",
    league: "Premier League",
    odds: {
      home: 1.90,
      draw: 3.40,
      away: 4.20,
      bothYes: 1.72,
      bothNo: 2.30,
    },
  },
  {
    id: "3",
    homeTeam: "Barcelona",
    awayTeam: "Real Madrid",
    homeTeamLogo: "🔵",
    awayTeamLogo: "⚪",
    kickoffTime: "2025-03-16T20:00:00Z",
    league: "La Liga",
    odds: {
      home: 2.10,
      draw: 3.30,
      away: 3.50,
      bothYes: 1.65,
      bothNo: 2.40,
    },
  },
  {
    id: "4",
    homeTeam: "Bayern Munich",
    awayTeam: "Borussia Dortmund",
    homeTeamLogo: "🔴",
    awayTeamLogo: "🟡",
    kickoffTime: "2025-03-16T18:30:00Z",
    league: "Bundesliga",
    odds: {
      home: 1.75,
      draw: 3.80,
      away: 4.50,
      bothYes: 1.58,
      bothNo: 2.50,
    },
  },
  {
    id: "5",
    homeTeam: "Paris SG",
    awayTeam: "Marseille",
    homeTeamLogo: "🔵",
    awayTeamLogo: "⚪",
    kickoffTime: "2025-03-17T21:00:00Z",
    league: "Ligue 1",
    odds: {
      home: 1.50,
      draw: 4.20,
      away: 6.50,
      bothYes: 1.62,
      bothNo: 2.45,
    },
  },
];

export const mockWallets: Wallet[] = [
  {
    id: "pera",
    name: "Pera Wallet",
    icon: "🟣",
    popular: true,
  },
  {
    id: "myalgo",
    name: "MyAlgo Wallet",
    icon: "🔵",
  },
  {
    id: "walletconnect",
    name: "WalletConnect",
    icon: "🟠",
  },
];

export const mockLeaderboard: LeaderboardUser[] = [
  { rank: 1, username: "CryptoKing", avatar: "👑", points: 1245.5, change: 15.2 },
  { rank: 2, username: "FootballPro", avatar: "⚽", points: 1198.3, change: 8.7 },
  { rank: 3, username: "DiamondHands", avatar: "💎", points: 1156.8, change: 12.4 },
  { rank: 4, username: "MoonShot", avatar: "🚀", points: 1089.2, change: -3.5 },
  { rank: 5, username: "WhaleWatcher", avatar: "🐋", points: 1034.6, change: 5.8 },
  { rank: 6, username: "BullRunner", avatar: "🐂", points: 987.4, change: 2.3 },
  { rank: 7, username: "PredictorX", avatar: "🔮", points: 945.1, change: -1.2 },
  { rank: 8, username: "GoalMachine", avatar: "⚡", points: 912.8, change: 6.9 },
  { rank: 9, username: "LuckyCharm", avatar: "🍀", points: 876.5, change: 11.3 },
  { rank: 10, username: "StrategyMaster", avatar: "🎯", points: 834.2, change: -5.7 },
];

export const getFixtureById = (id: string): Fixture | undefined => {
  return mockFixtures.find((f) => f.id === id);
};

export const getOddsBySelection = (
  fixture: Fixture,
  selection: string,
  predictionType: "match_result" | "both_to_score" | "over_under"
): number => {
  if (predictionType === "match_result") {
    if (selection === "1") return fixture.odds.home;
    if (selection === "X") return fixture.odds.draw;
    if (selection === "2") return fixture.odds.away;
  } else if (predictionType === "both_to_score") {
    if (selection === "yes") return fixture.odds.bothYes;
    if (selection === "no") return fixture.odds.bothNo;
  } else if (predictionType === "over_under") {
    if (selection === "over25") return fixture.odds.over25 || 0;
    if (selection === "under25") return fixture.odds.under25 || 0;
  }
  return 0;
};
