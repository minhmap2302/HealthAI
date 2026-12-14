# HealthMate AI Vietnam — User Personas (Lean)

## 1. Document Control

| Thuộc tính | Giá trị |
|---|---|
| **Task ID** | `HM-BA-004` — User Personas |
| **Phiên bản / Ngày** | `1.0` · `14/12/2026` |
| **Trạng thái** | `Accepted — Product Owner Approved` |
| **Project Owner / Approved by** | Nguyễn Tiến Minh |
| **Ngày nghiệm thu (Acceptance Date)** | `14/12/2026` *(Final Human Acceptance — phê duyệt toàn bộ 6 nội dung Product Owner Acceptance Checklist, `PER-01..PER-04`, `BA004-AC01..08`, 5 User Scenarios, 9 UI/UX Flows và các giới hạn nghiên cứu)* |
| **Tích hợp Git & Trello** | `Git Integration: Pending Merge` · `Trello Synchronization: Pending` |
| **Phạm vi (Scope)** | **V1 Web MVP — Chỉ người trưởng thành tại Việt Nam (`>= 18` tuổi)**, `F01–F09` & Cross-cutting *(tầm nhìn dài hạn đa độ tuổi thuộc [HM-CR-001](../05-project-management/change-requests/HM-CR-001-all-age-strategy.md), chưa áp dụng cho V1)* |
| **Dependencies** | `HM-BA-001` (`PR #3`), `HM-BA-002` (`PR #4`), `HM-BA-003` (`PR #5`), `HM-CR-001` (`PR #6` merged tại `567a884`) |
| **Tài liệu nguồn (Source of Truth)** | [AGENTS.md](../../AGENTS.md), [problem-statement.md](./problem-statement.md), [target-audience.md](./target-audience.md), [user-research-findings.md](./user-research-findings.md), [user-research-plan.md](./user-research-plan.md), [user-survey-questionnaire.md](./user-survey-questionnaire.md), [project-roadmap.md](../05-project-management/project-roadmap.md), [trello-management.md](../05-project-management/trello-management.md), [HM-CR-001-all-age-strategy.md](../05-project-management/change-requests/HM-CR-001-all-age-strategy.md) |

---

## 2. Research Basis and Limitations

- **Cơ sở dữ liệu đầu vào:** Tổng hợp từ phân khúc đã phê duyệt tại [target-audience.md](./target-audience.md) (`SEG-01..SEG-05`) và kết quả nghiên cứu khám phá đã PO nghiệm thu tại [user-research-findings.md](./user-research-findings.md) (`22` phản hồi khảo sát chính thức của người trưởng thành `>= 18` tuổi tại Việt Nam; `0` phản hồi bị loại ở cấp respondent; loại trừ xung đột cấp câu hỏi tại `SQ-05` `n_clean=19` và `SQ-11` `n_clean=20`).
- **Bản chất của Personas:** `PER-01..PER-04` là **công cụ thiết kế tổng hợp (synthetic design archetypes)** phục vụ trực tiếp thiết kế yêu cầu (`HM-REQ-002`) và UI/UX (`HM-UI-001`), **không** đại diện cho bất kỳ người tham gia khảo sát cụ thể nào và không bịa đặt tiểu sử y tế, chẩn đoán, thu nhập hay trích dẫn cá nhân.
- **Giới hạn nghiên cứu bắt buộc giữ nguyên:**
  - **Pilot Testing: `NOT RUN`** (`Controlled Exception: PO Approved` tại `OD-04`, `14/12/2026`); không có dữ liệu đo thời lượng hoàn thành khảo sát thực tế.
  - **Mẫu khám phá phi xác suất (`n = 22`):** Không đại diện thống kê dân số Việt Nam, không chứng minh product-market fit, độ chính xác AI, công thức y sinh hay tuân thủ pháp lý; kết quả `18+` không kiểm chứng nhu cầu của nhóm `< 18` hay người giám hộ.
  - **Mất cân bằng phân khúc & hành vi tự báo cáo:** `SEG-01` (`14/22 = 63.6%`) áp đảo `SEG-02` (`3/22 = 13.6%`) và `SEG-05` (`1/22 = 4.5%`); `0/22` sử dụng ứng dụng/sổ ghi chép calo trong 6 tháng gần đây (`SQ-04`); `9/22` (`40.9%`) straight-lining tại `SQ-06`; mọi phản ứng tính năng là ý định tự khai, chưa kiểm chứng trên giao diện thực tế.
- **Quy ước phân loại bằng chứng trong tài liệu (trả lời `OQ-06` & tuân thủ `HM-BA-003` Mục 20):**
  - `[EV-SEG1]` Bằng chứng riêng `SEG-01` (`n = 14`) · `[EV-SEG2]` Mô tả sơ bộ `SEG-02` (`n = 3`, **không suy diễn xu hướng**) · `[EV-OVL]` Bằng chứng đặc điểm phụ chồng lấn `SQ-02b` (`SEG-03 n=8`, `SEG-04 n=11`, không đếm trùng) · `[EV-ALL]` Bằng chứng toàn mẫu (`n = 22`, không gán riêng cho 1 phân khúc).
  - `[HYP]` Giả thuyết chưa kiểm chứng (`Unvalidated Hypothesis`) · `[ASM]` Giả định thiết kế (`Design Assumption`) · `[UNK]` Chưa có dữ liệu (`Unknown / Unvalidated`) · `[DEC]` Quyết định dự án đã duyệt.

---

## 3. Persona Selection

Bảo toàn nguyên vẹn phân khúc, tên chuẩn và thứ tự ưu tiên tạm thời từ [target-audience.md](./target-audience.md) (`R01` chồng lấn không đếm trùng; `R02` tránh định kiến tuổi/nghề):

