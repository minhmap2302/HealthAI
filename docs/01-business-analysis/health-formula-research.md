# HealthMate AI Vietnam — Health Formula Research (`HM-BA-007`)

## 1. Document Control

| Thuộc tính | Giá trị |
|---|---|
| **Task ID / Batch** | `HM-BA-007` (Priority `P0`) · Fast-Track Batch 01 (`HM-BA-006..009`) |
| **Phiên bản / Ngày** | `1.0` · `14/12/2026` |
| **Trạng thái** | `Accepted — Product Owner Approved` *(Nghiên cứu đối chiếu nguồn cho `F03` — **không phải thẩm định lâm sàng**)* |
| **Project Owner / Approved by** | Nguyễn Tiến Minh |
| **Ngày nghiệm thu (Acceptance Date)** | `15/12/2026` *(Batch 01 Final Human Acceptance; áp dụng ngoại lệ Governance có kiểm soát đã PO duyệt ngày `14/12/2026`: gộp `HM-BA-006..009` trên 1 nhánh/1 PR, không thay đổi vĩnh viễn `AGENTS.md` hay GitHub Governance)* |
| **Tích hợp Git & Trello** | `Git Integration: Pending Merge` · `Trello Synchronization: Pending` |
| **Phạm vi (Scope)** | Công thức tham khảo `F03` (BMI, BMR, TDEE) cho **người trưởng thành Việt Nam (`>= 18` tuổi)** trong V1 Web MVP phi lâm sàng *(cấm áp dụng cho `< 18` tuổi; trả lời `OQ-10`, `HYP-07`)* |
| **Tài liệu nguồn dự án** | [AGENTS.md](../../AGENTS.md), [problem-statement.md](./problem-statement.md), [target-audience.md](./target-audience.md), [feasibility-report.md](../00-discovery/feasibility-report.md), [HM-CR-001-all-age-strategy.md](../05-project-management/change-requests/HM-CR-001-all-age-strategy.md) |

---

## 2. Phân tách trạng thái kiểm chứng (Bắt buộc)

| Khía cạnh | Trạng thái hiện tại | Giải thích trung thực |
|---|---|---|
| **Nguồn tài liệu gốc (`SRC-01..03`, `SRC-05..07`: WHO, WPRO, Mifflin 1990, Frankenfield 2005, FAO/WHO/UNU 2004)** | **`Primary Source Verified`** *(truy xuất công khai ngày `14/12/2026`)* | Đã đối chiếu tổ chức/tác giả, năm, DOI/PMID/URL và phạm vi hỗ trợ thực tế của `6` nguồn gốc quốc tế. |
| **Nguồn tham chiếu Việt Nam (`SRC-04`: `QĐ 2892/QĐ-BYT`, Bộ Y tế 2022)** | **`Secondary Source Verified / Primary Source Pending`** | Mới đối chiếu qua các bản tổng hợp công khai của cơ sở y tế trong nước; **chưa tải và đối chiếu trực tiếp toàn văn PDF gốc trên cổng Bộ Y tế (`moh.gov.vn`)** — không đánh đồng với `Primary Source Verified`. |
| **Kiểm chứng số học & logic biên mức đặc tả (`EX-01..04`, `TC-01..08`)** | **`Calculation Verified (7/7)` · `Spec Validation Logic Checked (5/5)` · `App Unit Tests: NOT RUN`** | Đã chạy script cục bộ kiểm chứng `7/7` ca số học (`EX-01..04`, `TC-02`, `TC-05`, `TC-06`) và `5/5` ca logic kiểm tra đầu vào/xử lý `null` (`TC-01`, `TC-03`, `TC-04`, `TC-07`, `TC-08`); kiểm thử đơn vị trên mã nguồn ứng dụng là **`NOT RUN`** (Phase 5). Độ chính xác toán học **không** đồng nghĩa thẩm định lâm sàng. |
| **Tính áp dụng lâm sàng cho cá nhân người Việt & hệ số TDEE/ngưỡng cắt calo (`OQ-11`)** | **`Clinical applicability pending`** | Công thức ước lượng quần thể có sai số cá thể; chưa có dữ liệu hiệu chuẩn riêng trên mẫu người Việt cho BMR/TDEE; **không** tự bịa ngưỡng cắt calo hay mục tiêu giảm cân. |
| **Rà soát chuyên gia dinh dưỡng / y tế (`STK-05`)** | **`Expert review pending`** | Chưa có chuyên gia y tế/dinh dưỡng tham vấn hay ký xác nhận; bắt buộc giữ miễn trừ y tế rõ ràng trên giao diện `F03`. |

