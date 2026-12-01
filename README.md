# Cảnh báo Fresh 7 ngày — Web app (iOS + Android)

## Đưa lên GitHub Pages
1. Tạo repo mới (ví dụ `canh-bao-fresh`).
2. Tải **toàn bộ file và thư mục `splash/`** trong gói này lên nhánh `main` (giữ nguyên cấu trúc).
3. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
4. Sau 1–2 phút mở `https://<tên-github>.github.io/canh-bao-fresh/`.

## Cài lên màn hình chính
- **iPhone / iPad (Safari):** nút Chia sẻ → *Thêm vào Màn hình chính*. Icon lấy từ `apple-touch-icon.png`, màn hình chờ lấy từ `splash/`.
- **Android (Chrome):** menu ⋮ → *Cài đặt ứng dụng* (hoặc *Thêm vào màn hình chính*). Icon tự bo theo launcher nhờ `icon-maskable-*.png`; Android 13+ dùng `icon-monochrome-512.png` cho icon theo chủ đề.

## Các file icon
| File | Dùng cho |
|---|---|
| `icon.svg`, `icon-1024.png` | Logo gốc, bo góc (in ấn, avatar) |
| `icon-192.png`, `icon-512.png` | Icon web/PWA thường |
| `icon-maskable-192/512.png`, `icon-maskable.svg` | Android (tràn viền, launcher tự cắt) |
| `icon-monochrome-512.png`, `icon-monochrome.svg` | Android 13+ icon theo chủ đề |
| `apple-touch-icon.png` (180), `-167.png` | iPhone, iPad (iOS tự bo góc) |
| `favicon.ico`, `favicon-16/32/48.png` | Tab trình duyệt |
| `splash/*.png` | Màn hình chờ iPhone (6 kích thước) |

Nếu đổi logo, tạo lại icon rồi tăng số phiên bản `fresh7-v2` trong `sw.js` để máy cập nhật.
