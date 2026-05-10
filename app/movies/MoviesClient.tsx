"use client";

import { useEffect, useState } from "react";
import { Movie } from "@/app/data/movies";
import Link from "next/link";

interface Props {
  movies: Movie[];
}

export default function MoviesClient({ movies }: Props) {
  const [genre, setGenre] = useState("all");
  const [onlyWatched, setOnlyWatched] = useState(false);
  const [watchlist, setWatchlist] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("watchlist");
    setWatchlist(stored ? JSON.parse(stored) : []);

    const sync = () => {
      const updated = localStorage.getItem("watchlist");
      setWatchlist(updated ? JSON.parse(updated) : []);
    };

    window.addEventListener("watchlist-update", sync);
    return () => window.removeEventListener("watchlist-update", sync);
  }, []);

  const saveWatchlist = (updated: number[]) => {
    setWatchlist(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
    window.dispatchEvent(new Event("watchlist-update"));
  };

  const toggleWatchlist = (id: number) => {
    if (watchlist.includes(id)) {
      saveWatchlist(watchlist.filter((x) => x !== id));
    } else {
      saveWatchlist([...watchlist, id]);
    }
  };

  const filteredMovies = movies.filter((movie) => {
    const genreMatch =
      genre === "all" ||
      movie.genre.toLowerCase() === genre.toLowerCase();

    const watchedMatch = !onlyWatched || movie.isWatched;

    return genreMatch && watchedMatch;
  });

  const genres = [
    "all",
    ...Array.from(new Set(movies.map((m) => m.genre.toLowerCase())))
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">

      <h1 className="text-4xl font-bold mb-6 text-gray-900">
        🎬 Movies
      </h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8 items-center">

        {genres.map((g) => (
          <button
            key={g}
            onClick={() => setGenre(g)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition
              ${
                genre === g
                  ? "bg-black text-white scale-105"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105"
              }`}
          >
            {g === "all" ? "All" : g}
          </button>
        ))}

        <label className="flex items-center gap-2 text-sm ml-2 cursor-pointer">
          <input
            type="checkbox"
            checked={onlyWatched}
            onChange={(e) => setOnlyWatched(e.target.checked)}
          />
          Watched only
        </label>

      </div>

      {/* GRID */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {filteredMovies.map((movie) => {
          const isSaved = watchlist.includes(movie.id);

          return (
            <div
              key={movie.id}
              className="relative bg-white rounded-xl shadow overflow-hidden
                hover:shadow-xl hover:-translate-y-1 transition"
            >

              {/* IMAGE */}
              <div className="h-48 w-full">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* WATCH BUTTON */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleWatchlist(movie.id);
                }}
                className={`absolute top-3 right-3 text-xs px-3 py-1 rounded-full font-medium
                  ${
                    isSaved
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-700"
                  }`}
              >
                {isSaved ? "★ Saved" : "+ Watch"}
              </button>

              {/* CONTENT */}
              <Link href={`/movies/${movie.id}`} className="block p-4">
                <h2 className="text-lg font-bold text-gray-900">
                  {movie.title}
                </h2>

                <p className="text-sm text-gray-500">
                  {movie.genre} • {movie.year}
                </p>

                <div className="flex items-center justify-between mt-3">
                  <div className="text-yellow-500 font-semibold">
                    ⭐ {movie.rating}
                  </div>

                  <div
                    className={`text-xs px-3 py-1 rounded-full font-medium ${
                      movie.isWatched
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {movie.isWatched ? "Watched" : "Not watched"}
                  </div>
                </div>
              </Link>

            </div>
          );
        })}

      </div>
    </div>
  );
}