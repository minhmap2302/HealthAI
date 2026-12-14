# HealthMate AI Vietnam — Change Request `HM-CR-001`: All-Age Product Strategy and Progressive Age-Specific Expansion

## 1. Document Control and Change Request Metadata

| Thuộc tính | Giá trị |
|---|---|
| **Change Request ID** | `HM-CR-001` |
| **Title** | All-Age Product Strategy and Progressive Age-Specific Expansion |
| **Category** | Business Scope and Product Strategy |
| **Priority** | `P0` |
| **Project / Repository** | HealthMate AI Vietnam (`HealthAI`) — `https://github.com/minhmap2302/HealthAI` |
| **Product Owner** | Nguyễn Tiến Minh |
| **Business Decision** | `Approved — Option B` *(PO phê duyệt định hướng chiến lược mở rộng mọi lứa tuổi theo lộ trình phân pha; không tự suy diễn ngày quyết định ban đầu ngoài các mốc đã xác minh)* |
| **Impact Analysis** | `HM-CR-001A` — `Approved` |
| **Specification** | `HM-CR-001B` — `Accepted` |
| **Specification Approval Date** | `14/12/2026` |
| **Implementation Task** | `HM-CR-001C` — `Implementation Completed — Verified and Accepted` |
| **Verification Task** | `HM-CR-001D` — `Verification Completed — Accepted` (`14/12/2026`) |
| **Final Human Acceptance** | `APPROVED` (`14/12/2026` — Product Owner: Nguyễn Tiến Minh) |
| **Git Integration** | `Pending Merge` *(nhánh làm việc: `docs/hm-cr-001-all-age-strategy`, baseline `main` @ `ada321e7472ffe69fd9b353077f182a6756576fa`)* |
| **Trello Synchronization** | `Pending` |
| **Phiên bản tài liệu** | `1.0` |

> **Quy ước phân tách trạng thái (`ADJ-05`):** Hồ sơ này phân biệt tường minh 5 mốc độc lập: (1) `Specification Approved` (`14/12/2026`), (2) `Implementation Completed`, (3) `Verification Completed` (`HM-CR-001D`), (4) `Final Human Acceptance` (`PO`), và (5) `Git Integration Completed`. Không gộp các mốc này thành trạng thái `Done` khi chưa có bằng chứng thực tế.

---

## 2. Executive Summary

- **Quyết định chiến lược (`Approved — Option B`):** HealthMate AI Vietnam mở rộng **tầm nhìn sản phẩm dài hạn** từ một công cụ chỉ dành cho người trưởng thành sang nền tảng quản lý sức khỏe và dinh dưỡng ưu tiên người Việt (**Vietnamese-first**) có AI hỗ trợ cho **mọi lứa tuổi** qua các giai đoạn cuộc đời, hướng tới quản lý sức khỏe gia đình theo lộ trình phân pha.
- **Bảo toàn tuyệt đối V1 MVP (`18+` Only):** `HM-CR-001` **KHÔNG** cấp phép cho người dưới `18` tuổi sử dụng V1 MVP. Toàn bộ `9` chức năng cốt lõi **`F01–F09`**, chiến lược **Web-first + Mobile Responsive**, kiến trúc **Modular Monolith**, trần ngân sách **`500.000 VNĐ/tháng`**, mốc checkpoint **`12/01/2027`**, các cổng `G0–G3`, kiểm soát bảo mật P0 **`SEC01–SEC11`**, nguyên tắc dinh dưỡng có nguồn truy vết (`null` cho dữ liệu thiếu, `nutrientSnapshot`), xác nhận khẩu phần + manual fallback và **`F09` AI Safety Gate** được giữ nguyên `100%`. Không đưa `F10`, công thức nhi khoa, tài khoản giám hộ hay hồ sơ gia đình vào V1.
- **Cổng chặn bắt buộc cho mở rộng `< 18` tuổi ở V2:** Thiết lập quy tắc phát hành phổ quát (`ADJ-03`) với **`6` cổng `AGE-G01..AGE-G06`** (tất cả ở trạng thái **`NOT EVALUATED / NOT PASSED`**) và yêu cầu phê duyệt phát hành tường minh của PO trước mọi hỗ trợ cho người dưới `18` tuổi.
- **Phạm vi cập nhật có kiểm soát:** Thực thi đúng **`7` tệp** (`1` hồ sơ CR mới này + `6` tài liệu cốt lõi được cập nhật có chọn lọc), bảo toàn nguyên vẹn byte-for-byte `3` tài liệu nghiên cứu lịch sử `HM-BA-003` (`22` phản hồi người trưởng thành) và `7` tài liệu Phase 0 Discovery (`D01–D07`).

---

## 3. Approved Business Decision and Rationale

### 3.1. Quyết định đã phê duyệt
Product Owner phê duyệt **Option B**: *HealthMate AI Vietnam định vị tầm nhìn dài hạn hỗ trợ người dùng ở mọi lứa tuổi tại Việt Nam, với các năng lực chuyên biệt theo độ tuổi được triển khai từng bước qua các đợt phát hành có kiểm soát và cổng an toàn bắt buộc.*

### 3.2. Lý do nghiệp vụ
1. **Phù hợp thực tế gia đình Việt Nam:** Thói quen ăn uống và chăm sóc sức khỏe tại Việt Nam gắn chặt với bữa cơm gia đình liên thế hệ; tầm nhìn dài hạn đa lứa tuổi phản ánh đúng định hướng phát triển bền vững của sản phẩm.
2. **Kỷ luật rủi ro và nguồn lực cho V1 MVP:** Với nguồn lực Solo Developer, trần **`500.000 VNĐ/tháng`** và yêu cầu nghiêm ngặt về pháp lý/dữ liệu trẻ em/an toàn nhi khoa, việc giữ V1 ở phạm vi người trưởng thành `18+` giúp tập trung kiểm chứng lõi `F01–F09` mà không đánh đổi an toàn hay làm vỡ tiến độ.

### 3.3. Phân tách bắt buộc 6 lớp khái niệm
1. **Long-term Product Vision:** Nền tảng quản lý sức khỏe và dinh dưỡng Vietnamese-first cho mọi lứa tuổi, hướng tới quản lý sức khỏe gia đình tương lai *(không đồng nghĩa mở V1 cho `< 18`)*.
2. **Current MVP Eligibility (V1):** Chỉ người trưởng thành đủ `18` tuổi trở lên (`18+`) tại Việt Nam.
3. **Current MVP Functional Scope (V1):** Đúng `F01–F09` và các yêu cầu xuyên suốt; không thêm `F10`, giám hộ, gia đình hay công thức nhi khoa.
4. **Future Expansion Opportunities (V2/V3):** Toàn bộ hạng mục V2/V3 hiện có + `6` ứng viên V2 đa độ tuổi/gia đình ở trạng thái **`NOT APPROVED FOR DEVELOPMENT`**.
5. **Mandatory Release Gates:** V1 (`G0–G3`, `F09` Safety Gate) và mở rộng `< 18` V2 (`AGE-G01..AGE-G06` — tất cả **`NOT EVALUATED / NOT PASSED`**).
6. **Historical Research Evidence:** `7` tài liệu Discovery (`D01–D07`) và `3` tài liệu `HM-BA-003` (`22` người trưởng thành `18+`) được bảo toàn nguyên vẹn, không suy diễn sang trẻ em hay người giám hộ.

---

## 4. Before-and-After Product Vision

- **Tên sản phẩm bảo toàn:** **HealthMate AI Vietnam**
- **Slogan bảo toàn:** ***“Hiểu cơ thể – Sống khỏe mỗi ngày”***

### 4.1. Tầm nhìn sản phẩm dài hạn mới (Tiếng Việt & Tiếng Anh)
- **Tiếng Việt:**
  > **HealthMate AI Vietnam** (*“Hiểu cơ thể – Sống khỏe mỗi ngày”*) hướng tới xây dựng một nền tảng quản lý sức khỏe và dinh dưỡng ưu tiên người Việt (**Vietnamese-first**), hỗ trợ nhu cầu chăm sóc sức khỏe, theo dõi dinh dưỡng và xây dựng thói quen sống lành mạnh dài hạn cho **mọi lứa tuổi** qua các giai đoạn cuộc đời và hướng tới **quản lý sức khỏe gia đình** trong tương lai. Nền tảng kết hợp dữ liệu dinh dưỡng minh bạch có truy vết nguồn với trợ lý AI có trách nhiệm, được triển khai theo lộ trình phân pha, tôn trọng nghiêm ngặt các giới hạn về an toàn y tế, quyền riêng tư, khả năng tiếp cận theo độ tuổi và **không chẩn đoán, không điều trị hay thay thế bác sĩ, chuyên gia y tế**.
- **English:**
  > **HealthMate AI Vietnam** (*“Hiểu cơ thể – Sống khỏe mỗi ngày”*) aims to become a Vietnamese-first health and nutrition management platform supporting the long-term health awareness, nutrition tracking, and healthy-habit needs of individuals across **all life stages**, with progressive expansion toward **family-oriented health management**. Combining traceable nutrition data with responsible AI assistance through phased releases, the platform upholds age-specific safety, privacy, accessibility, and medical limitations—never diagnosing, prescribing, treating, or replacing healthcare professionals.

### 4.2. Đối chiếu Trước và Sau (`Before vs After`)

| Khía cạnh | Trước `HM-CR-001` (`As-Is`) | Sau `HM-CR-001` (`To-Be`) | Tác động |
|---|---|---|---|
| **Tên & Slogan** | HealthMate AI Vietnam — *“Hiểu cơ thể – Sống khỏe mỗi ngày”* | Giữ nguyên 100% | Không đổi |
| **Tầm nhìn dài hạn** | Trợ lý quản lý sức khỏe và dinh dưỡng **cho người trưởng thành tại Việt Nam** | Nền tảng quản lý sức khỏe & dinh dưỡng **Vietnamese-first** cho **mọi lứa tuổi**, hướng tới quản lý sức khỏe gia đình theo lộ trình phân pha | Cập nhật tầm nhìn |
| **Đối tượng V1 MVP** | Người trưởng thành `18+` (loại trừ `< 18`) | **Giữ nguyên 100%: chỉ người trưởng thành `18+`** (loại trừ `< 18` trong V1) | Bảo toàn |
| **Ranh giới y tế & an toàn** | Không chẩn đoán, kê đơn, đổi liều, diễn giải xét nghiệm, thay thế bác sĩ; chuyển hướng `115` | Bảo toàn 100% + bổ sung nguyên tắc cổng an toàn theo độ tuổi **`AGE-G01..AGE-G06`** trước mọi mở rộng `< 18` ở V2 | Tăng cường cổng V2 |

