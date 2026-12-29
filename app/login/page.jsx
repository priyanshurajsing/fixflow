import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm border border-gray-200 rounded-lg p-6">
          <h1 className="text-2xl font-bold mb-1">Login</h1>
          <p className="text-sm text-gray-600 mb-6">
            Sign in to manage your FixFlow reports.
          </p>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                placeholder="Enter password"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-black"
              />
            </div>

            <button
              type="button"
              className="w-full bg-black text-white py-2 rounded-md text-sm font-medium hover:bg-gray-800"
            >
              Sign In
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