---

## 3. Danh mục nguồn tham chiếu chính thống đã đối chiếu (`SRC-01..SRC-07`)

| Mã | Tổ chức / Tác giả | Tên ấn phẩm | Ngày công bố | URL / DOI | Mục liên quan | Nội dung nguồn thực sự hỗ trợ | Quần thể & Giới hạn |
|---|---|---|---|---|---|---|---|
| **`SRC-01`** | World Health Organization (WHO) | *Obesity and overweight* (Fact Sheet) | Cập nhật công khai (tra cứu `14/12/2026`) | https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight | Adult BMI definition & cut-offs | Công thức $\text{BMI} = \frac{\text{kg}}{\text{m}^2}$ và ngưỡng quốc tế cho người lớn (`<18.5`, `18.5–24.9`, `>=25.0`, `>=30.0`). | Người trưởng thành toàn cầu; không phân biệt tỷ lệ mỡ/cơ hay khác biệt chủng tộc. |
| **`SRC-02`** | WHO Expert Consultation | *Appropriate body-mass index for Asian populations and its implications for policy and intervention strategies* (*The Lancet*, 363(9403): 157–163) | `10/01/2004` | DOI: `10.1016/S0140-6736(03)15268-3` · PMID: `14726171` | Summary & Public health action points | Giữ nguyên phân loại quốc tế WHO; bổ sung **điểm hành động y tế công cộng (public health action points)** cho quần thể châu Á tại **`23.0`** (tăng nguy cơ) và **`27.5`** (nguy cơ cao), kèm `32.5` & `37.5` kg/m². | Các nhóm châu Á có biên nguy cơ biến thiên (`22–25` và `26–31`); **không** đặt một ngưỡng chẩn đoán bắt buộc duy nhất cho mọi quốc gia châu Á. |
| **`SRC-03`** | WHO WPRO, IASO & IOTF | *The Asia-Pacific perspective: redefining obesity and its treatment* | `02/2000` | https://apps.who.int/iris/handle/10665/206936 | Table of BMI classification for Asian adults | Bảng phân loại châu Á–Thái Bình Dương (`<18.5`, `18.5–22.9`, `23.0–24.9` At risk/Overweight, `25.0–29.9` Obese I, `>=30.0` Obese II). | Khuyến nghị đồng thuận khu vực năm 2000; nên kết hợp vòng bụng/đánh giá lâm sàng, không dùng đơn độc để chẩn đoán bệnh. |
| **`SRC-04`** | Bộ Y tế Việt Nam *(`Secondary Source Verified / Primary Source Pending`)* | *Quyết định `2892/QĐ-BYT`: Hướng dẫn chẩn đoán và điều trị bệnh béo phì* | `22/10/2022` | Văn bản pháp quy Bộ Y tế VN *(chưa xác minh URL PDF gốc `moh.gov.vn` trong phiên)* | Phân loại mức độ béo phì theo BMI ở người trưởng thành | Ghi nhận qua tổng hợp thứ cấp công khai việc áp dụng phân loại WPRO châu Á tại Việt Nam (`<18.5` Thiếu cân, `18.5–22.9` Bình thường, `23.0–24.9` Thừa cân, `25.0–29.9` Béo phì độ I, `>=30.0` Béo phì độ II) và lưu ý kết hợp vòng bụng/lâm sàng. | Hướng dẫn chuyên môn lâm sàng cho bác sĩ; giữ trạng thái **`Secondary Source Verified / Primary Source Pending`** đến khi đối chiếu trực tiếp PDF gốc Bộ Y tế trước `G2 Beta`; **HealthAI không dùng để chẩn đoán hay chỉ định điều trị**. |
| **`SRC-05`** | Mifflin MD, St Jeor ST, Hill LA, Scott BJ, Daugherty SA, Koh YO | *A new predictive equation for resting energy expenditure in healthy individuals* (*Am J Clin Nutr*, 51(2): 241–247) | `02/1990` | DOI: `10.1093/ajcn/51.2.241` · PMID: `2305711` | Predictive REE equations (Men & Women) | Phương trình ước tính tiêu hao năng lượng nghỉ (REE/BMR) cho người lớn khỏe mạnh từ cân nặng (`kg`), chiều cao (`cm`), tuổi (`năm`), giới tính sinh học. | Xây dựng trên `n = 498` người lớn khỏe mạnh tại Mỹ (cân nặng bình thường & béo phì) bằng đo nhiệt lượng gián tiếp; không hiệu chuẩn riêng trên quần thể Việt Nam. |
| **`SRC-06`** | Frankenfield D, Roth-Yousey L, Compher C | *Comparison of predictive equations for resting metabolic rate in healthy nonobese and obese adults: a systematic review* (*J Am Diet Assoc*, 105(5): 775–789) | `05/2005` | DOI: `10.1016/j.jada.2005.02.005` · PMID: `15883556` | Evidence summary comparing RMR equations | Tổng quan hệ thống ghi nhận Mifflin–St Jeor đáng tin cậy hơn các phương trình cũ (như Harris–Benedict) trong nhóm người lớn khỏe mạnh nhưng vẫn có sai số đáng kể ở từng cá nhân. | Dựa trên nghiên cứu người trưởng thành khỏe mạnh phương Tây; nhấn mạnh không coi ước tính là đo lường chuyển hóa thực tế. |
| **`SRC-07`** | Joint FAO/WHO/UNU Expert Consultation | *Human energy requirements* (FAO Food and Nutrition Technical Report Series 1) | `2004` | https://www.fao.org/4/y5686e/y5686e00.htm | Chapter 5 — Energy requirements of adults (Table 5.3 PAL) | Định nghĩa $\text{TEE} = \text{BMR} \times \text{PAL}$ và 3 khoảng PAL cho lối sống người lớn: Ít vận động/nhẹ **`1.40–1.69`**, Hoạt động/trung bình **`1.70–1.99`**, Vận động mạnh **`2.00–2.40`** (`>2.40` khó duy trì lâu dài). | PAL là khoảng theo lối sống quần thể; các thang 5 bậc phổ biến trên app (`1.2 / 1.375 / 1.55 / 1.725 / 1.9`) **không** phải bậc chuẩn gốc của FAO/WHO/UNU. |

