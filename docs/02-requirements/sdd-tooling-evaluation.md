# HealthMate AI Vietnam — Đánh giá Công cụ Spec-Driven Development (`HM-REQ-001`)

| Thuộc tính | Giá trị |
|---|---|
| **Task ID** | `HM-REQ-001` — SDD Tooling Evaluation (GitHub Spec Kit) |
| **Phiên bản / Ngày** | `0.1` · `16/12/2026` |
| **Trạng thái** | `PO CONDITIONALLY ACCEPTED — DESIGN BASELINE (POC-DEC-70, 16/12/2026)` |
| **Project Owner** | Nguyễn Tiến Minh |
| **Nguồn tham chiếu** | `AGENTS.md`, `docs/05-project-management/project-roadmap.md`, `docs/01-business-analysis/business-requirements.md` |

---

## 1. Mục đích & Lợi ích kỳ vọng
- Đánh giá tinh gọn việc có nên cài đặt và sử dụng **GitHub Spec Kit** cho Phase 2–5 của dự án solo developer **HealthMate AI Vietnam**, hướng tới mục tiêu **`G1 Demo` ngày `10/01/2027`**.
- Lợi ích kỳ vọng của Spec-Driven Development (SDD): chuẩn hóa đặc tả trước khi viết mã nguồn, duy trì truy vết `F01–F09 ↔ BRQ ↔ REQ ↔ ARCH ↔ Code ↔ Test`, và hạn chế AI Coding Agent tự ý mở rộng phạm vi.

## 2. Tích hợp với Governance hiện hành (`AGENTS.md`)
- Dự án đã có sẵn hệ thống quản trị SDD đầy đủ và chặt chẽ:
  - `AGENTS.md` quy định bắt buộc: `Read Context → Analyze → Plan → Human Approval → Implement → Test → Review Diff → Report → Human Acceptance → Commit`.
  - GitHub Flow + PR + Ruleset `protect-main` + Human Review thủ công.
  - Phân tầng ưu tiên bất biến: **Quyết định PO > Tài liệu phase sau đã duyệt > Tài liệu phase trước > `AGENTS.md` > Framework bổ trợ**.
- Do đó, **GitHub Spec Kit** (nếu dùng) chỉ đóng vai trò **bổ trợ định dạng/template**, tuyệt đối **không** được ghi đè `AGENTS.md`, không được bỏ qua `Human Approval` và không được tự động commit/push/merge.

## 3. Yêu cầu Xác minh Bảo mật trước khi Cài đặt (`AGENTS.md` Mục 8)
- Hiện tại, do chế độ ngoại tuyến và chưa có phê duyệt cài đặt:
  - **Latest version / Release tag:** `NOT_VERIFIED`
  - **Commit SHA chính thức:** `NOT_VERIFIED`
  - **License chi tiết & Dependency tree:** `NOT_VERIFIED`
  - **Script thực thi & Quyền truy cập filesystem/network:** `NOT_VERIFIED`
- **Điều kiện bắt buộc nếu PO muốn cài đặt sau này:** Phải tra cứu nguồn chính thức, ghim đúng release tag/commit SHA, kiểm tra license và toàn bộ dependency/script trước khi chạy; cấm tải hoặc chạy script từ nguồn chưa kiểm chứng.

## 4. Chi phí vận hành cho Solo Developer & Rủi ro
- **Overhead cao trong giai đoạn Fast-Track (`25` ngày tới `10/01/2027`):** Cài thêm CLI/framework sinh thêm tệp constitution/template song song với `docs/01-business-analysis/`, `docs/02-requirements/`, `docs/03-system-design/` dễ tạo **trùng lặp nguồn sự thật (doc drift)** và tốn thời gian đồng bộ hai hệ thống tài liệu.
- **Rủi ro bảo mật chuỗi cung ứng:** Thêm dependency bên ngoài khi chưa cần thiết.
- **Phương án thay thế tối giản (Minimum Viable SDD):** Sử dụng trực tiếp **Markdown Specification chuẩn trong `docs/02-requirements/` và `docs/03-system-design/`** kết hợp ma trận truy vết (`BRQ ↔ REQ ↔ API ↔ DB ↔ UI ↔ Test`) dưới sự kiểm soát của `AGENTS.md` + Human Review + PR.

## 5. Khuyến nghị Quyết định (Proposed Recommendation — Pending PO Approval)
- **Khuyến nghị:** **HOÃN cài đặt GitHub Spec Kit trong V1 Fast-Track (`DEFER TO POST-G1`)**; áp dụng **Minimum Viable SDD** bằng bộ đặc tả Markdown tinh gọn (`HM-REQ-002`, `HM-ARCH-001..003`, `HM-UI-001`) trực tiếp trên repository theo đúng `AGENTS.md`.
- **Điều kiện mở lại:** Nếu sau `G1 Demo` dự án mở rộng nhóm phát triển hoặc sang V2, PO có thể yêu cầu thẩm định trực tuyến version/SHA/license của GitHub Spec Kit trước khi kích hoạt.
