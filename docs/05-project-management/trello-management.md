# HealthMate AI Vietnam — Trello Management Plan

| Thuộc tính | Giá trị |
|---|---|
| Mã tài liệu | HM-SETUP-004 |
| Phiên bản | 1.2 |
| Ngày | 14/12/2026 |
| Project Owner | Nguyễn Tiến Minh |
| Tên Board mục tiêu | `HealthMate AI Vietnam` |
| Trạng thái Board thực tế | `Planned` *(chưa tạo trên Trello — chỉ hoàn tất sau khi tạo và nghiệm thu thực tế)* |
| Ngữ cảnh vận hành | Solo Developer · Trello Free · Agentic Coding + Spec-Driven Development |

> Tài liệu này quy định cấu trúc Trello Board, hệ thống nhãn, quy ước độ ưu tiên, giới hạn WIP, mẫu Task Card 17 trường và Backlog khởi tạo cho HealthMate AI Vietnam. Quy tắc đặt tên nhánh Git, Conventional Commits và checklist Pull Request được quản trị tập trung tại [github-governance.md](github-governance.md) (không lặp lại chi tiết tại đây).

---

## 1. Cấu trúc Board & 7 Lists

Board **`HealthMate AI Vietnam`** sử dụng đúng **7 Lists** theo luồng `Backlog → Ready → In Progress → Review → Testing → Done` (và nhánh tạm dừng `Blocked`):

| # | List | Mục đích | Entry Criteria | Exit Criteria | WIP Limit |
|---|---|---|---|---|---|
| 1 | **Backlog** | Kho lưu trữ toàn bộ Epic và Task theo Roadmap | Có Task ID, Title, Objective sơ bộ và Domain Label | Đã làm rõ Scope, Dependencies và Acceptance Criteria | Không giới hạn |
| 2 | **Ready** | Hàng đợi task đã đủ điều kiện triển khai ngay | Không bị chặn dependency, đã chốt Approved Scope & AC | PO chọn kéo sang `In Progress` để bắt đầu bước `Read Context → Plan` | **Tối đa 3–5 cards** |
| 3 | **In Progress** | Task đang được PO và AI Coding Agent thực thi | Đã bắt đầu lập Plan hoặc đã có `Human Approval` cho Plan | Hoàn thành deliverable đúng phạm vi, sẵn sàng đối chiếu | **Tối đa 1 card** |
| 4 | **Review** | Chờ PO đọc diff/tài liệu, đối chiếu AC và nghiệm thu nội dung | Agent đã nộp `Report` và diff sạch (hoặc mở PR) | PO hoàn tất review thủ công (AI review không thay thế human review) | **Tối đa 2 cards** |
| 5 | **Testing** | Thực thi kiểm thử kỹ thuật (Unit/Integration/API/Security/AI Eval) hoặc xác minh tĩnh | Deliverable đã hoàn thành và sẵn sàng kiểm chứng | Ghi nhận đầy đủ bằng chứng kiểm thử trung thực (`PASS/FAIL/BLOCKED/NOT RUN/N/A`) | **Tối đa 1–2 cards** |
| 6 | **Blocked** | Task tạm dừng do dependency, quyết định mở của PO, pháp lý hoặc lỗi kỹ thuật | Ghi rõ nguyên nhân chặn, người gỡ chặn và điều kiện tiếp tục | Gỡ được điểm nghẽn → trả về `Ready` hoặc `In Progress` | **Cảnh báo nếu > 2 cards hoặc > 3 ngày** |
| 7 | **Done** | Task hoàn tất Definition of Done (`AGENTS.md` mục 13) | PO đã ký `Human Acceptance`, PR đã Squash & Merge (nếu có file/code) và nhánh đã xóa | Đóng card lưu vết lịch sử; phát sinh mới tạo card mới | Không giới hạn |

### Quy ước luồng di chuyển theo loại task
- **Task Tài liệu / Planning / Governance** *(không có mã nguồn/test tự động)*: `Ready → In Progress → Review → Done` (ghi rõ bằng chứng kiểm tra tĩnh/link/diff trong mục `Testing Evidence`; không bắt buộc đi vòng qua `Testing` một cách hình thức).
- **Task POC / Mã nguồn / DevOps / Security**: `Ready → In Progress → Testing ↔ Review → Done` (bắt buộc hoàn tất cả bằng chứng kiểm thử lẫn PO review diff thủ công trước khi chuyển sang `Done`).

