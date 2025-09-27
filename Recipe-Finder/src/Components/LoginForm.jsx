// // // // 
// // // import React, { useState } from "react";
// // // import "./LoginForm.css";

// // // export default function LoginForm({ onLogin }) {
// // //   const [username, setUsername] = useState("");
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");

// // //   const handleSubmit = (e) => {
// // //     e.preventDefault();
// // //     if (username && email && password) {
// // //       const userData = { username, email };
// // //       localStorage.setItem("loggedInUser", JSON.stringify(userData));
// // //       onLogin();
// // //     }
// // //   };

// // //   return (
// // //     <div className="login-overlay">
// // //       <form className="login-form" onSubmit={handleSubmit}>
// // //         <h2>Welcome Back 👋</h2>

// // //         <input
// // //           type="text"
// // //           placeholder="Username"
// // //           value={username}
// // //           onChange={(e) => setUsername(e.target.value)}
// // //           required
// // //         />

// // //         <input
// // //           type="email"
// // //           placeholder="Email ID"
// // //           value={email}
// // //           onChange={(e) => setEmail(e.target.value)}
// // //           required
// // //         />

// // //         <input
// // //           type="password"
// // //           placeholder="Password"
// // //           value={password}
// // //           onChange={(e) => setPassword(e.target.value)}
// // //           required
// // //         />

// // //         <button type="submit">Login</button>
// // //       </form>
// // //     </div>
// // //   );
// // // }
// // // LoginForm.jsx
// // import React, { useState } from "react";
// // import "./LoginForm.css";

// // export default function LoginForm({ onLogin }) {
// //   const [username, setUsername] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");

// //   const handleSubmit = (e) => {
// //     e.preventDefault();

// //     if (username && email && password) {
// //       const userData = { username, email, password };
// //       console.log("Login Form Submitted:", userData); // ✅ Logs all input values

// //       localStorage.setItem("loggedInUser", JSON.stringify(userData));
// //       onLogin(); // Trigger parent login handler
// //     } else {
// //       console.warn("Please fill in all fields.");
// //     }
// //   };

// //   return (
// //     <div className="login-overlay">
// //       <form className="login-form" onSubmit={handleSubmit}>
// //         <h2>Welcome Back 👋</h2>

// //         <input
// //           type="text"
// //           placeholder="Username"
// //           value={username}
// //           onChange={(e) => setUsername(e.target.value)}
// //           required
// //         />

// //         <input
// //           type="email"
// //           placeholder="Email ID"
// //           value={email}
// //           onChange={(e) => setEmail(e.target.value)}
// //           required
// //         />

// //         <input
// //           type="password"
// //           placeholder="Password"
// //           value={password}
// //           onChange={(e) => setPassword(e.target.value)}
// //           required
// //         />

// //         <button type="submit">Login</button>
// //       </form>
// //     </div>
// //   );
// // }

// import React, { useState } from "react";
// import "./LoginForm.css";

// export default function LoginForm({ onLogin, onCancel }) {
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (username && email && password) {
//       const userData = { username, email, password };
//       console.log("Login Form Submitted:", userData); // ✅ Logs all input values

//       localStorage.setItem("loggedInUser", JSON.stringify(userData));
//       onLogin(); // Trigger parent login handler
//     } else {
//       console.warn("Please fill in all fields.");
//     }
//   };

//   return (
//     <div className="login-overlay">
//       <form className="login-form" onSubmit={handleSubmit}>
//         <h2>Welcome Back 👋</h2>

//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           required
//         />

//         <input
//           type="email"
//           placeholder="Email ID"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <div className="login-buttons">
//           <button type="submit">Login</button>
//           <button
//             type="button"
//             className="cancel-btn"
//             onClick={onCancel} // Calls parent to hide login form
//           >
//             Cancel
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }


import React, { useState } from "react";
import "./LoginForm.css";

export default function LoginForm({ onLogin, onCancel }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username && email && password) {
      const userData = { username, email, password };
      console.log("Login Form Submitted:", userData);

      localStorage.setItem("loggedInUser", JSON.stringify(userData));
      onLogin();
    } else {
      console.warn("Please fill in all fields.");
    }
  };

  return (
    <div className="login-overlay">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Welcome Back 👋</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="login-buttons">
          <button type="submit">Login</button>
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
