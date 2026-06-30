import React from 'react'
import { Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';

const CategorySelection = ({filterByCategory}) =>{
  const featuredCategories = [
    "Chicken",
    "Dessert",
    "Seafood",
    "Vegetarian",
    "Breakfast",
    "Pasta",
    "Goast",
    "Pork",
    "Lamb",
  ];

  return(
     <>
      <section className="mt-2 mx-auto">
      <h2 className="flex items-center text-3xl font-extrabold text-gray-100 mb-6 border-l-4 border-yellow-400 pl-4 tracking-tight">
        <Utensils className="w-6 h-6 mr-3 text-blue-500" />
            Quick Filter by Primary Ingredient
         </h2>

         <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6'>
         {featuredCategories.map((cat,index)=>
         <Link to={`search/${cat}`} 
          key={index}
          onClick={()=>filterByCategory(cat)}
          className='bg-gray-800 p-5 sm:p-5 rounded-xl shadow-xl shadow-black/50 transition duration-3 text-center 
          font-semibold text-gray-100 border border-gray-700 hover:border-blue-700 hover:text-blue-400
           transform hover:scale-[1.05] hover:bg-gray-700/50 mx-5 mt-3'
           >
            {cat}
         </Link>
        )}
      </div>
       </section>
 
     </>
  )
}

export default CategorySelection;