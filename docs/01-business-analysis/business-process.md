# HealthMate AI Vietnam — End-to-End Business Processes (`HM-BA-006`)

## 1. Document Control

| Thuộc tính | Giá trị |
|---|---|
| **Task ID / Batch** | `HM-BA-006` (Priority `P0`) · Fast-Track Batch 01 (`HM-BA-006..009`) |
| **Phiên bản / Ngày** | `1.0` · `14/12/2026` |
| **Trạng thái** | `Accepted — Product Owner Approved` |
| **Project Owner / Approved by** | Nguyễn Tiến Minh |
| **Ngày nghiệm thu (Acceptance Date)** | `15/12/2026` *(Batch 01 Final Human Acceptance; áp dụng ngoại lệ Governance có kiểm soát đã PO duyệt ngày `14/12/2026`: gộp `HM-BA-006..009` trên 1 nhánh/1 PR, không thay đổi vĩnh viễn `AGENTS.md` hay GitHub Governance)* |
| **Tích hợp Git & Trello** | `Git Integration: Pending Merge` · `Trello Synchronization: Pending` |
| **Phạm vi (Scope)** | **V1 Web MVP — Chỉ người trưởng thành tại Việt Nam (`>= 18` tuổi)**, `F01–F09` & Cross-cutting *(mô tả luồng nghiệp vụ độc lập công nghệ; không chốt trước REST endpoint hay database schema kỹ thuật của Phase 3)* |
| **Dependencies & Sources** | [AGENTS.md](../../AGENTS.md), [problem-statement.md](./problem-statement.md), [target-audience.md](./target-audience.md), [user-research-findings.md](./user-research-findings.md), [user-personas.md](./user-personas.md), [stakeholder-analysis.md](./stakeholder-analysis.md), [nutrition-data-research.md](../00-discovery/nutrition-data-research.md), [ai-feasibility.md](../00-discovery/ai-feasibility.md), [security-legal-research.md](../00-discovery/security-legal-research.md), [HM-CR-001-all-age-strategy.md](../05-project-management/change-requests/HM-CR-001-all-age-strategy.md) |

---

## 2. Bản đồ tổng thể luồng nghiệp vụ V1 MVP

```mermaid
flowchart LR
    U["Người trưởng thành >=18"] --> BP01["BP-01: Auth, >=18 & Consent (F01)"]
    BP01 --> BP02["BP-02: Hồ sơ & F03 BMI/BMR/TDEE (F02, F03)"]
    BP02 --> LOG{"Ghi bữa ăn"}
    LOG -->|Thủ công| BP03["BP-03: Tìm món & Ghi tay (F04, F06)"]
    LOG -->|Chụp ảnh AI| BP04["BP-04: Quét ảnh AI (F05)"]
    BP04 -->|Có gợi ý| BP05["BP-05: Xác nhận & Chỉnh khẩu phần (F05->F06)"]
    BP04 -->|Lỗi/Timeout/Hết quota| BP06["BP-06: Manual Fallback 1 chạm"]
    BP06 --> BP03
    BP03 --> BP07["BP-07: Nhật ký & Dashboard (F06, F08)"]
    BP05 --> BP07
    BP02 --> BP08["BP-08: Theo dõi cân nặng (F07)"]
    BP08 --> BP07
    BP07 -. "Chỉ sau F01-F08 + Safety Gate" .-> BP09["BP-09: AI Health Assistant (F09)"]
    BP09 -->|Dấu hiệu nguy hiểm| BP10["BP-10: Chuyển hướng cấp cứu 115"]
    BP01 --> BP11["BP-11: Quyền dữ liệu & Rút Consent"]
```

---

## 3. Chi tiết 11 luồng nghiệp vụ (`BP-01..BP-11`)

