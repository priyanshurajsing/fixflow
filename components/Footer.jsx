import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-16">
      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <p>© 2026 FixFlow. Built for TBI-GEU Internship.</p>
        <div className="flex gap-5">
          <Link href="/about" className="hover:text-black">
            About
          </Link>
          <Link href="/dashboard" className="hover:text-black">
            Dashboard
          </Link>
          <a
            href="https://github.com/priyanshurajsing/fixflow"
            target="_blank"
            rel="noreferrer"
            className="hover:text-black"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
