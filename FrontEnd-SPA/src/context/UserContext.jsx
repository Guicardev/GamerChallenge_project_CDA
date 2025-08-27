// src/contexts/AuthContext.tsx
import { createContext, useContext, useState } from "react";

// Créer le contexte avec une valeur par défaut
const AuthContext = createContext(undefined);

// Hook personnalisé pour utiliser le contexte
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth doit être utilisé dans un AuthProvider");
  }
  return context;
};

// on tente de récupérer les infos du user depuis le local storage
const userData = localStorage.getItem('user')

// Fournisseur du contexte
export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(userData ? JSON.parse(userData) : null);

  const login = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('user')
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};



