import React, { createContext, useContext, useState } from "react";

// ── Theme ────────────────────────────────────────────────────────────────────

const themes = {
  dark: {
    name: "dark" as const,
    background: ["#000814", "#001D3D", "#003566"] as [string, string, string],
    headerBg: "#000814",
    headerTint: "#ffffff",
    card: "rgba(255, 255, 255, 0.05)",
    cardBorder: "rgba(255, 255, 255, 0.12)",
    text: "#ffffff",
    subText: "#CBD5E0",
    input: "rgba(255, 255, 255, 0.05)",
    inputBorder: "rgba(255, 255, 255, 0.1)",
    placeholderText: "#aaa",
    accent: "#007AFF",
    buttonBg: "#ffffff",
    buttonText: "#000814",
  },
  light: {
    name: "light" as const,
    background: ["#e8f4f8", "#d0e8f2", "#b8dcea"] as [string, string, string],
    headerBg: "#d0e8f2",
    headerTint: "#0a0a0a",
    card: "rgba(255, 255, 255, 0.85)",
    cardBorder: "rgba(0, 0, 0, 0.08)",
    text: "#0a0a0a",
    subText: "#4a5568",
    input: "rgba(0, 0, 0, 0.05)",
    inputBorder: "rgba(0, 0, 0, 0.1)",
    placeholderText: "#888",
    accent: "#007AFF",
    buttonBg: "#007AFF",
    buttonText: "#ffffff",
  },
};

type Theme = (typeof themes)[keyof typeof themes];

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
}>({ theme: themes.dark, toggleTheme: () => {} });

// ── User ─────────────────────────────────────────────────────────────────────

export interface UserProfile {
  email: string;
  firstName: string;
  lastName: string;
  photo: string | null;
}

const UserContext = createContext<{
  user: UserProfile | null;
  setUser: (u: UserProfile) => void;
  clearUser: () => void;
}>({ user: null, setUser: () => {}, clearUser: () => {} });

// ── Providers ────────────────────────────────────────────────────────────────

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const [user, setUserState] = useState<UserProfile | null>(null);

  const toggleTheme = () => setMode((m) => (m === "dark" ? "light" : "dark"));
  const setUser = (u: UserProfile) => setUserState(u);
  const clearUser = () => setUserState(null);

  return (
    <ThemeContext.Provider value={{ theme: themes[mode], toggleTheme }}>
      <UserContext.Provider value={{ user, setUser, clearUser }}>
        {children}
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
export const useUser = () => useContext(UserContext);
