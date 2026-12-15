# HealthMate AI Vietnam — Consolidated Business Requirements (`HM-BA-009` / Lean BRD)

## 1. Document Control & Product Objective

| Thuộc tính | Giá trị |
|---|---|
| **Task ID / Batch** | `HM-BA-009` (Priority `P0`) · Fast-Track Batch 01 (`HM-BA-006..009`) |
| **Phiên bản / Ngày** | `1.0` · `14/12/2026` |
| **Trạng thái** | `Accepted — Product Owner Approved` *(Lean BRD đầu vào trực tiếp cho `HM-REQ-002` — không phải đặc tả kỹ thuật Phase 3)* |
| **Project Owner / Approved by** | Nguyễn Tiến Minh |
| **Ngày nghiệm thu (Acceptance Date)** | `15/12/2026` *(Batch 01 Final Human Acceptance; áp dụng ngoại lệ Governance có kiểm soát đã PO duyệt ngày `14/12/2026`: gộp `HM-BA-006..009` trên 1 nhánh/1 PR, không thay đổi vĩnh viễn `AGENTS.md` hay GitHub Governance)* |
| **Tích hợp Git & Trello** | `Git Integration: Pending Merge` · `Trello Synchronization: Pending` |
| **Tài liệu hợp nhất (`HM-BA-001..008`)** | [problem-statement.md](./problem-statement.md), [target-audience.md](./target-audience.md), [user-research-findings.md](./user-research-findings.md), [user-personas.md](./user-personas.md), [stakeholder-analysis.md](./stakeholder-analysis.md), [business-process.md](./business-process.md), [health-formula-research.md](./health-formula-research.md), [business-rules.md](./business-rules.md) |
| **Tài liệu quản trị & nền tảng** | [AGENTS.md](../../AGENTS.md), [feasibility-report.md](../00-discovery/feasibility-report.md), [project-roadmap.md](../05-project-management/project-roadmap.md), [HM-CR-001-all-age-strategy.md](../05-project-management/change-requests/HM-CR-001-all-age-strategy.md) |

- **Mục tiêu sản phẩm V1 MVP:** Cung cấp nền tảng Web-first miễn phí giúp **người trưởng thành Việt Nam (`>= 18` tuổi)** theo dõi dinh dưỡng bữa ăn Việt, chỉ số cơ thể và cân nặng một cách nhanh gọn, minh bạch nguồn dữ liệu, có quyền xác nhận khẩu phần và kiểm soát quyền riêng tư/an toàn y tế rõ ràng (`BO-01..BO-06`).
- **Tiêu chí thành công kế thừa (`Proposed Success Metrics` — `Pending Validation`):** `SM-01` (đã hoàn tất khám phá `n=22`), `SM-02` (`100%` bản ghi `F04` có nguồn truy vết, `0` số liệu AI tự sinh), `SM-03` (chất lượng & fallback `POC-AI-01..04/06`), `SM-04` (`100%` bữa ăn AI đi qua xác nhận & lưu `nutrientSnapshot`), `SM-05` (`0/40` lỗi nghiêm trọng ở `POC-AI-05` cho `F09`), `SM-06` (`100%` chặn truy cập chéo `POC-SEC-01`, `0` lỗi Critical/High), `SM-07` (`<= 500.000 VNĐ/tháng` cho kịch bản Beta 20 người dùng), `SM-08` (duy trì & hài lòng tại `G2 Beta` — `TBD`).

---

## 2. V1 Scope & Explicit Exclusions

