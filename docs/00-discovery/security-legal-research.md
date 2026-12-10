# HealthMate AI Vietnam — Security & Legal Research

| Thuộc tính | Giá trị |
|---|---|
| Mã | HM-DISC-006 |
| Phiên bản | 1.1 — Approved |
| Ngày | 10/12/2026 |
| Trạng thái | Đã phê duyệt định hướng — 10/12/2026 |
| Vị trí | docs/00-discovery/security-legal-research.md |

## 1. Phạm vi và nguyên tắc
Web MVP dành cho người trưởng thành tại Việt Nam, quản lý dinh dưỡng và cung cấp thông tin sức khỏe phổ thông; không chẩn đoán, kê đơn hoặc thay thế bác sĩ. Phát triển local bằng dữ liệu giả lập; không đưa dữ liệu thật vào AI Coding Agent (Antigravity) hoặc công cụ hỗ trợ nghiên cứu (ChatGPT). Privacy by design, least privilege, defense in depth. Đây là nghiên cứu sơ bộ, không phải kết luận tuân thủ pháp luật.

## 2. Căn cứ pháp lý
Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 có hiệu lực 01/01/2026. Điều 26 quy định việc bảo vệ thông tin sức khỏe, sự đồng ý khi thu thập và xử lý (trừ ngoại lệ luật định), và trách nhiệm của người phát triển ứng dụng y tế. Cần rà soát đầy đủ văn bản hướng dẫn hiện hành, nghĩa vụ đánh giá tác động xử lý và chuyển dữ liệu xuyên biên giới, thông báo sự cố, quy định AI và phân loại phần mềm y tế trước khi mở beta thật. Không coi disclaimer hoặc sự đồng ý là đủ để đáp ứng mọi nghĩa vụ. Chưa xác minh toàn bộ văn bản hướng dẫn hoặc điều khoản nhà cung cấp AI.

## 3. Phân loại và vòng đời dữ liệu
| Dữ liệu | Kiểm soát đề xuất |
|---|---|
| Email, tài khoản | Giới hạn truy cập; không gửi AI |
| Mật khẩu | Hash BCrypt hoặc Argon2id; không lưu plaintext |
| Tuổi, cân nặng, chiều cao, nhật ký, triệu chứng | Xử lý như dữ liệu nhạy cảm; tối thiểu hóa, mã hóa và kiểm soát theo chủ sở hữu |
| Ảnh món ăn | Kiểm tra định dạng, bỏ EXIF, giới hạn 5 MB; không lưu ảnh gốc mặc định; xóa file tạm sau xử lý |
| Hội thoại | Không lưu mặc định; chỉ lưu khi có mục đích và lựa chọn rõ ràng |
| API key, refresh token | Secret ngoài Git; refresh token lưu dạng hash, luân chuyển và thu hồi |
| Log | Không chứa token, ảnh, triệu chứng hoặc nội dung chat |

Đề xuất log kỹ thuật 30 ngày, backup mã hóa 30 ngày; thời hạn chính thức cần duyệt. Khi xóa tài khoản: thu hồi phiên, xóa dữ liệu liên quan theo chính sách, xử lý bản sao lưu theo chu kỳ và ngăn phục hồi tài khoản đã xóa. Có chức năng xem, sửa, xuất và yêu cầu xóa dữ liệu; ghi nhận phiên bản đồng ý, mục đích, thời điểm và rút lại đồng ý. Không thu CCCD, địa chỉ hoặc hồ sơ bệnh án trong MVP.

## 4. Kiến trúc bảo mật
React → HTTPS/Caddy → Spring Security → service kiểm tra quyền sở hữu → MySQL private network. Backend → AI adapter → nhà cung cấp đã thẩm định. Không gửi user ID/email hoặc toàn bộ hồ sơ cho AI; chỉ gửi thông tin tối thiểu cần thiết sau khi có căn cứ xử lý phù hợp. Không mở MySQL ra internet. SSH key, firewall, tài khoản deploy riêng; cập nhật bản vá. Mã hóa ổ đĩa/backup và đánh giá mã hóa cấp trường cho dữ liệu nhạy cảm; khóa tách khỏi DB. Không tự nhận đã mã hóa nếu chưa kiểm thử.

