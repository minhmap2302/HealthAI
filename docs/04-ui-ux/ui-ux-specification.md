# HealthMate AI Vietnam — Đặc tả Thiết kế UI/UX (`HM-UI-001`)

| Thuộc tính | Giá trị |
|---|---|
| **Task ID** | `HM-UI-001` — UI/UX Specification (Dual-Mode Quick/Detailed Scan & Multi-Dish Meal UI) |
| **Phiên bản / Ngày** | `0.2` · `16/12/2026` |
| **Trạng thái** | `PO CONDITIONALLY ACCEPTED — DESIGN BASELINE (POC-DEC-70, 16/12/2026)` · `POC-DEPENDENT ITEMS REMAIN PROVISIONAL / TBD` |
| **Project Owner** | Nguyễn Tiến Minh |
| **Nguồn tham chiếu** | `AGENTS.md`, `user-personas.md` (`PER-01..04`, `9` luồng, `SCN-01..05`), `mvp-specification.md` v0.2, `rest-api-design.md` v0.2, `ADJ-01..06` |
| **Ghi chú** | Không cài đặt UI/UX Pro Max/Kombai và không chỉnh sửa Figma trong task này. Mục tiêu ghi bữa `~1 phút` là **usability target**, chưa phải kết quả đo hiệu năng thực tế. |

---

## 1. Nguyên tắc Thiết kế, Tokens & Accessibility (`R05`)
- **Mobile-First 1 tay & Tiếng Việt tự nhiên:** Điều hướng 4 mục phẳng (`Tổng quan`, `Ghi bữa`, `Nhật ký & Cân nặng`, `Cài đặt & Riêng tư`; **ẩn hoàn toàn tab `F09`** khi `F09 = LOCKED`).
- **Trung thực & Anti-Shame:** Không điểm số y tế giả định, không chẩn đoán, không cảnh báo gây mặc cảm cân nặng; luôn hiện badge nguồn, nhãn ước tính và giải thích tích cực khi vi chất là `null`.
- **Accessibility `R05`:** Cỡ chữ tối thiểu `16 px`, tương phản `>= 4.5:1`, vùng chạm nút tối thiểu `44×44 px`, điều hướng bàn phím cơ bản.
- **Tokens (`Provisional`):** Primary `#15803D`, Surface `#FFFFFF`/`#F8FAFC`, Text `#0F172A`, Warning/Estimate `#B45309`, Error `#B91C1C`, Font tiếng Việt (`Inter`/`Be Vietnam Pro` `TBD`), lưới `4 px`.

## 2. Wireframe Văn bản — Luồng Xác nhận Dual-Mode (`Quick Scan` Mặc định ↔ `Detailed Scan` Nâng cao)

### 2.1. Mode 1 — Quick Scan (Mặc định)
```text
+----------------------------------------------------+
| [< Quay lại]   Xác nhận bữa ăn (Còn 1/2 ảnh)       |
+----------------------------------------------------+
| [Ảnh xem trước nhỏ - Không lưu ảnh gốc]            |
| Tab: [ * Quét nhanh (Mặc định) ] [ Chi tiết NL ]   |
+----------------------------------------------------+
| Món #1 (WHOLE_DISH): [ Phở bò  ✎ Đổi món ]         |
| Đơn vị chuẩn: [ Tô tiêu chuẩn v ]                  |
| Số lượng:  (0.5)  [*1*]  (1.5)  (2)  [Tùy chỉnh]   |
| Ước tính: ~450 kcal | Đạm 24g | Bột 60g | Béo 11g  |
| Đường/Muối: Chưa đủ dữ liệu xác minh (không là 0)  |
| Nguồn: Suất chuẩn VN v1 · [Ước tính theo suất]     |
+----------------------------------------------------+
| [+ Thêm món khác / Đồ uống]  [Ghi thủ công 1 chạm] |
+----------------------------------------------------+
| TỔNG BỮA: ~450 kcal (1 phần)  [ XÁC NHẬN & LƯU ]   |
+----------------------------------------------------+
```

### 2.2. Mode 2 — Detailed Scan (Chế độ nâng cao tùy chọn — `0` AI calls khi chuyển tab)
```text
+----------------------------------------------------+
| Tab: [ Quét nhanh ] [ * Chi tiết nguyên liệu * ]   |
| Chú thích: Chỉnh sửa giữ riêng cho chế độ này.     |
+----------------------------------------------------+
| Món #1 (INGREDIENT_COMPONENTS): Phở bò             |
| 1. [Bánh phở ✎] [175] [g v] [Chín v]               |
|    Nhãn: [AI ước tính: 150–200g] [✓ Tôi đã cân]    |
| 2. [Thịt bò  ✎] [ 70] [g v] [Chín v]               |
|    Nhãn: [Người dùng chỉnh]      [x Xóa]           |
| 3. [Dầu/mỡ   ✎] [___] [g v] [Sẵn v]                |
|    Nhãn: [Chưa biết (null) — nhập nếu muốn tính]   |
| [+ Thêm nguyên liệu]                               |
+----------------------------------------------------+
| TỔNG BỮA (cập nhật realtime): [ XÁC NHẬN & LƯU ]   |
+----------------------------------------------------+
```