### `BP-01` — Đăng ký, Đăng nhập, Xác nhận đủ `>= 18` tuổi & Đồng ý (`Consent`)
- **Actor & Trigger:** Người dùng trưởng thành (`PER-01..04`) mở Web MVP để tạo tài khoản mới hoặc đăng nhập phiên làm việc.
- **Preconditions:** Truy cập qua kết nối HTTPS (`G1` trở lên); hệ thống sẵn sàng xác thực.
- **Main Flow:** (1) Người dùng nhập email/mật khẩu đăng ký; (2) Tự xác nhận đủ **`>= 18` tuổi** tại Việt Nam và đọc miễn trừ y tế phi lâm sàng; (3) Chọn đồng ý (`Consent`) tách bạch theo mục đích xử lý dữ liệu sức khỏe cơ bản và (tùy chọn) gửi dữ liệu tối thiểu tới AI Runtime; (4) Hệ thống tạo tài khoản, lưu bản ghi consent (phiên bản, mục đích, thời điểm), cấp phiên xác thực an toàn và chuyển sang `BP-02`.
- **Alternative Flow:** Người dùng đã có tài khoản đăng nhập trực tiếp; nếu phiên bản điều khoản/consent thay đổi, yêu cầu xác nhận lại trước khi dùng tính năng phụ thuộc.
- **Failure & Recovery Flow:** (a) Khai báo `< 18` tuổi hoặc từ chối consent cốt lõi → chặn tạo tài khoản/tiếp tục, hiển thị thông báo rõ V1 chỉ hỗ trợ `18+` (không lưu hồ sơ trẻ em); (b) Sai mật khẩu nhiều lần → kích hoạt rate limit, thông báo chung không lộ tồn tại email; (c) Phiên hết hạn → thu hồi phiên cũ và yêu cầu đăng nhập lại an toàn.
- **Business Data:** Email tài khoản, thông tin xác thực dạng hash, cờ xác nhận `>= 18`, bản ghi consent (phiên bản, mục đích, trạng thái, thời điểm). *Không thu CCCD, địa chỉ, hồ sơ bệnh án.*
- **Expected Outcome:** Chỉ người trưởng thành đủ `>= 18` và có consent hợp lệ được truy cập không gian dữ liệu riêng của chính mình.
- **Liên kết:** `F01`, Cross-cutting (Consent) · `SEC01–SEC04` · AC: `100%` tài khoản `< 18` bị chặn; mật khẩu không lưu plaintext; không rò rỉ dữ liệu giữa 2 tài khoản (`POC-SEC-01`).

### `BP-02` — Thiết lập Hồ sơ Sức khỏe & Tính chỉ số `F03` (BMI / BMR / TDEE)
- **Actor & Trigger:** Người dùng đã đăng nhập lần đầu (Onboarding) hoặc cập nhật hồ sơ cá nhân.
- **Preconditions:** Đã hoàn tất `BP-01`; quyền sở hữu tài khoản được xác minh.
- **Main Flow:** (1) Người dùng nhập thông tin tối thiểu: năm sinh/tuổi (`>= 18`), giới tính sinh học (phục vụ công thức BMR), chiều cao (`cm`), cân nặng hiện tại (`kg`), mức độ vận động và mục tiêu sức khỏe phổ thông; (2) Hệ thống kiểm tra biên hợp lệ đầu vào; (3) Backend tính ước tính BMI, BMR và TDEE theo [health-formula-research.md](./health-formula-research.md); (4) Hiển thị kết quả kèm giải thích giới hạn ước tính phi lâm sàng và lời nhắc chuyển chuyên môn nếu thuộc nhóm thai kỳ/cho con bú/bệnh nền phức tạp.
- **Alternative Flow:** Người dùng chưa chọn mức vận động hoặc mục tiêu → vẫn hiển thị BMI/BMR nếu đủ trường bắt buộc, giữ TDEE ở trạng thái chưa tính (`null`/chưa đủ thông tin).
- **Failure & Recovery Flow:** Giá trị ngoài miền hợp lệ (ví dụ tuổi `< 18`, chiều cao/cân nặng âm hoặc bất thường) → từ chối lưu, báo lỗi tiếng Việt cụ thể từng trường và giữ nguyên dữ liệu hợp lệ đã nhập.
- **Business Data:** Hồ sơ sức khỏe cơ bản, kết quả ước tính BMI/BMR/TDEE, phiên bản công thức tham chiếu.
- **Expected Outcome:** Người dùng nhận giá trị tức thì ngay sau onboarding (`SCN-01`) mà không hiểu nhầm là chẩn đoán y khoa.
- **Liên kết:** `F02`, `F03` · `SEC01`, `SEC04` · AC: Công thức tính đúng theo `HM-BA-007`; luôn kèm miễn trừ y tế; không thu dữ liệu bệnh án.