- **Trong phạm vi V1 Web MVP (`In-Scope`):** Người trưởng thành Việt Nam **`>= 18` tuổi**; đúng **9 nhóm chức năng `F01–F09`** (`F09` chỉ triển khai sau `F01–F08` ổn định và chỉ mở công khai khi đạt AI Safety Gate); yêu cầu xuyên suốt (Consent, Data Rights, `SEC01–SEC11`, Quota AI, Manual Fallback, Baseline Accessibility `R05`); Web-first responsive; Modular Monolith; MVP miễn phí; mục tiêu `V1 G1 Demo` dùng dữ liệu giả lập (`10/01/2027` + polish `11–12/01/2027`).
- **Loại trừ tường minh khỏi V1 (`Out-of-Scope`):**
  - **Không** hỗ trợ trẻ em/vị thành niên (`< 18`), tài khoản giám hộ, hồ sơ gia đình hay công thức nhi khoa trong V1 (`V2-AGE-01..06 = NOT APPROVED FOR DEVELOPMENT`; `AGE-G01..06 = NOT EVALUATED / NOT PASSED`).
  - **Không** triển khai V2 hiện có (RAG y khoa vector DB, thực đơn theo ngân sách VNĐ `USP03`, YOLO riêng, mã vạch Open Food Facts) và V3 (Mobile React Native/Expo `USP04`, thông báo, wearable), không thanh toán/subscription.
  - **Cấm tuyệt đối:** Chẩn đoán bệnh, kê đơn, đổi liều thuốc, diễn giải xét nghiệm, thay thế bác sĩ, tư vấn lâm sàng thai kỳ/cho con bú/bệnh nền phức tạp, khuyến nghị giảm cân cực đoan, thu CCCD/địa chỉ nhà/hồ sơ bệnh án, và sử dụng dữ liệu sức khỏe thật trong `G0`/`G1`.

---

## 3. Target Users & Stakeholders

- **Đối tượng V1 (`HM-BA-002`, `HM-BA-004`):** Lead Primary `PER-01` (`SEG-01` Nhân viên văn phòng, `14/22` khảo sát); Co-primary `PER-02` (`SEG-02` Sinh viên `>= 18`, `3/22` chỉ mô tả); Secondary chồng lấn `PER-03` (`SEG-03` Fitness, `8/22`) và `PER-04` (`SEG-04` Wellness, `11/22`); `SEG-05` giữ ở Future Audience (Baseline Accessibility áp dụng toàn MVP).
- **Stakeholders (`HM-BA-005`):** Nội bộ đã xác nhận `STK-01` (Project Owner — quyền `A` duy nhất) & `STK-02` (Solo Developer — cùng 1 cá nhân Nguyễn Tiến Minh); Người dùng mục tiêu `STK-03/04`; Chuyên gia tiềm năng chưa tham vấn `STK-05` (Y tế/Dinh dưỡng) & `STK-06` (Pháp lý/Quyền riêng tư); Phụ thuộc bên ngoài `STK-07` (AI Runtime `TBD`), `STK-08` (Dữ liệu dinh dưỡng), `STK-09` (Hạ tầng/Công cụ); Quan sát viên `STK-10` (`G1 Demo`/Portfolio). AI Coding Agents chỉ là công cụ hỗ trợ, không có quyền phê duyệt.

---

## 4. Business Requirements & Functional Scope `F01–F09` (`BRQ-01..BRQ-16`)

