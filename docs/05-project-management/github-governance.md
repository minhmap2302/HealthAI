# HealthMate AI Vietnam — GitHub Governance

| Thuộc tính | Giá trị |
|---|---|
| Mã tài liệu | HM-SETUP-003 |
| Phiên bản | 1.0 |
| Ngày | 10/12/2026 |
| Project Owner | Nguyễn Tiến Minh |
| Repository | https://github.com/minhmap2302/HealthAI |
| Ngữ cảnh áp dụng | Public Repository · GitHub Free · Solo Developer |

> Tài liệu này cụ thể hóa quy trình quản trị GitHub cho HealthAI và mang tính bổ trợ cho `AGENTS.md` (không ghi đè `AGENTS.md` hoặc quyết định của Project Owner). Các cấu hình trên giao diện GitHub trong tài liệu này **chưa tự động được bật** cho đến khi Project Owner thực hiện thủ công và xác minh.

---

## 1. Branch Strategy — GitHub Flow

HealthAI áp dụng **GitHub Flow** (phù hợp solo developer, tránh độ phức tạp không cần thiết của Git Flow):
- **`main`**: Nhánh chính duy nhất, luôn ở trạng thái sạch và có thể kiểm chứng.
- **Nhánh ngắn hạn theo task:** Mọi thay đổi (sau khi Ruleset `protect-main` được bật và xác minh) thực hiện trên nhánh tách từ `main`, hợp nhất qua Pull Request và tự động xóa nhánh sau khi merge.
- **Quy ước đặt tên nhánh gắn Task ID (Trello):**
  - Định dạng: `<type>/<task-id>-<short-kebab-description>`
  - Các prefix hợp lệ: `feat/`, `fix/`, `docs/`, `chore/`, `refactor/`, `test/`.
  - Ví dụ:
    - `docs/hm-ba-001-problem-statement`
    - `feat/hm-f01-auth-login`
    - `fix/hm-f06-kcal-rounding`
    - `chore/hm-setup-003-github-governance`
    - `refactor/hm-f04-food-mapper`
    - `test/hm-poc-ai-01-food-scanner`
- AI Coding Agent **không** tự ý tạo, chuyển hoặc xóa branch khi chưa có lệnh/phê duyệt từ Project Owner.

---

## 2. Commit Convention — Conventional Commits

- Định dạng: `<type>(<optional-scope>): <imperative-english-summary>`
- 10 loại chuẩn được phép: `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `ci`, `build`, `perf`, `revert`.
- Ví dụ chuẩn cho HealthAI:
  - `docs(ba): add problem statement for HM-BA-001`
  - `feat(diary): save nutrientSnapshot on meal confirmation`
  - `fix(scanner): preserve null for missing nutrition values`
  - `test(security): add cross-account BOLA isolation tests`
  - `chore(github): add PR template, issue forms, and SECURITY.md`
  - `ci(security): add dependency and secret scanning workflow`
  - `build(backend): pin Spring Boot and Spring AI versions after POC`
  - `perf(diary): index meal entries by userId and consumedAt`
  - `refactor(ai): isolate FoodRecognitionProvider adapter`
  - `revert: chore(github): revert temporary configuration`

---

## 3. Pull Request & Solo Developer Review Policy

- **Merge Strategy:** **Squash and merge** (1 PR = 1 commit Conventional Commit sạch trên `main`, dễ truy vết và `git revert`).
- **Dọn nhánh:** Bật **Automatically delete head branches** sau khi merge.
- **Chính sách Review cho Solo Developer:**
  - `Required approvals = 0` (tránh tự khóa merge vì GitHub không cho tác giả tự approve PR của chính mình).
  - Mọi PR bắt buộc điền đủ 13 mục trong `.github/pull_request_template.md`, phân biệt rõ `PASS`, `FAIL`, `BLOCKED`, `NOT RUN`, `N/A`.
  - **AI-generated code review không thay thế independent human review:** Project Owner bắt buộc đọc diff thủ công, xác minh Acceptance Criteria và tự tích mục nghiệm thu trước khi bấm merge.

---

## 4. Repository Ruleset `protect-main`

Cấu hình mục tiêu cho nhánh mặc định `main`:
- **Require a pull request before merging:** `ON` (`Required approvals = 0`).
- **Block force pushes:** `ON`.
- **Restrict deletions (`main`):** `ON`.
- **Require conversation resolution before merging:** `ON` *(nếu khả dụng trên giao diện Rulesets)*.
- **Admin Bypass:** **Không cấp bypass mặc định** để buộc mọi thay đổi thông thường đi qua Pull Request (trường hợp khẩn cấp thực sự, PO chủ động điều chỉnh tạm thời trên Settings và khóa lại ngay sau đó).
- **Required Status Checks:** **Hoãn (`Deferred`)** — tuyệt đối không cấu hình required check chưa tồn tại khiến repository bị khóa merge. Chỉ bổ sung sau khi CI workflow thực sự tồn tại và đã chạy ổn định.

---

## 5. Security Governance trên GitHub (Public + Free)

- **Secret Scanning & Push Protection:** Khả dụng miễn phí cho Public repository; bật trong *Settings → Code security* để phát hiện và chặn push secrets.
- **Dependabot (Dependency Graph, Alerts, Security Updates):** Khả dụng miễn phí; bật để cảnh báo lỗ hổng thư viện khi mã nguồn/dependency được thêm vào.
- **Private Vulnerability Reporting:** Bật làm kênh tiếp nhận báo cáo lỗ hổng riêng tư (`https://github.com/minhmap2302/HealthAI/security/advisories/new`); hiện ở trạng thái `Pending Activation`.
- **GitHub Actions Least Privilege:**
  - Đặt quyền mặc định `GITHUB_TOKEN` thành **Read repository contents and packages permissions** (`read-only`).
  - Trong mọi workflow tương lai, khai báo tường minh khối `permissions:` tối thiểu ở cấp workflow/job.
  - **Cấm thực thi workflow không đáng tin cậy từ PR bên ngoài (fork PR / `pull_request_target`) với quyền ghi hoặc quyền truy cập secrets.**