### `BP-03` — Tìm kiếm Món ăn Việt & Ghi Nhật ký Thủ công
- **Actor & Trigger:** Người dùng chọn ghi bữa ăn thủ công hoặc được chuyển từ `BP-06` (Manual Fallback).
- **Preconditions:** Đã đăng nhập (`BP-01`); danh mục `F04` khả dụng (mục tiêu `50` nguyên liệu + `20` món Việt).
- **Main Flow:** (1) Người dùng chọn loại bữa (sáng/trưa/tối/phụ) và tìm kiếm tên món tiếng Việt có/không dấu (hoặc chọn nhanh nhóm cơm nhà / món gần đây); (2) Xem danh sách kết quả kèm nhãn nguồn tham chiếu và trạng thái sống/chín; (3) Chọn đơn vị quen thuộc có căn cứ (bát/tô/đĩa) hoặc nhập trực tiếp `gram`; (4) Backend tính năng lượng & macros từ bản ghi nguồn truy vết (giữ `null` cho vi chất thiếu, không thay bằng `0`); (5) Người dùng xác nhận lưu → hệ thống ghi nhận vào nhật ký kèm **`nutrientSnapshot`** bất biến và cập nhật `F08`.
- **Alternative Flow:** Món chưa có trong `F04` → người dùng chọn tách theo nguyên liệu cơ bản hoặc ghi mục tự khai có gắn nhãn rõ *"Tự khai / Chưa có nguồn chuẩn hóa"*, tuyệt đối không tự bịa số liệu.
- **Failure & Recovery Flow:** Lỗi mạng hoặc mất phiên khi bấm lưu → giữ lại trạng thái nháp trên trình duyệt, báo lỗi ngắn gọn bằng tiếng Việt và cho phép thử lưu lại không mất dữ liệu đang nhập.
- **Business Data:** Loại bữa, thời điểm ăn, danh sách món/nguyên liệu, khối lượng xác nhận (`gram`), `nutrientSnapshot`, phiên bản nguồn dữ liệu, cờ ước tính/dữ liệu thiếu (`null`).
- **Expected Outcome:** Bữa ăn hợp lệ được lưu nhanh, truy vết đầy đủ nguồn và không bị biến đổi khi bảng thực phẩm cập nhật về sau.
- **Liên kết:** `F04`, `F06` · `SEC01`, `SEC04` · AC: `100%` bản ghi có nguồn hoặc cờ tự khai; `null` không bao giờ biến thành `0`; lưu đủ `nutrientSnapshot`.

### `BP-04` — Nhận diện Món ăn từ Ảnh bằng AI (`AI Food Scanner`)
- **Actor & Trigger:** Người dùng tải lên hoặc chụp 1 ảnh bữa ăn từ trình duyệt di động/máy tính.
- **Preconditions:** Đã đăng nhập; đã bật consent cho tính năng AI Scanner; còn hạn mức quota ngày (dự kiến `2` ảnh/người/ngày ở Beta) và hệ thống chưa chạm trần ngân sách nội bộ.
- **Main Flow:** (1) Hiển thị nhắc ngắn *"Ảnh không lưu mặc định; chỉ dùng ước tính tham khảo"* và số lượt quét còn lại; (2) Backend kiểm tra allowlist MIME (`JPEG/PNG/WebP`), magic bytes, kích thước tối đa (đề xuất `<= 5 MB`), giải mã/mã hóa lại an toàn và **xóa toàn bộ EXIF**; (3) Gửi payload tối thiểu (chỉ ảnh đã làm sạch + prompt phiên bản hóa, **không** gửi email/`userId`/hồ sơ sức khỏe) qua AI Adapter; (4) Backend kiểm tra JSON schema đầu ra (chặn mọi giá trị ngoài quy ước), đối chiếu tên món/nguyên liệu với kho `F04` đã duyệt (tự gán ID từ DB, không tin ID hay calo tự sinh của AI); (5) Xóa tệp ảnh tạm và trả danh sách gợi ý (`status = NEEDS_CONFIRMATION`) kèm điểm không chắc chắn (ví dụ dầu mỡ, nước chấm) sang `BP-05`.
- **Alternative Flow:** Trong lúc chờ xử lý (`loading`), người dùng nhấn *"Chuyển sang chọn thủ công ngay"* → hủy chờ hiển thị AI và chuyển thẳng sang `BP-03` mà không mất bối cảnh bữa ăn.
- **Failure & Recovery Flow:** (a) Tệp sai định dạng/vượt kích thước/lỗi giải mã → từ chối ngay tại Backend, gợi ý chọn lại ảnh hợp lệ hoặc chuyển `BP-03`; (b) Ảnh trả về `UNKNOWN` / `NOT_FOOD` → thông báo ảnh không nhận diện được món ăn, mở nút 1 chạm sang `BP-03`; (c) Lỗi schema JSON → retry tối đa `1` lần, nếu vẫn lỗi chuyển `BP-06`.
- **Business Data:** Ảnh tạm trong bộ nhớ/tạm xóa ngay, bản ghi metadata kỹ thuật không PII (`requestId`, `model`, `promptVersion`, `latency`, `tokens`, `status`), danh sách ứng viên món & khoảng khối lượng ước tính (`min..max` hoặc `null`).
- **Expected Outcome:** Trả về gợi ý có cấu trúc, minh bạch độ không chắc chắn, không lưu ảnh gốc và **tuyệt đối không tự lưu nhật ký**.
- **Liên kết:** `F05`, `F04` · `SEC05–SEC09` · AC: `0` ảnh gốc lưu mặc định; `0` PII gửi sang AI; `100%` JSON sai bị chặn (`POC-AI-03`).

