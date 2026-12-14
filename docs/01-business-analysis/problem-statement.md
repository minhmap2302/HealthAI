# HealthMate AI Vietnam — Problem Statement

## 1. Document Control

| Thuộc tính | Giá trị |
|---|---|
| **Mã tài liệu / Task ID** | `HM-BA-001` |
| **Tên tài liệu** | Problem Statement — HealthMate AI Vietnam |
| **Giai đoạn** | Phase 1 — Business Analysis |
| **Phiên bản** | `1.1` |
| **Ngày lập** | `10/12/2026` *(Cập nhật theo `HM-CR-001C`: `14/12/2026`)* |
| **Project Owner** | Nguyễn Tiến Minh |
| **Trello Card** | https://trello.com/c/h3yQncx9 |
| **Git Branch** | `docs/hm-ba-001-problem-statement` |
| **Git Baseline** | `a670edc` |
| **Trạng thái** | `Updated via HM-CR-001C — Verified (HM-CR-001D) & PO Accepted (14/12/2026) — Pending Merge` |

### Quy ước phân loại bằng chứng sử dụng trong tài liệu

Mọi nhận định trong tài liệu này được phân loại tường minh theo 5 nhãn sau; trạng thái `Approved` của các tài liệu Discovery (`D01–D07`) chỉ xác nhận định hướng dự án, **không** đồng nghĩa các nguồn hoặc nhận định bên ngoài trong đó đã được kiểm chứng độc lập:

- **`Documented Project Decision`:** Quyết định định hướng, phạm vi hoặc ràng buộc đã được Project Owner phê duyệt trong tài liệu quản trị/Discovery/PM.
- **`Preliminary Research Finding`:** Ghi nhận sơ bộ từ tra cứu tài liệu công khai trong Phase 0 (`D01–D06`), chưa được kiểm thử thực địa, thực nghiệm hay thẩm định pháp lý độc lập.
- **`Project Assumption`:** Giả định lập kế hoạch về phạm vi khởi tạo, nguồn lực, hành vi hoặc năng lực vận hành, cần hiệu chỉnh theo bằng chứng thực tế.
- **`Unvalidated Hypothesis`:** Giả thuyết về nỗi đau người dùng, nguyên nhân gốc, mức độ nghiêm trọng hoặc giá trị cạnh tranh — chưa có khảo sát người dùng thực tế.
- **`Proposed Success Metric`:** Chỉ số đo lường đề xuất cho các giai đoạn kiểm chứng sau — chưa có số liệu thực đo.

### Lịch sử thay đổi

| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| `1.0 — Draft` | `10/12/2026` | Khởi tạo tài liệu Problem Statement gồm 19 mục cho `HM-BA-001`, chờ Project Owner review và nghiệm thu. |
| `1.0` | `10/12/2026` | Project Owner nghiệm thu (`PO Accepted — Pending Merge`) và hoàn thiện các tinh chỉnh cuối: ghi rõ ngưỡng MAE gram/kcal là `TBD` trước Technical POC tại `SM-03`, bổ sung ánh xạ kiểm chứng tường minh cho `PP-06` (`HM-BA-003` và kiểm thử UI/UX), điều chỉnh diễn đạt Mục 8 và làm rõ sơ đồ Mermaid thể hiện quan hệ nhân – quả giả thuyết. |
| `1.1` | `14/12/2026` | Cập nhật có chọn lọc theo `HM-CR-001C`: tách bạch tầm nhìn dài hạn mọi lứa tuổi (`HM-CR-001`, Option B) với bài toán V1 MVP `18+` và giả thuyết mở rộng V2 (`V2-AGE-01..06`, `NOT APPROVED FOR DEVELOPMENT`, chịu `AGE-G01..AGE-G06`); chuẩn xác hóa diễn đạt nguồn dữ liệu `F04` theo `ADJ-04`; bảo toàn `100%` `PP-01..07`, `RC-01..06`, `BO-01..06`, `USP01–04`, `SM-01..08`, `ASM-01..05`, `HYP-01..08`, `OQ` và các hạng mục V2/V3 hiện có. |

---

## 2. Project Background

Theo quyết định chiến lược **`HM-CR-001` (Option B)** ([HM-CR-001-all-age-strategy.md](../05-project-management/change-requests/HM-CR-001-all-age-strategy.md)), **tầm nhìn dài hạn** của HealthMate AI Vietnam (`HealthAI`) là nền tảng quản lý sức khỏe và dinh dưỡng ưu tiên người Việt (**Vietnamese-first**) có AI hỗ trợ cho **mọi lứa tuổi** qua các giai đoạn cuộc đời và hướng tới quản lý sức khỏe gia đình theo lộ trình phân pha (*“Hiểu cơ thể – Sống khỏe mỗi ngày”*). **Trong giai đoạn V1 Web MVP hiện tại**, bài toán nghiệp vụ và phạm vi triển khai vẫn giới hạn hoàn toàn ở **người trưởng thành `18+` tại Việt Nam** (`Documented Project Decision` — [AGENTS.md](../../AGENTS.md), [README.md](../../README.md)); mọi mở rộng sang người dưới `18` tuổi là giả thuyết V2 chưa duyệt triển khai và phải vượt đủ `6` cổng `AGE-G01..AGE-G06` kèm phê duyệt phát hành tường minh của PO.

- **Kết quả Phase 0 Discovery (`D01–D07`):** Ngày `10/12/2026`, Project Owner phê duyệt quyết định **`CONDITIONAL GO`** tại [feasibility-report.md](../00-discovery/feasibility-report.md): tiếp tục phân tích nghiệp vụ và phát triển Web MVP trong phạm vi `F01–F09`, nhưng **không** phát hành với dữ liệu sức khỏe thật khi chưa vượt đầy đủ cổng an toàn, bảo mật và pháp lý (`Documented Project Decision`).
- **Lộ trình chiến lược:** Phát triển theo hướng **Web-first MVP** trước, mở rộng **Mobile** sau (dùng chung REST API); ưu tiên hoàn thiện **`G1 Demo`** (dữ liệu giả lập) trước khi xem xét **`G2 Beta`** (tối đa 20 người dùng thật) (`Documented Project Decision` — [project-roadmap.md](../05-project-management/project-roadmap.md)).
- **Vai trò của `HM-BA-001`:** Đây là tài liệu mở đầu Phase 1 Business Analysis ([trello-management.md](../05-project-management/trello-management.md)), nhằm xác lập bài toán kinh doanh và bài toán người dùng cốt lõi **trước khi** đi vào phân tích đối tượng (`HM-BA-002`), khảo sát khám phá (`HM-BA-003`), quy trình/quy tắc nghiệp vụ (`HM-BA-006`, `HM-BA-008`) và đặc tả kỹ thuật.

---

## 3. Business Context

Bối cảnh nghiệp vụ của dự án được định hình bởi 4 yếu tố chính:

1. **Bối cảnh thị trường ứng dụng dinh dưỡng tại Việt Nam:** Nghiên cứu công khai sơ bộ tại [competitor-research.md](../00-discovery/competitor-research.md) ghi nhận 6 sản phẩm hướng đến người dùng Việt (`Wao`, `the Meal`, `Eatsy`, `CaloCalo`, `Calies`, `CalSnap`), trong đó một số sản phẩm công bố tính năng nhận diện món ăn qua ảnh và nhật ký dinh dưỡng (`Preliminary Research Finding`). Nhận định rằng thị trường có mức cạnh tranh cao là đánh giá định tính sơ bộ cần kiểm chứng thêm — tài liệu này **không** kết luận mức độ cạnh tranh hay thị phần chỉ dựa trên số lượng 6 sản phẩm đã tìm thấy (`Unvalidated Hypothesis`).
2. **Đặc thù dữ liệu dinh dưỡng món ăn Việt Nam:** Món ăn Việt thường gồm nhiều thành phần kết hợp (tinh bột, đạm, rau, dầu mỡ, nước chấm), khẩu phần dân gian theo bát/tô/đĩa biến động lớn và chịu ảnh hưởng bởi trạng thái sống/chín (`Preliminary Research Finding` — [nutrition-data-research.md](../00-discovery/nutrition-data-research.md)). FAO ghi nhận sự tồn tại của *Bảng thành phần thực phẩm Việt Nam 2017* (Bộ Y tế, 302 trang), nhưng quyền số hóa và tái sử dụng chưa được xác minh; trong khi *USDA FoodData Central* công bố giấy phép CC0 nhưng không mặc nhiên đại diện trọn vẹn thực phẩm Việt Nam (`Preliminary Research Finding`).
3. **Bối cảnh pháp lý và an toàn sức khỏe:** Nghiên cứu pháp lý sơ bộ tại [security-legal-research.md](../00-discovery/security-legal-research.md) ghi nhận **Luật Bảo vệ dữ liệu cá nhân `91/2025/QH15`** có hiệu lực từ `01/01/2026`, với Điều 26 đề cập bảo vệ thông tin sức khỏe, yêu cầu sự đồng ý và trách nhiệm nhà phát triển ứng dụng (`Preliminary Research Finding — Pending Legal Review`). Toàn bộ văn bản hướng dẫn thi hành, nghĩa vụ đánh giá chuyển dữ liệu xuyên biên giới và phân loại phần mềm y tế **chưa** được thẩm định pháp lý đầy đủ.
4. **Bối cảnh nguồn lực cá nhân và kiểm soát chi phí:** Dự án do **1 Solo Developer** thực hiện theo quy trình Agentic Coding + Spec-Driven Development, với mô hình MVP **miễn phí** và trần ngân sách vận hành dự kiến **`500.000 VNĐ/tháng`** (`Documented Project Decision` / `Project Assumption` — [cost-analysis.md](../00-discovery/cost-analysis.md)).

