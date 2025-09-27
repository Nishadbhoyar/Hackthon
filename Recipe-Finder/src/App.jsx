// // // 
// // import React, { useState, useEffect } from "react";
// // import "./App.css";
// // import RecipeCard from "./Components/RecipeCard";
// // import RecipeModal from "./Components/RecipeModal";
// // import SearchBar from "./Components/SearchBar";
// // import LoginForm from "./Components/LoginForm";
// // import AddRecipeForm from "./Components/AddRecipeForm";

// // function App() {
// //   const [query, setQuery] = useState({ text: "", category: "", area: "" });
// //   const [recipes, setRecipes] = useState([]);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const [selectedRecipe, setSelectedRecipe] = useState(null);
// //   const [showLogin, setShowLogin] = useState(false);
// //   const [isLoggedIn, setIsLoggedIn] = useState(false);
// //   const [showAddForm, setShowAddForm] = useState(false);

// //   useEffect(() => {
// //     const storedUser = localStorage.getItem("loggedInUser");
// //     if (storedUser) {
// //       setIsLoggedIn(true);
// //     }

// //     const savedRecipes = JSON.parse(localStorage.getItem("userRecipes")) || [];
// //     if (savedRecipes.length > 0) {
// //       setRecipes((prev) => [...prev, ...savedRecipes]);
// //     }
// //   }, []);

// //   useEffect(() => {
// //     fetchRecipes(query);
// //   }, [query]);

// //   async function fetchRecipes({ text, category, area }) {
// //     setLoading(true);
// //     setError("");
// //     try {
// //       const res = await fetch(
// //         `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(text)}`
// //       );
// //       const data = await res.json();
// //       let meals = data.meals || [];

// //       meals = meals.filter((meal) => {
// //         const matchCategory = category ? meal.strCategory === category : true;
// //         const matchArea = area ? meal.strArea === area : true;
// //         return matchCategory && matchArea;
// //       });

// //       const savedRecipes = JSON.parse(localStorage.getItem("userRecipes")) || [];
// //       setRecipes([...meals, ...savedRecipes]);
// //     } catch (err) {
// //       setError("Could not fetch recipes. Please try again.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   }

// //   const handleAddClick = () => {
// //     if (isLoggedIn) {
// //       setShowAddForm(true);
// //     } else {
// //       setShowLogin(true);
// //     }
// //   };

// //   const handleLogout = () => {
// //     localStorage.removeItem("loggedInUser");
// //     setIsLoggedIn(false);
// //   };

// //   return (
// //     <div>
// //       <header className="app-header">
// //         <h1>Explore Delicious Recipes 🍽️</h1>
// //         <div className="header-buttons">
// //           <button className="add-recipe-btn" onClick={handleAddClick}>
// //             Add Recipe
// //           </button>
// //           {!isLoggedIn ? (
// //             <button className="login-toggle" onClick={() => setShowLogin(true)}>
// //               Login
// //             </button>
// //           ) : (
// //             <button className="logout-btn" onClick={handleLogout}>
// //               Logout
// //             </button>
// //           )}
// //         </div>
// //       </header>

// //       <div className="container">
// //         <SearchBar onSearch={setQuery} />

// //         {loading && <p className="loading">Fetching recipes…</p>}
// //         {error && <p className="error">{error}</p>}
// //         {!loading && !error && recipes.length === 0 && (
// //           <p className="empty">No recipes found for your filters.</p>
// //         )}

// //         <div className="recipe-container">
// //           {recipes.map((meal, index) => (
// //             <RecipeCard
// //               key={meal.idMeal || index}
// //               meal={meal}
// //               onSelect={() => setSelectedRecipe(meal)}
// //             />
// //           ))}
// //         </div>

// //         {selectedRecipe && (
// //           <RecipeModal
// //             meal={selectedRecipe}
// //             onClose={() => setSelectedRecipe(null)}
// //           />
// //         )}

