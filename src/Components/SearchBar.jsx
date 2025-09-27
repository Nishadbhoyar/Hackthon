// // import React, { useState } from "react";

// // export default function SearchBar({ onSearch }) {
// //   const [text, setText] = useState("");

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     if (text.trim()) {
// //       onSearch(text.trim());
// //     }
// //   };

// //   return (
// //     <form className="search-bar" onSubmit={handleSubmit}>
// //       <input
// //         className="searchBox"
// //         type="text"
// //         placeholder="Try: chicken, pasta, biryani…"
// //         value={text}
// //         onChange={(e) => setText(e.target.value)}
// //       />
// //       <button className="searchBtn" type="submit">Search</button>
// //     </form>
// //   );
// // }
// import React, { useState } from "react";

// export default function SearchBar({ onSearch }) {
//   const [text, setText] = useState("");
//   const defaultSearchTerm = "Z"; // fallback

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (text.trim()) {
//       onSearch(text.trim());
//     } else {
//       // Fallback when empty
//       onSearch(defaultSearchTerm);
//     }
//   };

//   return (
//     <form className="search-bar" onSubmit={handleSubmit}>
//       <input
//         className="searchBox"
//         type="text"
//         placeholder="Try: chicken, pasta, biryani…"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />
//       <button className="searchBtn" type="submit">Search</button>
//     </form>
//   );
// }
import React, { useState } from "react";
import "./SearchBar.css";

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [area, setArea] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ text: text.trim(), category, area });
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        className="search-input"
        type="text"
        placeholder="🔍 Search recipes…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select
        className="filter-dropdown"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">🍽️ All Categories</option>
        <option value="Chicken">Chicken</option>
        <option value="Beef">Beef</option>
        <option value="Vegetarian">Vegetarian</option>
        <option value="Dessert">Dessert</option>
      </select>

      <select
        className="filter-dropdown"
        value={area}
        onChange={(e) => setArea(e.target.value)}
      >
        <option value="">🌍 All Areas</option>
        <option value="Indian">Indian</option>
        <option value="Italian">Italian</option>
        <option value="Mexican">Mexican</option>
        <option value="Chinese">Chinese</option>
      </select>

      <button className="search-button" type="submit">Search</button>
    </form>
  );
}
