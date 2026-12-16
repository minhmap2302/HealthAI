# HealthMate AI Vietnam — Kiến trúc Hệ thống (`HM-ARCH-001`)

| Thuộc tính | Giá trị |
|---|---|
| **Task ID** | `HM-ARCH-001` — System Architecture (Modular Monolith + Dual-Mode Vision) |
| **Phiên bản / Ngày** | `0.2` · `16/12/2026` |
| **Trạng thái** | `PO CONDITIONALLY ACCEPTED — DESIGN BASELINE (POC-DEC-70, 16/12/2026)` · `POC-DEPENDENT ITEMS REMAIN PROVISIONAL / TBD` |
| **Project Owner** | Nguyễn Tiến Minh |
| **Nguồn tham chiếu** | `AGENTS.md`, `mvp-specification.md` v0.2, `D04`, `D06`, `POC-DEC-63/65`, `ADJ-01..06` |

---

## 1. Kiến trúc Tổng thể & Stack Ứng viên (`Provisional / TBD`)
- **Phong cách:** **Modular Monolith** (1 Spring Boot API chia module chặt + 1 React SPA Mobile-first responsive + 1 MySQL trên Docker private network). Không microservice, không message broker, không Kubernetes, không Vector DB trong V1.
- **Stack ứng viên:** Java 21, Spring Boot (`3.x TBD`), Spring Security, Spring Data JPA, Flyway, Spring AI (`TBD`), MySQL (`8.x TBD`), React + TypeScript + Tailwind CSS (`TBD`), Docker, Caddy (HTTPS), GitHub Actions.
- **Cô lập AI Provider:** Nghiệp vụ chỉ gọi qua interface `AiVisionPort`. Không khóa cứng provider sản xuất trước khi chốt Batch 02 POC và không tự động chuyển đổi provider ngầm.

## 2. Sơ đồ Ngữ cảnh & Luồng Dual-Mode (Mermaid)

```mermaid
flowchart LR
    U["Người dùng 18+ (Mobile/Desktop Web)"] -->|HTTPS| CADDY["Caddy TLS Proxy"]
    CADDY --> FE["React + TS + Tailwind SPA (Quick / Detailed UI)"]
    CADDY -->|/api/v1/*| BE["Spring Boot Modular Monolith"]
    BE -->|Private Net| DB[("MySQL 8.x (Dataset A/B + User Data)")]
    BE -->|1 Initial Call: Stripped EXIF, No PII| AI["External AI Vision Provider via AiVisionPort (TBD)"]
    FE -.->|Mode Switch / Edits: 0 AI Calls| BE
```

## 3. Phân tách Module & Trách nhiệm (`vn.healthmate.api`)

| Module | Trách nhiệm chính | Quy tắc phụ thuộc & An toàn |
|---|---|---|
| `auth` | Đăng ký `18+`, đăng nhập, hash mật khẩu, quản lý `refresh_tokens` (hash at rest, rotation, reuse detection, family invalidation), rate limit (`F01`) | Cung cấp `CurrentUserPrincipal`; không module nào tin `userId` client |
| `profile` | `HealthProfile` tối thiểu & tính `BMI/BMR/TDEE` (`F02`, `F03`) | Chặn giảm cân cực đoan (`BR-24`), giữ `null` khi thiếu dữ liệu |
| `nutrition` | Quản lý **Dataset A** (`food_portions`) & **Dataset B** (`foods` `PER_100G`/`PER_100ML`, `recipes`), tìm kiếm tiếng Việt có/không dấu, **`NutritionRecalculationService`** tất định (`F04`) | Hoàn toàn độc lập `ai`; không suy diễn mật độ `ml ↔ g` nếu thiếu `density_g_per_ml`; không thay `null` bằng `0` |
| `ai.adapter` | `AiVisionPort`: kiểm tra MIME/magic bytes/`<=5 MB`, xóa EXIF, không lưu ảnh gốc, gọi **1 lượt AI** trả `dishCandidates[]` + `ingredientCandidates[]`, kiểm tra JSON schema (`F05`) | Chỉ trả ứng viên `NEEDS_CONFIRMATION`/`UNKNOWN`/`NOT_FOOD`; **không** có quyền ghi DB nhật ký; `HTTP 429` dừng ngay (`0` retry) |
| `diary` | Xác nhận cuối cùng (`confirm-ai` / manual), cưỡng chế chống đếm trùng theo `dish_group_id` (`WHOLE_DISH` XOR `INGREDIENT_COMPONENTS`), lưu `quantity_origin` & `nutrient_snapshots` bất biến (`F06`) | Luôn tính lại tất định từ `nutrition` khi confirm (`ADJ-06`); không tin tổng Frontend |
| `weight` | Theo dõi cân nặng & xu hướng (`F07`) | Ownership chặt, chặn ngày tương lai (`BR-21`) |
| `dashboard` | Tổng hợp ngày/tuần tách biệt tổng đầy đủ / tổng một phần / `null` (`F08`, `ADJ-06`) | Read-only trên `nutrient_snapshots` đã xác nhận |
| `quota` | Cưỡng chế **Product Quota** (`2` ảnh + `3` chat/ngày) & cảnh báo trần `500k VNĐ/tháng` | Độc lập với Provider Quota; chặn gọi AI trước `ai.adapter` |
| `ai.assistant` | Khung chờ `F09` — **`feature.f09.enabled=false` (`LOCKED`)** | Không expose endpoint công khai |
| `privacy` | Consent theo mục đích, rút consent AI tức thì, xuất dữ liệu, xóa tài khoản cứng, log redaction & audit | Không log ảnh, PII, token, mật khẩu |

## 4. Kiến trúc Chuyển Chế độ & Tối ưu Chi phí (`ADJ-04`, `ADJ-06`)
1. **1 lần quét = 1 lượt gọi AI:** Phản hồi nhận diện chứa đủ `dishCandidates[]` (Quick Scan) và `ingredientCandidates[]` (Detailed Scan) kèm `draftToken` tạm thời (TTL ngắn trong bộ nhớ hoặc client state, **không lưu ảnh gốc**).
2. **Đổi chế độ (`Quick ↔ Detailed`) & Chỉnh sửa = `0` lượt gọi Gemini:** Mọi thao tác đổi chế độ, đổi phân số suất, sửa gram/ml, thêm/xóa nguyên liệu chỉ gọi **`POST /api/v1/nutrition/recalculate`** (đã xác thực, kiểm tra ownership nếu có server-side draft, tính toán tất định, **không ghi DB nhật ký**).
3. **Không bịa phân rã:** Nếu món không có công thức đã duyệt trong `recipes`, Detailed Scan chỉ hiển thị nguyên liệu AI nhận diện được hoặc cho phép người dùng tự thêm; nếu dùng công thức tham chiếu, phải gắn nhãn *"Ước tính từ công thức tham chiếu"* thay vì nguyên liệu cân đo thật.
4. **Ranh giới Tin cậy (`SEC01–SEC11`):** Caddy TLS (`80/443`) → Spring Security & Ownership check → MySQL private network (không mở port công khai, backup mã hóa `SEC10`) → `AiVisionPort` tối thiểu hóa payload & redaction log.