// //         {showLogin && !isLoggedIn && (
// //           <LoginForm
// //             onLogin={() => {
// //               setIsLoggedIn(true);
// //               setShowLogin(false);
// //               if (showAddForm) setShowAddForm(true);
// //             }}
// //           />
// //         )}

// //         {showAddForm && isLoggedIn && (
// //           <AddRecipeForm
// //             onClose={() => {
// //               setShowAddForm(false);
// //               const savedRecipes = JSON.parse(localStorage.getItem("userRecipes")) || [];
// //               setRecipes((prev) => [...prev, ...savedRecipes]);
// //             }}
// //           />
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // export default App;

// import React, { useState, useEffect } from "react";
// import "./App.css";
// import RecipeCard from "./Components/RecipeCard";
// import RecipeModal from "./Components/RecipeModal";
// import SearchBar from "./Components/SearchBar";
// import LoginForm from "./Components/LoginForm";
// import AddRecipeForm from "./Components/AddRecipeForm";

// function App() {
//   const [query, setQuery] = useState({ text: "", category: "", area: "" });
//   const [recipes, setRecipes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [selectedRecipe, setSelectedRecipe] = useState(null);
//   const [showLogin, setShowLogin] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [showAddForm, setShowAddForm] = useState(false);

//   useEffect(() => {
//     const storedUser = localStorage.getItem("loggedInUser");
//     if (storedUser) setIsLoggedIn(true);

//     const savedRecipes = JSON.parse(localStorage.getItem("userRecipes")) || [];
//     if (savedRecipes.length > 0) setRecipes((prev) => [...prev, ...savedRecipes]);
//   }, []);

//   useEffect(() => {
//     fetchRecipes(query);
//   }, [query]);

//   async function fetchRecipes({ text, category, area }) {
//     setLoading(true);
//     setError("");
//     try {
//       const res = await fetch(
//         `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(text)}`
//       );
//       const data = await res.json();
//       let meals = data.meals || [];

//       meals = meals.filter((meal) => {
//         const matchCategory = category ? meal.strCategory === category : true;
//         const matchArea = area ? meal.strArea === area : true;
//         return matchCategory && matchArea;
//       });

//       const savedRecipes = JSON.parse(localStorage.getItem("userRecipes")) || [];
//       setRecipes([...meals, ...savedRecipes]);
//     } catch (err) {
//       setError("Could not fetch recipes. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   const handleAddClick = () => {
//     if (isLoggedIn) setShowAddForm(true);
//     else setShowLogin(true);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("loggedInUser");
//     setIsLoggedIn(false);
//   };

//   return (
//     <div>
//       <header className="app-header">
//         <h1>Explore Delicious Recipes 🍽️</h1>
//         <div className="header-buttons">
//           <button className="add-recipe-btn" onClick={handleAddClick}>
//             Add Recipe
//           </button>
//           {!isLoggedIn ? (
//             <button className="login-toggle" onClick={() => setShowLogin(true)}>
//               Login
//             </button>
//           ) : (
//             <button className="logout-btn" onClick={handleLogout}>
//               Logout
//             </button>
//           )}
//         </div>
//       </header>

//       <div className="container">
//         <SearchBar onSearch={setQuery} />

//         {loading && <p className="loading">Fetching recipes…</p>}
//         {error && <p className="error">{error}</p>}
//         {!loading && !error && recipes.length === 0 && (
//           <p className="empty">No recipes found for your filters.</p>
//         )}

//         <div className="recipe-container">
//           {recipes.map((meal, index) => (
//             <RecipeCard
//               key={meal.idMeal || index}
//               meal={meal}
//               onSelect={() => setSelectedRecipe(meal)}
//             />
//           ))}
//         </div>

//         {/* Recipe Modal with Back button */}
//         {selectedRecipe && (
//           <RecipeModal
//             meal={selectedRecipe}
//             onClose={() => setSelectedRecipe(null)}
//           />
//         )}