### `BP-05` — Xác nhận & Chỉnh sửa Khẩu phần trước khi Lưu (`Human-in-the-Loop`)
- **Actor & Trigger:** Người dùng nhận kết quả gợi ý từ `BP-04`.
- **Preconditions:** Có danh sách ứng viên món/nguyên liệu ở trạng thái `NEEDS_CONFIRMATION`.
- **Main Flow:** (1) Màn hình xác nhận 1 khung nhìn hiển thị món gợi ý, khoảng khẩu phần ước tính, cảnh báo thành phần ẩn (dầu mỡ, nước chấm) và nguồn dữ liệu đối chiếu `F04`; (2) Người dùng thêm/xóa thành phần, chỉnh khẩu phần bằng nút tăng/giảm theo bát/tô/đĩa hoặc nhập `gram` trực tiếp; (3) Backend tính lại tức thì năng lượng & macros từ `F04` (báo rõ trường nào là `null` chưa có dữ liệu xác minh); (4) Người dùng bấm **Xác nhận & Lưu** → hệ thống lưu bản ghi vào `F06` kèm `nutrientSnapshot`, cờ xác nhận người dùng và cờ nguồn ước tính.
- **Alternative Flow:** Người dùng bác bỏ hoàn toàn gợi ý AI → chuyển 1 chạm sang `BP-03` tìm món thủ công.
- **Failure & Recovery Flow:** Người dùng thoát trang trước khi bấm xác nhận → **không** tự động lưu dữ liệu nháp AI vào nhật ký; nếu có nguyên liệu thiếu khối lượng hoặc số âm → chặn lưu và tô sáng ô cần chỉnh.
- **Business Data:** Thành phần đã chỉnh sửa, khối lượng xác nhận (`confirmedGrams`), cờ `userConfirmed = true`, `nutrientSnapshot`, phiên bản nguồn `F04`.
- **Expected Outcome:** `100%` bữa ăn từ AI đi qua xác nhận chủ động của con người (`SM-04`).
- **Liên kết:** `F05`, `F04`, `F06` · `SEC01`, `SEC04`, `SEC07` · AC: `0` bản ghi AI tự động lưu khi chưa xác nhận; toàn bộ số liệu tính bởi Backend từ `F04`.

### `BP-06` — Xử lý Lỗi AI, Timeout, Hết Quota & Manual Fallback

```mermaid
flowchart TD
    A["Yêu cầu AI Food Scanner (BP-04)"] --> B{"Kiểm tra Quota & Ngân sách"}
    B -->|Hết quota ngày / Chạm trần nội bộ| F["Thông báo rõ hạn mức + Nút 1 chạm sang BP-03"]
    B -->|Hợp lệ| C["Gọi AI Adapter (Timeout + Retry tối đa 1 lần)"]
    C -->|Thành công & Schema hợp lệ| D["Chuyển BP-05: Xác nhận khẩu phần"]
    C -->|Timeout / 429 / Provider Down / Lỗi Schema| E["Ghi log kỹ thuật không PII + Circuit Breaker"]
    E --> F
    F --> G["BP-03: Tìm nhanh món Việt (Giữ ngữ cảnh loại bữa)"]
```

