# HealthMate AI Vietnam — Thiết kế Hợp đồng REST API (`HM-ARCH-003`)

| Thuộc tính | Giá trị |
|---|---|
| **Task ID** | `HM-ARCH-003` — REST API Design (Dual-Mode Contracts & 15 Examples) |
| **Phiên bản / Ngày** | `0.2` · `16/12/2026` |
| **Trạng thái** | `PO CONDITIONALLY ACCEPTED — DESIGN BASELINE (POC-DEC-70, 16/12/2026)` · `POC-DEPENDENT ITEMS REMAIN PROVISIONAL / TBD` |
| **Project Owner** | Nguyễn Tiến Minh |
| **Nguồn tham chiếu** | `AGENTS.md`, `mvp-specification.md` v0.2, `system-architecture.md` v0.2, `database-design.md` v0.2, `SEC01–SEC11`, `ADJ-01..06` |

---

## 1. Quy ước Chung, Bảo mật & RFC 7807
- **Base Path:** `/api/v1` (dùng chung Web MVP & Mobile V3). Ownership luôn lấy từ `SecurityContext` (`SEC01`), bỏ qua mọi `userId` client truyền.
- **Error Format (RFC 7807 tối giản):** `{ "type", "title", "status", "errorCode", "requestId", "messageVi", "manualFallbackAvailable", "fieldErrors" }`.
- **Idempotency:** Bắt buộc hỗ trợ header `Idempotency-Key` cho `POST /api/v1/diary/entries`, `POST /api/v1/diary/entries/confirm-ai`, và `POST /api/v1/privacy/deletion-requests`.
- **`F09` (`NON-OPERATIONAL / FEATURE_LOCKED`):** Mọi tuyến `/api/v1/ai/assistant/*` giữ khóa `503 FEATURE_LOCKED` (không expose công khai).

## 2. Danh mục Endpoint Cốt lõi
- **Auth & Refresh (`F01`):** `POST /auth/register` (`18+`, consent), `POST /auth/login`, `POST /auth/refresh` (rotation + reuse detection), `POST /auth/logout`, `GET /auth/me` (trả thông tin tài khoản + trường additive `eligibility: { ageBand, isSyntheticDemo, policyVersion, capabilities }` theo `HM-CR-002` — fail-closed, backend là nguồn thẩm quyền duy nhất).
- **Age Eligibility Errors (`HM-CR-002`):** Endpoint bị hạn chế theo độ tuổi trả RFC 7807 `403 FEATURE_RESTRICTED_FOR_AGE_GROUP`; `F03` trả `calculationStatus: "UNAVAILABLE_FOR_AGE_GROUP"` với `bmi/bmr/tdee = null` cho kịch bản synthetic `< 18`.
- **Consent & Data Rights:** `GET/PUT /privacy/consents`, `POST/GET /privacy/exports`, `POST /privacy/deletion-requests`.
- **Profile & Metrics (`F02`, `F03`):** `GET/PUT /profile`, `GET /profile/metrics`.
- **Nutrition Catalog (`F04` — Dataset A & B):** `GET /foods?q=&basis=&page=&size=`, `GET /foods/{id}` (kèm `portions[]` & `densityGPerMl`), `GET /recipes/{id}`.
- **Shared AI Vision (`F05` — 1 lượt gọi AI):** `POST /ai/food-scans` (`multipart/form-data`, `JPEG/PNG/WebP`, magic bytes, `<=5 MB`, strip EXIF, Product Quota `2` ảnh/ngày, không lưu ảnh gốc, không tạo `food_entries`).
- **Deterministic Recalculation (`0` lượt gọi AI — `ADJ-04/06`):** `POST /nutrition/recalculate` (đã xác thực, kiểm tra ownership `draftId` nếu có, không ghi DB nhật ký, kiểm tra chống đếm trùng theo `dishGroupId`).
- **Confirmation & Diary (`F05→F06`):** `POST /diary/entries/confirm-ai` (tính lại lần cuối tại Backend, chống đếm trùng, lưu `nutrientSnapshot` bất biến), `POST/GET/PUT/DELETE /diary/entries`.
- **Weight & Dashboard (`F07`, `F08`):** `GET/POST/PUT/DELETE /weights`, `GET /dashboard/summary?date=&range=day|week`.

## 3. Bộ 15 Ví dụ JSON Chuẩn (Request / Response)

