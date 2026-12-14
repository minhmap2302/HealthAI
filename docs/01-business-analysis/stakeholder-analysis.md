# HealthMate AI Vietnam — Stakeholder Analysis (Lean)

## 1. Document Control

| Thuộc tính | Giá trị |
|---|---|
| **Task ID** | `HM-BA-005` — Stakeholder Analysis |
| **Phiên bản / Ngày** | `1.0` · `14/12/2026` |
| **Trạng thái** | `Accepted — Product Owner Approved` |
| **Project Owner / Approved by** | Nguyễn Tiến Minh |
| **Ngày nghiệm thu (Acceptance Date)** | `14/12/2026` *(Final Human Acceptance — phê duyệt toàn bộ 6 nội dung Product Owner Acceptance Checklist, `STK-01..STK-10`, `BA005-AC01..06`, Power–Interest Matrix, Lean RACI, 6 xung đột, Communication & Handoff và toàn bộ giới hạn)* |
| **Tích hợp Git & Trello** | `Git Integration: Pending Merge` · `Trello Synchronization: Pending` |
| **Phạm vi (Scope)** | **V1 Web MVP — Chỉ người trưởng thành tại Việt Nam (`>= 18` tuổi)**, `F01–F09` & Cross-cutting, dự án **Solo Developer** *(không tạo quy trình doanh nghiệp thừa; tài liệu này **không** thay thế thẩm định y tế, pháp lý, quyền riêng tư hay cổng phát hành)* |
| **Dependencies & Inputs** | Phụ thuộc chính thức: `HM-BA-002` (Done · `PR #4`), `HM-BA-001` (`PR #3`). Đầu vào đã duyệt bổ sung: `HM-BA-003` (`PR #5`), `HM-CR-001` (`PR #6`), `HM-BA-004` (`PR #7` merged tại `196628d`). |
| **Tài liệu nguồn (Source of Truth)** | [AGENTS.md](../../AGENTS.md), [problem-statement.md](./problem-statement.md), [target-audience.md](./target-audience.md), [user-research-findings.md](./user-research-findings.md), [user-personas.md](./user-personas.md), [project-roadmap.md](../05-project-management/project-roadmap.md), [trello-management.md](../05-project-management/trello-management.md), [HM-CR-001-all-age-strategy.md](../05-project-management/change-requests/HM-CR-001-all-age-strategy.md), [feasibility-report.md](../00-discovery/feasibility-report.md), [security-legal-research.md](../00-discovery/security-legal-research.md) |

---

## 2. Stakeholder Identification

> **Quy ước nhãn:** `[DEC]` Quyết định đã PO duyệt · `[EV]` Bằng chứng khám phá `HM-BA-003` (`n=22`, không đại diện thống kê; **Pilot Testing: `NOT RUN`**) · `[HYP]` Giả thuyết chưa kiểm chứng · `[ASM]` Giả định dự án.
> **Ranh giới vai trò bắt buộc:** (1) `STK-01` và `STK-02` do **cùng một cá nhân** (Nguyễn Tiến Minh) đảm nhiệm nhưng tách bạch trách nhiệm quyết định vs thực thi; **PO không thay thế chuyên gia y tế/dinh dưỡng hay pháp lý**. (2) **AI Coding Agents (`Antigravity`, `ChatGPT`)** chỉ là **công cụ hỗ trợ**, không phải stakeholder chịu trách nhiệm và **không có quyền phê duyệt cuối**. (3) `22` người trả lời khảo sát `HM-BA-003` là người tham gia nghiên cứu khám phá, **không** phải stakeholder được bổ nhiệm chính thức.

