import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />

      <main className="flex-1">
        <Hero />

        <section className="max-w-5xl mx-auto px-4 py-10">
          <h2 className="text-2xl font-semibold mb-6">Recent Reports</h2>

          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
            <Card
              status="Open"
              title="Login button misaligned on mobile"
              description="On smaller screens the submit button shifts slightly to the right edge."
            />
            <Card
              status="In Progress"
              title="Dashboard chart loading slow"
              description="Takes around 3-4 seconds before showing the weekly summary counts."
            />
            <Card
              status="Resolved"
              title="Add dark border to input fields"
              description="Updated form inputs so they are easier to spot on white background."
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
