# HealthMate AI Vietnam — Target Audience

## 1. Document Control

| Thuộc tính | Giá trị |
|---|---|
| **Mã tài liệu / Task ID** | `HM-BA-002` |
| **Tên tài liệu** | Target Audience — HealthMate AI Vietnam |
| **Giai đoạn** | Phase 1 — Business Analysis |
| **Phiên bản** | `1.1` |
| **Ngày lập** | `10/12/2026` *(Cập nhật theo `HM-CR-001C`: `14/12/2026`)* |
| **Project Owner** | Nguyễn Tiến Minh |
| **Trello Card** | https://trello.com/c/Bh8Vg4gk |
| **Git Branch** | `docs/hm-ba-002-target-audience` |
| **Git Baseline** | `95474f0` |
| **Dependency** | `HM-BA-001` — Completed (`PR #3` merged tại `95474f0`) |
| **Trạng thái** | `Updated via HM-CR-001C — Verified (HM-CR-001D) & PO Accepted (14/12/2026) — Pending Merge` |

### Quy ước phân loại bằng chứng sử dụng trong tài liệu (`R07`)

Mọi nhận định trong tài liệu này được gắn nhãn tường minh theo 6 mức phân loại dưới đây nhằm tách bạch quyết định dự án, bằng chứng sơ bộ và đánh giá phân tích chưa kiểm chứng:

- **`Documented Project Decision`:** Quyết định định hướng, phạm vi, đối tượng hoặc ràng buộc đã được Project Owner phê duyệt trong tài liệu quản trị, Discovery hoặc Project Management.
- **`Preliminary Research Finding`:** Ghi nhận sơ bộ từ tra cứu nguồn công khai trong Phase 0 (`D01–D06`), chưa qua thực nghiệm độc lập, khảo sát thực địa hay thẩm định pháp lý/lâm sàng.
- **`Project Assumption`:** Giả định lập kế hoạch về phạm vi dữ liệu khởi tạo, nguồn lực, hành vi tiếp nhận hoặc ngân sách vận hành, cần hiệu chỉnh khi có bằng chứng thực tế.
- **`Unvalidated Hypothesis`:** Giả thuyết về đặc điểm phân khúc, nhu cầu, nỗi đau, mức độ quan ngại hoặc hành vi người dùng — chưa được kiểm chứng qua khảo sát người dùng thật.
- **`Proposed Success Metric`:** Chỉ số đo lường đề xuất cho các giai đoạn kiểm chứng sau (kế thừa `SM-01..SM-08` từ `HM-BA-001`) — chưa có dữ liệu thực đo.
- **`Provisional Analytical Judgment`:** Nhận định chấm điểm và phân tầng ưu tiên tạm thời do BA và Project Owner sử dụng để tập trung nguồn lực Solo Developer, **không** phải kết quả đo đạc thị trường và có thể điều chỉnh sau `HM-BA-003`.

### Lịch sử thay đổi

| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| `1.0 — Draft` | `10/12/2026` | Khởi tạo bản thảo hoàn chỉnh `HM-BA-002` gồm 19 mục theo quyết định phê duyệt triển khai của Project Owner (tích hợp đầy đủ `R01–R08` và `AC01–AC10`). |
| `1.0` | `10/12/2026` | Project Owner nghiệm thu có điều kiện và hoàn tất 3 tinh chỉnh cuối (`RF01`: gắn nhãn `Future Candidate — Pending PO Approval` cho các ý tưởng trợ năng/giọng nói chưa cam kết trong V2/V3; `RF02`: chuẩn hóa ngôn ngữ giả thuyết cho nhu cầu, tài chính, trình độ số và mức độ sẵn sàng tiếp nhận tại các phân khúc, đặc biệt Mục 9.2 và `SEG-01`/`SEG-02`; `RF03`: cập nhật trạng thái `PO Accepted — Pending Merge`, bảo toàn phiên bản `1.0` và không tuyên bố đã hoàn tất khảo sát người dùng, thẩm định pháp lý hay xác nhận lâm sàng). |
| `1.1` | `14/12/2026` | Cập nhật có chọn lọc theo `HM-CR-001C`: bổ sung nhóm ứng viên đối tượng nghiên cứu tương lai V2 (trẻ em, vị thành niên, phụ huynh/người giám hộ, gia đình, nhu cầu chuyên biệt người cao tuổi — `Unvalidated Future Research Candidates`, `NOT APPROVED FOR DEVELOPMENT`, chịu Quy tắc phổ quát `AGE-G01..AGE-G06` theo `ADJ-02`/`ADJ-03`); bảo toàn `100%` phân khúc V1 (`SEG-01..SEG-05`), tiêu chí `C1–C7`, 5 tổng điểm (`4.20 / 4.20 / 3.60 / 3.35 / 2.35`), `AUD-HYP`, `RQ`, `AUD-RISK` và toàn bộ ranh giới lâm sàng hiện có. |

---

## 2. Purpose and Scope

### 2.1. Mục đích tài liệu

Tài liệu `HM-BA-002` xác định, phân tích và ưu tiên hóa đối tượng người dùng mục tiêu của **HealthMate AI Vietnam** cho giai đoạn **V1 Web MVP (`F01–F09`, người trưởng thành `18+`)** trong khuôn khổ tầm nhìn dài hạn mọi lứa tuổi phân pha tại [HM-CR-001-all-age-strategy.md](../05-project-management/change-requests/HM-CR-001-all-age-strategy.md), dựa trên sự cân bằng giữa:
- Bài toán kinh doanh và nỗi đau người dùng giả thuyết từ `HM-BA-001` (`PP-01..PP-07`, `BO-01..BO-06`).
- Tính khả thi triển khai trong nguồn lực **Solo Developer** và trần ngân sách vận hành **`500.000 VNĐ/tháng`** (`Documented Project Decision` / `Project Assumption`).
- Khả năng tiếp cận (`Accessibility`), tính sẵn sàng dùng Web-first và bản địa hóa tiếng Việt (`Vietnamese-first`).
- Các ranh giới bắt buộc về **an toàn y tế** và **quyền riêng tư dữ liệu sức khỏe** (`AGENTS.md`, `D04`, `D06`).

### 2.2. Phạm vi tài liệu

- **Trong phạm vi (`In-Scope`):**
  - Thiết lập khung phân khúc đa chiều cho người trưởng thành tại Việt Nam (`>= 18` tuổi).
  - Đánh giá 5 phân khúc ứng viên (`SEG-01..SEG-05`) và phân loại sơ bộ thành **Primary Target Audience** (gồm Lead Primary & Co-primary), **Secondary Target Audience** và **Future Audience**.
  - Phân tách rõ ranh giới loại trừ đối tượng, tình huống y khoa bị loại trừ và nhóm người trưởng thành cần cân nhắc an toàn bổ sung.
  - Phân tích khả năng tiếp cận, trình độ số và rào cản tiếp nhận trong biên phạm vi MVP `F01–F09`.
  - Thiết lập 5 ma trận truy vết cốt lõi và bộ câu hỏi nghiên cứu trung lập (`RQ-01..RQ-10`) bàn giao cho `HM-BA-003`.
- **Ngoài phạm vi (`Out-of-Scope`):**
  - **Không** tự mở rộng phạm vi MVP ngoài `F01–F09` và các yêu cầu xuyên suốt đã duyệt tại [feasibility-report.md](../00-discovery/feasibility-report.md) (`R08`).
  - **Không** thực hiện khảo sát người dùng hoặc tạo kết quả khảo sát giả lập *(thuộc `HM-BA-003`)*.
  - **Không** xây dựng chân dung người dùng chi tiết hay User Personas giả tưởng *(thuộc `HM-BA-004`)*.
  - **Không** thiết kế luồng màn hình chi tiết hay tính năng sàng lọc y khoa mới *(luồng nghiệp vụ thuộc `HM-BA-006`, quy tắc nghiệp vụ thuộc `HM-BA-008`)*.
  - **Không** chỉnh sửa bất kỳ tài liệu nguồn hiện có nào để xử lý doc drift (`R08`).

---

## 3. Relationship to HM-BA-001

`HM-BA-002` kế thừa trực tiếp và bảo toàn nguyên vẹn toàn bộ định danh, phân loại bằng chứng và quyết định đã phê duyệt tại [problem-statement.md](./problem-statement.md) (`HM-BA-001`, `PR #3` merged tại `95474f0`) (`R07`):

- **Bảo toàn định danh từ `HM-BA-001`:**
  - **7 nhóm nỗi đau người dùng:** `PP-01..PP-07` (`Unvalidated Hypothesis`).
  - **6 nguyên nhân gốc:** `RC-01..RC-06` (`Preliminary Research Finding` / `Unvalidated Hypothesis`).
  - **6 mục tiêu kinh doanh:** `BO-01..BO-06` (`Documented Project Decision` / định hướng chiến lược).
  - **4 trụ cột định vị giá trị:** `USP01–USP04` (`Unvalidated Hypothesis`, trong đó `USP01` ưu tiên MVP, `USP02` có điều kiện safety gate, `USP03` thuộc V2 và `USP04` thuộc V3).
  - **8 chỉ số thành công đề xuất:** `SM-01..SM-08` (`Proposed Success Metric`).
  - **5 giả định dự án & 8 giả thuyết kiểm chứng:** `ASM-01..ASM-05` và `HYP-01..HYP-08`.
- **Trả lời câu hỏi mở bàn giao từ `HM-BA-001` (`OQ-01`, `OQ-02`):**
  - **`OQ-01` (thuộc trách nhiệm trực tiếp của `HM-BA-002`):** Đề xuất khung phân khúc ứng viên (`SEG-01..SEG-05`) và phân tầng ưu tiên tạm thời (`Lead Primary = SEG-01`, `Co-primary = SEG-02`, `Secondary = SEG-03 & SEG-04`, `Future = SEG-05 + nhóm V2/V3`) để kiểm chứng tại `HM-BA-003`.
  - **`OQ-02` (đồng sở hữu `HM-BA-002` và `HM-BA-006`):** `HM-BA-002` xác lập rõ ranh giới đối tượng trưởng thành (`>= 18`), nhóm loại trừ, tình huống y khoa bị loại trừ và nguyên tắc cảnh báo chuyển hướng ở cấp độ định nghĩa đối tượng; thiết kế điểm chạm giao diện và luồng xử lý cụ thể trong onboarding/sử dụng được chuyển giao sang `HM-BA-006` và `HM-BA-008`.
- **Vai trò đầu vào cho các task kế tiếp trong Phase 1:**
  - Cung cấp khung phân khúc, nguyên tắc chọn mẫu tránh đếm trùng và bộ câu hỏi trung lập `RQ-01..RQ-10` cho **`HM-BA-003` (User Survey)**.
  - Tạo cấu trúc đối tượng nền tảng (không tạo persona giả tưởng) để **`HM-BA-004` (User Personas)** kết hợp với dữ liệu thực tế từ `HM-BA-003`.
  - Cung cấp ranh giới an toàn và nhu cầu tiếp cận cho **`HM-BA-006` (Business Processes)**, **`HM-BA-008` (Business Rules)** và **`HM-BA-009` (BRD)**.

---

## 4. Target Audience Overview

Theo quyết định đã phê duyệt tại [AGENTS.md](../../AGENTS.md), [feasibility-report.md](../00-discovery/feasibility-report.md) và [security-legal-research.md](../00-discovery/security-legal-research.md), phạm vi đối tượng tổng quát của HealthMate AI Vietnam là **người trưởng thành (`>= 18` tuổi) tại Việt Nam** có nhu cầu tự theo dõi dinh dưỡng, cân nặng và thói quen sức khỏe phổ thông hằng ngày (`Documented Project Decision`).

Tuy nhiên, **"người trưởng thành tại Việt Nam"** không phải là một tập đồng nhất. Các nhóm người trưởng thành khác nhau rất lớn về:
1. **Bối cảnh bữa ăn hằng ngày:** Ăn quán/cơm văn phòng, ăn quanh trường học, tự chuẩn bị bữa theo mục tiêu tập luyện, hay ăn cơm gia đình đa món.
2. **Động lực và mức độ chi tiết khi theo dõi:** Muốn ước lượng nhanh gọn để duy trì thói quen, hay cần kiểm soát sát macronutrients và khối lượng gram.
3. **Nguồn lực thời gian, tài chính và thiết bị:** Dùng trình duyệt máy tính trong giờ làm, trình duyệt di động khi ra ngoài, nhạy cảm với chi phí thuê bao, hay cần hỗ trợ tiếp cận số bổ sung.
4. **Mức độ thận trọng về an toàn y tế và quyền riêng tư:** Quan ngại về ảnh chụp/dữ liệu cá nhân, hoặc có tình trạng sức khỏe cần nhấn mạnh ranh giới phi lâm sàng.

Do nguồn lực phát triển là **1 Solo Developer** với ngân sách vận hành tối đa **`500.000 VNĐ/tháng`** và tập dữ liệu khởi tạo mục tiêu **`50` nguyên liệu + `20` món Việt** (`ASM-01`, `ASM-03`, `ASM-04`), việc phân khúc và xác lập ưu tiên tạm thời là bắt buộc để tập trung thiết kế MVP đúng trọng tâm, tránh phình phạm vi nhưng **không** tự động loại trừ các người dùng trưởng thành hợp lệ khác.

### Tóm tắt phân tầng đối tượng sơ bộ (`Provisional Analytical Judgment`)

