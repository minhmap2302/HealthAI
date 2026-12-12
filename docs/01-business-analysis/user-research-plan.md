# HealthMate AI Vietnam — User Research Plan

## 1. Document Control

| Thuộc tính | Giá trị |
|---|---|
| **Mã tài liệu / Task ID** | `HM-BA-003` |
| **Tên tài liệu** | User Research Plan — HealthMate AI Vietnam |
| **Giai đoạn** | Phase 1 — Business Analysis · Stage 1: `Survey Preparation` |
| **Phiên bản** | `1.0` |
| **Ngày lập** | `11/12/2026` |
| **Project Owner** | Nguyễn Tiến Minh |
| **Git Branch** | `docs/hm-ba-003-user-research` |
| **Git Baseline** | `60f672a` |
| **Dependency & Exception** | `HM-BA-001` (`PR #3` merged tại `95474f0`); `HM-BA-002` đã được PO nghiệm thu tại commit `60f672a` (`PR #4` chưa merge do lỗi GitHub — PO cho phép ngoại lệ chuẩn bị `HM-BA-003` trên baseline `60f672a`) |
| **Tài liệu đi kèm** | [user-survey-questionnaire.md](./user-survey-questionnaire.md) |
| **Trạng thái** | `PO Accepted — Stage 1, Pending Pilot` |

### 1.1. Quy ước nhãn bằng chứng & mức độ đo lường (`R07`)

Tài liệu kế thừa 6 nhãn phân loại bằng chứng từ [problem-statement.md](./problem-statement.md) và [target-audience.md](./target-audience.md) (`Documented Project Decision`, `Preliminary Research Finding`, `Project Assumption`, `Unvalidated Hypothesis`, `Proposed Success Metric`, `Provisional Analytical Judgment`), đồng thời bổ sung 4 nhãn phạm vi đo lường cho `HM-BA-003`:

- **`Direct Evidence`:** Câu hỏi đo trực tiếp hành vi, thái độ hoặc mức độ cản trở tự báo cáo đối với đúng đối tượng/giả thuyết.
- **`Indirect Evidence`:** Câu hỏi chỉ cung cấp tín hiệu gián tiếp hoặc ngữ cảnh bổ trợ, không đủ để kết luận độc lập.
- **`Not Measured`:** Hạng mục không được đo trong khảo sát tự báo cáo này (thuộc phạm vi Technical POC, kiểm thử kỹ thuật, pháp lý hoặc nghiên cứu công thức `HM-BA-007`).
- **`Evidence Gap`:** Khoảng trống bằng chứng còn tồn tại do giới hạn cỡ mẫu `5–10` người, giới hạn độ dài bảng hỏi hoặc sự khác biệt giữa ý định tự báo cáo với hành vi sử dụng thật.

### 1.2. Lịch sử thay đổi

| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| `1.0 — Draft` | `11/12/2026` | Khởi tạo bản thảo hoàn chỉnh `user-research-plan.md` cho `HM-BA-003` Stage 1 (`Survey Preparation`), tích hợp đầy đủ `R01–R07` và `AC-S1-01..AC-S1-06`. |
| `1.0` | `11/12/2026` | Project Owner nghiệm thu Stage 1 (`PO Accepted — Stage 1, Pending Pilot`): chấp thuận `AC-S1-01..AC-S1-06` (6/6), `R01–R07` (7/7), `15` nhóm câu hỏi / `22` trường Google Forms, pilot `1–2` người trưởng thành và thời hạn lưu dữ liệu thô tối đa `30` ngày sau nghiệm thu (`PO Approved`, xóa sớm hơn nếu không còn cần thiết khỏi Google Forms, Google Sheets liên kết nếu có, bản CSV cục bộ và mọi bản sao do PO kiểm soát); giữ thời gian `3–5 phút` là mục tiêu chưa kiểm chứng và toàn bộ `AC-S2` ở trạng thái `Pending`. |

---

## 2. Purpose, Scope & Relationship to `HM-BA-001` & `HM-BA-002`

### 2.1. Mục đích

Tài liệu này thiết lập kế hoạch thực thi **nghiên cứu người dùng khám phá (Exploratory User Research)** cho **HealthMate AI Vietnam**, nhằm:
- Kiểm chứng sơ bộ các nỗi đau, giả định và giả thuyết cốt lõi trước khi xây dựng User Personas (`HM-BA-004`) và chốt đặc tả nghiệp vụ (`HM-BA-006`, `HM-BA-008`, `HM-BA-009`).
- Chuẩn hóa phương pháp chọn mẫu, quy trình kiểm thử thử nghiệm (`pilot`), kiểm soát quyền riêng tư/an toàn y tế trên Google Forms và quy tắc phân tích dữ liệu minh bạch, chống thiên lệch.

### 2.2. Phạm vi tài liệu & lộ trình 2 giai đoạn của `HM-BA-003`

- **Giai đoạn 1 — `Survey Preparation` (Phạm vi triển khai hiện tại — Phương án A đã PO duyệt):**
  - Tạo duy nhất 2 tài liệu: [user-research-plan.md](./user-research-plan.md) và [user-survey-questionnaire.md](./user-survey-questionnaire.md).
  - **Không** tạo `user-research-findings.md`, **không** tạo Google Forms, **không** thu thập hoặc tự sinh dữ liệu khảo sát giả.
- **Giai đoạn 2 — `Research Execution & Findings` (Chỉ thực hiện sau khi PO nghiệm thu Giai đoạn 1 và hoàn tất thu thập thực tế):**
  - PO thực hiện pilot (`1–2` người) và thu thập `5–10` phản hồi thực tế qua Google Forms, tự làm sạch mọi thông tin nhận dạng/nhạy cảm cục bộ.
  - Chỉ sau khi nhận dữ liệu thật đã làm sạch từ PO mới tạo và hoàn thiện `docs/01-business-analysis/user-research-findings.md`.