---

## 4. Phân tích công thức & Chuẩn phân loại cho `F03`

### 4.1. Công thức BMI người trưởng thành (`>= 18` tuổi)
$$\text{BMI} = \frac{\text{weight}_{\text{kg}}}{(\text{height}_{\text{cm}} / 100)^2}$$

### 4.2. So sánh các chuẩn phân loại BMI *(tuyệt đối không đánh đồng điểm hành động nguy cơ châu Á với ngưỡng chẩn đoán phổ quát)*

| Khoảng BMI ($\text{kg/m}^2$) | WHO Toàn cầu (`SRC-01`) | WHO 2004 Châu Á — *Public Health Action Points* (`SRC-02`) | WPRO 2000 & Tham chiếu `QĐ 2892/QĐ-BYT` VN (`SRC-03`, `SRC-04`) | Cách hiển thị an toàn đề xuất trong V1 (`Pending PO Confirmation`) |
|---|---|---|---|---|
| `< 18.5` | Thiếu cân (Underweight) | Thiếu cân (`< 18.5`) | Thiếu cân (Gầy) | Hiển thị nhãn tham khảo *"Dưới mức cân nặng trung bình tham khảo (`< 18.5`)"* |
| `18.5 – 22.9` | Bình thường (`18.5–24.9`) | Nguy cơ chấp nhận (`18.5–22.9`) | Bình thường (`18.5–22.9`) | Hiển thị *"Trong khoảng tham khảo phổ thông (`18.5–22.9`)"* |
| `23.0 – 24.9` | Bình thường (`18.5–24.9`) | **Điểm hành động tăng nguy cơ (`>= 23.0`)** | Thừa cân (`23.0–24.9`) | Hiển thị nhãn tham chiếu châu Á/VN (`23.0–24.9`) **kèm chú thích rõ**: theo ngưỡng WHO toàn cầu khoảng này nằm trong `18.5–24.9`, không phải chẩn đoán bệnh |
| `25.0 – 27.4` | Thừa cân (`25.0–29.9`) | Tăng nguy cơ (`23.0–27.4`) | Béo phì độ I (`25.0–29.9`) | Hiển thị theo thang tham chiếu châu Á/VN kèm chú thích khác biệt với ngưỡng WHO toàn cầu (`25.0–29.9` là thừa cân) |
| `27.5 – 29.9` | Thừa cân (`25.0–29.9`) | **Điểm hành động nguy cơ cao (`>= 27.5`)** | Béo phì độ I (`25.0–29.9`) | Hiển thị theo thang tham chiếu châu Á/VN + lưu ý trao đổi bác sĩ/chuyên gia nếu có yếu tố nguy cơ |
| `>= 30.0` | Béo phì (`>= 30.0`) | Nguy cơ cao (`>= 27.5`, các mốc `32.5` / `37.5`) | Béo phì độ II (`>= 30.0`) | Hiển thị mức vượt ngưỡng tham khảo + khuyến nghị trung tính trao đổi chuyên gia y tế để đánh giá toàn diện |

