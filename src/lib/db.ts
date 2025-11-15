import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("habitsss.db");

/**
 * Khởi tạo cơ sở dữ liệu (phiên bản Synchronous).
 * Tạo bảng 'habits' và seed dữ liệu mẫu nếu bảng trống.
 */
export const initDb = () => {
  try {
    // 1. (Từ Câu 1) Tạo bảng nếu chưa tồn tại (Dùng execSync là đúng)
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
    console.log('Bảng "habits" đã được kiểm tra/tạo (Sync).');

    // 2. (Mới - Câu 2) Kiểm tra xem bảng có trống không
    const countResult = db.getFirstSync<{ count: number }>(
      "SELECT COUNT(*) as count FROM habits"
    );

    // 3. Nếu bảng trống (count = 0), thêm dữ liệu mẫu
    if (countResult && countResult.count === 0) {
      console.log('Bảng "habits" đang trống. Thêm dữ liệu mẫu...');

      db.withTransactionSync(() => {
        const now = Date.now();

        // SỬA LỖI: Dùng db.runSync() thay vì db.execSync() cho INSERT
        // Thói quen mẫu 1
        db.runSync(
          `INSERT INTO habits (title, description, created_at) VALUES (?, ?, ?)`,
          ["Uống 2 lít nước", "Nhớ uống đủ nước mỗi ngày", now]
        );

        // SỬA LỖI: Dùng db.runSync()
        // Thói quen mẫu 2
        db.runSync(
          `INSERT INTO habits (title, description, created_at) VALUES (?, ?, ?)`,
          ["Đi bộ 15 phút", "Vận động nhẹ sau bữa tối", now]
        );

        // SỬA LỖI: Dùng db.runSync()
        // Thói quen mẫu 3 (thêm)
        db.runSync(
          `INSERT INTO habits (title, description, created_at) VALUES (?, ?, ?)`,
          ["Đọc sách 20 phút", "Đọc sách trước khi ngủ", now]
        );
      });

      console.log("Đã thêm 3 thói quen mẫu vào cơ sở dữ liệu.");
    } else {
      // Nếu bảng đã có dữ liệu
      console.log(
        `Bảng "habits" đã có ${countResult?.count} hàng. Bỏ qua seeding.`
      );
    }
  } catch (error) {
    console.error("Lỗi khi khởi tạo hoặc seed DB:", error);
    // Ném lỗi ra ngoài để file gọi nó (vd: _layout.tsx) có thể xử lý
    throw error;
  }
};

// Export db instance (đã là loại Sync)
export default db;