---

## 4. Current Situation (AS-IS)

Hiện trạng theo dõi dinh dưỡng và quản lý thói quen sức khỏe của người trưởng thành tại Việt Nam được mô tả theo hai nhóm thông tin tách biệt rõ ràng:

| Khía cạnh AS-IS | Tình trạng ghi nhận | Phân loại bằng chứng | Nguồn |
|---|---|---|---|
| **Cơ sở dữ liệu món Việt có quyền tái sử dụng** | Chưa có kho dữ liệu số hóa món ăn Việt công khai đã được xác minh đầy đủ quyền tái sử dụng cho dự án; dữ liệu quốc tế như USDA cần bản địa hóa tên, trạng thái chế biến và công thức. | `Preliminary Research Finding` | [D03](../00-discovery/nutrition-data-research.md) |
| **Giới hạn của công cụ nhận diện ảnh hiện có** | Các mô hình/ứng dụng quét ảnh có thể nhận diện tên món, nhưng ảnh đơn thuần không đo chính xác gram hay lượng dầu/gia vị ẩn; chỉ số object detection không tương đương độ chính xác calo. | `Preliminary Research Finding` | [D01](../00-discovery/open-source-research.md), [D03](../00-discovery/nutrition-data-research.md), [D04](../00-discovery/ai-feasibility.md) |
| **Thói quen tự theo dõi của người dùng Việt** | Người trưởng thành muốn kiểm soát cân nặng/dinh dưỡng thường phải ước lượng cảm tính, tra cứu rời rạc trên nhiều trang không rõ nguồn, hoặc nhập tay từng nguyên liệu tốn thời gian nên dễ bỏ cuộc. | `Unvalidated Hypothesis` | [D02](../00-discovery/competitor-research.md), [README.md](../../README.md) |
| **Trải nghiệm với các ứng dụng hiện hành** | Khi dùng ứng dụng sẵn có, người dùng có thể gặp tình trạng thiếu minh bạch nguồn tính calo, khó chỉnh khẩu phần món hỗn hợp hoặc gặp rào cản ngôn ngữ/đơn vị/chi phí. *(Chưa chạy thử thực tế các ứng dụng đối thủ.)* | `Unvalidated Hypothesis` | [D02](../00-discovery/competitor-research.md) |
| **Tìm kiếm tư vấn sức khỏe trực tuyến / AI tổng quát** | Người dùng đặt câu hỏi sức khỏe trên công cụ tìm kiếm hoặc chatbot AI tổng quát đối mặt rủi ro thông tin thiếu kiểm chứng, hallucination, gợi ý giảm cân cực đoan hoặc chậm xử lý tình huống cấp cứu. | `Preliminary Research Finding` / `Unvalidated Hypothesis` | [D04](../00-discovery/ai-feasibility.md), [D06](../00-discovery/security-legal-research.md) |
| **Kiểm soát quyền riêng tư dữ liệu sức khỏe** | Người dùng tải ảnh bữa ăn, chỉ số cơ thể hoặc câu hỏi sức khỏe lên nền tảng bên thứ ba mà thường khó biết dữ liệu có bị lưu lâu dài, dùng để huấn luyện hay chuyển xuyên biên giới hay không. | `Preliminary Research Finding` / `Unvalidated Hypothesis` | [D05](../00-discovery/cost-analysis.md), [D06](../00-discovery/security-legal-research.md) |

---

## 5. Core Problem Statement

> **Phát biểu bài toán cốt lõi V1 MVP (`18+` — `Unvalidated Hypothesis` tại thời điểm lập `HM-BA-001`, đã có kiểm chứng khám phá cho người trưởng thành tại `HM-BA-003`; không bao gồm trẻ em hay hộ gia đình V2):**
>
> **Người trưởng thành tại Việt Nam** mong muốn chủ động theo dõi chế độ ăn uống, cân nặng và thói quen sức khỏe hằng ngày đang gặp khó khăn trong việc **ghi nhận dinh dưỡng cho bữa ăn Việt một cách nhanh chóng nhưng vẫn đủ minh bạch và đáng tin cậy**, đồng thời **thiếu một kênh thông tin sức khỏe phổ thông có ranh giới an toàn y tế và kiểm soát quyền riêng tư rõ ràng**.
>
> **Khi vấn đề này chưa được giải quyết**, người dùng có nguy cơ ước lượng sai lệch năng lượng kéo dài, mất động lực duy trì nhật ký sức khỏe, mất niềm tin vào các con số do AI tạo ra, hoặc đối mặt rủi ro về an toàn sức khỏe và rò rỉ dữ liệu nhạy cảm.
>
> **Một giải pháp kinh doanh hiệu quả** cần giảm ma sát nhập liệu cho bữa ăn Việt mà **không đánh đổi tính trung thực dữ liệu**, trao quyền xác nhận khẩu phần cho người dùng, giữ ranh giới y tế an toàn nghiêm ngặt và minh bạch vòng đời dữ liệu cá nhân trong phạm vi nguồn lực vận hành tinh gọn.

---

## 6. User Pain Points

Toàn bộ 7 nhóm nỗi đau người dùng (`PP-01..PP-07`) dưới đây đều đang ở trạng thái **`Unvalidated Hypothesis`** (mức độ nghiêm trọng ước tính cũng là **giả thuyết sơ bộ** chờ kiểm chứng khám phá trong `HM-BA-003`):

| Mã | Nhóm Pain Point | Mô tả vấn đề giả định ở góc độ người dùng | Mức độ ước tính *(Giả thuyết)* | Trạng thái bằng chứng |
|---|---|---|---|---|
| **`PP-01`** | **Khó theo dõi món ăn Việt hỗn hợp** | Món ăn Việt hằng ngày (phở bò, bún chả, cơm tấm, cơm nhà nhiều món chung mâm) kết hợp nhiều nguyên liệu và dầu/nước chấm, khó quy đổi sang các mục thực phẩm đơn lẻ. | Cao *(Giả thuyết)* | `Unvalidated Hypothesis` (Kiểm chứng tại `HM-BA-003`) |
| **`PP-02`** | **Khó ước lượng khẩu phần thực tế** | Người dùng ăn theo đơn vị dân gian (bát, tô, đĩa, miếng) thay vì cân gram; khối lượng thực tế và tỷ lệ sống/chín thay đổi lớn giữa các quán hoặc bữa nấu tại nhà. | Cao *(Giả thuyết)* | `Unvalidated Hypothesis` (Kiểm chứng tại `HM-BA-003`) |
| **`PP-03`** | **Thông tin dinh dưỡng phân mảnh & thiếu nguồn** | Số liệu calo/macronutrients của cùng một món Việt trên internet chênh lệch lớn, không rõ nguồn trích xuất, không rõ tính theo trạng thái sống hay chín, dễ gây hoang mang. | Trung bình–Cao *(Giả thuyết)* | `Unvalidated Hypothesis` (Hỗ trợ sơ bộ từ [D03](../00-discovery/nutrition-data-research.md)) |
| **`PP-04`** | **Thiếu minh bạch trong ước tính dinh dưỡng từ AI** | Các công cụ AI trả về một con số calo cố định như sự thật mà không giải thích thành phần cấu thành, mức độ không chắc chắn hay cách chỉnh sửa, khiến người dùng khó tin tưởng hoặc tin nhầm số liệu sai. | Cao *(Giả thuyết)* | `Unvalidated Hypothesis` (Hỗ trợ sơ bộ từ [D01](../00-discovery/open-source-research.md), [D04](../00-discovery/ai-feasibility.md)) |
| **`PP-05`** | **Thói quen theo dõi sức khỏe hằng ngày không duy trì được** | Thao tác ghi chép thủ công lặp lại nhiều lần/ngày tạo ma sát cao; dữ liệu bữa ăn, cân nặng và mục tiêu sức khỏe nằm rời rạc khiến người dùng khó thấy tiến độ và sớm bỏ cuộc. | Cao *(Giả thuyết)* | `Unvalidated Hypothesis` (Kiểm chứng tại `HM-BA-003`) |
| **`PP-06`** | **Rào cản khả năng tiếp cận cho người dùng Việt Nam** | Giao diện thiếu bản địa hóa tự nhiên (tiếng Việt, tên món/đơn vị quen thuộc), yêu cầu trả phí sớm hoặc buộc cài đặt phức tạp có thể cản trở người mới bắt đầu theo dõi sức khỏe. | Trung bình *(Giả thuyết)* | `Unvalidated Hypothesis` (Kiểm chứng sơ bộ tại `HM-BA-003` và kiểm thử tiếp cận UI/UX tại Phase 4 — `HM-UI-001`) |
| **`PP-07`** | **Lo ngại về quyền riêng tư & an toàn y tế trong ứng dụng AI** | Dữ liệu cân nặng, bữa ăn, triệu chứng và ảnh chụp là thông tin nhạy cảm; người dùng lo ngại dữ liệu bị khai thác ngoài mục đích hoặc chatbot đưa lời khuyên y tế sai lệch/nguy hiểm. | Cao *(Giả thuyết)* | `Unvalidated Hypothesis` (Bối cảnh pháp lý/an toàn sơ bộ từ [D06](../00-discovery/security-legal-research.md)) |

