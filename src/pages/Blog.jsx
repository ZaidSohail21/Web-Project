import { Calendar } from "lucide-react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function BlogPage() {
  const blogPosts = [
    {
      title: "5 Tips to Optimize Your Inventory",
      date: "Jan 5, 2026",
      description:
        "Learn practical strategies to reduce stock-outs, manage warehouse space, and keep your inventory efficient.",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Analyzing Inventory Trends for Growth",
      date: "Nov 15, 2025",
      description:
        "Use data analytics to make informed decisions and optimize stock levels for higher profits.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Managing Multi-location Warehouses",
      date: "Oct 10, 2025",
      description:
        "Tips and best practices for handling inventory across multiple warehouses efficiently.",
      image:
        "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <>
      <Navbar />

      <section className="w-full bg-gray-50 py-24 px-4 flex flex-col items-center gap-16">

        {/* Hero Section */}
        <div className="max-w-3xl text-center flex flex-col gap-4">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900">
            Our <span className="text-red-600">Blog</span>
          </h1>
          <p className="text-gray-500 text-lg md:text-xl">
            Stay updated with the latest tips, guides, and insights on inventory
            management and business growth.
          </p>
        </div>

        {/* Blog Posts */}
        <div className="max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {blogPosts.map((post, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transition hover:shadow-2xl"
            >
              {/* Blog Image */}
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />

              {/* Blog Content */}
              <div className="p-6 flex flex-col flex-1 gap-4">
                <h3 className="text-xl font-bold text-gray-900">
                  {post.title}
                </h3>

                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>

                <p className="text-gray-500 flex-1">
                  {post.description}
                </p>

                <button className="mt-4 w-full py-2 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>

      </section>

      <Footer />
    </>
  );
}
