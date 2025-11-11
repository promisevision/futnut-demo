export interface MatchStats {
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  corners: { home: number; away: number };
  fouls: { home: number; away: number };
  yellowCards: { home: number; away: number };
  redCards: { home: number; away: number };
}

export interface TeamForm {
  team: string;
  lastFive: ("W" | "D" | "L")[];
  position: number;
  points: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
}

export interface EnhancedFixture {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeTeamShort: string;
  awayTeamShort: string;
  homeTeamLogo: string;
  awayTeamLogo: string;
  kickoffTime: string;
  league: string;
  leagueLogo: string;
  stadium: string;
  city: string;
  referee: string;
  attendance?: number;
  weather?: { condition: string; temp: string; humidity: string };
  matchweek: number;
  broadcasters: string[];
  matchPreview?: string;
  homeForm: TeamForm;
  awayForm: TeamForm;
  headToHead: {
    totalMatches: number;
    homeWins: number;
    draws: number;
    awayWins: number;
    lastMeetings: {
      date: string;
      homeScore: number;
      awayScore: number;
      competition: string;
    }[];
  };
  odds: {
    matchResult: {
      home: number;
      draw: number;
      away: number;
    };
    bothTeamsScore: {
      yes: number;
      no: number;
    };
    overUnder: {
      over15: number;
      under15: number;
      over25: number;
      under25: number;
      over35: number;
      under35: number;
    };
    asianHandicap: {
      home: { line: string; odds: number }[];
      away: { line: string; odds: number }[];
    };
    correctScore: { score: string; odds: number }[];
    halfTime: {
      home: number;
      draw: number;
      away: number;
    };
    doubleChance: {
      homeOrDraw: number;
      homeOrAway: number;
      drawOrAway: number;
    };
  };
  injuries: {
    home: { player: string; position: string; reason: string }[];
    away: { player: string; position: string; reason: string }[];
  };
  suspensions: {
    home: string[];
    away: string[];
  };
  topScorers: {
    home: { name: string; goals: number }[];
    away: { name: string; goals: number }[];
  };
  keyPlayers: {
    home: { name: string; position: string; rating: number }[];
    away: { name: string; position: string; rating: number }[];
  };
}