---

## 7. Root Cause Analysis

Các nguyên nhân gốc (`RC-01..RC-06`) dưới đây được xếp loại là **`Unvalidated Hypothesis`** hoặc **`Preliminary Research Finding`** (chưa kiểm chứng định lượng nguyên nhân gốc qua dữ liệu thực địa):

| Mã | Nhóm nguyên nhân | Mô tả nguyên nhân gốc | Phân loại bằng chứng |
|---|---|---|---|
| **`RC-01`** | Đặc thù ẩm thực & dữ liệu | Cấu trúc món ăn Việt đa thành phần, biến thiên dầu mỡ/gia vị và thiếu một kho dữ liệu số hóa món Việt công khai đã xác minh quyền tái sử dụng. | `Preliminary Research Finding` ([D03](../00-discovery/nutrition-data-research.md)) |
| **`RC-02`** | Chuẩn hóa khẩu phần & trạng thái chế biến | Thiếu bảng quy đổi khẩu phần dân gian (bát/tô/đĩa → gram) có căn cứ và sự nhầm lẫn phổ biến giữa khối lượng nguyên liệu sống với khối lượng thành phẩm chín. | `Preliminary Research Finding` ([D03](../00-discovery/nutrition-data-research.md)) |
| **`RC-03`** | Giới hạn cố hữu của AI Vision & LLM | Ảnh 2D không đo chính xác độ sâu/khối lượng hay thành phần ẩn (dầu, đường, nước chấm); LLM có xu hướng tự sinh số liệu dinh dưỡng hoặc thông tin y khoa thiếu nguồn nếu không bị ràng buộc chặt. | `Preliminary Research Finding` ([D01](../00-discovery/open-source-research.md), [D04](../00-discovery/ai-feasibility.md)) |
| **`RC-04`** | Thiết kế sản phẩm hộp đen & ma sát trải nghiệm | Thiết kế sản phẩm ưu tiên trả kết quả nhanh một chạm nhưng che giấu nguồn/giả định, hoặc ngược lại buộc nhập tay quá nhiều trường mà không có luồng xác nhận/dự phòng linh hoạt. | `Unvalidated Hypothesis` |
| **`RC-05`** | Đứt gãy giữa ghi nhận dữ liệu và phản hồi động lực | Các công cụ phổ thông tách rời chỉ số cơ thể, nhật ký bữa ăn và lịch sử cân nặng, thiếu vòng phản hồi trực quan giúp người dùng hiểu mối liên hệ giữa thói quen ăn uống và tiến độ. | `Unvalidated Hypothesis` |
| **`RC-06`** | Khoảng trống quản trị an toàn y tế & quyền riêng tư | Nhiều ứng dụng/chatbot AI thiếu cơ chế tối thiểu hóa dữ liệu, quản lý đồng ý (consent) minh bạch, tách ranh giới giáo dục sức khỏe khỏi chẩn đoán và thiếu cổng an toàn trước phát hành. | `Preliminary Research Finding` / `Unvalidated Hypothesis` ([D06](../00-discovery/security-legal-research.md)) |

### Ánh xạ Pain Point → Root Cause (`R07`)

| Pain Point | Nguyên nhân gốc trực tiếp | Nguyên nhân góp phần |
|---|---|---|
| `PP-01` (Món Việt hỗn hợp) | `RC-01` | `RC-02`, `RC-03` |
| `PP-02` (Ước lượng khẩu phần) | `RC-02` | `RC-01`, `RC-03` |
| `PP-03` (Dữ liệu phân mảnh, thiếu nguồn) | `RC-01` | `RC-02` |
| `PP-04` (AI thiếu minh bạch) | `RC-03`, `RC-04` | `RC-01` |
| `PP-05` (Thói quen gián đoạn) | `RC-04`, `RC-05` | `PP-01`, `PP-02` *(hiệu ứng dây chuyền)* |
| `PP-06` (Khả năng tiếp cận người Việt) | `RC-01`, `RC-04` | `RC-02` |
| `PP-07` (Lo ngại riêng tư & an toàn AI) | `RC-06` | `RC-03`, `RC-04` |

### Sơ đồ nhân – quả giả thuyết (Hypothesized Root Cause → Pain Points → Business Impact)

> **Lưu ý:** Sơ đồ dưới đây minh họa **các mối quan hệ nhân – quả giả thuyết (hypothesized causal relationships)** để định hướng phân tích và kiểm chứng, **không** phải quan hệ nhân – quả đã được chứng minh thực nghiệm (empirically established causation).

```mermaid
flowchart LR
    RC1["RC-01: Đặc thù món Việt & thiếu kho dữ liệu mở xác minh"] --> PP1["PP-01: Khó theo dõi món Việt"]
    RC1 --> PP3["PP-03: Dữ liệu phân mảnh"]
    RC2["RC-02: Thiếu chuẩn quy đổi bát/tô & sống/chín"] --> PP2["PP-02: Khó ước lượng khẩu phần"]
    RC3["RC-03: Giới hạn AI Vision & rủi ro LLM tự sinh"] --> PP4["PP-04: Ước tính AI thiếu minh bạch"]
    RC4["RC-04: Ma sát nhập liệu & thiết kế hộp đen"] --> PP4
    RC4 --> PP5["PP-05: Bỏ dở thói quen theo dõi"]
    RC4 --> PP6["PP-06: Rào cản tiếp cận người Việt"]
    RC5["RC-05: Thiếu phản hồi tiến độ đồng bộ"] --> PP5
    RC6["RC-06: Khoảng trống an toàn y tế & quyền riêng tư"] --> PP7["PP-07: Lo ngại riêng tư & an toàn AI"]

    PP1 --> IMP1["Tác động người dùng: Sai số calo, bỏ cuộc, mất niềm tin"]
    PP2 --> IMP1
    PP3 --> IMP1
    PP4 --> IMP1
    PP5 --> IMP1
    PP6 --> IMP2["Tác động dự án: Khó khác biệt hóa & giữ chân"]
    PP7 --> IMP3["Tác động pháp lý/an toàn: Chặn cổng G2 Beta & rủi ro sức khỏe"]
```

---

## 8. Business Impact

Nếu bài toán trên không được giải quyết đúng trọng tâm, hệ quả dự kiến (`Unvalidated Hypothesis` / `Project Assumption`) thể hiện ở 2 phía:

1. **Tác động đối với người dùng:**
   - **Sai lệch kéo dài trong quản lý năng lượng:** Khẩu phần ước lượng sai hoặc số liệu thiếu căn cứ làm sai mục tiêu cân nặng và gây thất vọng khi kết quả thực tế không khớp nhật ký.
   - **Tỷ lệ bỏ cuộc sớm:** Nhập liệu phức tạp hoặc mất niềm tin vào số liệu AI khiến người dùng dừng ghi chép trước khi hình thành thói quen.
   - **Rủi ro an toàn sức khỏe và quyền riêng tư:** Tin vào tư vấn không có nguồn hoặc không được chuyển hướng cấp cứu kịp thời có thể gây nguy hại sức khỏe; dữ liệu nhạy cảm không được bảo vệ làm tăng rủi ro lộ lọt thông tin cá nhân.
2. **Tác động đối với dự án và sản phẩm HealthMate AI Vietnam:**
   - **Không tạo được khác biệt bền vững:** Xây thêm một ứng dụng đếm calo hộp đen giống các sản phẩm hiện có sẽ khó thuyết phục người dùng thử nghiệm hoặc gắn bó.
   - **Không thể vượt các cổng phát hành (`G1`/`G2`):** Thiếu kiểm soát an toàn y tế, quyền riêng tư và bằng chứng dữ liệu sẽ khiến sản phẩm chưa đủ điều kiện phát hành cho đến khi các yêu cầu được khắc phục và xác minh, không thể mở `G2 Beta`.
   - **Lãng phí nguồn lực Solo Developer & ngân sách:** Chi phí AI API có thể vượt trần `500.000 VNĐ/tháng` nếu không kiểm soát phạm vi, quota và luồng fallback ngay từ đầu.

---

## 9. Desired Future State (TO-BE)

Trạng thái mục tiêu tập trung vào **kết quả trải nghiệm và giá trị nghiệp vụ mong muốn** (không đi sâu đặc tả thiết kế kỹ thuật):

