## 1. Task ID
- **Task ID:** `HM-XXX-000`

## 2. Trello Card
- **Trello Card:** `<URL hoặc N/A>`

## 3. Requirement / Spec Reference
- **Tài liệu nguồn / Spec liên quan:** `<ví dụ: docs/00-discovery/feasibility-report.md, docs/01-business-analysis/...>`
- **Phạm vi chức năng:** `<F01–F09 / Governance / Infrastructure>`

## 4. Scope of Changes
- Mô tả ngắn gọn các thay đổi trong đúng phạm vi task đã được Project Owner phê duyệt.
- Xác nhận không tự ý mở rộng phạm vi ngoài specification.

## 5. Acceptance Criteria
- [ ] `AC-01:` ...
- [ ] `AC-02:` ...

## 6. Files Changed
- Liệt kê các nhóm file chính bị ảnh hưởng (đối chiếu tab **Files changed**).

## 7. Testing Evidence
Ghi rõ trạng thái trung thực (`PASS` | `FAIL` | `BLOCKED` | `NOT RUN` | `N/A`) kèm lệnh thực thi và giới hạn kiểm thử:
- **Unit / Integration / API Test:** `<PASS | FAIL | BLOCKED | NOT RUN | N/A>` — `<lệnh & tóm tắt>`
- **Security / Privacy / Guardrails Test:** `<PASS | FAIL | BLOCKED | NOT RUN | N/A>` — `<lệnh & tóm tắt>`
- **AI Evaluation (`POC-AI-01..06`):** `<PASS | FAIL | BLOCKED | NOT RUN | N/A>`
- **Static / Diff / Schema Check (`git diff --check`, lint, YAML/JSON):** `<PASS | FAIL | BLOCKED | NOT RUN | N/A>`

## 8. Security Checklist
- [ ] Không chứa secrets, API keys, mật khẩu, token hoặc private keys trong code/tài liệu/log.
- [ ] Không làm suy giảm kiểm soát bảo mật P0 (`SEC01–SEC11`) hoặc vượt quyền authentication/authorization.
- [ ] Không tự ý thêm/nâng cấp dependency, cài framework/plugin hoặc kích hoạt Guardrails chưa duyệt.
- [ ] Không chỉnh sửa `AGENTS.md`, `docs/00-discovery/**` hoặc `.agents/**` ngoài phạm vi task đã duyệt.

## 9. Privacy Checklist
- [ ] Không đưa dữ liệu sức khỏe thật, CCCD, địa chỉ, hồ sơ bệnh án hoặc PII không cần thiết vào PR, ảnh chụp, log hoặc dữ liệu test.
- [ ] Không làm thay đổi quy tắc đồng ý (consent), quyền xem/sửa/xuất/xóa dữ liệu hoặc nguyên tắc tối thiểu hóa dữ liệu khi chưa được duyệt.
- [ ] Không vi phạm ranh giới AI Safety (không chẩn đoán, không kê đơn, không tự sinh số liệu dinh dưỡng chuẩn).

## 10. AI-Generated Code / Document Review
> **Lưu ý:** Đánh giá của AI (Antigravity / ChatGPT) chỉ mang tính hỗ trợ, **không phải là independent human review**.
- [ ] Toàn bộ nội dung do AI tạo/chỉnh sửa đã được Project Owner đọc, đối chiếu với specification và xác minh thủ công.
- [ ] Đã kiểm tra không có file thừa, mã lỗi hoặc giả định chưa kiểm chứng bị trình bày như sự thật.

## 11. UI Screenshots (nếu có)
- `N/A` *(Nếu có ảnh chụp màn hình: chỉ dùng dữ liệu giả lập, không lộ thông tin cá nhân hoặc secrets).*

## 12. Known Limitations & Rollback Plan
- **Giới hạn / Rủi ro còn tồn tại:** `<ghi rõ hoặc N/A>`
- **Kế hoạch Rollback:** `git revert <merge-commit-sha>` (chỉ hoàn tác phạm vi PR này; không dùng `git reset --hard` hay `git push --force` trên `main`).

## 13. Project Owner Acceptance
- [ ] Project Owner (Nguyễn Tiến Minh) đã review toàn bộ `Files changed`, xác nhận đạt Acceptance Criteria và chấp thuận Squash & Merge vào `main`.
