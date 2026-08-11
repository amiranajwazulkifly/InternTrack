import { useEffect, useState, type ReactNode } from "react";

import { getCurrentUser } from "../../services/authService";
import { useAuthStore } from "../../stores/authStore";
import LoadingState from "./LoadingState";

interface Props {
  children: ReactNode;
}

function AuthInitializer({ children }: Props) {
  const [loading, setLoading] = useState(true);

  const token = useAuthStore((state) => state.token);
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    const initializeAuth = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();

        setUser(response.data.user);
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, [token, setUser, logout]);

  if (loading) {
    return <LoadingState fullScreen message="Preparing InternTrack..." />;
  }

  return <>{children}</>;
}

export default AuthInitializer;
