import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check whether the user already has a valid login session
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await api.get("/auth/me");
        setUser(response.data.user);
      } catch (error) {
        if (error.response?.status !== 401) {
          console.error("Authentication check failed:", error);
        }

        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Login existing user
  const login = async (email, password) => {
    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      setUser(response.data.user);

      return { ok: true };
    } catch (error) {
      return {
        ok: false,
        error:
          error.response?.data?.message || "Login failed. Please try again.",
      };
    }
  };

  // Register new user without automatically logging in
  const register = async (name, email, password) => {
    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
      });

      return { ok: true };
    } catch (error) {
      return {
        ok: false,
        error:
          error.response?.data?.message ||
          "Registration failed. Please try again.",
      };
    }
  };

  // Logout current user
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setUser(null);
    }
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Access authentication context
export function useAuth() {
  return useContext(AuthContext);
}
