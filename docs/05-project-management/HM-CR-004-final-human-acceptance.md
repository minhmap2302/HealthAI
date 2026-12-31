# HM-CR-004 — Biên bản Nghiệm thu Chính thức bởi Product Owner (Final Human Acceptance)

> **Mã thay đổi:** `HM-CR-004` — Đăng ký Tự phục vụ, Xét duyệt Huấn luyện viên, Mã Giới thiệu & Thông báo Trong Ứng dụng
> **Product Owner:** Nguyễn Tiến Minh · **Ngày nghiệm thu:** `2026-12-31`
> **Trạng thái nghiệm thu:** **ACCEPTED — PRODUCT OWNER APPROVED** *(chỉ phê duyệt hợp nhất mã nguồn vào nhánh `main` sau khi CI đạt; **KHÔNG** phải phê duyệt phát hành lâm sàng hay phát hành production)*

---

## 1. Phạm vi & Quyết định Đã Phê duyệt

### 1.1 Quyết định Kiến trúc & Nghiệp vụ (`DEC-01..11`)
- `DEC-01`: Tách luồng đăng ký công khai thành 2 lựa chọn rõ ràng (*Đăng ký người dùng* và *Đăng ký làm huấn luyện viên*).
- `DEC-02`: Ứng viên Huấn luyện viên công khai khởi tạo ở vai trò `CLIENT` với đơn `PENDING_REVIEW`; tuyệt đối không tự cấp quyền `COACH`.
- `DEC-03`: Bảo toàn hoàn toàn luồng Admin cấp tài khoản Huấn luyện viên trực tiếp (`POST /api/v1/admin/coaches` + `/auth/activate-invite`).
- `DEC-04` & `DEC-05`: Thông báo trong ứng dụng (In-App Notifications) lưu cùng giao dịch cho Admin và ứng viên; không triển khai Email/Push trong phạm vi CR-004.
- `DEC-06` & `DEC-07`: Huấn luyện viên tạo mã giới thiệu dùng một lần (entropy ≥ 256-bit, chỉ lưu mã băm SHA-256), có thời hạn theo máy chủ, hỗ trợ thu hồi.
- `DEC-08` & `DEC-09`: Mã giới thiệu chỉ tạo phân công ở trạng thái `PROPOSED` (`assignment_source = COACH_REFERRAL`); việc chấp nhận phân công và bật quyền chia sẻ dữ liệu sức khỏe (`COACH_DATA_SHARING`) hoàn toàn tách biệt và tắt mặc định.
- `DEC-10` & `DEC-11`: Bảo toàn tính độc lập của Client, kế thừa đầy đủ ReBAC/RBAC và chính sách tuổi `18+` fail-closed.

### 1.2 Quyết định Mở (`CR004-OD-01..05`) & Điều chỉnh Bắt buộc (`ADJ-CR4-01..05`)
- `CR004-OD-01..05`: Chốt chuẩn hóa danh mục nghề nghiệp, chặn nâng quyền khi Client đang có phân công `ACTIVE`/`PROPOSED` (`CR004-OD-02`), thời gian chờ nộp lại 24 giờ sau từ chối (`CR004-OD-03`), khử trùng lặp & giới hạn quyền sở hữu thông báo (`CR004-OD-04`), và giới hạn số mã giới thiệu hoạt động đồng thời (`CR004-OD-05`).
- `ADJ-CR4-01..05`:
  - `ADJ-CR4-01`: Tái sử dụng `CaloVietDatePicker` và giữ nguyên CDL v1.3.
  - `ADJ-CR4-02`: Thu hồi tức thì JWT `CLIENT` cũ và refresh token sau nâng quyền (`401 UNAUTHORIZED`), khóa tuần tự `users` trước để chống tranh chấp `acceptAssignment` vs `approveApplication`.
  - `ADJ-CR4-03`: Lưu thông báo trong cùng giao dịch nghiệp vụ (rollback sạch 0 bản ghi mồ côi) kèm `dedup_key`.
  - `ADJ-CR4-04`: Bảo toàn 100% dữ liệu cá nhân (`consent_records`, `audit_logs`) sau chuyển vai trò; Admin không có quyền xem dữ liệu sức khỏe cá nhân.
  - `ADJ-CR4-05`: Đăng ký Client kèm mã giới thiệu thực hiện nguyên tử — mã lỗi/hết hạn/thu hồi trả `410 REFERRAL_INVALID_OR_EXPIRED` và rollback 0 tài khoản mồ côi; không tự động rơi về đăng ký độc lập khi chưa có lựa chọn chủ động của người dùng.

### 1.3 Các Bản Sửa Lỗi Tích hợp Đã Nghiệm thu (`INT-CR4-01..03`)
- `INT-CR4-01`: `NotificationBell.tsx` đặt lại `unreadCount = 0` khi đăng xuất và chặn response in-flight đến trễ bằng cờ `active`.
- `INT-CR4-02`: `ClientApplicationStatusCard.tsx` đặt lại `statusData = null` khi đăng xuất/đổi vai trò và chặn response in-flight đến trễ bằng `requestSeqRef`.
- `INT-CR4-03`: `AuthPage.tsx` xóa tham số `?ref=<token>` khỏi URL hiển thị bằng `window.history.replaceState` ngay sau khi đọc vào React state bộ nhớ; không lưu token trong `localStorage`/`sessionStorage`.