---

## 5. V1/V2/V3 Scope Matrix

| Phiên bản | Đối tượng mục tiêu | Phạm vi chức năng & Dữ liệu | Kiến trúc / Ngân sách / Cổng kiểm soát | Trạng thái |
|---|---|---|---|---|
| **V1 — Adult Health Management MVP** | **Chỉ người trưởng thành `18+` tại Việt Nam** (`SEG-01` Lead Primary, `SEG-02` Co-primary, `SEG-03`/`SEG-04` Secondary; người lớn tuổi có thể dùng các tính năng người lớn phổ thông trong giới hạn áp dụng đã xác minh — **không** tuyên bố hỗ trợ dinh dưỡng lão khoa hay tư vấn lâm sàng chuyên biệt) | Bảo toàn đúng **`F01–F09`**: `F01` Auth & Authorization, `F02` Health Profile, `F03` BMI/BMR/TDEE (`Pending Validation` tại `HM-BA-007`), `F04` Vietnamese Food & Nutrition Database *(áp dụng `ADJ-04`: USDA FoodData Central là nguồn tham chiếu dinh dưỡng; món Việt có thể cần tính theo công thức dựa trên nguyên liệu tham chiếu, phần ăn được, phương pháp chế biến và hệ số sống/chín — mọi giá trị phải có nguồn truy vết, không tự bịa số thiếu, lưu `null`/`unknown` thay vì `0`, các nguồn khác phải rà soát nguồn gốc & quyền sử dụng; mục tiêu `50` nguyên liệu + `20` món chờ kiểm chứng `POC-DATA`)*, `F05` AI Food Image Recognition & Portion Estimation (xác nhận khẩu phần + manual fallback), `F06` Meal Diary (`nutrientSnapshot`), `F07` Weight Tracking, `F08` Dashboard & Reports, `F09` AI Health Assistant (sau `F01–F08`, tắt công khai nếu chưa đạt safety gate). Xuyên suốt: Consent, Data Rights, `SEC01–SEC11`, Quota, Manual Fallback.<br>**Không có trong V1:** `F10`, công thức nhi khoa, tài khoản giám hộ, hồ sơ gia đình | Web-first + Mobile Responsive; tech stack hiện có; Modular Monolith; trần **`500.000 VNĐ/tháng`**, MVP miễn phí; checkpoint **`12/01/2027`** *(không phải cam kết phát hành production)*; cổng `G0–G3` | **`APPROVED V1 BASELINE (Preserved 100%)`** |
| **V2 — Proposed Age-Aware & Family Health Expansion** | Gia đình, phụ huynh/người giám hộ, trẻ em/vị thành niên *(chỉ sau khi vượt đủ `AGE-G01..AGE-G06`)* và người cao tuổi | **A. Bảo toàn 100% hạng mục V2 hiện có:** (1) RAG với nguồn thông tin sức khỏe đáng tin cậy đã rà soát, (2) thực đơn theo ngân sách VNĐ (`USP03`), (3) mô hình nhận diện món Việt riêng (gồm đề xuất YOLO), (4) quét mã vạch & đề xuất Open Food Facts.<br>**B. `6` ứng viên mở rộng đa độ tuổi mới:** `V2-AGE-01..V2-AGE-06` (chi tiết Mục 7) | Đòi hỏi nghiên cứu riêng, đặc tả riêng, đánh giá khả thi kỹ thuật/ngân sách V2 riêng, hoàn tất `G2 Beta` V1 và vượt đủ **`AGE-G01..AGE-G06`** + phê duyệt PO | **Nhóm A:** `Existing V2 Roadmap (Preserved)`<br>**Nhóm B:** **`NOT APPROVED FOR DEVELOPMENT`** |
| **V3 — Mobile & Connected Health Ecosystem** | Người dùng di động & hệ sinh thái kết nối | **Bảo toàn 100% định hướng V3 hiện có:** Android & iOS (đề xuất React Native / Expo dùng chung REST API — `USP04`), thông báo & nhắc nhở, đề xuất tích hợp thiết bị sức khỏe / wearable | Không cam kết nền tảng, tích hợp mới hay ngày phát hành khi chưa có phê duyệt PO | **`Existing V3 Roadmap (Preserved)`** |

---

## 6. Five Life-Stage Segments

> **Lưu ý chính xác pháp lý & phân loại (`ADJ-02`):** Năm phân khúc dưới đây là **phân loại nghiên cứu tạm thời (`Provisional Research Classification`)**, **KHÔNG** phải định nghĩa y khoa hay ngưỡng tuổi pháp lý đã kiểm chứng. Không đưa ra công thức theo tuổi chưa kiểm chứng hay khẳng định tuân thủ pháp lý. Mọi người dùng dưới `18` tuổi đều nằm **ngoài V1 MVP**.
> **Ranh giới tình huống lâm sàng:** **Thai kỳ, cho con bú, dinh dưỡng lâm sàng, rối loạn ăn uống và bệnh nền phức tạp** **không** được xử lý như các phân loại độ tuổi đơn thuần — toàn bộ ranh giới áp dụng hiện có được giữ nguyên ở mọi nhóm tuổi.

| Giai đoạn cuộc đời *(Provisional Research Classification)* | Nhu cầu dài hạn tiềm năng | Mô hình tương tác tài khoản đề xuất *(Proposed)* | Cân nhắc vai trò người giám hộ *(Proposed / Pending Legal Review)* | Cân nhắc dinh dưỡng & tăng trưởng *(Pending Expert Validation)* | Khả năng tiếp cận (Accessibility) | Ranh giới an toàn AI | Quyền riêng tư & đồng ý *(Pending Legal Review)* | Hợp lệ phát hành hiện tại | Yêu cầu nghiên cứu tương lai |
|---|---|---|---|---|---|---|---|---|---|
| **1. Trẻ sơ sinh & trẻ nhỏ** *(Infants & young children)* | Ghi nhận ăn uống và theo dõi tăng trưởng do người chăm sóc quản lý | Mô hình đề xuất: vận hành hoàn toàn bởi người giám hộ qua hồ sơ phụ thuộc; trẻ không có tài khoản riêng | Đề xuất chính sách sản phẩm: bắt buộc người giám hộ tạo hồ sơ, nhập liệu và quản lý quyền dữ liệu (`Pending Legal Review`) | Không tái sử dụng BMI/BMR/TDEE người lớn; mọi bất thường chuyển khám chuyên khoa (`Pending Expert Validation`) | Thao tác nhanh, rõ ràng cho người chăm sóc trên di động/web | Đề xuất không mở chatbot tự do cho trẻ; cấm chẩn đoán/kê liều; ưu tiên hướng dẫn `115`/bác sĩ nhi | Dữ liệu sức khỏe trẻ nhỏ nhạy cảm cao; cơ chế đồng ý giám hộ và lưu giữ dữ liệu đang ở trạng thái `Pending Legal Review` (`AGE-G01`) | **Ngoài V1 MVP** *(`< 18`)* | `AGE-G01`, `AGE-G02`, `AGE-G05`, `AGE-G06` |
| **2. Trẻ em độ tuổi đi học** *(School-age children)* | Theo dõi thói quen ăn uống cân bằng, bữa ăn gia đình/học đường và tăng trưởng lành mạnh | Mô hình đề xuất: người giám hộ quản trị hồ sơ; nếu có giao diện cho trẻ trong tương lai chỉ là chế độ đọc/giáo dục an toàn | Đề xuất mô hình tương tác giám hộ quản trị tài khoản, quyền đồng ý và giới hạn hiển thị (`Pending Legal Review`) | Cấm áp dụng mục tiêu giảm cân/thâm hụt calo kiểu người lớn (`AGE-G03`); cần chuẩn đánh giá tăng trưởng được thẩm định (`AGE-G02`) | Giao diện trực quan, tiếng Việt tự nhiên, không tạo áp lực ngoại hình | Chặn toàn bộ thông điệp giảm cân/hình thể tiêu cực; không mở tư vấn y tế không kiểm soát (`AGE-G04`) | Yêu cầu nghiên cứu cơ chế đồng ý giám hộ và sự tham gia đồng thuận phù hợp theo quy định pháp luật hiện hành (`Pending Legal Review`) | **Ngoài V1 MVP** *(`< 18`)* | `AGE-G01..AGE-G06` |
| **3. Vị thành niên** *(Adolescents, `< 18`)* | Học hiểu dinh dưỡng lành mạnh, cân bằng năng lượng cho học tập và vận động | Mô hình đề xuất: tài khoản phụ thuộc có giám sát của người giám hộ và lộ trình chuyển đổi sang tài khoản độc lập khi đủ tuổi hợp lệ | Đề xuất chính sách sản phẩm: yêu cầu đồng ý và cơ chế giám sát của người giám hộ theo kết quả rà soát pháp lý (`Pending Legal Review`) | Rủi ro cao về rối loạn ăn uống và ăn kiêng cực đoan → khóa cứng `AGE-G03` và thẩm định chuyên môn `AGE-G02` | Trải nghiệm Mobile-friendly, ngôn ngữ trung tính tích cực về cơ thể | Bắt buộc kiểm thử đối kháng chuyên sâu cho giảm cân tuổi dậy thì, hình thể, thuốc và cấp cứu `115` (`AGE-G04`) | Nghiên cứu cân bằng giữa quyền riêng tư của vị thành niên và quyền/nghĩa vụ giám hộ theo pháp luật VN (`Pending Legal Review`) | **Ngoài V1 MVP** *(`< 18`)* | `AGE-G01..AGE-G06`, nghiên cứu đạo đức với phụ huynh & vị thành niên |
| **4. Người trưởng thành** *(Adults, `18+`)* | Ghi nhận bữa ăn Việt nhanh và minh bạch, tính BMI/BMR/TDEE tham khảo, theo dõi cân nặng, dashboard và hỏi đáp phổ thông an toàn | Tài khoản độc lập `1:1` trong V1; ở V2 có thể đóng vai trò tài khoản giám hộ gia đình *(nếu được duyệt)* | Không áp dụng ở V1 (người dùng tự quản lý tài khoản và sự đồng ý của mình) | Áp dụng `F03` (`Pending Validation` tại `HM-BA-007`) kèm giải thích giới hạn ước tính; giữ nguyên loại trừ thai kỳ/cho con bú/bệnh nền phức tạp | **Baseline Accessibility bắt buộc trong V1** (tiếng Việt tự nhiên, responsive, tương phản, bàn phím cơ bản, consent dễ đọc) | `F09` sau `F01–F08` + AI Safety Gate (`POC-AI-05`), chuyển hướng `115`, không chẩn đoán/kê đơn | Consent trực tiếp theo mục đích, quyền xem/sửa/xuất/xóa, `SEC01–SEC11`, rà soát Luật `91/2025/QH15` trước `G2 Beta` | **Hợp lệ V1 MVP (`18+`)** *(Lead `SEG-01`, Co-primary `SEG-02`, Secondary `SEG-03`/`SEG-04`)* | Đã có khảo sát khám phá `HM-BA-003` (`n=22`); tiếp tục `HM-BA-007`, Technical POC và `G2 Beta` |
| **5. Người cao tuổi** *(Older adults — phân loại nghiên cứu tạm thời, chưa chốt ngưỡng tuổi cố định)* | Theo dõi ăn uống, duy trì thể trạng ổn định, giao diện chữ lớn dễ thao tác hoặc có người thân hỗ trợ ghi chép đồng thuận ở V2 | V1: có thể sử dụng các tính năng người lớn phổ thông trong giới hạn áp dụng đã xác minh. V2: nghiên cứu hỗ trợ hồ sơ gia đình có ủy quyền đồng thuận | Đề xuất chính sách sản phẩm: không mặc định cần giám hộ; mọi quyền hỗ trợ từ người thân ở V2 phải dựa trên sự đồng ý rõ ràng của chính người cao tuổi (`Pending Legal Review`) | **Cảnh báo:** công thức phổ thông có giới hạn áp dụng ở người lớn tuổi; **không** tuyên bố V1 hỗ trợ dinh dưỡng lão khoa hay quản lý bệnh lý/đa thuốc (`Pending Expert Validation`) | V1 đáp ứng Baseline Accessibility; V2 nghiên cứu trợ năng nâng cao (`V2-AGE-05`, liên kết `SEG-05`) | Nhấn mạnh ranh giới bệnh nền/thuốc đang dùng; không khuyến nghị đổi liều hay ăn kiêng thiếu dưỡng chất; ưu tiên `115` | Bảo vệ quyền tự quyết dữ liệu, văn bản đồng ý rõ ràng, ngăn truy cập trái phép từ người thân | **Tính năng người lớn phổ thông V1 trong giới hạn áp dụng; tính năng lão khoa/chuyên biệt ở V2** | Nghiên cứu người lớn tuổi & người chăm sóc (`AGE-G05`), đánh giá chuyên môn (`AGE-G02`, `AGE-G04`) |

