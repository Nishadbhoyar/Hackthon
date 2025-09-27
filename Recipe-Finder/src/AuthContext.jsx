// src/AuthContext.js
import { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Load user from localStorage if present
    return JSON.parse(localStorage.getItem("recipeHubUser")) || null;
  });

  const login = (email, password) => {
    const savedUsers = JSON.parse(localStorage.getItem("recipeHubUsers")) || [];
    const foundUser = savedUsers.find(
      (u) => u.email === email && u.password === password
    );
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("recipeHubUser", JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const signup = (email, password) => {
    const savedUsers = JSON.parse(localStorage.getItem("recipeHubUsers")) || [];
    if (savedUsers.find((u) => u.email === email)) {
      return false; // user already exists
    }
    const newUser = { email, password };
    savedUsers.push(newUser);
    localStorage.setItem("recipeHubUsers", JSON.stringify(savedUsers));
    setUser(newUser);
    localStorage.setItem("recipeHubUser", JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("recipeHubUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}