# Báo Cáo Thực Nghiệm POC Dữ Liệu Dinh Dưỡng (`HM-POC-002` / `POC-DATA-01..03`)

## 1. Thông tin kiểm soát

| Thuộc tính | Giá trị |
|---|---|
| **Task ID / POC IDs** | `HM-POC-002` (`P0`) · `POC-DATA-01`, `POC-DATA-02`, `POC-DATA-03` |
| **Phiên bản / Ngày chạy** | `1.0` · `15/12/2026` (`fetch`: `2026-12-15T05:59:51.651Z`; `verify`: `2026-12-15T05:59:59.814Z`) |
| **Tóm tắt trạng thái** | `POC-DATA-01`: **`PASS`** (`10/10`) · `POC-DATA-02`: **`BLOCKED`** (`0/5` công thức cân thực tế; subtest cơ học tổng hợp `5/5` khớp oracle độc lập) · `POC-DATA-03`: **`PASS`** (`12/12`) |
| **Trạng thái nghiệm thu PO** | `Pending Product Owner Final Acceptance` |
| **Baseline & Branch** | `22f6a27af1edb4cb4837d91f30faed6ea394c4ea` · `test/fast-track-batch-02-technical-validation` |
| **Mã tái lập & Fixture** | [poc-data-verify.mjs](../../poc/scripts/poc-data-verify.mjs) · [nutrition-sample.json](../../poc/fixtures/nutrition-sample.json) |
| **Lệnh tái lập** | Offline: `node poc/scripts/poc-data-verify.mjs --mode=verify` · Live fetch USDA: `node poc/scripts/poc-data-verify.mjs --mode=fetch-usda` |
| **API & Chi phí** | `10` request tới `USDA FoodData Central API v1` (`APPROVED_DEMO_KEY`) · `0` lỗi · **`0 VNĐ`** |

---

## 2. `POC-DATA-01` — Xác minh 10 nguyên liệu đại diện từ USDA FoodData Central (`PASS` — `10/10`)

- **Nguồn dữ liệu:** `USDA FoodData Central API v1` (`SR Legacy`), giấy phép **`CC0 1.0`** (Public Domain — USDA ARS). Không có giá trị dinh dưỡng nào do LLM tự sinh; không thu thập/cào bảng thành phần dinh dưỡng Việt Nam đang `Pending Permission`.
- **Chi tiết 10 nguyên liệu truy xuất trực tiếp (giá trị trên `100g` ăn được):**

| ID | Tên tiếng Việt tham chiếu | `fdcId` | `dataType` | Mô tả gốc USDA | Trạng thái | Kcal | Protein (g) | Carb (g) | Fat (g) | Thiếu | Ghi chú thay thế / giới hạn |
|---|---|---:|---|---|---|---:|---:|---:|---:|---|---|
| `ING-01` | Cơm trắng chín | `168878` | `SR Legacy` | Rice, white, long-grain, regular, enriched, cooked | `cooked` | `130` | `2.69` | `28.2` | `0.28` | `0` | Độ ẩm gạo ST25/gạo tám VN có thể khác nhẹ |
| `ING-02` | Bún gạo chín | `168914` | `SR Legacy` | Rice noodles, cooked | `cooked` | `108` | `1.79` | `24.0` | `0.20` | `0` | Proxy gần nhất cho bún tươi lên men VN |
| `ING-03` | Bánh phở / phở khô | `169742` | `SR Legacy` | Rice noodles, dry | `dry` | `364` | `5.95` | `80.2` | `0.56` | `0` | USDA không có bánh phở tươi riêng; cần hệ số ngậm nước khi luộc |
| `ING-04` | Thịt lợn thăn nạc chín | `168250` | `SR Legacy` | Pork, fresh, loin, tenderloin, separable lean only, cooked, roasted | `cooked` | `143` | `26.20` | `0.0` | `3.51` | `0` | Thịt kho/luộc VN khác tỷ lệ mỡ so với thịt nướng lò USDA |
| `ING-05` | Ức gà nạc chín | `171477` | `SR Legacy` | Chicken, broilers or fryers, breast, meat only, cooked, roasted | `cooked` | `165` | `31.00` | `0.0` | `3.57` | `0` | Gà ta luộc VN có thể khác nhẹ hàm lượng nước/mỡ |
| `ING-06` | Trứng gà luộc chín | `173424` | `SR Legacy` | Egg, whole, cooked, hard-boiled | `cooked` | `155` | `12.60` | `1.12` | `10.60` | `0` | Tương đương trực tiếp về ẩm thực |
| `ING-07` | Cá thịt trắng nấu chín | `175177` | `SR Legacy` | Fish, tilapia, cooked, dry heat | `cooked` | `128` | `26.20` | `0.0` | `2.65` | `0` | **Thay thế tường minh:** cá rô phi thay cho cá basa/cá lóc (mỡ cá basa cao hơn) |
| `ING-08` | Đậu phụ trắng | `172476` | `SR Legacy` | Tofu, raw, regular, prepared with calcium sulfate | `raw_ready_to_cook` | `76` | `8.08` | `1.87` | `4.78` | `0` | Đậu phụ thủ công VN có hàm lượng nước biến thiên |
| `ING-09` | Rau cải thìa luộc | `170391` | `SR Legacy` | Cabbage, chinese (pak-choi), cooked, boiled, drained, without salt | `cooked` | `12` | `1.56` | `1.78` | `0.16` | `0` | **Proxy tường minh:** USDA `SR Legacy`/`Foundation` không có rau muống luộc VN |
| `ING-10` | Dầu đậu nành | `171411` | `SR Legacy` | Oil, soybean, salad or cooking | `ready_to_use` | `884` | `0.00` | `0.0` | `100.00` | `0` | Đại diện nhóm dầu thực vật nấu ăn phổ biến (`~0.92 g/mL`) |