---

## 2. Hệ thống 13 Domain Labels

Giữ gọn đúng **13 Domain Labels** chuẩn trên Trello Free để tránh nhiễu màu sắc:

| Label | Màu gợi ý | Phạm vi sử dụng |
|---|---|---|
| `Discovery` | Sky (Xanh dương nhạt) | Nghiên cứu Phase 0 (`D01–D07`) và hoạt động khảo sát/kiểm chứng nguồn |
| `Business Analysis` | Purple (Tím) | Tài liệu BA Phase 1, quy trình và quy tắc nghiệp vụ |
| `Requirements` | Blue (Xanh lam) | Đặc tả yêu cầu SRS, User Stories, GitHub Spec Kit |
| `Architecture` | Dark Blue (Xanh đậm) | Kiến trúc hệ thống, Modular Monolith, API Contract, POC Spec |
| `UI/UX` | Pink (Hồng) | Wireframe, User Flows, Figma, UI/UX Pro Max, Kombai |
| `Frontend` | Teal (Xanh ngọc) | React, TypeScript, Tailwind CSS |
| `Backend` | Green (Xanh lá) | Java, Spring Boot, Spring Security, JPA, REST API |
| `AI` | Orange (Cam) | Spring AI, Food Scanner, F09 Assistant, Prompt, `POC-AI` |
| `Database` | Yellow (Vàng) | MySQL, Flyway, bảng thực phẩm/công thức và `nutrientSnapshot` |
| `DevOps` | Black / Dark Gray | Docker, Caddy, Linux VPS, CI/CD, GitHub Governance |
| `Security` | Red (Đỏ) | `SEC01–SEC11`, Privacy, Legal, Guardrails, Auth |
| `Testing` | Lime (Xanh chanh) | Unit/Integration/API/Security/AI Eval/UAT |
| `Documentation` | Light Gray (Xám nhạt) | README, Roadmap, Trello Guide, Governance |

---

## 3. Quy ước Priority (`P0–P3`) & WIP Limits cho Solo Developer

### 3.1. Priority `P0–P3` (Option A — Đã phê duyệt)
- **Cách hiển thị trên Trello Free:** Không tạo thêm 4 label màu; biểu diễn Priority bằng **tiền tố trong tiêu đề Card** (ví dụ: `[P0] HM-BA-008 — Business Rules`) kết hợp trường **Priority** trong Card Description để dễ lọc nhanh bằng ô tìm kiếm Trello.
- **Định nghĩa mức ưu tiên:**
  - **`P0` (Critical / Blocker):** Bảo mật P0 (`SEC01–SEC11`), AI Safety gate, điều kiện tiên quyết chặn toàn bộ pha sau hoặc sự cố nghiêm trọng.
  - **`P1` (High / Core MVP):** Chức năng cốt lõi MVP (`F01–F08`), yêu cầu xuyên suốt và tài liệu pha bắt buộc.
  - **`P2` (Medium / Secondary MVP):** Hạng mục triển khai sau cốt lõi (`F09` sau `F01–F08`, cải thiện UX).
  - **`P3` (Low / Post-MVP):** Hạng mục tối ưu chưa cấp bách hoặc V2/V3.

### 3.2. Kỷ luật WIP Limits cho Solo Developer
- **`In Progress <= 1`:** Bảo vệ ngữ cảnh làm việc của Solo Developer và AI Coding Agent, tránh xung đột nhánh Git và ngăn tích tụ thay đổi ngoài tầm kiểm soát.
- **`Review <= 2`:** Ngăn tồn đọng diff chờ PO đọc review thủ công.
- **Liên kết 2 chiều Trello ↔ GitHub:** Mọi card có thay đổi file/code phải gắn Task ID `HM-<PHASE>-<NNN>` vào tên nhánh và mục `1. Task ID` + `2. Trello Card` của Pull Request theo chuẩn tại [github-governance.md](github-governance.md).

