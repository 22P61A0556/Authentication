import React, { useState, useEffect, createContext, useContext, ReactNode } from "react";
import { User, InsertUser, LoginRequest } from "@shared/schema";
import { useLocation } from "wouter";

interface AuthContextType {
  user: User | null;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: InsertUser) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => {},
  register: async () => {},
  logout: () => {},
  isLoading: true,
  error: null,
  clearError: () => {},
});

const STORAGE_USERS_KEY = "users";
const STORAGE_CURRENT_USER_KEY = "currentUser";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const storedUser = localStorage.getItem(STORAGE_CURRENT_USER_KEY);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const clearError = () => setError(null);

  const login = async (data: LoginRequest) => {
    setIsLoading(true);
    setError(null);
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
      const usersJson = localStorage.getItem(STORAGE_USERS_KEY);
      const users: User[] = usersJson ? JSON.parse(usersJson) : [];

      const foundUser = users.find(
        (u) => u.email === data.email && u.password === data.password
      );

      if (foundUser) {
        localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(foundUser));
        setUser(foundUser);
        setLocation("/welcome");
      } else {
        throw new Error("Invalid email or password");
      }
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: InsertUser) => {
    setIsLoading(true);
    setError(null);
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
      const usersJson = localStorage.getItem(STORAGE_USERS_KEY);
      const users: User[] = usersJson ? JSON.parse(usersJson) : [];

      if (users.some((u) => u.email === data.email)) {
        throw new Error("Email already registered");
      }

      const newUser: User = {
        ...data,
        id: Date.now(),
      };

      users.push(newUser);
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
      setLocation("/login");
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
    setUser(null);
    setLocation("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading, error, clearError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
