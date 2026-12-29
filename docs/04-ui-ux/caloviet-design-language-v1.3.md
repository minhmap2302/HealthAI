# CaloViet Design Language v1.3 — Health Bento Space (Frozen Baseline)

| Thuộc tính | Giá trị |
|---|---|
| **Phiên bản** | `CDL v1.3 — Health Bento Space` |
| **Trạng thái** | `ACCEPTED — DESIGN FROZEN (PO Approved 2026-12-29)` |
| **Người phê duyệt** | Nguyễn Tiến Minh (Project Owner) |
| **Phạm vi áp dụng** | Toàn bộ ứng dụng Web CaloViet (UFT-01 đã hoàn tất & hợp đồng tái sử dụng cho `UFT-02` → `UFT-08`) |
| **Đường dẫn chuẩn** | `docs/04-ui-ux/caloviet-design-language-v1.3.md` *(bổ sung chuyên sâu cho `docs/04-ui-ux/ui-ux-specification.md`, không ghi đè governance)* |

> **Lưu ý về trạng thái đóng băng:** Đóng băng CDL v1.3 thiết lập chuẩn thiết kế thống nhất cho toàn sản phẩm và các giai đoạn UFT-02..UFT-08; chuẩn này không cấm các cải tiến khả năng sử dụng (usability/accessibility) có phê duyệt trong tương lai.

---

## 1. Triết lý & Tỷ trọng Thiết kế

CDL v1.3 hợp nhất cấu trúc lưới mô-đun Bento của **Concept B (Editorial Bento Space)** với chiều sâu quỹ đạo điện ảnh của **Concept A (Cinematic Orbital Space)** và tác phẩm thương hiệu định hướng dinh dưỡng **CaloViet Health Orbit**:

- **70% Công năng & Khả năng sử dụng:** Phân cấp thông tin rõ ràng, biểu mẫu thoải mái, mật độ bảng vận hành dễ đọc, thao tác chính dễ nhận diện.
- **20% Bản sắc Bento:** Lưới mô-đun bất đối xứng theo độ ưu tiên nội dung, bo góc nhất quán (`18px–20px`), phân tầng bề mặt tinh tế.
- **10% Không khí Space:** Nền tối sâu `#050505`, ánh sáng tỏa tâm tiết chế, họa tiết Health Orbit chỉ dùng tại điểm neo thương hiệu — không lạm dụng hiệu ứng phát sáng, không dùng `<canvas>` trên các màn hình vận hành.

---

## 2. Design Tokens chuẩn (`frontend/src/index.css`)

| Nhóm | CSS Token | Giá trị | Quy tắc sử dụng |
|---|---|---|---|
| Nền gốc | `--color-cv-bg` | `#050505` | Nền không gian chính toàn ứng dụng |
| Bề mặt thứ cấp | `--color-cv-bg-secondary` | `#0D0D0D` | Thẻ cơ bản, thanh bên trái cố định |
| Bề mặt nâng cấp | `--color-cv-surface` | `#171717` | Khối Bento trọng tâm, hộp thoại, nút phụ |
| Viền | `--color-cv-border` / `--color-cv-border-strong` | `#2B2B2B` / `#3F3F3F` | Đường biên chuẩn và trạng thái tương tác |
| Chữ chính | `--color-cv-ink` | `#FFFFFF` | Tiêu đề, số liệu chính, nhãn trường |
| Chữ phụ / ghi chú | `--color-cv-ink-secondary` / `--color-cv-ink-muted` | `#B0B0B0` / `#8E8E8E` | Mô tả, siêu dữ liệu (đạt tương phản WCAG AA trên nền tối) |
| Điểm nhấn thương hiệu | `--color-cv-gold` | `#D6B77A` | Dùng tiết chế cho dấu chấm eyebrow, badge thương hiệu và chi tiết Health Orbit; đồng bộ với logo CaloViet chính thức |
| Trạng thái ngữ nghĩa | `--color-cv-success-*`, `--color-cv-warn-*`, `--color-cv-error-*` | `#86EFAC` / `#FCD34D` / `#FCA5A5` | Luôn kết hợp màu + biểu tượng (`✓`, `!`, `🔒`, `✕`), không thay bằng màu vàng thương hiệu |

---

## 3. Typography & Tài sản nội bộ (0 CDN ngoài)

- **UI / Biểu mẫu / Bảng vận hành:** `Be Vietnam Pro` (`400`, `500`, `600`, `700`), nguồn local `.woff2` (SIL OFL 1.1). Mọi giá trị số, ngày tháng, đơn vị dùng `.cv-tabular` (`font-variant-numeric: tabular-nums`).
- **Tiêu đề Editorial:** `Noto Serif` (`.font-editorial`) cho khẩu hiệu chính *"Hiểu cơ thể. Làm chủ dinh dưỡng."* và các tiêu đề điểm nhấn thương hiệu.
- **Logo chính thức:** `frontend/src/assets/brand/caloviet-logo-official.png` (SHA-256 bảo vệ nguyên vẹn).
- **CaloViet Health Orbit (`frontend/src/components/ui/HealthOrbitArt.tsx`):** Minh họa SVG thuần nội bộ gồm khối cầu đơn sắc 3D, lá cân bằng ở lõi và 4 nút quỹ đạo dinh dưỡng (`NĂNG LƯỢNG`, `ĐẠM`, `TINH BỘT`, `CHẤT BÉO`). Đây là **minh họa thương hiệu**, tuyệt đối không gắn số calo giả, tỷ lệ phần trăm giả hay biểu tượng chẩn đoán y khoa.

