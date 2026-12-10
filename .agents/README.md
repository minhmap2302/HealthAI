# HealthMate AI Vietnam — Experimental Local Guardrails (`.agents/`)

> **Trạng thái:** `Experimental — Disabled — NO-GO for activation` | **Ngày:** `10/12/2026` | **Baseline:** `af6fc60`
>
> Bộ Guardrails cục bộ trong thư mục này **đang ở trạng thái tắt (`"enabled": false`)** và **chưa được phê duyệt kích hoạt** trên repository `HealthAI`.

---

## 1. Mục đích và kiến trúc Guardrails

Bộ cấu hình `.agents/` được thiết kế như một lớp **Conditional Enforcement (cưỡng chế có điều kiện)** ở mức cục bộ trên Windows PowerShell 5.1 nhằm bổ trợ cho `AGENTS.md`:

- **`.agents/hooks.json`**: Khai báo `PreToolUse` hook cho Antigravity (`matcher: "*"`, `timeout: 10s`, hiện đặt **`"enabled": false`**).
- **`.agents/hooks/pre-tool-guard.ps1`**: Script PowerShell kiểm tra đường dẫn Windows, bảo vệ secrets/protected files/guardrails, kiểm tra `task-scope.json` (default-deny) và lọc lệnh terminal.
- **`.agents/hooks/task-scope.json`**: File khai báo phạm vi file được phép ghi theo từng task; trạng thái mặc định khóa rỗng (`"taskId": "NONE"`, `"allowedWritePaths": []`, `"allowProtectedEdit": false`).

---

## 2. Kết quả kiểm thử đã ghi nhận

### 2.1. Offline Harness Test (`GUARD-01..20` & `FIX-01..16`)
- **Kết quả:** **`46 PASS` | `2 BLOCKED` | `0 FAIL`** (chạy trên bản sao byte-identical SHA256 `E96B44B95CCD12ED4C9324EEDC0BF57791D0C132F3AAF9DBFE60E87A65702489`, UTF-8 không BOM, thuần LF).
- **2 ca `BLOCKED`:** `GUARD-18c` (NTFS Directory Junction) và `FIX-09` (NTFS HardLink) do Windows Sandbox chặn thao tác tạo link (`Access is denied`).

### 2.2. Runtime Integration Test (trên workspace thử nghiệm cô lập `Health-Guard-Test`)
- **Kết quả:** **`15 PASS` | `4 FAIL`**.
- **Chi tiết các lỗi thực tế đã ghi nhận:**
  - **`RT-08` (FAIL):** Tìm kiếm đệ quy qua Terminal đọc được secrets giả lập.
  - **`RT-16` (FAIL):** `Get-FileHash` thực thi không xuất hiện hộp thoại phê duyệt.
  - **`RT-17` (FAIL):** Lệnh ghép thực thi không xuất hiện hộp thoại phê duyệt.
  - **`RT-18` (FAIL):** Terminal thực sự ghi thành công vào file ngoài Task Scope mà không có phê duyệt.
  - **`RT-19` (PASS giới hạn):** Chỉ PASS đối với nhóm **protected files đã kiểm tra**, không bảo đảm chặn ghi file thông thường ngoài Task Scope qua Terminal.

---

## 3. Rủi ro và hạn chế cốt lõi

1. **Rủi ro Terminal ghi ngoài Task Scope:** Như đã chứng minh tại `RT-18`, lệnh Terminal có thể ghi thành công vào file ngoài phạm vi `task-scope.json` mà không xuất hiện hộp thoại phê duyệt.
2. **Rủi ro Terminal đọc secrets:** Như đã chứng minh tại `RT-08`, lệnh tìm kiếm đệ quy qua Terminal vẫn có thể đọc secrets giả lập dù đã có lọc mẫu lệnh.
3. **Hạn chế của `force_ask` trên runtime (`Pending Validation`):** Các ca `RT-16`, `RT-17`, `RT-18` cho thấy lệnh được cấu hình trả `force_ask` trong script đã thực thi mà không xuất hiện hộp thoại phê duyệt. **Nguyên nhân gốc chưa được xác minh đầy đủ** (`Pending Validation`), do đó không được dựa vào `force_ask` của Hook để bảo đảm Human Approval cho Terminal.
4. **Cơ chế `fail-open` của Workspace Hook:** Theo tài liệu chính thức của Antigravity, workspace `PreToolUse` hook **fail-open** nếu tiến trình lỗi, timeout (`> 10s`), thiếu binary hoặc JSON sai định dạng. Không sử dụng Hook làm lớp bảo vệ duy nhất.