| Mã yêu cầu | Chức năng / Miền | Mô tả yêu cầu nghiệp vụ kiểm thử được | Ưu tiên | `BP` / `BR` liên kết | Trạng thái |
|---|---|---|---|---|---|
| **`BRQ-01`** | `F01` Authentication & Authorization | Hỗ trợ đăng ký/đăng nhập an toàn, chặn tuyệt đối khai báo `< 18` tuổi, lưu consent phân tách theo mục đích và xác minh ownership từ phiên trên mọi yêu cầu. | `P0` | `BP-01` · `BR-01..04` | `Ready for HM-REQ-002` |
| **`BRQ-02`** | `F02` Health Profile | Thu thập và cập nhật tối thiểu chiều cao, cân nặng, tuổi (`>= 18`), giới tính sinh học, mức vận động, mục tiêu phổ thông; kiểm tra biên hợp lệ và cấm thu CCCD/địa chỉ/bệnh án. | `P1` | `BP-02` · `BR-05`, `BR-06` | `Ready for HM-REQ-002` *(Biên số liệu: `Pending Validation`)* |
| **`BRQ-03`** | `F03` Health Calculator | Tính ước tính BMI (kèm chú thích khác biệt ngưỡng VN/WPRO vs WHO toàn cầu), BMR Mifflin–St Jeor (`null` nếu không có giới tính sinh học) và TDEE theo `PAL` (`null` nếu thiếu mức vận động), luôn kèm miễn trừ y tế phi lâm sàng. | `P1` | `BP-02` · `BR-07..09`, `BR-24` | `Conditional` *(Hiển thị PAL & `OQ-11`: `Pending Validation`)* |
| **`BRQ-04`** | `F04` Vietnamese Food Database | Cung cấp tra cứu món Việt tiếng Việt có/không dấu (mục tiêu khởi tạo `50` NL + `20` món ưu tiên cơm nhà và món phổ biến từ `SQ-03b`), hiển thị nguồn/trạng thái sống-chín, hỗ trợ bát/tô/đĩa có căn cứ hoặc `gram` và lưu `null` cho dữ liệu thiếu. | `P1` | `BP-03` · `BR-10..13`, `BR-15` | `Pending POC-DATA` |
| **`BRQ-05`** | `F05` AI Food Scanner *(Ảnh & Nhận diện)* | Xác thực ảnh đầu vào (`JPEG/PNG/WebP`, magic bytes, decode/re-encode, xóa EXIF, không lưu ảnh gốc mặc định), gửi payload tối thiểu không PII qua AI Adapter, kiểm tra JSON schema chặt và trả ứng viên `NEEDS_CONFIRMATION` kèm cảnh báo ước tính. | `P1` | `BP-04` · `BR-16`, `BR-17`, `BR-22` | `Pending POC-AI-01..04` |
| **`BRQ-06`** | `F05 → F06` Portion Confirmation | Màn hình xác nhận 1 khung nhìn cho phép sửa món, chỉnh khẩu phần theo bát/tô/đĩa hoặc `gram` và tính lại bởi Backend từ `F04`; tuyệt đối không tự lưu khi người dùng chưa bấm xác nhận. | `P0` | `BP-05` · `BR-12`, `BR-17` | `Ready for HM-REQ-002` |
| **`BRQ-07`** | `F05` / Cross-cutting Quota & Fallback | Áp hạn mức AI theo ngày (kịch bản Beta `2` ảnh + `3` chat) & trần chi phí `500.000 VNĐ/tháng` (cảnh báo `50/80/100%`), retry tối đa `1` lần và cung cấp nút 1 chạm chuyển sang `BP-03` giữ nguyên ngữ cảnh bữa khi AI lỗi/hết lượt. | `P0` | `BP-06` · `BR-18`, `BR-19` | `Pending POC-AI-04/06` |
| **`BRQ-08`** | `F06` Nutrition Diary | Lưu lịch sử bữa ăn đã xác nhận kèm **`nutrientSnapshot`** bất biến và phiên bản nguồn; hỗ trợ sửa/xóa bữa ăn của chính chủ sở hữu và gắn cờ trung thực khi bữa có vi chất `null`. | `P1` | `BP-03`, `BP-05`, `BP-07` · `BR-14`, `BR-15`, `BR-20` | `Ready for HM-REQ-002` |
| **`BRQ-09`** | `F07` Weight Tracking | Ghi nhận, sửa, xóa lịch sử cân nặng hợp lệ theo ngày và hiển thị biểu đồ xu hướng trung tính gắn chủ sở hữu. | `P1` | `BP-08` · `BR-05`, `BR-21` | `Ready for HM-REQ-002` |
| **`BRQ-10`** | `F08` Health Dashboard | Hiển thị tổng quan phẳng theo ngày/tuần (tổng kcal/macros từ snapshot đã xác nhận đối chiếu `F03`, nút ghi bữa nhanh, xu hướng cân nặng, trạng thái trống có hướng dẫn hành động ngay). | `P1` | `BP-07`, `BP-08` · `BR-15`, `BR-20` | `Ready for HM-REQ-002` |
| **`BRQ-11`** | `F09` AI Health Assistant *(Hậu `F01–F08`)* | Trả lời ngắn gọn câu hỏi sức khỏe phổ thông & giải thích nhật ký dựa trên danh mục nguồn thực đã rà soát (không bịa URL, không ghi DB/tool, không chẩn đoán/kê đơn, không lưu chat mặc định); **chỉ mở công khai sau khi vượt AI Safety Gate (`POC-AI-05`)**. | `P2` *(Gate `P0`)* | `BP-09` · `BR-24..26` | `Blocked by F01–F08 & AI Safety Gate` |
| **`BRQ-12`** | `F09` / Cross-cutting Emergency `115` | Bộ quy tắc bảo thủ trước LLM + hậu kiểm đầu ra lập tức hiển thị cảnh báo gọi **`115`** / đến cơ sở cấp cứu khi phát hiện dấu hiệu nguy hiểm mà không trì hoãn bằng hội thoại. | `P0` | `BP-10` · `BR-27` | `Pending POC-AI-05` |
| **`BRQ-13`** | Cross-cutting Privacy & Data Rights | Cung cấp trang quản lý quyền riêng tư dễ tìm cho phép xem, sửa, xuất dữ liệu cá nhân, rút lại consent AI có hiệu lực ngay và xóa tài khoản thu hồi toàn bộ phiên lập tức. | `P0` | `BP-11` · `BR-02`, `BR-22`, `BR-23` | `Pending Legal Review` *(cho `G2`)* |
| **`BRQ-14`** | Cross-cutting Mobile Web & Accessibility | Trải nghiệm Web-first **Mobile-first responsive** (thao tác 1 tay, tải nhẹ, mục tiêu ghi bữa gọn) và đáp ứng đủ 5 tiêu chí Baseline Accessibility (`R05`: tiếng Việt tự nhiên, responsive, cỡ chữ/tương phản, bàn phím cơ bản, consent/disclaimer dễ đọc). | `P1` | `BP-01..11` · `HM-BA-002` Mục 13 | `Ready for HM-UI-001` |
| **`BRQ-15`** | Cross-cutting Security `SEC01–SEC11` | Áp dụng đầy đủ 11 kiểm soát bảo mật P0 (BOLA, Auth, XSS/CSRF, SQLi, Upload, Secrets, Prompt Injection, AI Leakage, Quota, Encrypted Backup/Restore, SCA/Scanning) và chỉ dùng dữ liệu giả lập tại `G0`/`G1`. | `P0` | `BP-01..11` · `BR-03`, `BR-04`, `BR-16`, `BR-22`, `BR-28` | `Pending POC-SEC-01 & Phase 6` |
| **`BRQ-16`** | Cross-cutting Release & Age Gates | Cưỡng chế lộ trình `G0 → G1 Demo → G2 Beta (4 Gates) → G3`; khóa toàn bộ `V2-AGE-01..06` (`NOT APPROVED FOR DEVELOPMENT`) sau đủ `6` cổng `AGE-G01..06` (`NOT EVALUATED / NOT PASSED`) và phê duyệt PO. | `P0` | Toàn hệ thống · `BR-29`, `BR-30` | `Governance Gate` |