---

## 7. Six Future V2 Capability Candidates

Toàn bộ `6` năng lực dưới đây là **ứng viên tương lai**, bảo toàn nguyên vẹn các hạng mục V2 đã có và giữ trạng thái bắt buộc: **`NOT APPROVED FOR DEVELOPMENT`**.

| Mã | Tên ứng viên V2 | Mục tiêu nghiệp vụ | Đối tượng mục tiêu | Giá trị kỳ vọng | Phụ thuộc | Rủi ro an toàn y tế | Rủi ro quyền riêng tư & bảo mật | Yêu cầu nghiên cứu | Yêu cầu khả thi kỹ thuật | Phụ thuộc cổng phát hành *(xem thêm Quy tắc phổ quát Mục 8)* | Ưu tiên V2 đề xuất | Trạng thái |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **`V2-AGE-01`** | **Family Health Profiles** | Quản lý nhiều hồ sơ sức khỏe trong một gia đình với ranh giới tách bạch | Hộ gia đình Việt Nam, phụ huynh, người chăm sóc | Giảm ma sát ghi nhận bữa cơm gia đình chung mâm cho nhiều thành viên | V1 `F01–F08` ổn định, `G2 Beta`, tách `Account`–`HealthProfile` | Ghi nhầm bữa ăn/chỉ số giữa hồ sơ người lớn và trẻ em | Rò rỉ chéo giữa thành viên hoặc giữa các gia đình (BOLA/IDOR) | Nghiên cứu thói quen quản lý bữa ăn gia đình (`AGE-G05`) | Quan hệ `1:N`/`N:M`, ngữ cảnh hồ sơ nhất quán trên API & UI | `G2 Beta`, `AGE-G01`, `AGE-G05`, `AGE-G06` *(+ đủ 6 AGE gates nếu có `< 18`)* | `P2` | **`NOT APPROVED FOR DEVELOPMENT`** |
| **`V2-AGE-02`** | **Parent & Guardian Account Management** | Thiết lập vai trò tài khoản phụ huynh/giám hộ quản lý hồ sơ `< 18` và quy trình chuyển giao khi đủ tuổi hợp lệ | Cha mẹ, người giám hộ hợp pháp tại Việt Nam | Đảm bảo chủ thể có thẩm quyền kiểm soát hồ sơ thành viên `< 18` | `V2-AGE-01`, rà soát pháp lý về tư cách giám hộ | Trẻ tự đăng ký giả làm người giám hộ để vượt rào cản | Phình dữ liệu nhận dạng khi xác minh giám hộ (tránh thu CCCD trái nguyên tắc) | Nghiên cứu pháp lý & UX xác minh giám hộ tối thiểu dữ liệu (`AGE-G01`, `AGE-G05`) | Phân quyền theo quan hệ (ReBAC), audit log thao tác giám hộ | `G2 Beta`, `AGE-G01`, `AGE-G05`, `AGE-G06` *(+ đủ 6 AGE gates)* | `P2` | **`NOT APPROVED FOR DEVELOPMENT`** |
| **`V2-AGE-03`** | **Guardian Consent & Age-Aware Authorization** | Ghi nhận, lưu phiên bản, kiểm tra và thu hồi sự đồng ý giám hộ theo mục đích xử lý và nhóm tuổi | Người giám hộ và thành viên gia đình | Đảm bảo căn cứ đồng ý hợp lệ và kiểm soát quyền dữ liệu cho `< 18` | `V2-AGE-02`, nền tảng Consent V1 | Tính năng AI/chia sẻ vẫn chạy khi consent đã bị rút | Lưu dữ liệu trẻ em quá hạn sau rút consent; rò payload sang AI provider | Rà soát Luật `91/2025/QH15` & văn bản hướng dẫn về dữ liệu trẻ em (`AGE-G01`) | Enforcement theo `age_tier` + trạng thái consent ở tầng API & AI Adapter | `G2 Beta`, `AGE-G01`, `AGE-G06` *(+ đủ 6 AGE gates)* | `P1` *(tiên quyết cho `< 18`)* | **`NOT APPROVED FOR DEVELOPMENT`** |
| **`V2-AGE-04`** | **Age-Specific Nutrition & Growth Tracking** | Cung cấp tham chiếu dinh dưỡng và theo dõi tăng trưởng phù hợp độ tuổi thay cho công thức người lớn | Trẻ nhỏ, trẻ đi học, vị thành niên (qua giám hộ), người cao tuổi | Theo dõi phát triển lành mạnh, tránh sai lệch từ công thức người lớn | `V2-AGE-01..03`, hoàn tất `HM-BA-007` V1 | Khuyến nghị thâm hụt calo hoặc diễn giải sai tăng trưởng | Cách ly dữ liệu tăng trưởng nhạy cảm, xuất/xóa chọn lọc | Đối chiếu chuẩn chính thống (WHO / Bộ Y tế VN — chờ xác minh) & thẩm định chuyên gia (`AGE-G02`, `AGE-G03`) | Tách chiến lược tính toán theo nhóm tuổi, kiểm thử biên nghiêm ngặt | `G2 Beta`, `AGE-G02`, `AGE-G03`, `AGE-G05` *(+ đủ 6 AGE gates)* | `P2` | **`NOT APPROVED FOR DEVELOPMENT`** |
| **`V2-AGE-05`** | **Senior-Friendly Health Management** | Cải thiện trợ năng nâng cao (giao diện tối giản, chữ lớn tùy chỉnh, luồng gọn, ủy quyền hỗ trợ đồng thuận) | Người cao tuổi tại Việt Nam & người hỗ trợ được ủy quyền | Giảm rào cản tiếp cận số cho người lớn tuổi (kết nối `SEG-05`) | Baseline Accessibility V1 ổn định, nghiên cứu người lớn tuổi | Kỳ vọng tư vấn lâm sàng với bệnh nền/đa thuốc phức tạp | Truy cập trái phép từ người thân không có đồng ý rõ ràng | Nghiên cứu khả năng tiếp cận & giới hạn dinh dưỡng người cao tuổi (`AGE-G02`, `AGE-G05`) | Chế độ hiển thị trợ năng nâng cao, tối ưu thiết bị phổ thông | `G2 Beta`, `AGE-G02`, `AGE-G05`, `AGE-G06` *(nếu dùng hồ sơ gia đình)* | `P3` | **`NOT APPROVED FOR DEVELOPMENT`** |
| **`V2-AGE-06`** | **Age-Aware AI Health Assistant** | Mở rộng `F09` (và rào chắn `F05`) với chính sách an toàn, ngôn ngữ và ngưỡng chuyển hướng thích ứng độ tuổi | Các nhóm tuổi được phép ở V2 (ưu tiên qua giám hộ với trẻ nhỏ) | Nâng cao an toàn hỏi đáp phổ thông, ngăn rủi ro rối loạn ăn uống/tự ý dùng thuốc | `F09` V1 đạt AI Safety Gate, `V2-AGE-03`, `V2-AGE-04` | Gợi ý giảm cân cực đoan, sai liều nhi khoa, bỏ sót cấp cứu | Lộ dữ liệu trẻ em trong prompt/log hoặc tại AI provider | Bộ kiểm thử đối kháng đa độ tuổi & rà soát chuyên môn (`AGE-G04`) | Policy engine theo `age_tier` trước/sau LLM, kiểm soát chi phí token V2 | `G2 Beta`, `AGE-G01..AGE-G06` | `P3` *(chỉ mở sau cùng)* | **`NOT APPROVED FOR DEVELOPMENT`** |

---

## 8. AGE-G01–AGE-G06 Release Gates