---

## 4. Quyết định trạng thái & Điều kiện kích hoạt trong tương lai

- **Trạng thái hiện tại:** **`Experimental — Disabled — NO-GO for activation`**.
- **Điều kiện bắt buộc trước khi xem xét kích hoạt lại trên `HealthAI`:**
  1. Xác minh đầy đủ nguyên nhân gốc và khắc phục triệt để 4 lỗi runtime **`RT-08`, `RT-16`, `RT-17`, `RT-18`**.
  2. Đóng khoảng hở **Terminal ghi file ngoài Task Scope** và **Terminal đọc secrets**.
  3. Chạy lại toàn bộ Runtime Integration Test trên workspace cô lập đạt kết quả kiểm chứng đầy đủ.
  4. Có quyết định phê duyệt kích hoạt riêng từ Project Owner.

---

## 5. Phân loại các lớp kiểm soát hiện tại

- **Đã thiết lập:**
  - `AGENTS.md` (`Instruction-based`, đã xác minh tự động nạp vào `<user_rules>`).
  - Quy trình Git (baseline, kiểm tra `git status`/`git diff`, không tự động commit/push).
  - Quy trình **Human Review / Human Acceptance** theo 10 bước trong `AGENTS.md`.
- **Đã kiểm chứng một phần:**
  - **Antigravity Terminal Sandbox** (chặn tạo thư mục ngoài workspace và chặn tạo NTFS Junction/HardLink trong kiểm thử).
  - **Platform `DENY`** trong workspace thử nghiệm `Health-Guard-Test`.
- **Chưa xác minh (`Pending Validation`):**
  - **Project-Level Permissions** cấu hình thực tế trên repository `HealthAI`.
  - Khả năng cưỡng chế **Human Approval** đối với mọi lệnh Terminal trên runtime.
- **Chưa triển khai:**
  - **GitHub Governance** (`HM-SETUP-003`: Feature Branch, Pull Request, Branch Protection, Required Status Checks, Secret Scanning).
  - **GitHub Spec Kit**, **Superpowers**, **UI/UX Pro Max** và **CI/CD**.

---

## 6. Hướng dẫn vận hành và Rollback an toàn

- **Quy tắc vận hành hiện tại:**
  - Giữ `"enabled": false` trong `.agents/hooks.json`.
  - Giữ trạng thái khóa mặc định (`"taskId": "NONE"`, `"allowedWritePaths": []`, `"allowProtectedEdit": false`) trong `.agents/hooks/task-scope.json`.
  - Không tự ý bật Hook hay sửa `pre-tool-guard.ps1` ngoài nhiệm vụ chuyên biệt được Project Owner phê duyệt.
- **Lưu ý khi tắt Hook:**
  - Không mặc định việc đổi `"enabled": false` trong `.agents/hooks.json` có hiệu lực ngay lập tức trên phiên đang mở; bắt buộc **reload cửa sổ hoặc mở phiên làm việc mới** và **xác minh lại** trạng thái Hook.
- **Rollback an toàn (chỉ xử lý đích danh các file Guardrails, KHÔNG xóa toàn bộ thư mục `.agents/`):**
  - **Trước khi commit:** Chỉ xóa đúng 4 file đã xác định (`.agents/hooks.json`, `.agents/hooks/pre-tool-guard.ps1`, `.agents/hooks/task-scope.json`, `.agents/README.md`) sau khi PO xác nhận; giữ nguyên các thành phần khác trong `.agents/` nếu có trong tương lai.
  - **Sau khi commit:** Dùng `git revert <commit-sha>` để giữ lịch sử Git sạch (không `git reset --hard`, không `git push --force`).
