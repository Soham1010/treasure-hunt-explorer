import type { Guess } from "@/hooks/useGame";

interface Props {
  guesses: Guess[];
  gridSize: number;
}

/**
 * 3 dummy belief-map plots that update after each guess.
 * Later these will be swapped with real BayesSwarm simulator output.
 */
const BeliefPlots = ({ guesses }: Props) => {
  return (
    <div className="space-y-4">
      <h3 className="font-mono font-bold text-primary text-lg">📊 Robot Belief Maps</h3>
      <p className="text-xs text-muted-foreground">
        These plots show the robot's belief about the signal source. Updated after each guess.
      </p>
      <div className="grid grid-cols-1 gap-4">
        {/* We only need one main plot now as the simulation generates a single map */}
        <div className="rounded-xl border border-border bg-card/60 backdrop-blur-md p-3 space-y-2">
          <p className="text-xs font-mono text-muted-foreground font-bold">Robot Belief Map (3D View)</p>
          <div className="relative w-full aspect-[4/3] bg-background/50 rounded-lg overflow-hidden flex items-center justify-center">
            {guesses.length > 0 ? (
              <img
                src={`/api/map?t=${Date.now()}`}
                alt="Robot Belief Map 3D"
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <p className="text-sm text-muted-foreground font-mono">
                  Waiting for mission start...
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card/60 backdrop-blur-md p-3 space-y-2">
          <p className="text-xs font-mono text-muted-foreground font-bold">Search Probability (Top-Down View)</p>
          <div className="relative w-full aspect-[4/3] bg-background/50 rounded-lg overflow-hidden flex items-center justify-center">
            {guesses.length > 0 ? (
              <img
                src={`/api/heatmap?t=${Date.now()}`}
                alt="Search Probability Heatmap"
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <p className="text-sm text-muted-foreground font-mono">
                  Waiting for mission start...
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeliefPlots;
