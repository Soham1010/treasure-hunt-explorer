import { useState } from "react";
import type { Guess } from "@/hooks/useGame";
import { getProximityKey } from "@/hooks/useGame";

interface Props {
  gridSize: number;
  guesses: Guess[];
  onCellClick: (x: number, y: number) => void;
  disabled: boolean;
}

const proximityColors: Record<string, string> = {
  exact: "bg-green-500",
  scorching: "bg-red-500",
  warm: "bg-orange-400",
  warmer: "bg-yellow-400",
  lukewarm: "bg-yellow-200",
  cold: "bg-blue-400",
  freezing: "bg-blue-700",
};

const GameGrid = ({ gridSize, guesses, onCellClick, disabled }: Props) => {
  const [hover, setHover] = useState<{ x: number; y: number } | null>(null);

  const guessMap = new Map<string, Guess>();
  guesses.forEach((g) => guessMap.set(`${g.x},${g.y}`, g));

  return (
    <div className="flex flex-col items-center gap-1">
      {/* Column labels */}
      <div className="flex ml-8">
        {Array.from({ length: gridSize }, (_, i) => (
          <div key={i} className="w-6 h-5 flex items-center justify-center text-[9px] text-muted-foreground font-mono">
            {i}
          </div>
        ))}
      </div>

      <div className="flex">
        {/* Row labels */}
        <div className="flex flex-col">
          {Array.from({ length: gridSize }, (_, j) => (
            <div key={j} className="w-8 h-6 flex items-center justify-center text-[9px] text-muted-foreground font-mono">
              {gridSize - 1 - j}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div
          className="grid gap-0"
          style={{
            gridTemplateColumns: `repeat(${gridSize}, 1.5rem)`,
            gridTemplateRows: `repeat(${gridSize}, 1.5rem)`,
          }}
        >
          {Array.from({ length: gridSize * gridSize }, (_, idx) => {
            const col = idx % gridSize;
            const row = Math.floor(idx / gridSize);
            const x = col;
            const y = gridSize - 1 - row;
            const key = `${x},${y}`;
            const guess = guessMap.get(key);
            const isHovered = hover?.x === x && hover?.y === y;
            const proxKey = guess ? getProximityKey(guess.distance) : null;

            return (
              <button
                key={key}
                disabled={disabled || guessMap.has(key)}
                onClick={() => onCellClick(x, y)}
                onMouseEnter={() => setHover({ x, y })}
                onMouseLeave={() => setHover(null)}
                className={`
                  w-6 h-6 border border-border/30 transition-all duration-150 rounded-sm text-[8px] font-mono
                  ${guess ? proximityColors[proxKey!] + " text-background font-bold" : ""}
                  ${!guess && !disabled ? "hover:bg-primary/20 hover:border-primary/50 cursor-crosshair" : ""}
                  ${disabled && !guess ? "opacity-30 cursor-not-allowed" : ""}
                  ${isHovered && !guess && !disabled ? "ring-1 ring-primary" : ""}
                `}
                title={`(${x}, ${y})`}
              >
                {guess ? (guess.distance === 0 ? "★" : "×") : ""}
              </button>
            );
          })}
        </div>
      </div>

      {hover && (
        <p className="text-xs text-muted-foreground font-mono mt-1">
          Hovering: ({hover.x}, {hover.y})
        </p>
      )}
    </div>
  );
};

export default GameGrid;