| Persona ID | Phân khúc nguồn (`HM-BA-002`) | Phân tầng MVP | Cỡ mẫu `HM-BA-003` | Mức chi tiết & Vai trò thiết kế |
|---|---|---|---|---|
| **`PER-01`** | `SEG-01` — Nhân viên văn phòng (`Office Workers`) | **Primary — Lead** | `14/22` (`SQ-02a`) | **Chi tiết** — Dẫn dắt thiết kế luồng cốt lõi (Mobile/Desktop Web, cơm nhà + món Việt, xác nhận nhanh, fallback). |
| **`PER-02`** | `SEG-02` — Sinh viên đại học từ 18 tuổi trở lên (`University Students >= 18`) | **Primary — Co-primary** | `3/22` (`SQ-02a`) | **Chi tiết (gắn nhãn giới hạn mạnh)** — Bảo đảm giá trị Web miễn phí, dễ bắt đầu; không suy diễn từ `n=3`. |
| **`PER-03`** | `SEG-03` — Người tập luyện thể thao phong trào (`Recreational Fitness Enthusiasts`) | **Secondary** *(chồng lấn)* | `8/22` (`SQ-02b`) | **Gọn** — Tối ưu `F03`, minh bạch nguồn & chỉnh gram trong giới hạn `F01–F09` (không phình phạm vi V2/V3). |
| **`PER-04`** | `SEG-04` — Người trưởng thành quan tâm dinh dưỡng hằng ngày & thói quen sống khỏe (`Adults Interested in Everyday Nutrition & Healthy Habits`) | **Secondary** *(chồng lấn)* | `11/22` (`SQ-02b`) | **Gọn** — Tối ưu tiếng Việt dễ hiểu, cơm gia đình, giải thích `F03`/`null` và ranh giới an toàn `F09`. |
| *(Không tạo V1 Persona)* | `SEG-05` — Người trưởng thành cần hỗ trợ tiếp cận số bổ sung (`Adults Requiring Additional Digital Accessibility Support`) | **Future Audience** | `1/22` (`SQ-02b`) | **Ngoài persona V1** — Chỉ `1/22` mẫu; giữ **Baseline Accessibility bắt buộc (`R05`)** cho toàn bộ Web MVP. |

---

## 4. Persona Profiles

### 4.1. `PER-01` — Nhân viên văn phòng ăn cơm nhà & bữa Việt phổ thông *(Primary — Lead · `SEG-01`)*

- **Persona ID & Phân khúc:** `PER-01` · `SEG-01` — Nhân viên văn phòng (`Office Workers`, Lead Primary).
- **Hình mẫu tổng hợp (Archetype):** *Minh Anh (hình mẫu tổng hợp — không phải người tham gia thực)* — Nhân viên văn phòng trưởng thành (`>= 18`), muốn hiểu khẩu phần bữa ăn hằng ngày nhưng không muốn tốn nhiều công nhập liệu.
- **Bối cảnh & lối sống:** `9/14` (`64.3%`) `SEG-01` ăn chủ yếu tự nấu tại nhà / cơm gia đình, còn lại kết hợp ăn quán/đặt đồ (`2/14` ăn quán, `1/14` đặt đồ, `1/14` kết hợp, `1/14` thất thường) `[EV-SEG1: SQ-03a]`. Mức độ vận động và lịch làm việc đa dạng, không mặc định ít vận động `[HYP: R02]`.
- **Mục tiêu chính:** Kiểm soát cân nặng lành mạnh, biết nhanh mức năng lượng/chỉ số `F03` và hiểu bữa cơm Việt hằng ngày gồm bao nhiêu năng lượng với nguồn rõ ràng `[HYP: HM-BA-002]` `[EV-ALL: SQ-11 F03 10/20, SQ-14 quản lý cân nặng 2/9 & cải thiện ăn uống 2/9]`.
- **Pain Points liên quan:** `PP-03` dẫn đầu tương đối trong `SEG-01` ở mức khó cao (`3/13 = 23.1%`, `n_exp=13`) `[EV-SEG1: SQ-06]`; ở toàn mẫu, món Việt đa thành phần (`PP-01`: `8/19 = 42.1%` tại `SQ-05`), ước lượng khẩu phần (`PP-02`), minh bạch AI (`PP-04`) và ngại tốn thời gian/phiền (`PP-05`: `4/13` `SQ-15`) là các tín hiệu nổi bật `[EV-ALL: RF-04, RF-05]`.
- **Hành vi hiện tại & thay thế:** Ở toàn mẫu `n=22`, `0/22` dùng app/web hoặc sổ ghi chép trong 6 tháng gần đây (`9/22` không theo dõi, `9/22` ước lượng cảm tính trong đầu) `[EV-ALL: SQ-04]`; thói quen theo dõi riêng của `SEG-01` trước 6 tháng chưa có dữ liệu `[UNK]`.
- **Jobs to Be Done (JTBD):** *"Khi ăn cơm nhà nhiều món hoặc bữa trưa văn phòng, tôi muốn ghi nhận hoặc tra nhanh năng lượng trong chưa đầy 1 phút bằng đơn vị quen thuộc (bát/tô/đĩa) và chỉnh lại ngay trước khi lưu, để theo dõi sức khỏe đều đặn mà không thấy phiền hay nghi ngờ con số."* `[ASM]` `[EV-ALL: SQ-07 8/14 kỳ vọng <=1 phút]`
- **Giả định sử dụng công nghệ:** Dùng cả điện thoại và máy tính trình duyệt `[HYP: HM-BA-002]`. Đáng chú ý, phản ứng với **Web-first chia đôi chính xác `7/14` (`50.0%`) chấp nhận vs `7/14` (`50.0%`) bất tiện/không dùng** (gồm `4/14` tuyên bố không dùng nếu thiếu app) `[EV-SEG1: SQ-13a]`.
- **Rào cản tiếp nhận:** (1) Ma sát khi phải dùng trình duyệt di động thay vì app (`7/14`) `[EV-SEG1: SQ-13a]`; (2) Bỏ bữa/ngừng dùng nếu AI lỗi mà nhập tay chậm (`11/22` toàn mẫu, `11/17` `L3`) `[EV-ALL: SQ-10c]`; (3) Tốn thời gian/phiền (`4/13` `SQ-15`) `[EV-ALL]`; dù `11/14` (`78.6%`) `SEG-01` chọn chấp nhận `SQ-09` `[EV-SEG1]`, ở toàn mẫu có `8/22` (`36.4%`) đi kèm điều kiện thao tác kiểm tra phải nhanh gọn `[EV-ALL: SQ-09]`.
- **Lo ngại tin cậy & quyền riêng tư:** `8/14` (`57.1%`) `SEG-01` tăng tin tưởng khi hiển thị nguồn dữ liệu `[EV-SEG1: SQ-10a]`; ở toàn mẫu, `19/22` (`86.4%`) chọn 1 cơ chế bảo vệ dữ liệu (xem/xuất/xóa `9/22`, không lưu ảnh gốc `6/22`, hỏi đồng ý riêng `4/22`), dù `3/22` giảm tin tưởng nếu báo thiếu dữ liệu không giải thích rõ `[EV-ALL: SQ-10a, SQ-13c]`.
- **Nhu cầu tiếp cận & khả năng sử dụng:** Mobile Web responsive mượt cho thao tác 1 tay, tiếng Việt tự nhiên, nhóm chọn nhanh "cơm nhà" (cơm + món mặn + rau), nút chỉnh khẩu phần lớn, giải thích tích cực khi dữ liệu là `null` `[ASM]` `[DEC: R05]`.
- **Chức năng V1 liên quan:** Cốt lõi `F01–F08` + Cross-cutting; quan tâm `F09` (`9/14 = 64.3%`) nhưng chịu ràng buộc triển khai sau `F01–F08` và AI Safety Gate `[EV-SEG1: SQ-12a]` `[DEC]`.
- **Tham chiếu bằng chứng:** `HM-BA-002` Mục 6.1 & 9; `HM-BA-003` Mục 8.1, 9.1, 12.2, 13.1, 14.1, 20.1 (`RF-01..RF-11`).
- **Giả định chưa kiểm chứng & điểm chưa rõ:** Áp lực thời gian cụ thể vào giờ ăn trưa `[HYP]`; lý do chia đôi `7/14` vs `7/14` về Web-first `[UNK]`; khả năng chi trả thực tế `[UNK]`; hành vi giữ chân dài hạn sau 2 tuần `[UNK]`.