- **Ràng buộc phạm vi bảo toàn nguyên vẹn:** Giữ nguyên phạm vi MVP **`F01–F09`**, định hướng **Web-first**, **Vietnamese-first**, người trưởng thành **`>= 18`** tuổi, **Solo Developer**, ngân sách **`500.000 VNĐ/tháng`**, **`F09` triển khai sau `F01–F08` và chịu safety gate**, **`G1 Demo` trước `G2 Beta`**, không chẩn đoán/kê đơn, không dữ liệu sức khỏe thật, checkpoint đánh giá lại tiến độ **`12/01/2027`**, không sửa tài liệu cũ và không xử lý doc drift ngoài phạm vi.

### 2.3. Kế thừa định danh từ `HM-BA-001` & `HM-BA-002` (`R07`)

Toàn bộ định danh nguồn được bảo toàn nguyên vẹn (không tự tạo lại hay thay đổi định nghĩa):
- **Từ [problem-statement.md](./problem-statement.md) (`HM-BA-001`):** `PP-01..PP-07`, `RC-01..RC-06`, `BO-01..BO-06`, `USP01–USP04`, `SM-01..SM-08` *(trực tiếp `SM-01`)*, `ASM-01..ASM-05`, `HYP-01..HYP-08`, `OQ-03`, `OQ-04`, `OQ-05`.
- **Từ [target-audience.md](./target-audience.md) (`HM-BA-002`):** `SEG-01..SEG-05`, `AUD-HYP-01..AUD-HYP-07`, `RQ-01..RQ-10`, `AUD-RISK-01..AUD-RISK-06`.

---

## 3. Research Objectives & Hypotheses Under Test

### 3.1. Mục tiêu nghiên cứu khám phá

1. **Đo độc lập từng nỗi đau `PP-01..PP-07` (`R01`, `SM-01`, `OQ-03`):** Kiểm tra từng nỗi đau trên một hàng độc lập với câu chữ trung lập, tách biệt trải nghiệm thực tế với nhóm chưa từng thử/không quan tâm/không chắc chắn.
2. **Hiểu hành vi ăn uống & lập danh sách ứng viên món Việt phổ biến (`OQ-04`, `ASM-01`):** Ghi nhận bối cảnh ăn quán/tự nấu và các món ăn Việt lặp lại nhiều nhất trong tuần để tham khảo cho tập khởi tạo `50` nguyên liệu + `20` món Việt (`F04`).
3. **Kiểm chứng sơ bộ phân khúc ưu tiên `SEG-01` vs `SEG-02` (`R03`, `AUD-HYP-01..07`):** So sánh hành vi và phản ứng giữa Lead Primary (`SEG-01`) và Co-primary (`SEG-02`) nhằm xem xét điều kiện giữ hoặc điều chỉnh phân khúc dẫn dắt thiết kế MVP.
4. **Đánh giá phản ứng ban đầu với khái niệm MVP (`F03–F09`, Web-first, quota & fallback — `R05`):** Đo riêng phản ứng đối với bước xác nhận/sửa khẩu phần (`F05`, `OQ-05`), minh bạch nguồn (`F04`/`F06`), hạn mức **2 ảnh/ngày**, lỗi kỹ thuật AI + manual fallback, nhu cầu `F03`/`F06`/`F07`/`F08`, nhu cầu khái niệm `F09` và hạn mức **3 lượt hỏi đáp AI/ngày**.
5. **Đo mức độ quan ngại quyền riêng tư & lý do từ chối (`PP-07`, `HYP-05`, `SQ-13b..c`, `SQ-15`):** Ghi nhận các rào cản có thể khiến người dùng không sử dụng hoặc bỏ cuộc sớm.

### 3.2. Danh mục giả thuyết & giả định đưa vào kiểm chứng kèm phạm vi đo (`R05`, `R07`)