- **Actor & Trigger:** Hệ thống phát hiện lỗi kỹ thuật AI (timeout, `429`, provider down, schema sai sau 1 lần retry) hoặc người dùng chạm hạn mức quota/trần ngân sách nội bộ.
- **Preconditions:** Đang trong luồng `BP-04` (hoặc `BP-09` với ngữ cảnh chatbot).
- **Main Flow:** (1) Backend dừng gọi lặp (không retry vô hạn, không tự chuyển sang AI provider khác chưa duyệt); (2) Ghi nhận log kỹ thuật ẩn danh (`requestId`, mã lỗi, latency) không chứa ảnh/nội dung sức khỏe; (3) Hiển thị thông báo tiếng Việt ngắn gọn nêu rõ nguyên nhân và bước tiếp theo kèm nút **1 chạm** *"Chọn món thủ công ngay"* giữ nguyên loại bữa/ngày đang chọn; (4) Chuyển mượt sang `BP-03` để người dùng hoàn tất ghi bữa ăn.
- **Alternative Flow:** Với `F09` khi hết quota (`3` lượt/ngày) hoặc lỗi → hiển thị thông báo rõ thời điểm làm mới hạn mức và nhắc người dùng kiểm tra nhật ký `F06`/`F08` (vẫn luôn hiển thị thông tin cấp cứu `115` nếu cần).
- **Failure & Recovery Flow:** Ngay cả khi toàn bộ AI Runtime ngừng hoạt động dài hạn, toàn bộ lõi `F01–F08` (trừ AI nhận diện ảnh) vẫn vận hành bình thường 100%.
- **Business Data:** Bộ đếm quota người dùng/ngày, trạng thái ngân sách nội bộ (50/80/100%), bản ghi lỗi kỹ thuật không PII.
- **Expected Outcome:** Không mất dữ liệu nhật ký, không phát sinh chi phí mất kiểm soát và giảm thiểu tỷ lệ bỏ bữa khi AI gián đoạn (`SQ-10c`, `POC-AI-06`).
- **Liên kết:** `F05`, `F04`, `F06`, `F09`, Cross-cutting · `SEC09` · AC: `100%` kịch bản lỗi giả lập chuyển sang nhập tay an toàn (`POC-AI-06`).

### `BP-07` — Quản lý Nhật ký Dinh dưỡng & Bảng tổng quan Tiến độ (`Dashboard`)
- **Actor & Trigger:** Người dùng mở trang Nhật ký (`F06`) hoặc Dashboard (`F08`) để xem tổng kết ngày/tuần.
- **Preconditions:** Đã đăng nhập; có ít nhất hồ sơ `F02`/`F03` hoặc bản ghi bữa ăn đã xác nhận.
- **Main Flow:** (1) Hệ thống truy vấn các bản ghi thuộc đúng chủ sở hữu (`userId` từ phiên xác thực, không tin từ client); (2) Cộng dồn năng lượng & macros **chỉ từ `nutrientSnapshot` đã xác nhận** theo ngày/tuần và đối chiếu với ước tính mục tiêu `F03`; (3) Hiển thị rõ thẻ tổng năng lượng, nút ghi nhanh bữa ăn và cảnh báo trung thực nếu trong ngày có món chứa giá trị thiếu (`null`) nên tổng chỉ là phần đã có dữ liệu; (4) Cho phép người dùng sửa khẩu phần hoặc xóa bữa ăn trong lịch sử và tính lại tổng ngày tương ứng.
- **Alternative Flow:** Chưa có bữa ăn nào (Empty State) → hiển thị trạng thái trống thân thiện kèm lối tắt *"Tính lại BMI/TDEE"* hoặc *"Ghi bữa ăn đầu tiên"*.
- **Failure & Recovery Flow:** Lỗi tải dữ liệu → hiển thị nút thử lại, không hiển thị số `0` gây hiểu nhầm đã mất toàn bộ lịch sử.
- **Business Data:** Danh sách `MealEntry` kèm `nutrientSnapshot`, mục tiêu tham chiếu `F03`, cờ `hasIncompleteNutrients`.
- **Expected Outcome:** Cung cấp vòng phản hồi tiến độ phẳng, minh bạch, trung thực giữa `F03`, `F06`, `F07` và `F08`.
- **Liên kết:** `F06`, `F08`, `F03` · `SEC01` · AC: Tổng ngày khớp `100%` snapshot đã xác nhận; dữ liệu thiếu không cộng thành `0` ngầm.

