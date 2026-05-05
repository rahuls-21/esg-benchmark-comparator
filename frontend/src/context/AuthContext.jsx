import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem("auth") === "true"
  );

  const value = useMemo(
    () => ({
      isLoggedIn,
      login(username, password) {
        const valid = username === "admin" && password === "1234";
        setIsLoggedIn(valid);
        if (valid) {
          localStorage.setItem("auth", "true");
        }
        return valid;
      },
      logout() {
        localStorage.removeItem("auth");
        setIsLoggedIn(false);
      },
    }),
    [isLoggedIn]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
