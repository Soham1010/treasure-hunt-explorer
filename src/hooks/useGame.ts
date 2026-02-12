import { useState, useCallback } from "react";

export interface Guess {
  x: number;
  y: number;
  distance: number;
  proximity: string;
}

export interface GameState {
  phase: "register" | "playing" | "finished";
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
const MAX_LIVES = 3;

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

export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    return JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveLeaderboard(entries: LeaderboardEntry[]) {
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(entries));
}

export function useGame() {
  const [state, setState] = useState<GameState>({
    phase: "register",
    playerName: "",
    lives: MAX_LIVES,
    guesses: [],
    treasureX: randomCoord(),
    treasureY: randomCoord(),
    score: 0,
  });

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(loadLeaderboard());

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
        const newGuess: Guess = { x, y, distance: dist, proximity };
        const newGuesses = [...prev.guesses, newGuess];
        const newLives = prev.lives - 1;
        const score = computeScore(dist);

        const isFinished = newLives === 0 || dist === 0;

        if (isFinished) {
          const entry: LeaderboardEntry = {
            name: prev.playerName,
            score,
            guesses: newGuesses,
            finalDistance: dist,
            timestamp: Date.now(),
          };
          const updated = [...loadLeaderboard(), entry].sort((a, b) => b.score - a.score);
          saveLeaderboard(updated);
          setLeaderboard(updated);
        }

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
      phase: "register",
      playerName: "",
      lives: MAX_LIVES,
      guesses: [],
      treasureX: randomCoord(),
      treasureY: randomCoord(),
      score: 0,
    });
  }, []);

  return { state, leaderboard, register, guess, reset, gridSize: GRID_SIZE };
}