| Nhóm / Mã | Nội dung tóm tắt *(giữ nguyên từ nguồn)* | Mức độ đo tại `HM-BA-003` | Câu hỏi đo chính | Ghi chú khoảng trống bằng chứng (`Evidence Gap`) |
|---|---|---|---|---|
| `PP-01..PP-07` | 7 nhóm nỗi đau người dùng (`HM-BA-001`) | `Direct Evidence` | `SQ-06` *(7 hàng độc lập)* + bổ trợ `SQ-05`, `SQ-07`, `SQ-08`, `SQ-13` | Chỉ đo cảm nhận tự báo cáo cỡ mẫu nhỏ, chưa đo hành vi thực tế kéo dài |
| `RC-01..RC-06` | 6 nguyên nhân gốc giả thuyết (`HM-BA-001`) | `Indirect Evidence` / `Not Measured` | `SQ-05`, `SQ-06`, `SQ-08`, `SQ-15` | **Không** xác nhận nguyên nhân gốc từ khảo sát tự báo cáo cỡ mẫu nhỏ (`R07`); `RC-01..03` kiểm chứng thêm ở Technical POC |
| `AUD-HYP-01` / `HYP-01` | `SEG-01`/`SEG-02` ăn món Việt hỗn hợp & gặp khó ước lượng khẩu phần | `Direct Evidence` | `SQ-02`, `SQ-03`, `SQ-05`, `SQ-06` (`PP-01`, `PP-02`) | Phụ thuộc mức độ trung thực tự báo cáo về thói quen ăn uống |
| `AUD-HYP-02` / `ASM-02` | Sẵn sàng dùng Web-first miễn phí trước khi có Mobile App | `Direct Evidence` | `SQ-02`, `SQ-13a` | Ý định dùng thử có thể khác tỷ lệ duy trì thực tế trên trình duyệt di động |
| `AUD-HYP-03` / `HYP-03` / `OQ-05` | Chấp nhận bước xác nhận/sửa khẩu phần & ngưỡng thời gian 1 bữa | `Direct Evidence` | `SQ-07`, `SQ-09` | Chưa thử tương tác trên nguyên mẫu UI thực tế (kiểm chứng tiếp ở `HM-UI-001`) |
| `AUD-HYP-04` / `ASM-01` / `OQ-04` | Tập 20 món Việt lặp lại bao phủ bữa ăn `SEG-01`/`SEG-02` | `Direct Evidence` *(một phần)* + `Evidence Gap` | `SQ-03b` | Thu được danh sách món phổ biến của mẫu `5–10` người, nhưng chưa đủ đo tỷ lệ phủ bữa ăn thật toàn tuần hay so sánh đầy đủ với `SEG-03`/`SEG-04` |
| `AUD-HYP-05` / `ASM-03` | Hạn mức 2 ảnh + 3 chat/ngày & manual fallback đủ dùng cho Beta | `Direct Evidence` *(tách riêng 3 chiều — `R05`)* | `SQ-10b` *(2 ảnh/ngày)*, `SQ-10c` *(lỗi AI + fallback)*, `SQ-12b` *(3 chat/ngày)* | Chỉ đo phản ứng dự kiến ban đầu, chưa đo tần suất sử dụng thực tế trong 14–30 ngày (`G2 Beta`) |
| `AUD-HYP-06` / `HYP-02` / `HYP-05` / `HYP-06` | Tác động minh bạch nguồn, quan ngại riêng tư & nhu cầu `F09` bị giới hạn | `Direct Evidence` | `SQ-08`, `SQ-10a`, `SQ-12a`, `SQ-13b`, `SQ-13c` | Nhu cầu `F09` chỉ ở mức khái niệm; **không** đo độ an toàn hay độ chính xác AI (`POC-AI-05`) |
| `AUD-HYP-07` / `HYP-04` | Khác biệt ưu tiên giữa `SEG-01`/`SEG-02` vs `SEG-03` (fitness) vs `SEG-04` (wellness) | `Indirect Evidence` + `Evidence Gap` | `SQ-02b`, `SQ-04`, `SQ-11` | Mẫu `5–10` người ưu tiên `SEG-01`/`SEG-02` có thể không đủ số người mang đặc điểm `SEG-03`/`SEG-04` → nếu không đủ mẫu, giữ trạng thái **`Inconclusive`** (`R05`) |
| `ASM-04`, `ASM-05`, `HYP-07`, `HYP-08`, `SM-02..08` | Năng lực Solo Dev, AI provider, công thức `F03`, POC kỹ thuật, UAT `G2` | `Not Measured` | — | Kiểm chứng tại `HM-BA-007`, Technical POC (`HM-POC-001..004`) và Phase 6–7 |

---

## 4. Research Methodology & Exploratory Boundaries

### 4.1. Thiết kế phương pháp

- **Phương pháp:** **Exploratory User Research** sử dụng **khảo sát trực tuyến không chủ động thu thập định danh** trên Google Forms.
- **Quy mô mẫu mục tiêu:** **`5–10` người trưởng thành (`>= 18` tuổi) tại Việt Nam** (phù hợp nguồn lực dự án cá nhân tại [feasibility-report.md](../00-discovery/feasibility-report.md)).
- **Độ dài & thời gian dự kiến (`R02`):** `15` nhóm câu hỏi (`SQ-01..SQ-15`) tương ứng **`22` trường thực tế trên Google Forms** (`17` trường bắt buộc, `5` trường tùy chọn; `GF-08` là lưới `7` hàng × `7` cột). Mục tiêu thời gian hoàn thành là **`3–5` phút** — đây là **mục tiêu dự kiến chưa được kiểm chứng (`Unvalidated Target`)**, sẽ được đo kiểm thực tế ở bước pilot.
- **Trình tự chống thiên lệch (`R04`):** Lời mở đầu trung lập (không quảng cáo, không tiết lộ chi tiết tính năng trước) → Điều kiện & Đồng ý (`Nhóm A`) → Hành vi hiện tại (`Nhóm B`) → Đo độc lập nỗi đau (`Nhóm C`) → Khái niệm sản phẩm (`Nhóm D`) → Phản hồi mở (`Nhóm E`).

### 4.2. Quy trình Pilot bắt buộc trước phát hành chính thức (`R02`)

1. **Đối tượng pilot:** `1–2` người trưởng thành (`>= 18` tuổi) quen biết của PO.
2. **Nội dung kiểm tra trong pilot:**
   - Đo thời gian hoàn thành thực tế trên cả điện thoại và máy tính (đối chiếu mục tiêu `3–5` phút).
   - Kiểm tra độ dễ đọc và thao tác của lưới `7` hàng × `7` cột (`SQ-06`) trên màn hình điện thoại nhỏ.
   - Kiểm tra xem có câu chữ nào gây hiểu nhầm, mang tính dẫn dắt, hoặc khiến người chưa từng dùng ứng dụng bị ép đánh giá hay không.
   - Kiểm tra nhánh thoát `SQ-01` hoạt động đúng (chọn phương án từ chối/không đủ điều kiện → kết thúc ngay biểu mẫu).