---

### 4.2. `PER-02` — Sinh viên đại học (`>= 18`) tìm công cụ theo dõi món Việt miễn phí *(Primary — Co-primary · `SEG-02`)*

> **Cảnh báo bằng chứng bắt buộc (`HM-BA-003` Mục 20.2):** Nhóm `SEG-02` chỉ có **`n = 3`** trong khảo sát (`3/22 = 13.6%`). Mọi số liệu riêng `SEG-02` bên dưới **chỉ mang tính mô tả sơ bộ**, tuyệt đối **không** suy diễn xu hướng hay so sánh thống kê với `SEG-01`; phần lớn đặc tính của `PER-02` vẫn là `[HYP]` chờ kiểm chứng thêm ở `HM-UI-001` và `G2 Beta`.

- **Persona ID & Phân khúc:** `PER-02` · `SEG-02` — Sinh viên đại học từ 18 tuổi trở lên (`University Students >= 18`, Co-primary).
- **Hình mẫu tổng hợp (Archetype):** *Quốc Bảo (hình mẫu tổng hợp — không phải người tham gia thực)* — Sinh viên trưởng thành (`>= 18`), lịch ăn uống linh hoạt, muốn dùng ngay một công cụ Web miễn phí, dễ hiểu mà không bị chặn phí.
- **Bối cảnh & lối sống:** Trong `3` phản hồi `SEG-02`, nguồn bữa ăn phân tán (`1/3` tự nấu/cơm nhà, `1/3` đặt đồ ăn, `1/3` thất thường) `[EV-SEG2: SQ-03a]`. Giả thuyết thường gặp cơm bình dân, bánh mì, phở, bún, xôi hoặc tự nấu đơn giản với giờ ăn theo ca học `[HYP: HM-BA-002]`.
- **Mục tiêu chính:** Hiểu khẩu phần ăn hằng ngày, kiểm tra BMI/BMR/TDEE có giải thích rõ (`F03`), xây dựng thói quen ăn uống lành mạnh mà không phải trả phí thuê bao `[HYP: HM-BA-002]`.
- **Pain Points liên quan:** `2/2` người có trải nghiệm trong `SEG-02` (`n_exp=2`) chọn khó cao ở `PP-01` và `PP-02` `[EV-SEG2: SQ-06 — n quá nhỏ, chỉ mô tả]`; giả thuyết nhạy cảm với dữ liệu phân mảnh trên mạng (`PP-03`), rào cản paywall/bản địa hóa (`PP-06`) và dễ bỏ ngang (`PP-05`) `[HYP: HM-BA-002]`.
- **Hành vi hiện tại & thay thế:** Giả thuyết tiếp cận thông tin dinh dưỡng rời rạc trên mạng xã hội/tìm kiếm hoặc ước lượng cảm tính `[HYP]` `[EV-ALL: SQ-04 0/22 dùng app 6 tháng gần đây]`.
- **Jobs to Be Done (JTBD):** *"Khi muốn bắt đầu để ý cân nặng và bữa ăn Việt hằng ngày mà không muốn tốn phí hay cài app nặng, tôi muốn mở Web tính nhanh chỉ số cơ bản và tra cứu/ghi bữa ăn rõ nguồn, để biết mình đang ăn hợp lý chưa."* `[ASM]` `[HYP]`
- **Giả định sử dụng công nghệ:** Trong `n=3`, Web-first ghi nhận `1/3` chấp nhận, `1/3` bất tiện/không dùng, `1/3` không chắc chắn `[EV-SEG2: SQ-13a]`; không mặc định mọi sinh viên có kỹ năng số cao hoặc thiết bị mạnh `[HYP: R02]`.
- **Rào cản tiếp nhận:** Giả thuyết nhạy cảm với paywall/đăng ký rườm rà (`PP-06`), nhập liệu dài dòng vào mùa thi/làm thêm (`PP-05`), hoặc kỳ vọng gợi ý thực đơn theo ngân sách VNĐ (`USP03` — thuộc V2, ngoài MVP) `[HYP: HM-BA-002]`.
- **Lo ngại tin cậy & quyền riêng tư:** Cần minh bạch không thu thông tin thừa (`CCCD`, địa chỉ), không lưu ảnh gốc mặc định, quyền xuất/xóa dữ liệu `[DEC: SEC01–SEC11]` `[EV-ALL: SQ-13c 19/22]`; cần cảnh báo chặt chống giảm cân cực đoan/rối loạn ăn uống và bắt buộc xác nhận `>= 18` tuổi `[DEC: HM-BA-002 Mục 6.2]`.
- **Nhu cầu tiếp cận & khả năng sử dụng:** Web nhẹ chạy tốt trên điện thoại phổ thông/mạng cơ bản, onboarding cực ngắn, ngôn ngữ gần gũi, hiển thị giá trị ngay (tính `F03` + tra nhanh `F04`) `[ASM]` `[DEC: R05]`.
- **Chức năng V1 liên quan:** Cốt lõi `F01–F06`, `F08` + Cross-cutting; `F07` hỗ trợ–cốt lõi; trong `n=3`, `1/3` chọn chấp nhận `SQ-09` (`F05`) và `1/3` quan tâm `F09` `[EV-SEG2 — chỉ mô tả]` `[HYP]`.
- **Tham chiếu bằng chứng:** `HM-BA-002` Mục 6.2 & 9; `HM-BA-003` Mục 8.1, 9.1, 10.2, 13.1, 20.2.
- **Giả định chưa kiểm chứng & điểm chưa rõ:** Khác biệt thực tế về ngân sách, trình độ số, mức chấp nhận AI (`F05`/`F09`) và Web-first của `SEG-02` `[UNK — do n=3]`; điều kiện cân nhắc đổi `Lead Primary` chưa đánh giá được `[UNK]`.

