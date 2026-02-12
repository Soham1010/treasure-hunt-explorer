import type { GameState } from "@/hooks/useGame";

interface Props {
  state: GameState;
}

const GameStatus = ({ state }: Props) => {
  const lastGuess = state.guesses[state.guesses.length - 1];

  return (
    <div className="space-y-4 p-5 rounded-xl border border-border bg-card/60 backdrop-blur-md">
      <div className="flex items-center justify-between">
        <h3 className="font-mono font-bold text-primary text-lg">
          🤖 {state.playerName}
        </h3>
        <div className="flex gap-1">
          {Array.from({ length: 3 }, (_, i) => (
            <span key={i} className={`text-lg ${i < state.lives ? "" : "opacity-20"}`}>
              💚
            </span>
          ))}
        </div>
      </div>

      {state.guesses.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground font-mono">
            Guess #{state.guesses.length}: ({lastGuess.x}, {lastGuess.y})
          </p>
          <p className="text-base font-bold">{lastGuess.proximity}</p>
          <p className="text-xs text-muted-foreground">
            Distance: {lastGuess.distance.toFixed(2)} units
          </p>
        </div>
      )}

      {state.phase === "finished" && (
        <div className="mt-3 p-3 rounded-lg bg-primary/10 border border-primary/30 text-center">
          <p className="text-primary font-bold font-mono">
            Game Over! Score: {state.score}
          </p>
        </div>
      )}

      {state.guesses.length > 0 && (
        <div className="mt-2">
          <p className="text-xs text-muted-foreground font-mono mb-1">All guesses:</p>
          <ul className="space-y-1">
            {state.guesses.map((g, i) => (
              <li key={i} className="text-xs font-mono text-muted-foreground">
                #{i + 1} → ({g.x}, {g.y}) — {g.distance.toFixed(1)}u
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default GameStatus;