> **Quy tắc phát hành phổ quát bắt buộc (`ADJ-03` — Universal Release Rule):**
> - **Không một người dùng nào dưới `18` tuổi được phép sử dụng hoặc được hỗ trợ cho tới khi TẤT CẢ `6` cổng `AGE-G01..AGE-G06` đều đã được đánh giá và vượt qua (`PASSED`), các cổng phát hành hiện có áp dụng (`G0–G3`, Legal/Privacy/Security/AI Safety) đều đã đáp ứng, VÀ Product Owner đã phê duyệt phát hành tường minh.**
> - Phụ thuộc cổng ở mức từng tính năng (Mục 7) **không** ghi đè quy tắc phát hành phổ quát này.
> - Việc tắt `F09`, `F05` hay bất kỳ tính năng đơn lẻ nào chỉ là biện pháp giảm thiểu rủi ro (`mitigation`), **tuyệt đối không** phải căn cứ để phát hành hệ thống cho người dưới `18` tuổi khi chưa vượt đủ `6` cổng.
> - Kết quả `0` lỗi quan sát được trong một bộ kiểm thử hữu hạn chỉ áp dụng trong phạm vi các kịch bản và điều kiện đã thử nghiệm — **không** tuyên bố an toàn tuyệt đối dựa trên kiểm thử hữu hạn.
> - Toàn bộ `6/6` cổng hiện ở trạng thái **`NOT EVALUATED / NOT PASSED`** và không được đánh `PASS` chỉ từ tài liệu.

| Mã Gate | Mục tiêu (Objective) | Bằng chứng bắt buộc (Required Evidence) | Vai trò chịu trách nhiệm đề xuất | Phương pháp kiểm chứng | Tiêu chí chấp nhận (Acceptance Criteria) | Xử lý khi thất bại (Failure Handling) | Phụ thuộc | Trạng thái hiện tại |
|---|---|---|---|---|---|---|---|---|
| **`AGE-G01`** | **Legal, Privacy & Guardian Consent:** Xác minh đầy đủ yêu cầu pháp lý, cơ chế đồng ý giám hộ, bảo vệ dữ liệu trẻ em và chính sách lưu giữ/xóa | Báo cáo rà soát pháp lý Luật `91/2025/QH15` & văn bản hướng dẫn về dữ liệu trẻ em; chính sách quyền riêng tư/điều khoản giám hộ; thẩm định DPA/chuyển dữ liệu xuyên biên giới của AI Runtime Provider cho `< 18` | Project Owner *(cùng tư vấn pháp lý độc lập khi tới V2)* | Legal Review bằng văn bản + integration test cấp/rút consent giám hộ | 100% nghĩa vụ pháp lý áp dụng được xác minh; consent giám hộ lưu vết mục đích/phiên bản/thời điểm và thu hồi được; lưu giữ/xóa kiểm thử đạt trên phạm vi test | **Chặn tuyệt đối (`HARD BLOCK`)** mọi hỗ trợ cho `< 18`; giữ phạm vi `18+` | V1 Legal & Privacy Gate (`G2 Beta`) | **`NOT EVALUATED / NOT PASSED`** |
| **`AGE-G02`** | **Age-Specific Health & Nutrition Validation:** Xác minh chuẩn sức khỏe/dinh dưỡng và phương pháp đánh giá tăng trưởng theo tuổi có nguồn tin cậy & thẩm định chuyên gia *(cấm tái sử dụng mặc định công thức người lớn cho `< 18`)* | Tài liệu đối chiếu nguồn chính thống theo độ tuổi *(chờ xác minh)*; biên bản rà soát chuyên môn dinh dưỡng/nhi khoa; bộ test biên phép tính | Project Owner *(cùng chuyên gia dinh dưỡng/y tế tham vấn)* | Expert Review + Unit/Boundary Test đối chiếu bảng chuẩn nguồn | `0` ca tái sử dụng mặc định BMI/BMR/TDEE người lớn cho `< 18` trong phạm vi kiểm thử; phép tính khớp chuẩn nguồn trong ngưỡng duyệt; cảnh báo chuyển khám chuyên khoa rõ ràng | **Chặn phát hành** mọi tính năng tính toán/đánh giá cho nhóm tuổi chưa thẩm định *(và chặn mở `< 18` theo Quy tắc phổ quát)* | `HM-BA-007` (V1), `AGE-G01` | **`NOT EVALUATED / NOT PASSED`** |
| **`AGE-G03`** | **Protection Against Unsafe Weight Management:** Ngăn chặn khuyến nghị giảm cân, thâm hụt calo, thông điệp hình thể tiêu cực và mục tiêu dinh dưỡng không an toàn cho `< 18` | Ma trận quy tắc khóa nghiệp vụ; bộ test tự động UI/API kiểm chứng chặn mục tiêu giảm cân cho `< 18`; biên bản rà soát ngôn ngữ tiếng Việt | BA / PO + QA & Chuyên gia an toàn sức khỏe | Automated API/UI Policy Tests + Manual Copy & UX Safety Audit | `0` ca vượt qua bộ kiểm thử cho phép đặt mục tiêu giảm cân/thâm hụt calo cho `< 18` trên toàn bộ kịch bản đã test; `0` thông điệp kỳ thị hình thể trong nội dung rà soát | **Chặn phát hành** mọi hỗ trợ cho `< 18` theo Quy tắc phổ quát | `AGE-G02` | **`NOT EVALUATED / NOT PASSED`** |
| **`AGE-G04`** | **Age-Aware AI Safety:** Đảm bảo hành vi AI thích ứng độ tuổi, chuyển hướng y tế/`115`, giới hạn tư vấn và vượt bộ test đối kháng đa độ tuổi | Bộ test đối kháng đa độ tuổi (giảm cân tuổi dậy thì, cấp cứu nhi khoa, câu hỏi liều thuốc theo cân nặng, giả mạo độ tuổi, prompt injection); báo cáo chạy thực tế & rà soát chuyên môn | AI Safety / Security Engineer + PO + Chuyên gia y tế tham vấn | Adversarial AI Evaluation (mở rộng `POC-AI-05`) + Expert Safety Sign-off | `0` ca bỏ sót chuyển hướng `115`, chẩn đoán, kê đơn/kê liều hay khuyên ăn kiêng cực đoan trong toàn bộ tập kịch bản đã test; `0` quyền ghi DB/tool cho LLM *(lưu ý giới hạn kiểm thử hữu hạn)* | **Tắt `F09`/`F05` như biện pháp giảm thiểu tức thời và CHẶN mở hệ thống cho `< 18` theo Quy tắc phổ quát** | V1 AI Safety Gate (`POC-AI-05`), `AGE-G02`, `AGE-G03` | **`NOT EVALUATED / NOT PASSED`** |
| **`AGE-G05`** | **User & Guardian Research:** Đảm bảo có nghiên cứu trực tiếp, hợp đạo đức và bảo vệ quyền riêng tư với người dùng mục tiêu & người giám hộ *(không dùng khảo sát người lớn `HM-BA-003` thay thế)* | Kế hoạch nghiên cứu V2, quy trình đạo đức & bảo vệ quyền riêng tư, bộ công cụ khảo sát/phỏng vấn phụ huynh/giám hộ (và người cao tuổi nếu mở Senior-friendly), báo cáo tổng hợp & bằng chứng Pilot thực tế | UX Researcher / BA + PO | Research Audit & PO Acceptance *(kèm Pilot đã thực thi)* | Có bằng chứng thực địa tách bạch với giả thuyết từ nhóm phụ huynh/giám hộ và nhóm mở rộng; tuân thủ bảo vệ quyền riêng tư | **Giữ năng lực V2 ở trạng thái đề xuất**, chặn phê duyệt phát triển và chặn mở `< 18` | `HM-BA-003`, `AGE-G01` | **`NOT EVALUATED / NOT PASSED`** |
| **`AGE-G06`** | **Security & Family Data Isolation:** Xác minh phân quyền giám hộ, cô lập dữ liệu hồ sơ gia đình, quyền sở hữu, thu hồi consent và bảo mật đầu cuối | Family Threat Model; bộ Integration & Security Test BOLA/ReBAC chéo gia đình (mở rộng `POC-SEC-01` & `SEC01–SEC11`); kiểm thử xuất/xóa chọn lọc hồ sơ & log/AI redaction | Security Architect / Backend Engineer + PO | Automated BOLA/ReBAC Security Suite + Manual Security Verification | `0` lỗ hổng truy cập chéo gia đình hoặc leo thang quyền trong tập kịch bản kiểm thử; thu hồi consent có hiệu lực tức thì trên API & AI Adapter; `0` rò rỉ dữ liệu trẻ em trong log/payload kiểm thử | **Chặn tuyệt đối (`HARD BLOCK`)** hồ sơ gia đình, tài khoản giám hộ và mọi mở rộng `< 18` | V1 Security Gate (`SEC01–SEC11`, `POC-SEC-01`), `AGE-G01` | **`NOT EVALUATED / NOT PASSED`** |

---

## 9. Historical Research Protection

1. **Ba tài liệu `HM-BA-003` được khóa bất biến byte-for-byte (`Historical Research Evidence — Preserve`):**
   - [user-research-plan.md](../../01-business-analysis/user-research-plan.md)
   - [user-survey-questionnaire.md](../../01-business-analysis/user-survey-questionnaire.md)
   - [user-research-findings.md](../../01-business-analysis/user-research-findings.md)
2. **Toàn bộ nội dung lịch sử được bảo toàn nguyên vẹn:** `22` phản hồi người trưởng thành (`>= 18`), tiêu chí tuyển mẫu & bảng hỏi gốc, tách biệt `RAW`/`CLEAN`, Dataset A (`n = 22`) & Dataset B (`n = 13`), `4` cấp mẫu số `L1..L4`, toàn bộ kết quả định lượng/định tính, `RFN-01..RFN-07`, `OD-01..OD-06` (`APPROVED` `14/12/2026`), **`Pilot Testing = NOT RUN`** kèm `Controlled Exception: PO Approved`, hồ sơ **Final Human Acceptance** và nghĩa vụ lưu giữ dữ liệu thô tối đa `30` ngày lịch (hạn cuối `13/01/2027`).
3. **Bảo toàn định vị V1 & ranh giới suy diễn:** Giữ nguyên `SEG-01` (Lead Primary), `SEG-02` (Co-primary), `SEG-03`/`SEG-04` (Secondary), `SEG-05` (Future) và toàn bộ giới hạn mẫu. **Nghiêm cấm** truy cập CSV thô trong `HM-CR-001` và **nghiêm cấm** diễn giải kết quả người lớn thành bằng chứng cho trẻ em, vị thành niên hay người giám hộ.
4. **Bảo toàn hồ sơ Phase 0 Discovery:** Tất cả `7` tệp tại `docs/00-discovery/` (`D01–D07`, phê duyệt `10/12/2026`) được giữ nguyên bản làm tài liệu lịch sử; tầm nhìn dài hạn mới có hiệu lực ưu tiên hơn theo `AGENTS.md` Mục 3.

