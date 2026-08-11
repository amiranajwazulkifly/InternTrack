import { create } from "zustand";

import type { User } from "../types/auth";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;

  setUser: (user: User) => void;

  setAuth: (user: User, token: string) => void;

  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,

  token: localStorage.getItem("token"),

  isAuthenticated: Boolean(localStorage.getItem("token")),

  setUser: (user) => {
    set({
      user,
      isAuthenticated: true,
    });
  },

  setAuth: (user, token) => {
    localStorage.setItem("token", token);

    set({
      user,
      token,
      isAuthenticated: true,
    });
  },

  logout: () => {
    localStorage.removeItem("token");

    set({
      user: null,
      token: null,
      isAuthenticated: false,
    });
  },
}));