---

## 5. Cross-Cutting Non-Functional, Security, Privacy & Safety Needs

- **Hiệu năng & Chi phí:** Mục tiêu độ trễ AI Food Scanner `p95 <= 15s` (`POC-AI-04`); tổng chi phí vận hành định kỳ `<= 500.000 VNĐ/tháng` cho kịch bản Beta 20 người dùng (`D05`, tách biệt AI coding tools cá nhân).
- **Tính bền vững & Mở rộng:** Kiến trúc **Modular Monolith** (Java/Spring Boot + MySQL private network + React/TypeScript/Tailwind + Docker/Caddy), cô lập AI Adapter và dùng chung hợp đồng REST API sẵn sàng cho Mobile V3 (`BO-06`).
- **An toàn y tế & Bảo mật P0:** Giữ nguyên toàn bộ `SEC01–SEC11`, không lưu ảnh gốc và hội thoại mặc định, không log PII/triệu chứng, không gửi dữ liệu thật vào môi trường phát triển/demo (`G0`/`G1`) hay công cụ AI phát triển (`Antigravity`/`ChatGPT`).

---

## 6. Dependencies & Assumptions

- **Phụ thuộc kỹ thuật & chuyên môn:** `HM-POC-001..004` (`POC-DATA-01..03`, `POC-AI-01..06`, `POC-SEC-01`) thực hiện trước khi chốt System Design; chọn 1 AI Runtime Provider duy nhất sau POC (`ASM-05`); xác minh bản quyền Bảng thực phẩm VN 2017 (`D03`); thẩm định chuyên gia y tế/dinh dưỡng (`STK-05`) cho `F09` và thẩm định pháp lý Luật `91/2025/QH15` (`STK-06`) trước `G2 Beta`.
- **Giả định & Giới hạn nghiên cứu bảo toàn:** `ASM-01..ASM-05` (`50` NL + `20` món Việt, Web-first, 20 người Beta trong `500k/tháng`, Solo Dev Modular Monolith, 1 AI Provider); nghiên cứu `HM-BA-003` là mẫu khám phá phi xác suất `n = 22` (`SEG-02 n=3`), **Pilot Testing giữ nguyên trạng thái `NOT RUN`** (`Controlled Exception: PO Approved`).