---

## 4. Task Card Template (17 trường chuẩn)

Sao chép mẫu dưới đây vào phần Description của mỗi Trello Card (không yêu cầu mọi task phải có mã nguồn hoặc test tự động):

```markdown
### 1. Task ID
`HM-<PHASE>-<NNN>`

### 2. Title
`[P0|P1|P2|P3] HM-<PHASE>-<NNN> — <Tiêu đề ngắn gọn>`

### 3. Objective
<Mục tiêu và giá trị đầu ra của task (1–3 câu).>

### 4. Context
- Tài liệu nguồn liên quan: `<đường dẫn tương đối trong repo>`
- Phạm vi chức năng: `<F01–F09 / Cross-cutting / Governance / Infra>`

### 5. Dependencies
- Phụ thuộc vào task/quyết định: `<Task ID hoặc None>`
- Điều kiện tiên quyết đã đạt: `<Có / Chưa>`

### 6. Approved Scope
- <Phạm vi công việc ĐƯỢC PHÉP thực hiện>

### 7. Out of Scope
- <Phạm vi công việc KHÔNG thực hiện để tránh scope creep>

### 8. Deliverables
- [ ] `<File tài liệu / thiết kế / mã nguồn / báo cáo kiểm chứng>`

### 9. Acceptance Criteria
- [ ] `AC-01:` <Tiêu chí kiểm chứng đo lường được>
- [ ] `AC-02:` <Tiêu chí kiểm chứng đo lường được>

### 10. Testing Evidence
> Không bắt buộc mọi task phải có code hoặc test tự động. Ghi trạng thái trung thực: `PASS` | `FAIL` | `BLOCKED` | `NOT RUN` | `N/A`.
- **Automated Test (Unit/Integration/API/Security/AI Eval):** `<Trạng thái>` — `<lệnh & tóm tắt hoặc lý do N/A>`
- **Manual / Document Verification (Link/Diff/Checklist):** `<Trạng thái>` — `<chi tiết>`

### 11. Estimated Effort
`<ví dụ: 0.5 ngày / 2 giờ>`

### 12. Actual Effort
`<điền khi hoàn tất>`

### 13. Priority
`<P0 | P1 | P2 | P3>`

### 14. Git Branch
`<type>/<task-id>-<short-kebab-description>` hoặc `N/A`

### 15. Pull Request
`<URL Pull Request>` hoặc `N/A`

### 16. Known Limitations
- `<Giả định TBD, Pending Validation, giới hạn kiểm thử hoặc None>`

### 17. Project Owner Acceptance
- [ ] PO đã review toàn bộ deliverables / `git diff` thủ công (AI review không thay thế)
- [ ] Xác nhận đạt Acceptance Criteria & Definition of Done
- **Người duyệt:** Nguyễn Tiến Minh | **Ngày duyệt:** `<DD/MM/YYYY>`
```

---

## 5. Initial Trello Backlog

### 5.1. Danh sách 23 Card cấp cao cho toàn bộ 11 giai đoạn Roadmap

Không phân rã hàng trăm task phát triển chi tiết trước khi có Requirements; các pha sau Phase 1 được theo dõi ở mức Epic/Milestone Card:

| # | Task ID | Tiêu đề Card cấp cao | Giai đoạn | Labels | Priority | Cột Trello khởi tạo & Ghi chú trạng thái |
|---|---|---|---|---|---|---|
| 1 | `HM-DISC-000` | `[P0] HM-DISC-000 — Phase 0 Discovery & Feasibility Package (D01–D07)` | Phase 0 | `Discovery`, `Documentation` | P0 | **Done** (`CONDITIONAL GO`, `10/12/2026`) |
| 2 | `HM-SETUP-001` | `[P0] HM-SETUP-001 — Establish Repository Governance (AGENTS.md)` | Setup | `Documentation`, `Security` | P0 | **Done** |
| 3 | `HM-SETUP-002` | `[P1] HM-SETUP-002 — Experimental Local Guardrails Evaluation (.agents/)` | Setup | `Security`, `Testing` | P1 | **Done** *(Kết quả: Evaluation Completed — Activation NO-GO; Hook Disabled, Task Scope NONE; không chặn pha tiếp theo)* |
| 4 | `HM-SETUP-003` | `[P0] HM-SETUP-003 — GitHub Governance & Repository Settings` | Setup | `DevOps`, `Security`, `Documentation` | P0 | **Done** *(Documents Done, PR `#1` merged `814390e`, Ruleset `protect-main` Active theo bằng chứng giao diện PO; giới hạn: GitHub Settings PO-confirmed nhưng chưa kiểm thử độc lập toàn bộ enforcement)* |
| 5 | `HM-SETUP-004` | `[P1] HM-SETUP-004 — Public README, Project Roadmap & Trello Governance` | Setup | `Documentation` | P1 | **In Progress** *(Chỉ đưa vào **Done** sau khi tài liệu đã merge PR và Trello Board được tạo & nghiệm thu thực tế)* |
| 6 | `HM-BA-000` | `[P1] HM-BA-000 — [EPIC] Phase 1: Business Analysis` | Phase 1 | `Business Analysis`, `Documentation` | P1 | **Backlog** *(Epic cha quản lý 9 task con `HM-BA-001..009`; **không tính effort trùng** với 9 task con)* |
| 7 | `HM-POC-001` | `[P0] HM-POC-001 — Technical POC Specification & PO Approval Gate` | Technical POC | `Architecture`, `AI`, `Security` | P0 | **Backlog** *(Phải duyệt trước khi chạy POC)* |
| 8 | `HM-POC-002` | `[P0] HM-POC-002 — Execute Nutrition Data POC (POC-DATA-01..03)` | Technical POC | `Database`, `Testing` | P0 | **Backlog** |
| 9 | `HM-POC-003` | `[P0] HM-POC-003 — Execute AI Vision & Safety POC (POC-AI-01..06)` | Technical POC | `AI`, `Testing`, `Security` | P0 | **Backlog** |
| 10 | `HM-POC-004` | `[P0] HM-POC-004 — Execute Security Isolation & Log Redaction POC (POC-SEC-01)` | Technical POC | `Security`, `Backend`, `Testing` | P0 | **Backlog** |
| 11 | `HM-REQ-001` | `[P1] HM-REQ-001 — Security Evaluation & Setup GitHub Spec Kit` | Phase 2 | `Requirements`, `Security`, `DevOps` | P1 | **Backlog** |
| 12 | `HM-REQ-002` | `[P0] HM-REQ-002 — MVP Requirements Specification (F01–F09 & Cross-cutting)` | Phase 2 | `Requirements`, `Documentation` | P0 | **Backlog** |
| 13 | `HM-ARCH-001` | `[P0] HM-ARCH-001 — Modular Monolith Architecture & AI Adapter Design` | Phase 3 | `Architecture`, `Backend`, `AI` | P0 | **Backlog** |
| 14 | `HM-ARCH-002` | `[P0] HM-ARCH-002 — Database ERD, Flyway & Nutrient Snapshot Design` | Phase 3 | `Architecture`, `Database` | P0 | **Backlog** |
| 15 | `HM-ARCH-003` | `[P0] HM-ARCH-003 — Shared Web/Mobile REST API & Security Architecture` | Phase 3 | `Architecture`, `Security`, `Backend` | P0 | **Backlog** |
| 16 | `HM-UI-001` | `[P1] HM-UI-001 — UI/UX Design (UI/UX Pro Max + Kombai + Figma)` | Phase 4 | `UI/UX`, `Security`, `Documentation` | P1 | **Backlog** |
| 17 | `HM-DEV-001` | `[P0] HM-DEV-001 — Evaluate Superpowers & Bootstrap Local Skeleton (G0)` | Phase 5 | `DevOps`, `Backend`, `Frontend`, `Database` | P0 | **Backlog** *(Thẩm định & thiết lập Superpowers trước khi viết code Phase 5)* |
| 18 | `HM-DEV-002` | `[P1] HM-DEV-002 — [EPIC] Core Web MVP Development (F01–F08 & Cross-cutting)` | Phase 5 | `Frontend`, `Backend`, `Database`, `AI`, `Security` | P1 | **Backlog** *(Phân rã chi tiết sau Phase 2–3)* |
| 19 | `HM-DEV-003` | `[P2] HM-DEV-003 — Implement F09 AI Health Assistant (Post-F01–F08)` | Phase 5 | `AI`, `Backend`, `Frontend`, `Security` | P2 | **Backlog** *(Chỉ chạy sau `F01–F08` ổn định; ẩn mặc định)* |
| 20 | `HM-QA-001` | `[P0] HM-QA-001 — Full Testing, Security Audit (SEC01–SEC11) & AI Eval` | Phase 6 | `Testing`, `Security`, `AI` | P0 | **Backlog** |
| 21 | `HM-OPS-001` | `[P1] HM-OPS-001 — VPS Deployment & G1 Demo Release (Synthetic Data)` | Phase 7 | `DevOps`, `Security`, `Testing` | P1 | **Backlog** *(Có thể giới hạn `F01–F08` nếu `F09` chưa đạt an toàn)* |
| 22 | `HM-OPS-002` | `[P0] HM-OPS-002 — Legal, Privacy, Security & AI Safety Gates + G2 Beta UAT` | Phase 7 | `Security`, `AI`, `Testing`, `DevOps` | P0 | **Backlog** *(Không mở G2 Beta nếu chưa vượt đủ 4 Gates)* |
| 23 | `HM-FUT-001` | `[P3] HM-FUT-001 — Post-MVP V2/V3 Maintenance & Mobile Backlog` | Future | `Architecture`, `AI`, `Frontend` | P3 | **Backlog** *(Bảo toàn toàn bộ V2/V3 hiện có và ghi nhận thêm định hướng nghiên cứu mở rộng đa độ tuổi V2 `V2-AGE-01..06` + cổng `AGE-G01..AGE-G06` ở trạng thái **`NOT APPROVED FOR DEVELOPMENT`**, chỉ xem xét sau `G2 Beta` và phê duyệt mới của PO — không tạo mã thẻ trùng lặp)* |