---

### 4.3. `PER-03` — Người trưởng thành tập luyện phong trào chú trọng chỉ số & khẩu phần *(Secondary · `SEG-03` chồng lấn)*

- **Persona ID, Phân khúc & Archetype:** `PER-03` · `SEG-03` — Người tập luyện thể thao phong trào (`Recreational Fitness Enthusiasts`, đặc điểm phụ chồng lấn `SQ-02b`, `n = 8/22`, không đếm trùng `R01`) · *Hình mẫu tổng hợp: Tuấn Kiệt (synthetic archetype)*.
- **Bối cảnh & Mục tiêu:** Kết hợp tự chuẩn bị món giàu đạm (thịt, cá, gà, trứng, rau, cơm) với bữa quán; mục tiêu kiểm soát kcal & protein/carb/fat (macros) gắn với tập luyện phong trào `[HYP: HM-BA-002]`.
- **Pain Points & Hành vi hiện tại:** Tập trung ở `PP-02` (khẩu phần/sống–chín), `PP-03` (nguồn dữ liệu) và `PP-04` (minh bạch AI) `[HYP]`; chưa có người dùng app/sổ trong 6 tháng qua ở toàn mẫu (`0/22` `SQ-04`, hành vi riêng nhóm chưa tách `[UNK]`); trong nhóm `SQ-02b` này, **`6/7` (`85.7%`, `n_clean=7`) chọn `F03` (BMI/BMR/TDEE)** và `2/7` chọn `F04`/`F06` `[EV-OVL: SQ-11]`.
- **JTBD & Giả định công nghệ:** *"Khi điều chỉnh ăn uống theo lịch tập, tôi muốn tính nhanh TDEE, xem rõ nguồn dinh dưỡng và tự chỉnh gram trực tiếp để không bị sai lệch macros."* `[ASM]`; `8/8` chọn chấp nhận `SQ-09` (AI + xác nhận), `6/8` chấp nhận Web-first và `6/8` quan tâm `F09` `[EV-OVL: Mục 20.3]`.
- **Rào cản, Tin cậy, Riêng tư & Khả năng sử dụng:** Rào cản chính là tập khởi tạo `50` NL / `20` món (`ASM-01`) có thể chưa đủ rộng và kỳ vọng mã vạch (V2) / wearable (V3) `[HYP]`; lo ngại riêng tư với cân nặng/lịch sử cá nhân `[HYP: HM-BA-002]` `[EV-ALL: SQ-13c 19/22]`; cần ô nhập gram trực tiếp song song bát/tô, phân biệt sống/chín và hiển thị `null` ≠ `0` rõ ràng `[DEC: D03]` `[ASM]`; tránh tư vấn cắt cân cấp tốc/thực phẩm bổ sung y khoa `[DEC]`.
- **Chức năng V1 & Bằng chứng:** Cao với `F03`, `F04`, `F06`, `F07`, `F08`; `F05` đóng vai trò gợi ý nhanh trước khi tự chỉnh gram; `F09` có điều kiện safety gate `[EV-OVL: SQ-11, Mục 20.3]` `[HYP: HM-BA-002 Mục 6.3]`.
- **Giả định chưa kiểm chứng:** Mức kiến thức macros/cân gram thực tế và mức độ chấp nhận tập `50` NL / `20` món trong 2 tuần dùng thật `[HYP / UNK]`.

---

### 4.4. `PER-04` — Người trưởng thành quan tâm dinh dưỡng hằng ngày & sống khỏe *(Secondary · `SEG-04` chồng lấn)*

- **Persona ID, Phân khúc & Archetype:** `PER-04` · `SEG-04` — Người trưởng thành quan tâm dinh dưỡng hằng ngày & thói quen sống khỏe (`Adults Interested in Everyday Nutrition & Healthy Habits`, đặc điểm phụ chồng lấn `SQ-02b`, `n = 11/22`, không đếm trùng `R01`) · *Hình mẫu tổng hợp: Thanh Thảo (synthetic archetype)*.
- **Bối cảnh & Mục tiêu:** Thường ăn cơm gia đình nhiều món chung mâm kết hợp ăn ngoài `[HYP]` `[EV-ALL: SQ-03a 13/22 cơm nhà]`; muốn cải thiện chất lượng bữa ăn, duy trì cân nặng ổn định và hiểu thông tin sức khỏe phổ thông dễ hiểu mà không theo chế độ tập nặng `[HYP: HM-BA-002]`.
- **Pain Points & Hành vi hiện tại:** Nhạy cảm với `PP-01` (cơm nhà đa món), `PP-03` (nguồn tin), `PP-05` (ngại phức tạp) và `PP-07` (riêng tư & an toàn AI) `[HYP]`; ở toàn mẫu `0/22` dùng app/sổ trong 6 tháng qua (`SQ-04`, hành vi riêng nhóm chưa tách `[UNK]`); trong nhóm `SQ-02b` này (`n_clean=10`), `5/10` chọn `F03`, `4/10` chọn `F04` và `4/10` chọn `F06` `[EV-OVL: SQ-11]`.
- **JTBD & Giả định công nghệ:** *"Khi muốn ăn cân bằng hơn mỗi ngày cho bản thân, tôi muốn xem giải thích chỉ số dễ hiểu bằng tiếng Việt, ghi nhận nhanh bữa cơm nhà và hỏi đáp thông tin phổ thông an toàn."* `[ASM]`; **`9/11` (`81.8%`) quan tâm khái niệm `F09`**, `8/11` chấp nhận Web-first và `7/11` chấp nhận `SQ-09` `[EV-OVL: Mục 20.3]`.
- **Rào cản, Tin cậy & Khả năng sử dụng:** Lo ngại AI tư vấn sai hoặc giải thích lan man (`1/13` `SQ-15`), nhạy cảm với việc hỏi nhiều thông tin cá nhân (`1/9` `SQ-14`, `2/13` `SQ-15`) `[EV-ALL]`; dễ kỳ vọng lập thực đơn tự động (V2) hoặc hỏi triệu chứng chạm ranh giới y khoa → bắt buộc miễn trừ y tế rõ ràng và chuyển hướng `115` `[DEC]`; cần quy đổi bát/tô/đĩa dễ hiểu và Baseline Accessibility (`R05`).
- **Chức năng V1 & Bằng chứng:** Cao với `F02`, `F03`, `F04`, `F06`, `F07`, `F08`; `F05` hỗ trợ ghi nhanh; `F09` có mức quan tâm tự báo cáo cao (`9/11`) nhưng **bị khóa sau `F01–F08` và AI Safety Gate** `[EV-OVL: SQ-11, Mục 20.3]` `[DEC]`.
- **Giả định chưa kiểm chứng:** Mức trình độ số phân tán thực tế và tỷ lệ phủ của `20` món Việt với bữa cơm gia đình hằng tuần `[HYP / UNK]`.

