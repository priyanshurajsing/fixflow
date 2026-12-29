import Navbar from "../../components/Navbar";
import Card from "../../components/Card";
import Footer from "../../components/Footer";

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600 mb-8">
          Track open bug reports, current fixes, and completed client feedback.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          <Card
            status="Open"
            title="12 Pending Issues"
            description="New feedback items waiting to be reviewed and assigned."
          />
          <Card
            status="In Progress"
            title="5 Active Fixes"
            description="Reports currently being worked on by the development team."
          />
          <Card
            status="Resolved"
            title="28 Closed Reports"
            description="Issues fixed and verified during this sprint."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
