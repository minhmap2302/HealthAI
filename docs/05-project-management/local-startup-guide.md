# HealthMate AI Vietnam — Hướng dẫn Khởi chạy Cục bộ (G0 Local Bootstrap)

> **Task ID:** `HM-DEV-001` · **Môi trường:** `G0 Local` (chỉ dữ liệu giả lập; không kết nối AI thực tế; **`F09 = LOCKED`**; **`V1 = 18+`**).

## 1. Điều kiện tiên quyết
- **JDK 21** (chạy Gradle/Backend; giữ nguyên JDK khác trên host nếu có).
- **Node.js `22.x`** & **`npm 10.x`**.
- **Docker Desktop** (`Docker Engine` + `Docker Compose v2+`) đang chạy.

## 2. Cấu hình Biến môi trường Cục bộ
```powershell
Copy-Item .env.example .env
# Chỉnh sửa MYSQL_PASSWORD và MYSQL_ROOT_PASSWORD trong .env (KHÔNG bao giờ commit .env vào Git)
```

## 3. Khởi chạy & Dừng Stack Cục bộ (Docker Compose)
```powershell
docker compose config --quiet
docker compose up -d --build
docker compose ps
# Dừng dịch vụ:
docker compose down
```
- **Frontend Web:** `http://127.0.0.1:5173`
- **Backend Health:** `http://127.0.0.1:8080/api/v1/health` và `http://127.0.0.1:8080/actuator/health`
- **MySQL (`8.4.13`):** Chỉ chạy trên mạng nội bộ `healthmate_internal`, **không mở cổng ra host**.

## 4. Lệnh Kiểm thử Cục bộ
- **Backend (dùng JDK 21 cục bộ):**
  ```powershell
  $env:JAVA_HOME = "C:\Users\Asus\.jdks\ms-21.0.11"
  cd backend
  .\gradlew.bat --version
  .\gradlew.bat --no-daemon test
  ```
- **Frontend:**
  ```powershell
  cd frontend
  npm ci
  npm run lint
  npm run typecheck
  npm run test
  npm run build
  ```

## 5. Giới hạn G0 & Xử lý Sự cố
- **Giới hạn bắt buộc:** `AiVisionPort` chỉ dùng `MockAiVisionAdapter` (`MOCK_ONLY`, `0` gọi Gemini/USDA); chưa có nghiệp vụ `F01–F08` đầy đủ; **`F09` bị khóa hoàn toàn (`LOCKED`)**; `db/migration` giữ trống cho `V1–V6` chính thức ở `HM-DEV-002` (Flyway test nằm cô lập tại `src/test/resources/db/bootstrap-test-migration`).
- **Sự cố thường gặp:** Nếu `docker compose up` báo lỗi pipe, mở **Docker Desktop** và đợi trạng thái *Engine running*; nếu thiếu `.env`, tạo lại từ `.env.example`; nếu cổng `8080` trên host bị dịch vụ khác chiếm dụng, đặt `BACKEND_HOST_PORT=18080` trong `.env` cục bộ (Frontend vẫn proxy nội bộ tới `http://backend:8080/api/`).