| Tầng đối tượng | Phân khúc / Nhóm | Vai trò trong Web MVP (`F01–F09`) | Trạng thái |
|---|---|---|---|
| **Primary — Lead** | **`SEG-01`** Nhân viên văn phòng | Định hướng ưu tiên chính cho trải nghiệm ghi nhận bữa ăn nhanh, Web-first (desktop + mobile web) và danh mục món Việt phổ biến | `Provisional — Chờ HM-BA-003` |
| **Primary — Co-primary** | **`SEG-02`** Sinh viên đại học (`>= 18` tuổi) | Đồng ưu tiên cho giá trị MVP miễn phí, tiếp cận Web-first và tuyển mẫu mở rộng cho nghiên cứu khám phá / `G2 Beta` | `Provisional — Chờ HM-BA-003` |
| **Secondary** | **`SEG-03`** Người tập luyện thể thao phong trào<br>**`SEG-04`** Người trưởng thành quan tâm dinh dưỡng hằng ngày & thói quen sống khỏe | Được phục vụ tốt trong phạm vi `F01–F09` hiện có nhưng không làm phình phạm vi MVP vượt `50` nguyên liệu / `20` món hay thêm tính năng V2/V3 | `Provisional — Chờ HM-BA-003` |
| **Future Audience** | **`SEG-05`** Người trưởng thành cần hỗ trợ tiếp cận số bổ sung<br>Các nhóm phụ thuộc năng lực V2/V3 (`USP03`, mã vạch, `USP04`)<br>**Ứng viên nghiên cứu V2 đa độ tuổi (`HM-CR-001`):** trẻ em, vị thành niên (`< 18`), phụ huynh/người giám hộ, gia đình & nhu cầu chuyên biệt người cao tuổi | Hưởng lợi đầy đủ hơn sau khi bổ sung định hướng V2/V3 và các đề xuất hỗ trợ tiếp cận mở rộng *(`Future Candidate — Pending PO Approval`)*. Riêng nhóm `< 18`/gia đình/giám hộ là **`Unvalidated Future Research Candidates — NOT APPROVED FOR DEVELOPMENT`**, bị chặn bởi `AGE-G01..AGE-G06` & phê duyệt PO | `Provisional — Post-MVP` |
| **Ngoài ranh giới an toàn / V1 MVP** | Trẻ em & vị thành niên (`< 18` tuổi) — *Excluded Users khỏi V1 MVP* *(chỉ xem xét ở V2 sau khi vượt đủ `AGE-G01..AGE-G06` + duyệt PO)*<br>Chẩn đoán/kê đơn, thai kỳ & cho con bú, dinh dưỡng lâm sàng bệnh nền phức tạp, rối loạn ăn uống/giảm cân cực đoan, cấp cứu `115` — *Excluded Medical Use Cases* | Áp dụng ranh giới **Non-Compensatory Safety Gate** trên toàn bộ hệ thống | `Documented Project Decision` |

---

## 5. User Segmentation Framework

### 5.1. Khung 13 thuộc tính phân tích phân khúc

Mỗi phân khúc ứng viên (`SEG-01..SEG-05`) được đánh giá nhất quán trên 13 chiều phân tích:

| # | Thuộc tính phân tích | Mục đích đánh giá trong BA |
|---|---|---|
| 1 | **Mục tiêu người dùng (User Goals)** | Xác định kết quả sức khỏe/dinh dưỡng phổ thông mà nhóm hướng tới |
| 2 | **Nỗi đau liên quan từ `HM-BA-001` (Relevant Pain Points)** | Liên kết trực tiếp với `PP-01..PP-07` mà không tự tạo vấn đề mới thiếu căn cứ |
| 3 | **Bối cảnh sinh hoạt hằng ngày (Daily Lifestyle Context)** | Xác định địa điểm ăn, kiểu bữa ăn (món quán/cơm nhà), thiết bị và nhịp sinh hoạt |
| 4 | **Trình độ số (Digital Literacy)** | Đánh giá khả năng tương tác với Web App, tải ảnh và chỉnh sửa khẩu phần *(không gắn khuôn mẫu tuổi/nghề)* |
| 5 | **Kiến thức dinh dưỡng (Nutrition Knowledge)** | Đánh giá mức độ quen thuộc với calo, macros, đơn vị gram và trạng thái sống/chín |
| 6 | **Ràng buộc thời gian (Time Constraints)** | Xác định áp lực thời gian khi ghi nhận bữa ăn và xác nhận khẩu phần |
| 7 | **Ràng buộc tài chính (Financial Constraints)** | Đánh giá mức độ phù hợp với mô hình **MVP miễn phí** và kỳ vọng chi phí |
| 8 | **Nhu cầu khả năng tiếp cận (Accessibility Needs)** | Xác định nhu cầu baseline accessibility trong MVP và nhu cầu hỗ trợ bổ sung |
| 9 | **Mối quan ngại quyền riêng tư (Privacy Concerns)** | Đánh giá mức độ nhạy cảm với ảnh chụp, chỉ số cơ thể, câu hỏi sức khỏe và consent |
| 10 | **Giá trị sản phẩm kỳ vọng (Expected Product Value)** | Xác định trụ cột giá trị (`USP01`, `USP02` có điều kiện) mà nhóm kỳ vọng |
| 11 | **Mức độ liên quan chức năng MVP (MVP Feature Relevance)** | Đối chiếu trực tiếp với `F01–F09` và yêu cầu xuyên suốt |
| 12 | **Cân nhắc an toàn y tế (Medical Safety Considerations)** | Nhận diện các điểm chạm cần cảnh báo ranh giới phi lâm sàng hoặc chuyển hướng `115` |
| 13 | **Trạng thái bằng chứng (Evidence Status)** | Ghi nhận minh bạch trạng thái kiểm chứng hiện tại (tất cả đều chưa qua khảo sát thực tế) |

### 5.2. Nguyên tắc chồng lấn phân khúc (`R01` — Overlapping Segments)

Năm phân khúc ứng viên `SEG-01..SEG-05` **không loại trừ lẫn nhau (not mutually exclusive)**:
- Một cá nhân có thể đồng thời thuộc nhiều chiều đặc điểm — ví dụ: một **sinh viên đại học `>= 18` (`SEG-02`)** đồng thời có thể là **người tập luyện thể thao phong trào (`SEG-03`)**, hoặc một **nhân viên văn phòng (`SEG-01`)** đồng thời có **nhu cầu hỗ trợ tiếp cận số bổ sung (`SEG-05`)**.
- Để tránh nhầm lẫn khi phân tích và thiết kế nghiên cứu, tài liệu phân tách rõ **3 chiều độc lập**:
  1. **Bối cảnh lối sống & lịch trình (`Lifestyle Context`):** Ví dụ đi làm văn phòng (`SEG-01`) hay đang học đại học (`SEG-02`).
  2. **Mục tiêu sức khỏe & dinh dưỡng (`User Goals`):** Ví dụ tối ưu thể hình/tập luyện phong trào (`SEG-03`) hay duy trì thói quen ăn uống cân bằng hằng ngày (`SEG-04`).
  3. **Nhu cầu hỗ trợ tiếp cận số (`Accessibility Needs`):** Mức hỗ trợ giao diện/thao tác bổ sung ngoài baseline accessibility (`SEG-05`).
- **Quy tắc cho `HM-BA-003` và `HM-BA-004`:** Khi tuyển mẫu và tổng hợp phản hồi khảo sát, **tuyệt đối không đếm trùng (no double-counting)** cùng một người tham gia vào nhiều phân khúc; mỗi người tham gia được gắn **1 nhãn phân khúc chính (primary tag)** phản ánh bối cảnh nổi trội nhất và có thể ghi chú thêm **nhãn đặc điểm phụ (secondary attribute)** để phân tích định tính.

### 5.3. Nguyên tắc tránh định kiến nhân khẩu học (`R02` — Avoid Demographic Stereotypes)

Tài liệu tuân thủ nghiêm ngặt nguyên tắc không suy diễn rập khuôn theo độ tuổi hay nghề nghiệp:
- **Không** mặc định mọi sinh viên đều có trình độ số cao hoặc đều hạn chế tài chính.
- **Không** mặc định mọi nhân viên văn phòng đều ít vận động hoặc đều ăn ngoài toàn bộ các bữa.
- **Không** mặc định người trung niên hay người lớn tuổi đều có trình độ số thấp hoặc đều mắc bệnh nền.
- Mọi mô tả xu hướng trong Mục 6 chỉ là **giả thuyết phân tích chưa kiểm chứng (`Unvalidated Hypothesis`)** phục vụ đặt câu hỏi khám phá, không phải chân lý về từng nhóm nhân khẩu học.
- Riêng **`SEG-05`** được định nghĩa lại xoay quanh **nhu cầu hỗ trợ tiếp cận số bổ sung thực tế** *(ví dụ: khó thao tác trên màn hình nhỏ/nhiều trường nhập liệu, cần chữ lớn/tương phản cao nâng cao, ít quen quy trình web phức tạp hoặc cần hỗ trợ nhận thức/ngôn ngữ đơn giản hóa)* thay vì gán nhãn dựa trên độ tuổi đơn thuần.

---

## 6. Candidate User Segments

> **Cảnh báo trạng thái bằng chứng:** Toàn bộ `SEG-01..SEG-05` đều là **`Candidate Segment — Unvalidated Hypothesis`**. Tài liệu **không** sử dụng hay bịa đặt bất kỳ số liệu quy mô thị trường, tỷ lệ dân số hay thống kê hành vi khảo sát nào.

### 6.1. `SEG-01` — Nhân viên văn phòng (`Office Workers`)

| Thuộc tính | Phân tích ứng viên (`Unvalidated Hypothesis`) |
|---|---|
| **Mục tiêu người dùng** | Kiểm soát cân nặng (giữ cân hoặc giảm cân lành mạnh), nắm rõ năng lượng bữa trưa/tối và duy trì thói quen ăn uống đều đặn giữa lịch làm việc bận rộn. |
| **Nỗi đau liên quan (`HM-BA-001`)** | `PP-01`, `PP-02`, `PP-04`, `PP-05`, `PP-07` *(và một phần `PP-03`, `PP-06`)*. |
| **Bối cảnh sinh hoạt hằng ngày** | Giả thuyết thường ăn trưa tại quán, đặt cơm văn phòng (cơm tấm, bún chả, phở, cơm phần nhiều món) hoặc mang cơm tự nấu; mức độ vận động đa dạng (không mặc định tất cả đều ít vận động — `R02`); giả thuyết thường sử dụng cả máy tính làm việc lẫn điện thoại hằng ngày. |
| **Trình độ số** | Giả thuyết ở mức trung bình đến khá khi dùng trình duyệt Web và ứng dụng phổ thông; vẫn có sự khác biệt giữa từng ngành nghề/cá nhân (`R02`). |
| **Kiến thức dinh dưỡng** | Giả thuyết đa dạng từ cơ bản đến trung bình; một bộ phận có thể quan tâm tổng calo hơn là cân từng gram nguyên liệu sống/chín. |
| **Ràng buộc thời gian** | Giả thuyết thường chịu áp lực thời gian cao vào khung giờ ăn trưa và cuối ngày; thao tác ghi bữa ăn kéo dài có nguy cơ làm gián đoạn thói quen (`PP-05`). |
| **Ràng buộc tài chính** | Đa dạng theo mức thu nhập; không giả định đồng nhất về khả năng chi trả, nhưng giả thuyết vẫn nhạy cảm với giá trị thực trước khi bỏ tiền — mô hình **MVP miễn phí** được kỳ vọng giúp giảm ma sát dùng thử. |
| **Nhu cầu khả năng tiếp cận** | Cần giao diện Web responsive mượt trên cả trình duyệt di động (khi chụp/ghi bữa trưa) và màn hình máy tính (khi xem dashboard), tiếng Việt tự nhiên, thao tác ngắn gọn. |
| **Mối quan ngại quyền riêng tư** | Giả thuyết ở mức trung bình–cao đối với ảnh bữa ăn, cân nặng, dữ liệu sức khỏe cá nhân và minh bạch cách ứng dụng xử lý dữ liệu (`PP-07`). |
| **Giá trị sản phẩm kỳ vọng** | Giả thuyết kỳ vọng ghi nhận bữa ăn Việt nhanh nhờ AI gợi ý nhưng vẫn kiểm soát được khẩu phần, thấy rõ nguồn tính (`USP01`) và theo dõi tiến độ tập trung trên dashboard (`F08`). |
| **Mức độ liên quan MVP** | Rất cao với `F01–F08`; trung bình–cao với `F09` *(chỉ khi đạt safety gate)* cho câu hỏi dinh dưỡng/sức khỏe phổ thông. |
| **Cân nhắc an toàn y tế** | Giữ ranh giới wellness phổ thông; cảnh báo không thay thế bác sĩ với người có bệnh nền ổn định hoặc câu hỏi triệu chứng căng thẳng/mệt mỏi công việc; chuyển hướng `115` nếu có dấu hiệu cấp cứu. |
| **Trạng thái bằng chứng** | `Candidate Segment — Unvalidated Hypothesis` *(cần kiểm chứng tại `HM-BA-003`)*. |

### 6.2. `SEG-02` — Sinh viên đại học từ 18 tuổi trở lên (`University Students >= 18`)

