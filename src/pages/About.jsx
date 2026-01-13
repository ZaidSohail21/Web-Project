import { Users, Layers, ShoppingCart, BarChart2, Database, Settings } from "lucide-react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function AboutIMS() {
  const features = [
    { title: "Track Products", icon: ShoppingCart, description: "Easily monitor stock levels and product movements in real-time." },
    { title: "Manage Inventory", icon: Database, description: "Organize your inventory efficiently with categories, tags, and batch tracking." },
    { title: "Analyze Growth", icon: BarChart2, description: "Gain insights into sales trends and inventory turnover to make informed decisions." },
    { title: "User Management", icon: Users, description: "Control access and assign roles for team members seamlessly." },
    { title: "Automate Workflow", icon: Settings, description: "Reduce manual work by automating repetitive tasks and alerts." },
    { title: "Expand Product Portfolio", icon: Layers, description: "Easily add new products and scale your inventory with no hassle." },
  ];

  return (
    <>
    <Navbar />
    <section className="w-full bg-gray-50 flex flex-col items-center justify-start py-24 px-4 gap-16">

      {/* Hero Section */}
      <div className="max-w-4xl text-center flex flex-col gap-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900">
          About Our <span className="text-red-600">Inventory Management System</span>
        </h1>
        <p className="text-gray-500 text-lg md:text-xl">
          Our Inventory Management System is designed to help businesses streamline product tracking, optimize inventory levels, and make data-driven decisions with ease.
        </p>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center text-center gap-4 transition hover:shadow-2xl"
            >
              <Icon className="w-12 h-12 text-red-600" />
              <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
              <p className="text-gray-500">{feature.description}</p>
            </div>
          );
        })}
      </div>

      {/* How It Works Section */}
      <div className="max-w-5xl text-center flex flex-col gap-6">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          How It Works
        </h2>
        <p className="text-gray-500 text-lg md:text-xl">
          Add your products, categorize them, and track your inventory in real-time. Generate reports, analyze trends, and automate workflows to save time and reduce errors.
        </p>
      </div>

      {/* CTA Section */}
      <button className="w-64 py-3 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition">
        Get Started Now
      </button>

    </section>
    <Footer />
    </>
  );
}