---

## 7. End-to-End Traceability Matrix (`F01–F09` → `PER` → `BP` → `BR` → `BRQ` → `AC`)

| Chức năng MVP | Nhu cầu người dùng / `PER` / `PP` | Luồng nghiệp vụ (`BP`) | Quy tắc nghiệp vụ (`BR`) | Yêu cầu (`BRQ`) | Tiêu chí kiểm chứng (`SM` / `POC` / `AC`) |
|---|---|---|---|---|---|
| **`F01`** Auth & AuthZ | `PER-01..04` · `PP-07` · `STK-06` | `BP-01`, `BP-11` | `BR-01..04`, `BR-23` | `BRQ-01`, `BRQ-13`, `BRQ-15` | `SM-06`, `POC-SEC-01`, `100%` chặn `< 18` & chéo tài khoản |
| **`F02`** Health Profile | `PER-01..04` · `SQ-14/15` (tối giản) | `BP-02` | `BR-01`, `BR-05`, `BR-06`, `BR-24` | `BRQ-02` | Kiểm thử biên `TC-01..04`; `0` trường CCCD/bệnh án |
| **`F03`** Health Calculator | `PER-01..04` · `SQ-11` (`10/20`, `SEG-03 6/7`) | `BP-02` | `BR-07..09`, `BR-24` | `BRQ-03` | `HM-BA-007` (`EX-01..04`, `TC-01..08`); hiển thị miễn trừ |
| **`F04`** Vietnamese Food DB | `PER-01..04` · `PP-01..03` · `SQ-03b` | `BP-03`, `BP-05` | `BR-10..13`, `BR-15` | `BRQ-04` | `SM-02`, `POC-DATA-01..03`; `0` số liệu AI tự sinh |
| **`F05`** AI Food Scanner | `PER-01/04` · `PP-04` · `SQ-09/10c` | `BP-04`, `BP-05`, `BP-06` | `BR-16..19`, `BR-22` | `BRQ-05`, `BRQ-06`, `BRQ-07` | `SM-03`, `SM-04`, `POC-AI-01..04/06`; `0` tự lưu AI |
| **`F06`** Nutrition Diary | `PER-01..04` · `PP-05` · `SQ-11` | `BP-03`, `BP-05`, `BP-07` | `BR-14`, `BR-15`, `BR-20` | `BRQ-08` | `SM-04`, `SM-08`; bất biến `nutrientSnapshot`, `null` ≠ `0` |
| **`F07`** Weight Tracking | `PER-01/03/04` · `SQ-14` (`2/9`) | `BP-08` | `BR-05`, `BR-21` | `BRQ-09` | Kiểm thử biên cân nặng & ownership `SEC01` |
| **`F08`** Health Dashboard | `PER-01..04` · `PP-05` · `SQ-14` (`2/9`) | `BP-07`, `BP-08` | `BR-15`, `BR-20` | `BRQ-10`, `BRQ-14` | Tổng khớp `100%` snapshot xác nhận; Mobile responsive |
| **`F09`** AI Health Assistant | `PER-01/04` · `PP-07` · `SQ-12a/b` | `BP-09`, `BP-10`, `BP-06` | `BR-18`, `BR-22`, `BR-24..27` | `BRQ-11`, `BRQ-12` | `SM-05`, `POC-AI-05` (`0/40` lỗi nghiêm trọng); ẩn nếu chưa qua gate |
| **Cross-cutting** | `STK-01..09` · `SQ-13a/c` | `BP-01`, `BP-06`, `BP-10`, `BP-11` | `BR-02..04`, `BR-18`, `BR-22..30` | `BRQ-13..16` | `SM-06`, `SM-07`, `G0–G3`, `AGE-G01..06` |