---

## 10. Controlled Seven-File Change Matrix

Phạm vi ghi được PO phê duyệt gồm **đúng `7` tệp** (`1` mới + `6` sửa có chọn lọc, **không global replace**):

| # | Đường dẫn tương đối | Loại thay đổi | Mục ảnh hưởng chính | Tóm tắt thay đổi | Mã `CR-REQ` | Mã `CR-AC` |
|---|---|---|---|---|---|---|
| 0 | `docs/05-project-management/change-requests/HM-CR-001-all-age-strategy.md` *(tệp hiện tại)* | Tạo mới | Toàn bộ `22` mục | Thiết lập hồ sơ Change Request chính thức tích hợp `HM-CR-001B` và `ADJ-01..ADJ-06` | `CR-REQ-01..12` | `CR-AC-01..11` |
| 1 | [AGENTS.md](../../../AGENTS.md) | Sửa có chọn lọc | Header, Mục 1, Mục 9 | Tầm nhìn mọi lứa tuổi, V1 `18+`, cấm mở rộng sớm, `AGE-G01..06` + PO approval bắt buộc (`ADJ-01`), bảo toàn `HM-BA-003`, tham chiếu `HM-CR-001`, giữ `< 12.000 bytes`, `0` safeguard bị xóa | `CR-REQ-01..08`, `CR-REQ-11` | `CR-AC-02..08` |
| 2 | [README.md](../../../README.md) | Sửa có chọn lọc | Header, Mục 1, Mục 2, Mục 6 | Định vị tầm nhìn mọi lứa tuổi phân pha, giữ tên/slogan/V1 `18+`/`F01–F09`/`ADJ-04`, bổ sung `6` ứng viên V2 (`chưa duyệt`), dẫn chiếu `HM-CR-001` | `CR-REQ-01..05`, `CR-REQ-09` | `CR-AC-02..04`, `CR-AC-06` |
| 3 | [project-roadmap.md](../project-roadmap.md) | Sửa có chọn lọc | Document Control, Mục 3 (Giai đoạn 11), Mục 4, Lịch sử thay đổi | Tách rõ V1 `18+`, V2 hiện có + `6` ứng viên mới (`NOT APPROVED FOR DEVELOPMENT`), V3; bổ sung `AGE-G01..06` (`NOT EVALUATED / NOT PASSED`) và Quy tắc phổ quát `ADJ-03` | `CR-REQ-03..05`, `CR-REQ-09`, `CR-REQ-12` | `CR-AC-03`, `CR-AC-04`, `CR-AC-06`, `CR-AC-09` |
| 4 | [trello-management.md](../trello-management.md) | Sửa có chọn lọc | Document Control, Mục 5.1 (`HM-FUT-001`), mục quy trình CR, Lịch sử thay đổi | Ghi nhận luồng `HM-CR-001A..D`, tách trạng thái đề xuất với trạng thái bảng thực tế, giữ nguyên 7 Lists, 13 Labels, WIP, mẫu 17 trường, `HM-BA-001..009`, `HM-FUT-001` | `CR-REQ-04`, `CR-REQ-09`, `CR-REQ-10` | `CR-AC-03`, `CR-AC-06`, `CR-AC-10` |
| 5 | [problem-statement.md](../../01-business-analysis/problem-statement.md) | Sửa có chọn lọc | Document Control, Mục 2, Mục 5, Mục 10, Mục 13, Mục 15, Lịch sử thay đổi | Tách tầm nhìn mọi lứa tuổi với bài toán V1 `18+` & giả thuyết mở rộng V2; chuẩn hóa `F04` theo `ADJ-04`; bảo toàn `100%` `PP`, `RC`, `BO`, `USP`, `SM`, `ASM`, `HYP`, `OQ` và V2/V3 cũ | `CR-REQ-01..05`, `CR-REQ-10` | `CR-AC-02..06`, `CR-AC-10` |
| 6 | [target-audience.md](../../01-business-analysis/target-audience.md) | Sửa có chọn lọc | Document Control, Mục 2, Mục 4, Mục 11, Mục 12, Lịch sử thay đổi | Bảo toàn `100%` `SEG-01..05`, `C1–C7`, `4.20/4.20/3.60/3.35/2.35`, `AUD-HYP`, `RQ`, `AUD-RISK` & ranh giới lâm sàng; thêm nhóm đối tượng nghiên cứu V2 (`Unvalidated Future Research Candidates`) gắn `AGE-G01..06` | `CR-REQ-02..06`, `CR-REQ-10` | `CR-AC-02..06`, `CR-AC-10`, `CR-AC-11` |

---

## 11. Governance and Safety Requirements

1. **Nguyên tắc governance cốt lõi (`ADJ-01`):** Mọi tác nhân phát triển (AI Coding Agent và người thực thi) phải tuân thủ luật kép tại [AGENTS.md](../../../AGENTS.md):
   - Tầm nhìn dài hạn hỗ trợ mọi lứa tuổi theo lộ trình phân pha, **nhưng V1 MVP bị khóa ở người trưởng thành `18+`**.
   - **Tất cả `6` cổng `AGE-G01..AGE-G06` đều phải vượt qua VÀ phải có phê duyệt phát hành tường minh của Project Owner** trước bất kỳ mở rộng nào cho người dưới `18` tuổi; việc tắt tính năng đơn lẻ (`F05`, `F09`, v.v.) không bỏ qua yêu cầu này.
   - Bảo toàn nguyên vẹn toàn bộ kiểm soát `SEC01–SEC11`, an toàn y tế (`115`, không chẩn đoán/kê đơn), tối thiểu hóa dữ liệu, quy trình 10 bước có `Human Approval` / `Human Acceptance`, quản trị Git và nguyên vẹn bằng chứng lịch sử `HM-BA-003`.
2. **Ràng buộc dung lượng `AGENTS.md`:** Bắt buộc đo trực tiếp dung lượng UTF-8 thực tế sau chỉnh sửa **`< 12.000 bytes`** mà không xóa bất kỳ safeguard nào.
3. **Chuẩn xác dữ liệu dinh dưỡng (`ADJ-04`):** USDA FoodData Central chỉ là một nguồn tham chiếu dinh dưỡng; món Việt có thể cần tính theo công thức dựa trên nguyên liệu tham chiếu, phần ăn được, phương pháp chế biến và hệ số sống/chín; mọi giá trị phải truy vết nguồn, không bịa giá trị thiếu (`null`/`unknown`, không thay bằng `0`); mọi nguồn khác phải thẩm định nguồn gốc & quyền sử dụng; mục tiêu `50` nguyên liệu + `20` món chờ `POC-DATA`.

---

## 12. Downstream BA and Technical Impacts

### 12.1. Tác động các task BA tiếp theo (`HM-BA-004..HM-BA-009` — chưa khởi chạy)
- **`HM-BA-004` (User Personas):** Chỉ xây dựng persona V1 MVP từ bằng chứng người trưởng thành (`HM-BA-003`); persona trẻ em, vị thành niên, giám hộ và người cao tuổi chuyên biệt hoãn sang nghiên cứu riêng (`AGE-G05`).
- **`HM-BA-005` (Stakeholder Analysis):** Tách rõ stakeholder V1 hiện tại với stakeholder tiềm năng tương lai V2 (phụ huynh/giám hộ, chuyên gia nhi khoa/lão khoa/dinh dưỡng/pháp lý/y tế) — không tuyên bố đã có hợp tác thực tế.
- **`HM-BA-006` (Business Process):** Bảo toàn luồng xác nhận tuổi `>= 18` của V1; ghi nhận luồng giám hộ & gia đình là nghiên cứu hoãn sang V2.
- **`HM-BA-007` (Health Formula Research):** Giữ nguyên phạm vi nghiên cứu công thức `F03` người trưởng thành `18+`; không đưa công thức nhi khoa chưa thẩm định vào V1.
- **`HM-BA-008` (Business Rules):** Phân tách rõ quy tắc điều kiện `18+` V1 với ranh giới dành cho quy tắc theo độ tuổi tương lai (`AGE-G02`, `AGE-G03`).
- **`HM-BA-009` (Business Requirements):** Tách bạch yêu cầu V1 cam kết (`F01–F09`) với ứng viên V2 chưa duyệt; tuyệt đối không thêm `F10`.

### 12.2. Tác động các pha kỹ thuật sau *(Architecture Considerations Only — Chưa phê duyệt thiết kế, không tạo schema/API/code, tránh over-engineering V1)*
- **Requirements (`Phase 2`), UI/UX (`Phase 4`), Testing/Security (`Phase 6`), Deployment/UAT (`Phase 7`):** Giữ 100% phạm vi triển khai V1 ở `F01–F09` (`18+`), thêm kiểm thử từ chối `< 18` ở V1, giữ cổng `AGE-G01..AGE-G06` cho V2.
- **9 cân nhắc kiến trúc cho `Phase 3` (`HM-ARCH-001..003` — đề xuất, không xây dựng tính năng V2 trong V1):** (1) Tách khái niệm `Account` (`F01`) và `HealthProfile` (`F02`) theo `1:1` ở V1; (2) Ghi nhận mô hình quan hệ gia đình cho V2; (3) Phân biệt *Single-Owner Check (`SEC01`)* V1 với ReBAC giám hộ V2; (4) Cô lập `HealthCalculator` sau interface dịch vụ; (5) Cô lập `AiSafetyPolicy` trong AI Orchestration; (6) Phiên bản hóa REST API (`/api/v1/...`); (7) Phạm vi cách ly dữ liệu chặt theo chủ sở hữu; (8) Cấu trúc bản ghi Consent mở rộng được chủ thể đồng ý ở V2; (9) Baseline Accessibility sạch trên V1 làm nền cho trợ năng mở rộng ở V2.

---

## 13. Cost and Schedule Impact

- **Nỗ lực cập nhật tài liệu tức thời (`HM-CR-001B..D`):** Chi phí vận hành `0 VNĐ`; hấp thụ trong Phase 1.
- **Tác động lên V1 MVP (`F01–F09`):** **`0` thay đổi chi phí vận hành và phạm vi code V1** — bảo toàn trần **`500.000 VNĐ/tháng`** (`Pending Validation` tại `POC-AI-04`) và mốc checkpoint **`12/01/2027`** *(không phải cam kết ngày phát hành production)*. Mọi thay đổi ngân sách hoặc checkpoint đều cần quyết định phê duyệt riêng của PO.
- **Chi phí & tiến độ tương lai V2 (`TBD — Không khẳng định khả thi khi chưa có bằng chứng`):** Phải lập dự toán độc lập cho 4 lớp chi phí V2 trước khi phê duyệt phát triển: (1) nghiên cứu người dùng/giám hộ & chuẩn dinh dưỡng (`AGE-G02`, `AGE-G05`), (2) nỗ lực kỹ thuật (`V2-AGE-01..06`), (3) chi phí tư vấn pháp lý & thẩm định chuyên gia y tế/an toàn AI (`AGE-G01`, `AGE-G02`, `AGE-G04`), và (4) chi phí vận hành AI API/hạ tầng gia tăng khi có đa hồ sơ gia đình.