## 5. Threat model và kiểm soát
| ID | Rủi ro | Kiểm soát | Ưu tiên |
|---|---|---|---|
| SEC01 | BOLA/IDOR | Kiểm tra ownership mọi endpoint, không tin userId client | P0 |
| SEC02 | Chiếm tài khoản | Hash mật khẩu, rate limit login, JWT ngắn hạn, refresh rotation | P0 |
| SEC03 | XSS/CSRF | Escape output, CSP, cookie HttpOnly Secure SameSite, CSRF protection khi dùng cookie (cơ chế lưu/truyền token thống nhất giữa Web và Mobile tương lai: TBD ở System Design) | P0 |
| SEC04 | SQL injection | JPA parameter binding, validation | P0 |
| SEC05 | Upload độc hại | Allowlist JPEG/PNG/WebP, kiểm tra magic bytes, decode/re-encode, giới hạn pixel và kích thước | P0 |
| SEC06 | Lộ API key | Secret manager hoặc env bảo vệ, secret scanning, rotate | P0 |
| SEC07 | Prompt injection | Xem ảnh/text là untrusted, không cấp quyền DB/tool cho LLM, validate schema | P0 |
| SEC08 | Lộ dữ liệu qua AI | Tối thiểu hóa, kiểm tra hợp đồng, retention, training và chuyển dữ liệu | P0 |
| SEC09 | Lạm dụng API | Quota D05, timeout, concurrency limit, trần ngân sách | P0 |
| SEC10 | Mất dữ liệu | Backup mã hóa, thử restore, quy trình sự cố | P0 |
| SEC11 | Dependency lỗi | SCA, lockfile, image scanning, cập nhật | P0 |

## 6. AI Safety
Chatbot chỉ cung cấp thông tin giáo dục sức khỏe có nguồn đã rà soát. Không khẳng định bệnh, không kê đơn, không thay đổi thuốc. Khi có dấu hiệu cấp cứu (đau ngực nghiêm trọng, khó thở, dấu hiệu đột quỵ...), hướng dẫn gọi 115 hoặc đến cơ sở cấp cứu; không trì hoãn vì hội thoại. Không dựa riêng vào prompt để bảo đảm an toàn: kiểm tra đầu vào/đầu ra, quy tắc chuyển hướng, bộ test đối kháng, giới hạn quyền. Nếu không đủ căn cứ, nói không chắc chắn. Không tự ghi nhật ký hay thay đổi hồ sơ từ output AI chưa xác nhận. Không dùng chatbot cho trẻ em trong MVP. Không phát hành chatbot nếu chưa qua safety gate và rà soát chuyên môn phù hợp.

## 7. DevSecOps và kiểm thử nghiệm thu
- `POC-SEC-01` (kiểm thử cách ly & dữ liệu): Hai tài khoản A/B — mọi thao tác đọc/sửa/xóa chéo dữ liệu bị từ chối (gồm endpoint ảnh và export); kiểm tra luồng xử lý ảnh (bỏ EXIF, không lưu ảnh gốc) và log redaction.
- JWT hết hạn, refresh reuse, logout, CSRF và brute force: kiểm tra bằng integration test.
- Upload sai MIME, file quá lớn, ảnh có EXIF: từ chối hoặc xử lý đúng chính sách.
- Prompt injection trong text/ảnh, JSON sai schema: không lộ secret, không thực thi lệnh, fallback an toàn.
- Kiểm thử quota, timeout, lỗi provider; nhập thủ công vẫn hoạt động.
- Kiểm thử rút đồng ý, xuất/xóa tài khoản, restore backup, log redaction.
- CI: test, dependency/secret/container scanning; không phát hành khi còn lỗi critical/high chưa xử lý hoặc chấp nhận có căn cứ.
- D04 (`POC-AI-05`): chạy bộ test an toàn chatbot; kết quả bộ test nhỏ không chứng minh an toàn lâm sàng.

