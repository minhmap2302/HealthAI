# HM-UFT-02 — Biên bản Nghiệm thu Cuối cùng của Project Owner (`HM-UFT-02-final-human-acceptance.md`)

| Thuộc tính | Giá trị |
|---|---|
| **Gói công việc** | `HM-UFT-02` — Coach Assignment, Explicit Health-Data Consent & ReBAC (+ Accepted Polish) |
| **Trạng thái nghiệm thu** | **Accepted — Product Owner Approved** *(Chờ phê duyệt merge PR thủ công)* |
| **Ngày nghiệm thu** | `2026-12-30` |
| **Project Owner** | Nguyễn Tiến Minh |
| **Baseline `origin/main`** | `e92586a6b10c8249e93d20bb87a2c1b0ceec1325` (PR #15 — UFT-01 Merged & Frozen) |
| **Nhánh tích hợp** | `feat/hm-uft-02-integrated` (`feat/hm-uft-02-backend` `adb1f8d` + `feat/hm-uft-02-frontend` `e2f8511`) |
| **Hợp đồng API khóa (`SHA-256`)** | `8B0A05AEE1CAD2A0014C28D75F0AE876D89A0F9A459D9A048C05C3EE8DBB6CE3` |
| **Chuẩn thiết kế** | CaloViet Design Language v1.3 — Health Bento Space (`ACCEPTED — DESIGN FROZEN`) |

---

## 1. Phạm vi Nghiệp vụ & Kỹ thuật Đã Nghiệm thu

### 1.1 Phạm vi cốt lõi HM-UFT-02
- **Quản lý phân công cho Quản trị viên (`/admin/assignments`):** Liệt kê phân công kèm lọc trạng thái & phân trang, đề xuất phân công mới cho Huấn luyện viên (`ACTIVE`) và Khách hàng (`ACTIVE`), kết thúc phân công có xác nhận modal, chỉ hiển thị siêu dữ liệu vận hành (0 PII sức khỏe).
- **Trải nghiệm Khách hàng (`/profile`, `/dashboard`):** Bảo toàn Chế độ Độc lập (`CLIENT_INDEPENDENT`), tiếp nhận và chấp nhận/từ chối đề xuất `PROPOSED`, quản lý quyền đồng ý chia sẻ dữ liệu `COACH_DATA_SHARING` tách biệt (mặc định tắt `false` sau khi chấp nhận phân công), cấp/thu hồi quyền chia sẻ tường minh, kết thúc đồng hành, xem lịch sử phân công và lịch sử đồng ý (`/api/v1/privacy/consents`).
- **Không gian Huấn luyện viên (`/coach`):** Tải danh sách học viên được ủy quyền (`ACTIVE` + có consent hiệu lực) từ `GET /api/v1/coach/clients`, hiển thị mốc phạm vi lịch sử `activatedAt`, kiểm tra ReBAC trực tiếp qua `GET /api/v1/coach/clients/{clientId}/access-check`, tự động làm mới danh sách khi bị thu hồi mà không gây đăng xuất giả.
- **Kiến trúc bảo mật & ReBAC phía Backend:** `CoachAccessPolicy` tập trung (không cache trên JWT), 11 endpoint UFT-02 theo chuẩn RFC 7807 tiếng Việt, kiểm soát sở hữu chặt theo `SecurityContext`, khóa bi quan kết hợp ràng buộc CSDL `uk_one_active_coach_per_client` bảo toàn bất biến tối đa 1 Huấn luyện viên `ACTIVE` / Khách hàng trên MySQL 8.4.13 thực.

### 1.2 Các hạng mục Polish đã được PO chấp thuận
- **`BUG-002`:** Thay cột hiển thị ID thô thành cột `STT` liên tục theo phân trang (`page * pageSize + index + 1`) và tự đặt lại từ `1` khi lọc; bảo toàn ID CSDL nội bộ cho API và React key.
- **`BUG-003`:** Modal kết quả cấp lời mời Huấn luyện viên hiển thị giờ hiện tại theo múi giờ Việt Nam (`Asia/Ho_Chi_Minh`), mốc hết hạn thực tế do máy chủ cấp, bộ đếm ngược sống từng giây (dọn `clearInterval` sạch), không tự bịa thời điểm tạo khi API không trả về, tự động vô hiệu hóa thao tác sao chép khi lời mời hết hạn.
- **`BUG-004`:** Xây dựng component dùng chung không thêm dependency `CaloVietDatePicker` (chuẩn CDL v1.3) hỗ trợ đồng thời nhập trực tiếp `DD/MM/YYYY` và popup lịch chọn Tháng/Năm nhanh cho năm sinh lịch sử, kiểm tra năm nhuận/ngày hợp lệ, điều hướng bàn phím + `Escape` khôi phục tiêu điểm, vô hiệu hóa ngày chưa đủ 18 tuổi trên lịch, xuất ISO `YYYY-MM-DD`; đã tích hợp vào `/register` và `/activate-invite`.
- **`ADJ-001`:** Khởi tạo tài khoản tổng hợp nội bộ cho PO review thông qua đúng luồng ứng dụng mà không làm suy yếu chính sách mật khẩu.

---

## 2. Bất biến Bảo mật, Quyền riêng tư & Cổng An toàn

- **Tách biệt Chấp nhận Phân công vs. Chia sẻ Dữ liệu:** Chấp nhận phân công không bao giờ tự động cấp quyền `COACH_DATA_SHARING`; quyền chia sẻ gắn theo `assignment_id` và **không tự chuyển** từ phân công đã kết thúc sang phân công mới (kể cả cùng Huấn luyện viên).
- **Thu hồi tức thì & Tài khoản tạm khóa:** Thu hồi consent hoặc kết thúc phân công hoặc tạm khóa tài khoản (`SUSPENDED`) chặn truy cập Coach ngay ở yêu cầu tiếp theo.
- **Mốc hiển thị lịch sử:** Mọi ủy quyền trả về đúng `historicalVisibilityBoundary == activatedAt` (`CR003-OD-06`).
- **Quyền hạn Quản trị viên:** Admin không có quyền truy cập toàn cục dữ liệu sức khỏe cá nhân; mọi DTO phân công Admin chứa 0 PII sức khỏe.
- **Audit Logs:** Ghi nhận đầy đủ sự kiện vòng đời phân công & consent, 0 email/mật khẩu/token/PII sức khỏe.
- **Cổng an toàn không thương lượng (bảo toàn 100%):**
  - `F05`: `MOCK_ONLY` (0 lời gọi AI bên ngoài).
  - `F09`: `LOCKED`.
  - `ADULT_18_PLUS_ONLY`: cưỡng chế fail-closed cho mọi vai trò.
- **Quyết định tiếp tục hoãn (`OD-08`):** Chuyển phân công nguyên tử trực tiếp tiếp tục hoãn (`replaceActive=true` trả `409 DIRECT_REASSIGNMENT_DEFERRED`; Khách hàng đang có Coach `ACTIVE` trả `409 ACTIVE_COACH_ALREADY_EXISTS`).

---

## 3. Chính sách Cấu hình & Thông tin Xác thực Cục bộ

- **Tài khoản thử nghiệm cục bộ (`ADJ-001`):** Lưu riêng ngoài kho Git tại thư mục runtime cục bộ; tuyệt đối không commit thông tin đăng nhập, JWT, cookie hay token kích hoạt vào lịch sử Git hoặc báo cáo.
- **Cấu hình Docker UFT-02 (`docker-compose.uft02.yml`):** Phân loại là **cấu hình runtime cục bộ ngoài Git** (`Local Runtime Configuration`), không chứa bí mật dạng chuỗi trần, không đưa vào kho mã nguồn.
- **File bảo vệ không thay đổi:** `AGENTS.md`, `V1`/`V2` migrations (byte-for-byte), `package.json`, `package-lock.json`, `backend/build.gradle*`, `index.css`, `Primitives.tsx`, logo chính thức và CDL v1.3.

---

## 4. Tóm tắt Kết quả Kiểm chứng

- **Backend (JDK 21 `ms-21.0.11`, `--rerun-tasks`):** `39/39` JUnit tests PASS (`0` fail, `0` error, `0` skipped), `bootJar` PASS.
- **Frontend:** `npm run lint` PASS, `npm run typecheck` PASS, `npm run test` (`33/33` Vitest PASS), `npm run build` PASS.
- **Tích hợp thực tế trên MySQL 8.4.13 & Chromium đa phiên (0 mock):** `22/22` luồng `E2E-01..22` PASS, `18/18` `SEC-UFT02-01..18` PASS, `10/10` `FE-UFT02-01..10` PASS, nâng cấp `V1 → V2` có dữ liệu trên DB dùng một lần PASS, responsive `1440px`/`390px`/`360px` đạt `0` tràn ngang và giữ nguyên bản sửa tiêu điểm `BUG-001`.
- **Hạn chế không chặn:** `ProvisionCoachResponse` chưa trả trường thời điểm tạo lời mời nên UI chỉ hiển thị giờ hiện tại VN, mốc hết hạn thực tế từ máy chủ và đếm ngược sống (không tự bịa thời điểm tạo).

---

## 5. Bước Tiếp theo (`HM-CR-004` — Chưa Triển khai)

- `HM-CR-004` là thay đổi đã duyệt cho giai đoạn kế tiếp và **hoàn toàn chưa được triển khai trong đợt này**.
- Mọi công việc tạo nhánh hoặc triển khai `HM-CR-004` chỉ được bắt đầu sau khi PO trực tiếp phê duyệt và merge Pull Request của `HM-UFT-02` vào `main`.