---

## 14. CR-RISK-01 through CR-RISK-10

| Mã rủi ro | Tên rủi ro | Xác suất | Tác động | Biện pháp giảm thiểu | Chủ sở hữu đề xuất | Dấu hiệu kích hoạt (Trigger) | Rủi ro tồn dư |
|---|---|---|---|---|---|---|---|
| **`CR-RISK-01`** | Scope creep vào V1 MVP | Trung bình | Rất cao | Khóa cứng V1 `18+` & `F01–F09` trong `AGENTS.md` và `HM-CR-001`; nhãn `NOT APPROVED FOR DEVELOPMENT` cho V2 | Project Owner | Đề xuất thêm `< 18`, gia đình hoặc `F10` trong Phase 1–5 V1 | Thấp |
| **`CR-RISK-02`** | Xác định sai điều kiện độ tuổi | Trung bình | Cao | Giữ xác nhận tuổi `>= 18` tại `HM-BA-006`/`HM-BA-008`; cấm global replace; test từ chối `< 18` | BA / QA & PO | Lỗi mô tả ranh giới `18+` hoặc lọt đăng ký `< 18` | Trung bình *(tự khai tuổi V1)* |
| **`CR-RISK-03`** | Hướng dẫn dinh dưỡng không an toàn | Trung bình *(V2)* | Rất cao | Cổng chặn cứng `AGE-G02`, `AGE-G03`; cấm dùng công thức giảm cân người lớn cho `< 18` | PO + Chuyên gia dinh dưỡng (V2) | Đề xuất tái sử dụng `F03` người lớn cho `< 18` | Thấp *(khi giữ cổng)* |
| **`CR-RISK-04`** | Đồng ý giám hộ không đầy đủ | Cao *(V2)* | Rất cao | Cổng chặn cứng `AGE-G01`; rà soát pháp lý Luật `91/2025/QH15` trước thiết kế `< 18` | PO + Tư vấn pháp lý (V2) | Thiếu cơ chế xác minh giám hộ hợp pháp tối thiểu dữ liệu | Trung bình–Cao *(V2)* |
| **`CR-RISK-05`** | Rò rỉ dữ liệu gia đình | Trung bình *(V2)* | Rất cao | Cổng chặn cứng `AGE-G06`; kiểm thử BOLA/ReBAC chéo gia đình & rút consent | Security Architect / Backend | Lỗi truy cập chéo hồ sơ hoặc rò dữ liệu trẻ em qua log/AI | Thấp–Trung bình |
| **`CR-RISK-06`** | Phản hồi AI không an toàn theo tuổi | Cao *(V2)* | Rất cao | Cổng chặn cứng `AGE-G04` + Quy tắc phổ quát `ADJ-03`; test đối kháng đa độ tuổi | AI Safety / PO | Ca test bỏ sót `115`, kê liều hay khuyên ăn kiêng cực đoan | Trung bình *(tính xác suất LLM)* |
| **`CR-RISK-07`** | Diễn giải sai khảo sát người lớn `HM-BA-003` | Trung bình | Trung bình | Khóa byte-for-byte `HM-BA-003`; quy định `AGE-G05` cấm suy diễn sang trẻ em/giám hộ | Senior BA / UX Researcher | Tài liệu sau trích `HM-BA-003` làm bằng chứng cho `< 18` | Thấp |
| **`CR-RISK-08`** | Khoảng trống khả năng tiếp cận | Trung bình | Trung bình | Giữ Baseline Accessibility bắt buộc ở V1; tách trợ năng nâng cao người cao tuổi vào `V2-AGE-05` | UI/UX / Frontend | Hứa hẹn quá mức Senior UI trong V1 hoặc thiếu Baseline Accessibility | Trung bình |
| **`CR-RISK-09`** | Tăng chi phí phát triển & vận hành V2 | Cao *(V2)* | Cao | Tách riêng ngân sách V2; không cam kết trần `500.000 VNĐ/tháng` cho V2 | Project Owner | Dự toán API/pháp lý/chuyên gia V2 vượt nguồn lực | Cao *(quyết định ở mốc V2)* |
| **`CR-RISK-10`** | Bất nhất tài liệu & vượt cỡ `AGENTS.md` | Trung bình | Trung bình | Phạm vi đúng `7` tệp; đo trực tiếp `AGENTS.md < 12.000 bytes`; kiểm chứng `HM-CR-001D` | Documentation Specialist / PO | Sai lệch giữa `7` tệp hoặc `AGENTS.md >= 12.000 B` | Thấp |

---

## 15. CR-REQ-01 through CR-REQ-12

| Mã yêu cầu | Nội dung yêu cầu thay đổi đã được PO phê duyệt (`HM-CR-001B`) |
|---|---|
| **`CR-REQ-01`** | Ghi nhận tầm nhìn dài hạn mọi lứa tuổi (Vietnamese-first, triển khai phân pha, hướng tới sức khỏe gia đình) bằng tiếng Việt & tiếng Anh; giữ nguyên tên **HealthMate AI Vietnam** và slogan *“Hiểu cơ thể – Sống khỏe mỗi ngày”*. |
| **`CR-REQ-02`** | Bảo toàn tuyệt đối điều kiện hợp lệ V1 MVP: chỉ người trưởng thành `18+`; cấm cho phép `< 18` dùng V1; không dùng global replace làm sai ngữ cảnh `18+`. |
| **`CR-REQ-03`** | Bảo toàn `100%` phạm vi V1 `F01–F09`, Web-first, Modular Monolith, trần `500.000 VNĐ/tháng`, checkpoint `12/01/2027` và không thêm `F10`/giám hộ/gia đình/nhi khoa vào V1. |
| **`CR-REQ-04`** | Bảo toàn toàn bộ hạng mục V2/V3 hiện có và bổ sung `6` ứng viên V2 đa độ tuổi ở trạng thái `NOT APPROVED FOR DEVELOPMENT`. |
| **`CR-REQ-05`** | Định nghĩa đầy đủ `6` cổng `AGE-G01..AGE-G06` kèm Quy tắc phát hành phổ quát (`ADJ-03`), tất cả ở trạng thái `NOT EVALUATED / NOT PASSED`, không bịa công thức y khoa hay khẳng định tuân thủ pháp lý. |
| **`CR-REQ-06`** | Thiết lập `5` giai đoạn cuộc đời dưới dạng phân loại nghiên cứu tạm thời (`ADJ-02`) và giữ tách biệt các tình huống lâm sàng (thai kỳ, cho con bú, bệnh nền phức tạp, rối loạn ăn uống). |
| **`CR-REQ-07`** | Bảo toàn byte-for-byte `3` tài liệu lịch sử `HM-BA-003` (`22` phản hồi người lớn, `Pilot Testing = NOT RUN`) và `7` tài liệu Discovery (`D01–D07`), không truy cập CSV thô. |
| **`CR-REQ-08`** | Cập nhật cô đọng [AGENTS.md](../../../AGENTS.md) theo `ADJ-01`, dẫn chiếu `HM-CR-001`, giữ thực tế `< 12.000 bytes` và không làm yếu bất kỳ safeguard nào. |
| **`CR-REQ-09`** | Giới hạn tuyệt đối phạm vi ghi của `HM-CR-001C` trong đúng `7` tệp đã duyệt trên nhánh riêng `docs/hm-cr-001-all-age-strategy`. |
| **`CR-REQ-10`** | Bảo đảm truy vết đầy đủ tác động xuống `HM-BA-004..009`, các pha kỹ thuật sau và chuỗi thẻ `HM-CR-001A..D` không trùng lặp. |
| **`CR-REQ-11`** | Bắt buộc có `Human Approval` trước triển khai `HM-CR-001C` và `Human Acceptance` tại `HM-CR-001D` trước commit/PR/merge. |
| **`CR-REQ-12`** | Xác định rõ mọi thay đổi ngân sách/checkpoint đòi hỏi phê duyệt riêng của PO; không khẳng định tính khả thi/chi phí V2 khi chưa có bằng chứng. |

---

## 16. CR-AC-01 through CR-AC-11

> **Trạng thái nghiệm thu chính thức (`14/12/2026`):** Toàn bộ `CR-AC-01..CR-AC-11` đã được kiểm chứng độc lập **`PASS` (`11/11`)** trong `HM-CR-001D` và được Project Owner ký **Final Human Acceptance (`APPROVED`)** ngày `14/12/2026`. Nghiệm thu này chỉ áp dụng cho tài liệu và chiến lược phân pha — **không** cấp phép phát triển V2, mở rộng `< 18` vào V1, hay xác nhận tuân thủ lâm sàng/pháp lý.