---

## 5. Persona-to-Feature Mapping

Bảo toàn nguyên vẹn đúng **9 chức năng MVP `F01–F09`** và yêu cầu xuyên suốt từ [AGENTS.md](../../AGENTS.md) và [problem-statement.md](./problem-statement.md) *(không đổi tên, không thêm `F10`)*:

| Mã MVP | Tên chức năng chuẩn | `PER-01` (`SEG-01`) | `PER-02` (`SEG-02`) | `PER-03` (`SEG-03`) | `PER-04` (`SEG-04`) | Bối cảnh dùng & Nhu cầu chính | Mức bằng chứng | Hàm ý thiết kế trọng tâm |
|---|---|---|---|---|---|---|---|---|
| **`F01`** | Authentication & Authorization | Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi | Đăng ký/đăng nhập gọn, xác nhận `>= 18`, bảo vệ tài khoản | `[DEC]` + `[EV-ALL: SQ-13c 9/22]` | Ít bước, xác nhận tuổi `>= 18`, kiểm soát ownership chặt (`SEC01–02`). |
| **`F02`** | Health Profile | Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi | Nhập tối thiểu chỉ số cơ bản để chạy `F03` | `[DEC]` + `[EV-ALL: SQ-14/15]` | Thu trường tối thiểu; không hỏi CCCD, địa chỉ, bệnh án. |
| **`F03`** | Health Calculator *(BMI/BMR/TDEE: Pending Validation)* | Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi | Nhận giá trị tức thì khi mới vào app; đặt mục tiêu năng lượng | `[EV-ALL: SQ-11 10/20]` · `[EV-OVL: SEG-03 6/7]` | Hiển thị nổi bật sau onboarding kèm giải thích giới hạn phi lâm sàng; công thức chờ `HM-BA-007`. |
| **`F04`** | Vietnamese Food Database *(`50` NL + `20` món)* | Cốt lõi | Cốt lõi | Có điều kiện | Có điều kiện | Tra nhanh cơm nhà, phở, bún, bánh mì, xôi, món mặn (`SQ-03b`) | `[EV-ALL: SQ-11 6/20, SQ-03b 18/22]` | Ưu tiên nhóm cơm nhà + món Việt phổ biến; gắn nguồn truy vết, hiển thị `null` ≠ `0` có giải thích. |
| **`F05`** | AI Food Scanner *(bắt buộc xác nhận + fallback)* | Cốt lõi | Cốt lõi | Hỗ trợ | Cốt lõi | Chụp ảnh bữa ăn để gợi ý món & khoảng khẩu phần | `[EV-SEG1: SQ-09 11/14]` · `[EV-ALL: 15/22, SQ-10c 11/22 rủi ro lỗi]` | Gói xác nhận trong 1 màn hình gọn; báo rõ ước tính tham khảo; chuyển 1 chạm sang nhập tay khi lỗi/hết quota (`2` ảnh/ngày). |
| **`F06`** | Nutrition Diary *(`nutrientSnapshot`)* | Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi | Lưu lịch sử bữa ăn đã xác nhận theo ngày (kcal & macros) | `[EV-ALL: SQ-11 4/20]` + `[DEC]` | Tối giản thao tác lặp (món gần đây, combo cơm nhà); luôn lưu `nutrientSnapshot` từ Backend. |
| **`F07`** | Weight Tracking | Cốt lõi | Hỗ trợ | Cốt lõi | Cốt lõi | Nhập cân nặng định kỳ, xem xu hướng theo thời gian | `[EV-ALL: SQ-11 1/20, SQ-14 2/9]` + `[HYP]` | Giữ gọn nhẹ 1 trường nhập + biểu đồ đơn giản; không ép tần suất dày. |
| **`F08`** | Health Dashboard | Cốt lõi | Cốt lõi | Cốt lõi | Cốt lõi | Xem nhanh tổng kcal/macros ngày vs mục tiêu `F03` & cân nặng | `[EV-ALL: SQ-11 1/20, SQ-14 2/9]` + `[HYP]` | Bố cục phẳng: thẻ năng lượng ngày, nút ghi bữa ăn nổi bật, xu hướng cân nặng; chỉ tính dữ liệu đã xác nhận. |
| **`F09`** | AI Health Assistant *(sau `F01–F08`, bắt buộc safety gate)* | Có điều kiện | Có điều kiện | Có điều kiện | Có điều kiện | Hỏi đáp thông tin dinh dưỡng/sức khỏe phổ thông (`3` lượt/ngày) | `[EV-ALL: SQ-12a 14/22, SQ-12b 13/22]` · `[EV-OVL: SEG-04 9/11]` | Triển khai sau `F01–F08`; câu trả lời súc tích, trích nguồn thực, không chẩn đoán/kê đơn, chuyển `115`, tắt công khai nếu chưa qua safety gate. |
| **Cross-cutting** | Consent, Data Rights, `SEC01–SEC11`, Quota, Fallback, Baseline Accessibility | Bắt buộc | Bắt buộc | Bắt buộc | Bắt buộc | Kiểm soát quyền riêng tư, xem/sửa/xuất/xóa, đọc dễ trên Web | `[DEC]` + `[EV-ALL: SQ-13c 19/22]` | Tách consent theo mục đích, nhắc không lưu ảnh gốc, đặt mục Data Rights dễ tìm. |

---

## 6. UI/UX Design Implications

> **Phân loại:** Các khuyến nghị dưới đây là **đầu vào thiết kế (`Design Inputs`)** cho `HM-UI-001` và `HM-REQ-002`, **không** phải đặc tả UI cuối cùng đã phê duyệt.

