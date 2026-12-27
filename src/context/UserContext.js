import { createContext, useEffect, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [loggedIn, setLoggedIn] = useState(
    () => localStorage.getItem("loggedIn") === "true"
  );
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");

  // fetch user data when the app mounts
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then((users) => setUserData(users[0]))
      .catch(() => setError("Could not load user data."));
  }, []);

  // remember login state after refresh
  useEffect(() => {
    localStorage.setItem("loggedIn", loggedIn);
  }, [loggedIn]);

  const user = loggedIn ? (userData ? userData.name : "Loading...") : "Guest";

  return (
    <UserContext.Provider value={{ user, loggedIn, setLoggedIn, error }}>
      {children}
    </UserContext.Provider>
  );
};
