import React from "react";
import { Home } from "lucide-react";

export default function NotFoundPage() {
  const goHome = () => {
    window.location.href = "/"; // redirect to homepage
  };

  return (
    <div className="w-full h-screen bg-black flex flex-col items-center justify-center px-4 text-center gap-6">
      
      {/* 404 Code */}
      <h1 className="text-8xl md:text-9xl font-extrabold text-red-600">404</h1>

      {/* Headline */}
      <h2 className="text-3xl md:text-4xl font-bold text-white">
        Page Not Found
      </h2>

      {/* Description */}
      <p className="text-gray-400 max-w-md">
        Oops! The page you are looking for does not exist or has been moved. Check the URL or go back to the homepage.
      </p>

      {/* Back Home Button */}
      <button
        onClick={goHome}
        className="mt-6 flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition"
      >
        <Home className="w-5 h-5" />
        Go to Homepage
      </button>

    </div>
  );
}
