import { useState, useEffect } from "react";
import { Loader2, AlertTriangle, ImageOff } from "lucide-react";
import type { PokemonDetail } from "../types/Pokemon";

interface PokemonCardProps {
  name: string;
  isSelected: boolean;
  onSelect: (name: string) => void;
}

const typeColors: Record<string, string> = {
  normal: "bg-gray-400",
  fire: "bg-orange-500",
  water: "bg-blue-500",
  electric: "bg-yellow-400",
  grass: "bg-green-500",
  ice: "bg-cyan-300",
  fighting: "bg-red-700",
  poison: "bg-purple-500",
  ground: "bg-amber-600",
  flying: "bg-indigo-300",
  psychic: "bg-pink-500",
  bug: "bg-lime-500",
  rock: "bg-yellow-700",
  ghost: "bg-purple-700",
  dragon: "bg-indigo-600",
  dark: "bg-gray-700",
  steel: "bg-gray-400",
  fairy: "bg-pink-300",
};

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

const PokemonCard = ({ name, isSelected, onSelect }: PokemonCardProps) => {
  const [detail, setDetail] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${name}`
        );
        if (!response.ok) {
          throw new Error(`Error fetching ${name}`);
        }
        const data: PokemonDetail = await response.json();
        setDetail(data);
      } catch (err) {
        console.error(`Failed to fetch details for ${name}:`, err);
        setDetail(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [name]);

  if (loading) {
    return (
      <div className="rounded-2xl bg-gray-800/50 p-4 animate-pulse h-64 flex items-center justify-center border border-gray-700/50">
        <Loader2 className="w-8 h-8 text-gray-500 animate-spin" />
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="rounded-2xl bg-gray-800/50 p-4 h-64 flex flex-col items-center justify-center border border-red-500/30 gap-2">
        <AlertTriangle className="w-8 h-8 text-red-400" />
        <p className="text-red-400 text-sm capitalize">{name}</p>
        <p className="text-gray-500 text-xs">Error al cargar</p>
      </div>
    );
  }

  const primaryType = detail.types[0]?.type.name ?? "normal";

  return (
    <div
      onClick={() => onSelect(name)}
      className={`
        relative rounded-2xl p-4 cursor-pointer
        transition-all duration-300 ease-out
        border-2 overflow-hidden
        ${
          isSelected
            ? "border-yellow-400 bg-gray-800 scale-105 shadow-lg shadow-yellow-400/20 ring-2 ring-yellow-400/30"
            : "border-gray-700/50 bg-gray-800/60 hover:border-gray-600 hover:bg-gray-800/80 hover:scale-102"
        }
      `}
    >
      <div className="flex flex-col items-center">
        <span className="absolute top-2 right-3 text-xs font-mono text-gray-500">
          #{String(detail.id).padStart(3, "0")}
        </span>

        <div className="relative w-24 h-24 mb-2">
          {detail.sprites.front_default ? (
            <img
              src={detail.sprites.front_default}
              alt={detail.name}
              className={`w-full h-full object-contain drop-shadow-lg transition-transform duration-300 ${
                isSelected ? "scale-110" : ""
              }`}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImageOff className="w-10 h-10 text-gray-600" />
            </div>
          )}
        </div>

        <h3 className="text-white font-semibold capitalize text-sm tracking-wide mb-2">
          {detail.name}
        </h3>

        <div className="flex gap-1.5 flex-wrap justify-center">
          {detail.types.map((t) => (
            <span
              key={t.slot}
              className={`${
                typeColors[t.type.name] ?? "bg-gray-500"
              } text-white text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full tracking-wider`}
            >
              {t.type.name}
            </span>
          ))}
        </div>

        {isSelected && (
          <div className="w-full mt-3 pt-3 border-t border-gray-700/60 space-y-1.5">
            {detail.stats.map((s) => {
              const percentage = Math.min((s.base_stat / 255) * 100, 100);
              const label = statLabels[s.stat.name] ?? s.stat.name;
              const color = statColors[s.stat.name] ?? "bg-gray-500";

              return (
                <div key={s.stat.name} className="flex items-center gap-2">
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
                    {s.base_stat}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PokemonCard;