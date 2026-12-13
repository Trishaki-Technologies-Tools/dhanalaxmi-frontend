import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api, setAuthToken, removeAuthToken } from "@/lib/api";

type AdminContextValue = {
  email: string | null;
  isAdmin: boolean;
  hydrated: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signOut: () => void;
  updateCredentials: (email: string, password?: string) => Promise<void>;
};

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const token = window.localStorage.getItem("dj-auth-token");
        if (token) {
          const res = await api.auth.getProfile();
          if (res.user && res.user.role === "ADMIN") {
            setEmail(res.user.email);
            setHydrated(true);
            return;
          }
        }
      } catch (err) {
        /* ignore */
      }
      setEmail(null);
      setHydrated(true);
    }
    init();
  }, []);

  const signIn = useCallback(async (inputEmail: string, password: string) => {
    try {
      const res = await api.auth.login({ email: inputEmail, password });
      if (res.token && res.user && res.user.role === "ADMIN") {
        setAuthToken(res.token);
        setEmail(res.user.email);
        return true;
      }
      return false;
    } catch (err) {
      return false;
    }
  }, []);

  const updateCredentials = useCallback(async (nextEmail: string, nextPassword?: string) => {
    const res = await api.auth.updateAdminCredentials({
      email: nextEmail.trim().toLowerCase(),
      ...(nextPassword && nextPassword.trim() ? { password: nextPassword.trim() } : {}),
    });
    if (res.token) {
      setAuthToken(res.token);
    }
    setEmail(res.user?.email ?? nextEmail.trim().toLowerCase());
  }, []);

  const signOut = useCallback(() => {
    setEmail(null);
    removeAuthToken();
  }, []);

  const value = useMemo<AdminContextValue>(
    () => ({ email, isAdmin: Boolean(email), hydrated, signIn, signOut, updateCredentials }),
    [email, hydrated, signIn, signOut, updateCredentials],
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}