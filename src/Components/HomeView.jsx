import React from "react";
import Cuisine from "./Cuisine";
import RecipeSlider from "./RecipeSlider";
import TredingRecipe from "./TredingRecipe";
import CategorySelection from "./CategorySelection";
import { API_URL } from "./useFetch";

const HomeView = ({filterByCategory}) => {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">

      {/* <Cuisine /> */}

      <RecipeSlider
        title="Staff Curated Picks"
        fetchUrl={`${API_URL}search.php?f=c`}
      />

      <TredingRecipe
        title="Quick & Easy Meals"
        fetchUrl={`${API_URL}filter.php?a=Canadian`}
      />

      <CategorySelection filterByCategory={filterByCategory}/>

    </main>
  );
};

export default HomeView;