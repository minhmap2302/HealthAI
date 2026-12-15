# HealthMate AI Vietnam — Project Roadmap

| Thuộc tính | Giá trị |
|---|---|
| Mã tài liệu | HM-SETUP-004 |
| Phiên bản | 1.2 |
| Ngày | 14/12/2026 |
| Project Owner | Nguyễn Tiến Minh |
| Tài liệu nguồn | `AGENTS.md`, `docs/00-discovery/feasibility-report.md` (D07), `docs/05-project-management/change-requests/HM-CR-001-all-age-strategy.md` (`HM-CR-001`) |
| Trạng thái | Updated via Fast-Track Batch 01 (`14/12/2026` — Scheduling Sync) — Accepted by PO (`15/12/2026`) — Pending Merge |

> Tài liệu này theo dõi lộ trình 11 giai đoạn, các cổng phát hành (Release Gates `G0–G3`), tiêu chí chuyển pha và rủi ro tiến độ của HealthMate AI Vietnam. Tài liệu mang tính bổ trợ cho `AGENTS.md` và không ghi đè quyết định của Project Owner hoặc phạm vi MVP (`F01–F09`) đã phê duyệt tại D07.

---

## 1. Nguyên tắc quản trị lộ trình

- **Chiến lược phát hành:** **Web MVP trước, Mobile sau** (dùng chung REST API); ưu tiên hoàn thiện **G1 Demo** (dữ liệu giả lập) trước khi tiến tới **G2 Beta** (20 người dùng thật).
- **Trình tự phát triển MVP:** Triển khai và ổn định **`F01–F08`** cùng các yêu cầu xuyên suốt (consent, xem/sửa/xuất/xóa dữ liệu, bảo mật P0 `SEC01–SEC11`, quota AI, manual fallback) trước; chỉ triển khai **`F09` (AI Health Assistant)** sau khi `F01–F08` ổn định và **không mở công khai nếu chưa đạt safety gate**.
- **Tách bạch trạng thái:** Phân biệt rõ **Done**, **In Progress**, **Planned**, **Blocked** và **Evaluation Done / Activation Blocked (NO-GO)**.
- **Không để Guardrails cục bộ chặn lộ trình:** Trạng thái `Experimental — Disabled — NO-GO for activation` của `HM-SETUP-002` (`.agents/`) **không** chặn các pha phát triển tiếp theo; dự án kiểm soát rủi ro bằng `AGENTS.md`, GitHub Flow + PR, Human Approval và Human Review thủ công.
- **Kỷ luật ngân sách & phạm vi:** Giữ nguyên trần ngân sách vận hành dự kiến **`500.000 VNĐ/tháng`** (`Pending Validation`, MVP miễn phí). Nếu phát sinh rủi ro vượt ngân sách hoặc tiến độ, giảm phạm vi tính năng thay vì bỏ qua kiểm soát bảo mật P0 hoặc an toàn y tế.

---

## 2. Sơ đồ lộ trình 11 giai đoạn

```mermaid
flowchart TD
    P0["1. Phase 0: Discovery & Feasibility (Done)"] --> SETUP["2. Agentic Environment Setup (In Progress)"]
    SETUP --> P1["3. Phase 1: Business Analysis (Planned)"]
    P1 --> POC["4. Technical POC: DATA / AI / SEC (Planned)"]
    POC --> P2["5. Phase 2: Requirements + GitHub Spec Kit (Planned)"]
    P2 --> P3["6. Phase 3: System Design (Planned)"]
    P3 --> P4["7. Phase 4: UI/UX + UI/UX Pro Max + Kombai + Figma (Planned)"]
    P4 --> P5["8. Phase 5: Development + Superpowers (F01..F08 → F09, Planned)"]
    P5 --> P6["9. Phase 6: Testing & Security (Planned)"]
    P6 --> P7["10. Phase 7: Deployment & UAT (G1 Demo → G2 Beta, Planned)"]
    P7 --> FUT["11. Future: Maintenance, G3 & Mobile V2/V3 (Planned)"]
```