- **Quy trình xử lý vi phạm bảo mật / rò rỉ secret:** Thực hiện 4 bước bắt buộc tại `SECURITY.md` (**Revoke → Rotate → Audit → Remediation**), ghi nhận sự cố (không đưa secrets/PII vào Issue công khai) và rà soát lại kiểm soát phòng ngừa.

---

## 6. Bảng phân biệt trạng thái cấu hình

| Hạng mục | Proposed | Available (Public + Free) | Configured | Verified |
|---|---|---|---|---|
| `.github/pull_request_template.md` | Có | Có | Đã tạo file local *(chưa commit)* | Pending *(sau push)* |
| `.github/ISSUE_TEMPLATE/*.yml` & `config.yml` | Có | Có | Đã tạo file local *(chưa commit)* | Pending *(sau push)* |
| `SECURITY.md` | Có | Có | Đã tạo file local *(chưa commit)* | Pending *(sau push)* |
| Ruleset `protect-main` (PR, no force-push, no delete, 0 approvals, no default bypass) | Có | Có | **Chưa bật** *(PO cấu hình thủ công)* | **NOT RUN** |
| Squash & Merge + Auto-delete head branches | Có | Có | **Chưa bật** *(PO cấu hình thủ công)* | **NOT RUN** |
| Required Status Checks | Hoãn | Có | **Chưa bật** *(chờ CI)* | **N/A** |
| Secret Scanning & Push Protection | Có | Có | **Chưa bật** *(PO cấu hình thủ công)* | **NOT RUN** |
| Dependabot Alerts & Security Updates | Có | Có | **Chưa bật** *(PO cấu hình thủ công)* | **NOT RUN** |
| Private Vulnerability Reporting | Có | Có | **Pending Activation** *(PO bật thủ công)* | **NOT RUN** |
| GitHub Actions `GITHUB_TOKEN` read-only | Có | Có | **Chưa bật** *(PO cấu hình thủ công)* | **NOT RUN** |

---

## 7. Rollback có chọn lọc

Rollback chỉ tác động đúng các file hoặc thiết lập GitHub liên quan, **không xóa toàn bộ thư mục cấu hình khác hay đụng tới `.agents/`, `AGENTS.md`, `docs/00-discovery/`**:
- **Rollback file trước commit:** Xóa đích danh 7 file quản trị GitHub đã tạo trong `HM-SETUP-003`.
- **Rollback file sau commit:** Chạy `git revert <commit-sha>` để giữ nguyên lịch sử Git sạch (không `git reset --hard`, không `git push --force`).
- **Rollback GitHub Settings:** Vô hiệu hóa hoặc chỉnh sửa riêng ruleset `protect-main` / tùy chọn Security trên giao diện GitHub Settings mà không ảnh hưởng lịch sử mã nguồn.
