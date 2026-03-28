import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { TouchableOpacity } from "react-native";
import { ThemeProvider, useTheme } from "../context/ThemeContext";

function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();
  return (
    <TouchableOpacity onPress={toggleTheme} style={{ marginRight: 16 }}>
      <Ionicons
        name={theme.name === "dark" ? "sunny-outline" : "moon-outline"}
        size={22}
        color={theme.headerTint}
      />
    </TouchableOpacity>
  );
}

function AppStack() {
  const { theme } = useTheme();
  const headerRight = () => <ThemeToggleButton />;

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.headerBg },
        headerTintColor: theme.headerTint,
        headerTitleStyle: { fontWeight: "bold", fontSize: 18 },
        headerShadowVisible: false,
        headerRight,
      }}
    >
      <Stack.Screen name="index" options={{ title: "Sign In" }} />
      <Stack.Screen name="RegisterScreen" options={{ title: "Register" }} />
      <Stack.Screen name="SetupScreen" options={{ title: "Profile Setup" }} />
      <Stack.Screen name="HomeScreen" options={{ title: "Homepage" }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppStack />
    </ThemeProvider>
  );
}
