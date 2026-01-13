import { BookOpen, Users, ShoppingCart, Layers, BarChart2, FileText, Calendar, Zap } from "lucide-react";

export default function Hero2() {
  const smallBoxes = [
    { title: "Boost your community", icon: Users },
    { title: "Educate your audience", icon: BookOpen },
    { title: "Sell the Product", icon: ShoppingCart },
    { title: "Expand Product Portfolio", icon: Layers },
    { title: "Analyze Growth", icon: BarChart2 },
    { title: "Document Resources", icon: FileText },
    { title: "Schedule Tasks", icon: Calendar },
    { title: "Automate Workflow", icon: Zap },
  ];

  return (
    <section className="relative w-full bg-gray-50 py-32 flex items-center justify-center">

      {/* Optional overlay / background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-gray-50 to-white -z-10" />

      <div className="max-w-6xl text-center px-4 flex flex-col items-center justify-center gap-6">

        {/* Top Black Button */}
        <button className="mb-6 w-72 py-3 rounded-full bg-black text-white font-semibold hover:bg-red-700 transition">
          Welcome to have Complete Freedom
        </button>

        {/* Headline */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4">
          Unlimited options to{" "}
          <span className="bg-red-600 bg-clip-text text-transparent">
            Use the resources
          </span>
        </h1>

        {/* Small Description */}
        <p className="text-gray-500 max-w-2xl mb-12">
          Explore our platform’s wide range of tools and features designed to help you grow your business, educate your audience, and streamline your workflow. Everything you need is here in one place.
        </p>

        {/* Small Boxes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {smallBoxes.map((box, idx) => {
            const Icon = box.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center justify-center text-center px-5 py-5 h-40 bg-white rounded-xl shadow hover:shadow-lg transition border-t-4 border-red-600"
              >
                <Icon className="text-red-600 w-10 h-10 mb-3" />
                <span className="font-bold text-gray-900">{box.title}</span>
              </div>
            );
          })}
        </div>

        {/* Bottom Red Button */}
        <button className="w-60 py-3 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition">
          Discover Master Library
        </button>

      </div>
    </section>
  );
}
