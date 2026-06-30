import React from "react";
import Slider from "react-slick";
import { Clock, Loader } from "lucide-react";
import { Link } from "react-router-dom";

import useFetch from "./useFetch";

const TrendingSlider = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);

  const SlickSlider = Slider.default || Slider;
  const meals = data?.meals || [];

  const settings = {
    dots: false,
    arrows: false,
    infinite: meals.length > 6,
    speed: 600,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    appendDots: () => null,
    customPaging: () => null,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  if (loading) {
    return (
      <div className="text-center p-8 text-gray-300">
        <Loader className="animate-spin inline-block mr-2 text-blue-400" />
      </div>
    );
  }

  if (error) {
    return <h2 className="text-red-500">{error}</h2>;
  }

  return (
    <section className="mt-2 mx-auto">
      <h2 className="flex items-center text-3xl font-extrabold text-gray-100 mb-6 border-l-4 border-yellow-400 pl-4 tracking-tight">
        <Clock className="w-6 h-6 mr-3 text-blue-500" />
        {title}
      </h2>

      <div className="w-full mx-auto">
        <SlickSlider {...settings}>
          {meals.map((meal) => (
            <div key={meal.idMeal} className="px-3">
              <Link to={`/recipe/${meal.idMeal}`}>
                <div
                  className="relative bg-gray-900 rounded-xl shadow-xl shadow-black/50
                  overflow-hidden border border-gray-800
                  hover:shadow-blue-600/50 transition duration-500
                  cursor-pointer group mb-5"
                >
                  <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-blue-500/80 transition duration-500"></div>

                  <div className="flex justify-center items-center p-5">
                    <img
                      src={meal.strMealThumb}
                      alt={meal.strMeal}
                      className="h-[120px] w-[120px] rounded-xl border border-yellow-400 object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="pb-4 px-2 text-center">
                    <h3 className="text-white font-semibold text-sm">
                      {meal.strMeal}
                    </h3>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </SlickSlider>
      </div>
    </section>
  );
};

export default TrendingSlider;