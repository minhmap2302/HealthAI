# HealthMate AI Vietnam — Thiết kế Cơ sở Dữ liệu (`HM-ARCH-002`)

| Thuộc tính | Giá trị |
|---|---|
| **Task ID** | `HM-ARCH-002` — Database Design (Dual-Mode ERD, `food_portions`, `dish_groups`, `refresh_tokens`) |
| **Phiên bản / Ngày** | `0.2` · `16/12/2026` |
| **Trạng thái** | `PO CONDITIONALLY ACCEPTED — DESIGN BASELINE (POC-DEC-70, 16/12/2026)` · `POC-DEPENDENT ITEMS REMAIN PROVISIONAL / TBD` |
| **Project Owner** | Nguyễn Tiến Minh |
| **Nguồn tham chiếu** | `AGENTS.md`, `mvp-specification.md` v0.2, `system-architecture.md` v0.2, `BR-01..30`, `D03`, `D06`, `ADJ-01..06` |
| **Ghi chú** | Chỉ thiết kế logic — **không tạo file SQL migration thực tế**. Thời hạn log/backup (`30 ngày`) giữ `TBD` chờ Legal Review. |

---

## 1. Sơ đồ ERD Logic (Mermaid)

```mermaid
erDiagram
    users ||--o{ refresh_tokens : holds
    users ||--o{ consent_records : gives
    users ||--o| health_profiles : owns
    users ||--o{ food_entries : logs
    users ||--o{ weight_records : tracks
    users ||--o{ ai_scan_metadata : triggers
    users ||--o{ quota_usage : consumes
    users ||--o{ audit_logs : generates
    users ||--o{ data_export_deletion_requests : submits
    nutrition_sources ||--o{ foods : provides
    nutrition_sources ||--o{ food_portions : provides
    foods ||--o{ food_portions : has_servings
    recipes ||--o{ food_portions : has_servings
    recipes ||--o{ recipe_ingredients : contains
    foods ||--o{ recipe_ingredients : used_in
    food_entries ||--o{ meal_dish_groups : groups
    meal_dish_groups ||--o{ food_entry_components : contains
    food_entries ||--|| nutrient_snapshots : freezes
```

## 2. Đặc tả Bảng & Ràng buộc Cốt lõi (MySQL `8.x TBD`, `utf8mb4_unicode_ci`)

