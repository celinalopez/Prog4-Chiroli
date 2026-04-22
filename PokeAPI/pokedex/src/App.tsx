import { useState, useEffect, useMemo } from "react";
import { Loader2, AlertCircle, Search, ChevronLeft, ChevronRight } from "lucide-react";
import type { PokemonListItem, PokemonListResponse } from "./types/Pokemon";
import PokemonList from "./components/PokemonList";

const ITEMS_PER_PAGE = 20;

const App = () => {
  const [allPokemons, setAllPokemons] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");
  const [offset, setOffset] = useState<number>(0);

  useEffect(() => {
    const fetchPokemons = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=151"
        );
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        const data: PokemonListResponse = await response.json();
        setAllPokemons(data.results);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Error desconocido al cargar los Pokémon";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  const handleSelect = (name: string) => {
    setSelected((prev) => (prev === name ? null : name));
  };

  const isSearching = search.trim().length > 0;

  const filteredPokemons = useMemo(
    () =>
      allPokemons.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      ),
    [allPokemons, search]
  );

  const displayedPokemons = isSearching
    ? filteredPokemons
    : allPokemons.slice(offset, offset + ITEMS_PER_PAGE);

  const totalPages = Math.ceil(allPokemons.length / ITEMS_PER_PAGE);
  const currentPage = Math.floor(offset / ITEMS_PER_PAGE) + 1;

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then((data: PokemonListResponse) => setAllPokemons(data.results))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Error desconocido")
      )
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="sticky top-0 z-10 bg-gray-900/90 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <h1 className="text-2xl font-bold tracking-tight">
              <span className="text-red-500">Poké</span>dex
            </h1>

            <div className="relative flex-1 max-w-sm w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar pokémon..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 transition-colors"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {loading && (
          <div className="flex flex-col items-center justify-center py-32 gap-3">
            <Loader2 className="w-10 h-10 text-red-500 animate-spin" />
            <p className="text-gray-400 text-sm">Cargando Pokémon...</p>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center py-32 gap-3">
            <AlertCircle className="w-10 h-10 text-red-400" />
            <p className="text-red-400 font-medium">Error al cargar los datos</p>
            <p className="text-gray-500 text-sm">{error}</p>
            <button
              onClick={handleRetry}
              className="mt-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 text-sm hover:bg-red-500/30 transition-colors"
            >
              Reintentar
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {displayedPokemons.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 gap-3">
                <Search className="w-10 h-10 text-gray-600" />
                <p className="text-gray-400">
                  No se encontraron Pokémon con "{search}"
                </p>
              </div>
            ) : (
              <PokemonList
                pokemons={displayedPokemons}
                selected={selected}
                onSelect={handleSelect}
              />
            )}

            {!isSearching && (
              <div className="flex items-center justify-center gap-4 mt-8 pb-4">
                <button
                  onClick={() => setOffset((prev) => Math.max(0, prev - ITEMS_PER_PAGE))}
                  disabled={offset === 0}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-sm text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Anterior
                </button>

                <span className="text-sm text-gray-400 font-mono">
                  {currentPage} / {totalPages}
                </span>

                <button
                  onClick={() =>
                    setOffset((prev) =>
                      prev + ITEMS_PER_PAGE < allPokemons.length
                        ? prev + ITEMS_PER_PAGE
                        : prev
                    )
                  }
                  disabled={offset + ITEMS_PER_PAGE >= allPokemons.length}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-sm text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Siguiente
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default App;