### 4.3. Phương trình Mifflin–St Jeor ước tính BMR (`SRC-05`, `SRC-06`)
- **Nam (`male`):** $\text{BMR} = 10 \times \text{weight}_{\text{kg}} + 6.25 \times \text{height}_{\text{cm}} - 5 \times \text{age}_{\text{years}} + 5$ (`kcal/ngày`)
- **Nữ (`female`):** $\text{BMR} = 10 \times \text{weight}_{\text{kg}} + 6.25 \times \text{height}_{\text{cm}} - 5 \times \text{age}_{\text{years}} - 161$ (`kcal/ngày`)
- **Giới hạn bắt buộc:** Yêu cầu giới tính sinh học (`male`/`female`); nếu người dùng chọn *"Khác / Không cung cấp"* thì **không** tự chọn ngầm một công thức mà đánh dấu BMR/TDEE là không áp dụng (`null` / cần chọn giới tính sinh học để tính công thức Mifflin–St Jeor).

### 4.4. Ước tính TDEE & Giả định hệ số vận động (`PAL` — `SRC-07`)
- **Công thức:** $\text{TDEE} = \text{BMR} \times \text{PAL}$ (`kcal/ngày`).
- **Khoảng chuẩn có nguồn (`SRC-07` — FAO/WHO/UNU 2004):**
  - Ít vận động / Hoạt động nhẹ: `PAL = 1.40 – 1.69` (trung điểm toán học khoảng: `1.55`)
  - Hoạt động trung bình: `PAL = 1.70 – 1.99` (trung điểm toán học khoảng: `1.85`)
  - Vận động mạnh: `PAL = 2.00 – 2.40` (trung điểm toán học khoảng: `2.20`)
- **Hạng mục giữ `Pending Validation` (không tự bịa):**
  1. Chọn hiển thị TDEE dạng **khoảng theo `SRC-07`** (khuyến nghị minh bạch nhất) hay một hệ số đại diện duy nhất cho từng mức vận động → **`Pending PO Decision`**.
  2. Mọi ngưỡng thâm hụt/thặng dư năng lượng (`kcal/ngày`) hay tốc độ giảm cân tối đa an toàn (`OQ-11`) → **`Pending Validation / Expert Review Required`**; tuyệt đối **không** tự bịa ngưỡng `-500 kcal` hay sàn `1200/1500 kcal` như quy tắc y khoa đã kiểm chứng.

---

## 5. Đơn vị, Làm tròn, Kiểm tra đầu vào & Ca không hỗ trợ