| Thuộc tính | Phân tích ứng viên (`Unvalidated Hypothesis`) |
|---|---|
| **Mục tiêu người dùng** | Hiểu khẩu phần ăn hằng ngày, quản lý cân nặng chủ động, xây dựng thói quen ăn uống lành mạnh hơn trong bối cảnh sống tự lập hoặc bán tự lập. |
| **Nỗi đau liên quan (`HM-BA-001`)** | `PP-01`, `PP-02`, `PP-03`, `PP-05`, `PP-06` *(và `PP-04`, `PP-07`)*. |
| **Bối cảnh sinh hoạt hằng ngày** | Giả thuyết thường ăn cơm bình dân, quán ăn quanh trường, bánh mì/phở/bún hoặc tự nấu đơn giản; lịch học có thể linh hoạt theo ca với giờ ăn ít cố định; giả thuyết thường xuyên sử dụng điện thoại và máy tính xách tay. |
| **Trình độ số** | Giả thuyết một bộ phận có thể quen thuộc với Web/công cụ AI, nhưng **không** mặc định mọi sinh viên đều có trình độ số cao hoặc đồng đều (`R02`). |
| **Kiến thức dinh dưỡng** | Giả thuyết phổ biến ở mức cơ bản đến trung bình và có thể tiếp cận nhiều thông tin dinh dưỡng phân mảnh trên mạng xã hội (`PP-03`). |
| **Ràng buộc thời gian** | Giả thuyết ở mức trung bình; có thể linh hoạt hơn vào một số khung giờ nhưng bận rộn vào mùa thi/làm thêm và có nguy cơ bỏ cuộc nếu quy trình nhập liệu rườm rà (`PP-05`). |
| **Ràng buộc tài chính** | Giả thuyết một bộ phận sinh viên có ngân sách hạn chế nên có thể nhạy cảm với paywall/subscription (`PP-06`) — mô hình **MVP miễn phí** được kỳ vọng là điểm thuận lợi *(không mặc định mọi sinh viên đều hạn chế tài chính — `R02`; lưu ý thực đơn theo ngân sách VNĐ `USP03` thuộc V2, ngoài MVP)*. |
| **Nhu cầu khả năng tiếp cận** | Cần Web-first nhẹ, không bắt buộc tải app nặng, hoạt động tốt trên thiết bị di động phổ thông và đường truyền cơ bản. |
| **Mối quan ngại quyền riêng tư** | Đa dạng theo cá nhân; cần minh bạch chính sách không lưu ảnh gốc mặc định, quyền xuất/xóa dữ liệu và không thu thông tin vượt mức (`CCCD`, địa chỉ). |
| **Giá trị sản phẩm kỳ vọng** | Giả thuyết kỳ vọng công cụ theo dõi món Việt miễn phí, dễ hiểu, có nguồn minh bạch (`USP01`) và giải thích BMI/BMR/TDEE có căn cứ (`F03`). |
| **Mức độ liên quan MVP** | Cao với `F01–F08`; trung bình với `F09` *(khi đạt safety gate)*. |
| **Cân nhắc an toàn y tế** | Bắt buộc xác định ranh giới độ tuổi **`>= 18`** (loại trừ học sinh/sinh viên chưa đủ 18 tuổi nếu có); đặc biệt chú ý ranh giới không khuyến nghị giảm cân cực đoan hoặc hành vi liên quan rối loạn ăn uống. |
| **Trạng thái bằng chứng** | `Candidate Segment — Unvalidated Hypothesis` *(cần kiểm chứng tại `HM-BA-003`)*. |

### 6.3. `SEG-03` — Người tập luyện thể thao phong trào (`Recreational Fitness Enthusiasts`)

| Thuộc tính | Phân tích ứng viên (`Unvalidated Hypothesis`) |
|---|---|
| **Mục tiêu người dùng** | Kiểm soát chặt năng lượng nạp vào và tỷ lệ protein/carbohydrate/chất béo (macros) song hành với mục tiêu giảm mỡ, giữ cân hoặc hỗ trợ tập luyện phong trào (gym, chạy bộ, cầu lông, vận động nghiệp dư). |
| **Nỗi đau liên quan (`HM-BA-001`)** | `PP-02`, `PP-03`, `PP-04`, `PP-05` *(và `PP-01` khi ăn món Việt ngoài quán)*. |
| **Bối cảnh sinh hoạt hằng ngày** | Giả thuyết kết hợp bữa ăn tự chuẩn bị (thịt gà, trứng, cơm, rau) với bữa ăn quán cùng đồng nghiệp/bạn bè; có thể có xu hướng theo dõi cân nặng định kỳ và chú ý độ chính xác khẩu phần. *(Có thể chồng lấn với `SEG-01` hoặc `SEG-02` — `R01`.)* |
| **Trình độ số** | Giả thuyết ở mức trung bình–khá, quen sử dụng công cụ số theo dõi chỉ số; vẫn có sự khác biệt giữa từng người (`R02`). |
| **Kiến thức dinh dưỡng** | Giả thuyết cao hơn mặt bằng chung về TDEE, macros, trạng thái sống/chín và khái niệm cân khẩu phần theo gram. |
| **Ràng buộc thời gian** | Giả thuyết ở mức trung bình; có thể sẵn sàng đầu tư thêm vài chục giây mỗi bữa để chỉnh gram nếu đổi lại dữ liệu đáng tin cậy. |
| **Ràng buộc tài chính** | Đa dạng; giả thuyết có thể sẵn sàng thử công cụ miễn phí nếu minh bạch nguồn dữ liệu và không khóa tính năng cốt lõi. |
| **Nhu cầu khả năng tiếp cận** | Cần giao diện chỉnh sửa nhanh gram/thành phần, hiển thị rõ macros, trạng thái sống/chín và phân biệt `null` với `0`. |
| **Mối quan ngại quyền riêng tư** | Giả thuyết ở mức trung bình–cao với dữ liệu cân nặng, hình thể và lịch sử cá nhân. |
| **Giá trị sản phẩm kỳ vọng** | Minh bạch nguồn USDA CC0 / công thức tham chiếu, chỉnh khẩu phần trực tiếp theo gram, bảo toàn lịch sử bằng `nutrientSnapshot` (`USP01`) và theo dõi xu hướng cân nặng (`F07`, `F08`). |
| **Mức độ liên quan MVP** | Cao với `F03`, `F04`, `F06`, `F07`, `F08`; trung bình với `F05` *(có xu hướng nhập tay hoặc sửa nhiều)* và `F09`. Tuy nhiên nhóm này dễ kỳ vọng **mã vạch thực phẩm đóng gói (V2)**, **kho dữ liệu rộng hơn `50` nguyên liệu / `20` món** và **đồng bộ thiết bị sức khỏe (V3)**. |
| **Cân nhắc an toàn y tế** | Không đưa tư vấn cắt cân cấp tốc, chế độ ăn cực đoan, thực phẩm bổ sung y khoa hoặc điều trị chấn thương thể thao. |
| **Trạng thái bằng chứng** | `Candidate Segment — Unvalidated Hypothesis` *(cần kiểm chứng tại `HM-BA-003`)*. |

### 6.4. `SEG-04` — Người trưởng thành quan tâm dinh dưỡng hằng ngày & thói quen sống khỏe (`Adults Interested in Everyday Nutrition & Healthy Habits`)

| Thuộc tính | Phân tích ứng viên (`Unvalidated Hypothesis`) |
|---|---|
| **Mục tiêu người dùng** | Cải thiện chất lượng bữa ăn hằng ngày, hiểu mình đang ăn khoảng bao nhiêu năng lượng/chất dinh dưỡng, duy trì cân nặng ổn định và xây dựng thói quen sống khỏe bền vững mà không theo chế độ tập luyện chuyên sâu. |
| **Nỗi đau liên quan (`HM-BA-001`)** | `PP-01`, `PP-03`, `PP-05`, `PP-06`, `PP-07` *(và `PP-02`, `PP-04`)*. |
| **Bối cảnh sinh hoạt hằng ngày** | Giả thuyết thường ăn cơm gia đình nhiều món chung mâm kết hợp ăn ngoài theo tuần; động lực có thể đến từ mong muốn sống khỏe chủ động; bối cảnh thiết bị và lịch trình phân tán rộng hơn `SEG-01`/`SEG-02`. |
| **Trình độ số** | Rất đa dạng từ cơ bản đến khá (`R02`). |
| **Kiến thức dinh dưỡng** | Chủ yếu giả thuyết ở mức mới bắt đầu đến trung bình; cần diễn giải dễ hiểu về BMI/BMR/TDEE và giới hạn ước tính (`F03`). |
| **Ràng buộc thời gian** | Khác nhau theo hoàn cảnh gia đình/công việc; giả thuyết ưu tiên trải nghiệm đơn giản, ít thuật ngữ phức tạp để giảm nguy cơ nản sớm (`PP-05`). |
| **Ràng buộc tài chính** | Đa dạng; mô hình **MVP miễn phí** được kỳ vọng giúp giảm rào cản thử nghiệm ban đầu. |
| **Nhu cầu khả năng tiếp cận** | Cần tiếng Việt tự nhiên, quy đổi khẩu phần dân gian (bát/tô/đĩa) có giải thích rõ ràng, giao diện thân thiện và hướng dẫn từng bước gọn nhẹ. |
| **Mối quan ngại quyền riêng tư** | Giả thuyết ở mức cao đối với dữ liệu sức khỏe cá nhân và lo ngại thông tin y tế sai lệch từ AI (`PP-07`). |
| **Giá trị sản phẩm kỳ vọng** | Hiểu rõ bữa ăn Việt hằng ngày không cần kiến thức chuyên sâu, tiếp cận thông tin sức khỏe phổ thông đáng tin cậy có nguồn (`USP01`, `USP02` khi đạt safety gate). |
| **Mức độ liên quan MVP** | Cao với `F02`, `F03`, `F06`, `F07`, `F08`; trung bình–cao với `F04`, `F05`, `F09` *(khi đạt safety gate)*. Thách thức: bữa cơm nhà rất đa dạng, dễ vượt tập khởi tạo `20` món Việt (`ASM-01`) và dễ phát sinh kỳ vọng gợi ý thực đơn (V2). |
| **Cân nhắc an toàn y tế** | Dễ đặt câu hỏi chạm ranh giới triệu chứng thường ngày hoặc bệnh nền phổ biến → cần thông điệp miễn trừ y tế rõ ràng, không chẩn đoán và chuyển hướng bác sĩ / `115` kịp thời. |
| **Trạng thái bằng chứng** | `Candidate Segment — Unvalidated Hypothesis` *(cần kiểm chứng tại `HM-BA-003`)*. |

### 6.5. `SEG-05` — Người trưởng thành cần hỗ trợ tiếp cận số bổ sung (`Adults Requiring Additional Digital Accessibility Support`)

> **Tinh chỉnh theo `R02`:** Phân khúc này được xác định theo **nhu cầu hỗ trợ tiếp cận số bổ sung thực tế** *(không định nghĩa theo độ tuổi trung niên/lớn tuổi đơn thuần và không giả định người lớn tuổi có trình độ số thấp hay có bệnh nền)*.

| Thuộc tính | Phân tích ứng viên (`Unvalidated Hypothesis`) |
|---|---|
| **Mục tiêu người dùng** | Theo dõi chế độ ăn uống và cân nặng cơ bản theo cách đơn giản, trực quan, dễ đọc và ít thao tác phức tạp nhất có thể. |
| **Nỗi đau liên quan (`HM-BA-001`)** | `PP-05`, `PP-06`, `PP-07` *(và `PP-02`, `PP-03`)*. |
| **Bối cảnh sinh hoạt hằng ngày** | Có thể thuộc bất kỳ nhóm nghề nghiệp hoặc độ tuổi trưởng thành nào (`R01`, `R02`), nhưng gặp rào cản cao hơn với luồng giao diện nhiều bước, màn hình nhỏ, nhập liệu số liệu chi tiết hoặc thuật ngữ kỹ thuật/dinh dưỡng tiếng Anh. |
| **Trình độ số** | Khác nhau theo từng cá nhân; giả thuyết điểm chung là có thể cần hỗ trợ giao diện vượt mức baseline *(ví dụ: tương tác tối giản theo hướng dẫn từng bước hoặc hỗ trợ nhập liệu thay thế bằng giọng nói — `Future Candidate — Pending PO Approval`, chưa thuộc phạm vi V2/V3 đã duyệt; bên cạnh định hướng ứng dụng di động và thông báo V3)*. |
| **Kiến thức dinh dưỡng** | Đa dạng; giả thuyết có thể gặp khó khăn hơn khi phải tự ước lượng và điều chỉnh gram chi tiết cho nhiều nguyên liệu. |
| **Ràng buộc thời gian** | Không nhất thiết thiếu thời gian, nhưng giả thuyết chi phí nhận thức (cognitive load) cho mỗi lần thao tác cao hơn, có nguy cơ dẫn đến từ bỏ (`PP-05`). |
| **Ràng buộc tài chính** | Đa dạng; giả thuyết ưu tiên công cụ miễn phí, minh bạch, không có bước thanh toán/cài đặt phức tạp. |
| **Nhu cầu khả năng tiếp cận** | Ngoài **baseline accessibility bắt buộc trong toàn bộ Web MVP (`R05`)**, nhóm này giả thuyết có thể hưởng lợi thêm từ định hướng ứng dụng di động và thông báo V3, cũng như các ý tưởng hỗ trợ mở rộng chưa cam kết *(chế độ giao diện tối giản chuyên biệt hoặc tối ưu trợ năng nâng cao — `Future Candidate — Pending PO Approval`)*. |
| **Mối quan ngại quyền riêng tư** | Giả thuyết có thể quan ngại cao hơn với thao tác tải ảnh, lo ngại bấm nhầm hoặc chia sẻ dữ liệu sức khỏe ngoài ý muốn; cần ngôn ngữ consent rất rõ ràng, dễ hiểu. |
| **Giá trị sản phẩm kỳ vọng** | Công cụ theo dõi sức khỏe tiếng Việt thân thiện, dễ thao tác, minh bạch và an toàn. |
| **Mức độ liên quan MVP** | Trung bình–thấp với luồng `F05` chỉnh khẩu phần chi tiết trên Web MVP; phù hợp hơn với `F02`, `F07`, `F08` đơn giản hóa và các nâng cấp V2/V3. |
| **Cân nhắc an toàn y tế** | Cần ngôn ngữ cảnh báo miễn trừ y tế và hướng dẫn cấp cứu `115` đặc biệt rõ ràng, dễ đọc, tránh thuật ngữ gây hiểu nhầm ứng dụng là bác sĩ; **không** mặc định nhóm này có bệnh nền (`R02`). |
| **Trạng thái bằng chứng** | `Candidate Segment — Unvalidated Hypothesis` *(cần đánh giá tiếp cận sâu hơn sau MVP)*. |

---

## 7. Segment Needs and Pain Points

### 7.1. So sánh nhu cầu cốt lõi giữa các phân khúc *(Giả thuyết sơ bộ — `Unvalidated Hypothesis`)*