| ID | Stakeholder / Vai trò | Quan hệ | Nhu cầu chính | Mức ảnh hưởng | Trách nhiệm | Thẩm quyền quyết định | Trạng thái tham gia | Căn cứ |
|---|---|---|---|---|---|---|---|---|
| **`STK-01`** | **Project Owner** *(Nguyễn Tiến Minh)* | Nội bộ | Hoàn thành Web MVP thực tế (`G1 Demo` trước `G2 Beta`), kiểm soát phạm vi `F01–F09`, an toàn y tế & trần `500.000 VNĐ/tháng` | Rất cao | Duyệt phạm vi, spec, ưu tiên, ngân sách, nghiệm thu & phát hành | **Quyền quyết định cuối cùng** (không thay thế chuyên môn y tế/pháp lý) | **`Confirmed`** | `[DEC: AGENTS.md]` |
| **`STK-02`** | **Solo Developer / Maintainer** *(Nguyễn Tiến Minh)* | Nội bộ | Spec rõ ràng, kiến trúc Modular Monolith tinh gọn, tránh scope creep, chạy kiểm thử/bảo mật thực chất | Cao *(thực thi)* | Phân tích, thiết kế, lập trình, kiểm thử, vận hành `G0–G2` & bảo trì | Đề xuất kỹ thuật; thực thi trong phạm vi `STK-01` duyệt | **`Confirmed`** | `[DEC: AGENTS.md, D07]` |
| **`STK-03`** | **Người dùng trưởng thành chính V1** *(`SEG-01` Lead & `SEG-02` Co-primary / `PER-01..02`)* | Bên ngoài | Ghi bữa cơm nhà/món Việt nhanh `<= 1` phút, xem nhanh `F03`, minh bạch nguồn, miễn phí trên Web, kiểm soát dữ liệu | Trung bình *(định hướng UX/Beta)* | Cung cấp phản hồi sử dụng thực tế khi `G2 Beta` mở; xác nhận khẩu phần trước khi lưu | Quyết định dùng hay bỏ sản phẩm; kiểm soát consent & dữ liệu cá nhân | **`Target Users (Pre-Beta)`** | `[DEC: HM-BA-002]` `[EV: HM-BA-003]` |
| **`STK-04`** | **Người dùng trưởng thành thứ cấp V1** *(`SEG-03` Fitness & `SEG-04` Wellness / `PER-03..04` — chồng lấn)* | Bên ngoài | `F03` & chỉnh gram trực tiếp (`SEG-03`); tiếng Việt dễ hiểu, cơm gia đình & ranh giới an toàn `F09` (`SEG-04`) | Thấp–Trung bình | Phản hồi bổ trợ trong biên `F01–F09` (không mở rộng sang V2/V3) | Quyết định sử dụng cá nhân & quản lý consent | **`Target Users (Secondary)`** | `[DEC: HM-BA-002]` `[EV: HM-BA-003]` |
| **`STK-05`** | **Chuyên gia Dinh dưỡng / Y tế thẩm định** *(Domain Reviewers)* | Bên ngoài | Ranh giới phi lâm sàng rõ, công thức `F03`/dữ liệu `F04` truy vết, an toàn câu trả lời `F09` & chuyển hướng `115` | Cao *(tại gate chuyên môn)* | Rà soát phù hợp cho `F09` trước mở công khai & tham vấn đối chiếu nguồn `F03`/`F04` nếu được mời | Khuyến nghị chuyên môn; không tự phát hành thay PO nhưng là điều kiện đầu vào cho gate `G2`/`F09` | **`Potential — Unconfirmed`** *(chưa tuyển/chưa tham vấn)* | `[DEC: D04, D06, D07]` |
| **`STK-06`** | **Chuyên gia Pháp lý & Quyền riêng tư** *(Legal & Privacy Reviewers)* | Bên ngoài | Tuân thủ Luật `91/2025/QH15`, chuyển dữ liệu xuyên biên giới, DPA nhà cung cấp AI & phân loại phần mềm y tế | Cao *(tại Legal/Privacy Gate)* | Thẩm định khung pháp lý, chính sách quyền riêng tư/điều khoản trước `G2 Beta` thật | Khuyến nghị pháp lý bắt buộc xem xét trước khi `STK-01` mở `G2 Beta` | **`Potential — Unconfirmed`** *(chưa tham vấn)* | `[DEC: D06, D07]` |
| **`STK-07`** | **Nhà cung cấp AI Runtime** *(Ứng viên `Gemini / OpenAI` — `TBD` sau POC)* | Phụ thuộc bên ngoài | Hợp đồng/API usage hợp lệ, tuân thủ điều khoản dữ liệu & giới hạn kỹ thuật | Trung bình *(phụ thuộc kỹ thuật/chi phí)* | Cung cấp API Vision/LLM, cam kết DPA/retention/không huấn luyện theo điều khoản | Quyết định chính sách giá, SLA & điều khoản API; không quyết định nghiệp vụ HealthAI | **`External Dependency (Candidate — TBD)`** | `[DEC: D04, D05, D06]` |
| **`STK-08`** | **Nguồn & Nhà cung cấp Dữ liệu Dinh dưỡng** *(USDA FoodData Central CC0; nguồn VN chờ xác minh)* | Phụ thuộc bên ngoài | Sử dụng đúng giấy phép, trích dẫn nguồn & không xuyên tạc số liệu | Trung bình *(chất lượng dữ liệu)* | Cung cấp bảng thành phần tham chiếu hợp pháp (`POC-DATA-01..03`) | Quy định giấy phép tái sử dụng dữ liệu | **`External Dependency (Pending POC-DATA)`** | `[DEC: D03, HM-CR-001]` |
| **`STK-09`** | **Nhà cung cấp Hạ tầng & Công cụ** *(`GitHub`, `Trello`; `VPS/Domain/Backup`: `TBD`)* | Phụ thuộc bên ngoài | Thanh toán đúng hạn, vận hành tuân thủ chính sách hạ tầng & bảo mật mạng | Thấp–Trung bình | Lưu trữ mã nguồn/quản lý task (`GitHub`/`Trello`); cung cấp VPS, HTTPS, backup trong trần `500k/tháng` | Quy định giá dịch vụ & SLA hạ tầng | **`External Dependency (Mixed)`** | `[DEC: D05, D07]` |
| **`STK-10`** | **Người đánh giá `G1 Demo` & Portfolio** *(Nhà tuyển dụng / Technical Evaluators)* | Bên ngoài | Xem sản phẩm Web MVP sạch, kiến trúc rõ, bằng chứng bảo mật/an toàn minh bạch trên dữ liệu giả lập | Thấp *(quan sát)* | Đánh giá chất lượng kỹ thuật & quản trị dự án ở mốc `G1 Demo` *(không có hội đồng học thuật cụ thể nào trong tài liệu nguồn)* | Không có quyền quyết định phạm vi/phát hành | **`Potential (Observer)`** | `[DEC: project-roadmap.md G1]` `[ASM]` |