- **Đơn vị & Làm tròn:** Lưu và tính bằng hệ mét chuẩn (`kg`, `cm`, `năm`, `kcal/ngày`). Giữ đầy đủ độ chính xác thập phân trong tính toán trung gian; **chỉ làm tròn ở bước hiển thị**: BMI làm tròn `1` chữ số thập phân (half-up), BMR và TDEE làm tròn đến số nguyên `kcal/ngày`.
- **Biên đầu vào đề xuất cho V1 (`Design Proposal — Pending Validation`):**
  - `age`: số nguyên `>= 18` và `<= 120` *(mọi giá trị `< 18` bị chặn tuyệt đối theo ranh giới V1)*.
  - `height_cm`: số thực `100.0 – 250.0` cm *(ngoài khoảng → yêu cầu kiểm tra lại, tránh nhập nhầm mét sang cm)*.
  - `weight_kg`: số thực `25.0 – 300.0` kg *(ngoài khoảng → yêu cầu kiểm tra lại)*.
- **Tình huống ngoài phạm vi công thức (bắt buộc cảnh báo rõ trên UI):** Trẻ em/vị thành niên (`< 18`), phụ nữ mang thai hoặc đang cho con bú, bệnh nhân suy thận/suy tim/phù/cắt cụt chi/bệnh chuyển hóa hoặc nội tiết phức tạp, rối loạn ăn uống, vận động viên chuyên nghiệp khối lượng cơ rất cao, và người cao tuổi có suy giảm khối cơ (sarcopenia) — công thức `F03` không đại diện chính xác và phải chuyển tư vấn chuyên môn.
- **Nguyên tắc trình bày an toàn:** Dùng tiếng Việt trung tính, không kỳ thị hình thể; luôn gắn nhãn *"Giá trị ước tính tham khảo từ công thức quần thể — không phải chẩn đoán y tế hoặc chỉ định chế độ ăn điều trị"*.

---

## 6. Ví dụ tính toán tổng hợp & Kiểm thử biên (`Synthetic Data — Calculation Verified`)

### 6.1. Bốn ví dụ tính toán tổng hợp (`EX-01..EX-04`)

| Mã | Dữ liệu giả lập (không phải người thật) | BMI thô → Hiển thị | Phân loại tham chiếu (VN/WPRO vs WHO toàn cầu) | BMR Mifflin–St Jeor (thô → hiển thị) | TDEE theo khoảng PAL `SRC-07` (`kcal/ngày`) |
|---|---|---|---|---|---|
| **`EX-01`** | Nam, `28` tuổi, `170` cm, `65` kg, Vận động nhẹ (`1.40–1.69`) | `22.4913...` → **`22.5`** | Bình thường (cả VN/WPRO & WHO) | `1577.5` → **`1578`** | **`2209 – 2666`** |
| **`EX-02`** | Nữ, `24` tuổi, `158` cm, `59` kg, Vận động nhẹ (`1.40–1.69`) | `23.6340...` → **`23.6`** | Thừa cân / Tăng nguy cơ (VN/WPRO & WHO 2004 `>=23`) · *Bình thường theo WHO toàn cầu (`18.5–24.9`)* | `1296.5` → **`1297`** | **`1815 – 2191`** |
| **`EX-03`** | Nam, `35` tuổi, `168` cm, `76` kg, Trung bình (`1.70–1.99`) | `26.9274...` → **`26.9`** | Béo phì độ I (VN/WPRO) · *Thừa cân theo WHO toàn cầu (`25.0–29.9`)* | `1640.0` → **`1640`** | **`2788 – 3264`** |
| **`EX-04`** | Nữ, `20` tuổi, `160` cm, `45` kg, Trung bình (`1.70–1.99`) | `17.5781...` → **`17.6`** | Thiếu cân (`< 18.5`, cả 2 chuẩn) | `1189.0` → **`1189`** | **`2021 – 2366`** |

### 6.2. Ca kiểm thử biên (`TC-01..TC-08`)

