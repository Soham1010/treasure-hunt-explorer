# Bayes Swarm 🤖

An interactive treasure hunt game for the Science Exhibition 2026. Players are challenged to find a hidden treasure on a 20×20 grid using proximity feedback and Bayesian reasoning.

## Features

- **Interactive Grid-Based Hunting**: Click cells on a 20×20 grid to guess the treasure location
- **Smart Proximity Feedback**: Get real-time feedback ranging from "🔥 Scorching hot!" to "❄️ Freezing cold!" based on distance from the treasure
- **Multiple Lives System**: Players get 3 lives to find the treasure before the game ends
- **Belief Visualization**: Real-time plots showing the distribution of guesses and proximity data
- **Scoring System**: Earn points based on how close your guesses are to the treasure
- **Persistent Leaderboard**: Track high scores with a local leaderboard that persists across sessions
- **Player Registration**: Simple registration flow before starting the game

## Getting Started

### Prerequisites

- Node.js & npm installed ([install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)) or Bun

### Installation & Development

```sh
# Clone the repository
git clone https://github.com/Soham1010/treasure-hunt-explorer.git

# Navigate to the project directory
cd treasure-hunt-explorer

# Install dependencies
bun install

# Start the development server
bun run dev
```

The app will be available at `http://localhost:8080` with hot module reloading.

## Technology Stack

- **Vite** - Fast build tool and dev server
- **React** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn-ui** - High-quality React components
- **React Router** - Client-side routing
- **TanStack React Query** - Data fetching and caching
- **Vitest** - Unit testing framework

## Project Structure

- `src/pages/` - Main application pages
- `src/components/` - Reusable React components
- `src/hooks/` - Custom React hooks (game logic in `useGame.ts`)
- `src/lib/` - Utility functions
- `src/components/ui/` - shadcn-ui component library
