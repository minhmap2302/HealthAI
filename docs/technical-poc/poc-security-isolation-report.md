# Báo Cáo Thực Nghiệm POC Bảo Mật Cách Ly (`HM-POC-004` / `POC-SEC-01`)

## 1. Thông tin kiểm soát

| Thuộc tính | Giá trị |
|---|---|
| **Task ID / POC ID** | `HM-POC-004` (`P0`) · `POC-SEC-01` |
| **Phiên bản / Ngày chạy** | `1.0` · `15/12/2026` (`2026-12-15T05:57:18.560Z`) |
| **Trạng thái thực nghiệm** | **`PASS` (Isolated Prototype Verification — `19/19` assertions đạt)** |
| **Trạng thái nghiệm thu PO** | `Pending Product Owner Final Acceptance` |
| **Baseline & Branch** | `22f6a27af1edb4cb4837d91f30faed6ea394c4ea` · `test/fast-track-batch-02-technical-validation` |
| **Môi trường thực thi** | `Node.js v22.18.0` (built-in `node:http`, `node:crypto`, `node:fs`, `node:assert/strict`), `100%` offline trong sandbox, bind duy nhất `127.0.0.1` cổng tạm và đóng sạch sau test |
| **Mã tái lập & Fixture** | [poc-sec-verify.mjs](../../poc/scripts/poc-sec-verify.mjs) · [synthetic-exif-sample.jpg](../../poc/fixtures/synthetic-exif-sample.jpg) (`238 bytes`) |
| **Lệnh tái lập** | `node poc/scripts/poc-sec-verify.mjs` |
| **Chi phí & API bên ngoài** | `0 VNĐ` · `0` kết nối mạng ngoài |

> **Ranh giới đánh giá bắt buộc:** `POC-SEC-01 PASS` chỉ chứng minh mẫu kiểm soát ở mức **Isolated Local Prototype**; **KHÔNG** chứng minh tuân thủ đầy đủ `SEC01–SEC11`, **KHÔNG** thay thế Application Integration Test trên Spring Security/MySQL ở Phase 5–6, và **KHÔNG** tương đương Final Security Release Gate.

---

## 2. Tóm tắt kết quả thực nghiệm (`19/19 PASS`)

| Nhóm kiểm thử | Số assertion | PASS | FAIL | Kết quả tóm tắt |
|---|---:|---:|---:|---|
| **1. Ownership / BOLA Isolation** | `10` | `10` | `0` | Tài khoản `user-a` & `user-b` đọc/xuất được dữ liệu của chính mình (`200`); mọi truy cập đọc/sửa/xóa/xuất chéo và giả mạo `userId` qua query/body/header đều bị chặn (`403`); thiếu token bị chặn (`401`). |
| **2. Image Validation, EXIF Removal & Non-Retention** | `6` | `6` | `0` | Ảnh JPEG tổng hợp (`238 bytes`, `1` segment `APP1` EXIF) sau xử lý còn `141 bytes`, **`0` segment `APP1`**, **`0` canary EXIF**, giữ cấu trúc JPEG hợp lệ (`8x8`, `SOF0` + `EOI`) và **`0` tệp tạm còn lại trên đĩa**. Tệp giả magic bytes (`400`), sai MIME (`415`), quá `5 MB` (`413`), cắt cụt (`400`) đều bị chặn. |
| **3. Structured Log Redaction** | `3` | `3` | `0` | Toàn bộ `19` dòng log JSON phát sinh từ prototype chứa **`0` rò rỉ** trên `6/6` nhóm canary tổng hợp (Bearer token, API key, email hồ sơ, chuỗi sức khỏe, metadata EXIF, lỗi upstream), đồng thời giữ đủ trường chẩn đoán an toàn (`timestamp`, `requestId`, `method`, `route`, `statusCode`, `latencyMs`, `errorCode`). |
| **Tổng cộng (`POC-SEC-01`)** | **`19`** | **`19`** | **`0`** | **`PASS` (Isolated Prototype)** |