3. **Quy tắc xử lý dữ liệu pilot (`R02`):**
   - Nếu bảng câu hỏi có bất kỳ thay đổi nào về câu chữ, cấu trúc hoặc lựa chọn sau pilot: **tuyệt đối không gộp phản hồi pilot vào mẫu chính `5–10` người**.
   - Nếu bảng hỏi không thay đổi và bản ghi pilot đáp ứng đầy đủ điều kiện ẩn danh/hợp lệ: PO có thể quyết định ghi nhận riêng và báo rõ trong phần phương pháp của `user-research-findings.md` (khuyến nghị vẫn tách riêng để giữ tính sạch sẽ của mẫu chính).

### 4.3. Ranh giới kết luận của nghiên cứu khám phá

- Kết quả từ `5–10` người **không đại diện thống kê cho toàn dân số Việt Nam**.
- **Không** sử dụng kết quả khảo sát nhỏ để tuyên bố đã xác nhận nhu cầu thị trường hay đã chứng minh nguyên nhân gốc (`RC-01..RC-06`) (`R07`).
- Mục tiêu của nghiên cứu là thu thập bằng chứng khám phá ban đầu, phát hiện sớm điểm phản bác và ưu tiên hóa câu hỏi cho `HM-BA-004`, `HM-UI-001` và `G2 Beta`.

---

## 5. Sampling Strategy & Non-Double-Counting Protocol

### 5.1. Phương pháp chọn mẫu và tiêu chí hợp lệ

- **Phương pháp:** **Convenience Sampling có kiểm soát phân bổ** trong mạng lưới tiếp cận được của Solo Developer.
- **Điều kiện hợp lệ (`Inclusion Criteria`):** Người tham gia tự xác nhận tại `SQ-01` đồng thời 3 điều kiện: (1) đang sinh sống tại Việt Nam, (2) từ đủ `18` tuổi trở lên, và (3) tự nguyện đồng ý tham gia khảo sát.
- **Điều kiện loại trừ (`Exclusion Criteria`):** Người dưới `18` tuổi, không sinh sống tại Việt Nam hoặc không đồng ý tham gia → chuyển thẳng kết thúc biểu mẫu ngay sau `SQ-01` và **không** tính vào mẫu hợp lệ (`R06`).

### 5.2. Cơ cấu phân bổ mẫu mục tiêu (`n = 5–10`)

| Phân nhóm chính (`SQ-02a`) | Chỉ tiêu khuyến nghị | Mục đích |
|---|---|---|
| **`SEG-01`** Nhân viên văn phòng / hành chính | Tối thiểu **`2–4` người** | Đảm bảo đại diện Lead Primary Audience, tránh thiên lệch mẫu toàn sinh viên (`R03`, `AUD-RISK-06`) |
| **`SEG-02`** Sinh viên đại học / cao đẳng (`>= 18`) | Tối thiểu **`2–4` người** | Đảm bảo đại diện Co-primary Audience để đối chiếu chéo với `SEG-01` |
| **Người trưởng thành bối cảnh khác** *(lao động tự do/kinh doanh/công việc khác)* | **`0–2` người** *(tùy chọn)* | Ghi nhận góc nhìn bổ sung ngoài văn phòng/sinh viên mà không ép gán nhãn (`R04`) |

### 5.3. Quy tắc chống đếm trùng (`R01` từ `HM-BA-002`)

- Mỗi bản ghi hợp lệ được gắn **duy nhất 1 nhãn phân khúc chính** theo `SQ-02a` (dùng làm mẫu số phân tích phân nhóm `SEG-01` vs `SEG-02`, đảm bảo tổng số người theo nhóm chính luôn bằng đúng `n`).
- Các lựa chọn tại `SQ-02b` (tập luyện phong trào — `SEG-03`, quan tâm ăn uống lành mạnh — `SEG-04`, gặp bất tiện giao diện phức tạp — `SEG-05`) chỉ dùng làm **nhãn đặc điểm phụ (secondary attributes)** cho phân tích bổ trợ, **tuyệt đối không cộng trùng** vào tổng cỡ mẫu `n`.

---

## 6. Privacy, Consent & Medical Safety Protocol (`R06`)

### 6.1. Dữ liệu tuyệt đối KHÔNG thu thập

Khảo sát nghiêm cấm thu thập toàn bộ các hạng mục sau:
- **Thông tin nhận dạng cá nhân (PII):** Họ tên, địa chỉ email, số điện thoại, địa chỉ nhà/nơi làm việc/trường học, ngày tháng năm sinh chính xác, tài khoản mạng xã hội.
- **Thông tin sức khỏe & y tế nhạy cảm:** Cân nặng thật, chiều cao thật, chỉ số BMI thật, bệnh lý đang mắc, hồ sơ bệnh án, kết quả xét nghiệm, thuốc đang sử dụng, triệu chứng cá nhân, ảnh cá nhân hoặc ảnh sức khỏe.

### 6.2. Nguyên tắc minh bạch ẩn danh & giới hạn pháp lý (`R06`)

- **Không tuyên bố "ẩn danh tuyệt đối" hay "không có bất kỳ metadata nào":** Tài liệu và lời mở đầu biểu mẫu chỉ cam kết **nhóm dự án không chủ động thu thập thông tin nhận dạng cá nhân** (ghi nhận thực tế rằng nền tảng Google Forms vẫn có thể lưu dấu thời gian gửi `Timestamp` hoặc metadata kỹ thuật ở phía nhà cung cấp dịch vụ).
- **Không tuyên bố tuân thủ pháp lý:** Quy trình bảo vệ quyền riêng tư trong nghiên cứu khám phá này tuân thủ nguyên tắc tối thiểu hóa dữ liệu của [AGENTS.md](../../AGENTS.md) và [D06](../00-discovery/security-legal-research.md), nhưng **không** được diễn giải là đã hoàn tất đánh giá tuân thủ Luật Bảo vệ dữ liệu cá nhân `91/2025/QH15` (`Pending Legal Review`).