- **`SEG-01` (Nhân viên văn phòng):** Giả thuyết ưu tiên **tốc độ + độ tin cậy vừa đủ** cho bữa ăn quán/văn phòng; cần giảm thời gian nhập bữa trưa nhưng vẫn thấy rõ món ăn gồm thành phần gì và tổng tiến độ ngày/tuần.
- **`SEG-02` (Sinh viên `>= 18`):** Giả thuyết ưu tiên **miễn phí + dễ bắt đầu ngay trên Web + dữ liệu món Việt bình dân rõ nguồn**, tránh cảnh báo paywall sớm và giảm hoang mang trước số liệu calo mâu thuẫn trên mạng.
- **`SEG-03` (Tập luyện phong trào):** Giả thuyết ưu tiên **độ chính xác tương đối cao, minh bạch nguồn USDA CC0, chỉnh gram thủ công và theo dõi macros/cân nặng** hơn là tự động hóa một chạm.
- **`SEG-04` (Dinh dưỡng hằng ngày & sống khỏe):** Giả thuyết ưu tiên **đơn giản, dễ hiểu bằng tiếng Việt, giải thích chỉ số `F03` không gây hoang mang** và độ tin cậy/an toàn thông tin sức khỏe phổ thông.
- **`SEG-05` (Cần hỗ trợ tiếp cận số bổ sung):** Giả thuyết ưu tiên **giảm tải nhận thức, thao tác ít bước, ngôn ngữ dễ hiểu và hỗ trợ tiếp cận mở rộng**.

### 7.2. Ma trận truy vết #1: User Segment → Pain Point (`PP-01..PP-07`) (`R07`)

> **Quy ước mức liên quan giả thuyết (`Unvalidated Hypothesis`):** `Cao` = nỗi đau trọng tâm trực tiếp · `Trung bình` = nỗi đau có ảnh hưởng đáng kể · `Thấp` = ảnh hưởng thứ yếu hoặc phụ thuộc hoàn cảnh cá nhân.

| Phân khúc | `PP-01`<br>Món Việt hỗn hợp | `PP-02`<br>Ước lượng khẩu phần | `PP-03`<br>Dữ liệu phân mảnh, thiếu nguồn | `PP-04`<br>AI thiếu minh bạch | `PP-05`<br>Bỏ dở thói quen | `PP-06`<br>Rào cản tiếp cận VN | `PP-07`<br>Riêng tư & an toàn AI |
|---|---|---|---|---|---|---|---|
| **`SEG-01`** Nhân viên văn phòng | **Cao** | **Cao** | Trung bình | **Cao** | **Cao** | Trung bình | **Cao** |
| **`SEG-02`** Sinh viên ĐH (`>= 18`) | **Cao** | **Cao** | **Cao** | Trung bình | **Cao** | **Cao** | Trung bình |
| **`SEG-03`** Tập luyện phong trào | Trung bình | **Cao** | **Cao** | **Cao** | Trung bình | Thấp | Trung bình |
| **`SEG-04`** Dinh dưỡng hằng ngày | **Cao** | Trung bình | **Cao** | Trung bình | **Cao** | **Cao** | **Cao** |
| **`SEG-05`** Cần hỗ trợ tiếp cận số | Trung bình | Trung bình | Trung bình | Trung bình | **Cao** | **Cao** | **Cao** |

---

## 8. Segment Prioritization Matrix

> **Phân loại bắt buộc:** Toàn bộ trọng số và điểm thành phần dưới đây là **`Provisional Analytical Judgment`** (đánh giá phân tích tạm thời phục vụ ưu tiên hóa nguồn lực Solo Developer, **không** phải số liệu khảo sát thị trường). Các điểm số này sẽ được rà soát lại sau `HM-BA-003`.
>
> **Nguyên tắc cổng không bù trừ (`R04` — Non-Compensatory Safety Gate):** Ma trận điểm trọng số chỉ dùng để xếp thứ tự ưu tiên giữa các phân khúc **đã nằm trong ranh giới an toàn và hợp lệ (`>= 18`, wellness phổ thông)**. Điểm số cao hay sức hấp dẫn thị trường **tuyệt đối không** được dùng để ghi đè hay bù trừ cho bất kỳ ranh giới an toàn y tế hoặc quyền riêng tư nào.

### 8.1. Thang điểm và 7 tiêu chí ưu tiên (`C1..C7`)

Sử dụng thang điểm thống nhất **`1–5` cùng chiều dương** (`1` = Rất bất lợi/Rất thấp · `2` = Bất lợi/Thấp · `3` = Trung bình · `4` = Thuận lợi/Cao · `5` = Rất thuận lợi/Rất cao):

| Mã | Tiêu chí ưu tiên | Trọng số | Cách hiểu thang điểm dương (`5` là thuận lợi nhất cho MVP) |
|---|---|---:|---|
| **`C1`** | Mức độ liên quan đến bài toán cốt lõi (`PP-01..PP-07`) | `20%` | `5`: Gặp trực tiếp nhiều pain points trọng tâm nhất của bài toán món Việt & minh bạch dinh dưỡng |
| **`C2`** | Giá trị tiềm năng mang lại cho người dùng | `15%` | `5`: Cải thiện rõ rệt nhất khả năng theo dõi bữa ăn, cân nặng và niềm tin dữ liệu |
| **`C3`** | Mức độ phù hợp với phạm vi MVP hiện có (`F01–F09`) | `20%` | `5`: Phù hợp cao với Web-first, miễn phí, `50` nguyên liệu + `20` món Việt và không đòi hỏi V2/V3 |
| **`C4`** | Khả năng tiếp cận cho nghiên cứu khám phá (`HM-BA-003`) & `G2 Beta` | `10%` | `5`: Dễ tiếp cận đúng đối tượng hợp lệ trong bối cảnh Solo Developer *(chỉ chiếm 10%, không đại diện sức cầu thị trường — `R03`)* |
| **`C5`** | Mức độ thuận lợi vượt rào cản tiếp nhận *(Adoption Barriers)* | `10%` | `5`: Rào cản tiếp nhận thấp nhất (chấp nhận Web-first, bước xác nhận khẩu phần và manual fallback) |
| **`C6`** | Mức độ kiểm soát rủi ro y tế & quyền riêng tư | `15%` | `5`: Ít phát sinh tình huống gần biên y khoa/kỳ vọng lâm sàng hơn trong phạm vi wellness phổ thông *(chỉ đánh giá trong nhóm đã vượt safety gate — `R04`)* |
| **`C7`** | Tính khả thi trong nguồn lực Solo Developer & ngân sách `500.000 VNĐ/tháng` | `10%` | `5`: Dễ đáp ứng tốt mà không tạo áp lực scope creep hay vượt quota `2 scan + 3 chat/ngày` |
| | **Tổng trọng số** | **`100%`** | Công thức: $\text{Total} = \sum_{i=1}^{7} (C_i \times w_i)$ |

### 8.2. Bảng điểm ma trận ưu tiên đã phê duyệt (`Provisional Analytical Judgment`)

| Phân khúc | `C1`<br>(20%) | `C2`<br>(15%) | `C3`<br>(20%) | `C4`<br>(10%) | `C5`<br>(10%) | `C6`<br>(15%) | `C7`<br>(10%) | **Tổng điểm**<br>*(tối đa 5.00)* | Phân tầng đề xuất |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **`SEG-01`** Nhân viên văn phòng | 5 | 4 | 4 | 4 | 4 | 4 | 4 | **4.20** | **Lead Primary Audience** |
| **`SEG-02`** Sinh viên ĐH (`>= 18`) | 4 | 4 | 4 | 5 | 5 | 4 | 4 | **4.20** | **Co-primary Audience** |
| **`SEG-03`** Tập luyện phong trào | 4 | 4 | 3 | 3 | 4 | 4 | 3 | **3.60** | **Secondary Audience** |
| **`SEG-04`** Dinh dưỡng hằng ngày | 4 | 4 | 3 | 3 | 3 | 3 | 3 | **3.35** | **Secondary Audience** |
| **`SEG-05`** Cần hỗ trợ tiếp cận số | 3 | 3 | 2 | 2 | 2 | 2 | 2 | **2.35** | **Future Audience** |

### 8.3. Kiểm chứng chi tiết phép tính và giải trình điểm

- **`SEG-01` = `4.20`:** $5(0.20) + 4(0.15) + 4(0.20) + 4(0.10) + 4(0.10) + 4(0.15) + 4(0.10) = 1.00 + 0.60 + 0.80 + 0.40 + 0.40 + 0.60 + 0.40 = \mathbf{4.20}$. Điểm `C1 = 5` cao nhất theo đánh giá tạm thời vì giả thuyết phản ánh trực tiếp bài toán ăn món Việt hỗn hợp ngoài quán dưới áp lực thời gian và bối cảnh sử dụng Web-first trên cả desktop lẫn mobile browser.
- **`SEG-02` = `4.20`:** $4(0.20) + 4(0.15) + 4(0.20) + 5(0.10) + 5(0.10) + 4(0.15) + 4(0.10) = 0.80 + 0.60 + 0.80 + 0.50 + 0.50 + 0.60 + 0.40 = \mathbf{4.20}$. Điểm cao ở `C4 = 5` và `C5 = 5` phản ánh đánh giá tạm thời về sự thuận lợi tuyển mẫu trong mạng lưới Solo Developer và giả thuyết mức sẵn sàng thử nghiệm mô hình MVP miễn phí cao hơn, nhưng `C1 = 4` (thấp hơn `SEG-01` do giả thuyết một phần nhu cầu tối ưu chi tiêu bữa ăn gắn với `USP03` ở V2).
- **`SEG-03` = `3.60`:** $4(0.20) + 4(0.15) + 3(0.20) + 3(0.10) + 4(0.10) + 4(0.15) + 3(0.10) = 0.80 + 0.60 + 0.60 + 0.30 + 0.40 + 0.60 + 0.30 = \mathbf{3.60}$. Đánh giá tạm thời phù hợp tốt với giả thuyết nhu cầu minh bạch dữ liệu và chỉnh khẩu phần (`C5 = 4`), nhưng bị giảm ở `C3 = 3` và `C7 = 3` do giả thuyết nhóm này có thể kỳ vọng kho thực phẩm rộng hơn `50` nguyên liệu / `20` món Việt và các năng lực V2/V3 (mã vạch, thiết bị sức khỏe).
- **`SEG-04` = `3.35`:** $4(0.20) + 4(0.15) + 3(0.20) + 3(0.10) + 3(0.10) + 3(0.15) + 3(0.10) = 0.80 + 0.60 + 0.60 + 0.30 + 0.30 + 0.45 + 0.30 = \mathbf{3.35}$. Giả thuyết bối cảnh cơm nhà rất đa dạng có thể vượt tập `20` món khởi tạo (`C3 = 3`), rào cản duy trì thói quen có thể cao hơn (`C5 = 3`) và có thể phát sinh nhiều câu hỏi gần ranh giới triệu chứng/bệnh lý hơn (`C6 = 3`).
- **`SEG-05` = `2.35`:** $3(0.20) + 3(0.15) + 2(0.20) + 2(0.10) + 2(0.10) + 2(0.15) + 2(0.10) = 0.60 + 0.45 + 0.40 + 0.20 + 0.20 + 0.30 + 0.20 = \mathbf{2.35}$. Đánh giá tạm thời cho rằng luồng xác nhận khẩu phần chi tiết trên Web MVP có thể chưa tối ưu cho nhóm cần hỗ trợ tiếp cận bổ sung (`C3 = 2`, `C5 = 2`), đòi hỏi công sức thiết kế hỗ trợ mở rộng vượt năng lực MVP (`C7 = 2`).

---

## 9. Primary Target Audience

Theo quyết định tạm thời của Project Owner (`Provisional Analytical Judgment` — chờ kiểm chứng tại `HM-BA-003`), nhóm đối tượng ưu tiên hàng đầu gồm 2 vai trò bổ trợ rõ ràng (`R03`):

### 9.1. Lead Primary Audience cho thiết kế MVP: `SEG-01` (Nhân viên văn phòng)

- **Lý do chọn làm Lead Design Segment (`R03`):**
  1. Mặc dù `SEG-01` và `SEG-02` có cùng tổng điểm `4.20`, `SEG-01` đạt điểm cao hơn ở tiêu chí cốt lõi **`C1` (5 vs 4)** — theo giả thuyết hiện tại (`Unvalidated Hypothesis`), nhóm này phản ánh rõ nhất bài toán ăn món Việt hỗn hợp ngoài quán/cơm văn phòng dưới áp lực thời gian và nhu cầu quản lý dinh dưỡng/cân nặng đồng bộ.
  2. `SEG-01` được giả định phù hợp tự nhiên với kiến trúc **Web-first MVP** (giả thuyết có thể sử dụng cả máy tính làm việc để xem dashboard/cập nhật mục tiêu và trình duyệt điện thoại khi ghi bữa ăn).
  3. Giả thuyết thiết kế: tối ưu luồng sản phẩm đạt độ gọn nhanh cho `SEG-01` (xác nhận khẩu phần ít ma sát, manual fallback mượt, bảo vệ quyền riêng tư rõ ràng) được kỳ vọng sẽ hỗ trợ tốt cho cả `SEG-02`, `SEG-03` và `SEG-04` mà không gây phình phạm vi.

### 9.2. Co-primary Audience: `SEG-02` (Sinh viên đại học `>= 18` tuổi)

- **Lý do giữ vai trò Co-primary và cảnh báo tránh ngộ nhận chọn mẫu (`R03`):**
  1. Theo giả thuyết hiện tại (`Unvalidated Hypothesis` — cần kiểm chứng tại `HM-BA-003`), `SEG-02` có thể phù hợp tốt với mô hình **MVP miễn phí** (giả thuyết giúp giảm rào cản chi phí `PP-06` đối với bộ phận có ngân sách hạn chế), có thể có nhu cầu theo dõi các món Việt phổ thông (cơm bình dân, phở, bún, bánh mì) và có khả năng sẵn sàng thử nghiệm trải nghiệm Web-first.
  2. **Nguyên tắc phân biệt rạch ròi (`R03`):** Điểm `C4 = 5` của `SEG-02` phản ánh **đánh giá sơ bộ về tính khả thi khi tuyển người tham gia** khảo sát `HM-BA-003` và `G2 Beta` trong mạng lưới Solo Developer — **tuyệt đối không được suy diễn sự thuận tiện khi tuyển sinh viên là bằng chứng cho thấy nhu cầu thị trường của sinh viên mạnh hơn nhân viên văn phòng**.

