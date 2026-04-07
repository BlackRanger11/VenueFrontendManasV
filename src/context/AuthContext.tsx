import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getMe, AuthUser } from "../api/auth";

type AuthContextType = {
  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
  logout: () => void;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // On every page load/refresh, ask backend "who am I?" using the JWT cookie
  useEffect(() => {
    getMe()
      .then((me) => {
        console.debug("[Auth] getMe response:", me);
        // For quick debugging in the browser console:
        //   window._venue_user
        (window as any)._venue_user = me;

        // If the backend doesn't return an explicit admin flag/role, allow a fallback
        // based on a known admin email (set via VITE_ADMIN_EMAIL in .env).
        const isAdminFromEnv =
          typeof import.meta.env.VITE_ADMIN_EMAIL === "string" &&
          import.meta.env.VITE_ADMIN_EMAIL.length > 0 &&
          me.email === import.meta.env.VITE_ADMIN_EMAIL;

        const derivedIsAdmin =
          me.isAdmin === true ||
          (typeof me.role === "string" && me.role.toLowerCase().includes("admin")) ||
          isAdminFromEnv;

        setUser({ ...me, isAdmin: derivedIsAdmin });
      })
      .catch(() => setUser(null)) // not logged in — totally fine
      .finally(() => setLoading(false));
  }, []);

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, setUser, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

// Use this hook anywhere: const { user } = useAuth();
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}