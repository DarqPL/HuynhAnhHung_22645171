import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Pressable, // Dùng để tạo item có thể nhấn
  SafeAreaView, // Đảm bảo UI không bị che bởi tai thỏ, notch
} from "react-native";
import { useFocusEffect } from "expo-router"; // Hook để tải lại data khi focus
// SỬA LỖI ĐƯỜNG DẪN:
// Dựa trên các lỗi trước, thư mục 'app' của bạn nằm trong 'src'.
// Chúng ta cần 3 dấu chấm (../../../) để đi từ 'src/app/(tabs)' ra thư mục gốc.
// Dùng icon 'check' từ @expo/vector-icons (thường có sẵn)
import { Feather } from "@expo/vector-icons";
import db from "@/lib/db";

// 1. Định nghĩa Type cho thói quen (giống cấu trúc DB)
interface Habit {
  id: number;
  title: string;
  description: string | null;
  active: number; // 1 = active, 0 = inactive
  done_today: number; // 1 = done, 0 = not done
  created_at: number | null;
}

export default function HabitListScreen() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  // 2. (Dùng useFocusEffect) Hàm tải dữ liệu từ SQLite
  // Dùng useCallback để tránh re-render không cần thiết
  const loadHabits = useCallback(() => {
    setLoading(true);
    try {
      // Dùng API Sync: getAllSync để lấy tất cả bản ghi
      // Sắp xếp theo ID giảm dần (mới nhất lên đầu)
      const allHabits = db.getAllSync<Habit>(
        "SELECT * FROM habits ORDER BY id DESC"
      );
      setHabits(allHabits);
    } catch (error) {
      console.error("Lỗi khi tải thói quen:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // useFocusEffect sẽ chạy mỗi khi màn hình này được focus
  // (Tốt hơn useEffect([]) chỉ chạy 1 lần)
  useFocusEffect(loadHabits);

  // 3. (UI) Component để render 1 item trong FlatList
  const renderHabitItem = ({ item }: { item: Habit }) => (
    <View
      className="bg-white p-4 rounded-lg mb-3 shadow-sm flex-row items-center justify-between"
      style={{ elevation: 1 }} // Thêm shadow cho Android
    >
      {/* Cột Title và Description */}
      <View className="flex-1 pr-3">
        <Text className="text-lg font-semibold text-gray-800">
          {item.title}
        </Text>
        {item.description && (
          <Text className="text-sm text-gray-500 mt-1" numberOfLines={1}>
            {item.description}
          </Text>
        )}
      </View>

      {/* Cột Checkbox (trạng thái done_today) */}
      <Pressable
        // (Chúng ta sẽ thêm logic onDonPress ở Câu 4/5)
        className={`
          w-7 h-7 rounded-full border-2 justify-center items-center 
          ${
            item.done_today === 1
              ? "bg-green-500 border-green-500" // Đã xong
              : "bg-white border-gray-300" // Chưa xong
          }
        `}
      >
        {item.done_today === 1 && (
          <Feather name="check" size={16} color="white" />
        )}
      </Pressable>
    </View>
  );

  // 4. (UI) Trạng thái Loading
  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  // 5. (UI) Màn hình chính
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="p-4 flex-1">
        <Text className="text-3xl font-bold text-gray-900 mb-5 pt-4">
          Thói quen
        </Text>

        <FlatList
          data={habits}
          renderItem={renderHabitItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 20 }}
          // 6. (Empty State) Hiển thị khi không có dữ liệu
          ListEmptyComponent={() => (
            <View className="mt-20 flex-1 justify-center items-center">
              <Text className="text-base text-gray-500">
                Chưa có thói quen nào,
              </Text>
              <Text className="text-base text-gray-500 mt-1">
                hãy thêm một thói quen mới!
              </Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}
