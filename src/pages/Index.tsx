import { useGame } from "@/hooks/useGame";
import PlayerRegistration from "@/components/PlayerRegistration";
import GameGrid from "@/components/GameGrid";
import GameStatus from "@/components/GameStatus";
import Leaderboard from "@/components/Leaderboard";
import BeliefPlots from "@/components/BeliefPlots";
import Instructions from "@/components/Instructions";
import { MAX_LIVES } from "@/hooks/useGame";

const Index = () => {
  const { state, leaderboard, startRegistration, register, guess, reset, gridSize } = useGame();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card/40 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold font-mono text-primary">
              Bayes Swarm 🤖
            </h1>
            <p className="text-xs text-muted-foreground font-mono">
              Treasure Hunt · Science Exhibition 2026
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground font-mono">
            <span>🎯 {gridSize}×{gridSize} Grid</span>
            <span>💚 {MAX_LIVES} Lives</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {state.phase === "instructions" && (
          <Instructions onStart={startRegistration} />
        )}

        {state.phase === "register" && (
          <div className="flex flex-col items-center gap-8 mt-12">
            <PlayerRegistration onRegister={register} />
            <div className="w-full max-w-sm">
              <Leaderboard entries={leaderboard} />
            </div>
          </div>
        )}

        {(state.phase === "playing" || state.phase === "finished") && (
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_280px] gap-8">
            {/* Left: Grid */}
            <div className="flex flex-col items-center gap-4">
              <GameGrid
                gridSize={gridSize}
                guesses={state.guesses}
                onCellClick={guess}
                disabled={state.phase === "finished"}
              />
              {state.phase === "finished" && (
                <button
                  onClick={reset}
                  className="mt-4 px-6 py-2 rounded-lg bg-primary text-primary-foreground font-mono font-bold hover:brightness-110 transition"
                >
                  Play Again 🔄
                </button>
              )}
            </div>

            {/* Center: Belief plots */}
            <div className="min-w-0">
              <BeliefPlots guesses={state.guesses} gridSize={gridSize} />
            </div>

            {/* Right: Status + Leaderboard */}
            <div className="space-y-6">
              <GameStatus state={state} />
              <Leaderboard entries={leaderboard} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
