// import React from "react";

// export default function RecipeCard({ meal, onSelect }) {
//   return (
//     <div className="recipe">
//       <img src={meal.strMealThumb} alt={meal.strMeal} />
//       <h3>{meal.strMeal}</h3>
//       <p>{meal.strArea && <span><b>{meal.strArea}</b></span>} Dish</p>
//       <p>{meal.strCategory && <>Belongs to <span><b>{meal.strCategory}</b></span> Category</>}</p>
//       <button type="button" className="view-btn" onClick={onSelect}>
//         View Recipe
//       </button>
//     </div>
//   );
// }

// RecipeCard.js
import React, { useState } from "react";

export default function RecipeCard({ meal, onSelect }) {
  const [likes, setLikes] = useState(0);

  const handleLike = () => setLikes(likes + 1);

  return (
    <div className="recipe">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>
      <p>{meal.strArea && <span><b>{meal.strArea}</b></span>} Dish</p>
      <p>{meal.strCategory && <>Belongs to <span><b>{meal.strCategory}</b></span> Category</>}</p>

      <button type="button" className="view-btn" onClick={onSelect}>
        View Recipe
      </button>

      <div className="like-section">
        <button onClick={handleLike}>❤️ Like</button>
        <span>{likes} likes</span>
      </div>
    </div>
  );
}
