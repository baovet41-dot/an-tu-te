# Ăn Tử Tế

App tính calo tiếng Việt: hiểu cơ thể, ghi bữa ăn, thức uống, vận động, uống đủ nước và theo dõi cân nặng. Dữ liệu chỉ lưu trên máy người dùng, không cần tài khoản, chạy được khi mất mạng.

**Mở app:** https://baovet41-dot.github.io/an-tu-te/

## Cài ra màn hình chính

- **iPhone:** mở link bằng Safari → nút Chia sẻ → **Thêm vào MH chính** → **Thêm**.
- **Android:** mở link bằng Chrome → dấu **⋮** → **Thêm vào màn hình chính** hoặc **Cài đặt ứng dụng**.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Toàn bộ app (giao diện, tính toán, dữ liệu món ăn) |
| `manifest.webmanifest`, `sw.js` | Cho phép cài lên màn hình chính và chạy khi mất mạng |
| `icons/` | Biểu tượng app |
| `img/` | Nhân vật nam/nữ (`m1–m8`, `f1–f8`), logo, nền trời, hình món ăn (`img/mon/`) |
| `nguon/` | Hình gốc: logo và nền do chủ app thiết kế, ảnh nhân vật gốc tạo bằng Gemini |

Số liệu trong app để tham khảo, không thay thế tư vấn y tế.
