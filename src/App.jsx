import React, { useState, useCallback } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import HomeView from "./Components/HomeView";
import SearchView from "./Components/SearchView";
import RecipeDetailView from "./Components/RecipeDetailView";
import Cuisine from "./Components/Cuisine";
import { API_URL } from "./Components/useFetch";

const App = () => {
  const [searchResult, setSearchResult] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  // Filter recipes
  const filterRecipe = useCallback(async (query, filterType) => {
    setSearchResult([]);
    setSearchLoading(true);

    try {
      const res = await fetch(
        `${API_URL}filter.php?${filterType}=${query}`
      );

      if (!res.ok) {
        throw new Error(`Error: ${res.status}`);
      }

      const result = await res.json();
      setSearchResult(result.meals || []);
    } catch (err) {
      console.log(err);
    } finally {
      setSearchLoading(false);
    }
  }, []);

  // Filter by category
  const filterByCategory = useCallback(
    (category) => {
      filterRecipe(category, "c");
    },
    [filterRecipe]
  );

  // Filter by area
  const filterByArea = useCallback(
    (area) => {
      filterRecipe(area, "a");
    },
    [filterRecipe]
  );

  // Search recipes
  const handleSearch = useCallback(async (query) => {
    setSearchResult([]);
    setSearchLoading(true);

    try {
      const res = await fetch(`${API_URL}search.php?s=${query}`);

      if (!res.ok) {
        throw new Error(`Error: ${res.status}`);
      }

      const result = await res.json();
      setSearchResult(result.meals || []);
    } catch (err) {
      console.log(err);
    } finally {
      setSearchLoading(false);
    }
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-950 font-sans text-gray-100">
        <Navbar handleSearch={handleSearch} />

        <Cuisine filterByArea={filterByArea} />

        <Routes>
          <Route
            path="/"
            element={<HomeView filterByCategory={filterByCategory} />}
          />

          <Route
            path="/recipe/:id"
            element={<RecipeDetailView />}
          />

          <Route
            path="/search/:query"
            element={
              <SearchView
                meals={searchResult}
                loading={searchLoading}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;