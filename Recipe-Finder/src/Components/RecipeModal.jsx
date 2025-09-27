// // import React from "react";

// // function buildIngredientList(meal) {
// //   const items = [];
// //   for (let i = 1; i <= 20; i++) {
// //     const ing = meal[`strIngredient${i}`];
// //     const measure = meal[`strMeasure${i}`];
// //     if (ing && ing.trim()) {
// //       items.push(<li key={i}>{measure ? measure : ""} {ing}</li>);
// //     }
// //   }
// //   return items.length ? items : <li>No ingredients listed.</li>;
// // }

// // export default function RecipeModal({ meal, onClose }) {
// //   const tags = [meal.strArea && `${meal.strArea} Dish`, meal.strCategory && `Category: ${meal.strCategory}`]
// //     .filter(Boolean).join(" • ");

// //   return (
// //     <div className="recipe-details" style={{ display: "flex" }} onClick={(e) => e.target.className === "recipe-details" && onClose()}>
// //       <div className="card">
// //         <button className="recipe-close-btn" onClick={onClose}>✕</button>
// //         <div className="recipe-details-content">
// //           <h2>{meal.strMeal}</h2>
// //           <div className="tags">{tags}</div>
// //           <div className="details-grid">
// //             <div className="ingredients">
// //               <h3>Ingredients</h3>
// //               <ul>{buildIngredientList(meal)}</ul>
// //             </div>
// //             <div className="instructions">
// //               <h3>Instructions</h3>
// //               <p>{meal.strInstructions || "No instructions provided."}</p>
// //             </div>
// //           </div>
// //           <div className="links">
// //             {meal.strYoutube && <a href={meal.strYoutube} target="_blank" rel="noreferrer">Watch on YouTube</a>}
// //             {meal.strSource && <> &nbsp;·&nbsp; <a href={meal.strSource} target="_blank" rel="noreferrer">Source</a></>}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import React from "react";

// function buildIngredientList(meal) {
//   const items = [];
//   for (let i = 1; i <= 20; i++) {
//     const ing = meal[`strIngredient${i}`];
//     const measure = meal[`strMeasure${i}`];
//     if (ing && ing.trim()) {
//       items.push(
//         <li key={i}>
//           {measure ? measure : ""} {ing}
//         </li>
//       );
//     }
//   }
//   return items.length ? items : <li>No ingredients listed.</li>;
// }

// export default function RecipeModal({ meal, onClose }) {
//   // ✅ Include Season with tags
//   const tags = [
//     meal.strArea && `${meal.strArea} Dish`,
//     meal.strCategory && `Category: ${meal.strCategory}`,
//     meal.season && `Season: ${meal.season}`
//   ]
//     .filter(Boolean)
//     .join(" • ");

//   return (
//     <div
//       className="recipe-details"
//       style={{ display: "flex" }}
//       onClick={(e) =>
//         e.target.className === "recipe-details" && onClose()
//       }
//     >
//       <div className="card">
//         <button className="recipe-close-btn" onClick={onClose}>
//           ✕
//         </button>
//         <div className="recipe-details-content">
//           <h2>{meal.strMeal}</h2>
//           <div className="tags">{tags}</div>

//           <div className="details-grid">
//             <div className="ingredients">
//               <h3>Ingredients</h3>
//               <ul>{buildIngredientList(meal)}</ul>
//             </div>
//             <div className="instructions">
//               <h3>Instructions</h3>
//               <p>{meal.strInstructions || "No instructions provided."}</p>
//             </div>
//           </div>

//           <div className="links">
//             {meal.strYoutube && (
//               <a href={meal.strYoutube} target="_blank" rel="noreferrer">
//                 Watch on YouTube
//               </a>
//             )}
//             {meal.strSource && (
//               <>
//                 {" "}
//                 &nbsp;·&nbsp;{" "}
//                 <a href={meal.strSource} target="_blank" rel="noreferrer">
//                   Source
//                 </a>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";

function buildIngredientList(meal) {
  const items = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      items.push(
        <li key={i}>
          {measure ? measure : ""} {ing}
        </li>
      );
    }
  }
  return items.length ? items : <li>No ingredients listed.</li>;
}

export default function RecipeModal({ meal, onClose }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const handleComment = () => {
    if (text.trim()) {
      setComments([...comments, text.trim()]);
      setText("");
    }
  };

  const tags = [
    meal.strArea && `${meal.strArea} Dish`,
    meal.strCategory && `Category: ${meal.strCategory}`,
    meal.season && `Season: ${meal.season}`
  ]
    .filter(Boolean)
    .join(" • ");

  return (
    <div
      className="recipe-details"
      style={{ display: "flex" }}
      onClick={(e) =>
        e.target.className === "recipe-details" && onClose()
      }
    >
      <div className="card">
        <button className="recipe-close-btn" onClick={onClose}>
          ✕
        </button>
        <div className="recipe-details-content">
          <h2>{meal.strMeal}</h2>
          <div className="tags">{tags}</div>

          <div className="details-grid">
            <div className="ingredients">
              <h3>Ingredients</h3>
              <ul>{buildIngredientList(meal)}</ul>
            </div>
            <div className="instructions">
              <h3>Instructions</h3>
              <p>{meal.strInstructions || "No instructions provided."}</p>
            </div>
          </div>

          <div className="links">
            {meal.strYoutube && (
              <a href={meal.strYoutube} target="_blank" rel="noreferrer">
                Watch on YouTube
              </a>
            )}
            {meal.strSource && (
              <>
                {" "}
                &nbsp;·&nbsp;{" "}
                <a href={meal.strSource} target="_blank" rel="noreferrer">
                  Source
                </a>
              </>
            )}
          </div>

          {/* 💬 Comments Section */}
          <div className="comments-section">
            <h3>Comments</h3>
            <ul>
              {comments.length === 0 ? (
                <li>No comments yet.</li>
              ) : (
                comments.map((cmt, idx) => <li key={idx}>{cmt}</li>)
              )}
            </ul>
            <input
              type="text"
              placeholder="Add a comment…"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button onClick={handleComment}>Post</button>
          </div>
        </div>
      </div>
    </div>
  );
}