---

## 3. Chi tiết 11 giai đoạn phát triển

| # | Giai đoạn | Trạng thái | Phạm vi & Đầu ra chính | Điều kiện chuyển pha (Exit Gate) |
|---|---|---|---|---|
| 1 | **Phase 0: Discovery & Feasibility** | **Done** | 7 tài liệu `D01–D07` trong `docs/00-discovery/` (Open-source, Competitor, Nutrition Data, AI, Cost, Security/Legal, Feasibility). | PO phê duyệt định hướng **`CONDITIONAL GO`** và phạm vi `F01–F09` ngày `10/12/2026` *(Đã đạt)*. |
| 2 | **Agentic Environment Setup** | **In Progress** | • `HM-SETUP-001` (`AGENTS.md`): **Done**.<br>• `HM-SETUP-002` (Local Guardrails `.agents/`): **Evaluation Done** — Activation **Blocked / NO-GO** (Hook Disabled, Task Scope NONE; không chặn pha sau).<br>• `HM-SETUP-003` (GitHub Governance): **Documents Done**, PR `#1` merged (`814390e`); Ruleset `protect-main` **Active** (theo bằng chứng giao diện PO); GitHub Settings **PO-confirmed** *(chưa kiểm thử độc lập toàn bộ enforcement)*.<br>• `HM-SETUP-004` (README & PM): Documents **In Progress** tới khi PR merge; Trello Board **Planned** cho tới khi tạo và kiểm tra thực tế. | Hợp nhất PR `HM-SETUP-004` và PO nghiệm thu Trello Board thực tế (`HealthMate AI Vietnam`). Không yêu cầu kích hoạt Guardrails cục bộ. |
| 3 | **Phase 1: Business Analysis** | **Planned** | 9 tasks `HM-BA-001..009`: 7 tài liệu chuẩn tại `docs/01-business-analysis/` (`problem-statement.md`, `target-audience.md`, `user-personas.md`, `stakeholder-analysis.md`, `business-process.md`, `business-rules.md`, `business-requirements.md`), cộng `HM-BA-003` (User Survey `5–10` người trưởng thành VN — không tự bịa số liệu) và `HM-BA-007` (Health Formula Research cho F03 — chỉ đánh dấu `Validated` khi có nguồn phù hợp và bằng chứng kiểm chứng). | PO phê duyệt đầy đủ tài liệu BA; rõ ràng luồng nghiệp vụ, quy tắc dinh dưỡng/an toàn và ma trận truy vết `F01–F09`. |
| 4 | **Technical POC** | **Planned** | Thực hiện **sau Business Analysis**, bắt buộc có **POC Specification được PO phê duyệt trước khi chạy**. Phạm vi: `POC-DATA-01..03` (D03), `POC-AI-01..06` (D04), `POC-SEC-01` (D06). Chỉ dùng dữ liệu giả lập, không tự đưa mã POC vào production. | Chọn 1 AI Runtime Provider (Gemini hoặc OpenAI), pin phiên bản Spring Boot/Spring AI, có số liệu đo latency/token/chi phí thực tế đối chiếu ngân sách `500.000 VNĐ/tháng` và bằng chứng an toàn/cách ly. |
| 5 | **Phase 2: Requirements + GitHub Spec Kit** | **Planned** | Thẩm định bảo mật (nguồn, license, tag/SHA, quyền truy cập) trước khi thiết lập **GitHub Spec Kit**; xây dựng bộ đặc tả yêu cầu chức năng/phi chức năng tại `docs/02-requirements/` cho `F01–F09`, yêu cầu xuyên suốt và Release Gates. | PO phê duyệt đặc tả yêu cầu hoàn chỉnh và tiêu chí nghiệm thu truy vết được tới từng chức năng. |
| 6 | **Phase 3: System Design** | **Planned** | Kiến trúc Modular Monolith, ERD & Flyway schema (`nutrientSnapshot`, nguồn truy vết), hợp đồng REST API (OpenAPI) dùng chung Web & Mobile, AI Adapter contract, kiến trúc bảo mật `SEC01–SEC11` và cơ chế lưu/truyền token Web/Mobile tại `docs/03-system-design/`. | PO phê duyệt System Design trước khi bước sang thiết kế chi tiết giao diện và triển khai mã nguồn. |
| 7 | **Phase 4: UI/UX Design + UI/UX Pro Max + Kombai + Figma** | **Planned** | Thẩm định an toàn công cụ bổ trợ (**UI/UX Pro Max**, **Kombai**) trước khi dùng; thiết kế User Flows, Wireframes và Design System trên **Figma** (nhấn mạnh luồng xác nhận khẩu phần F05, manual fallback, quản lý consent, màn hình cảnh báo cấp cứu `115` và medical disclaimer). | PO phê duyệt thiết kế UI/UX cho Web MVP. |
| 8 | **Phase 5: Development + Superpowers** | **Planned** | Thẩm định và thiết lập **Superpowers** **trước khi triển khai mã nguồn Phase 5**; dựng khung dự án chạy cục bộ (`G0 Local`); triển khai ổn định **`F01–F08`** + yêu cầu xuyên suốt trước; sau đó mới triển khai **`F09`** (mặc định ẩn/tắt công khai). | Toàn bộ chức năng trong phạm vi đạt AC, PR sạch, có review diff thủ công của PO và unit/integration test `PASS` trên `G0 Local`. |
| 9 | **Phase 6: Testing & Security** | **Planned** | Hoàn thiện Unit, Integration, API, Security (`SEC01–SEC11`), AI Evaluation (`POC-AI-01..06`), Regression Test và quét tự động CI (SCA, Secret Scanning, Container Scanning). | `0` lỗi bảo mật Critical/High và `0` lỗi an toàn y tế nghiêm trọng chưa xử lý; báo cáo kết quả kiểm thử trung thực (`PASS/FAIL/BLOCKED/NOT RUN`). |
| 10 | **Phase 7: Deployment & UAT** | **Planned** *(G2 Beta: **Blocked** cho tới khi vượt đủ Gates)* | Đóng gói Docker, cấu hình Caddy HTTPS, Linux VPS, MySQL private network, backup mã hóa & kiểm thử restore. Phát hành **G1 Demo trước G2 Beta**. | Đạt đầy đủ điều kiện từng cổng tại Mục 4 trước khi mở rộng đối tượng sử dụng. |
| 11 | **Future: Maintenance, V2 Expansion & Mobile V3** | **Planned (Post-MVP)** | **G3 Production** (giám sát, vận hành, quy trình xử lý sự cố); **V2 hiện có** (RAG y khoa với nguồn đã rà soát, thực đơn theo ngân sách VNĐ, mô hình nhận diện món Việt riêng/YOLO, quét mã vạch Open Food Facts) **cộng `6` ứng viên V2 đa độ tuổi/gia đình** (`V2-AGE-01..06`: Family Health Profiles, Parent & Guardian Account Management, Guardian Consent & Age-Aware Authorization, Age-Specific Nutrition & Growth Tracking, Senior-Friendly Health Management, Age-Aware AI Health Assistant — tất cả **`NOT APPROVED FOR DEVELOPMENT`**); **V3** (Mobile React Native/Expo Android & iOS dùng chung REST API, thông báo/nhắc nhở, tích hợp thiết bị sức khỏe/wearable). *(V1 MVP vẫn giới hạn cứng ở người trưởng thành `18+` với `F01–F09`.)* | Chỉ kích hoạt sau khi `G2 Beta` V1 được nghiệm thu, có nghiên cứu/đặc tả/ngân sách V2 mới được PO phê duyệt, và **vượt đủ `AGE-G01..AGE-G06`** trước mọi hỗ trợ người dưới `18` tuổi. |

