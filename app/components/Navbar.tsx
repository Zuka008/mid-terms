import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-6 py-4 bg-black text-white">

      <div className="font-bold text-xl">
        🎬 Movie Tracker
      </div>

      <div className="flex gap-6">

        <Link href="/" className="hover:text-gray-300">
          Home
        </Link>

        <Link href="/movies" className="hover:text-gray-300">
          Movies
        </Link>

        <Link href="/about" className="hover:text-gray-300">
          About
        </Link>

        {/* NEW */}
        <Link href="/watchlist" className="hover:text-gray-300">
          Watchlist
        </Link>

      </div>

    </nav>
  );
}