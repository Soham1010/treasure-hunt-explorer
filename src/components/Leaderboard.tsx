import type { LeaderboardEntry } from "@/hooks/useGame";

interface Props {
  entries: LeaderboardEntry[];
}

const medals = ["🥇", "🥈", "🥉"];

const Leaderboard = ({ entries }: Props) => {
  return (
    <div className="p-5 rounded-xl border border-border bg-card/60 backdrop-blur-md">
      <h3 className="font-mono font-bold text-primary text-lg mb-3">🏆 Leaderboard</h3>
      {entries.length === 0 ? (
        <p className="text-sm text-muted-foreground">No explorers yet. Be the first! 🚀</p>
      ) : (
        <ul className="space-y-2 max-h-64 overflow-y-auto">
          {entries.slice(0, 20).map((e, i) => (
            <li
              key={`${e.name}-${e.timestamp}`}
              className={`flex items-center justify-between text-sm font-mono p-2 rounded-lg ${
                i < 3 ? "bg-primary/10 border border-primary/20" : ""
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="w-6 text-center">{i < 3 ? medals[i] : `#${i + 1}`}</span>
                <span className="text-foreground truncate max-w-[120px]">{e.name}</span>
              </span>
              <span className="text-primary font-bold">{e.score}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Leaderboard;