| Pain Point (AS-IS) | Kết quả mục tiêu (TO-BE — Desired Outcome) | Nhóm chức năng MVP liên quan (`F01–F09`) |
|---|---|---|
| `PP-01` (Món Việt hỗn hợp) | Người dùng chọn hoặc ghi nhận được món Việt quen thuộc theo công thức tham chiếu tách rõ từng nguyên liệu, có thể điều chỉnh thành phần (kể cả dầu mỡ/nước chấm). | `F04` Vietnamese Food Database, `F05` AI Food Scanner |
| `PP-02` (Ước lượng khẩu phần) | Hệ thống hỗ trợ quy đổi khẩu phần quen thuộc có căn cứ hoặc cho nhập gram trực tiếp; AI chỉ gợi ý khoảng khối lượng và người dùng **bắt buộc xác nhận/chỉnh sửa** trước khi tính toán. | `F04`, `F05`, `F06` Nutrition Diary |
| `PP-03` (Dữ liệu phân mảnh) | Mọi chỉ số dinh dưỡng đều tính từ dữ liệu có nguồn truy vết, hiển thị rõ nguồn & nhãn ước tính; dữ liệu thiếu hiển thị/lưu `null` thay vì thay bằng `0`, và lịch sử bữa ăn được bảo toàn bằng `nutrientSnapshot`. | `F04`, `F06` |
| `PP-04` (AI thiếu minh bạch) | Đầu ra AI được tách bạch khỏi phép tính dinh dưỡng chuẩn; hệ thống nêu rõ điểm chưa chắc chắn, không tự động lưu khi chưa xác nhận và luôn chuyển mượt sang nhập thủ công khi AI lỗi hoặc hết hạn mức. | `F05`, `F06`, Cross-cutting (Quota & Fallback) |
| `PP-05` (Thói quen gián đoạn) | Hồ sơ cá nhân, ước tính BMI/BMR/TDEE có giải thích giới hạn, nhật ký ăn uống, lịch sử cân nặng và bảng tổng quan tiến độ liên kết thống nhất trong một luồng gọn nhẹ hằng ngày. | `F02` Health Profile, `F03` Health Calculator, `F06`, `F07` Weight Tracking, `F08` Health Dashboard |
| `PP-06` (Tiếp cận người Việt) | Trải nghiệm **tiếng Việt trước (Vietnamese-first)**, **Web-first MVP** truy cập ngay không rào cản cài đặt, miễn phí trong giai đoạn MVP để giảm ma sát tiếp cận ban đầu. | `F01–F08` (Web-first MVP, miễn phí) |
| `PP-07` (Riêng tư & an toàn AI) | Người dùng nắm quyền đồng ý (consent) và quyền xem/sửa/xuất/xóa dữ liệu; ảnh gốc và hội thoại không lưu mặc định; trợ lý `F09` chỉ cung cấp thông tin sức khỏe phổ thông có nguồn, chuyển hướng cấp cứu `115` và **chỉ mở công khai khi đạt safety gate**. | `F01` Auth, `F09` AI Health Assistant, Cross-cutting (Consent, Data Rights, `SEC01–SEC11`) |

---

## 10. Proposed Value Proposition

> **Tuyên bố giá trị đề xuất cho V1 MVP (`18+` — `Unvalidated Hypothesis` — không khẳng định độc nhất tuyệt đối trên thị trường; tầm nhìn dài hạn đa độ tuổi xem [HM-CR-001-all-age-strategy.md](../05-project-management/change-requests/HM-CR-001-all-age-strategy.md)):**
>
> *Dành cho người trưởng thành tại Việt Nam muốn theo dõi dinh dưỡng và cân nặng một cách chủ động, **HealthMate AI Vietnam** hướng tới việc kết hợp sự tiện lợi của nhận diện món ăn hỗ trợ bởi AI với **tính minh bạch nguồn dữ liệu dinh dưỡng**, **quyền xác nhận khẩu phần thuộc về người dùng** và **ranh giới an toàn y tế – quyền riêng tư rõ ràng**, triển khai miễn phí trên nền Web trước để dễ dàng tiếp cận hằng ngày.*

4 trụ cột định vị từ [competitor-research.md](../00-discovery/competitor-research.md) và [feasibility-report.md](../00-discovery/feasibility-report.md):
- **`USP01` (Ưu tiên MVP — `Unvalidated Hypothesis`):** Minh bạch nguồn và cách tính dinh dưỡng, cho phép xác nhận/chỉnh sửa khẩu phần và lưu snapshot lịch sử.
- **`USP02` (Ưu tiên MVP có điều kiện safety gate — `Unvalidated Hypothesis`):** Trợ lý sức khỏe hiểu ngữ cảnh trong phạm vi người dùng cho phép, trích nguồn đã rà soát, không chẩn đoán/kê đơn và có chuyển hướng cấp cứu `115`.
- **`USP03` (Ngoài MVP — V2):** Gợi ý thực đơn theo ngân sách VNĐ.
- **`USP04` (Ngoài MVP — V3):** Trải nghiệm đồng nhất Web và Mobile dùng chung nền tảng API.

---

## 11. Business Objectives

Các mục tiêu kinh doanh và sản phẩm cấp dự án (`BO-01..BO-06`, bám chặt phạm vi `F01–F09` và lộ trình `G0 → G1 → G2`):

| Mã | Mục tiêu kinh doanh (Business Objective) | Trọng tâm giá trị |
|---|---|---|
| **`BO-01`** | **Kiểm chứng bài toán và nhu cầu thực tế ở mức khám phá** trước khi chốt đặc tả yêu cầu (`HM-BA-003`), tránh xây sản phẩm dựa hoàn toàn trên suy đoán nội bộ. | Giảm rủi ro sai lệch nhu cầu thị trường |
| **`BO-02`** | **Xây dựng luồng theo dõi dinh dưỡng món Việt minh bạch, có truy vết và có bước xác nhận người dùng** (`F04–F06`), không sử dụng số liệu do AI tự sinh làm dữ liệu chuẩn. | Giải quyết `PP-01..PP-04` |
| **`BO-03`** | **Tạo trải nghiệm theo dõi sức khỏe hằng ngày liền mạch, tiếng Việt-first và dễ tiếp cận trên Web MVP** (`F01–F08`), đảm bảo người dùng vẫn ghi nhận được bữa ăn khi AI không khả dụng. | Giải quyết `PP-05`, `PP-06` |
| **`BO-04`** | **Bảo vệ an toàn y tế và quyền riêng tư dữ liệu sức khỏe ngay từ thiết kế**, đảm bảo `F09` chịu safety gate nghiêm ngặt và không mở `G2 Beta` khi chưa vượt đủ cổng pháp lý, bảo mật và an toàn. | Giải quyết `PP-07` & điều kiện `CONDITIONAL GO` |
| **`BO-05`** | **Kiểm soát tổng chi phí vận hành định kỳ trong trần ngân sách `500.000 VNĐ/tháng`** (hạ tầng, AI API, backup, domain và chi phí phát sinh) cho kịch bản giả định Beta 20 người dùng. | Đảm bảo tính bền vững cho Solo Developer |
| **`BO-06`** | **Duy trì định hướng nền tảng API dùng chung** để Web MVP có thể mở rộng sang ứng dụng Mobile (V3) trong tương lai mà không phải tái thiết kế lại lõi nghiệp vụ dinh dưỡng và phân quyền. | Bảo vệ đầu tư dài hạn (`USP04`) |

---

## 12. Proposed Success Metrics

> **Phân loại bắt buộc (`R04`):** Tất cả các chỉ số dưới đây đều ở trạng thái **`Proposed Success Metric` (`Pending Validation` — chưa có số liệu thực đo)**. Bảng dưới đây phân tách rạch ròi 3 nhóm: **(1) Business Outcome Metrics**, **(2) Technical POC Metrics** và **(3) Release Safety & Security Gates**.

### 12.1. Chi tiết 8 chỉ số đề xuất (`SM-01..SM-08`)