- **Ghi nhận kỹ thuật về metadata USDA:** Endpoint `/fdc/v1/foods/search` trả `publicationDate = null` (do trường ngày xuất bản của search API nằm dưới tên khác hoặc cần gọi chi tiết `/fdc/v1/food/{fdcId}`). Script giữ nguyên `null` thay vì tự điền ngày; ở Phase 3 ingestion cần gọi endpoint chi tiết `/food/{fdcId}` để lưu đủ `publicationDate`.
- **Giới hạn tương đương Việt Nam:** Không tuyên bố tương đương dinh dưỡng tuyệt đối với nông sản/thực phẩm nội địa Việt Nam khi chưa đối chiếu Viện Dinh dưỡng (hiện `Pending Permission`).

---

## 3. `POC-DATA-02` — Tính toán công thức món Việt (`BLOCKED` cho dữ liệu cân thực tế)

### 3.1. Lý do trạng thái tổng thể: `BLOCKED`
- **Số công thức món Việt cân đo vật lý truy xuất được (`edibleGrams` + `cookedYieldGrams` thực tế): `0/5`.**
- Rà soát nguồn công khai trong timebox cho thấy không tồn tại bộ dữ liệu công thức món Việt mở có giấy phép rõ ràng ghi đủ định lượng nguyên liệu sống/chín và **`cookedYieldGrams` cân thực tế** (Bảng Viện Dinh dưỡng / FAO VN 2017 đang ở trạng thái `Pending Permission`, không được phép cào dữ liệu).
- Tuân thủ nghiêm nguyên tắc không bịa định lượng, không tự đặt quy đổi bát/tô/đĩa, và không giả lập kết quả cân đo vật lý → **`POC-DATA-02` giữ nguyên trạng thái `BLOCKED`**.

### 3.2. Subtest phụ: Kiểm chứng cơ học tính toán với Oracle độc lập (`5/5` khớp — CHỈ kiểm chứng công thức, KHÔNG làm `POC-DATA-02` thành `PASS`)
- Sử dụng `5` tổ hợp món gắn nhãn rõ **`SYNTHETIC — NON-WEIGHED`** xây từ đúng `10` bản ghi USDA `POC-DATA-01`, tính bằng lõi IEEE-754 (`calculateRecipeEngine`) và đối chiếu với **Oracle độc lập** dùng số học nguyên tỉ lệ `BigInt` (`independentBigIntOracle`, không dùng chung mã nguồn):

| Recipe ID | Mô tả (`SYNTHETIC — NON-WEIGHED`) | Suất / Yield (g) | Engine Total (kcal / P / C / F) | Oracle Total (kcal / P / C / F) | Per `100g` chín (kcal) | Per suất (kcal) | Sai lệch tối đa | Khớp Oracle |
|---|---|---|---:|---:|---:|---:|---:|---|
| `SYN-REC-01` | Cơm trắng + Ức gà + Cải thìa | `1` / `400g` | `437.0 / 37.9 / 58.2 / 4.3` | `437.0 / 37.9 / 58.2 / 4.3` | `109.3` | `437.0` | `0.0000` | `PASS` |
| `SYN-REC-02` | Bún gạo + Thịt lợn nạc + Rau cải | `1` / `430g` | `406.9 / 34.3 / 54.6 / 4.5` | `406.9 / 34.3 / 54.6 / 4.5` | `94.6` | `406.9` | `0.0000` | `PASS` |
| `SYN-REC-03` | Cơm trắng + Cá nướng + Dầu ăn | `1` / `330g` | `502.0 / 36.8 / 56.4 / 13.7` | `502.0 / 36.8 / 56.4 / 13.7` | `152.1` | `502.0` | `0.0000` | `PASS` |
| `SYN-REC-04` | Đậu phụ + Trứng gà + Cơm trắng | `1` / `370g` | `433.7 / 23.4 / 53.8 / 13.7` | `433.7 / 23.4 / 53.8 / 13.7` | `117.2` | `433.7` | `0.0000` | `PASS` |
| `SYN-REC-05` | Nồi `2` suất (Phở khô + Ức gà + Cải) | `2` / `760g` | `936.4 / 74.6 / 131.9 / 8.4` | `936.4 / 74.6 / 131.9 / 8.4` | `123.2` | `468.2` | `0.0000` | `PASS` |