- **Future Stakeholders (`Out-of-Scope V1` — theo [HM-CR-001](../05-project-management/change-requests/HM-CR-001-all-age-strategy.md) & `PO-DEC-04`):** `SEG-05` (hỗ trợ tiếp cận nâng cao), trẻ em & vị thành niên (`< 18`), phụ huynh/người giám hộ và hộ gia đình — toàn bộ ở trạng thái **`NOT APPROVED FOR DEVELOPMENT`**, chỉ xem xét sau `G2 Beta` V1 và bị chặn bởi đủ `6` cổng **`AGE-G01..AGE-G06` (`NOT EVALUATED / NOT PASSED`)** cùng phê duyệt phát hành tường minh của `STK-01`.

---

## 3. Stakeholder Needs & Expectations

| Stakeholder | Nhu cầu / Kỳ vọng trọng tâm | Liên kết `F01–F09` / Cross-cutting | Ưu tiên | Nguồn bằng chứng | Trạng thái kiểm chứng |
|---|---|---|---|---|---|
| **`STK-01` / `STK-02`** | Phạm vi bám sát `F01–F09`, Web-first responsive, Modular Monolith, ngân sách `<= 500.000 VNĐ/tháng`, checkpoint `12/01/2027` đánh giá tiến độ | Toàn bộ `F01–F09`, `SEC01–SEC11`, `G0–G3` | `P0` | `AGENTS.md`, `D05`, `D07`, `project-roadmap.md` | `Approved Decision` *(ngân sách/POC: `Pending Validation`)* |
| **`STK-03`** | Xem nhanh `F03` (`10/20`), ghi bữa cơm nhà `<= 1` phút (`9/14` `SEG-01`, `8/14` `SQ-07`), xác nhận khẩu phần gọn (`11/14` `SEG-01`), fallback mượt khi AI lỗi (`11/22` bỏ bữa/ngừng), quyền xem/xuất/xóa (`9/22`) | `F01–F08`, Cross-cutting (Quota/Fallback, Privacy/Consent), `F09` *(có điều kiện)* | `P1` | `HM-BA-003` (`SQ-03a/07/09/10c/11/13a/13c`), `HM-BA-004` (`PER-01..02`) | `Exploratory Survey Evidence` *(ý định tự báo cáo; `SEG-02 n=3` chỉ mô tả; chưa test UI)* |
| **`STK-04`** | `F03` (`6/7` `SEG-03`), chỉnh gram/macros & minh bạch `null`; tiếng Việt dễ hiểu & hỏi đáp an toàn `F09` (`9/11` `SEG-04`) | `F03`, `F04`, `F06–F09`, Baseline Accessibility | `P2` | `HM-BA-002`, `HM-BA-003` (`SQ-02b`, `SQ-11`, Mục 20.3), `HM-BA-004` (`PER-03..04`) | `Exploratory Evidence (Overlapping)` + `Unvalidated Hypothesis` |
| **`STK-05`** | Không chẩn đoán/kê đơn, chuyển hướng `115`, công thức `F03` & nguồn `F04` minh bạch, bộ test đối kháng `POC-AI-05` cho `F09` | `F03`, `F04`, `F09`, AI Safety Gate | `P0` | `D03`, `D04`, `D06`, `D07` | `Pending External Review` *(chưa tham vấn)* |
| **`STK-06`** | Đáp ứng Luật `91/2025/QH15`, tối thiểu hóa dữ liệu (không CCCD/bệnh án, không lưu ảnh gốc/chat mặc định), consent rõ, DPA & chuyển dữ liệu xuyên biên giới | `F01`, `F02`, `F05`, `F09`, Cross-cutting (Consent, Data Rights, `SEC01–SEC11`) | `P0` | `D06`, `D07`, `AGENTS.md` | `Pending Legal Review` *(chưa thẩm định)* |
| **`STK-07`** | Gửi payload tối thiểu (không email/`userId`), tôn trọng hạn mức `2` ảnh + `3` chat/ngày & kiểm tra điều khoản DPA/retention | `F05`, `F09`, `SEC06–SEC09` | `P1` | `D04`, `D05`, `D06` | `Pending POC & DPA Review` *(chưa chọn provider)* |
| **`STK-08`** | Tuân thủ giấy phép (USDA CC0; rà soát bản quyền nguồn VN), lưu nguồn/phiên bản & `nutrientSnapshot`, không thay `null` bằng `0` | `F04`, `F06`, `F08` | `P1` | `D03`, `HM-CR-001` (`ADJ-04`) | `Pending POC-DATA` |
| **`STK-09`** | Hạ tầng HTTPS/Caddy, MySQL private network, backup mã hóa/restore trong trần `500.000 VNĐ/tháng`; quy trình GitHub/Trello sạch | DevOps / `SEC01–SEC11`, `G0–G2` | `P1` | `D05`, `D06`, `project-roadmap.md` | `Mixed` (`GitHub`/`Trello` đang dùng; VPS/Backup `TBD`) |
| **`STK-10`** | Demo ổn định trên dữ liệu giả lập (`G1`), kiến trúc rõ ràng, báo cáo kiểm thử trung thực | `F01–F08` *(và `F09` chỉ nếu qua safety gate)*, `G1 Demo` | `P3` | `project-roadmap.md` Mục 4 (`G1 Demo`) | `Design Assumption` |

