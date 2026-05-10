import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 text-white">

      <div className="w-full max-w-3xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-lg p-8 space-y-8">

        {/* HEADER */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">
            🎬 About Movie Tracker
          </h1>

          <p className="text-zinc-400">
            Your personal space to discover, track, and organize movies you love
          </p>
        </div>

        {/* MAIN DESCRIPTION */}
        <div className="space-y-4 text-zinc-300 leading-relaxed">

          <p>
            Movie Tracker is your personal cinema companion where you can explore a curated selection of films,
            track what you’ve watched, and build your own watchlist of favorites.
          </p>

          <p>
            Discover trending movies, revisit classics, and keep everything organized in one place.
            From ratings to genres, everything is designed to help you find your next great watch faster.
          </p>

        </div>

        {/* NAVIGATION CARDS */}
        <div className="grid sm:grid-cols-3 gap-4">

          {/* HOME */}
          <Link href="/">
            <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 text-center cursor-pointer transition hover:shadow-md hover:-translate-y-1 hover:bg-zinc-700">
              <h3 className="font-semibold">🏠 Home</h3>
              <p className="text-sm text-zinc-400 mt-1">
                Discover trending and top-rated movies
              </p>
            </div>
          </Link>

          {/* MOVIES */}
          <Link href="/movies">
            <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 text-center cursor-pointer transition hover:shadow-md hover:-translate-y-1 hover:bg-zinc-700">
              <h3 className="font-semibold">🎬 Movies</h3>
              <p className="text-sm text-zinc-400 mt-1">
                Browse the full movie collection
              </p>
            </div>
          </Link>

          {/* WATCHLIST */}
          <Link href="/watchlist">
            <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 text-center cursor-pointer transition hover:shadow-md hover:-translate-y-1 hover:bg-zinc-700">
              <h3 className="font-semibold">⭐ Watchlist</h3>
              <p className="text-sm text-zinc-400 mt-1">
                Save and revisit your favorite films
              </p>
            </div>
          </Link>

        </div>

        {/* FOOTER NOTE */}
        <div className="text-center pt-4 border-t border-zinc-800">
          <p className="text-sm text-zinc-500">
            Built for a smooth browsing experience with a focus on movies you actually care about.
          </p>
        </div>

      </div>

    </div>
  );
}