| Bảng | Khóa chính & Khóa ngoại | Các cột cốt lõi & Kiểu dữ liệu | Unique / Index & Quy tắc nghiệp vụ |
|---|---|---|---|
| **`users`** | `id BIGINT PK` | `email VARCHAR(255) NOT NULL`, `password_hash VARCHAR(255) NOT NULL`, `age_confirmed_18_plus BOOLEAN NOT NULL`, `account_status ENUM('ACTIVE','DELETION_PENDING','DELETED')`, `created_at`, `updated_at` | `UNIQUE(email)`. Cấm CCCD/địa chỉ/bệnh án (`BR-06`) |
| **`refresh_tokens`** | `id BIGINT PK`, `user_id FK → users(id)` | `token_family_id CHAR(36) NOT NULL`, `token_hash CHAR(64) NOT NULL`, `expires_at TIMESTAMP NOT NULL`, `rotated_at TIMESTAMP NULL`, `revoked_at TIMESTAMP NULL`, `replaced_by_token_id BIGINT NULL`, `created_at TIMESTAMP NOT NULL` | `UNIQUE(token_hash)`, `INDEX(user_id, token_family_id)`. **Không lưu plaintext**; xem Mục 3 về rotation & reuse detection |
| **`consent_records`** | `id BIGINT PK`, `user_id FK` | `purpose ENUM('CORE_SERVICE','AI_VISION','AI_ASSISTANT')`, `policy_version VARCHAR(32)`, `granted BOOLEAN`, `recorded_at`, `revoked_at NULL` | `INDEX(user_id, purpose, recorded_at)`. Append-only |
| **`health_profiles`** | `id BIGINT PK`, `user_id FK` | `birth_year SMALLINT`, `biological_sex ENUM('MALE','FEMALE','PREFER_NOT_TO_SAY')`, `height_cm DECIMAL(5,1)`, `current_weight_kg DECIMAL(5,1)`, `activity_level VARCHAR(32)`, `goal_type VARCHAR(32)`, `updated_at` | `UNIQUE(user_id)`. Biên `BR-05`, tuổi `>= 18` |
| **`nutrition_sources`** | `id BIGINT PK` | `source_code VARCHAR(64)`, `name VARCHAR(160)`, `license VARCHAR(64)`, `source_url VARCHAR(512)`, `version_tag VARCHAR(64)`, `retrieved_at TIMESTAMP`, `reuse_status ENUM('APPROVED','PENDING','BLOCKED')` | `UNIQUE(source_code, version_tag)` |
| **`foods`** *(Dataset B)* | `id BIGINT PK`, `source_id FK` | `name_vi VARCHAR(160)`, `name_vi_normalized VARCHAR(160)`, `name_en VARCHAR(160)`, `aliases_json JSON NULL`, `source_record_id VARCHAR(64)`, `preparation_state ENUM('RAW','COOKED','DRY','READY_TO_USE')`, `reference_basis ENUM('PER_100G','PER_100ML') DEFAULT 'PER_100G'`, `reference_version VARCHAR(32) NOT NULL`, `density_g_per_ml DECIMAL(6,3) NULL`, `density_source_ref VARCHAR(255) NULL`, `energy_kcal DECIMAL(8,2) NULL`, `protein_g DECIMAL(8,2) NULL`, `carbohydrate_g DECIMAL(8,2) NULL`, `fat_g DECIMAL(8,2) NULL`, `sugar_g DECIMAL(8,2) NULL`, `fiber_g DECIMAL(8,2) NULL`, `sodium_mg DECIMAL(8,2) NULL`, `verification_status VARCHAR(32)` | `INDEX(name_vi_normalized)`, `UNIQUE(source_id, source_record_id, preparation_state, reference_basis, reference_version)` (cho phép `PER_100G` và `PER_100ML` cùng tồn tại trên 1 thực phẩm mà không xung đột). `CHECK (density_g_per_ml IS NULL OR density_source_ref IS NOT NULL)` (bắt buộc nguồn mật độ xác minh). Tính trực tiếp `PER_100ML` không cần mật độ; quy đổi `ml ↔ g` bắt buộc có `density_g_per_ml`; thiếu = `NULL`, cấm thay `sugar` cho `carb` (`ADJ-01`) |
| **`food_portions`** *(Dataset A — `ADJ-01`, `REV-06`)* | `id BIGINT PK`, `food_id FK NULL`, `recipe_id FK NULL`, `source_id FK` | `unit_code VARCHAR(32)`, `serving_label_vi VARCHAR(80)`, `equivalent_grams DECIMAL(8,2) NULL`, `equivalent_ml DECIMAL(8,2) NULL`, `nutrition_basis ENUM('PER_SERVING','PER_100G','PER_100ML') DEFAULT 'PER_SERVING'`, `energy_kcal DECIMAL(8,2) NULL`, `protein_g DECIMAL(8,2) NULL`, `carbohydrate_g DECIMAL(8,2) NULL`, `fat_g DECIMAL(8,2) NULL`, `sugar_g DECIMAL(8,2) NULL`, `fiber_g DECIMAL(8,2) NULL`, `sodium_mg DECIMAL(8,2) NULL`, `estimation_method VARCHAR(64)`, `verification_status VARCHAR(32)`, `reference_version VARCHAR(32) NOT NULL`, `retrieved_at TIMESTAMP` | `CHECK ((food_id IS NOT NULL AND recipe_id IS NULL) OR (food_id IS NULL AND recipe_id IS NOT NULL))`. `UNIQUE(food_id, recipe_id, unit_code, reference_version)`. Giữ `equivalent_grams/ml = NULL` nếu thiếu căn cứ. **`REV-06`:** Chỉ cho phép chỉnh gram nguyên món ở Quick Scan khi `equivalent_grams IS NOT NULL` hoặc có bản ghi `foods` `PER_100G` tương thích |
| **`recipes` & `recipe_ingredients`** | `recipes.id PK`; `recipe_ingredients(recipe_id FK, food_id FK)` | `recipes`: `name_vi`, `name_vi_normalized`, `aliases_json`, `version`, `cooked_yield_grams DECIMAL(8,2)`, `servings_count`, `review_status`; `recipe_ingredients`: `edible_quantity DECIMAL(8,2)`, `quantity_unit ENUM('G','ML')`, `preparation_state` | Dùng `cooked_yield_grams` khi quy đổi `100 g` món chín (`BR-11`) |
| **`food_entries`** | `id BIGINT PK`, `user_id FK` | `consumed_at TIMESTAMP`, `meal_type ENUM('BREAKFAST','LUNCH','DINNER','SNACK')`, `entry_source ENUM('MANUAL','AI_ASSISTED_CONFIRMED')`, `idempotency_key VARCHAR(64) NULL`, `user_confirmed BOOLEAN NOT NULL`, `estimation_flag BOOLEAN NOT NULL`, `created_at`, `updated_at` | `INDEX(user_id, consumed_at)`, `UNIQUE(user_id, idempotency_key)`. Chỉ lưu khi `user_confirmed = TRUE` |
| **`meal_dish_groups`** *(`ADJ-02` Anti-Double-Counting)* | `id BIGINT PK`, `food_entry_id FK → food_entries(id)` | `display_order SMALLINT`, `dish_label_vi VARCHAR(160)`, `active_representation ENUM('WHOLE_DISH','INGREDIENT_COMPONENTS') NOT NULL` | `INDEX(food_entry_id)`. **Một bữa ăn gồm nhiều `meal_dish_groups` độc lập**; mỗi group chỉ chấp nhận **1** biểu diễn loại trừ nhau |
| **`food_entry_components`** *(`ADJ-02`, `ADJ-03`, `REV-01`)* | `id BIGINT PK`, `dish_group_id FK → meal_dish_groups(id)`, `food_id FK NULL`, `recipe_id FK NULL`, `food_portion_id FK NULL` | `component_level ENUM('WHOLE_DISH','INGREDIENT') NOT NULL`, `display_name_vi VARCHAR(160)`, `quantity_status ENUM('CONFIRMED_NUMERIC','UNKNOWN_EXCLUDED_FROM_TOTAL') NOT NULL`, `quantity_value DECIMAL(8,2) NULL`, `quantity_unit ENUM('SERVING','G','ML') NULL`, `preparation_state VARCHAR(32) NULL`, `quantity_origin ENUM('STANDARD_PORTION','AI_ESTIMATED_CONFIRMED','USER_EDITED_ESTIMATE','USER_MEASURED') NOT NULL`, `ai_estimated_min DECIMAL(8,2) NULL`, `ai_estimated_max DECIMAL(8,2) NULL`, `is_custom_self_declared BOOLEAN`, `source_version_snapshot VARCHAR(64)` | `INDEX(dish_group_id)`. **`REV-01`:** `CHECK ((quantity_status='CONFIRMED_NUMERIC' AND quantity_value > 0 AND quantity_unit IS NOT NULL) OR (quantity_status='UNKNOWN_EXCLUDED_FROM_TOTAL' AND quantity_value IS NULL))` — bảo toàn khối lượng chưa biết dạng `NULL` (cấm đổi thành `0`) và loại khỏi tổng số học có gắn cờ thiếu |
| **`nutrient_snapshots`** *(`REV-02`)* | `id BIGINT PK`, `food_entry_id FK` | `total_kcal`, `total_protein_g`, `total_carb_g`, `total_fat_g`, `total_sugar_g`, `total_fiber_g`, `total_sodium_mg` *(all `DECIMAL(10,2) NULL`)*, `completeness_status ENUM('COMPLETE','PARTIAL_KNOWN','UNKNOWN') NOT NULL`, `per_nutrient_completeness_json JSON NOT NULL`, `known_partial_totals_json JSON NULL`, `quantity_provenance_summary JSON`, `source_version_summary VARCHAR(255)`, `snapshot_created_at TIMESTAMP` | `UNIQUE(food_entry_id)`. **`REV-02`:** `per_nutrient_completeness_json` ghi trạng thái từng vi chất (`COMPLETE`/`PARTIAL_KNOWN`/`UNKNOWN`); khi 1 vi chất thiếu ở bất kỳ thành phần nào, cột `total_*` tương ứng lưu `NULL` và phần tổng đã biết (nếu có) tách riêng vào `known_partial_totals_json` |
| **`weight_records`**, **`ai_scan_metadata`**, **`quota_usage`**, **`audit_logs`**, **`data_export_deletion_requests`** | Tương ứng `user_id FK` | Bảo toàn đầy đủ từ v0.1 (`ai_scan_metadata` không lưu ảnh gốc; `quota_usage` cưỡng chế `2` ảnh / `3` chat/ngày; `audit_logs` không PII) | Ownership chặt (`SEC01`), retention `30 ngày` giữ `TBD` |