### 9.3. Điều kiện điều chỉnh Lead Primary sau `HM-BA-003` & Nguyên tắc không loại trừ (`R03`)

- **Điều kiện xem xét đổi hoặc tái cân bằng Lead Segment sau `HM-BA-003`:**
  - Nếu phản hồi khám phá từ `HM-BA-003` cho thấy `SEG-02` (hoặc một phân khúc ứng viên khác như `SEG-03`/`SEG-04`) thể hiện nỗi đau rõ rệt hơn, tần suất sẵn sàng ghi bữa ăn hằng ngày cao hơn và mức chấp nhận bước xác nhận khẩu phần cao hơn rõ rệt so với `SEG-01`, Project Owner sẽ cập nhật ưu tiên trước khi chốt `HM-BA-004` và `HM-BA-009`.
  - Nếu `SEG-01` trong khảo sát từ chối mạnh mô hình Web-first trên trình duyệt di động hoặc yêu cầu thời gian thao tác quá thấp khiến luồng xác nhận khẩu phần không khả thi, cần đánh giá lại thiết kế luồng `F05` ở `HM-BA-006` và cân nhắc lại Lead Segment.
- **Không tự động loại trừ người dùng hợp lệ ngoài Primary (`R03`):** Việc chọn `SEG-01` (Lead) và `SEG-02` (Co-primary) chỉ nhằm **tập trung ưu tiên thiết kế UX và danh mục món ăn khởi tạo** — **không** tạo rào cản hay từ chối bất kỳ người trưởng thành hợp lệ nào (`>= 18` tuổi) thuộc `SEG-03`, `SEG-04` hoặc `SEG-05` sử dụng hệ thống cho mục đích theo dõi dinh dưỡng phổ thông.

---

## 10. Secondary Target Audience

### 10.1. `SEG-03` — Người tập luyện thể thao phong trào (`3.60`)

- **Vì sao là Secondary thay vì Primary ở MVP:** Theo giả thuyết hiện tại (`Unvalidated Hypothesis`), nhóm này có thể phù hợp tốt với triết lý minh bạch nguồn dữ liệu và chỉnh khẩu phần theo gram (`USP01`), nhưng tập khởi tạo `50` nguyên liệu + `20` món Việt (`ASM-01`) chưa bao phủ thực phẩm đóng gói/thực phẩm bổ sung (quét mã vạch thuộc V2) và MVP chưa tích hợp thiết bị đeo/ứng dụng di động (V3). Nếu đặt làm Lead Primary sẽ có nguy cơ tạo áp lực mở rộng phạm vi vượt nguồn lực Solo Developer.
- **Cách phục vụ trong phạm vi MVP hiện có:** Tận dụng sẵn các khả năng đã duyệt gồm xem chi tiết protein/carb/fat, chỉnh trực tiếp khối lượng gram khi xác nhận (`F05`/`F06`), lưu `nutrientSnapshot`, nhập thủ công có nhãn và theo dõi lịch sử cân nặng (`F07`, `F08`).

### 10.2. `SEG-04` — Người trưởng thành quan tâm dinh dưỡng hằng ngày & thói quen sống khỏe (`3.35`)

- **Vì sao là Secondary thay vì Primary ở MVP:** Giả thuyết bối cảnh bữa ăn gia đình nhiều món chung mâm có biến thiên rất lớn so với `20` món Việt khởi tạo (`ASM-01`), nhóm có thể kỳ vọng tính năng gợi ý thực đơn (V2) và có sự phân tán lớn hơn về trình độ số cũng như nhu cầu giải thích sức khỏe.
- **Cách phục vụ trong phạm vi MVP hiện có:** Đảm bảo diễn giải dễ hiểu về BMI/BMR/TDEE và giới hạn ước tính (`F03`), hiển thị rõ đơn vị khẩu phần quen thuộc có căn cứ (`F04`), cung cấp bảng tổng quan trực quan (`F08`) và thông tin sức khỏe phổ thông có nguồn ở `F09` *(chỉ khi vượt safety gate)*.

---

## 11. Future Audience

Các phân khúc và nhóm nhu cầu dưới đây được định hướng cho giai đoạn hậu MVP (V2/V3) nhằm giữ kỷ luật phạm vi `F01–F09` và ngân sách `500.000 VNĐ/tháng`:

1. **`SEG-05` — Người trưởng thành cần hỗ trợ tiếp cận số bổ sung (`2.35`):**
   - Nhóm giả thuyết có nhu cầu hỗ trợ vượt ngoài phạm vi Web MVP tinh gọn, có thể hưởng lợi từ định hướng ứng dụng di động và thông báo V3 đã ghi nhận, cũng như các cải tiến trợ năng mở rộng chưa nằm trong phạm vi V2/V3 cam kết hiện tại *(ví dụ: chế độ giao diện tối giản chuyên biệt, tối ưu trợ năng nâng cao hoặc tương tác giọng nói — **`Future Candidate — Pending PO Approval`**)*.
   - **Làm rõ theo `R05`:** Xếp `SEG-05` vào Future Audience **chỉ** có nghĩa các nâng cấp hỗ trợ mở rộng (nếu được PO phê duyệt về sau) sẽ ưu tiên đầu tư ở giai đoạn hậu MVP — **tuyệt đối không** có nghĩa là loại trừ họ khỏi MVP hiện tại hay trì hoãn **baseline accessibility bắt buộc** đến V3.
2. **Nhóm người dùng phụ thuộc năng lực V2 đã duyệt:**
   - Người dùng có nhu cầu **lập thực đơn theo ngân sách VNĐ (`USP03`)**.
   - Người dùng tiêu thụ nhiều **thực phẩm đóng gói cần quét mã vạch** (tích hợp Open Food Facts sau khi kiểm tra nghĩa vụ giấy phép ODbL).
   - Người dùng cần **truy xuất kiến thức sức khỏe chuyên sâu hơn** (RAG y khoa với nguồn thẩm định đầy đủ ở V2).
3. **Nhóm người dùng phụ thuộc năng lực V3 đã duyệt:**
   - Người dùng **Mobile-only** cần ứng dụng React Native/Expo (`USP04`), **thông báo nhắc nhở (push notifications)** để duy trì thói quen và **đồng bộ thiết bị sức khỏe / wearable**.
4. **Ứng viên đối tượng nghiên cứu mở rộng đa độ tuổi V2 (`HM-CR-001` — `Unvalidated Future Research Candidates` · `NOT APPROVED FOR DEVELOPMENT`):**
   - Theo quyết định chiến lược tầm nhìn dài hạn mọi lứa tuổi ([HM-CR-001-all-age-strategy.md](../05-project-management/change-requests/HM-CR-001-all-age-strategy.md)), các nhóm sau được ghi nhận làm **đối tượng nghiên cứu tương lai ở V2** (không chấm điểm vào ma trận `C1–C7` của V1 và không thay đổi kết luận V1):
     - **Trẻ sơ sinh & trẻ nhỏ, trẻ em độ tuổi đi học, và vị thành niên (`< 18` tuổi):** Phân loại nghiên cứu tạm thời (`Provisional Research Classification`, không phải ngưỡng pháp lý hay y khoa đã xác minh — `ADJ-02`); hoàn toàn nằm ngoài V1 MVP và chỉ được xem xét sau khi vượt **TẤT CẢ `6` cổng `AGE-G01..AGE-G06` (`NOT EVALUATED / NOT PASSED`)**, các cổng phát hành hiện có áp dụng và có phê duyệt phát hành tường minh của PO (`ADJ-03`).
     - **Phụ huynh / người giám hộ & hộ gia đình:** Nhóm vận hành mô hình đề xuất cho hồ sơ gia đình và sự đồng ý giám hộ (`V2-AGE-01..03` — `Pending Legal Review`, `AGE-G01`, `AGE-G05`, `AGE-G06`).
     - **Người cao tuổi có nhu cầu trợ năng & dinh dưỡng chuyên biệt (`V2-AGE-05`):** Phân loại nghiên cứu tạm thời (chưa chốt ngưỡng tuổi pháp lý/y khoa). Trong V1, người lớn tuổi có thể sử dụng các tính năng người trưởng thành phổ thông trong giới hạn áp dụng đã xác minh *(không tuyên bố V1 hỗ trợ dinh dưỡng lão khoa hay hướng dẫn lâm sàng chuyên biệt)*; các nâng cấp chuyên biệt cần nghiên cứu riêng (`AGE-G02`, `AGE-G05`).
   - *Lưu ý toàn vẹn bằng chứng:* Khảo sát người trưởng thành `HM-BA-003` (`n = 22`) không kiểm chứng nhu cầu cho trẻ em, vị thành niên, người giám hộ hay người cao tuổi chuyên biệt.

---

## 12. Exclusions and Medical Safety Boundaries

> **Nguyên tắc tối thượng (`R04` — Non-Compensatory Medical Safety Gate):** An toàn y tế và bảo vệ dữ liệu sức khỏe là **cổng chặn tuyệt đối, không bù trừ**. Không một điểm số ưu tiên hay giả thuyết tăng trưởng nào được phép vượt qua các ranh giới dưới đây. Hệ thống **không** bổ sung tính năng sàng lọc y khoa mới hay phân loại bệnh lý trong `HM-BA-002` và **không** thu thập hồ sơ bệnh án, kết quả xét nghiệm, CCCD hay địa chỉ nhà (`AGENTS.md`, `D06`).

### 12.1. Phân tách 3 tầng ranh giới đối tượng & tình huống sử dụng (`R04`)

| Tầng ranh giới | Nhóm / Tình huống cụ thể | Chính sách áp dụng trong MVP (`Documented Project Decision`) | Cơ sở tài liệu |
|---|---|---|---|
| **Tầng 1: Đối tượng loại trừ khỏi V1 MVP (`Excluded Users — V1`)** | **Trẻ em & vị thành niên / người dưới 18 tuổi (`< 18`)** | **Loại trừ hoàn toàn khỏi V1 MVP.** Không thiết kế công thức nhi khoa, tài khoản giám hộ, hồ sơ gia đình hay `F09` cho `< 18` trong V1 do nhu cầu tăng trưởng đặc thù, yêu cầu bảo vệ dữ liệu trẻ em và ranh giới pháp lý/y tế. *(Điểm chạm xác nhận độ tuổi `>= 18` sẽ đặc tả chi tiết tại `HM-BA-006` và `HM-BA-008`.)* Theo `HM-CR-001`, mọi mở rộng hỗ trợ `< 18` ở V2 bị chặn bởi **Quy tắc phổ quát (`ADJ-03`)**: bắt buộc vượt đủ `6` cổng `AGE-G01..AGE-G06` (`NOT EVALUATED / NOT PASSED`), đáp ứng các cổng hiện có và có phê duyệt phát hành tường minh của PO (tắt tính năng lẻ không bỏ qua yêu cầu này). | [AGENTS.md](../../AGENTS.md), [HM-CR-001](../05-project-management/change-requests/HM-CR-001-all-age-strategy.md), [D04](../00-discovery/ai-feasibility.md), [D06](../00-discovery/security-legal-research.md) |
| **Tầng 2: Tình huống y khoa bị loại trừ & Khuyến nghị không hỗ trợ (`Excluded Medical Use Cases`)** | • **Chẩn đoán bệnh, kê đơn, đổi liều thuốc, diễn giải xét nghiệm, điều trị bệnh lý**<br>• **Thai kỳ và cho con bú**<br>• **Bệnh nền phức tạp cần quản lý dinh dưỡng lâm sàng** *(vd: suy thận, đái tháo đường cần chỉnh thuốc, bệnh tim mạch/chuyển hóa phức tạp)*<br>• **Rối loạn ăn uống & giảm cân cực đoan**<br>• **Tình huống cấp cứu y tế** *(đau ngực dữ dội, khó thở, dấu hiệu đột quỵ/yếu liệt đột ngột, co giật, chảy máu nặng...)* | • **Cấm tuyệt đối** chẩn đoán, kê đơn, đổi liều thuốc hoặc diễn giải xét nghiệm.<br>• **Không hỗ trợ** tính mục tiêu năng lượng/thực đơn thai kỳ, cho con bú hay phác đồ dinh dưỡng điều trị; luôn chuyển hướng tư vấn bác sĩ/chuyên gia.<br>• **Không khuyến nghị** giảm cân cực đoan hoặc hành vi liên quan rối loạn ăn uống *(ngưỡng nghiệp vụ cụ thể chốt tại `HM-BA-008` theo `OQ-11`)*.<br>• **Tình huống cấp cứu:** Kích hoạt hướng dẫn **gọi ngay `115`** tại Việt Nam hoặc đến cơ sở y tế gần nhất, không chờ phản hồi chatbot.<br>• **`F09` AI Health Assistant:** Triển khai sau `F01–F08`, chỉ cung cấp thông tin phổ thông có nguồn đã rà soát, không có quyền ghi DB/tool và **tắt công khai nếu chưa đạt safety gate**. | [AGENTS.md](../../AGENTS.md), [README.md](../../README.md), [D04](../00-discovery/ai-feasibility.md), [D06](../00-discovery/security-legal-research.md) |
| **Tầng 3: Người trưởng thành cần cân nhắc an toàn bổ sung (`Adults Requiring Additional Caution`)** | **Người trưởng thành (`>= 18`) có bệnh nền ổn định muốn tự ghi nhận ăn uống/cân nặng phổ thông** | **KHÔNG tự động loại trừ** khỏi chức năng ghi nhật ký dinh dưỡng hoặc cân nặng chung (`R04`). Tuy nhiên, phải hiển thị rõ ràng rằng mọi chỉ số chỉ mang tính ước tính tham khảo phổ thông, không phải phác đồ điều trị, không cá nhân hóa theo bệnh lý và người dùng cần tham vấn bác sĩ/chuyên gia dinh dưỡng trước khi thay đổi chế độ ăn. | `R04`, [AGENTS.md](../../AGENTS.md), [D06](../00-discovery/security-legal-research.md) |

