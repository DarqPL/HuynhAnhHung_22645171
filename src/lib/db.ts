import * as SQLite from "expo-sqlite";

// 1. Dùng API Synchronous (đồng bộ) mới
// File 'habits.db' sẽ được tạo trong thư mục "SQLite" của ứng dụng
const db = SQLite.openDatabaseSync("habits.db");

/**
 * Khởi tạo cơ sở dữ liệu (phiên bản Synchronous).
 * Tạo bảng 'habits' nếu nó chưa tồn tại.
 */
export const initDb = () => {
  try {
    // 2. Dùng execSync để chạy lệnh SQL đồng bộ
    // Câu lệnh này sẽ thực thi ngay lập tức
    db.execSync(
      `CREATE TABLE IF NOT EXISTS habits (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        active INTEGER DEFAULT 1,
        done_today INTEGER DEFAULT 0,
        created_at INTEGER
      );`
    );
    console.log('Bảng "habits" đã được tạo hoặc đã tồn tại (Sync).');
  } catch (error) {
    console.error('Lỗi khi tạo bảng "habits" (execSync):', error);
    // Ném lỗi ra ngoài để file gọi nó (vd: _layout.tsx) có thể xử lý
    throw error;
  }
};

// Export db instance (đã là loại Sync)
export default db;
