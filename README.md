<div align="center">

# HealthMate AI Vietnam

### *Hiểu cơ thể – Sống khỏe mỗi ngày.*

Nền tảng quản lý sức khỏe và dinh dưỡng ưu tiên người Việt (Vietnamese-first) — Minh bạch dữ liệu, An toàn y tế, AI có trách nhiệm theo tầm nhìn dài hạn cho mọi lứa tuổi *(phân pha; V1 MVP hiện tại chỉ dành cho người trưởng thành `18+`)* — xem [HM-CR-001](docs/05-project-management/change-requests/HM-CR-001-all-age-strategy.md).

![Status](https://img.shields.io/badge/Status-Pre--MVP%20%28Discovery%20Approved%29-blue)
![Feasibility](https://img.shields.io/badge/Feasibility-CONDITIONAL%20GO-yellow)
![Methodology](https://img.shields.io/badge/Methodology-Agentic%20%2B%20Spec--Driven-6f42c1)
![Architecture](https://img.shields.io/badge/Architecture-Modular%20Monolith%20%28Planned%29-0a7ea4)

![React](https://img.shields.io/badge/Planned-React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/Planned-TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Planned-Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Java Spring Boot](https://img.shields.io/badge/Planned-Java%20%2F%20Spring%20Boot-6DB33F?logo=springboot&logoColor=white)
![MySQL](https://img.shields.io/badge/Planned-MySQL-4479A1?logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/Planned-Docker-2496ED?logo=docker&logoColor=white)

[Giá trị sản phẩm](#1-giá-trị-sản-phẩm--bài-toán) · [Phạm vi MVP](#2-phạm-vi-web-mvp-f01f09) · [Kiến trúc dự kiến](#3-kiến-trúc--công-nghệ-dự-kiến) · [Lộ trình & Tiến độ](#5-lộ-trình--tiến-độ-phát-triển) · [Tài liệu](#6-cấu-trúc-repository--điều-hướng-tài-liệu) · [Miễn trừ y tế](#8-tuyên-bố-miễn-trừ-trách-nhiệm-y-tế-medical-disclaimer)

</div>

> **Trạng thái hiện tại:** Dự án đang ở giai đoạn **Pre-MVP** (hoàn tất Phase 0 Discovery & Feasibility với quyết định `CONDITIONAL GO`, chưa có mã nguồn ứng dụng). Toàn bộ huy hiệu công nghệ và chức năng bên dưới đều ở trạng thái **Planned** (`TBD` phiên bản, chốt sau Technical POC). Không sử dụng repository này để xử lý dữ liệu sức khỏe thật.

---

## 1. Giá trị sản phẩm & Bài toán

**Điểm khác biệt định hướng (Product Value & USP Hypotheses):**
- **Minh bạch nguồn dinh dưỡng có truy vết:** Không dùng số liệu dinh dưỡng do LLM tự sinh làm dữ liệu chuẩn. Backend tính toán từ nguồn tham chiếu đã xác minh (**USDA FoodData Central** là một nguồn tham chiếu; món Việt có thể tính theo công thức dựa trên nguyên liệu tham chiếu, phần ăn được, phương pháp chế biến và hệ số sống/chín; mọi nguồn khác phải rà soát nguồn gốc và quyền sử dụng), lưu `null`/chưa xác định cho dữ liệu thiếu thay vì thay bằng `0`, và lưu **`nutrientSnapshot`** theo từng bữa ăn để bảo toàn lịch sử.
- **Human-in-the-Loop & Manual Fallback:** AI Food Scanner chỉ gợi ý món, nguyên liệu và khoảng khối lượng; người dùng **bắt buộc xác nhận/chỉnh sửa khẩu phần** trước khi lưu và luôn có nhập thủ công khi AI lỗi hoặc hết quota.
- **An toàn y tế có kiểm soát:** `F09 AI Health Assistant` chỉ cung cấp thông tin sức khỏe phổ thông từ danh mục nguồn đã rà soát (không bịa URL, không có quyền ghi DB/chạy tool), có quy tắc chuyển hướng cấp cứu **`115`**, triển khai sau khi `F01–F08` ổn định và chỉ mở công khai khi đạt safety gate.
- **Một Backend REST API dùng chung:** Xây dựng Web MVP trước theo kiến trúc **Modular Monolith**, sẵn sàng mở rộng sang Mobile ở giai đoạn sau mà không over-engineering.

**Giả thuyết bài toán & Đối tượng người dùng *(Pending Validation — chưa khảo sát thực tế)*:**
- **Giả thuyết nhu cầu cần kiểm chứng:** Người dùng Việt Nam gặp khó khăn khi theo dõi năng lượng món Việt hỗn hợp (phở, bún chả, cơm tấm) do thiếu minh bạch nguồn dữ liệu, khẩu phần biến động, ma sát nhập liệu cao và lo ngại sai lệch/rủi ro quyền riêng tư từ công cụ AI *(dự kiến khảo sát `5–10` người trưởng thành Việt Nam trong Phase 1)*.
- **Đối tượng mục tiêu & Chiến lược phân pha (`HM-CR-001`):** Tầm nhìn dài hạn hỗ trợ người Việt Nam ở **mọi lứa tuổi** và quản lý sức khỏe gia đình theo lộ trình phân pha ([HM-CR-001-all-age-strategy.md](docs/05-project-management/change-requests/HM-CR-001-all-age-strategy.md)). **Phạm vi V1 MVP hiện tại chỉ dành cho người trưởng thành đủ `18` tuổi trở lên (`18+`)** — **không** phục vụ trẻ em (`< 18`) trong V1; người lớn tuổi có thể dùng tính năng người lớn phổ thông trong giới hạn áp dụng đã xác minh *(không tuyên bố hỗ trợ dinh dưỡng lão khoa hay lâm sàng chuyên biệt)*; thai kỳ, cho con bú và bệnh nền phức tạp chuyển tư vấn chuyên môn y tế. Mọi mở rộng cho `< 18` ở V2 bị chặn bởi đủ `6` cổng `AGE-G01..AGE-G06` (`NOT EVALUATED / NOT PASSED`) và phê duyệt phát hành tường minh của PO.

---

## 2. Phạm vi Web MVP (`F01–F09`)

Tất cả các tính năng dưới đây đang ở trạng thái **Planned** (đã duyệt phạm vi định hướng tại [D07](docs/00-discovery/feasibility-report.md), **chưa triển khai**). MVP định hướng **miễn phí** (chưa thanh toán/subscription), trần ngân sách vận hành dự kiến **`500.000 VNĐ/tháng`** (`Pending Validation`).

| Mã | Chức năng (`Planned`) | Mô tả phạm vi | Ràng buộc & Kiểm chứng |
|---|---|---|---|
| **F01** | Authentication & Authorization | Đăng ký, đăng nhập, quản lý phiên, phân quyền | Kiểm tra ownership mọi endpoint (`SEC01–SEC02`) |
| **F02** | Health Profile | Chiều cao, cân nặng, thông tin cơ bản, mục tiêu | Không thu CCCD, địa chỉ, hồ sơ bệnh án |
| **F03** | Health Calculator | Tính BMI, BMR, TDEE & giải thích giới hạn ước tính | BMI VN/châu Á & Mifflin-St Jeor: `Pending Validation` |
| **F04** | Vietnamese Food Database | Nguyên liệu & công thức món Việt có nguồn | Mục tiêu thử nghiệm: `50` nguyên liệu + `20` món Việt *(tham chiếu USDA & công thức truy vết, chờ `POC-DATA`)* |
| **F05** | AI Food Scanner | Nhận diện món & ước tính khoảng khẩu phần từ ảnh | Bắt buộc người dùng xác nhận khẩu phần + manual fallback |
| **F06** | Nutrition Diary | Nhật ký ăn uống, năng lượng & macronutrients | Lưu `nutrientSnapshot` & phiên bản nguồn dữ liệu |
| **F07** | Weight Tracking | Lịch sử cân nặng theo thời gian | Kiểm soát truy cập chặt theo chủ sở hữu |
| **F08** | Health Dashboard | Thống kê dinh dưỡng & tiến độ mục tiêu | Chỉ tính từ dữ liệu đã xác nhận, không bịa số thiếu |
| **F09** | AI Health Assistant | Thông tin sức khỏe phổ thông & giải thích nhật ký | Triển khai **sau `F01–F08` ổn định**; **chỉ mở công khai khi đạt safety gate** |

- **Yêu cầu xuyên suốt:** Quản lý đồng ý (consent), quyền xem/sửa/xuất/xóa dữ liệu, bảo mật P0 (`SEC01–SEC11`), giới hạn quota AI (dự kiến `2` ảnh & `3` lượt chat/người/ngày ở Beta) và manual fallback.
- **Ngoài phạm vi V1 MVP:** **V2 hiện có** (RAG y khoa với nguồn đã rà soát, thực đơn theo ngân sách VNĐ, mô hình nhận diện món Việt riêng/YOLO, quét mã vạch Open Food Facts) **và 6 ứng viên V2 đa độ tuổi/gia đình** (*Family Health Profiles, Parent & Guardian Account Management, Guardian Consent & Age-Aware Authorization, Age-Specific Nutrition & Growth Tracking, Senior-Friendly Health Management, Age-Aware AI Health Assistant* — trạng thái **`NOT APPROVED FOR DEVELOPMENT`**, chịu cổng `AGE-G01..AGE-G06`); **V3** (Mobile React Native/Expo Android & iOS, thông báo/nhắc nhở, tích hợp thiết bị sức khỏe/wearable); cấm tuyệt đối chẩn đoán bệnh, kê đơn, đổi liều thuốc, diễn giải xét nghiệm. Không triển khai tài khoản giám hộ, hồ sơ gia đình hay công thức nhi khoa trong V1.

---

## 3. Kiến trúc & Công nghệ dự kiến

> **Lưu ý:** Toàn bộ phiên bản cụ thể và lựa chọn AI Runtime Provider đều đang là **`TBD` (chốt sau Technical POC)**. Công cụ AI phát triển (**Antigravity** là AI Coding Agent chính; **ChatGPT** hỗ trợ nghiên cứu/review) được tách biệt hoàn toàn với **AI Runtime Provider** trong ứng dụng.

| Lớp | Công nghệ dự kiến (`Planned`) | Ghi chú |
|---|---|---|
| **Frontend** | React, TypeScript, Tailwind CSS | Web MVP trước; không lưu API key AI |
| **Backend** | Java, Spring Boot, Spring Security, Spring AI, JPA, Flyway | Modular Monolith, REST API dùng chung Web & Mobile |
| **Database** | MySQL | Private network, không mở cổng ra internet |
| **AI Runtime** | Spring AI (Vision, Structured Output, Provider Adapter) | Ứng viên POC: Google Gemini / OpenAI (`TBD`, chọn 1 provider) |
| **DevOps** | Docker, Caddy (HTTPS), Linux VPS, GitHub Actions | Phát triển local trước (`G0`), VPS cho `G1 Demo` |

```mermaid
flowchart LR
    WEB["Web MVP - Planned (React, TypeScript, Tailwind)"] -->|HTTPS| PROXY["Caddy Reverse Proxy - Planned"]
    MOB["Mobile V3 - Planned (React Native/Expo)"] -.->|HTTPS| PROXY
    PROXY --> API["Spring Boot Modular Monolith - Planned (REST API + Security)"]
    API --> CORE["Auth, Profile, Nutrition, Diary & Dashboard Modules"]
    API --> AI_MOD["AI Orchestration & Safety Guard"]
    CORE --> DB[("MySQL Private Network - Planned")]
    AI_MOD --> ADAPTER["Spring AI Adapter - Planned"]
    ADAPTER -->|Minimized Payload| LLM["AI Runtime Provider (Gemini / OpenAI - TBD)"]
```

---

## 4. Phương pháp phát triển

Dự án vận hành theo **Agentic Coding + Spec-Driven Development** với quyền quyết định cuối cùng thuộc về Project Owner:
- **Quy trình 10 bước bắt buộc** ([AGENTS.md](AGENTS.md)): `Read Context → Analyze → Plan → Human Approval → Implement → Test → Review Diff → Report → Human Acceptance → Commit`.
- **Git & Review:** **GitHub Flow + Conventional Commits + Squash Merge** ([github-governance.md](docs/05-project-management/github-governance.md)); không triển khai mã sản xuất khi chưa có đặc tả được duyệt, AI review không thay thế human review của PO.
- **Minh bạch kiểm chứng:** Phân biệt rạch ròi `Approved` (duyệt định hướng) với `TBD / Pending Validation` và báo cáo trung thực `PASS / FAIL / BLOCKED / NOT RUN / N/A`.

---

## 5. Lộ trình & Tiến độ phát triển

Chiến lược phát hành theo **Release Gates**: `G0 Local` → **`G1 Demo`** *(ưu tiên trước, dữ liệu giả lập; có thể giới hạn `F01–F08` nếu `F09` chưa đạt an toàn)* → **`G2 Beta`** *(20 người dùng thật — chặn mở nếu chưa vượt Legal, Privacy, Security & AI Safety Gates)* → `G3 Production`. Ngày **`12/01/2027`** là **mốc checkpoint đánh giá lại tiến độ**, không phải cam kết phát hành G1 hoặc G2.

| Giai đoạn / Hạng mục | Trạng thái | Ghi chú |
|---|---|---|
| **Phase 0:** Discovery & Feasibility (`D01–D07`) | **Done** | Phê duyệt định hướng `CONDITIONAL GO` ngày `10/12/2026` |
| **Setup (`HM-SETUP-001`):** Repository Governance (`AGENTS.md`) | **Done** | Đã hợp nhất vào `main` |
| **Setup (`HM-SETUP-002`):** Local Guardrails (`.agents/`) | **Evaluation Done** | Activation: **Blocked / NO-GO** (Hook Disabled, Task Scope NONE — không chặn các pha tiếp theo) |
| **Setup (`HM-SETUP-003`):** GitHub Governance | **Documents Done** | PR `#1` merged (`814390e`); Ruleset `protect-main` Active (theo bằng chứng giao diện PO); GitHub Settings PO-confirmed *(chưa kiểm thử độc lập toàn bộ enforcement)* |
| **Setup (`HM-SETUP-004`):** README & Project Management | **In Progress** | Documents In Progress tới khi PR merge; Trello Board: **Planned** |
| **Phase 1:** Business Analysis (`HM-BA-001..009`) | **Planned** | 7 tài liệu BA + khảo sát người dùng + nghiên cứu công thức F03 |
| **Technical POC:** `POC-DATA`, `POC-AI`, `POC-SEC` | **Planned** | Chạy sau Business Analysis với POC Specification được duyệt trước |
| **Phase 2–4:** Requirements (`Spec Kit`), System Design, UI/UX (`Figma`) | **Planned** | Triển khai tuần tự sau POC; thẩm định an toàn công cụ bổ trợ |
| **Phase 5–7 & Future:** Development (`Superpowers`), Testing, `G1→G2`, V2/V3 | **Planned** | `F01–F08` trước `F09`; `G1 Demo` trước `G2 Beta` |

> Xem chi tiết 11 giai đoạn tại [project-roadmap.md](docs/05-project-management/project-roadmap.md) và quy trình bảng công việc tại [trello-management.md](docs/05-project-management/trello-management.md).

---

## 6. Cấu trúc Repository & Điều hướng tài liệu

```text
HealthAI/
├── .agents/                     # Local Guardrails thử nghiệm (Disabled / NO-GO) & README
├── .github/                     # PR Template (13 mục) & Issue Forms
├── docs/
│   ├── 00-discovery/            # 7 tài liệu Discovery (D01–D07, hồ sơ lịch sử Approved định hướng)
│   ├── 01-business-analysis/    # Tài liệu Phase 1 Business Analysis (HM-BA-001..003 đã hợp nhất)
│   └── 05-project-management/   # github-governance.md, project-roadmap.md, trello-management.md & change-requests/HM-CR-001-all-age-strategy.md
├── .gitignore
├── AGENTS.md                    # Governance cốt lõi cho AI Coding Agent & Project Owner
├── README.md                    # Tổng quan dự án (file hiện tại)
└── SECURITY.md                  # Chính sách báo cáo lỗ hổng & xử lý rò rỉ secret
```

| Nhóm | Tài liệu chính | Nội dung |
|---|---|---|
| **Governance** | [AGENTS.md](AGENTS.md) · [SECURITY.md](SECURITY.md) · [.agents/README.md](.agents/README.md) | Luật vận hành AI Agent, chính sách bảo mật & báo cáo Guardrails |
| **Project Mgmt & Change Control** | [github-governance.md](docs/05-project-management/github-governance.md) · [project-roadmap.md](docs/05-project-management/project-roadmap.md) · [trello-management.md](docs/05-project-management/trello-management.md) · [HM-CR-001-all-age-strategy.md](docs/05-project-management/change-requests/HM-CR-001-all-age-strategy.md) | Quy trình GitHub, lộ trình 11 giai đoạn, quản trị Trello & Change Request chiến lược mọi lứa tuổi (`HM-CR-001`) |
| **Discovery (`D01–D07`)** | [feasibility-report.md](docs/00-discovery/feasibility-report.md) · [open-source-research.md](docs/00-discovery/open-source-research.md) · [competitor-research.md](docs/00-discovery/competitor-research.md) · [nutrition-data-research.md](docs/00-discovery/nutrition-data-research.md) · [ai-feasibility.md](docs/00-discovery/ai-feasibility.md) · [cost-analysis.md](docs/00-discovery/cost-analysis.md) · [security-legal-research.md](docs/00-discovery/security-legal-research.md) | Báo cáo khả thi tổng hợp, nghiên cứu đối thủ, dữ liệu dinh dưỡng, AI, chi phí, bảo mật & pháp lý |

---

## 7. Bảo mật & Quyền riêng tư

- **Security & Privacy by Design (`SEC01–SEC11`):** Kiểm tra ownership mọi endpoint, hash mật khẩu (BCrypt/Argon2id), JWT ngắn hạn + refresh rotation, xác thực ảnh bằng magic bytes & decode/re-encode (bỏ EXIF), chống XSS/CSRF/SQLi/prompt injection, tách MySQL trên private network.
- **Tối thiểu hóa dữ liệu:** Không lưu ảnh gốc và lịch sử hội thoại mặc định; không gửi email/userId hay toàn bộ hồ sơ cho AI; không log dữ liệu nhạy cảm/secrets; chỉ dùng dữ liệu giả lập ở `G0/G1`.
- **Giới hạn pháp lý hiện tại:** Nghiên cứu sơ bộ tham chiếu **Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15** (hiệu lực `01/01/2026`, Điều 26) tại [security-legal-research.md](docs/00-discovery/security-legal-research.md). Dự án **chưa** hoàn tất rà soát pháp lý, **chưa** được xác nhận về phân loại thiết bị y tế hay tuân thủ pháp luật, và **chưa** kiểm chứng độc lập chứng nhận bảo mật.

---

## 8. Tuyên bố miễn trừ trách nhiệm y tế (Medical Disclaimer)

> **QUAN TRỌNG:** HealthMate AI Vietnam là phần mềm hỗ trợ theo dõi dinh dưỡng và cung cấp thông tin sức khỏe phổ thông mang tính tham khảo — **chưa** được xác nhận về phân loại thiết bị y tế hay tuân thủ pháp luật.
> - Hệ thống **KHÔNG** chẩn đoán bệnh, **KHÔNG** kê đơn, **KHÔNG** thay đổi liều thuốc, **KHÔNG** diễn giải kết quả xét nghiệm và **KHÔNG** thay thế bác sĩ hay chuyên gia y tế.
> - Mọi ước tính dinh dưỡng (từ bảng thực phẩm hoặc AI Food Scanner) và chỉ số BMI/BMR/TDEE đều có sai số; người dùng tự xác nhận khẩu phần và tham khảo chuyên gia khi có nhu cầu đặc thù.
> - **Tình huống cấp cứu:** Khi có dấu hiệu nguy hiểm (đau ngực dữ dội, khó thở, yếu liệt đột ngột, co giật, chảy máu nặng...), hãy **gọi ngay `115`** (tại Việt Nam) hoặc đến cơ sở y tế gần nhất — không chờ phản hồi từ ứng dụng.

---

## 9. Project Owner & Báo cáo bảo mật

- **Project Owner:** Nguyễn Tiến Minh · **Repository:** https://github.com/minhmap2302/HealthAI
- **Báo cáo lỗ hổng bảo mật / quyền riêng tư:** **Không** tạo GitHub Issue hoặc Pull Request công khai. Xem quy trình tại [SECURITY.md](SECURITY.md) (kênh riêng tư dự kiến: GitHub Private Vulnerability Reporting — trạng thái `Pending Activation` cho tới khi có bằng chứng xác minh độc lập; SLA: `TBD`).