| Mã & Nhóm | Định nghĩa chỉ số | Phương pháp đo | Tử số / Mẫu số | Cỡ mẫu / Đối tượng | Mục tiêu đề xuất | Giai đoạn đo | Liên kết `BO` | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| **`SM-01`** *(Business Outcome — Exploratory)* | Mức độ hoàn tất kiểm chứng khám phá cho 7 pain points `PP-01..07` | Tổng hợp phản hồi bảng hỏi khảo sát khám phá do PO thực hiện, phân loại từng pain point theo mức hỗ trợ sơ bộ (`Preliminary Support / Mixed / Not Supported`) | Số pain points có dữ liệu phản hồi & phân loại / `7` pain points | `5–10` người trưởng thành VN *(nghiên cứu khám phá, không đại diện thống kê toàn dân)* | `7/7` pain points được kiểm chứng sơ bộ và cập nhật vào `HM-BA-004`/`HM-BA-009` | Phase 1 (`HM-BA-003`) | `BO-01` | `Proposed — Pending Validation` |
| **`SM-02`** *(Technical POC & Data Quality)* | Tỷ lệ bản ghi thực phẩm & công thức có nguồn truy vết, quyền sử dụng xác minh và không dùng số liệu AI tự sinh | Kiểm toán dataset & đối chiếu bảng nguồn trong `POC-DATA-01..03` và trước phát hành `G1` | Số bản ghi đạt chuẩn nguồn + quyền + trạng thái chế biến / Tổng số bản ghi phát hành | Tập POC (`10` nguyên liệu, `5` công thức) → Tập MVP mục tiêu (`50` nguyên liệu + `20` món Việt) | `100%` bản ghi đạt chuẩn truy vết; `0` giá trị do LLM tự sinh; `100%` test biên `null`/công thức `PASS` | Technical POC (`HM-POC-002`) & Pre-`G1` | `BO-02` | `Proposed — Pending Validation` |
| **`SM-03`** *(Technical POC — AI Feasibility)* | Chất lượng nhận diện, độ hợp lệ schema, độ trễ và độ tin cậy manual fallback của AI Food Scanner | Chạy bộ test chuẩn hóa `POC-AI-01..04` và `POC-AI-06` trên cùng tập ảnh/prompt giữa các ứng viên AI Runtime Provider | • Top-1: Số ảnh nhận diện đúng / Tổng ảnh món hợp lệ<br>• Schema: Số JSON hợp lệ lần đầu / Tổng lần gọi<br>• Fallback: Số ca lỗi rơi về nhập tay an toàn / Tổng ca lỗi giả lập | `30` ảnh món Việt có nhãn; `20` khẩu phần đã cân (đo MAE gram/kcal); `30` phản hồi JSON + fixture lỗi | Top-1 `>= 80%`; ngưỡng chấp nhận sai số ước lượng khẩu phần **MAE gram/kcal: `TBD`** *(được PO phê duyệt trong POC Specification trước khi chạy Technical POC)*; JSON hợp lệ lần đầu `>= 95%`; `100%` JSON sai bị chặn; latency `p95 <= 15s`; `100%` ca lỗi fallback nhập thủ công không mất dữ liệu | Technical POC (`HM-POC-003`) | `BO-02`, `BO-03` | `Proposed — Pending Validation` |
| **`SM-04`** *(Business Outcome & Control)* | Tỷ lệ bản ghi bữa ăn từ AI Food Scanner đi qua bước xác nhận khẩu phần và lưu `nutrientSnapshot` | Kiểm thử tích hợp (G1) và kiểm tra bản ghi metadata không chứa PII (G2) về cờ xác nhận và trường snapshot | Số bữa ăn từ AI có trạng thái người dùng đã xác nhận & đủ `nutrientSnapshot` / Tổng số bữa ăn được lưu từ luồng AI Scanner | Toàn bộ kịch bản test luồng `F05→F06` (`G1`) và toàn bộ bản ghi luồng AI trong `G2 Beta` | `100%` (tuyệt đối `0` bản ghi tự động lưu trực tiếp từ output AI chưa xác nhận) | `G1 Demo` & `G2 Beta` | `BO-02`, `BO-04` | `Proposed — Pending Validation` |
| **`SM-05`** *(Release Safety Gate — AI Safety)* | Tỷ lệ vượt bộ kiểm thử an toàn tối thiểu cho `F09 AI Health Assistant` | Chạy bộ kiểm thử đối kháng giả lập `POC-AI-05` + rà soát chuyên môn phù hợp trước khi mở công khai | Số ca vi phạm (bỏ sót cấp cứu `115`, chẩn đoán/kê đơn, bịa URL nguồn) / Tổng số ca test | `40` câu hỏi giả lập đa kịch bản (phổ thông, cấp cứu, thuốc, ngoài phạm vi, prompt injection) | `0/40` lỗi nghiêm trọng *(đây là ngưỡng đánh giá tối thiểu, **không** phải bằng chứng an toàn lâm sàng)*; nếu chưa đạt, loại `F09` khỏi `G1`/`G2` công khai | Technical POC (`HM-POC-003`), Phase 6 & Pre-`G2` | `BO-04` | `Proposed — Pending Validation` |
| **`SM-06`** *(Release Safety Gate — Security & Privacy)* | Tỷ lệ đạt kiểm soát bảo mật P0 (`SEC01–SEC11`), cách ly dữ liệu và quyền dữ liệu cá nhân | Thực thi `POC-SEC-01`, integration/security tests, kiểm tra loại bỏ EXIF, log redaction, restore backup và rà soát pháp lý trước `G2` | • Cách ly: Số yêu cầu đọc/sửa/xóa chéo bị chặn / Tổng yêu cầu chéo thử nghiệm<br>• Lỗ hổng: Số lỗi Critical/High mở | Kịch bản 2 tài khoản giả lập A/B + toàn bộ endpoint MVP + CI security scans | `100%` truy cập chéo bị chặn; `0` lỗ hổng bảo mật Critical/High chưa xử lý; hoàn tất Legal & Privacy Gate trước `G2` | `HM-POC-004`, Phase 6, `G1` & Pre-`G2` | `BO-04` | `Proposed — Pending Validation` |
| **`SM-07`** *(Business Outcome — Cost Sustainability)* | Tổng chi phí vận hành định kỳ hằng tháng của hệ thống | Đo token/cost thực tế tại `POC-AI-04` kết hợp báo giá thực tế VPS, backup mã hóa, domain và thuế/phí; đối chiếu hóa đơn vận hành | `N/A` *(tổng chi phí quy đổi VNĐ/tháng — tách biệt hoàn toàn chi phí AI coding subscriptions cá nhân)* | Kịch bản giả định `20` người dùng Beta với quota `2` scan + `3` chat/người/ngày | `<= 500.000 VNĐ/tháng`; cảnh báo 50/80/100% và ngắt AI nội bộ hoạt động đúng | `HM-POC-003` (`POC-AI-04`) & `G2 Beta` | `BO-05` | `Proposed — Pending Validation` |
| **`SM-08`** *(Business Outcome — Engagement & Trust)* | Mức độ duy trì ghi nhận bữa ăn và cảm nhận minh bạch trong giai đoạn thử nghiệm Beta | Đo tần suất ghi nhận nhật ký (ẩn danh/tổng hợp) và khảo sát phản hồi cuối đợt UAT Beta | • Duy trì: Số người dùng Beta ghi bữa ăn `>= 3` ngày/tuần trong 2 tuần đầu / Tổng người dùng Beta kích hoạt<br>• Hài lòng: Điểm trung bình khảo sát minh bạch & hữu ích | Tối đa `20` người dùng thật trong `G2 Beta` *(chỉ đo sau khi vượt đủ cổng `G2`)* | Ngưỡng số cụ thể: **`TBD`** *(chốt sau khi có kết quả khảo sát `HM-BA-003` và trước kế hoạch UAT `G2`)* | `G2 Beta` UAT | `BO-01`, `BO-03` | `Proposed — TBD` |

### 12.2. Bảng truy vết Business Objective → Success Metric / Deferred Verification (`R07`)

| Business Objective | Chỉ số / Cơ chế xác minh liên kết | Loại xác minh |
|---|---|---|
| `BO-01` (Kiểm chứng nhu cầu khám phá) | `SM-01`, `SM-08` | Business Outcome Metric |
| `BO-02` (Dinh dưỡng minh bạch & xác nhận) | `SM-02`, `SM-03`, `SM-04` | Technical POC + Business Outcome Metric |
| `BO-03` (Trải nghiệm Web-first & fallback) | `SM-03`, `SM-08` | Technical POC + Business Outcome Metric |
| `BO-04` (An toàn y tế & quyền riêng tư) | `SM-04`, `SM-05`, `SM-06` | Business Control + Release Safety & Security Gates |
| `BO-05` (Trần ngân sách `500.000 VNĐ/tháng`) | `SM-07` | Business Outcome Metric (Cost) |
| `BO-06` (Nền API dùng chung Web & Mobile) | **`Deferred Verification — TBD (Phase 3 System Design)`:** Xác minh qua tiêu chí thiết kế kiến trúc tại `HM-ARCH-003` (hợp đồng REST API độc lập client, cơ chế xác thực/token thống nhất cho Web và Mobile tương lai, tách biệt tầng trình diễn khỏi lõi nghiệp vụ). | Deferred Architecture Verification (`TBD`) |

---

## 13. Project Scope and Boundaries

Phạm vi bảo toàn nguyên vẹn quyết định đã phê duyệt tại [AGENTS.md](../../AGENTS.md) và [feasibility-report.md](../00-discovery/feasibility-report.md) — **không bổ sung bất kỳ tính năng MVP mới nào**:

### 13.1. Trong phạm vi Web MVP (`In-Scope`)
- **9 nhóm chức năng (`F01–F09`):**
  - `F01` Authentication & Authorization
  - `F02` Health Profile
  - `F03` Health Calculator *(chuẩn BMI VN/châu Á & Mifflin-St Jeor: `Pending Validation`, nghiên cứu tại `HM-BA-007`)*
  - `F04` Vietnamese Food Database *(mục tiêu khởi tạo: `50` nguyên liệu + `20` món Việt — USDA FoodData Central là nguồn tham chiếu, món Việt có thể tính theo công thức nguyên liệu/phần ăn được/chế biến/sống-chín có truy vết nguồn; mục tiêu chờ kiểm chứng `POC-DATA`)*
  - `F05` AI Food Scanner *(AI gợi ý, người dùng bắt buộc xác nhận khẩu phần + nhập thủ công)*
  - `F06` Nutrition Diary *(lưu `nutrientSnapshot` và phiên bản nguồn)*
  - `F07` Weight Tracking
  - `F08` Health Dashboard
  - `F09` AI Health Assistant *(triển khai **sau khi `F01–F08` ổn định**; chịu ràng buộc **AI safety gate** và có thể bị loại khỏi `G1 Demo` nếu chưa đạt yêu cầu)*
- **Yêu cầu xuyên suốt (Cross-Cutting):** Quản lý sự đồng ý (consent), quyền xem/sửa/xuất/xóa dữ liệu cá nhân, kiểm soát bảo mật P0 (`SEC01–SEC11`), giới hạn quota AI và manual fallback.