### 6.3. Quy trình làm sạch, lưu trữ và hủy dữ liệu thô (`R06`)

1. **Giới hạn quyền truy cập:** Chỉ Project Owner (và người được PO cho phép rõ ràng, nếu có) có quyền xem bảng phản hồi trên Google Forms. Tắt hoàn toàn tính năng chia sẻ bản tóm tắt phản hồi công khai.
2. **Xử lý phản hồi loại trừ (`SQ-01`):** Mọi bản ghi chọn phương án từ chối/không đủ điều kiện bị loại ngay khỏi tập phân tích và không tính vào `n` hợp lệ.
3. **Khử thông tin nhạy cảm trước khi phân tích:** PO tải file CSV về thư mục cục bộ **ngoài repository `HealthAI`**, đọc kiểm tra thủ công toàn bộ các ô văn bản mở (`SQ-03b`, `SQ-14`, `SQ-15`). Nếu người trả lời vô tình nhập tên riêng, cơ quan, số cân nặng thật hay tên bệnh/thuốc, PO xóa/thay thế bằng `[REDACTED]` **trước khi** chuyển dữ liệu tổng hợp cho AI Coding Agent (Antigravity) hoặc đưa vào `user-research-findings.md`.
4. **Cấm lưu dữ liệu thô trong GitHub:** Tuyệt đối không commit file CSV thô, ảnh chụp màn hình Google Forms có dấu thời gian cá nhân hoặc phản hồi chưa làm sạch lên repository.
5. **Thời hạn lưu trữ và hủy dữ liệu thô (`PO Approved`):** Lưu dữ liệu thô **tối đa `30` ngày** sau khi PO nghiệm thu nghiên cứu `HM-BA-003` và **xóa sớm hơn nếu không còn cần thiết**. Khi hết thời hạn hoặc khi không còn cần thiết, PO phải xóa vĩnh viễn toàn bộ dữ liệu thô khỏi **Google Forms, Google Sheets liên kết (nếu có), bản CSV cục bộ và mọi bản sao do PO kiểm soát**.

---

## 7. Google Forms Execution & Operational Checklist (`R06`)

Project Owner sử dụng checklist dưới đây trước khi mở link khảo sát (không dựng biểu mẫu trong Stage 1):

| # | Hạng mục cấu hình Google Forms | Thiết lập bắt buộc | Kiểm tra bởi PO |
|---|---|---|---|
| 1 | `Settings → Responses → Collect email addresses` | **`Do not collect` (OFF)** | `[ ]` |
| 2 | `Settings → Responses → Send responders a copy of their response` | **`OFF`** | `[ ]` |
| 3 | `Settings → Responses → Allow response editing` | **`OFF`** | `[ ]` |
| 4 | `Settings → Responses → Limit to 1 response` | **`OFF`** *(không yêu cầu đăng nhập Google)* | `[ ]` |
| 5 | `Settings → Presentation → View results summary` | **`OFF`** *(không công khai kết quả)* | `[ ]` |
| 6 | Kiểm tra loại trường toàn biểu mẫu | **`0` trường File upload**, **`0` trường PII/bệnh án** | `[ ]` |
| 7 | Rẽ nhánh `SQ-01` (`Go to section based on answer`) | Chọn phương án từ chối/không đủ điều kiện → **`Submit form`** | `[ ]` |
| 8 | Cảnh báo tại tất cả ô văn bản mở (`SQ-03b`, `SQ-14`, `SQ-15`) | Có ghi chú rõ *"Không nhập thông tin nhận dạng cá nhân hoặc thông tin bệnh lý/sức khỏe thật"* | `[ ]` |
| 9 | Hướng dẫn tránh mâu thuẫn trên các câu Checkbox (`SQ-02b`, `SQ-04`, `SQ-05`, `SQ-11`, `SQ-13c`) | Có dòng nhắc không tích đồng thời mục khẳng định với mục *"Không có / Không chắc chắn"* | `[ ]` |
| 10 | Kiểm soát quyền chia sẻ file Google Form & Sheet | Chỉ PO (và người được PO cấp quyền tường minh) có quyền truy cập | `[ ]` |
| 11 | Chạy thử Pilot (`1–2` người trưởng thành) | Đã đo thời gian thực tế, kiểm tra lưới `SQ-06` trên điện thoại & kiểm tra rẽ nhánh `SQ-01` | `[ ]` |
| 12 | Thời hạn lưu & hủy dữ liệu thô (`PO Approved`) | Lưu tối đa `30` ngày sau nghiệm thu (xóa sớm hơn nếu không cần thiết); xóa khỏi Google Forms, Google Sheets liên kết (nếu có), CSV cục bộ & mọi bản sao do PO kiểm soát | `[ ]` |

---

## 8. Data Analysis Plan & Evidence Classification Rules (`R01`, `R03`, `R04`)

### 8.1. Quy tắc làm sạch dữ liệu & xử lý mâu thuẫn

