import { type GameState, MAX_LIVES, calculateDistance } from "@/hooks/useGame";
import { useMemo } from "react";

const VERDICTS = {
  far: [
    "❄️ Freezing Cold! You're in the wrong zip code!",
    "🌧️ Ooo not good... your sensors might need calibration.",
    "🧊 The treasure remains a mystery to you today.",
  ],
  moderate: [
    "🌤️ Lukewarm — you were in the right neighborhood!",
    "😐 Not bad, but the treasure is elusive!",
    "🤷‍♂️ Something moderate... you tried!",
  ],
  close: [
    "🔥 So close! You could almost touch it!",
    "🧠 You are intelligent enough to make this... incredible work!",
    "🤯 You were too close! Master treasure hunter!",
  ],
  exact: [
    "🏆 ABSOLUTE PERFECTION!",
    "🐐 THE G.O.A.T. EXPLORER!",
    "💎 You found it! Legend status achieved!",
  ]
};

function getVerdict(guesses: GameState['guesses'], treasureX: number, treasureY: number) {
  if (guesses.length === 0) return VERDICTS.far[0];

  // Find minimum distance achieved
  let minDist = Infinity;
  for (const g of guesses) {
    if (g.distance < minDist) minDist = g.distance;
  }

  // Or check if game was won
  const found = minDist === 0;
  if (found) return VERDICTS.exact[Math.floor(Math.random() * VERDICTS.exact.length)];

  const ratio = minDist / (Math.sqrt(20 * 20 + 20 * 20)); // Approximate max dist

  if (ratio < 0.15) return VERDICTS.close[Math.floor(Math.random() * VERDICTS.close.length)];
  if (ratio < 0.4) return VERDICTS.moderate[Math.floor(Math.random() * VERDICTS.moderate.length)];
  return VERDICTS.far[Math.floor(Math.random() * VERDICTS.far.length)];
}

interface Props {
  state: GameState;
}

const GameStatus = ({ state }: Props) => {
  const lastGuess = state.guesses[state.guesses.length - 1];

  const verdict = useMemo(() => {
    if (state.phase !== "finished") return null;
    return getVerdict(state.guesses, state.treasureX, state.treasureY);
  }, [state.phase, state.guesses, state.treasureX, state.treasureY]);

  return (
    <div className="space-y-4 p-5 rounded-xl border border-border bg-card/60 backdrop-blur-md">
      <div className="flex items-center justify-between">
        <h3 className="font-mono font-bold text-primary text-lg">
          🤖 {state.playerName}
        </h3>
        <div className="flex gap-1">
          {Array.from({ length: MAX_LIVES }, (_, i) => (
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
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Dist: {lastGuess.distance.toFixed(2)}m</span>
            <span className="font-bold text-primary">Score: {lastGuess.score}</span>
          </div>
        </div>
      )}

      {state.phase === "finished" && (
        <div className="mt-3 p-3 rounded-lg bg-primary/10 border border-primary/30 text-center">
          <p className="text-primary font-bold font-mono">
            Game Over! Score: {state.score}
          </p>
          <p className="text-lg md:text-xl font-bold my-2 animate-in slide-in-from-bottom border-y border-border/50 py-2">
            {verdict}
          </p>
          <p className="text-xs text-muted-foreground font-mono mt-1">
            Treasure location: ({state.treasureX}, {state.treasureY})
          </p>
        </div>
      )}

      {state.guesses.length > 0 && (
        <div className="mt-2">
          <p className="text-xs text-muted-foreground font-mono mb-1">All guesses:</p>
          <ul className="space-y-1">
            {state.guesses.map((g, i) => (
              <li key={i} className="text-xs font-mono text-muted-foreground flex justify-between">
                <span>#{i + 1} ({g.x}, {g.y})</span>
                <span>{g.score} pts</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default GameStatus;