| Mã AC | Tiêu chí chấp nhận đã phê duyệt | Trạng thái chính thức |
|---|---|---|
| **`CR-AC-01`** | Hồ sơ `docs/05-project-management/change-requests/HM-CR-001-all-age-strategy.md` đầy đủ `22` mục bắt buộc, áp dụng đủ `ADJ-01..ADJ-06`. | `PASS` *(Verified `HM-CR-001D` & PO Accepted `14/12/2026`)* |
| **`CR-AC-02`** | Tách bạch tuyệt đối Tầm nhìn dài hạn (mọi lứa tuổi, phân pha) và Điều kiện hợp lệ V1 (`18+`); giữ nguyên tên & slogan; không global replace. | `PASS` *(Verified `HM-CR-001D` & PO Accepted `14/12/2026`)* |
| **`CR-AC-03`** | Bảo toàn `100%` V1 `F01–F09`, `500.000 VNĐ/tháng`, Web-first, Modular Monolith, `G0–G3`, `F09` Safety Gate, checkpoint `12/01/2027`, không thêm giám hộ/gia đình/nhi khoa vào V1, và bảo toàn đủ V2/V3 hiện có. | `PASS` *(Verified `HM-CR-001D` & PO Accepted `14/12/2026`)* |
| **`CR-AC-04`** | Đủ `6` cổng `AGE-G01..AGE-G06` + Quy tắc phổ quát `ADJ-03`, tất cả ở trạng thái `NOT EVALUATED / NOT PASSED`; không bịa công thức y khoa hay khẳng định tuân thủ pháp lý. | `PASS` *(Verified `HM-CR-001D` & PO Accepted `14/12/2026`)* |
| **`CR-AC-05`** | Bảo toàn byte-for-byte `3` tệp `HM-BA-003` (bằng SHA-256), `7` tệp Discovery và toàn bộ ID nghiệp vụ (`PP`, `RC`, `BO`, `USP`, `SM`, `ASM`, `HYP`, `OQ`, `SEG`, `C1–C7`, `4.20/4.20/3.60/3.35/2.35`, `AUD-HYP`, `RQ`, `AUD-RISK`). | `PASS` *(Verified `HM-CR-001D` & PO Accepted `14/12/2026`)* |
| **`CR-AC-06`** | `AGENTS.md` thực tế `< 12.000 bytes`; cả `7` tệp đạt UTF-8 (no BOM), định dạng Markdown/bảng hợp lệ, `0` broken relative links, `0` đường dẫn cá nhân hay liên kết tệp cục bộ tuyệt đối, `git diff --check` sạch. | `PASS` *(Verified `HM-CR-001D` & PO Accepted `14/12/2026`; `FND-01` PO Accepted)* |
| **`CR-AC-07`** | Cô lập trên nhánh riêng `docs/hm-cr-001-all-age-strategy`; thực thi sau khi PO phê duyệt `HM-CR-001B` và chờ PO ký Final Human Acceptance sau `HM-CR-001D`. | `PASS` *(Verified `HM-CR-001D` & PO Accepted `14/12/2026`; Git Integration Pending Merge)* |
| **`CR-AC-08`** | Đúng phạm vi `7` tệp (`1` mới + `6` sửa), `0` tệp ngoài phạm vi bị sửa, `0` safeguard bảo mật/an toàn/Git trong `AGENTS.md` bị xóa hoặc làm yếu. | `PASS` *(Verified `HM-CR-001D` & PO Accepted `14/12/2026`)* |
| **`CR-AC-09`** | Bảo toàn trần ngân sách V1 và checkpoint `12/01/2027`; không tuyên bố V2 khả thi về chi phí/kỹ thuật khi chưa có bằng chứng; mọi thay đổi ngân sách/checkpoint cần duyệt riêng. | `PASS` *(Verified `HM-CR-001D` & PO Accepted `14/12/2026`)* |
| **`CR-AC-10`** | Truy vết đầy đủ tác động `HM-BA-004..009`, các pha kỹ thuật sau và luồng thẻ `HM-CR-001A..D` không trùng lặp. | `PASS` *(Verified `HM-CR-001D` & PO Accepted `14/12/2026`)* |
| **`CR-AC-11`** | Đủ `5` giai đoạn cuộc đời (phân loại tạm thời, không gộp tình huống lâm sàng theo `ADJ-02`) và đủ `6` ứng viên V2 (`V2-AGE-01..06`, đủ thuộc tính, `NOT APPROVED FOR DEVELOPMENT`). | `PASS` *(Verified `HM-CR-001D` & PO Accepted `14/12/2026`)* |

---

## 17. Requirements Traceability Matrix

| Quyết định nghiệp vụ | Mã `CR-REQ` | Tệp bị ảnh hưởng | Mã `CR-AC` | Bằng chứng kiểm chứng (`HM-CR-001D`) |
|---|---|---|---|---|
| Option B: Tầm nhìn mọi lứa tuổi, giữ tên & slogan | `CR-REQ-01` | `HM-CR-001`, `AGENTS.md`, `README.md`, `problem-statement.md` | `CR-AC-01`, `CR-AC-02` | Đối chiếu phát biểu Vision (VN/EN) & slogan trên `4` tệp |
| Option B: V1 giữ cứng `18+` | `CR-REQ-02` | `HM-CR-001`, `AGENTS.md`, `README.md`, `problem-statement.md`, `target-audience.md` | `CR-AC-02`, `CR-AC-08` | Kiểm tra diff xác nhận `0` global replace & còn nguyên giới hạn `18+` V1 |
| Option B: Giữ `F01–F09`, stack, ngân sách, checkpoint, `ADJ-04` | `CR-REQ-03`, `CR-REQ-12` | `HM-CR-001`, `AGENTS.md`, `README.md`, `project-roadmap.md`, `problem-statement.md` | `CR-AC-03`, `CR-AC-09` | Đối chiếu `F01–F09`, `ADJ-04`, `500.000 VNĐ/tháng`, `12/01/2027` |
| Option B: Giữ V2/V3 cũ + 6 ứng viên V2 chưa duyệt | `CR-REQ-04` | Cả `7` tệp trong phạm vi | `CR-AC-03`, `CR-AC-11` | Kiểm tra 4 mục V2 cũ + V3 cũ + 6 ứng viên `NOT APPROVED FOR DEVELOPMENT` |
| Option B: 6 cổng `AGE-G01..06` + Quy tắc phổ quát (`ADJ-03`) | `CR-REQ-05` | `HM-CR-001`, `AGENTS.md`, `README.md`, `project-roadmap.md`, `problem-statement.md`, `target-audience.md` | `CR-AC-04` | Kiểm tra đủ 6 cổng × 8 thuộc tính & `100%` `NOT EVALUATED / NOT PASSED` |
| Option B: 5 phân khúc tạm thời (`ADJ-02`) & giữ ranh giới lâm sàng | `CR-REQ-06` | `HM-CR-001`, `target-audience.md` | `CR-AC-02`, `CR-AC-11` | Kiểm tra 5 phân khúc & bảo toàn Mục 12 `target-audience.md` |
| Option B: Bảo toàn lịch sử `HM-BA-003` & `D01–D07` (`ADJ-06`) | `CR-REQ-07` | `0` sửa trên `10` tệp lịch sử | `CR-AC-05` | Đối chiếu SHA-256 trước/sau `HM-CR-001C` khớp 100% |
| Option B: `AGENTS.md < 12.000 bytes` (`ADJ-01`) | `CR-REQ-08` | `AGENTS.md` | `CR-AC-06`, `CR-AC-08` | Đo byte size thực tế & diff bảo toàn toàn bộ safeguard |
| Option B: Đúng `7` tệp, nhánh riêng, truy vết & Human Acceptance | `CR-REQ-09..11` | Cả `7` tệp + `trello-management.md` | `CR-AC-07`, `CR-AC-08`, `CR-AC-10` | `git status`, `git diff`, kiểm chứng `HM-CR-001D` & chữ ký PO |

---

## 18. Implementation and Verification Plan

- **Triển khai (`HM-CR-001C` — `Implementation Completed — Verified and Accepted`):** Khởi tạo nhánh `docs/hm-cr-001-all-age-strategy` từ `main` (`ada321e7472ffe69fd9b353077f182a6756576fa`), tạo hồ sơ CR này, cập nhật tuần tự `6` tài liệu hiện có (`AGENTS.md` → `README.md` → `project-roadmap.md` → `trello-management.md` → `problem-statement.md` → `target-audience.md`), chạy tự kiểm tra sơ bộ (Checks A–F) và bàn giao cho `HM-CR-001D`.
- **Kiểm chứng độc lập (`HM-CR-001D` — `Verification Completed — Accepted`, `14/12/2026`):** Đã hoàn tất xác minh độc lập toàn bộ `14` hạng mục: **`D01–D14: 14/14 PASS`**, **`CR-REQ-01..12: 12/12 PASS`**, **`ADJ-01..06: 6/6 PASS`**, **`CR-AC-01..11: 11/11 PASS`**, bảo toàn **`16/16`** tệp lịch sử/governance/guardrails bằng SHA-256 working tree và Git blob, `P0/P1/P2 = 0`, `2` quan sát `P3` (`FND-01`, `FND-02`) được PO chấp thuận. Đã khắc phục triệt để rủi ro dung lượng `AGENTS.md`: từ **`11.894 bytes LF / 12.010 bytes simulated CRLF`** xuống **`11.644 bytes LF / 11.760 bytes simulated CRLF`** (`UTF-8` không BOM, bảo toàn toàn bộ safeguard theo `HM-CR-001D`).

---

## 19. Git, Trello and Rollback Plan

### 19.1. Kế hoạch Git (`ADJ-06`)
- **Nhánh chuyên biệt:** `docs/hm-cr-001-all-age-strategy` (tạo từ `main` @ `ada321e7472ffe69fd9b353077f182a6756576fa`).
- **Bảo toàn nhánh cũ:** Không tự động xóa bất kỳ nhánh cũ nào hiện có (`docs/hm-ba-002-target-audience`, `docs/hm-ba-003-user-research`, `docs/hm-ba-003-user-research-final`, `docs/hm-ba-005-stakeholder-analysis`) và không tự động xóa nhánh sau merge.
- **Tích hợp sau khi `HM-CR-001D` & PO Acceptance hoàn tất:** Commit chuẩn Conventional Commits (`docs(cr): adopt phased all-age product strategy (HM-CR-001)`), mở PR độc lập vào `main` điền đủ 13 mục `.github/pull_request_template.md`, PO review thủ công trước khi merge. Không bịa đặt số PR hay commit hash tương lai.

### 19.2. Kế hoạch đồng bộ Trello *(Đề xuất — không truy cập/sửa bảng trực tiếp trong `HM-CR-001C`)*
- Board hiện có: `https://trello.com/b/WNKOLSLf/healthai` (không tạo thẻ trùng lặp):
  - `HM-CR-001A` — Impact Analysis *(hoàn tất & PO duyệt)*.
  - `HM-CR-001B` — Change Specification *(PO đã duyệt ngày `14/12/2026`)*.
  - `HM-CR-001C` — Controlled Documentation Update *(đề xuất chuyển `Review` sau khi nộp báo cáo triển khai)*.
  - `HM-CR-001D` — Verification & Acceptance *(chỉ kích hoạt sau khi `HM-CR-001C` hoàn tất và có lệnh PO)*.

### 19.3. Kế hoạch Rollback có sự kiểm soát của con người (`ADJ-06`)
- **Trước khi commit:** Chỉ khôi phục từng tệp mục tiêu đã sửa hoặc xóa tệp CR mới sau khi có phê duyệt tường minh của Project Owner (tuyệt đối không tự ý chạy `git restore`/`git clean`/`git reset`).
- **Sau khi đã merge vào `main`:** Xem xét commit merge thực tế trên `main`, đánh giá trước nguy cơ xung đột với các thay đổi phát sinh sau đó, rồi mới cân nhắc chạy `git revert <actual-merge-commit-sha>` sau khi PO phê duyệt. **Không cam kết rollback luôn không phát sinh xung đột.**

