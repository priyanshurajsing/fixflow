import Link from "next/link";

export default function Hero() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-16 text-center">
      <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
        Simple Bug Tracking & Client Feedback for Small Teams
      </h1>
      <p className="mt-4 text-gray-600 max-w-xl mx-auto text-base md:text-lg">
        FixFlow helps clients report issues clearly and lets developers track
        progress without messy chats or spreadsheets.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link
          href="/dashboard"
          className="bg-black text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-gray-800"
        >
          Open Dashboard
        </Link>
        <Link
          href="/about"
          className="border border-gray-300 text-gray-700 px-5 py-2.5 rounded-md text-sm font-medium hover:bg-gray-50"
        >
          Learn More
        </Link>
      </div>
    </section>
  );
}
