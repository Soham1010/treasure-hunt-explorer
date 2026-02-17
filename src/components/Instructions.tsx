import { MAX_LIVES } from "@/hooks/useGame";

interface Props {
    onStart: () => void;
}

const Instructions = ({ onStart }: Props) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-2xl mx-auto p-6 md:p-12 space-y-8 text-center bg-card/40 backdrop-blur-md rounded-2xl border border-primary/20 shadow-2xl animate-in fade-in zoom-in duration-500">

            <div className="space-y-2">
                <h1 className="text-4xl md:text-5xl font-mono font-bold text-primary tracking-tight">
                    Bayes Swarm 🤖
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground font-mono">
                    Treasure Hunt Edition
                </p>
            </div>

            <div className="space-y-6 text-left bg-background/50 p-6 rounded-xl border border-border/50">
                <h2 className="text-xl font-bold font-mono text-center mb-4">📜 Mission Briefing</h2>

                <ul className="space-y-4 font-mono text-sm md:text-base">
                    <li className="flex gap-3">
                        <span className="text-2xl">🏴‍☠️</span>
                        <span>
                            <strong>The Mission:</strong> A hidden treasure is buried somewhere in the 20x20 grid. Your job is to find it!
                        </span>
                    </li>
                    <li className="flex gap-3">
                        <span className="text-2xl">🤖</span>
                        <span>
                            <strong>The Helper:</strong> You have a team of <strong>AI Robots</strong>. When you click a square, they fly to that spot and check their sensors.
                        </span>
                    </li>
                    <li className="flex gap-3">
                        <span className="text-2xl">📡</span>
                        <span>
                            <strong>The Sensor:</strong> The robots can't see the treasure directly, but they can feel the "signal strength".
                            <br />
                            <span className="text-red-400">Red/Hot</span> = Close!
                            <br />
                            <span className="text-blue-400">Blue/Cold</span> = Far away.
                        </span>
                    </li>
                    <li className="flex gap-3">
                        <span className="text-2xl">💚</span>
                        <span>
                            <strong>The Challenge:</strong> You only have <strong>{MAX_LIVES} attempts</strong> to pinpoint the exact location. Use the heatmap to guide your guesses!
                        </span>
                    </li>
                </ul>
            </div>

            <button
                onClick={onStart}
                className="group relative px-8 py-4 bg-primary text-primary-foreground font-mono font-bold text-xl rounded-xl hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-primary/25"
            >
                <span>Start Mission 🚀</span>
                <div className="absolute inset-0 rounded-xl ring-2 ring-white/20 group-hover:ring-white/40 transition-all" />
            </button>

            <p className="text-xs text-muted-foreground font-mono opacity-60">
                Science Exhibition 2026 · Powered by Bayesian Optimization
            </p>
        </div>
    );
};

export default Instructions;