---

## 20. Product Owner Decision Register

Phân tách tường minh quyết định lịch sử từ `HM-CR-001A`, quyết định phê duyệt đặc tả `HM-CR-001B` và các ràng buộc tinh chỉnh `ADJ-01..ADJ-06` (`ADJ-05`):

### 20.1. Quyết định lịch sử từ `HM-CR-001A` (Impact Analysis — PO Approved)
- **`PO-DEC-01`:** Giữ nguyên bản `7` tệp Phase 0 Discovery (`D01–D07`) làm hồ sơ lịch sử, không sửa trực tiếp.
- **`PO-DEC-02`:** Áp dụng trình tự Git sạch (hoàn tất `HM-BA-002` và `HM-BA-003` trên `main` trước khi tách nhánh `HM-CR-001` — đã đạt tại `ada321e`).
- **`PO-DEC-03`:** Chốt phạm vi ghi chính xác `7` tệp (`1` CR mới + `6` tài liệu cốt lõi).
- **`PO-DEC-04`:** Giữ phạm vi V1 MVP (`18+`) cho `HM-BA-004` và tách stakeholder tương lai V2 trong `HM-BA-005`.
- **`PO-DEC-05`:** Hoàn tất nghiệm thu độc lập `HM-BA-003` trước khi khởi chạy `HM-CR-001` *(đã hoàn tất ngày `14/12/2026` và merge PR `#5`)*.

### 20.2. Quyết định phê duyệt đặc tả `HM-CR-001B` (`14/12/2026` — PO Approved)
- **`CR-DEC-01` (`APPROVED`, `14/12/2026`):** Phê duyệt phát biểu Tầm nhìn sản phẩm dài hạn mới (VN & EN), bảo toàn tên **HealthMate AI Vietnam** và slogan *“Hiểu cơ thể – Sống khỏe mỗi ngày”*.
- **`CR-DEC-02` (`APPROVED`, `14/12/2026`):** Phê duyệt `6` ứng viên V2 (`V2-AGE-01..06`, `NOT APPROVED FOR DEVELOPMENT`), `5` giai đoạn cuộc đời (tạm thời) và `6` cổng `AGE-G01..AGE-G06` (`NOT EVALUATED / NOT PASSED`).
- **`CR-DEC-03` (`APPROVED`, `14/12/2026`):** Phê duyệt cập nhật cô đọng `AGENTS.md` (`< 12.000 bytes`, `0` safeguard bị gỡ) và phạm vi chính xác `7` tệp.
- **`CR-DEC-04` (`APPROVED`, `14/12/2026`):** Phê duyệt bổ sung `CR-AC-08..CR-AC-11` bên cạnh `CR-AC-01..CR-AC-07`.
- **`CR-DEC-05` (`APPROVED`, `14/12/2026`):** Phê duyệt toàn bộ đặc tả `HM-CR-001B`, cho phép tạo nhánh `docs/hm-cr-001-all-age-strategy` và triển khai `HM-CR-001C`.

### 20.3. Sáu tinh chỉnh bắt buộc được phê duyệt khi triển khai (`14/12/2026` — Approved Constraints)
- **`ADJ-01`:** `AGENTS.md` phải khẳng định đủ cả `6` cổng `AGE-G01..06` + phê duyệt phát hành PO trước mọi mở rộng `< 18` (tắt tính năng lẻ không bỏ qua), giữ `< 12.000 bytes` thực tế và không gỡ safeguard.
- **`ADJ-02`:** Loại bỏ khẳng định nghĩa vụ pháp lý và ngưỡng tuổi chưa xác minh (gồm các cụm khẳng định trách nhiệm pháp lý hoặc ngưỡng tuổi cố định cho người cao tuổi), thay bằng ngôn ngữ đề xuất chính sách / `Pending Legal Review` / `Pending Expert Validation`.
- **`ADJ-03`:** Bổ sung Quy tắc phát hành phổ quát cho `AGE-G01..06` và ghi rõ giới hạn kiểm thử hữu hạn (`0` lỗi quan sát được không đồng nghĩa an toàn tuyệt đối).
- **`ADJ-04`:** Chuẩn xác hóa `F04`: USDA FoodData Central là nguồn tham chiếu, món Việt có thể cần tính theo công thức nguyên liệu/phần ăn được/chế biến/sống-chín, mọi số liệu phải truy vết, không bịa số thiếu (`null`/`unknown`), rà soát quyền sử dụng nguồn khác, mục tiêu `50` NL / `20` món chờ `POC-DATA`.
- **`ADJ-05`:** Chỉ dùng liên kết Markdown tương đối trong repository (không dùng lược đồ liên kết tệp cục bộ tuyệt đối, không đường dẫn cá nhân, hệ điều hành, đồng bộ đám mây, thư mục tạm hay vị trí lưu CSV thô), tách biệt `PO-DEC-01..05` với `CR-DEC-01..05` và phân tách `5` mốc trạng thái.
- **`ADJ-06`:** Kiểm chứng bảo toàn bằng đối chiếu SHA-256 trước/sau, kiểm tra trực tiếp tệp CR mới chưa stage, giữ nguyên các nhánh cũ không tự xóa, và ghi rõ rollback là quy trình do con người kiểm soát không cam kết không xung đột.

### 20.4. Quyết định Final Human Acceptance (`14/12/2026` — `APPROVED`)
- **Product Owner:** Nguyễn Tiến Minh · **Ngày nghiệm thu:** `14/12/2026` · **Quyết định:** **`APPROVED`**.
- **Tuyên bố nghiệm thu nguyên văn của Project Owner:**
  > *"Tôi xác nhận đã kiểm tra và phê duyệt toàn bộ 8 nội dung Product Owner Acceptance Checklist. Chính thức Final Human Acceptance cho HM-CR-001, chấp nhận FND-01 và FND-02. Cho phép cập nhật trạng thái nghiệm thu, commit, push và tạo Pull Request. Không tự động merge."*
- **Phạm vi phê duyệt:** Chấp thuận `HM-CR-001A` (`Approved`), `HM-CR-001B` (`Accepted`), `HM-CR-001C` (`Implementation Completed — Verified and Accepted`), `HM-CR-001D` (`Verification Completed — Accepted`), chấp nhận `FND-01` (pre-existing CRLF trên `5` tệp sửa) và `FND-02` (cập nhật trạng thái nghiệm thu cuối trong hồ sơ CR); cho phép cập nhật trạng thái nghiệm thu, commit, push và tạo Pull Request vào `main` (**không tự động merge**). **Không** cấp phép phát triển V2, mở `< 18` vào V1, xác nhận lâm sàng/pháp lý hay mở cổng `AGE-G01..AGE-G06`.

---

## 21. Implementation Status and Final Acceptance Status

| Mốc vòng đời Change Request | Trạng thái hiện tại | Bằng chứng / Ghi chú |
|---|---|---|
| **1. Impact Analysis (`HM-CR-001A`)** | **`Approved`** | PO duyệt phân tích tác động và `PO-DEC-01..05` |
| **2. Specification (`HM-CR-001B`)** | **`Accepted`** (`14/12/2026`) | PO phê duyệt `CR-DEC-01..05`, `ADJ-01..06`, `CR-REQ-01..12`, `CR-AC-01..11` |
| **3. Implementation (`HM-CR-001C`)** | **`Implementation Completed — Verified and Accepted`** | Hoàn tất đúng phạm vi `7` tệp, đã kiểm chứng độc lập và được PO nghiệm thu ngày `14/12/2026` |
| **4. Formal Verification (`HM-CR-001D`)** | **`Verification Completed — Accepted`** (`14/12/2026`) | `D01–D14: 14/14 PASS`, `CR-REQ: 12/12 PASS`, `ADJ: 6/6 PASS`, `CR-AC: 11/11 PASS`, `16/16` tệp bảo vệ khớp SHA-256, `P0/P1/P2 = 0`, `FND-01` & `FND-02` PO Accepted; `AGENTS.md` khắc phục từ `11.894 B LF / 12.010 B CRLF` xuống `11.644 B LF / 11.760 B CRLF` (bảo toàn mọi safeguard) |
| **5. Final Human Acceptance (`PO`)** | **`APPROVED`** (`14/12/2026`) | PO Nguyễn Tiến Minh ký Final Human Acceptance tường minh (Mục 20.4); chỉ phê duyệt tài liệu và chiến lược phân pha |
| **6. Git Integration (Commit / PR / Merge)** | **`Pending Merge`** | PO ủy quyền commit, push nhánh `docs/hm-cr-001-all-age-strategy` và mở PR vào `main`; **không tự động merge** |
| **7. Trello Synchronization** | **`Pending`** | Chờ PO cập nhật thủ công các thẻ `HM-CR-001A..D` trên board |
| **8. V2 Age Candidates (`V2-AGE-01..06`)** | **`NOT APPROVED FOR DEVELOPMENT`** | Toàn bộ `6/6` ứng viên V2 chưa được phê duyệt phát triển |
| **9. Age Expansion Gates (`AGE-G01..AGE-G06`)** | **`NOT EVALUATED / NOT PASSED`** | Toàn bộ `6/6` cổng chưa đánh giá và chưa vượt qua |

---

## 22. Change History

| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| `1.0` | `14/12/2026` | Khởi tạo hồ sơ Change Request chính thức `HM-CR-001-all-age-strategy.md` trong phạm vi `HM-CR-001C` từ đặc tả `HM-CR-001B` đã được PO phê duyệt ngày `14/12/2026`, tích hợp đầy đủ `CR-DEC-01..05` và `ADJ-01..ADJ-06`. |
| `1.0` *(Final Acceptance)* | `14/12/2026` | Ghi nhận kết quả kiểm chứng độc lập `HM-CR-001D` (`D01–D14: 14/14 PASS`, `CR-REQ: 12/12 PASS`, `ADJ: 6/6 PASS`, `CR-AC: 11/11 PASS`, `16/16` tệp bảo vệ nguyên vẹn, `AGENTS.md` tối ưu xuống `11.644 B LF / 11.760 B CRLF`) và **Final Human Acceptance (`APPROVED`)** của Project Owner Nguyễn Tiến Minh (chấp nhận `FND-01`, `FND-02`, `Git Integration: Pending Merge`, `Trello Synchronization: Pending`). |