---

## 4. Power–Interest Matrix

| Nhóm quản trị | Stakeholders | Lý do phân loại ngắn gọn *(không phóng đại thẩm quyền)* |
|---|---|---|
| **Manage Closely** *(Ảnh hưởng cao · Quan tâm cao)* | `STK-01` (Project Owner), `STK-02` (Solo Developer) | Nắm toàn bộ quyền quyết định phạm vi/ngân sách và trực tiếp thực thi mọi pha phát triển. |
| **Keep Satisfied** *(Ảnh hưởng cao tại gate · Quan tâm thường nhật thấp)* | `STK-05` (Domain Reviewers — *Potential*), `STK-06` (Legal & Privacy Reviewers — *Potential*) | Chưa tham gia thường trực, nhưng kết quả rà soát chuyên môn/pháp lý là đầu vào bắt buộc để vượt cổng `G2 Beta` và mở công khai `F09`. |
| **Keep Informed** *(Ảnh hưởng trung bình · Quan tâm trực tiếp đến sản phẩm)* | `STK-03` (Primary Users), `STK-04` (Secondary Users), `STK-07` (AI Runtime — *TBD*), `STK-08` (Nutrition Data Sources) | Người dùng định hướng ưu tiên UX/Beta (không có quyền quản trị repo); nhà cung cấp AI/dữ liệu tạo phụ thuộc kỹ thuật, chi phí và giấy phép cần theo dõi sát qua POC. |
| **Monitor** *(Ảnh hưởng thấp · Quan tâm thấp/theo mốc)* | `STK-09` (Infra/Tools), `STK-10` (`G1 Demo` / Portfolio Evaluators) | Chỉ cần theo dõi SLA/chi phí hạ tầng trong trần `500k/tháng` và giữ chất lượng bản demo `G1` minh bạch. |

