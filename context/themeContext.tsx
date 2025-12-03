import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { useColorScheme } from "react-native";

type Theme = {
  primary: string;
  background: string;
  card: string;
  text: string;
  subText: string;
  border: string;
  isDark: boolean;
};

interface ThemeContextType {
  theme: Theme;
  updatePrimaryColor: (color: string) => Promise<void>;
  toggleDarkMode: () => Promise<void>;
  availableColors: string[];
  isLoading: boolean;
}

const THEME_COLORS = [
  "#6200EE",
  "#E91E63",
  "#009688",
  "#FF5722",
  "#4CAF50",
  "#2196F3",
];

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const systemScheme = useColorScheme();
  const [primaryColor, setPrimaryColor] = useState(THEME_COLORS[0]);
  const [isDarkMode, setIsDarkMode] = useState(systemScheme === "dark");
  const [isLoading, setIsLoading] = useState(true);

  // Load from Storage
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedColor = await AsyncStorage.getItem("userPrimaryColor");
        const savedMode = await AsyncStorage.getItem("userDarkMode");

        if (savedColor) setPrimaryColor(savedColor);
        if (savedMode !== null) setIsDarkMode(JSON.parse(savedMode));
      } catch (e) {
        console.error("Failed to load theme", e);
      } finally {
        setIsLoading(false);
      }
    };
    loadSettings();
  }, []);

  const updatePrimaryColor = async (color: string) => {
    setPrimaryColor(color);
    await AsyncStorage.setItem("userPrimaryColor", color);
  };

  const toggleDarkMode = async () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    await AsyncStorage.setItem("userDarkMode", JSON.stringify(newMode));
  };

  const theme: Theme = {
    primary: primaryColor,
    background: isDarkMode ? "#121212" : "#F5F5F5",
    card: isDarkMode ? "#1E1E1E" : "#FFFFFF",
    text: isDarkMode ? "#FFFFFF" : "#000000",
    subText: isDarkMode ? "#AAAAAA" : "#666666",
    border: isDarkMode ? "#333333" : "#E0E0E0",
    isDark: isDarkMode,
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        updatePrimaryColor,
        toggleDarkMode,
        availableColors: THEME_COLORS,
        isLoading,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
