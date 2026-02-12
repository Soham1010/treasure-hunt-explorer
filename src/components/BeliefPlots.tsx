import type { Guess } from "@/hooks/useGame";

interface Props {
  guesses: Guess[];
  gridSize: number;
}

/**
 * 3 dummy belief-map plots that update after each guess.
 * Later these will be swapped with real BayesSwarm simulator output.
 */
const BeliefPlots = ({ guesses, gridSize }: Props) => {
  const plotLabels = ["Prior Belief", "Likelihood", "Posterior Belief"];

  return (
    <div className="space-y-4">
      <h3 className="font-mono font-bold text-primary text-lg">📊 Robot Belief Maps</h3>
      <p className="text-xs text-muted-foreground">
        These plots show the robot's belief about the signal source. Updated after each guess.
      </p>
      <div className="grid grid-cols-1 gap-4">
        {plotLabels.map((label, plotIdx) => (
          <div
            key={label}
            className="rounded-xl border border-border bg-card/60 backdrop-blur-md p-3 space-y-2"
          >
            <p className="text-xs font-mono text-muted-foreground font-bold">{label}</p>
            <div className="relative w-full aspect-square bg-background/50 rounded-lg overflow-hidden">
              {/* Dummy heatmap grid */}
              <svg viewBox={`0 0 ${gridSize} ${gridSize}`} className="w-full h-full">
                {Array.from({ length: gridSize * gridSize }, (_, idx) => {
                  const cx = idx % gridSize;
                  const cy = Math.floor(idx / gridSize);

                  // Generate a dummy belief value based on guesses
                  let intensity = 0.05;
                  if (guesses.length > 0) {
                    const lastGuess = guesses[Math.min(plotIdx, guesses.length - 1)];
                    const dist = Math.sqrt((cx - lastGuess.x) ** 2 + (cy - (gridSize - 1 - lastGuess.y)) ** 2);
                    const maxDist = Math.sqrt(2) * gridSize;
                    // Different falloff per plot to simulate prior/likelihood/posterior
                    const sigma = (plotIdx + 1) * 3 + (guesses.length * 0.5);
                    intensity = Math.exp(-(dist ** 2) / (2 * sigma ** 2));
                  }

                  // Map intensity to a red-blue heatmap
                  const r = Math.round(intensity * 255);
                  const b = Math.round((1 - intensity) * 80);
                  const g = Math.round(intensity * 60);

                  return (
                    <rect
                      key={idx}
                      x={cx}
                      y={cy}
                      width={1}
                      height={1}
                      fill={`rgb(${r},${g},${b})`}
                      opacity={0.85}
                    />
                  );
                })}

                {/* Mark guess positions */}
                {guesses.map((g, i) => (
                  <circle
                    key={i}
                    cx={g.x + 0.5}
                    cy={gridSize - 1 - g.y + 0.5}
                    r={0.4}
                    fill="none"
                    stroke="white"
                    strokeWidth={0.15}
                  />
                ))}
              </svg>

              {guesses.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-xs text-muted-foreground font-mono opacity-60">
                    Awaiting data…
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BeliefPlots;
