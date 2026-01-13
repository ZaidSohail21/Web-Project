export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-4 py-24">

        {/* Announcement Badge */}
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-gray-700 px-4 py-1 text-sm font-medium text-white bg-black">
            🚀 New: 1000+ PLR Digital Products Added
          </span>
        </div>

        {/* Main Content */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            Simple Inventory Management{" "}
            <span className="text-red-600">
              Software to Grow Your Business
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-300">
            The best inventory software for small businesses to manage their
            physical inventory, including supplies, materials, tools, and
            equipment.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <button className="rounded-xl bg-red-600 px-8 py-3 text-white font-semibold hover:bg-red-700 transition">
              Start Free Trial
            </button>
            <button className="rounded-xl border border-red-600 px-8 py-3 font-semibold text-white hover:bg-red-600 transition">
              See All Plans
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-2xl font-bold text-white">20K+</p>
              <p className="text-sm text-gray-400">Accounts</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">1,000+</p>
              <p className="text-sm text-gray-400">Products Listed</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">100%</p>
              <p className="text-sm text-gray-400">Secure</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">7 Days</p>
              <p className="text-sm text-gray-400">Free Trial</p>
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className="flex items-center justify-center mt-12">
          <input
            type="text"
            placeholder="Enter your email to get started...."
            className="w-full sm:w-1/2 rounded-full px-5 py-3 bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>

      </div>
    </section>
  );
}
