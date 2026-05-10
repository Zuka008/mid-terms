import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-10">
      <div className="max-w-6xl mx-auto p-6 grid gap-8 sm:grid-cols-3">

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <p className="text-sm">Email: support@movietracker.com</p>
          <p className="text-sm">Phone: +995 555 123 456</p>
          <p className="text-sm mt-2">Tbilisi, Georgia</p>
        </div>

        {/* SITE MAP */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Site Map</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:underline">Home</Link>
            </li>
            <li>
              <Link href="/movies" className="hover:underline">Movies</Link>
            </li>
            <li>
              <Link href="/watchlist" className="hover:underline">Watchlist</Link>
            </li>
            <li>
              <Link href="/about" className="hover:underline">About</Link>
            </li>
          </ul>
        </div>

        {/* SOCIAL + MAP */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Social</h3>

          <div className="flex gap-4 mb-4">

            {/* Instagram */}
            <a href="#" className="hover:text-pink-400 transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.65 0 3 1.35 3 3v10c0 1.65-1.35 3-3 3H7c-1.65 0-3-1.35-3-3V7c0-1.65 1.35-3 3-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm5.5-.9a1.1 1.1 0 11-2.2 0 1.1 1.1 0 012.2 0z"/>
              </svg>
            </a>

            {/* Twitter */}
            <a href="#" className="hover:text-blue-400 transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 5.8c-.7.3-1.4.5-2.2.6.8-.5 1.3-1.2 1.6-2-.7.4-1.5.8-2.4.9A3.7 3.7 0 0016 4c-2 0-3.6 1.8-3.6 4 0 .3 0 .6.1.9C8.5 8.7 5.5 7 3.5 4.5c-.3.6-.5 1.2-.5 2 0 1.4.7 2.7 1.8 3.4-.6 0-1.2-.2-1.7-.5v.1c0 2 1.3 3.6 3.1 4-.3.1-.7.1-1.1.1-.2 0-.5 0-.7-.1.5 1.6 2 2.8 3.8 2.9A7.4 7.4 0 012 19c2 1.3 4.4 2 7 2 8.4 0 13-7.5 13-14v-.6c.9-.6 1.5-1.3 2-2.1z"/>
              </svg>
            </a>

            {/* YouTube */}
            <a href="#" className="hover:text-red-500 transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.6 7.2a2.8 2.8 0 00-2-2C17.8 5 12 5 12 5s-5.8 0-7.6.2a2.8 2.8 0 00-2 2A29 29 0 002 12a29 29 0 00.4 4.8 2.8 2.8 0 002 2C6.2 19 12 19 12 19s5.8 0 7.6-.2a2.8 2.8 0 002-2A29 29 0 0022 12a29 29 0 00-.4-4.8zM10 15V9l5 3-5 3z"/>
              </svg>
            </a>

          </div>

          <h3 className="text-lg font-semibold mb-2">Our Location</h3>

          <iframe
            className="w-full h-40 rounded-lg"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Rustaveli+Cinema+Tbilisi&output=embed"
          ></iframe>
        </div>

      </div>

      <div className="text-center text-xs text-gray-500 py-4 border-t border-gray-700">
        © {new Date().getFullYear()} Movie Tracker. All rights reserved.
      </div>
    </footer>
  );
}