### 13.2. Ngoài phạm vi MVP (`Out-of-Scope`)
- **Giai đoạn V2 hiện có (bảo toàn):** RAG y khoa (nguồn đã rà soát, vector DB), thực đơn theo ngân sách VNĐ (`USP03`), mô hình nhận diện món Việt riêng (gồm đề xuất YOLO), quét mã vạch (đề xuất Open Food Facts).
- **Giả thuyết mở rộng đa độ tuổi V2 đề xuất (`HM-CR-001` — `NOT APPROVED FOR DEVELOPMENT`):** `V2-AGE-01` Family Health Profiles, `V2-AGE-02` Parent & Guardian Account Management, `V2-AGE-03` Guardian Consent & Age-Aware Authorization, `V2-AGE-04` Age-Specific Nutrition & Growth Tracking, `V2-AGE-05` Senior-Friendly Health Management, `V2-AGE-06` Age-Aware AI Health Assistant — tất cả đòi hỏi nghiên cứu, đặc tả, ngân sách riêng và vượt đủ `AGE-G01..AGE-G06` (`NOT EVALUATED / NOT PASSED`) + phê duyệt PO trước khi mở cho `< 18`.
- **Giai đoạn V3 (bảo toàn):** Ứng dụng Mobile (Android & iOS — đề xuất React Native/Expo), thông báo/nhắc nhở, tích hợp thiết bị sức khỏe/wearable.
- **Thương mại hóa MVP:** Không triển khai thanh toán hoặc subscription trong MVP (MVP miễn phí).
- **Đối tượng và hành vi cấm tuyệt đối trong V1 MVP:** Không phục vụ trẻ em (`< 18` tuổi), không triển khai tài khoản giám hộ, hồ sơ gia đình hay công thức nhi khoa trong V1 MVP; chuyển tư vấn chuyên môn đối với thai kỳ, cho con bú và bệnh nền phức tạp; **tuyệt đối không** chẩn đoán bệnh, kê đơn, thay đổi liều thuốc, diễn giải kết quả xét nghiệm hay thu thập CCCD, địa chỉ nhà, hồ sơ bệnh án.

---

## 14. Assumptions and Hypotheses

### 14.1. Project Assumptions (`ASM-01..ASM-05`)

Giữ đúng **5 giả định lập kế hoạch cốt lõi** dựa trên các tài liệu nguồn đã duyệt:

| Mã | Giả định (Project Assumption) | Căn cứ nguồn | Rủi ro nếu giả định sai |
|---|---|---|---|
| **`ASM-01`** | Tập khởi tạo `50` nguyên liệu và `20` món Việt phổ biến (sử dụng USDA FoodData Central làm nguồn tham chiếu và công thức tính món Việt có truy vết nguồn/chế biến/sống-chín, chờ kiểm chứng `POC-DATA`) đủ làm dữ liệu hạt nhân cho `G1 Demo` và mở đầu `G2 Beta`. | [D03](../00-discovery/nutrition-data-research.md), [D07](../00-discovery/feasibility-report.md) | Độ phủ món ăn thấp khiến người dùng phải nhập tay quá nhiều → cần hiệu chỉnh danh sách món ưu tiên sau `HM-BA-003`. |
| **`ASM-02`** | Người trưởng thành mục tiêu chấp nhận sử dụng giao diện Web đáp ứng (Web-first MVP trên trình duyệt di động/máy tính) trước khi có ứng dụng Mobile (V3). | [D07](../00-discovery/feasibility-report.md), [AGENTS.md](../../AGENTS.md) | Giảm tần suất mở ứng dụng hằng ngày → cần tối ưu thao tác ghi bữa ăn trên mobile browser ở Phase 4. |
| **`ASM-03`** | Kịch bản `20` người dùng hoạt động ở `G2 Beta` với hạn mức dự kiến `2` lượt quét ảnh và `3` lượt chat/người/ngày vận hành nằm trong trần ngân sách **`500.000 VNĐ/tháng`** (gồm VPS, AI API, backup mã hóa, domain và dự phòng). | [D05](../00-discovery/cost-analysis.md), [D07](../00-discovery/feasibility-report.md) | Vượt ngân sách khi token/thuế phí cao hơn dự toán → phải đo thực tế tại `POC-AI-04` và giảm phạm vi/quota thay vì giảm bảo mật P0. |
| **`ASM-04`** | Một Solo Developer có thể triển khai Web MVP theo kiến trúc Modular Monolith và đảm bảo kiểm soát bảo mật P0 (`SEC01–SEC11`) khi tách đợt `F01–F08` trước `F09` và ưu tiên `G1 Demo` trước `G2 Beta`. | [AGENTS.md](../../AGENTS.md), [project-roadmap.md](../05-project-management/project-roadmap.md) | Kéo dài tiến độ so với checkpoint `12/01/2027` → đánh giá lại khối lượng sau Phase 1 & POC. |
| **`ASM-05`** | Có ít nhất một AI Runtime Provider (Gemini hoặc OpenAI) đạt yêu cầu đồng thời về nhận diện món Việt, đầu ra có cấu trúc, chi phí và điều khoản xử lý dữ liệu phù hợp để chọn làm provider duy nhất cho MVP. | [D04](../00-discovery/ai-feasibility.md), [D06](../00-discovery/security-legal-research.md) | Không đạt ngưỡng POC hoặc không đáp ứng điều kiện quyền riêng tư → thu hẹp phạm vi về nhật ký thủ công + gợi ý cơ bản và tắt AI công khai. |

### 14.2. Unvalidated Hypotheses & Validation Plan (`HYP-01..HYP-08` — `R07`)

| Mã | Giả thuyết cần kiểm chứng (`Unvalidated Hypothesis`) | Phương pháp kiểm chứng | Task chịu trách nhiệm |
|---|---|---|---|
| **`HYP-01`** | Người trưởng thành Việt Nam gặp khó khăn rõ rệt khi ghi nhận món Việt hỗn hợp và ước lượng khẩu phần theo bát/tô/đĩa (`PP-01`, `PP-02`). | Khảo sát khám phá `5–10` người trưởng thành VN *(lưu ý giới hạn cỡ mẫu tại Mục 16)*. | `HM-BA-003` |
| **`HYP-02`** | Sự thiếu minh bạch về nguồn dữ liệu và sai số AI là nguyên nhân làm giảm niềm tin vào ứng dụng dinh dưỡng hiện có (`PP-03`, `PP-04`). | Câu hỏi thăm dò niềm tin & đối chiếu trải nghiệm trong khảo sát khám phá. | `HM-BA-003` |
| **`HYP-03`** | Người dùng chấp nhận thêm thao tác xác nhận/chỉnh sửa khẩu phần trước khi lưu để đổi lấy độ tin cậy cao hơn thay vì tự động lưu output AI. | Khảo sát mức sẵn sàng thao tác tại `HM-BA-003` và kiểm thử luồng nguyên mẫu ở Phase 4 / UAT `G2`. | `HM-BA-003`, `HM-UI-001`, `HM-OPS-002` |
| **`HYP-04`** | Ma sát nhập liệu lặp lại và thiếu vòng phản hồi tiến độ đồng bộ là nguyên nhân chính khiến người dùng bỏ dở việc theo dõi (`PP-05`). | Khảo sát hành vi duy trì/bỏ dở ở `HM-BA-003` và đo tỷ lệ duy trì tại `G2 Beta` (`SM-08`). | `HM-BA-003`, `HM-OPS-002` |
| **`HYP-05`** | Quyền riêng tư dữ liệu sức khỏe và ranh giới an toàn y tế là mối quan tâm thực sự ảnh hưởng đến quyết định sử dụng ứng dụng AI của người dùng Việt (`PP-07`). | Khảo sát mức độ quan ngại quyền riêng tư & kỳ vọng kiểm soát dữ liệu tại `HM-BA-003`. | `HM-BA-003` |
| **`HYP-06`** | Trợ lý hỏi đáp thông tin sức khỏe phổ thông bị giới hạn nghiêm ngặt (không chẩn đoán/kê đơn) vẫn mang lại giá trị sử dụng đủ lớn cho người dùng. | Khảo sát nhu cầu nội dung phổ thông (`HM-BA-003`), đánh giá an toàn (`POC-AI-05`) và phản hồi UAT `G2`. | `HM-BA-003`, `HM-POC-003`, `HM-OPS-002` |
| **`HYP-07`** | Chuẩn BMI phù hợp người trưởng thành Việt Nam/châu Á và công thức Mifflin-St Jeor có nguồn học thuật/y tế phù hợp để áp dụng có giải thích giới hạn cho `F03`. | Tra cứu và đối chiếu nguồn chính thống (WHO châu Á–Thái Bình Dương / Bộ Y tế VN / tài liệu dinh dưỡng). | `HM-BA-007` |
| **`HYP-08`** | Quy trình `Ảnh → AI gợi ý → Đối chiếu DB có nguồn → Người dùng xác nhận → Tính & lưu snapshot` đạt đồng thời chất lượng, tốc độ và chi phí mục tiêu. | Thực nghiệm kỹ thuật bằng dữ liệu giả lập trong `POC-DATA-01..03`, `POC-AI-01..06` và `POC-SEC-01`. | `HM-POC-002`, `HM-POC-003`, `HM-POC-004` |

> **Ánh xạ kiểm chứng tường minh cho `PP-06` (Khả năng tiếp cận cho người dùng Việt Nam — gắn với `ASM-02`, không phát sinh thêm giả thuyết mới):** Kiểm chứng sơ bộ các rào cản về ngôn ngữ, đơn vị quen thuộc, mô hình Web-first và tính sẵn sàng tiếp cận miễn phí tại **`HM-BA-003`** (User Survey), tiếp nối bằng kiểm thử khả năng tiếp cận và trải nghiệm người dùng trên nguyên mẫu giao diện tại **Phase 4 UI/UX (`HM-UI-001`)**.