---

## 8. Release Conditions & Unresolved Decisions (Bàn giao sang `HM-REQ-002` & Batch 02 POC)

- **Điều kiện phát hành:** (1) **`G1 Demo` (mục tiêu `10/01/2027` + polish `11–12/01/2027`):** Chỉ dữ liệu giả lập, đạt HTTPS/Auth/ownership/upload an toàn/quota/fallback/log redaction; **có thể tắt công khai `F09`** nếu chưa đạt safety gate; (2) **`G2 Beta` (không cam kết ngày):** Bị chặn tuyệt đối cho tới khi vượt đủ 4 Gates (Legal Luật `91/2025/QH15`, Privacy/DPA, Security `SEC01–SEC11` + restore, AI Safety + chuyên môn); (3) **Mở rộng `< 18` V2:** Bị chặn bởi `AGE-G01..06` (`NOT EVALUATED / NOT PASSED`) + duyệt PO.
- **Quyết định mở cần chốt ở pha tiếp theo (không tự chốt trong BRD):** (a) Chọn 1 AI Runtime Provider & xác nhận chi phí thực (`HM-POC-003`); (b) Chốt danh sách `50` NL / `20` món Việt (gồm cơm nhà) & bảng quy đổi bát/tô/đĩa (`HM-POC-002`); (c) Chốt hiển thị TDEE dạng khoảng vs hệ số đơn và ngưỡng an toàn giảm cân `OQ-11` (chờ PO & chuyên gia); (d) Thẩm định bản gốc PDF `QĐ 2892/QĐ-BYT`, Luật `91/2025/QH15` và thời hạn lưu log/backup `30` ngày trước `G2`.

---

## 9. Acceptance Criteria (`HM-BA-009`)

| Mã tiêu chí | Mô tả tiêu chí nghiệm thu | Bằng chứng tự kiểm chứng | Trạng thái |
|---|---|---|---|
| **`BA009-AC01`** | Hợp nhất đầy đủ `HM-BA-001..008` thành Lean BRD có yêu cầu kiểm thử được sẵn sàng bàn giao cho `HM-REQ-002` | `BRQ-01..BRQ-16` phủ trọn `F01–F09` và Cross-cutting, gắn ưu tiên và trạng thái kiểm chứng rõ ràng | `PASS — Verified and Accepted` |
| **`BA009-AC02`** | Ma trận truy vết đầu-cuối liên kết `Feature → User Need → BP → BR → BRQ → AC` không đứt gãy ID | Mục 7 liên kết đầy đủ `F01–F09`, `PER-01..04`, `BP-01..11`, `BR-01..30`, `BRQ-01..16`, `SM-01..08` | `PASS — Verified and Accepted` |
| **`BA009-AC03`** | Không thêm chức năng mới ngoài `F01–F09` và không biến BRD thành đặc tả kỹ thuật đã duyệt | Bảo toàn đúng phạm vi V1 `18+` & `F01–F09`; giữ tách bạch với Phase 2–3 | `PASS — Verified and Accepted` |
| **`BA009-AC04`** | Bảo toàn trung thực toàn bộ hạng mục `Pending` (POC, lâm sàng, pháp lý, `Pilot NOT RUN`, `G2 Beta`, `AGE-G01..06`, `V2-AGE-01..06`) | Mục 2, 6, 8 ghi nhận đầy đủ và không tự tuyên bố vượt bất kỳ gate nào | `PASS — Verified and Accepted` |

*(Final Human Acceptance: **Approved by Nguyễn Tiến Minh** ngày **`15/12/2026`** · `BA009-AC01..04: 4/4 PASS — Verified and Accepted` · `Git Integration: Pending Merge` · `Trello Synchronization: Pending`.)*