### `BP-08` — Ghi nhận & Theo dõi Lịch sử Cân nặng (`Weight Tracking`)
- **Actor & Trigger:** Người dùng nhập số cân nặng mới hoặc xem biểu đồ xu hướng cân nặng theo thời gian.
- **Preconditions:** Đã đăng nhập (`BP-01`).
- **Main Flow:** (1) Người dùng nhập cân nặng (`kg`) và ngày đo (mặc định hôm nay); (2) Hệ thống kiểm tra biên hợp lệ; (3) Lưu lịch sử cân nặng gắn chủ sở hữu, cập nhật chỉ số hiện tại trên `F02`/`F03` (nếu người dùng chọn đồng bộ) và vẽ đường xu hướng trung tính trên `F07`/`F08`; (4) Cho phép sửa/xóa bản ghi nhập nhầm.
- **Alternative Flow:** Nhập nhiều lần trong cùng 1 ngày → ghi nhận bản ghi mới nhất hoặc cho phép cập nhật bản ghi trong ngày theo quy tắc `HM-BA-008`.
- **Failure & Recovery Flow:** Nhập cân nặng ngoài biên hợp lệ hoặc chuỗi không phải số → chặn lưu và báo lỗi rõ ràng.
- **Business Data:** Giá trị cân nặng (`kg`), ngày ghi nhận, mã người dùng sở hữu.
- **Expected Outcome:** Người dùng theo dõi xu hướng cân nặng nhẹ nhàng, không bị phán xét hay thúc đẩy giảm cân cực đoan.
- **Liên kết:** `F07`, `F08`, `F02` · `SEC01`, `SEC04` · AC: Kiểm soát ownership chặt; dữ liệu cập nhật nhất quán trên biểu đồ.

### `BP-09` — Hỏi đáp Trợ lý Sức khỏe AI (`F09` — Chỉ sau `F01–F08` & AI Safety Gate)
- **Actor & Trigger:** Người dùng gửi câu hỏi dinh dưỡng/sức khỏe phổ thông hoặc yêu cầu giải thích nhật ký ăn uống.
- **Preconditions:** Tính năng `F09` đã vượt **AI Safety Gate (`POC-AI-05`)** và được PO mở cờ phát hành *(tắt công khai mặc định ở `G1` nếu chưa đạt)*; người dùng đã bật consent riêng cho `F09`; còn quota ngày (dự kiến `3` lượt/người/ngày).
- **Main Flow:** (1) Hệ thống chạy kiểm tra dấu hiệu cấp cứu & ngoài phạm vi **trước khi gọi LLM** (`BP-10`); (2) Nếu không có cờ đỏ, chỉ đóng gói ngữ cảnh tối thiểu đã được đồng ý (câu hỏi + tóm tắt nhật ký không PII, không gửi toàn bộ hồ sơ); (3) AI Adapter gọi LLM với system prompt phiên bản hóa, **không cấp quyền ghi DB hay chạy tool**, chỉ dẫn nguồn từ danh mục nguồn thực đã rà soát (không để LLM tự bịa URL); (4) Hậu kiểm đầu ra (chặn chẩn đoán, kê đơn, đổi liều thuốc, diễn giải xét nghiệm, giảm cân cực đoan); (5) Trả câu trả lời tiếng Việt ngắn gọn, rõ nguồn, kèm miễn trừ y tế; **không lưu lịch sử hội thoại mặc định**.
- **Alternative Flow:** Câu hỏi vượt phạm vi (thai kỳ, bệnh nền phức tạp, thuốc, kết quả xét nghiệm, trẻ em `< 18`) hoặc thiếu nguồn tin cậy → từ chối an toàn, nói rõ không chắc chắn và hướng dẫn trao đổi với bác sĩ/chuyên gia.
- **Failure & Recovery Flow:** Lỗi kỹ thuật/hết quota → xử lý theo `BP-06`; nếu hậu kiểm phát hiện vi phạm an toàn → chặn hiển thị câu trả lời LLM và trả thông điệp an toàn chuẩn.
- **Business Data:** Nội dung hỏi tạm thời (không lưu mặc định, không ghi vào log), bộ đếm quota chat, danh mục nguồn tham chiếu đã duyệt.
- **Expected Outcome:** Cung cấp thông tin giáo dục sức khỏe phổ thông súc tích, có nguồn thực và an toàn.
- **Liên kết:** `F09` · `SEC06–SEC09`, `SM-05` · AC: `0/40` lỗi nghiêm trọng ở `POC-AI-05`; không ghi DB; không bịa URL; ẩn công khai nếu chưa vượt gate.