> **Cảnh báo bắt buộc:** Toàn bộ số liệu calo và dinh dưỡng trong các ví dụ JSON dưới đây là **`SYNTHETIC EXAMPLE — ILLUSTRATIVE ONLY`**, không phải dữ liệu chuẩn hóa hay kết quả cân đo phòng thí nghiệm.
> **Quy tắc `REV-04` & `REV-06`:** (1) Quick Scan chỉ cho phép chỉnh gram nguyên món khi `food_portions.equivalentGrams != null` hoặc có bản ghi `foods` `PER_100G` tương thích (nếu không trả `422 UNVERIFIED_GRAM_CONVERSION`); (2) Thành phần có khối lượng chưa biết gửi `quantityStatus: "UNKNOWN_EXCLUDED_FROM_TOTAL"` và `quantityValue: null` (không đổi thành `0`); (3) `POST /diary/entries/confirm-ai` bắt buộc header `Idempotency-Key`, xác minh ownership `draftId`, tính lại tất định tại Backend (trả `200` nếu replay cùng payload, `409 IDEMPOTENCY_CONFLICT` nếu trùng key khác payload).

### Ví dụ 1 — Quick Scan Success (`POST /api/v1/ai/food-scans` → `200 OK`)
```json
{
  "requestId": "req-01",
  "draftId": "dft-901",
  "recognitionStatus": "NEEDS_CONFIRMATION",
  "remainingDailyImageQuota": 1,
  "dishCandidates": [
    {
      "dishGroupId": "dg-1",
      "dishNameVi": "Phở bò",
      "matchedFoodId": 101,
      "defaultPortionId": 501,
      "servingLabelVi": "1 tô tiêu chuẩn",
      "quantityValue": 1,
      "quantityUnit": "SERVING",
      "quantityOrigin": "STANDARD_PORTION",
      "estimationNotice": "Ước tính theo suất tham chiếu"
    }
  ],
  "ingredientCandidates": [
    { "dishGroupId": "dg-1", "nameVi": "Bánh phở", "matchedFoodId": 12, "estimatedGramsMin": 150, "estimatedGramsMax": 200 },
    { "dishGroupId": "dg-1", "nameVi": "Thịt bò chín", "matchedFoodId": 15, "estimatedGramsMin": 60, "estimatedGramsMax": 80 },
    { "dishGroupId": "dg-1", "nameVi": "Dầu/mỡ nước dùng", "matchedFoodId": null, "estimatedGramsMin": null, "estimatedGramsMax": null }
  ],
  "uncertainties": ["Không xác định chính xác lượng nước dùng và dầu mỡ ẩn"]
}
```

### Ví dụ 2 — Detailed Scan Recalculation (`POST /api/v1/nutrition/recalculate` Request & Response — `0` AI calls, `REV-02`, `REV-04`)
```json
// Request (Authenticated; validates draftId ownership if provided; never persists diary)
{
  "draftId": "dft-901",
  "dishGroups": [
    {
      "dishGroupId": "dg-1",
      "activeRepresentation": "INGREDIENT_COMPONENTS",
      "components": [
        { "foodId": 1, "quantityStatus": "CONFIRMED_NUMERIC", "quantityValue": 150, "quantityUnit": "G", "preparationState": "COOKED", "quantityOrigin": "USER_MEASURED" },
        { "foodId": 5, "quantityStatus": "CONFIRMED_NUMERIC", "quantityValue": 100, "quantityUnit": "G", "preparationState": "COOKED", "quantityOrigin": "AI_ESTIMATED_CONFIRMED", "aiEstimatedMin": 90, "aiEstimatedMax": 120 },
        { "foodId": null, "displayNameVi": "Dầu/mỡ nước dùng", "quantityStatus": "UNKNOWN_EXCLUDED_FROM_TOTAL", "quantityValue": null, "quantityUnit": null, "quantityOrigin": "AI_ESTIMATED_CONFIRMED" }
      ]
    }
  ]
}
// Response (200 OK — SYNTHETIC EXAMPLE)
{
  "persisted": false,
  "geminiCallsMade": 0,
  "draftOwnershipVerified": true,
  "completenessStatus": "PARTIAL_KNOWN",
  "perNutrientCompleteness": { "energyKcal": "PARTIAL_KNOWN", "proteinG": "PARTIAL_KNOWN", "carbohydrateG": "PARTIAL_KNOWN", "fatG": "PARTIAL_KNOWN", "sugarG": "UNKNOWN", "fiberG": "PARTIAL_KNOWN", "sodiumMg": "PARTIAL_KNOWN" },
  "verifiedCompleteTotals": { "energyKcal": null, "proteinG": null, "carbohydrateG": null, "fatG": null, "sugarG": null, "fiberG": null, "sodiumMg": null },
  "knownPartialTotals": { "energyKcal": 360.0, "proteinG": 35.0, "carbohydrateG": 42.3, "fatG": 4.0, "sugarG": null, "fiberG": 0.6, "sodiumMg": 75.0 },
  "unknownExcludedComponents": ["Dầu/mỡ nước dùng"],
  "sourceVersionSummary": "USDA_SR_LEGACY_2026"
}
```

