// src/context/AuthContext.tsx
import React, { createContext, useContext, useState } from "react";

type User = { email: string } | null;

interface AuthContextType {
  user: User;
  isAllowed: boolean;
  login: (email: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User>(null);
  const [isAllowed, setIsAllowed] = useState<boolean>(false);

  const login = (email: string): boolean => {
    const allowed = email.endsWith(".edu");
    if (allowed) {
      setUser({ email });
      setIsAllowed(true);
      console.log("Login exitoso:", email);
      return true;
    } else {
      setUser(null);
      setIsAllowed(false);
      console.log("Acceso denegado: debe ser .edu");
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setIsAllowed(false);
    console.log("Sesión cerrada");
  };

  return (
    <AuthContext.Provider value={{ user, isAllowed, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};