## 3. Chính sách Bảo mật `refresh_tokens` (`CP-B9`, `REV-03`)
- **Sinh & Lưu trữ:** Sinh token ngẫu nhiên mật mã (`>= 256 bit` CSPRNG); chỉ lưu `SHA-256` hex (`token_hash`) trong DB, tuyệt đối **không lưu plaintext**.
- **Atomic Rotation, Concurrency & Reuse Detection (`REV-03`):** Trong `1` DB transaction, thực hiện lệnh cập nhật điều kiện nguyên tử `UPDATE refresh_tokens SET rotated_at = NOW(), replaced_by_token_id = :newId WHERE id = :oldId AND rotated_at IS NULL AND revoked_at IS NULL AND expires_at > NOW()`. Nếu `rowsAffected === 1` → cấp cặp token mới cùng `token_family_id`. Nếu `rowsAffected === 0` (tranh chấp đồng thời hoặc dùng lại token cũ đã xoay/thu hồi) → lập tức thực thi `UPDATE refresh_tokens SET revoked_at = NOW() WHERE token_family_id = :familyId AND revoked_at IS NULL`, trả `401 REFRESH_TOKEN_REUSE_OR_CONFLICT` và ghi `audit_logs` (`REFRESH_TOKEN_REUSE_DETECTED`) — đảm bảo chỉ duy nhất `1` request đồng thời thành công.
- **Logout & Xóa tài khoản:** `POST /auth/logout` thu hồi `token_family_id` hiện tại; yêu cầu xóa tài khoản thu hồi **toàn bộ** `refresh_tokens` của `user_id` ngay lập tức.
- **Kiểm thử triển khai bắt buộc (Phase 5 / Integration Test — `HM-FT-PAR-005`):** Bắt buộc có bài test tự động kiểm chứng (1) atomic rotation, (2) xử lý tranh chấp đồng thời (chỉ 1 request thành công), và (3) committed family revocation khi phát hiện reuse token đã xoay/thu hồi.

## 4. Trình tự Flyway Migration đề xuất (Chưa tạo file SQL)
1. `V1__create_users_refresh_tokens_and_consents.sql`
2. `V2__create_health_profiles_and_weights.sql`
3. `V3__create_nutrition_sources_foods_recipes_and_portions.sql`
4. `V4__create_food_entries_dish_groups_components_and_snapshots.sql`
5. `V5__create_ai_metadata_quota_audit_and_privacy_requests.sql`
6. `V6__seed_verified_dataset_a_portions_and_dataset_b_ingredients.sql` *(chỉ nạp sau khi dữ liệu qua kiểm chứng chất lượng)*

> **Bổ sung `HM-CR-002` (`CR2-DEC-04`, `CR2-DEC-07`):** Flyway **`V1` bất biến** (`users.birth_date` là nguồn suy diễn tuổi tin cậy cho `AgeEligibilityPolicy`, không lưu tuổi tính sẵn dư thừa); không tạo `guardian_links` hay bảng lịch sử chat trong V1; mọi mở rộng DB tương lai chỉ dùng migration additive `V2+`.