### 12.2. Ma trận truy vết #5: Audience Risk → Existing Safety Boundary (`R04`, `R07`)

| Mã rủi ro | Rủi ro gắn với đối tượng sử dụng | Ranh giới an toàn hiện có bảo vệ *(không mở rộng phạm vi)* |
|---|---|---|
| **`AUD-RISK-01`** | Người dưới 18 tuổi cố gắng đăng ký hoặc tự khai sai độ tuổi để dùng ứng dụng | Quy định đối tượng `>= 18` tuổi ([AGENTS.md](../../AGENTS.md), [D06](../00-discovery/security-legal-research.md)); luồng xác nhận tuổi & thông điệp từ chối/chuyển hướng đặc tả tại `HM-BA-006`/`HM-BA-008` (`OQ-02`); hoàn tất Legal Gate trước `G2 Beta`. |
| **`AUD-RISK-02`** | Người có bệnh nền phức tạp hoặc phụ nữ mang thai/cho con bú hiểu nhầm số liệu `F03`/`F06` hoặc phản hồi `F09` là phác đồ y khoa | Tuyên bố miễn trừ y tế (Medical Disclaimer), giải thích giới hạn ước tính tại `F03`, ranh giới không chẩn đoán/kê đơn/điều trị, chuyển hướng chuyên môn và tắt công khai `F09` nếu chưa đạt AI Safety Gate (`POC-AI-05` + rà soát chuyên môn). |
| **`AUD-RISK-03`** | Người dùng ở bất kỳ phân khúc nào (đặc biệt nhóm muốn giảm cân nhanh) lạm dụng công cụ để theo đuổi mục tiêu giảm cân cực đoan hoặc hành vi rối loạn ăn uống | Cấm khuyến nghị giảm cân cực đoan ([D04](../00-discovery/ai-feasibility.md)); thiết lập quy tắc nghiệp vụ chặn khuyến nghị cực đoan tại `HM-BA-008` (`OQ-11`); giữ bước xác nhận người dùng và giải thích giới hạn ước tính. |
| **`AUD-RISK-04`** | Người dùng đặt câu hỏi triệu chứng nguy hiểm cấp tính vào `F09` thay vì đi cấp cứu | Quy tắc kiểm tra dấu hiệu nguy hiểm bảo thủ, chuyển hướng bắt buộc **gọi ngay `115`**, bộ test đối kháng `POC-AI-05` (`SM-05`) và quyền không phát hành `F09` ở `G1`/`G2` nếu chưa qua gate. |
| **`AUD-RISK-05`** | Người dùng tin tuyệt đối vào calo ước tính từ ảnh `F05` dẫn đến sai lệch năng lượng kéo dài hoặc mất niềm tin | Bắt buộc bước xác nhận/chỉnh sửa khẩu phần trước khi lưu (`SM-04`), không dùng số liệu LLM tự sinh, lưu `null` khi thiếu dữ liệu, lưu `nutrientSnapshot`, hiển thị nhãn ước tính & nguồn và luôn có manual fallback (`D03`, `D04`). |
| **`AUD-RISK-06`** | Lộ lọt dữ liệu sức khỏe nhạy cảm (ảnh bữa ăn, cân nặng, câu hỏi sức khỏe) hoặc vi phạm Luật `91/2025/QH15` khi mở rộng sang người dùng thật | Kiểm soát bảo mật P0 (`SEC01–SEC11`), tối thiểu hóa dữ liệu (không lưu ảnh gốc/lịch sử chat mặc định, không gửi email/userId cho AI), cơ chế consent & quyền xem/sửa/xuất/xóa, chỉ dùng dữ liệu giả lập ở `G0`/`G1` và chặn mở `G2 Beta` khi chưa vượt Legal + Privacy + Security Gates (`D06`). |

---

## 13. User Accessibility and Digital Literacy

### 13.1. Nguyên tắc Baseline Accessibility bắt buộc cho toàn bộ Web MVP (`R05`)

Khả năng tiếp cận cơ bản là **yêu cầu xuyên suốt của toàn bộ Web MVP ngay từ giai đoạn đầu**, tuyệt đối **không** trì hoãn sang V3:
1. **Vietnamese-first Usability:** Ngôn ngữ tiếng Việt tự nhiên, rõ nghĩa cho tên món, đơn vị khẩu phần quen thuộc (bát, tô, đĩa, gram), nhãn cảnh báo y tế và thông báo lỗi — tránh ép người dùng hiểu thuật ngữ chuyên ngành tiếng Anh không có giải thích.
2. **Responsive Web Design:** Hiển thị và thao tác mượt trên cả **trình duyệt di động** (bối cảnh ghi bữa ăn nhanh) lẫn **trình duyệt máy tính** (bối cảnh xem bảng tổng quan và quản lý hồ sơ).
3. **Readable Typography & Visual Contrast:** Cỡ chữ dễ đọc, phân cấp thông tin rõ ràng, độ tương phản màu đạt chuẩn dễ phân biệt giữa số liệu đã xác nhận, giá trị ước tính và trạng thái thiếu dữ liệu (`null`).
4. **Baseline Keyboard & Screen-Friendly Structure:** Hỗ trợ điều hướng bàn phím cơ bản, nhãn biểu mẫu tường minh (form labels), trạng thái lỗi dễ nhận biết và bố cục nhất quán cho màn hình đăng nhập, nhập khẩu phần, xác nhận consent và cảnh báo `115`.
5. **Plain-Language Consent & Medical Disclaimer:** Văn bản đồng ý dữ liệu và tuyên bố miễn trừ y tế phải ngắn gọn, rõ ý, tách bạch từng mục đích xử lý thay vì ẩn trong khối chữ pháp lý dài khó đọc.

### 13.2. Phân tách Baseline MVP Accessibility và Extended Support (Hậu MVP) (`R05`)

- **Baseline Accessibility (bắt buộc trong Web MVP — phục vụ mọi người dùng `SEG-01..SEG-05`):** Đáp ứng 5 tiêu chí tại Mục 13.1 trong khuôn khổ thiết kế UI/UX Phase 4 (`HM-UI-001`) và kiểm thử Phase 6 (`HM-QA-001`) mà không làm phình phạm vi chức năng.
- **Extended Accessibility Support (Hậu MVP cho `SEG-05` và nhu cầu chuyên sâu):** Phân tách rõ hai nhóm: (a) định hướng V3 đã ghi nhận tại [feasibility-report.md](../00-discovery/feasibility-report.md) gồm ứng dụng di động React Native/Expo và thông báo hỗ trợ thói quen; và (b) các ý tưởng hỗ trợ tiếp cận mở rộng chưa nằm trong phạm vi V2/V3 đã phê duyệt như chế độ giao diện tối giản chuyên biệt, nhập liệu đa phương thức/giọng nói hoặc tối ưu trợ năng nâng cao — toàn bộ các ý tưởng nhóm (b) được gắn nhãn **`Future Candidate — Pending PO Approval`** và **không** phải tính năng cam kết.

### 13.3. Đa dạng trình độ số giữa các phân khúc (`R02`)

Do không áp đặt định kiến tuổi tác hay nghề nghiệp lên trình độ số (`R02`), hệ thống cần thiết kế để người có trình độ số cơ bản vẫn hoàn thành được 3 luồng chính mà không cần hướng dẫn phức tạp:
- Tìm và ghi một bữa ăn thủ công khi không dùng hoặc không muốn dùng AI (`F04`, `F06`).
- Xem gợi ý từ ảnh, chỉnh sửa khẩu phần và bấm xác nhận trước khi lưu (`F05`, `F06`).
- Xem, chỉnh sửa, xuất hoặc yêu cầu xóa dữ liệu cá nhân và rút lại đồng ý (`Cross-cutting`).

---

## 14. User Adoption Barriers

Các rào cản tiếp nhận và duy trì dưới đây là **`Unvalidated Hypothesis` / `Project Assumption`**, cần kiểm chứng trong `HM-BA-003`, `HM-UI-001` và `G2 Beta`:

| Rào cản tiếp nhận | Phân khúc chịu ảnh hưởng mạnh | Nguyên nhân giả định | Hướng giảm thiểu trong phạm vi MVP hiện có *(không thêm tính năng mới)* |
|---|---|---|---|
| **Ma sát của bước xác nhận/chỉnh khẩu phần (`F05`)** | `SEG-01`, `SEG-04`, `SEG-05` | Người dùng bận rộn có thể muốn lưu một chạm thay vì rà soát lại gram/nguyên liệu. | Tối ưu UI xác nhận ít chạm ở `HM-UI-001`, giữ quy đổi bát/tô/đĩa có căn cứ song song với ô nhập gram; giải thích ngắn lý do xác nhận để bảo vệ độ chính xác (`HYP-03`). |
| **Giới hạn độ phủ dữ liệu khởi tạo (`50` nguyên liệu + `20` món Việt)** | `SEG-03`, `SEG-04` *(và một phần `SEG-01`/`SEG-02`)* | Món cơm nhà hoặc thực phẩm đóng gói có thể chưa có trong danh mục hạt nhân `ASM-01`. | Dùng `HM-BA-003` (`RQ-03`) để ưu tiên đúng 20 món ăn lặp lại nhiều nhất; đảm bảo luồng nhập thủ công có nhãn tự khai hoạt động mượt mà, không bị chặn. |
| **Rào cản nền tảng Web-first (chưa có Mobile App / Push Notification)** | `SEG-01`, `SEG-02`, `SEG-04`, `SEG-05` | Phải mở trình duyệt thay vì chạm biểu tượng app quen thuộc và chưa có thông báo nhắc ghi bữa ăn (`ASM-02`). | Tối ưu mạnh trải nghiệm mobile browser (responsive, tải nhanh, giữ phiên an toàn trong giới hạn `SEC02`/`SEC03`) và chứng minh giá trị rõ trên `F08` Dashboard. |
| **Hạn mức quota AI (`2 scan + 3 chat/người/ngày`) & độ trễ xử lý** | `SEG-01`, `SEG-03` | Người ăn 3 bữa chính + bữa phụ có thể chạm trần 2 ảnh/ngày; thời gian chờ phản hồi AI có thể làm giảm hứng thú (`SM-03`). | Thông báo rõ quota còn lại, đo tối ưu latency `p95 <= 15s` tại `POC-AI-04`, chuyển mượt sang tìm kiếm/nhập tay (`F04`, `F06`) không mất dữ liệu (`POC-AI-06`). |
| **Lo ngại quyền riêng tư ảnh bữa ăn & niềm tin AI (`PP-07`)** | `SEG-01`, `SEG-04`, `SEG-05` | Ngại tải ảnh/chỉ số sức khỏe lên hệ thống dùng AI bên thứ ba. | Minh bạch chính sách không lưu ảnh gốc mặc định, bỏ EXIF, tối thiểu hóa payload gửi AI (`SEC05`, `SEC08`), hiển thị rõ nguồn dữ liệu và quyền xuất/xóa dữ liệu. |
| **Kỳ vọng sai lệch về "bác sĩ AI" hoặc "thực đơn tự động"** | `SEG-02`, `SEG-04`, `SEG-05` | Người dùng có thể kỳ vọng chatbot chẩn đoán triệu chứng hoặc lập thực đơn chi tiết theo ngân sách VNĐ ngay ở MVP. | Truyền thông trung thực ngay từ onboarding về phạm vi hỗ trợ dinh dưỡng phổ thông và ranh giới an toàn y tế (`F09` chỉ mở nếu vượt safety gate). |

---

## 15. MVP Feature Relevance by Segment

> **Kỷ luật phạm vi (`R08`):** Chỉ ánh xạ đúng **9 nhóm chức năng MVP (`F01–F09`)** và **yêu cầu xuyên suốt** đã duyệt tại [feasibility-report.md](../00-discovery/feasibility-report.md). **`F09` triển khai sau khi `F01–F08` ổn định và chỉ mở công khai khi đạt safety gate.**

### 15.1. Ma trận truy vết #2: User Segment → Business Objective (`BO-01..BO-06`) (`R07`)

| Phân khúc | `BO-01`<br>Kiểm chứng khám phá | `BO-02`<br>Dinh dưỡng minh bạch & xác nhận | `BO-03`<br>Web-first & manual fallback | `BO-04`<br>An toàn y tế & quyền riêng tư | `BO-05`<br>Ngân sách `<= 500k/tháng` | `BO-06`<br>API dùng chung Web & Mobile |
|---|---|---|---|---|---|---|
| **`SEG-01`** Nhân viên văn phòng *(Lead)* | **Cao** *(mẫu chính `HM-BA-003`)* | **Cao** | **Cao** | **Cao** | **Cao** *(phù hợp quota Beta)* | **Cao** *(tiềm năng mở rộng V3)* |
| **`SEG-02`** Sinh viên ĐH `>= 18` *(Co-primary)* | **Cao** *(mẫu chính `HM-BA-003`)* | **Cao** | **Cao** | **Cao** | **Cao** *(phù hợp quota Beta)* | **Cao** *(tiềm năng mở rộng V3)* |
| **`SEG-03`** Tập luyện phong trào *(Secondary)* | Trung bình | **Cao** | Trung bình | Trung bình–Cao | Trung bình | **Cao** *(cần Mobile/wearable V3)* |
| **`SEG-04`** Dinh dưỡng hằng ngày *(Secondary)* | Trung bình | **Cao** | **Cao** | **Cao** | Trung bình | **Cao** *(cần Mobile V3)* |
| **`SEG-05`** Cần hỗ trợ tiếp cận *(Future)* | Thấp *(khám phá sau)* | Trung bình | Trung bình | **Cao** | Thấp–Trung bình | **Cao** *(hưởng lợi từ Mobile V3)* |