### 2.3. Bữa Ăn Nhiều Món (`Multi-Dish Anti-Double-Counting`) & Quy tắc Hiển thị (`REV-01`, `REV-02`, `REV-06`)
- Mỗi món độc lập hiển thị như 1 thẻ `DishGroup` riêng biệt (ví dụ: Thẻ 1 `Bún chả` ở `WHOLE_DISH`, Thẻ 2 `Trứng luộc` ở `INGREDIENT_COMPONENTS` `50 g` `USER_MEASURED`, Thẻ 3 `Nước cam` ở `250 ml` `PER_100ML`).
- Thanh chuyển chế độ nằm **bên trong từng thẻ `DishGroup`**, cưỡng chế 1 thẻ chỉ kích hoạt `WHOLE_DISH` HOẶC `INGREDIENT_COMPONENTS`, loại trừ 100% nguy cơ đếm trùng.
- **Chỉnh gram ở Quick Scan (`REV-06`):** Nút chuyển sang nhập gram cho nguyên món chỉ mở khi suất có `equivalentGrams` xác minh hoặc có bản ghi `PER_100G` tương thích; nếu không có, ẩn/khóa nhập gram nguyên món để không tự bịa quy đổi.
- **Hiển thị từng vi chất & khối lượng chưa biết (`REV-01`, `REV-02`):** Thành phần có khối lượng `null` hiển thị badge *"Chưa biết — không cộng vào tổng"* (không điền `0`); thanh tổng phân tách rõ vi chất `COMPLETE`, `PARTIAL_KNOWN` (kèm chú thích tổng một phần) và `UNKNOWN`.

## 3. Sơ đồ Chuyển Trạng thái Luồng Quét Ảnh & Fallback (Mermaid)

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Uploading : Chọn/Chụp ảnh (Còn quota & Consent AI)
    Idle --> ManualEntry : Chọn Ghi thủ công
    Uploading --> QuickScanConfirm : 200 OK (dishCandidates + ingredientCandidates)
    Uploading --> ManualFallback : 429 / 503 / Timeout / UNKNOWN / NOT_FOOD
    QuickScanConfirm --> DetailedScanConfirm : Chuyển tab (0 AI calls, giữ edits)
    DetailedScanConfirm --> QuickScanConfirm : Chuyển tab (0 AI calls, giữ edits)
    QuickScanConfirm --> Recalculating : Đổi suất / phân số / thêm món
    DetailedScanConfirm --> Recalculating : Sửa g/ml / thêm-xóa NL / chọn đã cân
    Recalculating --> QuickScanConfirm : Cập nhật realtime
    Recalculating --> DetailedScanConfirm : Cập nhật realtime
    QuickScanConfirm --> ConfirmedSaved : Bấm Xác nhận & Lưu
    DetailedScanConfirm --> ConfirmedSaved : Bấm Xác nhận & Lưu
    ManualFallback --> ManualEntry : 1 chạm giữ ngữ cảnh bữa
    ManualEntry --> ConfirmedSaved : Bấm Lưu
    ConfirmedSaved --> [*]
```

## 4. Tóm tắt `9` Luồng Màn hình Cốt lõi (`PER-01..04`)
1. **Login & Registration (`F01`):** Email/mật khẩu + xác nhận `>= 18` bắt buộc.
2. **Consent & Onboarding (`F01`):** Tách consent cốt lõi & consent AI (nhắc *"Không lưu ảnh gốc"*).
3. **Health Profile & `F03`:** Nhập tối thiểu → BMI/BMR/TDEE kèm chú thích VN/WHO & miễn trừ phi lâm sàng.
4. **Home Dashboard (`F08`):** 3 khối phẳng, phân tách rõ tổng đầy đủ / tổng một phần / `null`, nút ghi nhanh.
5. **Manual Food Entry (`F04→F06`):** Tìm tiếng Việt có/không dấu, chọn theo suất chuẩn (Dataset A) hoặc `g`/`ml` (Dataset B), hỗ trợ combo cơm nhà & món gần đây.
6. **Food Scanner & Dual-Mode Confirmation (`F05→F06`):** Quick Scan mặc định + Detailed Scan nâng cao + Multi-dish + 1-tap Fallback.
7. **Food Diary (`F06`):** Lịch sử bữa từ `nutrientSnapshot`, hiện nhãn nguồn khối lượng (`Suất chuẩn`, `AI ước tính`, `Bạn đã cân`).
8. **Weight Tracking (`F07`):** Nhập 1 chạm + biểu đồ xu hướng trung tính (anti-shame).
9. **Settings & Privacy (`Cross-cutting`):** Bật/tắt consent AI tức thì, xuất dữ liệu, xóa tài khoản 2 bước.

## 5. Công cụ Ứng viên (Không cài đặt / Không sửa Figma)
- **UI/UX Pro Max** & **Kombai**: Phiên bản/license/script vẫn `NOT_VERIFIED`; chưa cài đặt hay kích hoạt trong V1 Fast-Track.

## 6. Bổ sung Thiết kế Thích ứng Độ tuổi (`HM-CR-002` — Google Stitch Addendum)
- **Trạng thái đăng ký & nhãn Synthetic:** Giữ cứng đăng ký công khai **`18+`**; mọi kịch bản `< 18` minh họa G1 bắt buộc gắn nhãn *"Dữ liệu mô phỏng tổng hợp — Chế độ minh họa chính sách độ tuổi"*.
- **Tính toán bị hạn chế & Mục tiêu trung tính:** Hiển thị trạng thái `UNAVAILABLE_FOR_AGE_GROUP` cho `F03` (không hiển thị số `0` giả); ẩn/khóa mục tiêu giảm cân & thâm hụt calo khi `weightLossGoal = false`.
- **Giám hộ & AI Companion (`F09 LOCKED`):** Không vẽ luồng giám hộ vận hành trong V1; AI Companion A+B+C gắn nhãn **`F09 LOCKED / Proposed`**, hạn mức `3` chat/ngày, cảnh báo `115`, chưa lưu lịch sử chat hay contextual retrieval.
