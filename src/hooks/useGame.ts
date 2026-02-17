import { useState, useCallback, useEffect } from "react";

export interface Guess {
  x: number;
  y: number;
  distance: number;
  proximity: string;
  score: number;
}

export interface GameState {
  phase: "instructions" | "register" | "playing" | "finished";
  playerName: string;
  lives: number;
  guesses: Guess[];
  treasureX: number;
  treasureY: number;
  score: number;
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  guesses: Guess[];
  finalDistance: number;
  timestamp: number;
}

const GRID_SIZE = 20;
export const MAX_LIVES = 5;

function randomCoord() {
  return Math.floor(Math.random() * GRID_SIZE);
}

export function calculateDistance(x1: number, y1: number, x2: number, y2: number) {
  return Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
}

const MAX_DIST = calculateDistance(0, 0, GRID_SIZE - 1, GRID_SIZE - 1);

export function getProximityMessage(distance: number): string {
  const ratio = distance / MAX_DIST;
  if (distance === 0) return "🎯 EXACT HIT! You found the treasure!";
  if (ratio < 0.08) return "🔥 SCORCHING HOT! Almost there!";
  if (ratio < 0.15) return "🌡️ Very warm! You're super close!";
  if (ratio < 0.25) return "☀️ Getting warmer…";
  if (ratio < 0.4) return "🌤️ Lukewarm — keep searching!";
  if (ratio < 0.6) return "🌧️ Cold… try another area.";
  return "❄️ Freezing cold! Way off!";
}

export function getProximityKey(distance: number): string {
  const ratio = distance / MAX_DIST;
  if (distance === 0) return "exact";
  if (ratio < 0.08) return "scorching";
  if (ratio < 0.15) return "warm";
  if (ratio < 0.25) return "warmer";
  if (ratio < 0.4) return "lukewarm";
  if (ratio < 0.6) return "cold";
  return "freezing";
}

function computeScore(distance: number): number {
  return Math.max(0, Math.round((1 - distance / MAX_DIST) * 1000));
}

const LEADERBOARD_KEY = "bayes-swarm-leaderboard";

export async function loadLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const res = await fetch('/api/leaderboard');
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

async function saveLeaderboard(entry: LeaderboardEntry): Promise<LeaderboardEntry[] | null> {
  try {
    const res = await fetch('/api/leaderboard', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.error("Failed to save leaderboard:", err);
  }
  return null;
}

export function useGame() {
  const [state, setState] = useState<GameState>({
    phase: "instructions",
    playerName: "",
    lives: MAX_LIVES,
    guesses: [],
    treasureX: randomCoord(),
    treasureY: randomCoord(),
    score: 0,
  });

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  // Load leaderboard on mount
  useEffect(() => {
    loadLeaderboard().then(setLeaderboard);
  }, []);

  const startRegistration = useCallback(() => {
    setState(s => ({ ...s, phase: "register" }));
  }, []);

  const register = useCallback((name: string) => {
    setState((s) => ({
      ...s,
      phase: "playing",
      playerName: name,
      lives: MAX_LIVES,
      guesses: [],
      treasureX: randomCoord(),
      treasureY: randomCoord(),
      score: 0,
    }));
  }, []);

  const guess = useCallback(
    (x: number, y: number) => {
      setState((prev) => {
        if (prev.phase !== "playing" || prev.lives <= 0) return prev;

        const dist = calculateDistance(x, y, prev.treasureX, prev.treasureY);
        const proximity = getProximityMessage(dist);
        const score = computeScore(dist);
        const newGuess: Guess = { x, y, distance: dist, proximity, score };
        const newGuesses = [...prev.guesses, newGuess];
        const newLives = prev.lives - 1;


        const isFinished = newLives === 0 || dist === 0;

        if (isFinished) {
          const entry: LeaderboardEntry = {
            name: prev.playerName,
            score,
            guesses: newGuesses,
            finalDistance: dist,
            timestamp: Date.now(),
          };

          // Optimistic update for immediate feedback
          const optimisticList = [...leaderboard, entry].sort((a, b) => b.score - a.score).slice(0, 50);
          setLeaderboard(optimisticList);

          // Sync with server and update with true source of truth
          saveLeaderboard(entry).then(serverData => {
            if (serverData) setLeaderboard(serverData);
          });
        }

        // Fire and forget update to the simulation server
        fetch('/api/target', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ x, y }),
        }).catch(err => console.error("Failed to update target:", err));

        return {
          ...prev,
          guesses: newGuesses,
          lives: newLives,
          score,
          phase: isFinished ? "finished" : "playing",
        };
      });
    },
    []
  );

  const reset = useCallback(() => {
    setState({
      phase: "instructions",
      playerName: "",
      lives: MAX_LIVES,
      guesses: [],
      treasureX: randomCoord(),
      treasureY: randomCoord(),
      score: 0,
    });

    // Reset simulation backend
    fetch('/api/reset', { method: 'POST' })
      .catch(err => console.error("Failed to reset simulation:", err));
  }, []);

  return { state, leaderboard, startRegistration, register, guess, reset, gridSize: GRID_SIZE };
}