---

## 4. Kiến trúc 3 Shell & Quy chuẩn Component Dùng chung

### 4.1 Ba họ bố cục (Shell Families)
1. **`PublicShell` (`/` và `*`):** Thanh điều hướng kính mờ, footer đồng nhất. `ParticleField` (`<canvas>`, tôn trọng `prefers-reduced-motion: reduce`) **chỉ** xuất hiện trên Hero của Landing Page.
2. **`AuthShell` (`/auth`, `/login`, `/register`, `/activate-invite`):**
   - Desktop: Lưới Bento 6:6 cân bằng với `CaloVietHealthOrbitSvg` + 2 thẻ giá trị sản phẩm trung thực ở cột trái và khung biểu mẫu nâng cấp ở cột phải.
   - Mobile (`< 1024px`): Thanh thương hiệu gọn, biểu mẫu lên đầu, 1 cột, ẩn đồ họa cỡ lớn phía dưới biểu mẫu.
   - Bắt buộc tuân thủ `UX-01` → `UX-07`: đồng bộ URL theo chế độ Login/Register, không rò rỉ thông báo đăng nhập sang form Đăng ký, cô lập hoàn toàn state + DOM giữa Login (`current-password`) và Register (`new-password`), hỗ trợ nút hiện/ẩn mật khẩu (`PasswordInput`), dark autofill (`:-webkit-autofill`), duy nhất 1 liên kết kích hoạt Coach rõ ràng.
3. **`LayoutShell` (`ADMIN`, `COACH`, `CLIENT`):**
   - Thanh bên trái cố định (`lg:fixed lg:w-[268px] lg:h-screen`) suốt quá trình cuộn, vùng điều hướng cuộn độc lập, khu vực tài khoản và nút đăng xuất cố định ở chân thanh bên.
   - Mobile drawer (`role="dialog" aria-modal="true"`): hỗ trợ `Escape`, vòng khóa tiêu điểm `Tab`/`Shift+Tab` (focus trap), khóa cuộn nền (`body overflow: hidden`) và khôi phục tiêu điểm về nút mở khi đóng.

### 4.2 Quy chuẩn `ModalDialog` (`HM-UFT-01-BUG-001` — Bắt buộc tuân thủ)
Mọi hộp thoại dùng `ModalDialog` (`frontend/src/components/ui/Primitives.tsx`) phải bảo toàn hành vi vòng đời tiêu điểm sau:
- Lưu callback `onClose` qua `useRef` (`onCloseRef`) để effect vòng đời mở/đóng **chỉ phụ thuộc `[open]`** — tuyệt đối không reset tiêu điểm khi component cha re-render trong lúc người dùng đang gõ vào controlled input.
- Chỉ di chuyển tiêu điểm khởi tạo **một lần duy nhất** khi `open` chuyển `false → true`.
- Duy trì focus trap (`Tab` / `Shift+Tab`) bên trong hộp thoại, đóng bằng `Escape` hoặc bấm ra nền mờ, khóa cuộn nền khi mở và khôi phục tiêu điểm về đúng nút kích hoạt ban đầu (`previouslyFocusedRef`) khi đóng.

---

## 5. Hướng dẫn Tái sử dụng cho `UFT-02` → `UFT-08`

- **Mức độ trang trí Space theo loại trang:** Landing (cao, có `ParticleField`) → Auth (trung bình, SVG tĩnh) → Client/Coach (thấp, 10% Space) → Admin (tối thiểu, `orbital={false}` trên thẻ số liệu mật độ cao).
- **Biểu đồ & chỉ số dinh dưỡng tương lai:** Không ép biểu đồ dinh dưỡng thành đơn sắc khó phân biệt; dùng bảng màu phân biệt ngữ nghĩa rõ ràng (tương phản ≥ 4.5:1 trên nền tối, luôn kèm nhãn chữ và đơn vị `g`/`kcal`), tách bạch **Thực tế đã xác nhận** vs **Mục tiêu**, và luôn hiển thị `—` cho giá trị thiếu (`null ≠ 0`).
- **Ảnh món ăn (`F05`):** Khung ảnh bo góc `14px`, hiển thị trung thực nhãn nguồn (`Chế độ thử nghiệm mô phỏng` / cần xác nhận khẩu phần) và luôn đặt lối **Nhập thủ công** ngang cấp.
- **Trạng thái bắt buộc:** Mọi màn hình mới phải dùng thống nhất `LoadingPanel`, `EmptyState`, `StateBanner`, `NotificationBanner` và `Badge` (không tạo biến thể cục bộ phá vỡ chuẩn).