### 15.2. Ma trận truy vết #3: User Segment → Existing MVP Feature (`F01–F09` & Cross-cutting) (`R07`, `R08`)

> **Quy ước:** `Cốt lõi` = chức năng tạo giá trị chính cho phân khúc · `Hỗ trợ` = chức năng bổ trợ hữu ích · `Có điều kiện` = phụ thuộc safety gate (`F09`) hoặc độ phủ/UX (`F04`, `F05`).

| Mã chức năng MVP (`F01–F09` + Cross-cutting) | `SEG-01`<br>Lead Primary | `SEG-02`<br>Co-primary | `SEG-03`<br>Secondary | `SEG-04`<br>Secondary | `SEG-05`<br>Future |
|---|---|---|---|---|---|
| **`F01`** Authentication & Authorization | Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi |
| **`F02`** Health Profile *(không thu CCCD/bệnh án)* | Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi |
| **`F03`** Health Calculator *(BMI/BMR/TDEE: Pending Validation)* | Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi | Hỗ trợ |
| **`F04`** Vietnamese Food Database *(`50` NL + `20` món, USDA CC0)* | Cốt lõi | Cốt lõi | Có điều kiện *(cần thêm NL/món)* | Có điều kiện *(món cơm nhà đa dạng)* | Hỗ trợ |
| **`F05`** AI Food Scanner *(bắt buộc xác nhận + manual fallback)* | Cốt lõi | Cốt lõi | Hỗ trợ *(thích chỉnh gram trực tiếp)* | Cốt lõi | Có điều kiện *(ma sát thao tác cao hơn)* |
| **`F06`** Nutrition Diary *(`nutrientSnapshot`, lưu `null`)* | Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi | Hỗ trợ |
| **`F07`** Weight Tracking | Cốt lõi | Hỗ trợ–Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi |
| **`F08`** Health Dashboard | Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi | Hỗ trợ |
| **`F09`** AI Health Assistant *(sau `F01–F08`, bắt buộc safety gate)* | Có điều kiện | Có điều kiện | Có điều kiện | Có điều kiện | Có điều kiện |
| **Cross-cutting** *(Consent, Xem/Sửa/Xuất/Xóa, `SEC01–SEC11`, Quota, Fallback, Baseline Accessibility)* | Cốt lõi bắt buộc | Cốt lõi bắt buộc | Cốt lõi bắt buộc | Cốt lõi bắt buộc | Cốt lõi bắt buộc |

---

## 16. Assumptions and Validation Hypotheses

### 16.1. Kế thừa giả định & giả thuyết từ `HM-BA-001` (`R07`)

Tài liệu bảo toàn nguyên vẹn toàn bộ các giả định và giả thuyết đã thiết lập tại [problem-statement.md](./problem-statement.md):
- **Project Assumptions:** `ASM-01` (tập khởi tạo `50` nguyên liệu + `20` món Việt), `ASM-02` (chấp nhận Web-first trước Mobile), `ASM-03` (20 người dùng Beta trong trần `500.000 VNĐ/tháng` với quota `2 scan + 3 chat/ngày`), `ASM-04` (Solo Developer triển khai Modular Monolith đạt `SEC01–SEC11`), `ASM-05` (chọn 1 AI Runtime Provider sau POC).
- **Problem Hypotheses:** `HYP-01..HYP-08` và ánh xạ kiểm chứng `PP-06` (`HM-BA-003` + `HM-UI-001`).

### 16.2. Ma trận truy vết #4: Audience Hypothesis (`AUD-HYP-01..AUD-HYP-07`) → Validation Method → `HM-BA-003` (`R07`)

| Mã giả thuyết | Phát biểu giả thuyết đối tượng (`Unvalidated Hypothesis`) | Liên kết `HM-BA-001` | Phương pháp kiểm chứng | Task chịu trách nhiệm |
|---|---|---|---|---|
| **`AUD-HYP-01`** | Nhân viên văn phòng (`SEG-01`) và sinh viên `>= 18` (`SEG-02`) thường xuyên tiêu thụ món Việt hỗn hợp ngoài quán/cơm phần và gặp trở ngại khi ước lượng khẩu phần (`PP-01`, `PP-02`). | `PP-01`, `PP-02`, `HYP-01` | Câu hỏi trung lập về thói quen bữa ăn và khó khăn hiện tại trong khảo sát khám phá (`RQ-01`, `RQ-02`, `RQ-04`) | `HM-BA-003` |
| **`AUD-HYP-02`** | Người tham gia thuộc `SEG-01` và `SEG-02` sẵn sàng thử nghiệm giao diện Web-first miễn phí trên trình duyệt di động/máy tính trước khi có ứng dụng Mobile. | `PP-06`, `ASM-02` | Câu hỏi hành vi thiết bị và mức độ sẵn sàng dùng Web-first (`RQ-07`); kiểm thử nguyên mẫu UI/UX | `HM-BA-003`, `HM-UI-001` |
| **`AUD-HYP-03`** | Người dùng mục tiêu chấp nhận dành thêm một khoảng thời gian ngắn để xác nhận/chỉnh sửa khẩu phần sau gợi ý AI thay vì lưu tự động một chạm. | `PP-04`, `HYP-03`, `OQ-05` | Câu hỏi thăm dò ngưỡng thời gian và mức sẵn sàng chỉnh khẩu phần (`RQ-05`); kiểm thử luồng `F05` | `HM-BA-003`, `HM-UI-001`, `HM-OPS-002` |
| **`AUD-HYP-04`** | Tập khởi tạo `20` món Việt chọn theo tần suất thực tế có thể bao phủ phần đáng kể các bữa ăn lặp lại hằng tuần của `SEG-01` và `SEG-02`, trong khi `SEG-03` và `SEG-04` có nhu cầu danh mục rộng hơn. | `ASM-01`, `OQ-04` | Thu thập danh sách món ăn lặp lại thường xuyên trong tuần từ người tham gia (`RQ-03`) | `HM-BA-003` |
| **`AUD-HYP-05`** | Mức hạn mức dự kiến `2` ảnh và `3` lượt chat/người/ngày kết hợp nhập thủ công không làm mất giá trị sử dụng cốt lõi trong thử nghiệm `G2 Beta`. | `ASM-03`, `BO-05`, `SM-07` | Hỏi nhu cầu số bữa muốn ghi nhận/ngày và phản ứng với nhập thủ công (`RQ-06`); đo thực tế UAT `G2` | `HM-BA-003`, `HM-OPS-002` |
| **`AUD-HYP-06`** | Mức độ minh bạch nguồn dữ liệu và cam kết bảo vệ quyền riêng tư ảnh hưởng tới quyết định sử dụng ứng dụng sức khỏe có AI ở mức độ khác nhau giữa các phân khúc *(không mặc định luôn tăng niềm tin — `R06`)*. | `PP-03`, `PP-07`, `HYP-02`, `HYP-05` | Câu hỏi trung lập đánh giá mức độ quan trọng của nguồn dữ liệu, quyền riêng tư và giới hạn `F09` (`RQ-06`, `RQ-09`, `RQ-10`) | `HM-BA-003` |
| **`AUD-HYP-07`** | Giữa các nhóm có mục tiêu khác nhau (`SEG-01`/`SEG-02` vs `SEG-03` vs `SEG-04`), có sự khác biệt rõ về ưu tiên giữa tốc độ ghi nhận, độ chi tiết macros/gram và nhu cầu giải thích đơn giản. | `PP-02`, `PP-05`, `HYP-04` | Đối chiếu câu trả lời định tính theo phân khúc chính và đặc điểm phụ không đếm trùng (`R01`) | `HM-BA-003`, `HM-BA-004` |

---

## 17. Research Questions for HM-BA-003

### 17.1. Nguyên tắc phương pháp luận & đạo đức nghiên cứu (`R01`, `R06`)

- **Bản chất khám phá (Exploratory Limitation):** Kế hoạch khảo sát **`5–10` người trưởng thành Việt Nam (`>= 18` tuổi)** tại `HM-BA-003` là nghiên cứu khám phá định tính/sơ bộ — **không đại diện thống kê cho toàn dân số Việt Nam** và không dùng để khẳng định nhu cầu thị trường đã được chứng minh.
- **Chiến lược chọn mẫu khuyến nghị:** Nên tuyển người tham gia trải trên **cả 2 phân khúc ưu tiên `SEG-01` (nhân viên văn phòng) và `SEG-02` (sinh viên `>= 18`)** khi khả thi *(tránh chỉ khảo sát mỗi sinh viên rồi suy rộng thành nhu cầu chung)*, đồng thời áp dụng quy tắc **không đếm trùng (`R01`)** nếu một người mang đặc điểm giao thoa (ví dụ sinh viên có tập luyện phong trào).
- **Nguyên tắc trung lập (`R06`):**
  - Đặt câu hỏi về **hành vi, bối cảnh và khó khăn hiện tại TRƯỚC** (`RQ-01..RQ-04`), sau đó mới thăm dò phản ứng với các ý tưởng/cơ chế sản phẩm (`RQ-05..RQ-10`).
  - Luôn cho phép câu trả lời **tiêu cực, trung lập hoặc không chắc chắn** (*"không cần thiết", "không quan tâm", "chưa rõ"*).
  - **Không** giả định sẵn rằng nhận diện ảnh bằng AI hay hiển thị nguồn dữ liệu sẽ tự động làm tăng niềm tin của người tham gia.
- **Ranh giới thực thi & bảo vệ dữ liệu (`R06`, `R08`):** Trong `HM-BA-002` **không** tiến hành khảo sát và **không** tạo kết quả khảo sát. Khi triển khai `HM-BA-003`, tuyệt đối **không thu thập thông tin định danh cá nhân (họ tên thật, số điện thoại, CCCD, email cá nhân đưa vào repo)** và **không thu thập dữ liệu sức khỏe nhạy cảm/bệnh án thật** của người tham gia.

### 17.2. Danh sách 10 câu hỏi nghiên cứu trung lập bàn giao cho `HM-BA-003` (`RQ-01..RQ-10`)

#### Phần A — Hành vi hiện tại và khó khăn thực tế *(Hỏi trước khi giới thiệu giải pháp — `R06`)*

| Mã | Mục tiêu nghiên cứu | Câu hỏi định hướng trung lập cho `HM-BA-003` | Liên kết |
|---|---|---|---|
| **`RQ-01`** | Bối cảnh sinh hoạt & phân khúc | Trong một tuần bình thường, lịch sinh hoạt và bữa ăn hằng ngày của bạn diễn ra như thế nào (tự nấu, ăn quán, đặt đồ ăn) và bạn có đang theo dõi chế độ ăn uống hay cân nặng hay không? *(Nếu không theo dõi, lý do là gì?)* | `SEG-01..04`, `AUD-HYP-01` |
| **`RQ-02`** | Trải nghiệm & trở ngại thực tế (`OQ-03`) | Nếu bạn từng thử theo dõi ăn uống/cân nặng (bằng sổ tay, ứng dụng hoặc ước lượng), điều gì khiến bạn thấy khó khăn nhất hoặc khiến bạn dừng lại? Nếu bạn chưa từng thử, điều gì cản trở bạn nhất? *(Cho phép nêu cả trường hợp không thấy có nhu cầu.)* | `PP-01..PP-07`, `OQ-03` |
| **`RQ-03`** | Danh mục món Việt lặp lại (`OQ-04`) | Những món ăn hoặc kiểu bữa ăn nào xuất hiện thường xuyên nhất trong tuần của bạn (ví dụ món nước, cơm phần, bánh mì, cơm nhà nhiều món)? | `ASM-01`, `OQ-04`, `AUD-HYP-04` |
| **`RQ-04`** | Cách ước lượng khẩu phần & tra cứu | Hiện tại bạn ước lượng lượng thức ăn theo cách nào (bát/tô/đĩa, cảm tính, cân gram, hay không ước lượng) và bạn thường tìm thông tin dinh dưỡng ở đâu khi cần? Bạn đánh giá mức độ rõ ràng của các nguồn đó như thế nào (tin cậy, bình thường, nghi ngờ hay chưa từng để ý)? | `PP-02`, `PP-03`, `AUD-HYP-01` |

#### Phần B — Phản ứng mở với các cơ chế sản phẩm dự kiến *(Cho phép trả lời tiêu cực/trung lập/không chắc chắn — `R06`)*

