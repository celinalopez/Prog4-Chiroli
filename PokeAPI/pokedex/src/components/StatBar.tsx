import type { PokemonStat } from "../types/Pokemon";

interface StatBarProps {
  stat: PokemonStat;
}

const statLabels: Record<string, string> = {
  hp: "HP",
  attack: "ATK",
  defense: "DEF",
  "special-attack": "SpA",
  "special-defense": "SpD",
  speed: "SPD",
};

const statColors: Record<string, string> = {
  hp: "bg-red-500",
  attack: "bg-orange-500",
  defense: "bg-yellow-500",
  "special-attack": "bg-blue-500",
  "special-defense": "bg-green-500",
  speed: "bg-pink-500",
};

const StatBar = ({ stat }: StatBarProps) => {
  const percentage = Math.min((stat.base_stat / 255) * 100, 100);
  const label = statLabels[stat.stat.name] ?? stat.stat.name;
  const color = statColors[stat.stat.name] ?? "bg-gray-500";

  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-mono text-gray-400 w-7 text-right">
        {label}
      </span>
      <div className="flex-1 bg-gray-700/50 rounded-full h-1.5 overflow-hidden">
        <div
          className={`${color} h-full rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-[10px] font-mono text-gray-300 w-6 text-right">
        {stat.base_stat}
      </span>
    </div>
  );
};

export default StatBar;