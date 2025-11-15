import FontAwesome from "@expo/vector-icons/FontAwesome";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { useColorScheme } from "react-native";

// Import hàm initDb (bây giờ là sync)
import { initDb } from "../lib/db";

// Import NativeWind's CSS
import "../global.css";

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from "expo-router";

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: "(tabs)",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    // SỬA LỖI: Chúng ta chỉ cần dùng ...FontAwesome.font
    ...FontAwesome.font,
  });

  // 1. CẬP NHẬT: Khởi tạo cơ sở dữ liệu (Sync)
  useEffect(() => {
    try {
      // Gọi trực tiếp hàm sync
      initDb();
      console.log("Khởi tạo cơ sở dữ liệu thành công từ Layout (Sync)");
    } catch (err) {
      console.error("Lỗi khởi tạo DB từ Layout (Sync):", err);
      // Xử lý lỗi nếu cần
    }
  }, []); // Chạy 1 lần khi component mount

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* <Stack.Screen name="modal" options={{ presentation: 'modal' }} /> */}
      </Stack>
    </ThemeProvider>
  );
}
