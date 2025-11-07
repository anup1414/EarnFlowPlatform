import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { apiRequest, queryClient } from "./queryClient";

interface User {
  id: string;
  username: string;
  email: string;
  referralCode: string;
  totalReferrals?: number;
  totalEarnings?: string;
  currentTier?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string, referralCode?: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const response = await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Login failed");
    
    setUser(data.user);
    localStorage.setItem("user", JSON.stringify(data.user));
    queryClient.invalidateQueries();
  };

  const register = async (username: string, email: string, password: string, referralCode?: string) => {
    const response = await apiRequest("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ username, email, password, referralCode }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Registration failed");
    
    setUser(data.user);
    localStorage.setItem("user", JSON.stringify(data.user));
    queryClient.invalidateQueries();
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    queryClient.clear();
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