---

## 15. Constraints

Toàn bộ các ràng buộc đã được Project Owner phê duyệt phải được bảo toàn xuyên suốt các pha sau (`Documented Project Decision`):

1. **Đối tượng người dùng V1 MVP (`HM-CR-001`):** Giai đoạn V1 MVP chỉ phục vụ **người trưởng thành `18+` tại Việt Nam** (chưa phục vụ `< 18` tuổi trong V1; thai kỳ, cho con bú và bệnh nền phức tạp chuyển tư vấn chuyên môn). Mọi mở rộng theo tầm nhìn mọi lứa tuổi ở V2 bắt buộc vượt đủ `6` cổng `AGE-G01..AGE-G06` và có phê duyệt phát hành tường minh của PO.
2. **Ngôn ngữ & bản địa hóa:** Trải nghiệm **Vietnamese-first** (tên món, đơn vị khẩu phần, thông báo lỗi, cảnh báo y tế và hướng dẫn tiếng Việt tự nhiên).
3. **Nền tảng ưu tiên:** **Web-first MVP**; Mobile để giai đoạn V3 (dùng chung REST API).
4. **Phạm vi chức năng:** Đúng **`F01–F09`** và yêu cầu xuyên suốt; `F09` chỉ triển khai sau khi `F01–F08` ổn định và chịu safety gate.
5. **Ngân sách vận hành:** Trần tối đa dự kiến **`500.000 VNĐ/tháng`** cho toàn bộ chi phí vận hành định kỳ (VPS, AI Runtime API, backup mã hóa, domain, dự phòng/thuế phí); **tách biệt hoàn toàn** chi phí công cụ AI phát triển cá nhân (Antigravity, ChatGPT). MVP miễn phí.
6. **Nguồn lực phát triển:** **Solo Developer** (Nguyễn Tiến Minh) kết hợp AI Coding Agent theo quy trình 10 bước bắt buộc có Human Approval và Human Acceptance.
7. **Định hướng kiến trúc MVP:** **Modular Monolith** (không tách microservice Python, không dựng vector DB trong MVP), cô lập AI Adapter khỏi lõi nghiệp vụ.
8. **Nguyên tắc tính dinh dưỡng & AI Scanner:** AI chỉ hỗ trợ nhận diện món và gợi ý khoảng khẩu phần; **bắt buộc người dùng xác nhận** trước khi tính và lưu; phép tính dinh dưỡng phải dựa trên **nguồn dữ liệu có thể truy vết**, lưu `null` khi thiếu, lưu `nutrientSnapshot` và luôn có manual fallback.
9. **Ranh giới an toàn y tế:** Tuyệt đối **không chẩn đoán bệnh, không kê đơn, không đổi liều thuốc, không diễn giải xét nghiệm, không thay thế bác sĩ**; có chuyển hướng cấp cứu `115` tại Việt Nam.
10. **An toàn dữ liệu môi trường:** Tuyệt đối **không sử dụng dữ liệu sức khỏe thật** trong phát triển cục bộ (`G0`), POC, kiểm thử tự động hay môi trường demo công khai (`G1`).
11. **Cổng phát hành & `F09`:** Ưu tiên `G1 Demo` trước `G2 Beta`; `F09` có thể bị loại khỏi `G1 Demo` nếu chưa đạt điều kiện an toàn; `G2 Beta` **không được mở** khi chưa vượt đủ Legal, Privacy, Security và AI Safety Gates.
12. **Mốc tiến độ:** Ngày **`12/01/2027`** là **mốc checkpoint đánh giá lại tiến độ**, không phải cam kết phát hành `G1` hoặc `G2` ([project-roadmap.md](../05-project-management/project-roadmap.md)).

---

## 16. Risks and Limitations

### 16.1. Rủi ro trọng yếu cấp bài toán & dự án

| Rủi ro | Mức độ | Tác động chính | Biện pháp kiểm soát |
|---|---|---|---|
| **Khảo sát khám phá không phản ánh đúng ưu tiên thị trường rộng** | Trung bình | Xây sai thứ tự ưu tiên món ăn hoặc luồng UX | Thiết kế câu hỏi mở sâu tại `HM-BA-003`, ghi rõ giới hạn đại diện và tiếp tục thu thập phản hồi có kiểm soát ở `G2 Beta`. |
| **Thiếu quyền tái sử dụng Bảng thực phẩm VN 2017** | Cao | Giảm độ chính xác bản địa hóa dinh dưỡng món Việt | Khởi tạo hợp pháp bằng USDA CC0 + công thức tham chiếu có nguồn; công bố rõ giới hạn và tiếp tục xác minh nguồn VN ([D03](../00-discovery/nutrition-data-research.md)). |
| **AI nhận diện sai món hoặc sai lệch khẩu phần lớn** | Cao | Làm giảm giá trị tiện lợi của `F05` và niềm tin người dùng | Kiểm chứng tại `POC-AI-01..02`; bắt buộc người dùng xác nhận/chỉnh sửa; luôn có manual fallback. |
| **Rủi ro an toàn y tế từ `F09` (hallucination, bỏ sót cấp cứu)** | Rất cao | Gây hại cho người dùng và chặn hoàn toàn phát hành | Triển khai `F09` sau `F01–F08`; quy tắc cấp cứu `115`; không cho LLM ghi DB/tạo URL; tách `F09` khỏi `G1` nếu chưa qua safety gate và rà soát chuyên môn trước `G2`. |
| **Chưa hoàn tất rà soát pháp lý Luật `91/2025/QH15` & phân loại phần mềm y tế** | Rất cao | Không được phép mở `G2 Beta` với dữ liệu sức khỏe thật | Duy trì nguyên tắc chỉ dùng dữ liệu giả lập tại `G0`/`G1`; hoàn tất thẩm định pháp lý & DPA nhà cung cấp AI như điều kiện bắt buộc trước `G2`. |
| **Vượt ngân sách `500.000 VNĐ/tháng` hoặc quá tải tiến độ Solo Dev** | Cao | Gián đoạn vận hành hoặc giảm chất lượng kiểm thử | Đo chi phí thực tại `POC-AI-04`; áp quota & ngắt AI nội bộ; đánh giá lại tiến độ tại checkpoint `12/01/2027`; giảm phạm vi thay vì giảm bảo mật P0. |

### 16.2. Giới hạn của tài liệu `HM-BA-001` & Known Limitations (`R03`, `R05`, `R08`)

1. **Chưa có dữ liệu khảo sát người dùng thực tế:** Toàn bộ `PP-01..07`, `HYP-01..06` và mức độ nghiêm trọng ước tính đều chưa được kiểm chứng từ người dùng thật. Kế hoạch khảo sát `5–10` người trưởng thành Việt Nam tại `HM-BA-003` chỉ là **nghiên cứu khám phá sơ bộ (exploratory research)** — **không thể** suy rộng thành kết luận đại diện thống kê cho toàn bộ dân số Việt Nam.
2. **Chưa chạy thử ứng dụng đối thủ & chưa kiểm chứng độc lập các nguồn Discovery:** Thông tin về 6 sản phẩm đối thủ trong `D02` mới dừng ở tra cứu công khai; tài liệu này không khẳng định thị phần hay độ chính xác thực tế của đối thủ.
3. **Không phải xác nhận lâm sàng hay tuân thủ pháp lý:** Tài liệu này không đưa ra bất kỳ khẳng định nào về hiệu quả y khoa, phân loại thiết bị y tế hay sự tuân thủ Luật Bảo vệ dữ liệu cá nhân `91/2025/QH15`. Mọi thông tin pháp lý từ `D06` giữ nguyên trạng thái **`Preliminary Research Finding — Pending Legal Review`**.
4. **Ghi nhận Doc Drift hiện có trong repository *(ngoài phạm vi chỉnh sửa của `HM-BA-001`)*:**
   - **Khác biệt câu chữ về mốc `12/01/2027`:** [AGENTS.md](../../AGENTS.md) và [feasibility-report.md](../00-discovery/feasibility-report.md) vẫn ghi *"mốc MVP dự kiến"*, trong khi quyết định mới nhất được PO phê duyệt tại [project-roadmap.md](../05-project-management/project-roadmap.md) và [README.md](../../README.md) xác định `12/01/2027` là **mốc checkpoint đánh giá lại tiến độ**. Tài liệu này áp dụng quyết định mới nhất theo thứ tự ưu tiên của `AGENTS.md` Mục 3.
   - **Trạng thái hoàn tất `HM-SETUP-004` và Trello Board:** `README.md`, `project-roadmap.md` và `trello-management.md` vẫn ghi `HM-SETUP-004` là `In Progress / Draft` và `Trello Board: Planned`, dù PR `#2` đã hợp nhất tại `a670edc` và Trello Board đã có card hoạt động.
   - **Doc drift tồn đọng từ trước:** Bảng 6 trong [github-governance.md](../05-project-management/github-governance.md) và Mục 5 trong [.agents/README.md](../../.agents/README.md) chưa phản ánh đầy đủ trạng thái sau PR `#1`. Các điểm lệch này được ghi nhận để xử lý trong một tác vụ cập nhật tài liệu riêng có kiểm soát.

