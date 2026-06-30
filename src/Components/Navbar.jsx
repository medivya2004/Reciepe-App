import React, { useState } from "react";
import { Search, Zap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ handleSearch }) => {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const searchHandler = (e) => {
    e.preventDefault();

    const query = input.trim();

    if (!query) return;

    handleSearch(query);
    navigate(`/search/${query}`);
    setInput("");
  };

  return (
    <nav className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md shadow-2xl shadow-black/50 border-b border-blue-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center text-2xl font-black tracking-widest text-white hover:text-blue-400 transition duration-300"
          >
            <Zap className="w-7 h-7 mr-2 text-yellow-400" />
            <span className="text-blue-400">Pro</span>Chef
          </Link>

          {/* Search Bar */}
          <form
            onSubmit={searchHandler}
            className="flex-1 max-w-lg mx-4 hidden sm:flex"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search recipes..."
              className="w-full px-5 py-2 bg-gray-900 border border-gray-700 text-white rounded-l-full placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="px-5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-r-full hover:from-blue-700 hover:to-cyan-600 transition duration-300"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>

          {/* Mobile Search Button */}
          <button className="sm:hidden p-2 rounded-full bg-blue-600 hover:bg-blue-700 transition">
            <Search className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;