> **Lưu ý pháp lý bắt buộc:** Nghĩa vụ tuân thủ pháp luật hiện hành (gồm Luật Bảo vệ dữ liệu cá nhân `91/2025/QH15` và quy định phân loại phần mềm y tế — `Pending Legal Review`) là **bắt buộc tuyệt đối bất kể cách phân loại Power–Interest** và không thể bị bỏ qua hay đánh đổi để tăng tốc độ phát triển.

---

## 5. Lean RACI & Decision Authority

> **Quy ước:** `A` = Accountable (chịu trách nhiệm phê duyệt cuối — chỉ con người) · `R` = Responsible (trực tiếp thực hiện) · `C` = Consulted (tham vấn/thẩm định) · `I` = Informed. **AI Coding Agents (`Antigravity`/`ChatGPT`)** chỉ là *Supporting Tool* (`0` quyền `A`). Mọi vai trò chuyên gia chưa tham gia được ghi **`Pending — External Review Required`** đúng theo cổng đã duyệt (không tự đặt thêm gate mới, không tuyên bố đã thẩm định).

| Hoạt động cốt lõi | `STK-01` PO | `STK-02` Solo Dev | `STK-03/04` Users | `STK-05` Y tế/DD | `STK-06` Pháp lý | `STK-07..09` External Deps | Ghi chú thẩm quyền |
|---|---|---|---|---|---|---|---|
| **1. Phạm vi sản phẩm & ưu tiên** | **A** | R | C *(qua `HM-BA-003`/Beta)* | I | I | I | PO quyết định cuối; giữ cứng `F01–F09` V1 `18+` |
| **2. Phê duyệt Requirements (`HM-REQ-002`)** | **A** | R | I | C *(nếu đụng biên y tế)* | C *(nếu đụng biên dữ liệu)* | I | Bắt buộc Human Approval của PO |
| **3. Thiết kế UI/UX (`HM-UI-001`)** | **A** | R | C *(test usability)* | I | I | I | Ưu tiên `PER-01` + Baseline Accessibility `R05` |
| **4. Kiến trúc & Triển khai (Modular Monolith)** | **A** | R | I | I | I | C *(tài liệu API/SLA)* | PO duyệt System Design trước code |
| **5. Thẩm định công thức `F03` & dữ liệu `F04`** | **A** | R *(đối chiếu nguồn `HM-BA-007` & `POC-DATA`)* | I | **C (`Pending — Optional / If Consulted`, không tạo thêm gate ngoài `D07`)** | I | C (`STK-08` giấy phép) | PO không tự xác nhận lâm sàng; giữ `Pending Validation` đến khi có nguồn phù hợp |
| **6. An toàn AI (`F05`, `F09`, `115`, `POC-AI-05`)** | **A** | R *(test đối kháng)* | I | **C (`Pending — External Review Required` trước mở `F09`)** | C *(chính sách AI)* | C (`STK-07` DPA/limits) | Tắt công khai `F09` nếu chưa vượt safety gate |
| **7. Quyền riêng tư & Bảo mật (`SEC01–SEC11`)** | **A** | R *(triển khai & `POC-SEC-01`)* | I | I | **C (`Pending — External Review Required` trước `G2`)** | C (`STK-07`/`STK-09`) | PO không thay thế rà soát pháp lý Luật `91/2025/QH15` |
| **8. Kiểm thử (Unit/Int/API/Sec/AI Eval)** | **A** | R | C *(UAT `G2` sau khi vượt gate)* | I | I | I | Báo cáo trung thực `PASS/FAIL/NOT RUN/BLOCKED` |
| **9. Tích hợp Git (Branch, PR, Merge)** | **A** *(Merge)* | R *(Branch/PR)* | I | I | I | I (`GitHub`) | Không tự động merge; PO review diff thủ công |
| **10. Phê duyệt phát hành (`G0 → G1 → G2 → G3`)** | **A** | R *(đóng gói/vận hành)* | I | **C (`Pending` — điều kiện `G2`/`F09`)** | **C (`Pending` — điều kiện `G2`)** | I | `G1` dữ liệu giả lập trước; `G2` chặn đến khi đủ 4 Gates |