1. **Tách mẫu hợp lệ (`n`):** Chỉ giữ các bản ghi vượt `SQ-01`. Ghi rõ tổng số lượt mở/gửi, số lượt bị loại tại `SQ-01` và cỡ mẫu hợp lệ cuối cùng `n`.
2. **Xử lý mâu thuẫn chọn đồng thời trên Checkboxes (`R04`):** Vì Google Forms không hỗ trợ khóa loại trừ tự động giữa lựa chọn khẳng định và lựa chọn *"Không có / Không chắc chắn"*, nếu một bản ghi tích đồng thời hai nhóm mâu thuẫn tại `SQ-02b`, `SQ-04`, `SQ-05`, `SQ-11` hoặc `SQ-13c`, bản ghi đó được gắn cờ **`Conflict / Ambiguous`** cho riêng câu hỏi đó, **không tự suy đoán ý định người trả lời**, loại khỏi mẫu số hợp lệ có liên quan (`n_rel`) của câu tương ứng và ghi rõ số ca xung đột trong báo cáo.
3. **Xử lý dữ liệu không trải nghiệm tại `SQ-06` (`R01`):**
   - Thang điểm khó khăn chỉ gồm 4 mức đã trải nghiệm (`1 = Không gặp khó khăn`, `2 = Ít`, `3 = Khá nhiều`, `4 = Rất nhiều`).
   - Ba lựa chọn **`Chưa từng thử / Chưa có trải nghiệm`**, **`Không quan tâm`** và **`Không chắc chắn`** được báo cáo tách biệt bằng số lượng tuyệt đối trên từng hàng và **TUYỆT ĐỐI KHÔNG quy đổi thành điểm `0`**, không đưa vào mẫu số tính tỷ lệ gặp khó khăn `n_exp`.

### 8.2. Phương pháp tổng hợp định lượng mô tả & định tính

- **Trình bày mẫu số tường minh cho mọi câu hỏi (`R03`):** Luôn báo cáo song song **tần suất tuyệt đối và tỷ lệ trên mẫu số thực tế có liên quan `n_rel`** (ví dụ: `5/7 [71%]`, kèm ghi chú `1 bỏ qua, 1 không chắc chắn`).
- **Phân tích định tính (Thematic Coding):** Mã hóa và gom nhóm chủ đề từ các ô mở (`SQ-03b`, `SQ-14`, `SQ-15`); lập bảng tần suất món ăn Việt lặp lại (`OQ-04`) để tham khảo cho tập `20` món khởi tạo `F04`.
- **So sánh chéo `SEG-01` vs `SEG-02`:** Đối chiếu theo nhãn chính `SQ-02a` trên các chiều: nguồn bữa ăn (`SQ-03a`), nỗi đau nổi bật (`SQ-06`), ngưỡng thời gian (`SQ-07`), phản ứng xác nhận khẩu phần (`SQ-09`), phản ứng quota/fallback (`SQ-10b`, `SQ-10c`, `SQ-12b`), phản ứng Web-first (`SQ-13a`) và quan ngại riêng tư (`SQ-13b`). Ghi chú đặc điểm phụ `SQ-02b` cho nhóm có yếu tố `SEG-03`/`SEG-04`/`SEG-05` nếu xuất hiện, không đếm trùng.

### 8.3. Quy tắc phân loại bằng chứng cho Giả thuyết (`R03`)

Áp dụng cho `AUD-HYP-01..07`, `HYP-01..06` và `ASM-01..03` *(lưu ý: các ngưỡng dưới đây chỉ phục vụ định hướng **nghiên cứu khám phá cỡ mẫu nhỏ**, **không** có ý nghĩa kiểm định thống kê)*:

| Trạng thái phân loại | Điều kiện phân loại bắt buộc (`R03`) |
|---|---|
| **`Preliminary Support`** | Ít nhất **`60%`** phản hồi hợp lệ có liên quan (`n_rel`) **VÀ** tối thiểu **`3` người** thể hiện tín hiệu thuận chiều, **VÀ** không có tín hiệu phản bác mạnh chưa được giải thích trong câu hỏi bổ trợ/câu hỏi mở. |
| **`Not Supported`** | Ít nhất **`60%`** phản hồi hợp lệ có liên quan (`n_rel`) **VÀ** tối thiểu **`3` người** thể hiện tín hiệu ngược chiều rõ ràng. *(Tuyệt đối **không** dùng quy tắc `< 30%` ủng hộ để tự động kết luận `Not Supported`.)* |
| **`Inconclusive`** | Áp dụng khi xảy ra bất kỳ điều kiện nào: (1) không đủ dữ liệu (`n_rel < 3` hoặc quá ít người thuộc phân khúc liên quan), (2) không có câu hỏi đo trực tiếp, (3) kết quả pha trộn không đạt ngưỡng `60%`, (4) nhiều phản hồi `Không chắc chắn` / `Chưa từng thử`, hoặc (5) có khác biệt đáng kể về chiều hướng giữa `SEG-01` và `SEG-02`. |

### 8.4. Quy tắc phân loại Pain Points theo `SM-01` (`R03`)

Giữ nguyên 3 nhãn của chỉ số `SM-01` tại [problem-statement.md](./problem-statement.md) cho từng nỗi đau `PP-01..PP-07`:
- **`Preliminary Support`:** Ít nhất `60%` người có trải nghiệm/đánh giá (`n_exp`) và tối thiểu `3` người chọn mức `3 (Khá nhiều)` hoặc `4 (Rất nhiều)` tại hàng tương ứng của `SQ-06` (có sự nhất quán với câu hỏi bổ trợ).
- **`Not Supported`:** Ít nhất `60%` người có trải nghiệm (`n_exp`) và tối thiểu `3` người chọn `1 (Không gặp khó khăn)` hoặc `2 (Ít)` mà không có phản ánh trở ngại mạnh ở câu bổ trợ/câu mở.
- **`Mixed`:** Phản hồi phân tán giữa mức khó cao và thấp, hoặc có khác biệt rõ giữa `SEG-01` và `SEG-02`.
- **`Mixed — Insufficient Evidence`:** Dùng thay cho phỏng đoán khi `n_exp < 3` hoặc phần lớn người tham gia chọn `Chưa từng thử` / `Không quan tâm` / `Không chắc chắn` (`R03`).

