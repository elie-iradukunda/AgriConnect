import React from "react";

import { Leaf, User } from "lucide-react";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 ">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 md:px-16 py-4 shadow-sm border-b border-gray-100 bg-white">
        <div className="flex items-center text-2xl font-bold text-green-700">
          <Leaf className="w-6 h-6 mr-2 text-green-600" />
          AgriConnect
        </div>

        <div className="flex items-center space-x-8 text-[15px] font-medium">
          <a href="/" className="text-gray-600 hover:text-green-600 transition">
            Home
          </a>
          <a
            href="/marketplace"
            className="text-gray-600 hover:text-green-600 transition"
          >
            Marketplace
          </a>
          <a
            href="/features"
            className="text-gray-600 hover:text-green-600 transition"
          >
            Features
          </a>
          <a
            href="/auth"
            className="flex items-center px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition"
          >
            <User className="w-4 h-4 mr-2" /> Login / Register
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-8 md:px-16 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
            The Digital <br /> Marketplace for{" "}
            <span className="text-green-600">Fresh Produce</span>
          </h1>

          <p className="mt-6 text-lg text-gray-700 max-w-lg leading-relaxed">
            Connect farmers, cooperatives, and buyers with an efficient,
            transparent, and AI-powered trading platform.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/auth"
              className="px-8 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition"
            >
              Get Started Now
            </a>
            <a
              href="/listings/:id"
              className="px-8 py-3 border-2 border-green-600 text-green-600 font-semibold rounded-lg hover:bg-green-50 transition"
            >
              View Listings
            </a>
          </div>
        </div>

        {/* Image / Graphic Placeholder */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=700&q=80"
            alt="Fresh produce"
            className="rounded-2xl shadow-xl w-[85%] max-w-md object-cover"
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="container mx-auto text-center text-sm">
          &copy; {new Date().getFullYear()} AgriConnect. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