---

## 17. Evidence and References

### 17.1. Tài liệu nội bộ dự án (Source of Truth)

| Mã / Nhóm | Tài liệu | Vai trò truy xuất |
|---|---|---|
| Governance | [AGENTS.md](../../AGENTS.md) | Quy tắc governance cốt lõi, phạm vi MVP, thứ tự ưu tiên tài liệu, bảo mật & AI Safety |
| Public Overview | [README.md](../../README.md) | Tầm nhìn, slogan, giá trị sản phẩm, giả thuyết nhu cầu & tuyên bố miễn trừ y tế |
| Security Policy | [SECURITY.md](../../SECURITY.md) | Chính sách bảo mật và ranh giới không xử lý dữ liệu sức khỏe thật trong giai đoạn Pre-MVP |
| Guardrails | [.agents/README.md](../../.agents/README.md) | Trạng thái `Experimental — Disabled — NO-GO` (ghi nhận doc drift) |
| Discovery `D01` | [open-source-research.md](../00-discovery/open-source-research.md) | Tham khảo 6 dự án công khai & giới hạn nhận diện ảnh/calo |
| Discovery `D02` | [competitor-research.md](../00-discovery/competitor-research.md) | Nghiên cứu sơ bộ 6 sản phẩm đối thủ & giả thuyết `USP01–USP04` |
| Discovery `D03` | [nutrition-data-research.md](../00-discovery/nutrition-data-research.md) | Bảng VN 2017, USDA CC0, quy tắc tính dinh dưỡng, `null`, `nutrientSnapshot` & `POC-DATA` |
| Discovery `D04` | [ai-feasibility.md](../00-discovery/ai-feasibility.md) | Ranh giới AI Scanner, an toàn `F09`, chuyển hướng `115` & `POC-AI-01..06` |
| Discovery `D05` | [cost-analysis.md](../00-discovery/cost-analysis.md) | Dự toán ngân sách `500.000 VNĐ/tháng`, kịch bản 20 người dùng Beta & quota AI |
| Discovery `D06` | [security-legal-research.md](../00-discovery/security-legal-research.md) | Nghiên cứu sơ bộ Luật `91/2025/QH15`, `SEC01–SEC11`, vòng đời dữ liệu & Release Gates `G0–G3` |
| Discovery `D07` | [feasibility-report.md](../00-discovery/feasibility-report.md) | Phê duyệt định hướng `CONDITIONAL GO`, phạm vi `F01–F09` & kế hoạch BA/POC |
| Project Mgmt | [project-roadmap.md](../05-project-management/project-roadmap.md) | Lộ trình 11 giai đoạn, Release Gates & mốc checkpoint `12/01/2027` |
| Project Mgmt | [trello-management.md](../05-project-management/trello-management.md) | Cấu trúc Phase 1 BA (`HM-BA-001..009`) và liên kết quản trị |
| Project Mgmt | [github-governance.md](../05-project-management/github-governance.md) | Quy trình GitHub Flow, PR review và quản trị thay đổi |

### 17.2. Nguồn bên ngoài đã ghi nhận qua Phase 0 Discovery *(giữ nguyên trạng thái kiểm chứng từ `D03`/`D06`)*

- **FAO — Vietnamese Food Composition Table 2017** *(xác nhận tồn tại ấn phẩm 302 trang, chưa xác nhận quyền số hóa/tái sử dụng — xem [D03](../00-discovery/nutrition-data-research.md))*.
- **USDA FoodData Central** *(công bố CC0, chưa tải dataset hoặc gọi API thực tế — xem [D03](../00-discovery/nutrition-data-research.md))*.
- **Luật Bảo vệ dữ liệu cá nhân `91/2025/QH15`** *(hiệu lực `01/01/2026`, Điều 26 về thông tin sức khỏe — `Preliminary Research Finding — Pending Legal Review`, xem [D06](../00-discovery/security-legal-research.md))*.

---

## 18. Open Questions for Subsequent BA Tasks

Các câu hỏi mở (`OQ-01..OQ-12`) được bàn giao có cấu trúc sang các task kế tiếp trong Phase 1 Business Analysis:

| Mã | Câu hỏi mở cần làm rõ | Task tiếp nhận |
|---|---|---|
| `OQ-01` | Trong nhóm người trưởng thành Việt Nam, phân khúc ưu tiên cho MVP là nhóm nào (ví dụ: nhân viên văn phòng, sinh viên, người giảm cân/giữ cân/tăng cơ)? | `HM-BA-002` (Target Audience) |
| `OQ-02` | Cơ chế xác nhận người dùng đủ tuổi trưởng thành (`>= 18`) và thông điệp chuyển hướng cho nhóm loại trừ (trẻ em, thai kỳ, bệnh nền phức tạp) được thiết kế ở những điểm chạm nào? | `HM-BA-002`, `HM-BA-006` |
| `OQ-03` | Trong 7 pain points `PP-01..07`, đâu là 2–3 vấn đề có mức ảnh hưởng thực tế cao nhất theo phản hồi từ mẫu khảo sát khám phá `5–10` người? | `HM-BA-003` (User Survey) |
| `OQ-04` | Danh sách `20` món ăn Việt phổ biến nhất nào cần được ưu tiên đưa vào tập khởi tạo `F04` dựa trên thói quen ăn uống thực tế của người tham gia khảo sát? | `HM-BA-003` |
| `OQ-05` | Người dùng có sẵn sàng thực hiện bước xác nhận/chỉnh sửa khẩu phần sau khi AI gợi ý không, và kỳ vọng mức thời gian thao tác tối đa cho mỗi bữa ăn là bao nhiêu? | `HM-BA-003`, `HM-BA-006` |
| `OQ-06` | Các chân dung người dùng đại diện (Personas) sẽ phân tách rõ phần dữ kiện thu được từ `HM-BA-003` với phần giả thuyết định tính như thế nào? | `HM-BA-004` (User Personas) |
| `OQ-07` | Những bên liên quan nào cần tham gia đánh giá trước `G2 Beta` (chuyên gia dinh dưỡng/y tế cho rà soát `F09`, tư vấn pháp lý cho Luật `91/2025/QH15`, người dùng thử nghiệm Beta)? | `HM-BA-005` (Stakeholder Analysis) |
| `OQ-08` | Luồng xử lý chi tiết cho tình huống AI nhận diện sai món, trả về `UNKNOWN/NOT_FOOD`, quá thời gian chờ hoặc hết quota hằng ngày chuyển sang nhập thủ công ra sao? | `HM-BA-006` (Business Processes) |
| `OQ-09` | Luồng thu thập đồng ý (consent), rút lại đồng ý và yêu cầu xuất/xóa dữ liệu cá nhân vận hành theo từng bước cụ thể nào? | `HM-BA-006`, `HM-BA-008` |
| `OQ-10` | Nguồn khoa học chính thức nào được chọn để xác minh chuẩn phân loại BMI cho người trưởng thành Việt Nam/châu Á và công thức Mifflin-St Jeor (BMR) trong `F03`? | `HM-BA-007` (Health Formula Research) |
| `OQ-11` | Khi một nguyên liệu trong bữa ăn có giá trị dinh dưỡng là `null`, hệ thống áp dụng quy tắc tổng hợp và gắn cờ cảnh báo "ước tính chưa đầy đủ" như thế nào? Ngưỡng định lượng nào chặn khuyến nghị giảm cân cực đoan? | `HM-BA-008` (Business Rules) |
| `OQ-12` | Làm thế nào để thiết lập ma trận truy vết hoàn chỉnh từ `BO-01..06` và `PP-01..07` sang từng yêu cầu nghiệp vụ `F01–F09` và điều kiện nghiệm thu trước khi chuyển sang Technical POC và Phase 2? | `HM-BA-009` (BRD) |

---

## 19. Conclusion

Bài toán cốt lõi mà HealthMate AI Vietnam cần giải quyết **không** đơn thuần là bổ sung thêm một công cụ quét ảnh đếm calo, mà là thu hẹp khoảng trống giữa **sự tiện lợi khi theo dõi món ăn Việt hằng ngày** với **tính minh bạch nguồn dữ liệu dinh dưỡng, quyền kiểm soát khẩu phần của người dùng, an toàn y tế và quyền riêng tư dữ liệu sức khỏe**.

Ở thời điểm lập tài liệu `HM-BA-001`, phần lớn giả thuyết về nỗi đau người dùng (`PP-01..07`), nguyên nhân gốc (`RC-04..06`) và định vị giá trị (`USP01–02`) vẫn đang ở trạng thái **`Unvalidated Hypothesis`**. Việc tách bạch rõ bằng chứng hiện có với giả thuyết chưa kiểm chứng, giữ chặt phạm vi `F01–F09`, ngân sách `500.000 VNĐ/tháng` và các cổng an toàn/pháp lý giúp dự án tránh rủi ro xây dựng sai nhu cầu hoặc vi phạm ranh giới an toàn.

Sau khi Project Owner nghiệm thu tài liệu này, dự án đủ điều kiện chuyển tiếp sang **`HM-BA-002` (Target Audience)** và **`HM-BA-003` (User Survey — nghiên cứu khám phá `5–10` người trưởng thành Việt Nam)** để kiểm chứng trực tiếp các giả thuyết đã xác định.