### 8.5. Quy tắc chuyển hóa kết quả sang quyết định nghiệp vụ

- Kết quả phân tích làm đầu vào đề xuất cho `HM-BA-004` (User Personas), `HM-BA-006` (Business Processes), `HM-BA-008` (Business Rules) và `HM-BA-009` (BRD).
- **Không tự động thay đổi phạm vi MVP (`F01–F09`), quota AI hay ngân sách `500.000 VNĐ/tháng` dựa trên khảo sát.** Mọi điều chỉnh nghiệp vụ (nếu có) đều phải trình PO phê duyệt riêng.

---

## 9. Traceability Matrix (Plan-level) (`R07`)

### 9.1. Tổng quan độ phủ kiểm chứng theo nhóm ID nguồn

| Nhóm ID nguồn | Phạm vi kiểm chứng tại `HM-BA-003` | Phân loại độ phủ (`R07`) | Ghi chú |
|---|---|---|---|
| `PP-01..PP-07` (`HM-BA-001`) | 7/7 hàng độc lập tại `SQ-06` + câu bổ trợ `SQ-05`, `SQ-07`, `SQ-08`, `SQ-13` | `Direct Evidence` | Đáp ứng `SM-01` và `OQ-03` ở mức khám phá |
| `RC-01..RC-06` (`HM-BA-001`) | Chỉ thu nhận tín hiệu bối cảnh tự báo cáo (`SQ-05`, `SQ-08`, `SQ-15`) | `Indirect Evidence` / `Not Measured` | Không xác nhận quan hệ nhân – quả từ khảo sát mẫu nhỏ |
| `BO-01..BO-06` (`HM-BA-001`) | Trực tiếp phục vụ `BO-01`; cung cấp đầu vào gián tiếp cho `BO-02..BO-04`; `BO-05`, `BO-06` ngoài phạm vi khảo sát | `Direct` (`BO-01`) / `Indirect` (`BO-02..04`) / `Not Measured` (`BO-05..06`) | `BO-05` đo tại `POC-AI-04`; `BO-06` xác minh tại `HM-ARCH-003` |
| `SEG-01`, `SEG-02` (`HM-BA-002`) | Phân bổ bắt buộc `2–4` người mỗi nhóm qua `SQ-02a` | `Direct Evidence` | So sánh chéo kiểm tra điều kiện giữ/đổi Lead Primary (`R03`) |
| `SEG-03`, `SEG-04`, `SEG-05` (`HM-BA-002`) | Ghi nhận đặc điểm phụ qua `SQ-02b` + người trưởng thành bối cảnh khác tại `SQ-02a` | `Indirect Evidence` + `Evidence Gap` | Mẫu `5–10` người không đảm bảo đủ cỡ mẫu riêng cho các nhóm Secondary/Future |
| `RQ-01..RQ-10` (`HM-BA-002`) | Ánh xạ trực tiếp sang `SQ-02..SQ-15` *(xem ma trận chi tiết tại [user-survey-questionnaire.md](./user-survey-questionnaire.md))* | `Direct Evidence` | Đủ 10/10 câu hỏi nghiên cứu bàn giao |
| `AUD-HYP-01..AUD-HYP-07` (`HM-BA-002`) | Ánh xạ chi tiết trong Mục 3.2 và [user-survey-questionnaire.md](./user-survey-questionnaire.md) | `Direct` (`01..03`, `05`, `06`) / `Partial + Evidence Gap` (`04`, `07`) | Mọi giả thuyết thiếu dữ liệu giữ trạng thái `Inconclusive` |
| `F01–F09` (`D07`) | Chỉ ánh xạ đúng câu hỏi đo trực tiếp (`F03–F09` ở mức nhu cầu/khái niệm; `F01`, `F02` không đo kỹ thuật trực tiếp) | `Direct` (nhu cầu khái niệm `F03–F09`) / `Not Measured` (`F01`, `F02` kỹ thuật, độ chính xác/an toàn AI) | **Không** tuyên bố khảo sát đã kiểm chứng toàn bộ `F01–F09` (`R05`, `R07`) |

### 9.2. Khung truy vết Research Finding → Business Decision *(áp dụng ở Giai đoạn 2)*

| Mã Finding | Tóm tắt bằng chứng thực tế (`x/n_rel`) | ID liên quan (`PP`, `AUD-HYP`, `SEG`, `Fxx`) | Phân loại (`Preliminary Support` / `Not Supported` / `Inconclusive`) | Đề xuất quyết định nghiệp vụ *(chờ PO duyệt)* | Task tiếp nhận |
|---|---|---|---|---|---|
| `RFND-xx` *(Điền tại Stage 2)* | Tần suất tuyệt đối + tỷ lệ + tổng hợp ẩn danh | Bảo toàn ID gốc | Theo quy tắc Mục 8.3 & 8.4 | Không tự đổi phạm vi `F01–F09` | `HM-BA-004`, `HM-BA-006`, `HM-BA-008`, `HM-BA-009` |

---

## 10. Risks, Limitations & Two-Stage Acceptance Criteria

### 10.1. Rủi ro & giới hạn chính