---

## 6. Conflicts, Dependencies & Risks

| Xung đột / Rủi ro trọng yếu | Bên liên quan | Tác động tiềm ẩn | Quyết định đã duyệt hoặc hướng giảm thiểu *(không tự duyệt mới)* | Chủ sở hữu quyết định | Điểm chưa chắc chắn còn lại |
|---|---|---|---|---|---|
| **1. Onboarding nhanh vs Tối thiểu hóa dữ liệu** | `STK-03/04` vs `STK-06` | Biểu mẫu dài làm người mới bỏ cuộc (`0/22` dùng app 6 tháng qua); thu thừa vi phạm `D06` | Thu trường tối thiểu cho `F02`/`F03`, không thu CCCD/địa chỉ/bệnh án, tách consent ngắn gọn theo mục đích (`DEC: D06`, `HM-BA-004`) | `STK-01` *(tham vấn `STK-06` trước `G2`)* | Khung consent chi tiết theo Legal Review Luật `91/2025/QH15` |
| **2. Quét ảnh AI nhanh vs Độ chính xác & Xác nhận khẩu phần** | `STK-03` vs `STK-05` / `STK-01` | Lưu 1 chạm gây sai số calo kéo dài; xác nhận rườm rà gây bỏ cuộc (`8/22` cần nhanh gọn) | **Bắt buộc xác nhận/chỉnh khẩu phần (`SM-04`)** trên 1 khung nhìn gọn, Backend tính từ nguồn truy vết + manual fallback 1 chạm (`DEC: AGENTS.md`) | `STK-01` | Thời lượng thao tác & tỷ lệ hoàn tất fallback thực tế trên UI |
| **3. Tốc độ phát triển Solo Dev vs An toàn y tế & Bảo mật** | `STK-02` / `STK-10` vs `STK-05` / `STK-06` | Cắt bớt kiểm soát P0 hoặc mở `F09` sớm gây rủi ro sức khỏe/rò rỉ dữ liệu | Ưu tiên **`G1 Demo`** (dữ liệu giả lập) trước **`G2 Beta`**; làm `F01–F08` trước `F09`; mốc `12/01/2027` chỉ là **checkpoint**, giảm tính năng thay vì giảm `SEC01–SEC11` (`DEC: D07`, `project-roadmap.md`) | `STK-01` | Thời gian thực tế hoàn tất thẩm định chuyên môn & pháp lý trước `G2` |
| **4. Mức dùng AI API vs Trần ngân sách `500.000 VNĐ/tháng`** | `STK-03/04` / `STK-07` vs `STK-01` | Phí token/thuế vượt trần ngân sách khi mở Beta `20` người dùng | Giới hạn dự kiến `2` ảnh + `3` chat/người/ngày, cảnh báo 50/80/100%, ngắt AI nội bộ về manual fallback; đo thực tế tại `POC-AI-04` (`DEC: D05`, `D07`) | `STK-01` | Đơn giá thực tế & lựa chọn 1 provider sau `HM-POC-003` |
| **5. Độ phủ danh mục món Việt vs Chất lượng & Bản quyền dữ liệu** | `STK-03/04` vs `STK-08` / `STK-05` | `50` NL + `20` món có thể thiếu món cơm nhà; dùng nguồn chưa rõ bản quyền gây rủi ro pháp lý | Khởi tạo bằng USDA CC0 + công thức món Việt truy vết (ưu tiên cơm nhà + món phổ biến từ `SQ-03b`), lưu `null` không thay `0`, rà soát quyền nguồn VN tại `POC-DATA` (`DEC: D03`, `ADJ-04`) | `STK-01` | Quyền tái sử dụng Bảng thực phẩm VN 2017 & tỷ lệ phủ bữa ăn thật |
| **6. Tầm nhìn mọi lứa tuổi (`HM-CR-001`) vs Phạm vi V1 `18+`** | `STK-01` / Future Users vs `STK-02` / `STK-05` / `STK-06` | Mở sớm `< 18`/gia đình làm phình phạm vi Solo Dev và gây rủi ro an toàn trẻ em/pháp lý | V1 giới hạn cứng người trưởng thành **`18+`**; `V2-AGE-01..06` giữ **`NOT APPROVED FOR DEVELOPMENT`**; chặn bởi đủ **`AGE-G01..AGE-G06` (`NOT EVALUATED / NOT PASSED`)** + duyệt phát hành PO (`DEC: HM-CR-001`) | `STK-01` *(sau khi vượt đủ `AGE-G01..06`)* | Tính khả thi nguồn lực, pháp lý và lâm sàng cho pha V2 tương lai |

