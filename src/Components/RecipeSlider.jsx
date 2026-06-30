import React from "react";
import Slider from "react-slick";
import { Clock,Loader } from "lucide-react";

import useFetch from "./useFetch";
import RecipeCard from "./RecipeCard";

const RecipeSlider = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);
const SlickSlider= Slider.default || Slider
  const meals = data?.meals || [];
 console.log(Slider)
  
  const settings = {
    dots: false,
    infinite: meals.length > 3,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  if(loading)
     return (
    <div className='text-center p-8 text-gray-300'>
         <Loader className='animate-spin inline-block mr-2 text-blue-400'/>
         Loading {title}...
    </div>
  )

  return (
    <section className="mt-6 mx-auto">
      <h2 className="flex items-center text-3xl font-bold text-white mb-6">
        <Clock className="w-6 h-6 mr-3 text-blue-500" />
        {title}
      </h2>

      <SlickSlider {...settings}>
        {meals.map((meal) => (
          <div key={meal.idMeal} className="px-3">
            <RecipeCard meal={meal} />
          </div>
        ))}
      </SlickSlider>
    </section>
  );
};

export default RecipeSlider;