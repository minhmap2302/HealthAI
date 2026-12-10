# Security Policy — HealthMate AI Vietnam (HealthAI)

> **Trạng thái dự án:** HealthMate AI Vietnam hiện đang trong **giai đoạn phát triển (Pre-MVP)**, chưa phải là sản phẩm y tế hoặc dịch vụ chăm sóc sức khỏe ở môi trường production. Không sử dụng repository này để xử lý hoặc lưu trữ dữ liệu sức khỏe thật.

---

## 1. Kênh báo cáo lỗ hổng bảo mật & quyền riêng tư

- **Tuyệt đối không** tạo GitHub Issue công khai, Pull Request công khai hoặc bình luận công khai để báo cáo lỗ hổng bảo mật, sự cố rò rỉ dữ liệu hoặc secrets bị lộ.
- **Kênh báo cáo riêng tư dự kiến:** **GitHub Private Vulnerability Reporting**
  - URL: https://github.com/minhmap2302/HealthAI/security/advisories/new
  - **Trạng thái kênh:** `Pending Activation` *(chờ Project Owner bật và xác minh trực tiếp trong GitHub Repository Settings → Code security)*.
- **Thời gian phản hồi (SLA):** `TBD` — dự án phát triển cá nhân, chưa cam kết SLA phản hồi chính thức khi chưa được Project Owner phê duyệt.

---

## 2. Nguyên tắc gửi báo cáo an toàn

Khi gửi báo cáo qua kênh riêng tư (sau khi được kích hoạt):
- **Không** gửi dữ liệu sức khỏe thật, hồ sơ bệnh án, CCCD, địa chỉ nhà, thông tin định danh cá nhân (PII) hoặc thông tin thanh toán.
- **Không** gửi API key thật, mật khẩu thật hay token đang hoạt động; chỉ mô tả loại thông tin bị ảnh hưởng và vị trí phát hiện.
- **Không** thực hiện kiểm thử xâm nhập phá hủy, từ chối dịch vụ (DoS) hoặc truy cập dữ liệu của người dùng khác.
- Khuyến khích cung cấp: mô tả ngắn gọn lỗ hổng, file/thành phần bị ảnh hưởng, bước tái hiện bằng **dữ liệu giả lập** và mức độ ảnh hưởng ước tính.

---

## 3. Quy trình xử lý khi phát hiện rò rỉ Secret (Secret Leakage)

Mọi API key, token, mật khẩu hoặc private key bị đưa lên repository Public đều phải được coi là **đã bị lộ ngay lập tức**. Project Owner thực hiện theo 4 bước:

1. **Revoke (Thu hồi ngay lập tức):** Vô hiệu hóa hoặc thu hồi key/token/credential bị lộ tại nhà cung cấp tương ứng trước tiên.
2. **Rotate (Xoay và thay mới):** Tạo credential mới hoàn toàn, lưu ngoài Git (secret manager / biến môi trường bảo vệ cục bộ) và cập nhật các môi trường hợp lệ.
3. **Audit (Kiểm tra dấu vết):** Rà soát lịch sử truy cập, audit log và billing/quota của nhà cung cấp để phát hiện mọi sử dụng trái phép.
4. **Remediation (Khắc phục & Ngăn tái diễn):** Loại bỏ secret khỏi phiên bản hiện tại, đánh giá việc làm sạch lịch sử Git theo hướng dẫn chính thức của GitHub, cập nhật `.gitignore` và củng cố biện pháp phòng ngừa (Secret Scanning / Push Protection / kiểm tra diff).

---

## 4. Phạm vi loại trừ & Tham chiếu

- HealthAI tuân thủ nguyên tắc **Security by Design**, **Privacy by Design** và **AI Safety** (không chẩn đoán bệnh, không kê đơn, không thay thế bác sĩ).
- Chi tiết kiến trúc bảo mật, kiểm soát P0 (`SEC01–SEC11`) và căn cứ pháp lý (Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15) xem tại `docs/00-discovery/security-legal-research.md`.
