import React from "react";
import { Globe } from "lucide-react";
import { Link } from "react-router-dom";

const Cuisine = ({ filterByArea }) => {
  const featuredAreas = [
    "British",
    "Canadian",
    "Chinese",
    "Italian",
    "Mexican",
    "Russian",
    "Thai",
  ];

  return (
    <div className="bg-gray-900/80 border-b border-gray-800 shadow-lg shadow-black/20">
      <div className="max-w-8xl mx-auto px-4 lg:px-8 overflow-x-auto scrollbar-hide">
        <div className="flex space-x-4 items-center py-3">
          <div className="flex items-center pr-3 text-lg text-yellow-400 font-bold whitespace-nowrap">
            <Globe className="w-5 h-5 mr-2" />
            Global Cuisines:
          </div>

          {featuredAreas.map((area) => (
            <Link
              key={area}
              to={`/search/${area}`}
              onClick={() => filterByArea(area)}
              className="cursor-pointer text-sm whitespace-nowrap font-medium
              px-4 py-1.5 bg-gray-800 rounded-full border border-gray-700
              text-white transition duration-200
              hover:bg-blue-600 hover:shadow-blue-800/50
              transform hover:scale-105"
            >
              {area}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cuisine;