---

## 4. Cổng phát hành (Release Gates `G0–G3`)

| Gate | Đối tượng & Dữ liệu | Điều kiện bắt buộc |
|---|---|---|
| **G0 Local** | Nội bộ Solo Developer · **Dữ liệu giả lập** | Chạy ổn định trên môi trường cục bộ; secrets ngoài Git; không dùng dữ liệu sức khỏe thật. |
| **G1 Demo** *(Ưu tiên trước)* | Demo/Portfolio · **Dữ liệu giả lập** | HTTPS (Caddy), Auth, kiểm tra ownership mọi endpoint, kiểm soát upload ảnh an toàn (bỏ EXIF, không lưu gốc), quota AI, manual fallback và log redaction. **G1 có thể giới hạn ở `F01–F08` nếu `F09` chưa đạt điều kiện an toàn.** |
| **G2 Beta** *(Blocked cho tới khi vượt đủ Gates)* | Tối đa 20 người dùng thật | **Không được mở nếu chưa vượt đầy đủ 4 nhóm gate:** (1) **Legal Gate** — rà soát đầy đủ Luật Bảo vệ dữ liệu cá nhân `91/2025/QH15`, chuyển dữ liệu xuyên biên giới, chính sách quyền riêng tư/điều khoản và xác minh phân loại phần mềm y tế; (2) **Privacy Gate** — thẩm định DPA/retention của AI Runtime Provider, kiểm thử consent & quyền xem/sửa/xuất/xóa; (3) **Security Gate** — kiểm thử toàn bộ `SEC01–SEC11` và restore backup; (4) **AI Safety Gate** — vượt bộ test đối kháng `F09` và rà soát chuyên môn phù hợp (tắt công khai `F09` nếu chưa đạt). |
| **G3 Production** *(Đề xuất dài hạn)* | Công khai rộng hơn | Nghiệm thu đầy đủ sau G2, giám sát vận hành, sao lưu/khôi phục định kỳ đã kiểm chứng và quy trình ứng phó sự cố. |