export const enhancedFixtures: EnhancedFixture[] = [
  {
    id: "1",
    homeTeam: "Manchester United",
    awayTeam: "Arsenal",
    homeTeamShort: "MUN",
    awayTeamShort: "ARS",
    homeTeamLogo: "👹",
    awayTeamLogo: "🔴",
    kickoffTime: "2025-03-15T15:00:00Z",
    league: "Premier League",
    leagueLogo: "⚽",
    stadium: "Old Trafford",
    city: "Manchester",
    referee: "Michael Oliver",
    attendance: 74310,
    weather: { condition: "Partly Cloudy", temp: "12°C", humidity: "65%" },
    matchweek: 29,
    broadcasters: ["Sky Sports", "NBC Sports", "DAZN"],
    matchPreview: "Title race clash at Old Trafford! Arsenal, sitting 2nd with 64 points, travel to face 6th-placed Manchester United in a crucial Premier League encounter. The Gunners are in red-hot form with 4 wins in their last 5, while United have been inconsistent. With Arsenal chasing the title and United fighting for European spots, expect an intense battle.",
    homeForm: {
      team: "Manchester United",
      lastFive: ["W", "W", "D", "L", "W"],
      position: 6,
      points: 47,
      played: 28,
      won: 14,
      drawn: 5,
      lost: 9,
      goalsFor: 42,
      goalsAgainst: 35,
      goalDifference: 7,
    },
    awayForm: {
      team: "Arsenal",
      lastFive: ["W", "W", "W", "D", "W"],
      position: 2,
      points: 64,
      played: 28,
      won: 20,
      drawn: 4,
      lost: 4,
      goalsFor: 68,
      goalsAgainst: 28,
      goalDifference: 40,
    },
    headToHead: {
      totalMatches: 238,
      homeWins: 99,
      draws: 50,
      awayWins: 89,
      lastMeetings: [
        { date: "2024-09-22", homeScore: 3, awayScore: 1, competition: "Premier League" },
        { date: "2024-05-12", homeScore: 1, awayScore: 0, competition: "FA Cup" },
        { date: "2024-02-04", homeScore: 2, awayScore: 2, competition: "Premier League" },
        { date: "2023-09-03", homeScore: 1, awayScore: 3, competition: "Premier League" },
        { date: "2023-01-22", homeScore: 2, awayScore: 3, competition: "Premier League" },
      ],
    },
    odds: {
      matchResult: { home: 2.26, draw: 3.65, away: 3.60 },
      bothTeamsScore: { yes: 1.85, no: 2.15 },
      overUnder: {
        over15: 1.22,
        under15: 4.50,
        over25: 1.85,
        under25: 2.15,
        over35: 3.20,
        under35: 1.35,
      },
      asianHandicap: {
        home: [
          { line: "-0.5", odds: 1.95 },
          { line: "0", odds: 1.72 },
          { line: "+0.5", odds: 1.58 },
        ],
        away: [
          { line: "+0.5", odds: 1.95 },
          { line: "0", odds: 2.20 },
          { line: "-0.5", odds: 2.45 },
        ],
      },
      correctScore: [
        { score: "1-0", odds: 8.50 },
        { score: "2-0", odds: 9.00 },
        { score: "2-1", odds: 9.50 },
        { score: "1-1", odds: 7.00 },
        { score: "0-0", odds: 11.00 },
        { score: "0-1", odds: 11.00 },
        { score: "1-2", odds: 12.00 },
        { score: "0-2", odds: 15.00 },
      ],
      halfTime: { home: 2.60, draw: 2.10, away: 4.20 },
      doubleChance: { homeOrDraw: 1.40, homeOrAway: 1.53, drawOrAway: 1.80 },
    },
    injuries: {
      home: [
        { player: "Luke Shaw", position: "LB", reason: "Hamstring" },
        { player: "Lisandro Martinez", position: "CB", reason: "Foot" },
      ],
      away: [
        { player: "Gabriel Jesus", position: "ST", reason: "Knee" },
      ],
    },
    suspensions: { home: [], away: ["Thomas Partey"] },
    topScorers: {
      home: [
        { name: "Rasmus Højlund", goals: 12 },
        { name: "Bruno Fernandes", goals: 9 },
        { name: "Marcus Rashford", goals: 7 },
      ],
      away: [
        { name: "Bukayo Saka", goals: 18 },
        { name: "Gabriel Martinelli", goals: 13 },
        { name: "Kai Havertz", goals: 11 },
      ],
    },
    keyPlayers: {
      home: [
        { name: "Bruno Fernandes", position: "CAM", rating: 7.8 },
        { name: "Casemiro", position: "CDM", rating: 7.5 },
        { name: "Rasmus Højlund", position: "ST", rating: 7.3 },
      ],
      away: [
        { name: "Martin Ødegaard", position: "CAM", rating: 8.2 },
        { name: "Bukayo Saka", position: "RW", rating: 8.0 },
        { name: "William Saliba", position: "CB", rating: 7.9 },
      ],
    },
  },
  {
    id: "2",
    homeTeam: "Liverpool",
    awayTeam: "Chelsea",
    homeTeamShort: "LIV",
    awayTeamShort: "CHE",
    homeTeamLogo: "🔴",
    awayTeamLogo: "🔵",
    kickoffTime: "2025-03-15T17:30:00Z",
    league: "Premier League",
    leagueLogo: "⚽",
    stadium: "Anfield",
    city: "Liverpool",
    referee: "Anthony Taylor",
    attendance: 53394,
    weather: { condition: "Clear", temp: "15°C", humidity: "58%" },
    matchweek: 29,
    broadcasters: ["Sky Sports", "Peacock"],
    matchPreview: "Anfield showdown between two giants! League leaders Liverpool (73 points) host 4th-placed Chelsea in what promises to be a thrilling encounter. The Reds are unbeaten in their last 5 matches and have the best attack in the league with 76 goals. Chelsea have found form recently and will look to disrupt Liverpool's title charge in this high-stakes meeting.",
    homeForm: {
      team: "Liverpool",
      lastFive: ["W", "W", "W", "W", "D"],
      position: 1,
      points: 71,
      played: 28,
      won: 22,
      drawn: 5,
      lost: 1,
      goalsFor: 75,
      goalsAgainst: 24,
      goalDifference: 51,
    },
    awayForm: {
      team: "Chelsea",
      lastFive: ["W", "L", "W", "D", "W"],
      position: 5,
      points: 50,
      played: 28,
      won: 15,
      drawn: 5,
      lost: 8,
      goalsFor: 52,
      goalsAgainst: 38,
      goalDifference: 14,
    },
    headToHead: {
      totalMatches: 192,
      homeWins: 92,
      draws: 47,
      awayWins: 53,
      lastMeetings: [
        { date: "2024-08-18", homeScore: 2, awayScore: 0, competition: "Premier League" },
        { date: "2024-02-25", homeScore: 4, awayScore: 1, competition: "Carabao Cup Final" },
        { date: "2024-01-31", homeScore: 0, awayScore: 0, competition: "Premier League" },
        { date: "2023-08-13", homeScore: 1, awayScore: 1, competition: "Premier League" },
        { date: "2023-04-04", homeScore: 0, awayScore: 0, competition: "Premier League" },
      ],
    },
    odds: {
      matchResult: { home: 1.90, draw: 3.40, away: 4.20 },
      bothTeamsScore: { yes: 1.72, no: 2.30 },
      overUnder: {
        over15: 1.18,
        under15: 5.00,
        over25: 1.72,
        under25: 2.30,
        over35: 2.90,
        under35: 1.42,
      },
      asianHandicap: {
        home: [
          { line: "-1", odds: 2.15 },
          { line: "-0.5", odds: 1.85 },
          { line: "0", odds: 1.65 },
        ],
        away: [
          { line: "+1", odds: 1.78 },
          { line: "+0.5", odds: 2.05 },
          { line: "0", odds: 2.35 },
        ],
      },
      correctScore: [
        { score: "2-0", odds: 7.50 },
        { score: "2-1", odds: 8.00 },
        { score: "3-0", odds: 9.50 },
        { score: "1-0", odds: 9.00 },
        { score: "1-1", odds: 7.50 },
        { score: "0-0", odds: 13.00 },
        { score: "0-1", odds: 15.00 },
        { score: "1-2", odds: 16.00 },
      ],
      halfTime: { home: 2.20, draw: 2.00, away: 5.00 },
      doubleChance: { homeOrDraw: 1.25, homeOrAway: 1.40, drawOrAway: 2.10 },
    },
    injuries: {
      home: [
        { player: "Thiago Alcântara", position: "CM", reason: "Hip" },
      ],
      away: [
        { player: "Reece James", position: "RB", reason: "Hamstring" },
        { player: "Wesley Fofana", position: "CB", reason: "ACL" },
      ],
    },
    suspensions: { home: [], away: [] },
    topScorers: {
      home: [
        { name: "Mohamed Salah", goals: 22 },
        { name: "Darwin Núñez", goals: 14 },
        { name: "Luis Díaz", goals: 11 },
      ],
      away: [
        { name: "Cole Palmer", goals: 20 },
        { name: "Nicolas Jackson", goals: 12 },
        { name: "Raheem Sterling", goals: 8 },
      ],
    },
    keyPlayers: {
      home: [
        { name: "Mohamed Salah", position: "RW", rating: 8.5 },
        { name: "Virgil van Dijk", position: "CB", rating: 8.1 },
        { name: "Alexis Mac Allister", position: "CM", rating: 7.8 },
      ],
      away: [
        { name: "Cole Palmer", position: "CAM", rating: 8.3 },
        { name: "Moisés Caicedo", position: "CDM", rating: 7.6 },
        { name: "Enzo Fernández", position: "CM", rating: 7.5 },
      ],
    },
  },
];
