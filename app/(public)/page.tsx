"use client";

import Image from "next/image";
import { useState } from "react";
import { movies } from "@/app/data/movies";

export default function HomePage() {
  const safeMovies = Array.isArray(movies) ? movies : [];

  const totalMovies = safeMovies.length;
  const watchedMovies = safeMovies.filter((m) => m?.isWatched).length;

  const averageRating =
    totalMovies > 0
      ? safeMovies.reduce((sum, movie) => sum + movie.rating, 0) / totalMovies
      : 0;

  const top5 = [...safeMovies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  const movieImages: Record<string, string> = {
    Inception:
      "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?auto=format&fit=crop&w=1200&q=80",
    "The Dark Knight":
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1200&q=80",
    Whiplash:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
    Interstellar:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80",
    "Fight Club":
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80",
  };

  const whatsHot = [
    {
      title: "Inception",
      img: movieImages["Inception"],
      reason: "Mind-bending concept is trending again on TikTok & edits",
    },
    {
      title: "The Dark Knight",
      img: movieImages["The Dark Knight"],
      reason: "Joker clips are viral again across social media",
    },
    {
      title: "Interstellar",
      img: movieImages["Interstellar"],
      reason: "Space & sci-fi hype is back after new NASA discoveries",
    },
    {
      title: "Whiplash",
      img: movieImages["Whiplash"],
      reason: "Motivation edits made it go viral again",
    },
    {
      title: "Fight Club",
      img: movieImages["Fight Club"],
      reason: "Philosophical quotes trending online again",
    },
  ];

  const [index, setIndex] = useState(0);

  const next = () => setIndex((p) => (p + 1) % whatsHot.length);
  const prev = () => setIndex((p) => (p - 1 + whatsHot.length) % whatsHot.length);

  const current = whatsHot[index];

  return (
    <div className="min-h-screen flex flex-col items-center bg-linear-to-b from-gray-950 via-gray-900 to-gray-950 p-6 text-gray-100">
      <div className="w-full max-w-4xl space-y-10">

        {/* PROFILE */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-lg p-6 flex flex-col sm:flex-row items-center gap-6">
          <Image
            src="https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
            alt="Profile"
            width={90}
            height={90}
            className="rounded-full object-cover"
          />

          <div className="text-center sm:text-left flex-1">
            <h2 className="text-2xl font-bold text-white">
              Your Movie Dashboard
            </h2>

            <p className="text-gray-300 mt-1">
              Track movies you’ve watched, rate them, and build your personal library.
            </p>

            <div className="flex gap-4 mt-4 justify-center sm:justify-start text-sm text-gray-300">
              <div>
                <span className="font-semibold text-white">{totalMovies}</span> movies
              </div>
              <div>
                <span className="font-semibold text-white">{watchedMovies}</span> watched
              </div>
              <div>
                ⭐ <span className="font-semibold text-white">{averageRating.toFixed(1)}</span> avg
              </div>
            </div>
          </div>
        </div>

        {/* TOP 5 */}
        <div>
          <h2 className="text-2xl font-bold mb-4 text-white">⭐ Top 5 Movies</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {top5.map((movie) => (
              <div
                key={movie.id}
                className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-md p-4 flex gap-4 hover:bg-white/10 transition"
              >
                <Image
                  src={movieImages[movie.title] || "/next.svg"}
                  alt={movie.title}
                  width={60}
                  height={90}
                  className="rounded object-cover"
                />

                <div>
                  <h3 className="font-bold text-white">{movie.title}</h3>
                  <p className="text-sm text-gray-300">
                    ⭐ {movie.rating} • {movie.genre}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    {movie.rating === 5
                      ? "Masterpiece-level film"
                      : "Highly rated movie"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: "Total Movies", value: totalMovies },
            { label: "Watched", value: watchedMovies },
            { label: "Avg Rating", value: averageRating.toFixed(1) },
          ].map((stat, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-md p-6 text-center"
            >
              <h2 className="text-sm text-gray-300">{stat.label}</h2>
              <p className="text-3xl mt-2 text-white font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* WHAT'S HOT */}
        <div>
          <h2 className="text-2xl font-bold mb-4 text-white">🔥 What’s hot</h2>

          <div className="relative flex justify-center">

            <button
              onClick={prev}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/10 border border-white/10 text-white rounded-full px-3 py-1 hover:bg-white/20 transition"
            >
              ←
            </button>

            <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-md p-4 w-[280px] sm:w-[340px] text-center">

              <Image
                src={current.img}
                alt={current.title}
                width={600}
                height={300}
                className="rounded-lg object-cover w-full h-44"
              />

              <h3 className="text-lg font-bold mt-3 text-white">
                {current.title}
              </h3>

              <p className="text-sm text-gray-300 mt-2">
                {current.reason}
              </p>

            </div>

            <button
              onClick={next}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/10 border border-white/10 text-white rounded-full px-3 py-1 hover:bg-white/20 transition"
            >
              →
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}