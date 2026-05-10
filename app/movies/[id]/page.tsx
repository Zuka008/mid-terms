import { movies } from "@/app/data/movies";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function MovieDetailsPage({ params }: Props) {
  const { id } = await params;

  const movieId = Number(id);

  if (isNaN(movieId)) {
    notFound();
  }

  const movie = movies.find((m) => m.id === movieId);

  if (!movie) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 flex justify-center p-6 text-white">

      <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-xl p-8 space-y-6">

        {/* TITLE */}
        <div>
          <h1 className="text-3xl font-bold text-white">
            #{movie.id} — {movie.title}
          </h1>

          <p className="text-gray-300 mt-2">
            {movie.genre} • {movie.year} •{" "}
            <span className="text-yellow-400 font-semibold">
              ⭐ {movie.rating}
            </span>
          </p>
        </div>

        {/* STATUS */}
        <div>
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${
              movie.isWatched
                ? "bg-green-500/10 text-green-300 border-green-500/20"
                : "bg-white/10 text-gray-300 border-white/10"
            }`}
          >
            {movie.isWatched ? "✔ Watched" : "⏳ Not watched"}
          </span>
        </div>

        {/* DESCRIPTION */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-1">
            Description
          </h2>
          <p className="text-gray-300 leading-relaxed">
            {movie.description}
          </p>
        </div>

        {/* WHY IT'S GOOD */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-1">
            Why it’s good
          </h2>
          <p className="text-gray-300 leading-relaxed">
            {movie.whyTop}
          </p>
        </div>

        {/* FACTS */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-2">
            Facts
          </h2>

          <ul className="space-y-2">
            {movie.facts.map((f, i) => (
              <li
                key={i}
                className="text-gray-300 bg-white/5 border border-white/10 rounded-lg px-3 py-2 backdrop-blur-sm hover:bg-white/10 transition"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}