---

## 4. `POC-DATA-03` — Kiểm thử biên dữ liệu & `nutrientSnapshot` (`PASS` — `12/12`)

| Case ID | Nhóm biên | Kỳ vọng | Thực tế | Trạng thái |
|---|---|---|---|---|
| `DATA-BND-01` | `null` vs `0` (đơn chất) | `fat_g=null` giữ `null`, `hasIncompleteNutrients=true` | `actualFat=null`, `hasIncompleteNutrients=true` | `PASS` |
| `DATA-BND-02` | `null` vs `0` (tổng hợp món) | Món chứa nguyên liệu thiếu `fat_g` giữ `total.fat_g=null` | `totalFat=null`, `hasIncompleteNutrients=true` | `PASS` |
| `DATA-BND-03` | Đơn vị sai | Từ chối `bat`, `to`, `cup`, `""` với `INVALID_UNIT` | `4/4` trả `INVALID_UNIT` | `PASS` |
| `DATA-BND-04` | `ml` thiếu mật độ | `250 ml` không `densityGPerMl` trả `MISSING_DENSITY_FOR_ML` | `MISSING_DENSITY_FOR_ML` | `PASS` |
| `DATA-BND-05` | `ml` có mật độ hợp lệ | `100 mL × 0.92 g/mL = 92g` (`813.28 kcal`) | `92g`, `813.28 kcal` | `PASS` |
| `DATA-BND-06` | Nguyên liệu không tồn tại | `ING-999` trả `UNKNOWN_INGREDIENT` | `UNKNOWN_INGREDIENT` | `PASS` |
| `DATA-BND-07` | Món không tồn tại / rỗng | `null` và món `0` thành phần trả `UNKNOWN_DISH` | `[UNKNOWN_DISH, UNKNOWN_DISH]` | `PASS` |
| `DATA-BND-08` | Khối lượng không hợp lệ | `0`, `-50`, `NaN`, `Infinity`, `15000g` trả `INVALID_QUANTITY` | `5/5` trả `INVALID_QUANTITY` | `PASS` |
| `DATA-BND-09` | Chỉnh khẩu phần | `150g → 225g` (`1.5x`) nhân tuyến tính không sai lệch | `195 → 292.5 kcal` (`ratio=1.5`) | `PASS` |
| `DATA-BND-10` | Lỗi API USDA | Giả lập `503`/`429`/`TimeoutError` chuyển về DB nội bộ, `0` dữ liệu bịa | `inventedData=false`, fallback đúng | `PASS` |
| `DATA-BND-11` | Bất biến `nutrientSnapshot` | Sửa `ING-01` lên `999 kcal/100g` sau khi lưu bữa không đổi snapshot cũ | Snapshot cũ giữ `260 kcal`, bữa mới tính `1998 kcal` | `PASS` |
| `DATA-BND-12` | Độ chính xác trung gian | Không làm tròn sớm; khớp Oracle `BigInt` | `engineTotal == oracleTotal` (`100/3.3/6.7/1.0`) | `PASS` |

---

## 5. Kiến nghị kỹ thuật & Quyết định cần PO xử lý

1. **Chiến lược dữ liệu `F04` cho `G1 Demo`:** Dùng **USDA FoodData Central (`CC0 1.0`)** làm nguồn chuẩn hóa truy vết cho `50` nguyên liệu cốt lõi, gắn nhãn tường minh `vietnameseSubstitutionNotes` cho mọi nguyên liệu thay thế (như cá basa, rau muống, bánh phở tươi).
2. **Gỡ chặn `POC-DATA-02` trước `G2 Beta`:** PO tự cân thực tế hoặc phê duyệt `5` công thức chuẩn hóa có `edibleGrams` và `cookedYieldGrams` (ưu tiên `SQ-03b`: cơm nhà nhiều món, phở bò, bún chả, bánh mì thịt, cơm tấm); với nhóm "cơm nhà", hỗ trợ tách thành các nguyên liệu con (`cơm + thịt + rau`) thay vì một công thức cứng.
3. **Bản quyền Bảng VN 2017:** Giữ nguyên trạng thái `Pending Permission`, không nhập dữ liệu vào DB cho tới khi xác minh được quyền sử dụng hợp lệ.