### Ví dụ 3 — Multiple Independent Dishes (`POST /api/v1/nutrition/recalculate`)
```json
{
  "dishGroups": [
    { "dishGroupId": "dg-1", "activeRepresentation": "WHOLE_DISH", "components": [{ "foodPortionId": 502, "quantityValue": 1, "quantityUnit": "SERVING", "quantityOrigin": "STANDARD_PORTION" }] },
    { "dishGroupId": "dg-2", "activeRepresentation": "INGREDIENT_COMPONENTS", "components": [{ "foodId": 6, "quantityValue": 50, "quantityUnit": "G", "preparationState": "COOKED", "quantityOrigin": "USER_MEASURED" }] },
    { "dishGroupId": "dg-3", "activeRepresentation": "INGREDIENT_COMPONENTS", "components": [{ "foodId": 40, "quantityValue": 250, "quantityUnit": "ML", "preparationState": "READY_TO_USE", "quantityOrigin": "USER_EDITED_ESTIMATE" }] }
  ]
}
```

### Ví dụ 4 — Fractional Serving (`0.5` tô phở)
```json
{ "dishGroups": [{ "dishGroupId": "dg-1", "activeRepresentation": "WHOLE_DISH", "components": [{ "foodPortionId": 501, "quantityValue": 0.5, "quantityUnit": "SERVING", "quantityOrigin": "STANDARD_PORTION" }] }] }
```

### Ví dụ 5 — User-Adjusted Grams (`USER_EDITED_ESTIMATE` vs `USER_MEASURED`)
```json
{ "foodId": 1, "quantityValue": 180, "quantityUnit": "G", "preparationState": "COOKED", "quantityOrigin": "USER_EDITED_ESTIMATE", "aiEstimatedMin": 150, "aiEstimatedMax": 220 }
```

### Ví dụ 6 — Unknown Serving Weight (`equivalentGrams: null`)
```json
{ "foodPortionId": 510, "servingLabelVi": "1 ổ bánh mì thịt", "equivalentGrams": null, "nutritionBasis": "PER_SERVING", "energyKcal": 420.0, "proteinG": 18.0, "carbohydrateG": 52.0, "fatG": 15.0, "sugarG": null, "fiberG": null, "sodiumMg": null, "completenessStatus": "PARTIAL_KNOWN" }
```

### Ví dụ 7 — Direct Volume-Based Calculation (`PER_100ML`, không cần mật độ)
```json
{ "foodId": 40, "referenceBasis": "PER_100ML", "quantityValue": 250, "quantityUnit": "ML", "densityRequired": false, "calculated": { "energyKcal": 112.5, "proteinG": 1.75, "carbohydrateG": 26.0, "fatG": 0.5, "sugarG": 21.0, "fiberG": 0.5, "sodiumMg": 2.5 } }
```

### Ví dụ 8 — Missing Density for Mass-Volume Conversion (`422 Unprocessable Entity`)
```json
{ "status": 422, "errorCode": "MISSING_VERIFIED_DENSITY", "requestId": "req-08", "messageVi": "Món này dùng chuẩn theo 100g nhưng chưa có khối lượng riêng xác minh để quy đổi từ ml sang g. Vui lòng nhập theo gram.", "manualFallbackAvailable": true }
```

### Ví dụ 9 — Ambiguous Ingredient Matching (`200 OK` với `ABSTAINED_AMBIGUOUS`)
```json
{ "dishGroupId": "dg-1", "inputNameVi": "thịt lợn", "matchStatus": "ABSTAINED_AMBIGUOUS", "candidates": [{ "foodId": 4, "nameVi": "Thịt lợn thăn nạc chín" }, { "foodId": 19, "nameVi": "Thịt ba chỉ kho" }], "messageVi": "Có nhiều nguyên liệu khớp, vui lòng chọn chính xác trước khi lưu." }
```

### Ví dụ 10 — Incomplete Nutrition (`null` ≠ `0`)
```json
{ "totals": { "energyKcal": 345.0, "proteinG": 18.5, "carbohydrateG": 45.0, "fatG": 8.2, "sugarG": null, "fiberG": null, "sodiumMg": null }, "completenessStatus": "PARTIAL_KNOWN", "missingNutrients": ["sugarG", "fiberG", "sodiumMg"] }
```

