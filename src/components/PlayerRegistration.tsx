import { useState } from "react";

interface Props {
  onRegister: (name: string) => void;
}

const PlayerRegistration = ({ onRegister }: Props) => {
  const [name, setName] = useState("");

  return (
    <div className="flex flex-col items-center gap-6 p-8 rounded-2xl border border-primary/30 bg-card/60 backdrop-blur-md max-w-md mx-auto">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-primary font-mono">Join the Hunt</h2>
        <p className="text-muted-foreground text-sm">Enter your explorer name to begin</p>
      </div>
      <form
        className="w-full flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) onRegister(name.trim());
        }}
      >
        <input
          type="text"
          placeholder="Your explorer name…"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 font-mono"
          autoFocus
        />
        <button
          type="submit"
          disabled={!name.trim()}
          className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-bold font-mono tracking-wider hover:brightness-110 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Start Hunting 🗺️
        </button>
      </form>
    </div>
  );
};

export default PlayerRegistration;