### 4.1. Cổng mở rộng theo độ tuổi cho V2 (`AGE-G01..AGE-G06` — `HM-CR-001`)

> **Quy tắc phát hành phổ quát (`ADJ-03`):** Không hỗ trợ bất kỳ người dùng nào dưới `18` tuổi cho tới khi **TẤT CẢ `6` cổng `AGE-G01..AGE-G06`** đều đạt (`PASSED`), các cổng phát hành hiện có áp dụng (`G0–G3`) được đáp ứng, **VÀ** Project Owner phê duyệt phát hành tường minh. Tắt `F09`, `F05` hay tính năng đơn lẻ chỉ là biện pháp giảm thiểu, không phải ủy quyền mở cho `< 18`. Không tuyên bố an toàn tuyệt đối từ bộ kiểm thử hữu hạn. Chi tiết xem [HM-CR-001-all-age-strategy.md](change-requests/HM-CR-001-all-age-strategy.md).

| Mã Gate | Tên cổng bắt buộc cho mở rộng `< 18` ở V2 | Trạng thái hiện tại |
|---|---|---|
| **`AGE-G01`** | Legal, Privacy and Guardian Consent Validation | **`NOT EVALUATED / NOT PASSED`** |
| **`AGE-G02`** | Age-Specific Health and Nutrition Validation *(cấm tái sử dụng mặc định công thức người lớn cho `< 18`)* | **`NOT EVALUATED / NOT PASSED`** |
| **`AGE-G03`** | Protection Against Unsafe Weight Management for Minors | **`NOT EVALUATED / NOT PASSED`** |
| **`AGE-G04`** | Age-Aware AI Safety Validation *(adversarial testing + rà soát chuyên môn)* | **`NOT EVALUATED / NOT PASSED`** |
| **`AGE-G05`** | User and Guardian Research *(khảo sát người lớn `HM-BA-003` không thay thế)* | **`NOT EVALUATED / NOT PASSED`** |
| **`AGE-G06`** | Security and Family Data Isolation Verification *(BOLA/ReBAC, consent revocation)* | **`NOT EVALUATED / NOT PASSED`** |