### Ví dụ 11 — Double-Counting Rejection (`422 Unprocessable Entity`)
```json
{ "status": 422, "errorCode": "DOUBLE_COUNTING_CONFLICT", "requestId": "req-11", "messageVi": "Nhóm món dg-1 không thể tính đồng thời cả suất nguyên món (WHOLE_DISH) và danh sách nguyên liệu tách lẻ (INGREDIENT_COMPONENTS).", "manualFallbackAvailable": true }
```

### Ví dụ 12 — Quota Exhausted (`429 Too Many Requests`)
```json
{ "status": 429, "errorCode": "PRODUCT_IMAGE_QUOTA_EXCEEDED", "requestId": "req-12", "messageVi": "Bạn đã dùng hết 2 lượt quét ảnh hôm nay. Hãy chuyển sang ghi bữa thủ công ngay.", "manualFallbackAvailable": true }
```

### Ví dụ 13 — AI Unavailable (`503 Service Unavailable`)
```json
{ "status": 503, "errorCode": "AI_PROVIDER_UNAVAILABLE", "requestId": "req-13", "messageVi": "Dịch vụ nhận diện ảnh tạm thời gián đoạn. Bản nháp bữa ăn vẫn được giữ nguyên để bạn ghi thủ công.", "manualFallbackAvailable": true }
```

### Ví dụ 14 — Unauthorized Draft Access (`403 Forbidden`)
```json
{ "status": 403, "errorCode": "FORBIDDEN_DRAFT_OWNERSHIP", "requestId": "req-14", "messageVi": "Bạn không có quyền truy cập bản nháp này.", "manualFallbackAvailable": false }
```

### Ví dụ 15 — Final Confirmation (`POST /api/v1/diary/entries/confirm-ai` Request & `201 Created` — `REV-04`, SYNTHETIC EXAMPLE)
```json
// Request Headers: Authorization: <session>, Idempotency-Key: "idem-8801"
{
  "draftId": "dft-901",
  "consumedAt": "2026-12-16T12:15:00+07:00",
  "mealType": "LUNCH",
  "userConfirmed": true,
  "dishGroups": [
    {
      "dishGroupId": "dg-1",
      "activeRepresentation": "WHOLE_DISH",
      "components": [{ "foodPortionId": 501, "quantityStatus": "CONFIRMED_NUMERIC", "quantityValue": 1, "quantityUnit": "SERVING", "quantityOrigin": "STANDARD_PORTION" }]
    }
  ]
}
// Response (201 Created; 200 OK on identical Idempotency-Key replay; 409 IDEMPOTENCY_CONFLICT on mismatched payload)
{
  "foodEntryId": 8801,
  "entrySource": "AI_ASSISTED_CONFIRMED",
  "userConfirmed": true,
  "dishGroups": [{ "dishGroupId": "dg-1", "activeRepresentation": "WHOLE_DISH" }],
  "nutrientSnapshot": {
    "totalKcal": 450.0, "totalProteinG": 24.0, "totalCarbG": 60.0, "totalFatG": 11.0, "totalSugarG": null, "totalFiberG": 2.5, "totalSodiumMg": null,
    "completenessStatus": "PARTIAL_KNOWN",
    "perNutrientCompleteness": { "energyKcal": "COMPLETE", "proteinG": "COMPLETE", "carbohydrateG": "COMPLETE", "fatG": "COMPLETE", "sugarG": "UNKNOWN", "fiberG": "COMPLETE", "sodiumMg": "UNKNOWN" },
    "knownPartialTotals": { "energyKcal": 450.0, "proteinG": 24.0, "carbohydrateG": 60.0, "fatG": 11.0, "sugarG": null, "fiberG": 2.5, "sodiumMg": null },
    "immutable": true
  },
  "sourceVersionSummary": "USDA_SR_LEGACY_2026 + VN_STD_PORTION_V1"
}
```

---

## 4. Đối chiếu & Đồng bộ Hợp đồng API `UFT-01` (Identity, RBAC & Coach Provisioning — 29/12/2026)

Phần này bổ sung và đối chiếu chính thức hợp đồng đã nghiệm thu cho `HM-UFT-01` (khớp 100% giữa Backend `feat/hm-cr003-backend`, Frontend `feat/hm-cr003-frontend` và bản thảo `openapi-core-demo.yaml`):