### 5.2. Kế hoạch chi tiết 9 Card cho Phase 1: Business Analysis (`HM-BA-001..009`)

Tất cả 9 card con thuộc Epic cha **`HM-BA-000`** (ước lượng effort tính trực tiếp trên 9 card con, không cộng trùng vào `HM-BA-000`). Chưa triển khai trong `HM-SETUP-004`.

| Task ID | Tiêu đề | Deliverable dự kiến | Dependencies | Labels | Priority | Effort dự kiến |
|---|---|---|---|---|---|---|
| `HM-BA-001` | `[P1] HM-BA-001 — Problem Statement & Value Proposition` | `docs/01-business-analysis/problem-statement.md` | `HM-SETUP-004` | `Business Analysis`, `Documentation` | P1 | 0.5 ngày |
| `HM-BA-002` | `[P1] HM-BA-002 — Target Audience & Inclusion/Exclusion Criteria` | `docs/01-business-analysis/target-audience.md` | `HM-BA-001` | `Business Analysis`, `Documentation` | P1 | 0.5 ngày |
| `HM-BA-003` | `[P1] HM-BA-003 — User Survey (5–10 Vietnamese Adults)` | Kế hoạch & bảng câu hỏi khảo sát + tổng hợp kết quả ẩn danh do PO thu thập *(không tự bịa dữ liệu khảo sát)* | `HM-BA-002` | `Business Analysis`, `Discovery` | P1 | 1–2 ngày *(PO thực hiện)* |
| `HM-BA-004` | `[P1] HM-BA-004 — User Personas & Pain Points` | `docs/01-business-analysis/user-personas.md` *(phân biệt rõ giả thuyết với dữ liệu khảo sát thực tế)* | `HM-BA-002`, `HM-BA-003` | `Business Analysis`, `Documentation` | P1 | 0.5 ngày |
| `HM-BA-005` | `[P1] HM-BA-005 — Stakeholder Analysis & Legal/Safety Touchpoints` | `docs/01-business-analysis/stakeholder-analysis.md` | `HM-BA-001` | `Business Analysis`, `Security` | P1 | 0.5 ngày |
| `HM-BA-006` | `[P0] HM-BA-006 — End-to-End Business Processes` | `docs/01-business-analysis/business-process.md` *(Onboarding/Consent, Food Scanner + Manual Fallback, Diary/Weight, Data Rights, 115 Triage)* | `HM-BA-002`, `HM-BA-005` | `Business Analysis`, `Documentation` | P0 | 1 ngày |
| `HM-BA-007` | `[P0] HM-BA-007 — Health Formula Research (F03 BMI & BMR)` | Báo cáo đối chiếu nguồn chuẩn BMI VN/châu Á & Mifflin-St Jeor *(không đánh dấu `Validated` nếu chưa có nguồn phù hợp và bằng chứng kiểm chứng)* | `HM-BA-002` | `Business Analysis`, `Discovery` | P0 | 0.5–1 ngày |
| `HM-BA-008` | `[P0] HM-BA-008 — Business Rules` | `docs/01-business-analysis/business-rules.md` *(công thức dinh dưỡng, `null`/snapshot, quota, consent/privacy, AI safety/115)* | `HM-BA-006`, `HM-BA-007` | `Business Analysis`, `Security`, `AI` | P0 | 1 ngày |
| `HM-BA-009` | `[P0] HM-BA-009 — Consolidated Business Requirements (BRD)` | `docs/01-business-analysis/business-requirements.md` *(tổng hợp truy vết `F01–F09` + Cross-cutting + Out-of-Scope)* | `HM-BA-001..008` | `Business Analysis`, `Requirements`, `Documentation` | P0 | 1 ngày |

