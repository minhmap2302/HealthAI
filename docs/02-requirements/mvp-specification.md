# HealthMate AI Vietnam — Đặc tả Yêu cầu MVP (`HM-REQ-002`)

| Thuộc tính | Giá trị |
|---|---|
| **Task ID** | `HM-REQ-002` — MVP Specification (`F01–F09` & Dual-Mode Addendum `POC-DEC-63/65`) |
| **Phiên bản / Ngày** | `0.2` · `16/12/2026` |
| **Trạng thái** | `PO CONDITIONALLY ACCEPTED — DESIGN BASELINE (POC-DEC-70, 16/12/2026)` · `POC-DEPENDENT ITEMS REMAIN PROVISIONAL / TBD` |
| **Project Owner** | Nguyễn Tiến Minh |
| **Nguồn sự thật** | `AGENTS.md`, `business-requirements.md` (`BRQ-01..16`), `business-rules.md` (`BR-01..30`), `business-process.md` (`BP-01..11`), `health-formula-research.md`, `user-personas.md` (`PER-01..04`), `D03..D07`, `HM-CR-001`, `POC-DEC-58..67`, `ADJ-01..06` |

---

## 1. Phạm vi Sản phẩm & Loại trừ Tường minh
- **Trong phạm vi V1 Web MVP:** Người trưởng thành Việt Nam **`>= 18` tuổi**; đúng `9` nhóm chức năng **`F01–F09`** (không thêm tính năng cấp cao mới ngoài `F01–F09`) + yêu cầu xuyên suốt (Consent, Data Rights, `SEC01–SEC11`, Product Quota, Manual Fallback, Baseline Accessibility `R05`); Web-first responsive; MVP miễn phí; trần vận hành dự kiến `500.000 VNĐ/tháng` (`Pending Validation`).
- **Phân tách 3 tập dữ liệu (`ADJ-05`):** (1) **Dataset A** (Vietnamese Standard Portions — phục vụ Quick Scan & ghi tay); (2) **Dataset B** (Ingredient Nutrition References — phục vụ Detailed Scan, `PER_100G`/`PER_100ML`, công thức); (3) **Dataset C** (AI Benchmark & Physical Ground Truth — độc lập hoàn toàn cho POC, Dataset A/B không thay thế Dataset C).
- **Ngoài phạm vi V1:** Trẻ em `< 18`, `V2-AGE-01..06` (`NOT APPROVED FOR DEVELOPMENT`, khóa sau `AGE-G01..06 = NOT EVALUATED / NOT PASSED`), RAG vector DB, thực đơn VNĐ, YOLO, mã vạch, Mobile V3, thanh toán; cấm chẩn đoán, kê đơn, đổi liều, diễn giải xét nghiệm, thu CCCD/địa chỉ/bệnh án, và dùng dữ liệu sức khỏe thật tại `G0`/`G1`.

## 2. Vai trò Người dùng
- `USER_ADULT_18_PLUS`: Người trưởng thành (`>= 18`) đã xác thực & đồng ý consent cốt lõi; toàn quyền trên dữ liệu của chính mình (`PER-01..04`).
- `SYSTEM_ADMIN` (PO/Solo Dev): Quản trị danh mục dinh dưỡng chuẩn (`Dataset A/B`), cờ khóa `F09 = LOCKED`, ngưỡng cảnh báo chi phí.

## 3. Yêu cầu Chức năng (`FR-01`..`FR-12`)