---

## 5. Đánh giá tiến độ & Mốc checkpoint `12/01/2027`

- **Vai trò ngày `12/01/2027`:** Theo quyết định của Project Owner, ngày **`12/01/2027`** được xác định là **mốc checkpoint đánh giá lại tiến độ** — **không phải** cam kết phát hành `G1 Demo` hoặc `G2 Beta`.
- **Phân tích thực tế (tính từ `10/12/2026` — khoảng 33 ngày lịch):**
  - Với mô hình Solo Developer kết hợp quy trình Spec-Driven + Human Review thủ công cho từng tài liệu và PR, việc hoàn thành trọn vẹn `G2 Beta` trước `12/01/2027` là không khả thi do phụ thuộc các cổng pháp lý, DPA nhà cung cấp AI và rà soát chuyên môn y tế.
  - Hoàn thành đầy đủ `G1 Demo (F01–F09)` trong 33 ngày cũng có rủi ro rất cao vì cần trải qua đầy đủ Phase 1 BA (gồm khảo sát thật và nghiên cứu công thức F03), Technical POC (cân khẩu phần, thu thập ảnh mẫu, đo chi phí/latency), Requirements, System Design, UI/UX, Fullstack Development, Testing/Security và triển khai VPS.
- **Hành động tại checkpoint `12/01/2027`:** Không tự đặt deadline mới ở thời điểm hiện tại. Sau khi hoàn tất Phase 1 Business Analysis và Technical POC (hoặc chậm nhất tại checkpoint `12/01/2027`), Project Owner đánh giá vận tốc thực tế (`Actual Effort` từ Trello) để quyết định mốc dự kiến cho `G1 Demo` và chiến lược cắt đợt (`F01–F08` trước `F09`).

### 5.1. Lịch trình Fast-Track MVP theo Batch *(PO phê duyệt ngày `14/12/2026`)*

> **Phạm vi & Ranh giới Fast-Track:** Hướng tới mục tiêu **`V1 G1 Demo`** (dữ liệu giả lập; có thể tạm loại `F09` nếu chưa đạt safety gate) vào **`10/01/2027`** và hoàn thiện cuối vào **`11–12/01/2027`**. Mốc **`12/01/2027` vẫn không phải cam kết phát hành production**, **`G2 Beta` vẫn có điều kiện và chưa có ngày phát hành cam kết**, và tuyệt đối không cắt giảm an toàn y tế, bảo mật P0 (`SEC01–SEC11`), quyền riêng tư hay chuẩn bằng chứng để chạy kịp tiến độ.

| Batch | Trọng tâm giai đoạn | Khung thời gian mục tiêu | Lưu ý quản trị |
|---|---|---|---|
| **Batch 01** | Business Analysis (`HM-BA-006..009`) & chuẩn bị Requirements | `14–16/12/2026` | 1 nhánh / 1 PR có PO phê duyệt ngoại lệ batch; giữ nguyên Task ID & AC từng task |
| **Batch 02** | Technical POC (`HM-POC-001..004`: DATA / AI / SEC) | `14–18/12/2026` | Bắt buộc có POC Specification được PO duyệt trước khi chạy; chỉ dữ liệu giả lập |
| **Batch 03** | Architecture & UI/UX (`HM-ARCH-001..003`, `HM-UI-001`) | `16–19/12/2026` | Giữ Modular Monolith & Shared REST API; thẩm định công cụ bổ trợ trước khi dùng |
| **Batch 04** | Project Bootstrap (`HM-DEV-001`, `G0 Local`) | `19–20/12/2026` | Dựng khung chạy cục bộ, secrets ngoài Git |
| **Batch 05** | Core Development (`HM-DEV-002`: `F01–F08` & Cross-cutting) | `21–31/12/2026` | Hoàn thiện ổn định `F01–F08` trước khi triển khai `F09` |
| **Batch 06** | AI (`HM-DEV-003` có điều kiện) & QA/Security (`HM-QA-001`) | `01–07/01/2027` | Kiểm thử `SEC01–SEC11` & AI Eval; tắt công khai `F09` nếu chưa vượt safety gate |
| **Batch 07** | Deployment (`HM-OPS-001`: `V1 G1 Demo`) | `08–10/01/2027` | Triển khai VPS/Docker/Caddy/MySQL private network bằng **dữ liệu giả lập** |
| **Final Polish** | Rà soát, sửa lỗi & chuẩn bị checkpoint `12/01/2027` | `11–12/01/2027` | Đánh giá vận tốc & điều kiện chuyển bước `G2 Beta` (không cam kết ngày `G2`) |

