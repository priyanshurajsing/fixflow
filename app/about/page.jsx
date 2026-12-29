import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-3">About FixFlow</h1>
        <p className="text-gray-600 max-w-2xl mb-6">
          FixFlow is a simple client feedback and bug reporting portal built for
          small development teams. Instead of tracking issues across emails and
          chat groups, everything stays organized in one place.
        </p>
        <p className="text-gray-600 max-w-2xl">
          This frontend skeleton is part of the Week 2 deliverable for the
          TBI-GEU AI-Assisted Full Stack Web Development internship.
        </p>
      </main>

      <Footer />
    </div>
  );
}