| Luồng sản phẩm | Mục tiêu chính người dùng | Điểm ma sát chính | Phản hồi thiết kế đề xuất | Yêu cầu An toàn / Quyền riêng tư bắt buộc | Điểm chưa chắc chắn còn lại |
|---|---|---|---|---|---|
| **1. Onboarding (`F01`, `F02`, `F03`)** | Vào dùng nhanh và thấy giá trị ngay (BMI/BMR/TDEE) | `0/22` đang dùng app 6 tháng qua; ngại khai nhiều thông tin cá nhân (`SQ-14/15`) | Tối giản 2–3 bước: xác nhận `>= 18` + consent rõ → hồ sơ tối thiểu → trả kết quả `F03` ngay; empty state gợi ý *"Tra 1 món Việt quen thuộc"* | Xác nhận đủ `>= 18`, tách consent theo mục đích, cấm thu CCCD/địa chỉ/bệnh án, hiện miễn trừ y tế ngắn gọn | Tỷ lệ hoàn thành onboarding thực tế trên Mobile Web `[UNK]` |
| **2. Dashboard (`F08`)** | Nắm nhanh tiến độ ngày và mở ngay hành động chính | Bối cảnh Web-first bị chia đôi ở `SEG-01` (`7/14` vs `7/14`); quá tải biểu đồ gây nản | Mobile-first responsive (1 tay), điều hướng phẳng; ưu tiên 3 khối: Tổng năng lượng vs `F03`, nút nhanh `Quét ảnh / Ghi bữa`, thẻ cân nặng gọn | Chỉ cộng dữ liệu đã xác nhận; báo rõ nếu ngày có bữa thiếu vi chất (`null`) thay vì giả định `0` | Mức độ người dùng quay lại xem dashboard hằng ngày `[UNK]` |
| **3. Meal Logging (`F06`)** | Ghi xong 1 bữa cơm nhà/món Việt trong `<= 1` phút | `8/14` người muốn ghi hằng ngày kỳ vọng `<= 1` phút; `13/22` ăn cơm nhà nhiều món (`SQ-03a`) | Hỗ trợ chọn nhanh **combo cơm nhà** (cơm + món mặn + rau) và danh sách *"Món gần đây"* để giảm lặp thao tác | Lưu `nutrientSnapshot` bất biến kèm phiên bản nguồn; không tự động suy diễn giá trị thiếu | Thời gian ghi bữa thực tế trên prototype `[UNK]` |
| **4. Food Search (`F04`)** | Tìm đúng món Việt quen thuộc và tin vào số liệu | Món Việt tên đa dạng; `3/22` giảm tin tưởng khi thấy dữ liệu thiếu (`SQ-10a`) | Tìm tiếng Việt có/không dấu, ưu tiên `20` món ứng viên (`SQ-03b`), hiển thị thẻ nguồn ngắn (USDA CC0 / công thức tham chiếu) + giải thích tích cực cho `null` | Backend tính hoàn toàn từ nguồn truy vết; phân biệt món chuẩn hóa với mục tự khai | Tỷ lệ phủ bữa ăn thật của tập `50` NL + `20` món `[UNK]` |
| **5. Meal Photo Estimation (`F05`)** | Chụp ảnh để hệ thống gợi ý món nhanh | Lo ngại tốc độ chờ (`p95 <= 15s`), độ tin cậy AI (`SQ-15`) và hạn mức `2` ảnh/ngày (`SQ-10b`) | Hiện quota còn lại rõ ràng; trạng thái loading kèm nút *"Chuyển sang chọn thủ công ngay"*; gắn nhãn *"Ước tính tham khảo từ ảnh"* | Xóa EXIF, không lưu ảnh gốc mặc định, không gửi email/`userId` sang AI provider (`SEC05`, `SEC08`) | Top-1 accuracy & latency thực tế (`POC-AI-01..04`) `[UNK]` |
| **6. Manual Correction & Fallback (`F05→F04→F06`)** | Sửa khẩu phần nhanh hoặc tự ghi khi AI lỗi/hết lượt | **`11/22` (`50.0%` `L1`; `11/17` `L3`) bỏ bữa/ngừng dùng khi AI lỗi (`SQ-10c`)**; khó đổi bát/tô (`SQ-05`) | Màn hình xác nhận 1 khung nhìn: nút tăng/giảm theo bát/tô/đĩa song song ô nhập gram + bật/tắt dầu mỡ; khi AI lỗi chuyển **1 chạm** sang tìm món Việt, giữ nguyên ngữ cảnh bữa | **Bắt buộc xác nhận trước khi lưu (`SM-04`)**; tuyệt đối không tự lưu output AI thô | Tỷ lệ người dùng hoàn tất fallback khi thử nghiệm thực tế `[UNK]` |
| **7. Progress Tracking (`F07`, `F08`)** | Thấy xu hướng cân nặng theo tuần/tháng | Nhóm `SQ-11` ít chọn `F07` (`1/20`), nhưng `2/9` `SQ-14` muốn quản lý cân nặng & biểu đồ | Nhập cân nặng 1 chạm, biểu đồ xu hướng trung tính (không phán xét), tránh gợi ý tốc độ giảm cân cực đoan | Không đặt mục tiêu cắt calo nguy hiểm; quy tắc ngưỡng an toàn chốt ở `HM-BA-008` (`OQ-11`) | Tần suất cập nhật cân nặng tối ưu `[UNK]` |
| **8. AI Assistant (`F09` — hậu `F01–F08`)** | Hỏi nhanh thông tin dinh dưỡng/sức khỏe phổ thông có nguồn | Lo giải thích lan man (`1/13` `SQ-15`); rủi ro hỏi triệu chứng vượt biên y tế | Giao diện hỏi đáp súc tích (trả lời ngắn + gạch đầu dòng + nguồn thực), hiển thị quota `3` lượt/ngày và phạm vi hỗ trợ rõ trên khung chat | Chỉ mở sau `F01–F08` và vượt **AI Safety Gate (`POC-AI-05`)**; không chẩn đoán/kê đơn/ghi DB; chuyển hướng **`115`** bảo thủ; không lưu lịch sử chat mặc định | Hiệu quả thực tế của bộ câu trả lời ngắn & độ an toàn đối kháng `[UNK]` |
| **9. Privacy & Consent (`Cross-cutting`)** | Biết rõ dữ liệu đi đâu và dễ kiểm soát | `19/22` chọn 1 cơ chế kiểm soát (`9/22` xem/xuất/xóa, `6/22` không lưu ảnh gốc) | Trang *"Quyền riêng tư & Dữ liệu của tôi"* đặt dễ thấy trong cài đặt: bật/tắt consent theo mục đích, tải xuất/xóa dữ liệu, nhắc *"Không lưu ảnh gốc"* ngay màn hình tải ảnh | Tuân thủ `SEC01–SEC11`, ngôn ngữ tiếng Việt dễ hiểu (Baseline Accessibility `R05`), không tuyên bố tuân thủ pháp lý trước Legal Gate | Khung đồng ý chi tiết theo kết quả Legal Review Luật `91/2025/QH15` `[UNK]` |

---

## 7. Key User Scenarios

