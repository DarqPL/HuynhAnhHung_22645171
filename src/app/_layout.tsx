import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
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

export default function RootLayout() {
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

  // 2. KHÔNG CẦN TẢI FONT NỮA - ĐÃ XÓA useFonts, SplashScreen,
  // và các useEffect liên quan đến 'loaded' và 'error'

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
