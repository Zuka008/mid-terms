"use client";

import { useEffect, useState } from "react";
import { movies } from "@/app/data/movies";
import Link from "next/link";

export default function WatchlistPage() {
  const [watchIds, setWatchIds] = useState<number[]>([]);

  const load = () => {
    const stored = localStorage.getItem("watchlist");
    setWatchIds(stored ? JSON.parse(stored) : []);
  };

  const save = (updated: number[]) => {
    setWatchIds(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
    window.dispatchEvent(new Event("watchlist-update"));
  };

  const removeFromWatchlist = (id: number) => {
    const updated = watchIds.filter((movieId) => movieId !== id);
    save(updated);
  };

  useEffect(() => {
    load();

    const sync = () => load();

    window.addEventListener("watchlist-update", sync);

    return () => {
      window.removeEventListener("watchlist-update", sync);
    };
  }, []);

  const watchlistMovies = movies.filter((m) =>
    watchIds.includes(m.id)
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <h1 className="text-4xl font-bold mb-6">
        🎯 Watchlist
      </h1>

      {watchlistMovies.length === 0 ? (
        <div className="bg-zinc-900 p-6 rounded-xl shadow text-center border border-zinc-800">
          <p className="text-zinc-300 mb-4">
            Your watchlist is empty.
          </p>

          <Link href="/movies" className="text-blue-400 hover:underline">
            Browse movies →
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {watchlistMovies.map((movie) => (
            <div
              key={movie.id}
              className="bg-zinc-900 border border-zinc-800 rounded-xl shadow p-5 hover:border-zinc-700 transition relative"
            >

              {/* TITLE */}
              <Link href={`/movies/${movie.id}`}>
                <h2 className="font-bold text-lg text-white hover:text-blue-400 transition">
                  {movie.title}
                </h2>

                {/* META */}
                <p className="text-sm text-zinc-400 mt-1">
                  {movie.genre} • {movie.year}
                </p>

                {/* RATING */}
                <p className="text-yellow-400 font-semibold mt-3">
                  ⭐ {movie.rating}
                </p>
              </Link>

              {/* REMOVE BUTTON */}
              <button
                onClick={() => removeFromWatchlist(movie.id)}
                className="absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full
                           bg-red-500/20 text-red-400 hover:bg-red-500/30 hover:scale-105
                           transition"
              >
                Remove
              </button>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}