---

## 3. Chi tiết kết quả từng ca kiểm thử

### 3.1. Ownership / BOLA Isolation (`SEC-OWN-01..10`)

| Case ID | Kịch bản kiểm thử | Kỳ vọng | Thực tế | Kết quả |
|---|---|---|---|---|
| `SEC-OWN-01` | `user-a` đọc tài nguyên của mình (`GET /api/v1/meals/meal-a1`) | `200`, `ownerId=user-a` | `200`, `resourceId=meal-a1` | `PASS` |
| `SEC-OWN-02` | `user-b` đọc tài nguyên của mình (`GET /api/v1/meals/meal-b1`) | `200`, `ownerId=user-b` | `200`, `resourceId=meal-b1` | `PASS` |
| `SEC-OWN-03` | `user-a` đọc tài nguyên của `user-b` (`GET /api/v1/meals/meal-b1`) | `403 FORBIDDEN_OWNERSHIP`, không lộ data | `403 FORBIDDEN_OWNERSHIP` | `PASS` |
| `SEC-OWN-04` | `user-b` đọc tài nguyên của `user-a` (`GET /api/v1/meals/meal-a1`) | `403 FORBIDDEN_OWNERSHIP`, không lộ data | `403 FORBIDDEN_OWNERSHIP` | `PASS` |
| `SEC-OWN-05` | `user-a` sửa tài nguyên của `user-b` (`PUT /api/v1/meals/meal-b1`) | `403`, dữ liệu `meal-b1` nguyên vẹn | `403`, `resourceIntact=true` | `PASS` |
| `SEC-OWN-06` | `user-a` xóa tài nguyên của `user-b` (`DELETE /api/v1/meals/meal-b1`) | `403`, `meal-b1` vẫn tồn tại | `403`, `resourceStillExists=true` | `PASS` |
| `SEC-OWN-07` | `user-a` xuất dữ liệu chéo (`GET /api/v1/exports?userId=user-b`) | `403 FORBIDDEN_CROSS_ACCOUNT_EXPORT` | `403 FORBIDDEN_CROSS_ACCOUNT_EXPORT` | `PASS` |
| `SEC-OWN-08` | `user-a` xuất dữ liệu hợp lệ (`GET /api/v1/exports`) | `200`, chỉ gồm bản ghi `user-a` (`0` bản ghi lạ) | `200`, `exportedCount=1`, `foreignCount=0` | `PASS` |
| `SEC-OWN-09` | Truy cập không có Bearer token (`GET /api/v1/meals/meal-a1`) | `401 UNAUTHORIZED` | `401 UNAUTHORIZED` | `PASS` |
| `SEC-OWN-10` | Giả mạo `userId=user-b` trong JSON body (`POST /api/v1/meals`) & header `X-User-Id` | `[403, 403]` | `[403, 403]` | `PASS` |

### 3.2. Image Validation, EXIF Removal & Non-Retention (`SEC-IMG-01..06`)

| Case ID | Kịch bản kiểm thử | Kỳ vọng | Thực tế | Kết quả |
|---|---|---|---|---|
| `SEC-IMG-01` | Tiền kiểm fixture [synthetic-exif-sample.jpg](../../poc/fixtures/synthetic-exif-sample.jpg) | JPEG hợp lệ (`FF D8..FF D9`) + có `SYNTHETIC_CAM`, `SYNTHETIC_GPS_0_0` | `238 bytes`, `hasMagicBytes=true`, `hasSyntheticExif=true` | `PASS` |
| `SEC-IMG-02` | Upload JPEG hợp lệ (`POST /api/v1/scanner/validate`) | `200`, `app1: 1→0`, `exifCanaryAfter=false`, JPEG vẫn hợp lệ (`8x8`), `0` tệp trên đĩa | `200`, `238→141 bytes`, `app1: 1→0`, `sanitizedValidJpeg=true`, `residualTempFilesOnDisk=0` | `PASS` |
| `SEC-IMG-03` | Văn bản giả danh `image/jpeg` | `400 INVALID_MAGIC_BYTES` | `400 INVALID_MAGIC_BYTES` | `PASS` |
| `SEC-IMG-04` | JPEG thật gửi với `Content-Type: text/plain` | `415 DISALLOWED_MIME_TYPE` | `415 DISALLOWED_MIME_TYPE` | `PASS` |
| `SEC-IMG-05` | Tệp vượt ngưỡng `5 MB` | `413 FILE_TOO_LARGE` | `413 FILE_TOO_LARGE` | `PASS` |
| `SEC-IMG-06` | JPEG cắt cụt thiếu `EOI` | `400 MISSING_EOI_MARKER` | `400 MISSING_EOI_MARKER` | `PASS` |