---

## 6. Rủi ro lộ trình & Giới hạn hiện tại (Known Limitations)

1. **Rủi ro thiếu dữ liệu kiểm chứng đầu vào:** Khảo sát người dùng (`HM-BA-003`), nguồn công thức BMI/BMR (`HM-BA-007`), độ chính xác/chi phí AI (`POC-AI-01..06`) và quyền sử dụng Bảng thành phần thực phẩm Việt Nam 2017 đều đang ở trạng thái `Pending Validation`.
2. **Rủi ro phụ thuộc công cụ/framework bên thứ ba:** GitHub Spec Kit, UI/UX Pro Max, Kombai và Superpowers chỉ mang tính bổ trợ, không được ghi đè `AGENTS.md` hay bỏ qua `Human Approval`, và phải qua bước thẩm định an toàn trước khi cài đặt.
3. **Doc drift đã ghi nhận (chưa sửa trong `HM-SETUP-004`):**
   - Bảng 6 trong `docs/05-project-management/github-governance.md` vẫn ghi một số file local là "chưa commit" dù PR `#1` đã merge tại `814390e` và chưa cập nhật trạng thái PO-confirmed của GitHub Settings.
   - Mục 5 trong `.agents/README.md` vẫn xếp `GitHub Governance (HM-SETUP-003)` ở nhóm "Chưa triển khai" (lập ở baseline `af6fc60`).
   - Các điểm drift này được giữ nguyên trong `HM-SETUP-004` để tuân thủ phạm vi file đã duyệt và sẽ được xử lý trong một task cập nhật tài liệu có kiểm soát sau.
4. **Giới hạn xác minh GitHub Settings:** Các thiết lập trên giao diện GitHub (Ruleset `protect-main` Active theo bằng chứng giao diện PO; các GitHub Settings khác PO-confirmed) chưa được kiểm thử độc lập toàn bộ cơ chế enforcement.

---

## Lịch sử thay đổi

| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| 1.0 | 10/12/2026 | Khởi tạo lộ trình 11 giai đoạn, Release Gates `G0–G3` và mốc checkpoint `12/01/2027` (`HM-SETUP-004`). |
| 1.1 | 14/12/2026 | Cập nhật theo `HM-CR-001C`: phân tách rõ V1 `18+` MVP, bảo toàn toàn bộ V2/V3 hiện có, bổ sung `6` ứng viên V2 đa độ tuổi (`V2-AGE-01..06`, `NOT APPROVED FOR DEVELOPMENT`) và `6` cổng `AGE-G01..AGE-G06` (`NOT EVALUATED / NOT PASSED`) kèm Quy tắc phổ quát `ADJ-03`; giữ nguyên `G0–G3`, ngân sách `500.000 VNĐ/tháng` và checkpoint `12/01/2027`. |
| 1.2 | 14/12/2026 | Bổ sung thu hẹp Mục 5.1 ghi nhận lịch trình Fast-Track MVP theo Batch 01–07 + Final Polish (`14/12/2026–12/01/2027`, mục tiêu `V1 G1 Demo` `10/01/2027`) theo phê duyệt PO ngày `14/12/2026`; bảo toàn toàn bộ bản ghi lịch sử, Release Gates `G0–G3`, `G2 Beta` chưa cam kết ngày và toàn bộ ranh giới an toàn/phạm vi. |