### 4.1 Các Endpoint `UFT-01` đã triển khai & xác minh
- `POST /api/v1/auth/register` (`201 Created`): Tự đăng ký công khai **ép cứng** `role = CLIENT`, `accountStatus = ACTIVE`, kiểm tra `18+` fail-closed và đồng ý cốt lõi; hỗ trợ trường tùy chọn `displayName` (`maxLength: 120`).
- `POST /api/v1/auth/login` (`200 OK` / `401` / `403`): Từ chối `INVITED` (`403 ACCOUNT_NOT_ACTIVATED`), `SUSPENDED` (`403 ACCOUNT_SUSPENDED`), `DELETED`/`DELETION_PENDING` (`403 ACCOUNT_INACTIVE`); phát hành JWT kèm claim `role` và cookie `HttpOnly` `hm_refresh_token`.
- `POST /api/v1/auth/refresh` (`200 OK` / `401`) & `POST /api/v1/auth/logout` (`204 No Content`): Xoay vòng nguyên tử, phát hiện tái sử dụng và từ chối tài khoản không còn `ACTIVE`.
- `GET /api/v1/auth/me` (`200 OK` / `401`): Trả `id, email, displayName, role, accountStatus, mustChangePassword, ageConfirmed18Plus, clientBusinessState, consents, eligibility`; `JwtAuthenticationFilter` xác minh trạng thái `ACTIVE` trực tiếp từ DB theo khóa chính trên mọi yêu cầu.
- `POST /api/v1/admin/coaches` (`ADMIN`, `201 Created`): Cấp tài khoản Coach ở trạng thái `INVITED`, phát hành mã kích hoạt 256-bit dùng một lần (lưu băm `SHA-256`, TTL 24 giờ).
- `POST /api/v1/auth/activate-invite` (Public + rate-limit, `200 OK` / `410` / `422`): Kích hoạt tài khoản Coach nguyên tử (`markUsedIfValid`), bắt buộc `nonMedicalScopeAcknowledged = true` và `18+` fail-closed.
- `GET /api/v1/admin/users` (`ADMIN`, `200 OK`): Danh sách siêu dữ liệu vận hành tài khoản có phân trang & bộ lọc; **tuyệt đối không trả dữ liệu sức khỏe/PII cá nhân**.
- `PATCH /api/v1/admin/users/{userId}/status` (`ADMIN`, `200 OK` / `409`): Tạm khóa (`SUSPENDED`) hoặc kích hoạt lại (`ACTIVE`); chặn tự khóa (`409 SELF_STATUS_CHANGE_FORBIDDEN`), chặn bỏ qua kích hoạt lời mời (`409 INVALID_STATUS_TRANSITION`), và thu hồi tức thì toàn bộ `refresh_tokens` + lời mời chưa dùng khi tạm khóa.

### 4.2 Đồng bộ 3 khác biệt tài liệu so với bản thảo `openapi-core-demo.yaml` (Documentation-Only)

| # | Hợp đồng | Bản thảo trước (`openapi-core-demo.yaml`) | Hợp đồng `UFT-01` đã nghiệm thu (BE ↔ FE khớp 100%) | Phân loại |
|---|---|---|---|---|
| 1 | `ProvisionCoachRequest` / `ProvisionCoachResponse` (`POST /api/v1/admin/coaches`) | Yêu cầu bắt buộc `birthDate` khi Admin cấp Coach; chưa liệt kê `bio`, `email`, `displayName`, `professionalCategory`, `invitationToken`, `activationPath`. | `birthDate` là **tùy chọn** khi Admin cấp Coach (bắt buộc xác minh `18+` fail-closed ở bước kích hoạt; chặn `INVITED → ACTIVE` trực tiếp với `409`); hỗ trợ `bio` tùy chọn (`maxLength: 500`); phản hồi trả đầy đủ `coachUserId, email, displayName, professionalCategory, bio, accountStatus, invitationExpiresAt, oneTimeActivationToken, invitationToken, activationPath`. | Documentation-only |
| 2 | `ActivateCoachRequest` / `ActivateCoachResponse` (`POST /api/v1/auth/activate-invite`) | Chỉ liệt kê `token`, `password`, `nonMedicalScopeAcknowledged`. | Bổ sung `displayName` (tùy chọn, `maxLength: 120`) và `birthDate` (`date`, kiểm tra `18+` fail-closed qua `AgeEligibilityPolicy`); phản hồi `200 OK` trả `userId, email, displayName, role, accountStatus, professionalCategory, nonMedicalScopeAcknowledged, acknowledgedAt, messageVi`. | Documentation-only |
| 3 | `GET /api/v1/admin/users` | Chỉ liệt kê tham số truy vấn `role`, `status`. | Hỗ trợ đầy đủ tham số `role`, `status`, `q` (tìm theo tên/email), `page` (mặc định `0`), `size` (mặc định `20`), trả `AdminUserPageResponse { items, page, size, totalElements, totalPages }`. | Documentation-only |