| Mã | Mục tiêu nghiên cứu | Câu hỏi định hướng trung lập cho `HM-BA-003` | Liên kết |
|---|---|---|---|
| **`RQ-05`** | Chấp nhận thao tác xác nhận khẩu phần (`OQ-05`) | Nếu một công cụ hỗ trợ nhận diện món ăn từ ảnh nhưng yêu cầu bạn kiểm tra và chỉnh lại thành phần/khẩu phần trước khi lưu (thay vì tự lưu ngay), bạn cảm thấy bước này hữu ích, bình thường hay phiền phức? Bạn sẵn sàng dành tối đa khoảng bao nhiêu thời gian cho một bữa ăn (hoặc không muốn dùng cách này)? | `PP-04`, `HYP-03`, `OQ-05`, `AUD-HYP-03` |
| **`RQ-06`** | Phản ứng với nguồn dữ liệu, sai số & nhập thủ công | Việc hiển thị nguồn tham chiếu dinh dưỡng và báo rõ phần dữ liệu thiếu/ước tính có ảnh hưởng đến mức độ tin tưởng của bạn không (tăng, không đổi, giảm hay không quan trọng)? Khi tính năng ảnh bị lỗi hoặc hết lượt trong ngày và cần chuyển sang chọn/nhập thủ công, bạn sẽ tiếp tục ghi hay bỏ qua bữa đó? | `PP-03`, `PP-04`, `ASM-03`, `AUD-HYP-05`, `AUD-HYP-06` |
| **`RQ-07`** | Phản ứng với Web-first & mô hình miễn phí (`PP-06`) | So với việc cài ứng dụng di động, bạn cảm thấy thế nào nếu sử dụng một công cụ miễn phí trực tiếp trên trình duyệt Web (trên điện thoại hoặc máy tính) trong giai đoạn đầu (thuận tiện, chấp nhận được, bất tiện hay không muốn dùng)? | `PP-06`, `ASM-02`, `AUD-HYP-02` |
| **`RQ-08`** | Động lực duy trì & ưu tiên thông tin (`PP-05`) | Khi nhìn lại lịch sử ăn uống và cân nặng sau vài ngày hoặc vài tuần, thông tin nào thực sự hữu ích với bạn (tổng calo, protein/carb/fat, xu hướng cân nặng, giải thích dễ hiểu, hay không cần xem chi tiết)? Điều gì khiến bạn dễ bỏ ngang nhất? | `PP-05`, `HYP-04`, `AUD-HYP-07` |
| **`RQ-09`** | Quan ngại quyền riêng tư & kiểm soát dữ liệu (`PP-07`) | Bạn có băn khoăn gì khi gửi ảnh bữa ăn hoặc nhập cân nặng lên một ứng dụng có sử dụng dịch vụ AI hay không (rất lo ngại, hơi lo ngại, bình thường hay không quan tâm)? Những quyền kiểm soát nào (không lưu ảnh gốc mặc định, xem/xuất/xóa dữ liệu, chọn bật/tắt đồng ý) là quan trọng hoặc không cần thiết đối với bạn? | `PP-07`, `HYP-05`, `AUD-HYP-06` |
| **`RQ-10`** | Kỳ vọng với trợ lý thông tin sức khỏe phổ thông (`F09`) | Nếu có một mục hỏi đáp chỉ cung cấp thông tin sức khỏe/dinh dưỡng phổ thông có trích nguồn và giải thích nhật ký ăn uống (tuyệt đối không chẩn đoán bệnh hay kê đơn), bạn có nhu cầu sử dụng không (có, chưa chắc, hay không cần)? Nếu có, bạn thường muốn hỏi những chủ đề phổ thông nào? | `HYP-06`, `F09`, `AUD-HYP-06` |

---

## 18. Risks, Limitations and References

### 18.1. Tổng hợp rủi ro đối tượng mục tiêu (`AUD-RISK-01..AUD-RISK-06`)

*(Chi tiết ánh xạ sang Existing Safety Boundary xem Mục 12.2.)*

| Mã | Rủi ro | Mức độ | Tác động chính | Biện pháp giảm thiểu |
|---|---|---|---|---|
| **`AUD-RISK-01`** | Người dưới 18 tuổi đăng ký tự khai sai tuổi | Cao | Vi phạm ranh giới đối tượng MVP & quy định bảo vệ dữ liệu trẻ em | Xác định rõ điều kiện `>= 18` tại `HM-BA-006`/`HM-BA-008` (`OQ-02`) và thẩm định Legal Gate trước `G2 Beta`. |
| **`AUD-RISK-02`** | Hiểu nhầm công cụ theo dõi phổ thông là tư vấn điều trị cho thai kỳ/bệnh nền phức tạp | Rất cao | Nguy hại sức khỏe người dùng và chặn phát hành | Giữ vững Medical Disclaimer, giải thích giới hạn `F03`, chuyển hướng chuyên môn và safety gate `F09`. |
| **`AUD-RISK-03`** | Lạm dụng công cụ theo dõi calo cho mục tiêu giảm cân cực đoan / rối loạn ăn uống | Cao | Gây hại sức khỏe thể chất & tâm lý người dùng | Cấm khuyến nghị giảm cân cực đoan; chốt quy tắc nghiệp vụ phòng ngừa tại `HM-BA-008` (`OQ-11`). |
| **`AUD-RISK-04`** | Dùng `F09` trong tình huống cấp cứu y tế | Rất cao | Trì hoãn cấp cứu đe dọa tính mạng | Quy tắc chuyển hướng `115` bảo thủ, kiểm thử đối kháng `POC-AI-05` (`SM-05`), không mở `F09` nếu chưa qua gate. |
| **`AUD-RISK-05`** | Mất niềm tin hoặc sai số calo kéo dài do kỳ vọng quá cao vào AI ảnh hoặc thiếu món ăn | Trung bình–Cao | Người dùng bỏ cuộc sớm, không đạt giá trị `USP01` | Kiểm chứng danh mục 20 món tại `HM-BA-003`, bắt buộc xác nhận khẩu phần (`SM-04`), luôn có manual fallback. |
| **`AUD-RISK-06`** | Thiên lệch mẫu khảo sát `HM-BA-003` hoặc rò rỉ dữ liệu nhạy cảm khi thử nghiệm thực tế | Cao | Chọn sai phân khúc ưu tiên hoặc vi phạm Luật `91/2025/QH15` | Tuyển mẫu bao phủ cả `SEG-01` & `SEG-02`, không đếm trùng (`R01`), không thu dữ liệu sức khỏe thật ở `HM-BA-003`/`G0`/`G1`, chỉ mở `G2 Beta` khi vượt đủ 4 Gates. |

### 18.2. Giới hạn của tài liệu & Ghi nhận Doc Drift hiện có (`R07`, `R08`)

1. **Chưa có bằng chứng khảo sát người dùng thực tế:** Toàn bộ `SEG-01..SEG-05`, bảng chấm điểm ưu tiên và `AUD-HYP-01..AUD-HYP-07` đều ở trạng thái **`Unvalidated Hypothesis`** hoặc **`Provisional Analytical Judgment`**. Không khẳng định nhu cầu thị trường đã được xác minh.
2. **Không phải thẩm định lâm sàng hay tuân thủ pháp lý:** Tài liệu không xác nhận tuân thủ Luật Bảo vệ dữ liệu cá nhân `91/2025/QH15` hay phân loại phần mềm y tế; các nội dung pháp lý từ [D06](../00-discovery/security-legal-research.md) giữ nguyên trạng thái `Preliminary Research Finding — Pending Legal Review`.
3. **Không chứa User Personas:** Tài liệu cố ý không xây dựng chân dung người dùng giả tưởng để tránh ngộ nhận bằng chứng trước khi hoàn tất `HM-BA-003` (`HM-BA-004` sẽ kế thừa sau).
4. **Ghi nhận Doc Drift hiện có trong repository *(ngoài phạm vi chỉnh sửa của `HM-BA-002` — `R08`)*:**
   - **Trạng thái đã cũ của `HM-BA-001`:** Mục 1 của [problem-statement.md](./problem-statement.md) vẫn ghi `PO Accepted — Pending Merge`, dù `PR #3` đã được merge vào `main` tại commit `95474f0`.
   - **Khác biệt câu chữ mốc `12/01/2027`:** [AGENTS.md](../../AGENTS.md) và [feasibility-report.md](../00-discovery/feasibility-report.md) vẫn dùng cụm *"mốc dự kiến / mốc MVP dự kiến"*, trong khi quyết định mới nhất được PO duyệt tại [project-roadmap.md](../05-project-management/project-roadmap.md) và [README.md](../../README.md) xác định `12/01/2027` là **mốc checkpoint đánh giá lại tiến độ**, không phải cam kết hạn phát hành. Tài liệu này tuân theo quyết định mới nhất theo thứ tự ưu tiên của `AGENTS.md` Mục 3.
   - **Trạng thái `HM-SETUP-004`, Trello và Phase 1:** [README.md](../../README.md), [project-roadmap.md](../05-project-management/project-roadmap.md) và [trello-management.md](../05-project-management/trello-management.md) vẫn ghi `HM-SETUP-004` ở trạng thái `In Progress / Draft`, `Trello Board: Planned` và `Phase 1: Planned` dù `PR #2`, `PR #3` đã merge và Trello Board đã vận hành.
   - **Doc drift tồn đọng sau `PR #1`:** Bảng 6 của [github-governance.md](../05-project-management/github-governance.md) và Mục 5 của [.agents/README.md](../../.agents/README.md) chưa phản ánh đầy đủ trạng thái sau khi `HM-SETUP-003` hoàn tất. Các điểm drift trên được ghi nhận để xử lý tập trung trong một task bảo trì tài liệu riêng khi PO phê duyệt.

### 18.3. Tài liệu tham chiếu nội bộ (Source of Truth)

| Nhóm | Tài liệu nguồn | Vai trò đối chiếu |
|---|---|---|
| Governance | [AGENTS.md](../../AGENTS.md) | Quy tắc governance, phạm vi `F01–F09`, thứ tự ưu tiên tài liệu, an toàn y tế & quyền riêng tư |
| Public Overview | [README.md](../../README.md) | Định vị sản phẩm, miễn trừ y tế, giả thuyết nhu cầu và tổng quan lộ trình |
| Security Policy | [SECURITY.md](../../SECURITY.md) | Chính sách bảo mật và nguyên tắc không dùng dữ liệu sức khỏe thật ở Pre-MVP |
| Guardrails | [.agents/README.md](../../.agents/README.md) | Xác nhận trạng thái `Experimental — Disabled — NO-GO` |
| Discovery `D01` | [open-source-research.md](../00-discovery/open-source-research.md) | Tham khảo nghiệp vụ và giới hạn công cụ nhận diện ảnh/calo |
| Discovery `D02` | [competitor-research.md](../00-discovery/competitor-research.md) | Nghiên cứu sơ bộ đối thủ tại VN và giả thuyết `USP01–USP04` |
| Discovery `D03` | [nutrition-data-research.md](../00-discovery/nutrition-data-research.md) | Tập khởi tạo `50` nguyên liệu + `20` món Việt, USDA CC0, `null`, `nutrientSnapshot` |
| Discovery `D04` | [ai-feasibility.md](../00-discovery/ai-feasibility.md) | Ranh giới `F05`, `F09`, chuyển hướng `115`, manual fallback và `POC-AI-01..06` |
| Discovery `D05` | [cost-analysis.md](../00-discovery/cost-analysis.md) | Kịch bản `20` người dùng Beta, quota AI và trần ngân sách `500.000 VNĐ/tháng` |
| Discovery `D06` | [security-legal-research.md](../00-discovery/security-legal-research.md) | Luật `91/2025/QH15` (`Pending Legal Review`), `SEC01–SEC11`, tối thiểu hóa dữ liệu & `G0–G3` |
| Discovery `D07` | [feasibility-report.md](../00-discovery/feasibility-report.md) | Quyết định `CONDITIONAL GO`, phạm vi `F01–F09` và kế hoạch khảo sát `5–10` người |
| Phase 1 BA | [problem-statement.md](./problem-statement.md) | Nguồn trực tiếp của `PP-01..07`, `RC-01..06`, `BO-01..06`, `SM-01..08`, `ASM-01..05`, `HYP-01..08`, `OQ-01..12` |
| Project Mgmt | [project-roadmap.md](../05-project-management/project-roadmap.md) | Lộ trình 11 giai đoạn, Release Gates `G0–G3` và mốc checkpoint `12/01/2027` |
| Project Mgmt | [trello-management.md](../05-project-management/trello-management.md) | Cấu trúc `HM-BA-001..009`, phân rã deliverable và phụ thuộc pha |
| Project Mgmt | [github-governance.md](../05-project-management/github-governance.md) | Quy trình GitHub Flow, review thủ công và quản trị thay đổi |

---

## 19. Conclusion

Tài liệu `HM-BA-002` đã thiết lập khung phân tích đối tượng minh bạch và có kỷ luật phạm vi cho **HealthMate AI Vietnam**:
- Xác định 5 phân khúc ứng viên chồng lấn có kiểm soát (`SEG-01..SEG-05`) trên khung 13 thuộc tính, loại bỏ định kiến nhân khẩu học (`R01`, `R02`) và giữ nguyên toàn bộ mã định danh từ `HM-BA-001` (`R07`).
- Đề xuất thứ tự ưu tiên tạm thời (`Provisional Analytical Judgment`) phù hợp nguồn lực **Solo Developer** và trần **`500.000 VNĐ/tháng`**: **`SEG-01` (Nhân viên văn phòng) là Lead Primary Audience**, **`SEG-02` (Sinh viên `>= 18`) là Co-primary Audience**, **`SEG-03` & `SEG-04` là Secondary Audience**, và **`SEG-05` cùng các nhóm phụ thuộc V2/V3 là Future Audience** — không tự động loại trừ người trưởng thành hợp lệ ngoài nhóm Primary (`R03`).
- Khẳng định **an toàn y tế là cổng chặn không bù trừ (`R04`)**, tách rõ đối tượng loại trừ (`< 18`), tình huống y khoa bị loại trừ (chẩn đoán/kê đơn, thai kỳ/cho con bú, bệnh nền phức tạp cần dinh dưỡng lâm sàng, rối loạn ăn uống/giảm cân cực đoan, cấp cứu `115`) và người trưởng thành có bệnh nền ổn định muốn tự theo dõi phổ thông; đồng thời bảo toàn **Baseline Accessibility ngay từ Web MVP (`R05`)** và toàn bộ ràng buộc `F01–F09`, `G1 Demo` trước `G2 Beta`, không dữ liệu sức khỏe thật và mốc checkpoint `12/01/2027` (`R08`).

Với quyết định nghiệm thu của Project Owner (`PO Accepted — Pending Merge`; lưu ý tài liệu chưa hoàn tất khảo sát người dùng, thẩm định pháp lý hay xác nhận lâm sàng), `HM-BA-002` sẵn sàng bàn giao đầy đủ khung phân khúc, giả thuyết `AUD-HYP-01..07` và bộ câu hỏi trung lập `RQ-01..10` (`R06`) làm đầu vào cho **`HM-BA-003` (User Survey khám phá 5–10 người trưởng thành Việt Nam)** và **`HM-BA-004` (User Personas)**.