| Rủi ro / Giới hạn | Mức độ | Biện pháp kiểm soát trong kế hoạch |
|---|---|---|
| **Cỡ mẫu khám phá nhỏ (`5–10` người) & chọn mẫu thuận tiện** | Cao | Tuyên bố rõ không đại diện dân số VN và không xác nhận nhu cầu thị trường; cân bằng `SEG-01` & `SEG-02`. |
| **Sai lệch giữa ý định tự báo cáo và hành vi thật** | Cao | Ghi nhận là `Evidence Gap`; hỏi hành vi hiện tại trước ý tưởng; kiểm chứng hành vi thực ở `HM-UI-001` và `G2 Beta`. |
| **Thiên lệch đồng thuận xã hội khi khảo sát người quen** | Trung bình | Không chủ động thu định danh, lời mở đầu trung lập, cân bằng sắc thái lựa chọn tích cực/tiêu cực và có câu hỏi mở `SQ-15` về lý do không sử dụng. |
| **Độ dài `22` trường & lưới `7×7` (`SQ-06`) có thể tăng thời gian trên điện thoại** | Trung bình | Kiểm tra thời gian và khả năng thao tác trên điện thoại trong bước pilot `1–2` người (`R02`) trước khi phát hành chính thức. |
| **Người trả lời vô tình nhập PII hoặc thông tin bệnh lý vào ô mở** | Cao | Cảnh báo rõ tại cả 3 ô mở (`SQ-03b`, `SQ-14`, `SQ-15`); PO rà soát và xóa sạch trước khi gửi AI Agent hoặc lưu tài liệu; không lưu dữ liệu thô trong repo (`R06`). |
| **Rủi ro chọn đồng thời lựa chọn mâu thuẫn trên Checkboxes** | Trung bình | Ghi hướng dẫn rõ ngay tại câu hỏi và áp dụng quy tắc gắn cờ `Conflict / Ambiguous` khi làm sạch (`R04`). |

### 10.2. Acceptance Criteria theo 2 giai đoạn (`AC-S1` vs `AC-S2`)

#### Giai đoạn 1 — `Survey Preparation` *(Phạm vi nghiệm thu hiện tại)*

| Mã AC | Tiêu chí kiểm chứng | Trạng thái hiện tại |
|---|---|---|
| **`AC-S1-01`** | Phương pháp nghiên cứu khám phá, mẫu `5–10` người, cân bằng `SEG-01`/`SEG-02`, pilot `1–2` người, quy tắc không đếm trùng và phương pháp phân tích (`R03`) được định nghĩa đầy đủ trong `user-research-plan.md`. | **`PO Accepted`** |
| **`AC-S1-02`** | `user-survey-questionnaire.md` có đủ 5 nhóm A–E, `15` nhóm câu hỏi `SQ-01..SQ-15`, thống kê chính xác số trường thực tế (`R02`), đo độc lập 7 `PP` (`R01`), trung lập không dẫn dắt (`R04`), tách riêng quota ảnh/chat và lỗi AI (`R05`). | **`PO Accepted`** |
| **`AC-S1-03`** | Đầy đủ ma trận truy vết `SQ → RQ / PP / AUD-HYP / MVP Feature` và khung `Finding → Business Decision`, phân biệt rõ `Direct / Indirect / Not Measured / Evidence Gap`, không sai lệch ID nguồn (`R07`). | **`PO Accepted`** |
| **`AC-S1-04`** | Đầy đủ điều kiện `>= 18` & đồng ý có nhánh thoát tại `SQ-01`, không chủ động thu thập PII, không tuyên bố ẩn danh tuyệt đối/tuân thủ pháp lý, có checklist Google Forms và chính sách lưu dữ liệu thô tối đa `30` ngày đã được PO phê duyệt (`R06`). | **`PO Accepted`** |
| **`AC-S1-05`** | Không thu cân nặng/chiều cao thật, bệnh lý, bệnh án, thuốc hay ảnh sức khỏe; có cảnh báo tại mọi ô mở; bảo toàn ranh giới không chẩn đoán/kê đơn và hướng dẫn `115`. | **`PO Accepted`** |
| **`AC-S1-06`** | Giữ nguyên phạm vi `F01–F09`, không tạo `findings` hay dữ liệu giả, không sửa file cũ/doc drift, chỉ tạo đúng 2 file được duyệt và đã được PO nghiệm thu Stage 1 trước khi pilot/phát hành Google Forms. | **`PO Accepted`** |

#### Giai đoạn 2 — `Research Execution & Findings` *(Chưa thực hiện — `Pending`)*

| Mã AC | Tiêu chí kiểm chứng | Trạng thái hiện tại |
|---|---|---|
| **`AC-S2-01`** | PO thu thập `5–10` phản hồi thực tế hợp lệ (`>= 18`), có cả `SEG-01` & `SEG-02`, đã loại bỏ hoàn toàn PII/dữ liệu nhạy cảm trước khi tổng hợp. | **`Pending`** |
| **`AC-S2-02`** | `user-research-findings.md` phản ánh `100%` dữ liệu thực tế do PO cung cấp — tuyệt đối `0` dữ liệu giả, `0` người dùng giả, `0` biểu đồ giả. | **`Pending`** |
| **`AC-S2-03`** | Báo cáo đủ mẫu số thực tế `n_rel`, phản hồi thiếu/không chắc chắn/xung đột, phân tích định tính, so sánh `SEG-01` vs `SEG-02`, xếp hạng `PP-01..07` theo `SM-01` và phân loại giả thuyết theo `R03`. | **`Pending`** |
| **`AC-S2-04`** | Nêu rõ giới hạn mẫu nhỏ, không khẳng định xác nhận thị trường hay nguyên nhân gốc, không tự động thay đổi phạm vi MVP `F01–F09`. | **`Pending`** |
| **`AC-S2-05`** | PO nghiệm thu toàn bộ 3 tài liệu của `HM-BA-003` trước khi chuyển sang `HM-BA-004`. | **`Pending`** |
