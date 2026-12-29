import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900">
          FixFlow
        </Link>

        <nav className="flex items-center gap-6 text-sm text-gray-600">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <Link href="/dashboard" className="hover:text-black">
            Dashboard
          </Link>
          <Link href="/about" className="hover:text-black">
            About
          </Link>
          <Link
            href="/login"
            className="bg-black text-white px-3 py-1.5 rounded-md hover:bg-gray-800"
          >
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