| Mã | Chức năng | Yêu cầu kiểm thử được (tích hợp Dual-Mode & `ADJ-01..06`) | Truy vết `BRQ` / `BR` | Phụ thuộc POC |
|---|---|---|---|---|
| **`FR-01`** | `F01` Auth & Age Gate | Đăng ký/đăng nhập email + mật khẩu (hash BCrypt/Argon2id), bắt buộc xác nhận `>= 18` tuổi, tách consent cốt lõi & AI, rate-limit brute force, refresh-token rotation/revocation/reuse detection, ownership chặt từ phiên (`SEC01–03`) | `BRQ-01` · `BR-01..04` | Độc lập POC |
| **`FR-02`** | `F02` Health Profile | Thu tối thiểu chiều cao (`100.0..250.0 cm`), cân nặng (`25.0..300.0 kg`), tuổi (`18..120`), giới tính sinh học (`male`/`female`/`prefer_not_to_say`), mức vận động, mục tiêu phổ thông; cấm CCCD/địa chỉ/bệnh án | `BRQ-02` · `BR-05`, `BR-06` | Độc lập POC *(Biên `Pending Validation`)* |
| **`FR-03`** | `F03` Health Calculator | Tính BMI (làm tròn hiển thị `1` chữ số thập phân + chú thích VN/WPRO vs WHO + miễn trừ phi lâm sàng), BMR Mifflin–St Jeor (`null` nếu thiếu giới tính sinh học), TDEE theo `PAL` (`null` nếu thiếu vận động); chặn giảm cân cực đoan | `BRQ-03` · `BR-07..09`, `BR-24` | Độc lập POC *(`PAL`/`OQ-11` `Pending`)* |
| **`FR-04`** | `F04` VN Food DB (Dataset A & B) | Tra cứu món Việt có/không dấu (mục tiêu khởi tạo `50` NL + `20` món ưu tiên cơm nhà & món phổ biến); hỗ trợ `PER_SERVING` (Dataset A: bát, tô, đĩa, suất, miếng, quả, ổ, ly có căn cứ), `PER_100G` và `PER_100ML` trực tiếp (Dataset B); công thức tính theo `100g` chín dùng `cookedYieldGrams`; đủ 7 chỉ số dinh dưỡng (`kcal`, `protein`, `carb`, `fat`, `sugar`, `fiber`, `sodium`) + nguồn truy vết (`ADJ-01`); cấm quy đổi `ml ↔ g` nếu thiếu mật độ có nguồn xác minh (không dùng mặc định mật độ nước); không thay `sugar` cho `carb`; giá trị thiếu lưu `null` (không thay `0`) | `BRQ-04` · `BR-10..13`, `BR-15` | `POC-DEPENDENT` (`POC-DATA-02`, seed Dataset A/B) |
| **`FR-05`** | `F05` Shared AI Food Scanner | Kiểm tra consent AI + Product Quota (`2` ảnh/ngày) + MIME allowlist (`JPEG/PNG/WebP`), magic bytes, `<= 5 MB` (`TBD`), decode/re-encode xóa EXIF, không lưu ảnh gốc mặc định; gửi payload tối thiểu không PII qua `AiVisionPort` trong **1 lượt gọi ban đầu** trả đồng thời `dishCandidates[]` và `ingredientCandidates[]` (`estimatedGramsMin/Max` hoặc `null`); cấm AI là nguồn calo chuẩn; tuyệt đối không tự lưu `food_entries` | `BRQ-05` · `BR-16`, `BR-17`, `BR-22` | `POC-DEPENDENT` (`POC-AI-01..04`) |
| **`FR-06`** | `F05 → F06` Dual-Mode Confirmation (`Quick` + `Detailed`) | **Mode 1 — Quick Scan (Mặc định):** chọn món ăn chế biến khớp suất chuẩn (`0.5`, `1`, `1.5`, `2` hoặc số dương hợp lệ), hiện nguồn & cảnh báo ước tính; chỉ cho phép chỉnh gram nguyên món khi có `equivalent_grams` xác minh hoặc bản ghi `PER_100G` tương thích (`REV-06`). **Mode 2 — Detailed Scan (Nâng cao):** sửa tên nguyên liệu, nhập `g`/`ml` hỗ trợ, chọn trạng thái sống/chín, thêm/xóa nguyên liệu; giữ khối lượng chưa biết dạng `NULL` (`UNKNOWN_EXCLUDED_FROM_TOTAL`, cấm đổi `0` — `REV-01`). **Chuyển chế độ (`ADJ-04`):** không upload lại ảnh, **không tự gọi lại Gemini**, bảo toàn chỉnh sửa độc lập từng chế độ, không bịa phân rã nguyên liệu/gram. **Chống đếm trùng (`ADJ-02`):** mỗi `dishGroup` trong bữa nhiều món chỉ chọn duy nhất `WHOLE_DISH` HOẶC `INGREDIENT_COMPONENTS`. **Nguồn khối lượng (`ADJ-03`):** phân biệt `STANDARD_PORTION`, `AI_ESTIMATED_CONFIRMED`, `USER_EDITED_ESTIMATE`, `USER_MEASURED` | `BRQ-06` · `BR-12`, `BR-17` | Độc lập kiến trúc *(MAE `POC-AI-02`: `TBD`)* |
| **`FR-07`** | Quota & Manual Fallback | **Product Quota:** `2` ảnh + `3` chat/ngày *(tách biệt Provider Quota)*; cảnh báo `50/80/100%` trần `500k VNĐ/tháng`; `HTTP 429` dừng ngay (`0` retry), lỗi tạm thời (`503`/timeout/schema) retry tối đa `1` lần, không tự đổi provider; giữ nguyên bản nháp & mở **Manual Fallback 1 chạm** khi AI lỗi/hết lượt/mơ hồ/không nhận diện được | `BRQ-07` · `BR-18`, `BR-19` | `POC-DEPENDENT` (`POC-AI-04/06`) |
| **`FR-08`** | `F06` Nutrition Diary | Lưu lịch sử bữa đã xác nhận kèm `dish_groups`, `quantity_origin`, `per_nutrient_completeness` (`REV-02`) và **`nutrientSnapshot`** bất biến (tính lại lần cuối tại Backend khi confirm, không tin tổng Frontend — `ADJ-06`; cập nhật `F04` về sau không làm đổi lịch sử cũ); cho phép xem/sửa/xóa bữa của chính chủ sở hữu | `BRQ-08` · `BR-14`, `BR-15`, `BR-20` | Độc lập POC |
| **`FR-09`** | `F07` Weight Tracking | Thêm/sửa/xóa cân nặng (`25.0..300.0 kg`, không ngày tương lai) gắn chủ sở hữu; biểu đồ trung tính | `BRQ-09` · `BR-05`, `BR-21` | Độc lập POC |
| **`FR-10`** | `F08` Health Dashboard | Tổng quan ngày/tuần từ `nutrientSnapshot` đã xác nhận; phân tách rõ **tổng đầy đủ**, **tổng một phần đã biết** và **giá trị thiếu/chưa biết (`null`)** — không bao giờ hiển thị `null` là `0` đã xác minh (`ADJ-06`) | `BRQ-10` · `BR-15`, `BR-20` | Độc lập POC |
| **`FR-11`** | `F09` AI Assistant (`LOCKED`) | **KHÓA (`LOCKED` / tắt công khai).** Chỉ triển khai sau `F01–F08` ổn định và chỉ mở khi đạt đủ cổng an toàn & chuyên môn; giữ quy tắc cấp cứu `115`, trích nguồn thực, không ghi DB/tool, không lưu chat mặc định | `BRQ-11/12` · `BR-24..27` | **`LOCKED`** (`POC-AI-05`: `TECHNICAL_POC_ONLY`) |
| **`FR-12`** | Privacy & Data Rights | Xem/bật/tắt/rút consent AI tức thì, xuất dữ liệu chủ sở hữu, xóa tài khoản thu hồi toàn bộ phiên lập tức và xóa dữ liệu theo chuỗi phụ thuộc | `BRQ-13` · `BR-02`, `BR-22`, `BR-23` | Độc lập POC *(`30 ngày`: `TBD` Legal)* |

## 4. Yêu cầu Phi chức năng & Cổng Phát hành
- **`NFR-01..07`:** `p95 <= 15s` (`POC-AI-04`); trần `<= 500.000 VNĐ/tháng`; `SEC01–SEC11`; Log Redaction (`0` ảnh/PII/token); Baseline Accessibility `R05`; Modular Monolith + Shared REST API; `G0`/`G1` chỉ dữ liệu giả lập (`BR-28`).
- **Cổng phát hành:** `G0 Local` → `G1 Demo` (mục tiêu `10/01/2027`, dữ liệu giả lập, `F09` có thể giữ `LOCKED`) → `G2 Beta` (`BLOCKED` sau 4 Gates) → `G3`; mọi mở rộng `< 18` bị khóa bởi `AGE-G01..06`. Nghiệm thu cuối `HM-REQ-002` giữ cổng phụ thuộc Batch 02 POC.
