// // 

// import React, { useState } from "react";
// import "./AddRecipeForm.css";

// export default function AddRecipeForm({ onClose }) {
//   const [name, setName] = useState("");
//   const [productType, setProductType] = useState("");
//   const [ingredients, setIngredients] = useState("");
//   const [steps, setSteps] = useState("");
//   const [description, setDescription] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const newRecipe = {
//       idMeal: `user-${Date.now()}`,
//       strMeal: name,
//       strCategory: productType,
//       strInstructions: steps,
//       strArea: "User",
//       strMealThumb: "https://via.placeholder.com/300x200?text=Your+Recipe",
//       ingredients,
//       description,
//     };

//     const existingRecipes = JSON.parse(localStorage.getItem("userRecipes")) || [];
//     existingRecipes.push(newRecipe);
//     localStorage.setItem("userRecipes", JSON.stringify(existingRecipes));

//     alert("Recipe added successfully!");
//     onClose();
//   };

//   return (
//     <div className="add-recipe-overlay">
//       <form className="add-recipe-form" onSubmit={handleSubmit}>
//         <h2>Add Your Recipe 🍳</h2>

//         <input
//           type="text"
//           placeholder="Recipe Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />

//         <input
//           type="text"
//           placeholder="Product Type (e.g. Vegetarian, Dessert)"
//           value={productType}
//           onChange={(e) => setProductType(e.target.value)}
//           required
//         />

//         <textarea
//           placeholder="Ingredients (comma separated)"
//           value={ingredients}
//           onChange={(e) => setIngredients(e.target.value)}
//           required
//         />

//         <textarea
//           placeholder="Cooking Steps"
//           value={steps}
//           onChange={(e) => setSteps(e.target.value)}
//           required
//         />

//         <textarea
//           placeholder="Description"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           required
//         />

//         <div className="form-buttons">
//           <button type="submit">Submit Recipe</button>
//           <button type="button" onClick={onClose}>Cancel</button>
//         </div>
//       </form>
//     </div>
//   );
// }

import React, { useState } from "react";
import "./AddRecipeForm.css";

export default function AddRecipeForm({ onClose }) {
  const [name, setName] = useState("");
  const [productType, setProductType] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRecipe = {
      idMeal: `user-${Date.now()}`,
      strMeal: name,
      strCategory: productType,
      strInstructions: steps,
      strArea: "User",
      strMealThumb: "https://via.placeholder.com/300x200?text=Your+Recipe",
      ingredients,
      description,
    };

    console.log("Recipe submitted:", newRecipe); // ✅ Logs to console

    const existingRecipes = JSON.parse(localStorage.getItem("userRecipes")) || [];
    existingRecipes.push(newRecipe);
    localStorage.setItem("userRecipes", JSON.stringify(existingRecipes));

    alert("Recipe added successfully!");
    onClose();
  };

  return (
    <div className="add-recipe-overlay">
      <form className="add-recipe-form" onSubmit={handleSubmit}>
        <h2>Add Your Recipe 🍳</h2>

        <input
          type="text"
          placeholder="Recipe Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Product Type (e.g. Vegetarian, Dessert)"
          value={productType}
          onChange={(e) => setProductType(e.target.value)}
          required
        />

        <textarea
          placeholder="Ingredients (comma separated)"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          required
        />

        <textarea
          placeholder="Cooking Steps"
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <div className="form-buttons">
          <button type="submit">Submit Recipe</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