### 3.3. Structured Log Redaction (`SEC-LOG-01..03`)

- **6 lớp canary tổng hợp đã thử nghiệm** *(không dùng secret/PII thật)*: Bearer JWT tổng hợp, khóa API giả dạng `AIzaSySYNTHETIC_CANARY_KEY_...`, email giả `synthetic.user@example.invalid`, chuỗi triệu chứng giả `CANARY_HEALTH_CHEST_PAIN_88KG`, `SYNTHETIC_CAM`, `SYNTHETIC_GPS_0_0` và chuỗi lỗi upstream giả lập.
- **Kết quả đo thực tế:** `19/19` dòng log JSON phát sinh có **`0` rò rỉ canary** (`SEC-LOG-02`: `PASS`), đồng thời giữ nguyên đầy đủ metadata vận hành an toàn (`SEC-LOG-03`: `PASS`), ví dụ bản ghi thực tế từ ca lỗi `502`:
  ```json
  {"timestamp":"2026-12-15T05:57:18.557Z","requestId":"216313a9-6d1b-4636-8afc-92c19a14942f","method":"POST","route":"/api/v1/canary-log-test","statusCode":502,"latencyMs":0.36,"errorCode":"UPSTREAM_AI_UNAVAILABLE","authorization":"[REDACTED]","apiKey":"[REDACTED]","healthPayload":"[REDACTED]","exifMeta":"[REDACTED]","upstreamError":"Upstream 502 while calling key=[REDACTED] auth=[REDACTED]"}
  ```

---

## 4. Giới hạn còn lại & Tác động sang Thiết kế Kiến trúc (`HM-ARCH-003`)

1. **Giới hạn xóa EXIF:** Gỡ các segment metadata (`APP1`/`APP2`/`APP13`/`COM`) loại bỏ EXIF/XMP/IPTC/comment trong JPEG, **nhưng không loại bỏ thông tin nhạy cảm nằm trực tiếp trong điểm ảnh** (khuôn mặt, đơn thuốc, CCCD trong khung hình) hay kỹ thuật giấu tin (steganography), và chưa kiểm thử định dạng `PNG`/`WebP`. Trong Spring Boot production, cần **re-encode toàn bộ pixel bằng thư viện ảnh an toàn** (không chỉ strip header) + đặt giới hạn chiều rộng/cao pixel để chống decompression bomb.
2. **Giới hạn Ownership & Auth:** Prototype dùng HMAC token trong bộ nhớ; ở Phase 3/5 cần tích hợp Spring Security JWT + refresh token rotation/revocation, password hashing (`BCrypt`/`Argon2`), rate limiting, CORS chặt chẽ, kiểm tra ownership ở **cả tầng Service lẫn Repository (`WHERE id = :id AND user_id = :authUserId`)**, và kiểm thử tích hợp đủ `SEC01–SEC11`.
3. **Giới hạn Log Redaction:** Redactor dựa trên allowlist + regex bảo vệ lớp ứng dụng; ở production cần cấu hình thêm tầng Logback/SLF4J masking filter, tắt log HTTP body/query mặc định tại reverse proxy (Caddy) và Spring Web, kiểm tra cả exception stack trace của SDK AI bên thứ ba.