| Mã | Đầu vào giả lập | Hành vi kỳ vọng | Lý do |
|---|---|---|---|
| **`TC-01`** | `age = 17`, `165 cm`, `55 kg`, Nam | **Từ chối (Reject)** — V1 chỉ hỗ trợ `>= 18` | Ranh giới cứng V1 MVP (`HM-CR-001`) |
| **`TC-02`** | `age = 18`, `165 cm`, `55 kg`, Nữ | **Chấp nhận** — BMI `20.2`, BMR `1330` | Biên dưới hợp lệ của tuổi trưởng thành |
| **`TC-03`** | `height_cm = 1.70` *(nhập nhầm mét)* | **Từ chối** — Gợi ý nhập theo `cm` (`100–250`) | Ngăn lỗi đơn vị gây BMI khổng lồ |
| **`TC-04`** | `weight_kg = 0` hoặc âm | **Từ chối** — Báo lỗi biên hợp lệ | Ngăn phép tính vô nghĩa |
| **`TC-05`** | BMI đúng biên `23.0` (`160 cm`, `58.88 kg`) | Phân loại vào nhóm `>= 23.0` kèm chú thích WHO toàn cầu | Kiểm tra biên đóng dưới `23.0` |
| **`TC-06`** | BMI đúng biên `25.0` (`160 cm`, `64.0 kg`) | Phân loại vào nhóm `>= 25.0` kèm chú thích khác biệt chuẩn | Kiểm tra biên đóng dưới `25.0` |
| **`TC-07`** | Giới tính = *"Không cung cấp"* | Tính BMI bình thường; BMR & TDEE = `null` kèm giải thích | Không tự đoán giới tính sinh học cho Mifflin–St Jeor |
| **`TC-08`** | Chưa chọn mức vận động (`PAL = null`) | Tính BMI & BMR bình thường; TDEE = `null` | Không tự gán ngầm hệ số vận động |

---

## 7. Acceptance Criteria (`HM-BA-007`)

| Mã tiêu chí | Mô tả tiêu chí nghiệm thu | Bằng chứng tự kiểm chứng | Trạng thái |
|---|---|---|---|
| **`BA007-AC01`** | Đối chiếu nguồn chính thống thực sự truy xuất được cho BMI (WHO/WPRO/VN), BMR (Mifflin–St Jeor) và TDEE (FAO/WHO/UNU) | `6` nguồn quốc tế `Primary Source Verified` (`SRC-01..03`, `SRC-05..07`); `SRC-04` (`QĐ 2892/QĐ-BYT`) ghi rõ **`Secondary Source Verified / Primary Source Pending`** | `PASS — Verified and Accepted` |
| **`BA007-AC02`** | Phân biệt rõ ngưỡng hành động nguy cơ châu Á với phân loại quốc tế WHO; không tự bịa ngưỡng y khoa/cắt calo | Mục 4.2 & 4.4 đối chiếu rõ 3 chuẩn; giữ `OQ-11` và chọn hiển thị PAL đơn/khoảng ở `Pending Validation` | `PASS — Verified and Accepted` |
| **`BA007-AC03`** | Tách bạch trạng thái xác minh nguồn, số học, áp dụng lâm sàng và rà soát chuyên gia | Mục 2 tách rõ `Primary Source Verified`, `Secondary Source Verified / Primary Source Pending`, `Calculation Verified`, `Clinical applicability pending`, `Expert review pending` | `PASS — Verified and Accepted` |
| **`BA007-AC04`** | Bao gồm đơn vị, làm tròn, biên đầu vào, ca loại trừ lâm sàng, ví dụ tổng hợp và boundary test cases có bằng chứng kiểm chứng rõ ràng | Mục 5–6 kiểm chứng bằng script cục bộ: `7/7` ca số học (`EX-01..04`, `TC-02/05/06`) `PASS`, `5/5` ca logic đầu vào/`null` (`TC-01/03/04/07/08`) `PASS`, `App Unit Tests: NOT RUN` (Phase 5) | `PASS — Verified and Accepted` |

*(Final Human Acceptance: **Approved by Nguyễn Tiến Minh** ngày **`15/12/2026`** · `BA007-AC01..04: 4/4 PASS — Verified and Accepted` · `Git Integration: Pending Merge` · `Trello Synchronization: Pending`.)*