---

## 7. Communication & Handoff

### 7.1. Cơ chế giao tiếp tinh gọn (tái sử dụng Governance hiện có — không tạo họp/báo cáo thừa)
- **Quyết định & Phê duyệt PO (`STK-01`):** Quy trình 10 bước tại [AGENTS.md](../../AGENTS.md) (`Plan → Human Approval → Implement → Verify → Report → Human Acceptance → Commit`).
- **Theo dõi công việc & Bằng chứng tích hợp:** Pull Request theo mẫu [.github/pull_request_template.md](../../.github/pull_request_template.md) trên GitHub (PO review diff thủ công, tự Squash Merge) và đồng bộ trạng thái thẻ thủ công trên Trello Board theo [trello-management.md](../05-project-management/trello-management.md).
- **Phản hồi người dùng & Thẩm định bên ngoài:** Thu thập phản hồi khám phá đã hoàn tất tại `HM-BA-003` và vòng UAT có kiểm soát sau khi vượt cổng `G2 Beta`; mời tham vấn `STK-05`/`STK-06` đúng thời điểm chuẩn bị mở `F09` và `G2 Beta` (ghi nhận kết quả thành tài liệu có ngày và phạm vi rà soát rõ ràng).

### 7.2. Bàn giao hành động cho các task tiếp theo *(khớp [project-roadmap.md](../05-project-management/project-roadmap.md) & [trello-management.md](../05-project-management/trello-management.md))*
- **`HM-BA-006` (End-to-End Business Processes):** Thiết kế rõ 5 điểm chạm liên quan trực tiếp stakeholder: xác nhận `>= 18` + consent (`STK-03`/`STK-06`), quét ảnh + xác nhận + manual fallback 1 chạm (`STK-03`/`STK-07`), nhật ký/cân nặng, quyền xem/xuất/xóa dữ liệu (`STK-03`/`STK-06`) và chuyển hướng cấp cứu `115` (`STK-05`).
- **`HM-BA-007` (Health Formula Research — `F03`):** Đối chiếu nguồn học thuật/y tế chính thống cho BMI VN/châu Á và Mifflin-St Jeor; giữ trạng thái `Pending Validation` đến khi có bằng chứng nguồn phù hợp (không để PO tự xác nhận lâm sàng).
- **`HM-BA-008` (Business Rules):** Chuyển hóa 6 xung đột Mục 6 thành quy tắc nghiệp vụ rõ ràng (quy đổi khẩu phần, xử lý `null` + `nutrientSnapshot`, quota `2` ảnh / `3` chat, rút consent/xóa dữ liệu, chặn giảm cân cực đoan & quy tắc `115`).
- **`HM-REQ-002` (MVP Requirements Specification):** Phản ánh đầy đủ yêu cầu chức năng `F01–F09` và phi chức năng (`SEC01–SEC11`, `G0–G3`, Mobile Web responsive, AI Safety Gate, `AGE-G01..06` ở trạng thái chặn V2).
- **`HM-UI-001` (UI/UX Design):** Thiết kế bám `PER-01..04`, minh bạch ranh giới an toàn/miễn trừ y tế, không lưu ảnh gốc mặc định, quyền dữ liệu dễ tìm và chuẩn Baseline Accessibility (`R05`).