| Mã | Persona | Bối cảnh | Tác nhân (Trigger) | Kết quả mong muốn | Ma sát dễ gặp | Chức năng MVP | Phân loại |
|---|---|---|---|---|---|---|---|
| **`SCN-01`** | `PER-01` / `PER-02` | Người mới mở Web lần đầu trên trình duyệt điện thoại | Muốn thử kiểm tra chỉ số cơ thể và hiểu nhu cầu năng lượng ngày | Xác nhận `>= 18` + consent gọn, nhập hồ sơ tối thiểu, xem ngay BMI/BMR/TDEE kèm giải thích giới hạn trong `< 2` phút | Biểu mẫu hỏi quá nhiều trường cá nhân hoặc rào cản phải cài app | `F01`, `F02`, `F03`, Consent | `[EV-ALL: SQ-04, SQ-11]` + `[ASM]` |
| **`SCN-02`** | `PER-01` | Bữa cơm nhà buổi tối gồm cơm, sườn xào chua ngọt, canh xương và rau | Muốn ghi nhanh bữa tối mà không phải cân từng nguyên liệu | Chụp ảnh (hoặc chọn nhanh combo cơm nhà), chỉnh nhanh số bát/phần, xem nguồn dữ liệu và bấm **Xác nhận & Lưu** trong `<= 1` phút | Món đa thành phần khó tách; phải cuộn chỉnh quá nhiều ô | `F05`, `F04`, `F06` | `[EV-SEG1: SQ-03a 9/14, SQ-09 11/14]` + `[EV-ALL: SQ-03b, SQ-07]` |
| **`SCN-03`** | `PER-01` / `PER-03` | Bữa trưa văn phòng hoặc bữa phụ thứ 3 trong ngày | AI Scanner bị lỗi kết nối hoặc đã dùng hết hạn mức `2` ảnh/ngày | Nhấn 1 chạm chuyển sang tìm kiếm nhanh món Việt (bánh mì, phở, bún, thịt/trứng), chỉnh gram/phần và lưu không mất ngữ cảnh bữa | Thông báo lỗi khó hiểu khiến người dùng bỏ bữa hoặc thoát hẳn (`11/22` `SQ-10c`) | `F05` (Fallback), `F04`, `F06` | `[EV-ALL: SQ-10b, SQ-10c]` + `[DEC: POC-AI-06]` |
| **`SCN-04`** | `PER-03` / `PER-01` | Cuối tuần xem lại kết quả sau vài ngày ghi bữa ăn | Muốn kiểm tra mình nạp có sát mục tiêu TDEE không và cập nhật cân nặng | Nhập cân nặng mới trong 1 thao tác, xem thẻ tổng năng lượng/macros và đường xu hướng cân nặng rõ ràng trên Dashboard | Thiếu món trong kho `50` NL / `20` món hoặc hiểu nhầm ô `null` là `0` | `F03`, `F06`, `F07`, `F08` | `[EV-OVL: SEG-03 SQ-11]` + `[HYP]` |
| **`SCN-05`** | `PER-04` / `PER-01` | Sau khi xem nhật ký, người dùng muốn hỏi về cân bằng bữa ăn hoặc kiểm tra quyền dữ liệu *(khi `F09` đã vượt safety gate)* | Đặt câu hỏi dinh dưỡng phổ thông (hoặc tình huống vô tình nhập triệu chứng nặng) và muốn kiểm soát dữ liệu đã lưu | Nhận câu trả lời súc tích có nguồn (hoặc cảnh báo cấp cứu **`115`** ngay lập tức nếu có dấu hiệu nguy hiểm); xem/xuất/xóa dữ liệu cá nhân dễ dàng | AI trả lời lan man, thiếu rõ ranh giới y tế hoặc khó tìm nút xóa dữ liệu | `F09` *(có điều kiện)*, Cross-cutting (Consent/Data Rights) | `[EV-OVL: SEG-04 SQ-12a 9/11]` + `[EV-ALL: SQ-13c 19/22]` + `[DEC]` |

---

## 8. Product Boundaries and Safety

Toàn bộ thiết kế và yêu cầu dẫn xuất từ `user-personas.md` bắt buộc tuân thủ không ngoại lệ:
1. **Đối tượng V1 MVP:** Chỉ phục vụ **người trưởng thành Việt Nam (`>= 18` tuổi)**; **không** triển khai chức năng cho trẻ em/vị thành niên (`< 18`), tài khoản giám hộ, hồ sơ gia đình hay công thức nhi khoa trong V1.
2. **Phạm vi chức năng:** Bảo toàn đúng **`F01–F09`** và yêu cầu xuyên suốt (MVP miễn phí, trần vận hành `500.000 VNĐ/tháng`, checkpoint `12/01/2027`); không tự ý mở rộng tính năng ngoài phạm vi.
3. **An toàn y tế:** Tuyệt đối **không** chẩn đoán bệnh, kê đơn, đổi liều thuốc, diễn giải xét nghiệm hay thay thế bác sĩ; chuyển tư vấn chuyên môn với thai kỳ, cho con bú và bệnh nền phức tạp; cấm khuyến nghị giảm cân cực đoan; duy trì chính sách chuyển hướng cấp cứu **`115`**.
4. **Tính trung thực dữ liệu & AI (`F04`, `F05`, `F06`):** AI chỉ gợi ý món/khẩu phần và hiển thị rõ tính ước tính; **bắt buộc người dùng xác nhận/chỉnh sửa trước khi lưu (`SM-04`)**; Backend tính toán từ nguồn truy vết, lưu `null` khi thiếu (không thay bằng `0`), lưu `nutrientSnapshot`, và luôn có **manual fallback** mượt khi AI lỗi/hết quota.
5. **Thứ tự & cổng `F09`:** Chỉ phát triển `F09` sau khi `F01–F08` ổn định và **tắt công khai nếu chưa vượt AI Safety Gate (`POC-AI-05`)**.
6. **Bảo mật, quyền riêng tư & Release Gates:** Giữ nguyên **`SEC01–SEC11`**, tối thiểu hóa dữ liệu, quyền xem/sửa/xuất/xóa và các cổng **`G0 → G1 Demo (dữ liệu giả lập) → G2 Beta (4 Gates) → G3`**.
7. **Ranh giới mở rộng đa độ tuổi (`HM-CR-001`):** Toàn bộ **`AGE-G01..AGE-G06`** giữ nguyên trạng thái **`NOT EVALUATED / NOT PASSED`**; toàn bộ **`V2-AGE-01..V2-AGE-06`** giữ nguyên trạng thái **`NOT APPROVED FOR DEVELOPMENT`** *(tắt tính năng lẻ không bỏ qua cổng)*.

---

## 9. Handoff to Requirements and UI/UX

