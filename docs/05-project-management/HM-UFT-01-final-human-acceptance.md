# HM-UFT-01 — Hồ sơ Nghiệm thu Chính thức của Project Owner (Final Human Acceptance)

| Thuộc tính | Giá trị |
|---|---|
| **Sản phẩm** | HealthMate AI Vietnam — CaloViet |
| **Gói nghiệm thu** | `HM-UFT-01` (Identity, RBAC, Admin Account Management, Coach Provisioning, Global Health Bento Space & `BUG-001`) |
| **Project Owner** | Nguyễn Tiến Minh |
| **Ngày phê duyệt** | `2026-12-29` |
| **Quyết định chính thức** | **Accepted — Product Owner Approved** |
| **Trạng thái tích hợp Git** | Chuẩn bị Pull Request `feat/hm-uft-01-integrated` → `main` *(chờ phê duyệt merge thủ công của PO; không auto-merge, không deploy, chưa cập nhật Trello, chưa mở UFT-02)* |

---

## 1. Xác nhận Phê duyệt của Project Owner

> *“Tôi xác nhận đã kiểm tra và nghiệm thu toàn bộ UFT-01, bao gồm BUG-001 và giao diện Health Bento Space. Phê duyệt đóng băng CDL v1.3. Hãy tạo prompt Final Human Acceptance & Git Integration.”*

## 2. Phạm vi Đã Nghiệm thu & Truy vết Nhánh Nguồn

| Hạng mục | Nhánh nguồn | Commit SHA | Tóm tắt phạm vi |
|---|---|---|---|
| **Backend UFT-01** | `feat/hm-cr003-backend` | `923be0ca8556160e6a876a5d85c9ecbe455c8f2d` | Flyway `V2` (RBAC, `coach_profiles`, `coach_invitations`, `coach_assignments` với `uk_one_active_coach_per_client`, `audit_logs`), `AdminBootstrapRunner`, kiểm tra trạng thái sống trên mọi request JWT, cấp phát/kích hoạt Coach 1 lần, tạm khóa/mở khóa và bảo vệ tự khóa. |
| **Frontend UFT-01 + Health Bento Space + BUG-001** | `feat/hm-cr003-frontend` | `9577eb27bf2d0ee8fcd03cb53ce1dadb42bbc691` | CDL v1.3 Health Bento Space trên 15 route, `CaloVietHealthOrbitSvg`, 3 shell chuẩn (`PublicShell`, `AuthShell`, `LayoutShell` thanh bên cố định + mobile drawer focus trap), 7 sửa lỗi UX xác thực (`UX-01..UX-07`), và khắc phục lỗi hồi quy tiêu điểm `ModalDialog` (`HM-UFT-01-BUG-001`). |
| **Đóng băng Thiết kế CDL v1.3** | `feat/hm-uft-01-integrated` | Tài liệu chuẩn tại `docs/04-ui-ux/caloviet-design-language-v1.3.md` | Đóng băng chuẩn thiết kế Health Bento Space làm nền tảng tái sử dụng cho `UFT-02` → `UFT-08`. |
| **Đối chiếu Hợp đồng API** | `feat/hm-uft-01-integrated` | Mục 4 trong `docs/03-system-design/rest-api-design.md` | Đồng bộ 3 khác biệt tài liệu OpenAPI (documentation-only), không thay đổi hành vi nghiệp vụ. |

## 3. Cổng An toàn, Quyền riêng tư & Phạm vi Giữ nguyên

- `v1Scope = ADULT_18_PLUS_ONLY` (fail-closed cho đăng ký công khai và kích hoạt Coach).
- `F05` AI Food Scanner giữ `BLOCKED / MOCK_ONLY`; `F09` AI Health Assistant giữ `LOCKED` (`403`/`503`).
- `0` lời gọi AI bên ngoài, `0` tài nguyên Stitch, `0` route `/preview/*`, `0` dữ liệu sức khỏe giả lập.
- Bảo toàn nguyên vẹn SHA-256 của `V1` migration, `frontend/package.json`, `frontend/package-lock.json`, logo CaloViet chính thức và `AGENTS.md`.
- Phạm vi ngoài UFT-01 (chưa triển khai trong PR này): merge vào `main`, triển khai production, cập nhật Trello, và các tính năng `UFT-02` → `UFT-08`.