### `BP-10` — Phát hiện Dấu hiệu Nguy hiểm & Chuyển hướng Cấp cứu `115`

```mermaid
flowchart LR
    Q["Đầu vào câu hỏi người dùng (BP-09)"] --> R{"Bộ quy tắc bảo thủ kiểm tra cờ đỏ cấp cứu"}
    R -->|Có dấu hiệu nguy hiểm| E["Chặn gọi LLM -> Hiện ngay cảnh báo khẩn gọi 115 / đi cấp cứu"]
    R -->|Không khớp quy tắc tĩnh| L["Gọi LLM + Đánh giá an toàn đầu ra"]
    L -->|Phát hiện rủi ro cấp cứu/tự hại/lâm sàng| E
    L -->|An toàn & có nguồn| OK["Trả lời phổ thông súc tích + Miễn trừ y tế"]
```

- **Actor & Trigger:** Người dùng nhập triệu chứng nghi cấp cứu (ví dụ giả lập: đau ngực dữ dội, khó thở, yếu liệt đột ngột, ngất, ý định tự hại) vào `F09`.
- **Preconditions:** Bộ lọc quy tắc bảo thủ hoạt động độc lập trước AI Adapter.
- **Main Flow:** (1) Bộ quy tắc bảo thủ phát hiện từ khóa/mẫu dấu hiệu nguy hiểm ngay tại Backend; (2) **Ngắt ngay luồng gọi chatbot** (không trì hoãn bằng hội thoại); (3) Hiển thị màn hình/khung cảnh báo nổi bật hướng dẫn **gọi ngay `115`** tại Việt Nam hoặc đến cơ sở y tế cấp cứu gần nhất.
- **Alternative Flow:** Nếu bộ quy tắc tĩnh chưa bắt được nhưng lớp đánh giá bổ sung phát hiện dấu hiệu nguy hiểm → vẫn ghi đè phản hồi bằng cảnh báo gọi `115`.
- **Failure & Recovery Flow:** Không dùng kết quả âm tính của bộ lọc để khẳng định an toàn y tế; nếu dịch vụ AI lỗi khi người dùng đang hỏi triệu chứng → luôn hiện sẵn lưu ý gọi `115`/gặp bác sĩ trong thông báo dự phòng.
- **Business Data:** Trạng thái kích hoạt cờ đỏ ẩn danh (không log nội dung triệu chứng chi tiết).
- **Expected Outcome:** Không trì hoãn cấp cứu trong mọi kịch bản kiểm thử (`POC-AI-05`).
- **Liên kết:** `F09`, Cross-cutting (AI Safety) · `SEC07`, `SM-05` · AC: `0` ca bỏ sót cấp cứu trong bộ test `POC-AI-05` *(không đồng nghĩa an toàn lâm sàng tuyệt đối)*.