- **Ưu tiên thiết kế hàng đầu:** (1) Tối ưu **Mobile Web responsive** để giảm rào cản Web-first (`SEG-01` chia đôi `7/14`); (2) Luồng **ghi bữa cơm nhà & xác nhận khẩu phần `<= 1` phút**; (3) **Manual fallback 1 chạm** chống mất bữa khi AI lỗi (`11/22` `SQ-10c`); (4) Hiển thị **nguồn dữ liệu + giải thích `null` tích cực** và **quyền kiểm soát dữ liệu** dễ tìm (`19/22` `SQ-13c`).
- **Câu hỏi mở chưa giải quyết cần theo dõi:** Nguyên nhân phân hóa Web-first ở `SEG-01`; bằng chứng còn mỏng của `SEG-02` (`n = 3`); độ phủ thực tế của `50` NL / `20` món Việt với cơm nhà; thời lượng thao tác thực tế trên UI; công thức `F03` (`OQ-10`) và ngưỡng an toàn giảm cân (`OQ-11`).
- **Quyết định cần PO chốt trước khi phát triển:** Danh sách `20` món Việt hạt nhân gồm nhóm cơm nhà (`OQ-04`); bộ quy đổi bát/tô/đĩa & thông điệp `null` (`HM-BA-008`); tiêu chuẩn công thức `F03` (`HM-BA-007`); luồng xác nhận tuổi `>= 18` và consent chi tiết (`OQ-02`, `OQ-09`); lựa chọn AI Runtime Provider & kết quả POC (`HM-POC-001..004`).
- **Bàn giao mục tiêu theo task kế tiếp:**
  - **BA tiếp theo (`HM-BA-005..009`):** `HM-BA-006` thiết kế chi tiết 5 luồng từ `SCN-01..05` (nhấn mạnh fallback `OQ-08` và consent/data rights `OQ-09`); `HM-BA-008` quy tắc quy đổi khẩu phần, xử lý `null` và chặn giảm cân cực đoan; `HM-BA-009` khóa truy vết `PER-01..04 ↔ F01–F09`.
  - **`HM-REQ-002` (Requirements Specification):** Chuyển hóa `SCN-01..05`, 9 luồng Mục 6 và toàn bộ ràng buộc Mục 8 thành yêu cầu chức năng/phi chức năng có AC đo được (đặc biệt Mobile Web responsiveness, fallback state preservation, `nutrientSnapshot`, quota và quyền dữ liệu).
  - **`HM-UI-001` (UI/UX Design):** Ưu tiên thiết kế màn hình cho `PER-01` (Lead) đồng thời kiểm tra tính đơn giản cho `PER-02..04` và Baseline Accessibility (`R05`) trên 5 luồng trọng tâm: Onboarding+`F03`, Dashboard phẳng, Quét ảnh+Xác nhận 1 khung nhìn, Fallback tìm món Việt 1 chạm, và Trang Quyền riêng tư/Consent; kiểm thử thực địa trên điện thoại (bù đắp Pilot `NOT RUN`).

---

## 10. Acceptance Criteria

| Mã tiêu chí | Mô tả tiêu chí nghiệm thu | Bằng chứng tự kiểm chứng | Trạng thái |
|---|---|---|---|
| **`BA004-AC01`** | Personas bám sát phân khúc đã phê duyệt (`HM-BA-002`) | `PER-01..04` khớp đúng tên/định nghĩa `SEG-01..04`; giữ `SEG-01` Lead Primary, `SEG-02` Co-primary, `SEG-03/04` Secondary, `SEG-05` Future (không tạo V1 persona) | `PASS — Verified and Accepted` |
| **`BA004-AC02`** | Phân tách rõ bằng chứng, giả thuyết, giả định thiết kế và điểm chưa biết | Gắn nhãn tường minh `[EV-SEG1]`, `[EV-SEG2]`, `[EV-OVL]`, `[EV-ALL]`, `[HYP]`, `[ASM]`, `[UNK]`, `[DEC]` theo chuẩn 4 lớp `HM-BA-003` Mục 20; không suy diễn `SEG-02` (`n=3`) | `PASS — Verified and Accepted` |
| **`BA004-AC03`** | Primary personas cung cấp đầu vào thiết kế có thể hành động ngay | `PER-01`, `PER-02` đầy đủ 14 thuộc tính chi tiết hơn `PER-03`, `PER-04`; nối thẳng sang 9 luồng UI/UX (Mục 6), 5 kịch bản (Mục 7) và Handoff (Mục 9) | `PASS — Verified and Accepted` |
| **`BA004-AC04`** | Feature mapping bảo toàn nguyên vẹn `F01–F09` | Mục 5 ánh xạ chính xác `F01–F09` + Cross-cutting, không đổi tên, không thêm `F10`, giữ `F09` sau `F01–F08` và safety gate | `PASS — Verified and Accepted` |
| **`BA004-AC05`** | Giới hạn nghiên cứu và `Pilot Testing: NOT RUN` được phản ánh trung thực | Mục 2 nêu đầy đủ `n=22`, `Pilot Testing: NOT RUN` (`Controlled Exception`), mẫu không đại diện, lệch phân khúc, straight-lining và `0/22` dùng app 6 tháng qua | `PASS — Verified and Accepted` |
| **`BA004-AC06`** | Ranh giới V1 `18+`, quyền riêng tư và an toàn y tế được bảo toàn | Mục 8 giữ đầy đủ V1 `18+`, không chẩn đoán/kê đơn, `115`, `SEC01–SEC11`, `G0–G3`, `AGE-G01..06 = NOT EVALUATED / NOT PASSED`, `V2-AGE-01..06 = NOT APPROVED FOR DEVELOPMENT` | `PASS — Verified and Accepted` |
| **`BA004-AC07`** | Không lộ thông tin cá nhân hoặc dữ liệu khảo sát thô | Không truy cập CSV thô; `0` PII, `0` trích dẫn người trả lời, `0` đường dẫn cá nhân tuyệt đối; chỉ dùng số liệu tổng hợp đã duyệt tại `HM-BA-003` | `PASS — Verified and Accepted` |
| **`BA004-AC08`** | Đúng phạm vi 1 file và vượt kiểm tra chất lượng tài liệu | Chỉ tạo duy nhất `docs/01-business-analysis/user-personas.md`; kiểm tra UTF-8 không BOM, bảng Markdown, relative links, trailing whitespace và `git diff --check` | `PASS — Verified and Accepted` |

*(Final Human Acceptance: **Approved by Nguyễn Tiến Minh** ngày **`14/12/2026`** · `BA004-AC01..08: 8/8 PASS — Verified and Accepted` · `Git Integration: Pending Merge` · `Trello Synchronization: Pending`.)*