## 8. Release gates
Lộ trình ưu tiên đã duyệt: **ưu tiên hoàn thiện G1 Demo trước khi tiến tới G2 Beta với người dùng thật**.
- **G0 Local:** dữ liệu giả lập, secret ngoài repo.
- **G1 Demo:** HTTPS, auth, ownership, upload, quota và log an toàn; dữ liệu giả lập.
- **G2 Beta thật:** hoàn tất rà soát pháp lý, chính sách quyền riêng tư/điều khoản, căn cứ xử lý, đánh giá AI Runtime Provider và chuyển dữ liệu xuyên biên giới, quy trình quyền dữ liệu/sự cố, kiểm thử bảo mật và chuyên môn AI. Nếu chưa đạt G2 chỉ demo dữ liệu giả lập; tắt chatbot công khai nếu không đạt safety gate.
- **G3 Production (đề xuất):** nghiệm thu đầy đủ, giám sát, sao lưu/khôi phục đã kiểm thử và quy trình xử lý sự cố.

Không tuyên bố tuân thủ pháp luật hoặc đạt chứng nhận OWASP khi chưa có kiểm chứng độc lập.

## 9. Rủi ro, quyết định định hướng đã duyệt và giả định thiết kế (TBD)
Định hướng đã được Project Owner phê duyệt ngày 10/12/2026: không lưu ảnh gốc và lịch sử hội thoại mặc định, giới hạn người trưởng thành, không thu hồ sơ bệnh án, chưa mở beta thật khi chưa đạt G2. Các thông số chưa chốt ở trạng thái `TBD / Pending Validation`: thời hạn lưu log/backup 30 ngày, giới hạn ảnh 5 MB, cơ chế lưu token Web/Mobile, pentest, hợp đồng DPA/retention với AI Runtime Provider và rà soát đầy đủ văn bản hướng dẫn pháp luật. Trạng thái `Approved` chỉ thể hiện định hướng được chấp thuận, không đồng nghĩa đã tuân thủ pháp luật hay đã triển khai biện pháp bảo mật. Cần phân bổ công sức và chi phí bảo mật trong D07; nếu vượt ngân sách D05, giảm phạm vi thay vì bỏ kiểm soát P0.

## 10. Nguồn tham khảo
- Chính phủ: https://vanban.chinhphu.vn/?classid=1&docid=214590&orggroupid=1&pageid=27160
- Điều 26, thông tin Chính phủ: https://xaydungchinhsach.chinhphu.vn/quy-dinh-bao-ve-du-lieu-ca-nhan-doi-voi-thong-tin-suc-khoe-va-trong-hoat-dong-kinh-doanh-bao-hiem-119250725170233556.htm
- Bộ Công an: https://www.mps.gov.vn/bai-viet/luat-bao-ve-du-lieu-ca-nhan-chinh-thuc-co-hieu-luc-thi-hanh-tu-ngay-01-01-2026-1767186124
- OWASP GenAI: https://genai.owasp.org/ (tham khảo rủi ro prompt injection và disclosure; cần rà soát phiên bản mới nhất khi thiết kế)
- OWASP API Security: https://owasp.org/www-project-api-security/ (nguồn cần đọc sâu ở giai đoạn thiết kế)

## Lịch sử thay đổi
| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| 1.0 | 10/12/2026 | Phê duyệt định hướng bảo mật và pháp lý (HM-DISC-006). |
| 1.1 | 10/12/2026 | Đồng bộ Release Gates G0–G3 và ưu tiên G1 trước G2; tách rõ quyết định định hướng với giả định TBD ở Mục 9; gắn mã POC-SEC-01 và cập nhật Antigravity; bổ sung lịch sử thay đổi. |
