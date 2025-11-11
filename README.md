# Futnut v2 Demo

A modern, interactive UI/UX demo for Futnut v2 - Web3 Football Prediction dApp built on Algorand blockchain.

## Features

- ✅ **Modern UI with Tailwind CSS** - Beautiful, responsive design
- ✅ **Wallet Connection Simulation** - Interactive wallet modal (Pera, MyAlgo, WalletConnect)
- ✅ **Football Match Predictions** - NAV and Banker betting mechanisms
- ✅ **Transaction Animations** - Realistic blockchain confirmation flow
- ✅ **My Predictions** - Track active and past predictions
- ✅ **Leaderboard** - Animated rankings with prizes
- ✅ **Profile/Stats** - User dashboard and analytics
- ✅ **PWA Ready** - Install as mobile/desktop app

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Zustand** - Lightweight state management
- **Lucide React** - Modern icons

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Demo Flow

1. **Landing Page** → Click "Connect Wallet"
2. **Wallet Modal** → Select any wallet (simulated)
3. **Predictions Page** → Browse upcoming matches
4. **Create Prediction** → Select outcome, adjust stake, add NAV/Banker
5. **Transaction Flow** → Watch signing → blockchain confirmation → success
6. **My Predictions** → View all active predictions
7. **Leaderboard** → See top players
8. **Profile** → Check stats and wallet balance

## Features Demonstrated

### Wallet Integration
- ✅ Multiple wallet support (Pera, MyAlgo, WalletConnect)
- ✅ Connection simulation (2s delay)
- ✅ Balance display (FUT & ALGO)
- ✅ Wallet dropdown menu
- ✅ Disconnect functionality

### Prediction System
- ✅ Match Result predictions (1, X, 2)
- ✅ Both to Score predictions (Yes/No)
- ✅ NAV boost (+20% bonus)
- ✅ Banker boost (+50% bonus)
- ✅ Adjustable stake slider
- ✅ Real-time potential return calculation

### Transaction Experience
- ✅ 3-step animation:
  - Wallet signing prompt
  - Blockchain confirmation (4 blocks)
  - Success notification
- ✅ Transaction hash generation
- ✅ AlgoExplorer link (testnet)

### User Experience
- ✅ Smooth page transitions
- ✅ Loading states
- ✅ Empty states
- ✅ Responsive design (mobile/tablet/desktop)
- ✅ Bottom navigation (mobile)
- ✅ Persistent state (localStorage via Zustand)

## Mock Data

All data is simulated - no backend required:

- **5 Football Fixtures** - Premier League, La Liga, Bundesliga, Ligue 1
- **10 Leaderboard Users** - With ranks, points, and changes
- **3 Wallet Options** - Pera, MyAlgo, WalletConnect
- **Predictions** - Created via UI, stored in local state

## Color Palette

```css
Gold: #FFD700 (primary accent)
Dark: #0A0A0A (background)
Gray: #2A2A2A (cards)
Green: #00FF88 (success)
Red: #FF4444 (error)
Blue: #4477FF (info)
Purple: #9944FF (banker)
```

## Project Structure

```
futnut-demo/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   ├── predictions/        # Match predictions
│   ├── my-predictions/     # User's bets
│   ├── leaderboard/        # Rankings
│   └── profile/            # User stats
├── components/
│   ├── layout/             # Header, BottomNav
│   ├── wallet/             # WalletModal
│   └── predictions/        # FixtureCard, PredictionModal
├── lib/
│   ├── store.ts            # Zustand state
│   ├── mockData.ts         # Fixtures, wallets, leaderboard
│   └── utils.ts            # Helper functions
└── public/
    └── manifest.json       # PWA config
```

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Other Platforms

Build the static site:

```bash
npm run build
```

Deploy the `.next` folder to any static hosting service.

## Next Steps (Full Implementation)

- [ ] Real Algorand blockchain integration
- [ ] Smart contracts (PyTeal)
- [ ] Live match data API
- [ ] KYC integration (Sumsub)
- [ ] Fiat on-ramp (Alchemy Pay)
- [ ] Push notifications
- [ ] Offline mode (Service Worker)
- [ ] Backend API (NestJS)
- [ ] Database (PostgreSQL)

## License

Demo project for Futnut v2 proposal.

---

Built with ❤️ for demonstrating Web3 UX capabilities