---

## 2. Hợp đồng API Đóng băng & Di trú Cơ sở dữ liệu

- **Hợp đồng đóng băng:** `hm-cr-004-openapi-final.yaml` (OpenAPI 3.0.3 · 15 paths · 16 operations · 26 schemas)
- **SHA-256:** `8D2409F9A949B855B5170A7134F3D35796A0756AD341AA26914F804289673D3E`
- **Di trú Flyway:**
  - `V1__init_auth_and_consent.sql` & `V2__add_coach_assignments_and_audit.sql`: **bất biến byte-for-byte**.
  - `V3__add_coach_applications_referrals_and_notifications.sql`: đã xác minh fresh migration & populated V2→V3 upgrade trên MySQL 8.4.13. Bỏ `ON DELETE CASCADE` trên `fk_coach_apps_user` do ràng buộc InnoDB đối với cột generated `pending_user_id`; không ảnh hưởng quyền xóa dữ liệu vì hệ thống dùng cơ chế xóa mềm (`DELETION_PENDING` → `DELETED`).
  - `V4`: **giữ trống và dành riêng cho `HM-UFT-03`**.

---

## 3. Tóm tắt Kết quả Kiểm thử, Bảo mật & Chế độ Bằng chứng

- **Backend (JDK 21 Gradle `test` + `bootJar`):** **45/45 PASS** (8 bộ kiểm thử, 0 lỗi, 0 bỏ qua).
- **Frontend (ESLint + TypeScript + Vitest + Vite build):** **39/39 PASS** (6 tệp kiểm thử, bao gồm hồi quy mục tiêu `INT-CR4-01 & INT-CR4-02`).
- **Hợp đồng API thực tế (qua Vite proxy → Spring Boot → MySQL 8.4.13, 0 mock):** **16/16** operations CR-004 + UFT-01/UFT-02 **PASS**.
- **Bảo mật (`SEC-CR4-01..26`):** **26/26 PASS** (chống leo thang vai trò, concurrent approve/reject, concurrent accept/approve, concurrent single-use redeem, SHA-256 hash-only, anti-enumeration `410`, atomic rollback, stale JWT/refresh `401`, quyền sở hữu thông báo, bảo toàn dữ liệu cá nhân).
- **Chế độ Bằng chứng E2E (phân biệt minh bạch):**
  - **Real Chromium Browser E2E (không mock, đồng bộ `waitForText`):** Journeys **A, B, D, F, H** (`5/5 PASS`) + kiểm tra responsive `1440px`, `390px`, `360px` (`0px` tràn ngang) và `prefers-reduced-motion`.
  - **Real API + JUnit Integration Verification (không chạy trình duyệt toàn luồng):** Journeys **C** (từ chối + cooldown 24h + controlled-clock resubmission), **E** (Client sẵn có đổi mã & chặn khi có Coach `ACTIVE`), **G** (Admin cấp Coach trực tiếp & phân công UFT-02).
- **Bảo toàn Thiết kế:** CaloViet Design Language **CDL v1.3** (*Health Bento Space*), logo chính thức, font nội bộ và bản sửa focus modal `BUG-001` giữ nguyên vẹn 100%.

---

## 4. Giới hạn Đã biết, Tính năng Trì hoãn & Cổng An toàn

- Thông báo chỉ hỗ trợ **In-App** (chưa có Email/Push).
- Đổi Coach nguyên tử trực tiếp (`OD-08`) tiếp tục trì hoãn.
- Cấu hình Docker cục bộ (`docker-compose.cr004.yml`, `.env.cr004`) và danh sách tài khoản tổng hợp cục bộ thuộc loại **Local-Only**, không đưa vào Git.
- Cổng an toàn MVP giữ nguyên: `F05 = MOCK_ONLY`, `F09 = LOCKED`, `ADULT_18_PLUS_ONLY`, `0` gọi AI ngoài.
- **Không phê duyệt lâm sàng hay phát hành production:** Biên bản này chỉ xác nhận nghiệm thu phạm vi kỹ thuật `HM-CR-004` cho việc hợp nhất có kiểm soát vào `main`.

---

## 5. Bàn giao Giai đoạn Tiếp theo (`HM-UFT-03`)

- `V4` được giữ trống cho `HM-UFT-03` (hồ sơ sức khỏe & mục tiêu dinh dưỡng).
- `OQ-11` vẫn ở trạng thái **`EXPERT_REVIEW_PENDING`**; **chưa** cấp phép gọi AI thực tế hay mở `F09`.
- `HM-UFT-03` sẽ kế thừa trực tiếp hạ tầng danh tính/vai trò (`ADMIN`/`COACH`/`CLIENT`), ranh giới phân công & consent `COACH_DATA_SHARING` tách biệt, cùng điểm vào onboarding Client trên `/dashboard` và `/profile`.