### 5.3. Luồng quản trị Change Request (`HM-CR-001A..D`) & Phân tách trạng thái đề xuất

Theo chiến lược quản trị thay đổi tại [HM-CR-001-all-age-strategy.md](change-requests/HM-CR-001-all-age-strategy.md), chuỗi thẻ Change Request trên Trello Board hiện có (`https://trello.com/b/WNKOLSLf/healthai`, **không tạo thẻ trùng lặp**) được tổ chức theo 4 bước tuần tự (không thay đổi 7 Lists, 13 Labels, WIP limits hay mẫu 17 trường):

| Task ID | Vai trò trong vòng đời `HM-CR-001` | Phụ thuộc | Chuyển trạng thái đề xuất *(Recommended Transition — không đồng nghĩa trạng thái đã xác minh trực tiếp trên Trello)* |
|---|---|---|---|
| **`HM-CR-001A`** | Impact Analysis (All-Age Product Strategy) | Quyết định Option B của PO | Đề xuất trạng thái `Done` sau khi PO phê duyệt báo cáo tác động |
| **`HM-CR-001B`** | Change Specification | `HM-CR-001A` PO Approved | Đề xuất trạng thái `Done` sau khi PO phê duyệt đặc tả ngày `14/12/2026` |
| **`HM-CR-001C`** | Controlled Documentation Update (`7` tệp) | `HM-CR-001B` PO Approved | Đề xuất chuyển `Review` sau khi hoàn tất triển khai tài liệu và tự kiểm tra sơ bộ |
| **`HM-CR-001D`** | Verification & Final Acceptance | `HM-CR-001C` hoàn tất | Giữ phụ thuộc sau `HM-CR-001C`; chỉ chuyển `Done` sau khi vượt đủ `CR-AC-01..11`, PO ký Final Human Acceptance và hoàn tất tích hợp Git |

> **Phân tách trạng thái thực tế trên Trello:** Tài liệu này chỉ mô tả luồng chuyển đổi đề xuất; AI Coding Agent không truy cập hay cập nhật trực tiếp Trello Board. Trạng thái thực tế của các thẻ trên board do Project Owner trực tiếp quản lý và xác nhận.

### 5.4. Quy ước vận hành Fast-Track Batch *(PO phê duyệt ngày `14/12/2026`)*