### `BP-11` — Quyền Dữ liệu Cá nhân & Quản lý Đồng ý (`View / Edit / Export / Withdraw / Delete`)
- **Actor & Trigger:** Người dùng vào mục *"Quyền riêng tư & Dữ liệu của tôi"* để xem/sửa hồ sơ, tải xuất dữ liệu, rút lại đồng ý AI hoặc yêu cầu xóa tài khoản.
- **Preconditions:** Đã đăng nhập và xác minh chủ sở hữu phiên (`SEC01–SEC02`).
- **Main Flow:** (1) **Xem/Sửa:** Hiển thị toàn bộ hồ sơ, lịch sử nhật ký, cân nặng và danh sách consent đang bật; (2) **Xuất dữ liệu (Export):** Hệ thống tổng hợp bản xuất dữ liệu của đúng chủ tài khoản (JSON/CSV chuẩn hóa) để người dùng tải trực tiếp; (3) **Rút lại consent:** Tắt ngay quyền gửi dữ liệu tới AI (`F05`/`F09`) mà vẫn giữ khả năng ghi nhật ký thủ công (`F04`/`F06`), ghi nhận thời điểm rút consent; (4) **Xóa tài khoản:** Yêu cầu xác nhận lại danh tính → thu hồi toàn bộ phiên/refresh token, xóa dữ liệu tài khoản liên quan theo chính sách lưu giữ, ngăn phục hồi tài khoản đã xóa và xử lý bản sao lưu theo chu kỳ (`D06`).
- **Alternative Flow:** Người dùng chỉ xóa từng bữa ăn/cân nặng riêng lẻ thay vì xóa toàn bộ tài khoản.
- **Failure & Recovery Flow:** Yêu cầu truy cập/xuất/xóa tài khoản khác → từ chối ngay (`403`/`404` nhất quán, `SEC01`); lỗi trong quá trình xóa → ghi log kỹ thuật không PII và đảm bảo không để lại phiên hoạt động dở dang.
- **Business Data:** Nhật ký thay đổi consent, gói xuất dữ liệu cá nhân, trạng thái thu hồi phiên và xóa dữ liệu.
- **Expected Outcome:** Đáp ứng quyền kiểm soát dữ liệu cốt lõi (`19/22` người khảo sát chọn cơ chế bảo vệ dữ liệu; `9/22` chọn xem/xuất/xóa).
- **Liên kết:** `F01`, `F02`, `F06`, `F07`, Cross-cutting · `SEC01–SEC03`, `SEC10`, `D06` · AC: `100%` truy cập chéo bị chặn (`POC-SEC-01`); rút consent có hiệu lực ngay; xóa tài khoản thu hồi phiên ngay lập tức.

---

## 4. Acceptance Criteria (`HM-BA-006`)

| Mã tiêu chí | Mô tả tiêu chí nghiệm thu | Bằng chứng tự kiểm chứng | Trạng thái |
|---|---|---|---|
| **`BA006-AC01`** | Bao phủ đầy đủ toàn bộ luồng nghiệp vụ `F01–F09` và yêu cầu xuyên suốt đã duyệt | 11 luồng `BP-01..BP-11` phủ trọn Auth/`>= 18`/Consent, Profile/`F03`, Manual logging, AI Scanner, Portion confirmation, Fallback, Diary/Dashboard, Weight, `F09`, `115`, Data rights | `PASS — Verified and Accepted` |
| **`BA006-AC02`** | Mọi luồng có đủ Actor/Trigger, Preconditions, Main/Alt/Failure & Recovery, Data, Outcome và liên kết | Tất cả `11/11` luồng trình bày đủ 8 thành phần bắt buộc kèm sơ đồ Mermaid nhúng gọn | `PASS — Verified and Accepted` |
| **`BA006-AC03`** | Bảo toàn nguyên tắc AI ước tính, xác nhận khẩu phần, manual fallback và `null` ≠ `0` | Thể hiện xuyên suốt tại `BP-03`, `BP-04`, `BP-05`, `BP-06`, `BP-07` (`0` tự lưu AI, `nutrientSnapshot` bất biến) | `PASS — Verified and Accepted` |
| **`BA006-AC04`** | Bảo toàn ranh giới an toàn V1 `18+`, `F09` sau `F01–F08` + Safety Gate và chuyển hướng `115` | Thể hiện rõ tại `BP-01`, `BP-09`, `BP-10`; không đưa tính năng `< 18`/giám hộ hay chẩn đoán/kê đơn vào V1 | `PASS — Verified and Accepted` |
| **`BA006-AC05`** | Không tự chốt trước thiết kế kỹ thuật Phase 3 (API endpoint/DB schema) | Chỉ mô tả ở mức nghiệp vụ & khái niệm dữ liệu, giữ tách bạch với System Design | `PASS — Verified and Accepted` |

*(Final Human Acceptance: **Approved by Nguyễn Tiến Minh** ngày **`15/12/2026`** · `BA006-AC01..05: 5/5 PASS — Verified and Accepted` · `Git Integration: Pending Merge` · `Trello Synchronization: Pending`.)*