//         {/* Login Form */}
//         {showLogin && !isLoggedIn && (
//           <LoginForm
//             onLogin={() => {
//               setIsLoggedIn(true);
//               setShowLogin(false);
//               if (showAddForm) setShowAddForm(true);
//             }}
//           />
//         )}

//         {/* Add Recipe Form with Back button */}
//         {showAddForm && isLoggedIn && (
//           <AddRecipeForm
//             onClose={() => {
//               setShowAddForm(false);
//               const savedRecipes =
//                 JSON.parse(localStorage.getItem("userRecipes")) || [];
//               setRecipes((prev) => [...prev, ...savedRecipes]);
//             }}
//           />
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;



import React, { useState, useEffect } from "react";
import "./App.css";
import RecipeCard from "./Components/RecipeCard";
import RecipeModal from "./Components/RecipeModal";
import SearchBar from "./Components/SearchBar";
import LoginForm from "./Components/LoginForm";
import AddRecipeForm from "./Components/AddRecipeForm";

function App() {
  const [query, setQuery] = useState({ text: "", category: "", area: "" });
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  // Load stored user and recipes from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) setIsLoggedIn(true);

    const savedRecipes = JSON.parse(localStorage.getItem("userRecipes")) || [];
    if (savedRecipes.length > 0) setRecipes((prev) => [...prev, ...savedRecipes]);
  }, []);

  // Fetch recipes when query changes
  useEffect(() => {
    fetchRecipes(query);
  }, [query]);

  // Fetch recipes from API and merge with user-added recipes
  async function fetchRecipes({ text, category, area }) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(text)}`
      );
      const data = await res.json();
      let meals = data.meals || [];

      meals = meals.filter((meal) => {
        const matchCategory = category ? meal.strCategory === category : true;
        const matchArea = area ? meal.strArea === area : true;
        return matchCategory && matchArea;
      });

      const savedRecipes = JSON.parse(localStorage.getItem("userRecipes")) || [];
      setRecipes([...meals, ...savedRecipes]);
    } catch (err) {
      setError("Could not fetch recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const handleAddClick = () => {
    if (isLoggedIn) setShowAddForm(true);
    else setShowLogin(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setIsLoggedIn(false);
  };

  return (
    <div>
      <header className="app-header">
        <h1>Explore Delicious Recipes 🍽️</h1>
        <div className="header-buttons">
          <button className="add-recipe-btn" onClick={handleAddClick}>
            Add Recipe
          </button>
          {!isLoggedIn ? (
            <button className="login-toggle" onClick={() => setShowLogin(true)}>
              Login
            </button>
          ) : (
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>
      </header>

      <div className="container">
        <SearchBar onSearch={setQuery} />

        {loading && <p className="loading">Fetching recipes…</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && recipes.length === 0 && (
          <p className="empty">No recipes found for your filters.</p>
        )}

        <div className="recipe-container">
          {recipes.map((meal, index) => (
            <RecipeCard
              key={meal.idMeal || index}
              meal={meal}
              onSelect={() => setSelectedRecipe(meal)}
            />
          ))}
        </div>

        {/* Recipe Modal with Back button */}
        {selectedRecipe && (
          <RecipeModal
            meal={selectedRecipe}
            onClose={() => setSelectedRecipe(null)}
          />
        )}

        {/* Login Form with Cancel button */}
        {showLogin && !isLoggedIn && (
          <LoginForm
            onLogin={() => {
              setIsLoggedIn(true);
              setShowLogin(false);
              if (showAddForm) setShowAddForm(true);
            }}
            onCancel={() => setShowLogin(false)}
          />
        )}

        {/* Add Recipe Form with Back button */}
        {showAddForm && isLoggedIn && (
          <AddRecipeForm
            onClose={() => {
              setShowAddForm(false);
              const savedRecipes =
                JSON.parse(localStorage.getItem("userRecipes")) || [];
              setRecipes((prev) => [...prev, ...savedRecipes]);
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;