Để tăng tốc hướng tới mục tiêu **`V1 G1 Demo` (`10/01/2027`)** + polish **`11–12/01/2027`** theo [project-roadmap.md](project-roadmap.md) Mục 5.1 mà không làm suy giảm kỷ luật kiểm chứng hay an toàn:
- **Bảo toàn cấu trúc thẻ gốc:** Giữ nguyên toàn bộ 7 Lists, 13 Domain Labels, mẫu 17 trường, danh sách Task IDs (`HM-BA-001..009`, `HM-POC-*`, `HM-REQ-*`, `HM-ARCH-*`, `HM-UI-*`, `HM-DEV-*`, `HM-QA-*`, `HM-OPS-*`), Priority, Dependencies và Acceptance Criteria riêng của từng thẻ.
- **Ngoại lệ gộp Batch có kiểm soát:** Khi và chỉ khi Project Owner phê duyệt tường minh một kế hoạch Batch *(ví dụ Batch 01 gộp `HM-BA-006..009`)*, cho phép triển khai các thẻ cùng batch trên **1 nhánh Git, 1 vòng kiểm chứng tổng hợp, 1 vòng PO Acceptance và 1 Pull Request** (thay vì mở PR rời cho từng thẻ), trong khi vẫn báo cáo trạng thái AC độc lập theo từng Task ID. Ngoại lệ này không sửa đổi vĩnh viễn `AGENTS.md` hay quy tắc WIP chuẩn (`In Progress <= 1`) cho các task lẻ ngoài batch.
- **Khung lịch Fast-Track tham chiếu:** Batch 01 (`14–16/12/2026`), Batch 02 (`14–18/12/2026`), Batch 03 (`16–19/12/2026`), Batch 04 (`19–20/12/2026`), Batch 05 (`21–31/12/2026`), Batch 06 (`01–07/01/2027`), Batch 07 (`08–10/01/2027`), Final Polish (`11–12/01/2027`). `G2 Beta` vẫn có điều kiện và chưa có ngày phát hành cam kết; PO cập nhật trạng thái thẻ Trello thủ công sau mỗi lần nghiệm thu/merge PR.

---

## 6. Known Limitations & Bảo trì

- **Trello Board chưa tạo thực tế:** Tài liệu này là thiết kế chuẩn; trạng thái `HM-SETUP-004` chỉ được chuyển sang `Done` sau khi PR tài liệu đã merge vào `main` và PO đã khởi tạo, kiểm tra Trello Board `HealthMate AI Vietnam` trên thực tế.
- **Giới hạn Trello Free:** WIP Limits và Priority `P0–P3` không có cơ chế cưỡng chế tự động trên gói miễn phí; PO duy trì kỷ luật thông qua rà soát định kỳ hàng tuần (Weekly Review).
- **Doc drift ngoài phạm vi `HM-SETUP-004`:** Hai điểm lệch trạng thái nhỏ tại `docs/05-project-management/github-governance.md` (Bảng 6) và `.agents/README.md` (Mục 5) được ghi nhận để xử lý có kiểm soát trong một tác vụ cập nhật tài liệu riêng sau khi `HM-SETUP-004` hoàn tất.

---

## Lịch sử thay đổi

| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| 1.0 | 10/12/2026 | Khởi tạo kế hoạch vận hành Trello Board, 7 Lists, 13 Labels, Card Template 17 trường, 23 Card cấp cao và 9 Card Phase 1 BA (`HM-SETUP-004`). |
| 1.1 | 14/12/2026 | Cập nhật theo `HM-CR-001C`: bổ sung Mục 5.3 tài liệu hóa luồng `HM-CR-001A..D` và ghi nhận định hướng nghiên cứu mở rộng đa độ tuổi V2 (`V2-AGE-01..06`, `AGE-G01..06`, `NOT APPROVED FOR DEVELOPMENT`) trong `HM-FUT-001`; tách bạch trạng thái đề xuất với trạng thái thực tế trên Trello; giữ nguyên 7 Lists, 13 Labels, WIP limits, mẫu 17 trường và `HM-BA-001..009`. |
| 1.2 | 14/12/2026 | Bổ sung thu hẹp Mục 5.4 ghi nhận quy ước vận hành Fast-Track Batch và khung lịch `14/12/2026–12/01/2027` theo phê duyệt PO ngày `14/12/2026`; bảo toàn toàn bộ Task IDs, Priority, Dependencies, AC, 7 Lists, 13 Labels và bản ghi lịch sử. |