---

## 8. Acceptance Criteria

| Mã tiêu chí | Mô tả tiêu chí nghiệm thu | Bằng chứng tự kiểm chứng | Trạng thái |
|---|---|---|---|
| **`BA005-AC01`** | Xác định và phân loại đúng các stakeholder liên quan kèm trạng thái tham gia rõ ràng | Mục 2 định danh duy nhất `STK-01..STK-10`, tách rõ `Confirmed`, `Target Users`, `Potential — Unconfirmed`, `External Dependency` và nhóm Future V2/V3 | `PASS — Verified and Accepted` |
| **`BA005-AC02`** | Nhu cầu, trách nhiệm và thẩm quyền quyết định truy vết được tới bằng chứng đã duyệt hoặc gắn nhãn giả định rõ | Mục 2–3 gắn nhãn `[DEC]`, `[EV]`, `[HYP]`, `[ASM]`; tách bạch 22 người khảo sát với stakeholder bổ nhiệm; không bịa tham vấn chuyên gia | `PASS — Verified and Accepted` |
| **`BA005-AC03`** | Ma trận Power–Interest và RACI thực dụng cho dự án Solo Developer | Mục 4–5 phản ánh đúng PO & Solo Dev cùng một người, AI Agents không có quyền `A`, không đẻ thêm quy trình/họp doanh nghiệp thừa | `PASS — Verified and Accepted` |
| **`BA005-AC04`** | Xung đột, rủi ro và phụ thuộc thẩm định bên ngoài được ghi nhận không bịa phê duyệt | Mục 5–6 ghi đủ 6 xung đột trọng yếu, nêu rõ PO không thay chuyên gia y tế/pháp lý, giữ chuyên gia ngoài ở `Pending — External Review Required` | `PASS — Verified and Accepted` |
| **`BA005-AC05`** | Bảo toàn nguyên vẹn phạm vi MVP, bảo mật, quyền riêng tư và ranh giới an toàn | Giữ nguyên V1 `18+`, `F01–F09`, Web-first, Modular Monolith, `500.000 VNĐ/tháng`, checkpoint `12/01/2027`, `115`, `SEC01–SEC11`, `G0–G3`, `F09` Safety Gate, `Pilot Testing: NOT RUN`, `AGE-G01..06: NOT EVALUATED / NOT PASSED`, `V2-AGE-01..06: NOT APPROVED FOR DEVELOPMENT` | `PASS — Verified and Accepted` |
| **`BA005-AC06`** | Đúng phạm vi 1 file mới và vượt toàn bộ kiểm tra chất lượng tài liệu | Chỉ tạo duy nhất `docs/01-business-analysis/stakeholder-analysis.md`; kiểm tra UTF-8 không BOM, LF, bảng Markdown, relative links, trailing whitespace và `git diff --check` | `PASS — Verified and Accepted` |

*(Final Human Acceptance: **Approved by Nguyễn Tiến Minh** ngày **`14/12/2026`** · `BA005-AC01..06: 6/6 PASS — Verified and Accepted` · `Git Integration: Pending Merge` · `Trello Synchronization: Pending`.)*
