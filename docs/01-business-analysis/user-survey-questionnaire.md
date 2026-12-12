# HealthMate AI Vietnam — User Survey Questionnaire

## 1. Document Control

| Thuộc tính | Giá trị |
|---|---|
| **Mã tài liệu / Task ID** | `HM-BA-003` |
| **Tên tài liệu** | User Survey Questionnaire — HealthMate AI Vietnam |
| **Giai đoạn** | Phase 1 — Business Analysis · Stage 1: `Survey Preparation` |
| **Phiên bản** | `1.0` |
| **Ngày lập** | `11/12/2026` |
| **Project Owner** | Nguyễn Tiến Minh |
| **Git Branch** | `docs/hm-ba-003-user-research` |
| **Git Baseline** | `60f672a` |
| **Tài liệu đi kèm** | [user-research-plan.md](./user-research-plan.md) |
| **Công cụ dự kiến** | Google Forms *(chưa tạo trong Stage 1 — PO dựng sau khi nghiệm thu)* |
| **Trạng thái** | `PO Accepted — Stage 1, Pending Pilot` |

### 1.1. Thống kê cấu trúc và số trường thực tế của bảng hỏi (`R02`)

Bảng dưới đây ghi nhận chính xác quy mô thực tế của bảng hỏi khi chuyển lên Google Forms *(không tính tiêu đề phần hay đoạn mô tả tĩnh)*:

| Chỉ số cấu trúc bảng hỏi | Giá trị chính xác | Ghi chú |
|---|---|---|
| **Số nhóm câu hỏi chính** | **`15`** | `SQ-01` đến `SQ-15` chia theo 5 phần A–E |
| **Tổng số trường câu hỏi thực tế trên Google Forms** | **`22`** | `GF-01` đến `GF-22` *(đã tách riêng quota ảnh, lỗi AI và quota chat theo `R05`; đã loại bỏ ô mở phụ trùng lặp tại `SQ-12` để tối ưu độ dài theo `R02`)* |
| **Số hàng trong lưới (Grid rows)** | **`7`** | `7` hàng độc lập đo riêng `PP-01..PP-07` tại `GF-08` (`SQ-06`) |
| **Tổng số mục tương tác *(tính riêng 7 hàng lưới)*** | **`28`** | `21` trường đơn + `7` hàng lưới |
| **Số trường bắt buộc** | **`17`** | `GF-01`, `GF-02`, `GF-04`, `GF-06`, `GF-07`, `GF-08` *(7 hàng)*, `GF-09..GF-19` |
| **Số trường tùy chọn** | **`5`** | `GF-03` (`SQ-02b`), `GF-05` (`SQ-03b`), `GF-20` (`SQ-13c`), `GF-21` (`SQ-14`), `GF-22` (`SQ-15`) |
| **Số lựa chọn tối đa trên 1 trường** | **`7`** | Tại `GF-07` (`SQ-05` — 7 checkbox), `GF-08` (`SQ-06` — 7 cột/hàng lưới) và `GF-15` (`SQ-11` — 7 checkbox) |
| **Thời gian trả lời mục tiêu** | **`3–5 phút` *(Mục tiêu dự kiến — chưa kiểm chứng)*** | Phải đo thời gian thực tế trong bước **pilot `1–2` người trưởng thành** trước khi phát hành chính thức (`R02`) |

### 1.2. Hướng dẫn cấu trúc Section trên Google Forms

- **Section 1 (Trang mở đầu & Điều kiện):** Lời mở đầu trung lập + `GF-01` (`SQ-01`). Rẽ nhánh `Go to section based on answer`: chọn đáp án đồng ý & đủ điều kiện → đi tiếp **Section 2**; chọn đáp án từ chối / không đủ điều kiện → **`Submit form`** (kết thúc ngay, không hiện các phần sau).
- **Section 2 (Bối cảnh & Hành vi hiện tại):** `GF-02` (`SQ-02a`), `GF-03` (`SQ-02b`), `GF-04` (`SQ-03a`), `GF-05` (`SQ-03b`), `GF-06` (`SQ-04`), `GF-07` (`SQ-05`).
- **Section 3 (Đánh giá các khó khăn hiện tại):** `GF-08` (`SQ-06`), `GF-09` (`SQ-07`), `GF-10` (`SQ-08`).
- **Section 4 (Phản hồi về một số khái niệm công cụ theo dõi dinh dưỡng):** Đoạn giới thiệu ngắn trung lập + `GF-11` (`SQ-09`) đến `GF-20` (`SQ-13c`).
- **Section 5 (Phản hồi mở tùy chọn):** `GF-21` (`SQ-14`), `GF-22` (`SQ-15`).

### 1.3. Lịch sử thay đổi

| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| `1.0 — Draft` | `11/12/2026` | Khởi tạo bản thảo hoàn chỉnh `user-survey-questionnaire.md` gồm 6 mục cho `HM-BA-003` Stage 1 (`Survey Preparation`), tích hợp đầy đủ `R01–R07` và `AC-S1-01..AC-S1-06`. |
| `1.0` | `11/12/2026` | Project Owner nghiệm thu Stage 1 (`PO Accepted — Stage 1, Pending Pilot`): chấp thuận bộ `15` nhóm câu hỏi (`SQ-01..SQ-15`), `22` trường Google Forms (`GF-01..GF-22`), `7` hàng pain point độc lập (`PP-01..PP-07`), chạy pilot `1–2` người trưởng thành trước phát hành chính thức và giữ thời gian `3–5 phút` là mục tiêu chưa kiểm chứng; giữ nguyên toàn bộ nội dung câu hỏi, ID, ma trận truy vết và phạm vi MVP. |

---

## 2. Respondent Introduction & Consent Script

### 2.1. Tiêu đề & Lời mở đầu hiển thị trên Google Forms *(Trung lập, không quảng cáo, không tiết lộ sớm tính năng — `R04`, `R06`)*

> **Tiêu đề biểu mẫu:** Khảo sát khám phá về thói quen ăn uống và cách theo dõi dinh dưỡng của người trưởng thành tại Việt Nam
>
> **Lời mở đầu:**
> Xin chào bạn,
>
> Khảo sát này nhằm tìm hiểu thói quen ăn uống hằng ngày và những thuận lợi hoặc khó khăn (nếu có) khi người trưởng thành tại Việt Nam theo dõi dinh dưỡng và cân nặng. Nội dung khảo sát chỉ phục vụ mục đích nghiên cứu khám phá cho một dự án cá nhân, **không** phục vụ chẩn đoán y khoa hay tư vấn điều trị.
>
> - **Thời gian dự kiến:** khoảng 3–5 phút.
> - **Tính tự nguyện:** Bạn tham gia hoàn toàn tự nguyện và có thể dừng lại bất cứ lúc nào trước khi gửi.
> - **Bảo vệ thông tin cá nhân:** Khảo sát **không chủ động thu thập** họ tên, địa chỉ email, số điện thoại, địa chỉ, ngày sinh chính xác, cân nặng/chiều cao thật, tình trạng bệnh lý, thuốc đang dùng hay ảnh cá nhân. *(Lưu ý: nền tảng biểu mẫu trực tuyến vẫn có thể ghi nhận dấu thời gian gửi ở mức kỹ thuật của hệ thống; vui lòng không tự nhập thông tin nhận dạng hoặc thông tin bệnh án vào các ô văn bản mở.)*
> - **Đánh giá trung thực:** Không có câu trả lời đúng hay sai. Các phản hồi rằng bạn không quan tâm, chưa từng thử hoặc không có nhu cầu sử dụng đều hữu ích như nhau.

### 2.2. Điều kiện tham gia & Đồng ý (`SQ-01`)

#### `SQ-01` · `[GF-01]` · Bắt buộc · `Multiple choice (1 lựa chọn)` · *Có rẽ nhánh*

**Câu hỏi:**
> Bạn có xác nhận rằng mình đang sinh sống tại Việt Nam, từ đủ 18 tuổi trở lên, đã đọc thông tin khảo sát ở trên và tự nguyện đồng ý tham gia không?

**Lựa chọn (2):**
1. `Tôi xác nhận từ đủ 18 tuổi, đang sinh sống tại Việt Nam và tự nguyện đồng ý tham gia` → **Đi tiếp Section 2**
2. `Tôi không đồng ý tham gia, hoặc tôi dưới 18 tuổi, hoặc tôi không đang sinh sống tại Việt Nam` → **Kết thúc khảo sát (`Submit form`)** *(không tiếp tục câu hỏi và không tính vào mẫu hợp lệ — `R04`, `R06`)*

---

## 3. Full Questionnaire (`SQ-01..SQ-15` · `GF-01..GF-22`)

*(Lưu ý: `SQ-01` / `GF-01` được trình bày đầy đủ ở Mục 2.2. Phần dưới đây tiếp tục từ `SQ-02` đến `SQ-15`.)*

### Phần A (tiếp) — Bối cảnh sinh hoạt *(Chống đếm trùng `R01` & bổ sung lựa chọn ngoài văn phòng/sinh viên `R04`)*

#### `SQ-02` · Bối cảnh sinh hoạt chính & Đặc điểm bổ trợ

- **`GF-02` (`SQ-02a`) · Bắt buộc · `Multiple choice (1 lựa chọn)` — Nhãn phân khúc chính:**
  > Bối cảnh sinh hoạt chính nào dưới đây mô tả gần nhất công việc/hoạt động hằng ngày hiện tại của bạn?
  1. Nhân viên văn phòng / người đi làm hành chính *(ánh xạ `SEG-01`)*
  2. Sinh viên đại học / cao đẳng từ 18 tuổi trở lên *(ánh xạ `SEG-02`)*
  3. Người làm việc tự do / kinh doanh cá nhân / làm việc linh hoạt *(người trưởng thành bối cảnh khác)*
  4. Người làm công việc khác (lao động kỹ thuật, dịch vụ, nội trợ, v.v.) *(người trưởng thành bối cảnh khác)*
  5. Không muốn trả lời

- **`GF-03` (`SQ-02b`) · Tùy chọn · `Checkboxes (nhiều lựa chọn)` — Đặc điểm phụ:**
  > Ngoài bối cảnh chính ở trên, những đặc điểm nào sau đây cũng mô tả đúng về bạn hiện nay? *(Có thể chọn nhiều hoặc bỏ qua. Nếu chọn "Không có mục nào phù hợp", vui lòng không tích thêm các mục khác.)*
  1. Thường xuyên tập luyện thể thao phong trào (gym, chạy bộ, cầu lông, v.v.) *(đặc điểm phụ `SEG-03`)*
  2. Quan tâm đến việc ăn uống cân bằng hoặc duy trì thói quen sống khỏe hằng ngày *(đặc điểm phụ `SEG-04`)*
  3. Đôi khi cảm thấy bất tiện khi sử dụng web/ứng dụng có nhiều bước nhập liệu, chữ nhỏ hoặc nhiều thuật ngữ tiếng Anh *(đặc điểm phụ `SEG-05`)*
  4. Không có mục nào phù hợp

---

### Phần B — Hành vi hiện tại (`Existing Behavior` — *Hỏi trước khi giới thiệu bất kỳ khái niệm công cụ nào, `R04`*)

#### `SQ-03` · Nguồn bữa ăn & món ăn Việt thường gặp hằng tuần

- **`GF-04` (`SQ-03a`) · Bắt buộc · `Multiple choice (1 lựa chọn)`:**
  > Trong một tuần bình thường, các bữa ăn chính của bạn chủ yếu đến từ nguồn nào?
  1. Chủ yếu ăn tại quán (cơm văn phòng, cơm bình dân, quán ăn)
  2. Chủ yếu đặt đồ ăn giao tận nơi
  3. Chủ yếu tự nấu tại nhà / ăn cơm gia đình
  4. Kết hợp tương đương giữa tự nấu và ăn quán/đặt đồ ăn
  5. Thay đổi thất thường, không cố định

- **`GF-05` (`SQ-03b`) · Tùy chọn · `Short answer`:**
  > Bạn có thể liệt kê 3–5 món ăn Việt mình ăn thường xuyên nhất trong tuần không? *(Tùy chọn — ví dụ: cơm tấm, phở, bún chả, bánh mì, cơm nhà nhiều món. Vui lòng không nhập tên quán cụ thể kèm địa chỉ hoặc thông tin cá nhân.)*

#### `SQ-04` · `[GF-06]` · Bắt buộc · `Checkboxes (nhiều lựa chọn)`

**Câu hỏi:**
> Trong 6 tháng gần đây, bạn có theo dõi chế độ ăn uống hoặc cân nặng của mình không? Nếu có, bạn đang dùng cách nào? *(Nếu chọn "Tôi không theo dõi", vui lòng không tích thêm các lựa chọn công cụ khác.)*

**Lựa chọn (6):**
1. Tôi không theo dõi chế độ ăn uống hay cân nặng
2. Ước lượng cảm tính trong đầu (không ghi chép)
3. Ghi chép thủ công (sổ tay, ứng dụng ghi chú, bảng tính Excel/Sheets)
4. Sử dụng ứng dụng hoặc trang web theo dõi calo/dinh dưỡng
5. Tìm kiếm trên Google, mạng xã hội hoặc hỏi công cụ AI tổng quát
6. Cách khác *(không cần nêu thông tin cá nhân)*

#### `SQ-05` · `[GF-07]` · Bắt buộc · `Checkboxes (nhiều lựa chọn — chọn tối đa 3)`

**Câu hỏi:**
> Khi bạn muốn biết lượng năng lượng hoặc dinh dưỡng của một bữa ăn Việt, bạn từng gặp những khó khăn cụ thể nào dưới đây? *(Chọn tối đa 3. Nếu chọn một trong 3 lựa chọn cuối, vui lòng không tích thêm các khó khăn phía trên.)*

**Lựa chọn (7):**
1. Món ăn Việt gồm nhiều thành phần (tinh bột, thịt/cá, rau, dầu mỡ, nước chấm) nên khó tách từng phần để ước tính
2. Khó quy đổi khẩu phần quen thuộc (bát, tô, đĩa, miếng) sang khối lượng gram
3. Khẩu phần hoặc cách chế biến (sống/chín, lượng dầu gia vị) thay đổi nhiều giữa các bữa ăn
4. Số liệu dinh dưỡng tìm thấy từ nhiều nguồn khác nhau bị chênh lệch và không rõ căn cứ
5. Tôi chưa từng thử tính năng lượng/dinh dưỡng cho bữa ăn Việt
6. Tôi không gặp khó khăn nào hoặc không quan tâm đến việc tính dinh dưỡng
7. Không chắc chắn

---

### Phần C — Kiểm chứng nỗi đau (`Pain Point Validation` — *Đo độc lập từng `PP-01..PP-07`, `R01`*)

#### `SQ-06` · `[GF-08]` · Bắt buộc (`1 lựa chọn / hàng`) · `Multiple choice grid (7 hàng × 7 cột)`

**Câu hỏi:**
> Với từng khía cạnh dưới đây liên quan đến việc theo dõi ăn uống/cân nặng, hãy chọn mức độ mô tả đúng nhất tình trạng của bạn. *(Nếu bạn chưa từng thử hoặc không quan tâm đến khía cạnh nào, vui lòng chọn đúng cột tương ứng — không cần cố gắng đánh giá mức độ khó.)*

**7 cột lựa chọn (cố định cho cả 7 hàng — tách bạch hoàn toàn nhóm không có trải nghiệm, không quy đổi thành điểm `0` — `R01`):**
1. `Không gặp khó khăn`
2. `Gặp khó khăn mức độ ít`
3. `Gặp khó khăn mức độ khá nhiều`
4. `Gặp khó khăn mức độ rất nhiều`
5. `Chưa từng thử / Chưa có trải nghiệm`
6. `Không quan tâm đến vấn đề này`
7. `Không chắc chắn`

**7 hàng độc lập (mỗi hàng ánh xạ đúng 1 Pain Point `PP-01..PP-07`):**
1. **`PP-01`:** Ghi nhận dinh dưỡng cho món ăn Việt có nhiều thành phần kết hợp (ví dụ: phở, bún, cơm phần nhiều món, dầu mỡ, nước chấm)
2. **`PP-02`:** Ước lượng khối lượng khẩu phần thực tế từ bát, tô, đĩa hoặc phân biệt trạng thái sống và chín
3. **`PP-03`:** Tìm số liệu dinh dưỡng món Việt nhất quán và có ghi rõ nguồn tham chiếu
4. **`PP-04`:** Hiểu cách tính và đánh giá độ tin cậy của ước tính calo/dinh dưỡng do công cụ AI đưa ra
5. **`PP-05`:** Duy trì thói quen ghi nhận ăn uống hoặc cân nặng đều đặn qua nhiều ngày/tuần
6. **`PP-06`:** Tìm và sử dụng công cụ phù hợp cho người dùng tại Việt Nam (tiếng Việt tự nhiên, dễ thao tác, chi phí phù hợp)
7. **`PP-07`:** Yên tâm về quyền riêng tư của dữ liệu sức khỏe/ảnh bữa ăn và tính an toàn của thông tin sức khỏe từ AI

#### `SQ-07` · `[GF-09]` · Bắt buộc · `Multiple choice (1 lựa chọn)`

**Câu hỏi:**
> Nếu cần ghi nhận bữa ăn hằng ngày, mức thời gian tối đa bạn sẵn sàng dành cho việc ghi nhận 1 bữa ăn là bao lâu?

**Lựa chọn (6):**
1. Dưới 30 giây
2. Từ 30 giây đến 1 phút
3. Từ 1 đến 2 phút
4. Trên 2 phút
5. Tôi không có nhu cầu ghi nhận bữa ăn hằng ngày
6. Không chắc chắn

#### `SQ-08` · `[GF-10]` · Bắt buộc · `Multiple choice (1 lựa chọn)`

**Câu hỏi:**
> Nếu bạn từng tra cứu số liệu calo hoặc dinh dưỡng cho món ăn Việt (trên internet, ứng dụng hoặc công cụ AI), bạn cảm thấy mức độ đáng tin cậy của các số liệu đó như thế nào?

**Lựa chọn (6):**
1. Đáng tin cậy
2. Tương đối ổn — đủ để tham khảo sơ bộ
3. Chưa đáng tin cậy vì số liệu chênh lệch hoặc không rõ nguồn
4. Tôi chưa từng tra cứu số liệu dinh dưỡng cho món ăn Việt
5. Tôi không quan tâm đến vấn đề này
6. Không chắc chắn

---

### Phần D — Kiểm chứng khái niệm sản phẩm (`Product Concept Validation` — *Trung lập, tách riêng quota ảnh/chat và lỗi kỹ thuật, `R04`, `R05`*)

> **Đoạn chuyển trung lập hiển thị đầu Section 4:**
> *Phần dưới đây hỏi cảm nhận của bạn về một số cách hoạt động giả định của một công cụ theo dõi dinh dưỡng miễn phí chạy trên trình duyệt Web (không thay thế bác sĩ). Không có lựa chọn nào được ưu tiên hơn — bạn có thể chọn không phù hợp, thích cách thủ công hơn hoặc không có nhu cầu.*

#### `SQ-09` · `[GF-11]` · Bắt buộc · `Multiple choice (1 lựa chọn)`

**Câu hỏi:**
> Giả sử một công cụ cho phép tải ảnh bữa ăn để AI gợi ý tên món và khoảng khẩu phần, nhưng **yêu cầu bạn kiểm tra và chỉnh sửa lại (nếu cần) trước khi lưu** thay vì tự động lưu ngay. Bạn thấy cách làm này như thế nào?

**Lựa chọn (6):**
1. Phù hợp — tôi sẵn sàng kiểm tra/chỉnh lại khẩu phần trước khi lưu
2. Có thể chấp nhận được nếu bước kiểm tra diễn ra nhanh gọn
3. Không phù hợp — tôi thích tự chọn món hoặc nhập thủ công hơn là chụp ảnh bằng AI
4. Không phù hợp — tôi thấy bước kiểm tra/chỉnh sửa mất thời gian và thích lưu nhanh hơn
5. Tôi không có nhu cầu sử dụng công cụ theo dõi bữa ăn
6. Không chắc chắn

#### `SQ-10` · Minh bạch nguồn dữ liệu, Hạn mức ảnh/ngày & Phản ứng khi AI lỗi (`R05`)

- **`GF-12` (`SQ-10a`) · Bắt buộc · `Multiple choice (1 lựa chọn)` — Minh bạch nguồn & dữ liệu thiếu:**
  > Nếu công cụ hiển thị nguồn tham chiếu dữ liệu dinh dưỡng và ghi rõ mục nào bị thiếu dữ liệu (thay vì hiển thị một con số ước đoán cố định), điều đó tác động thế nào đến sự tin tưởng của bạn?
  1. Tăng sự tin tưởng
  2. Không làm thay đổi sự tin tưởng
  3. Giảm sự tin tưởng vì thấy dữ liệu chưa đầy đủ
  4. Không quan trọng với tôi
  5. Không chắc chắn

- **`GF-13` (`SQ-10b`) · Bắt buộc · `Multiple choice (1 lựa chọn)` — Hạn mức `2` lượt nhận diện ảnh/ngày & nhập thủ công:**
  > Giả sử trong giai đoạn thử nghiệm miễn phí, tính năng nhận diện món ăn qua ảnh giới hạn tối đa **2 lượt/ngày**, các bữa còn lại chọn món trong danh mục hoặc nhập thủ công. Phản ứng của bạn là gì?
  1. Chấp nhận được — tôi sẵn sàng dùng chọn món/nhập thủ công cho các bữa còn lại
  2. Chấp nhận được vì tôi không có nhu cầu dùng quá 2 lượt ảnh/ngày
  3. Không đủ nhu cầu — tôi muốn nhiều lượt ảnh hơn và ít muốn nhập thủ công
  4. Không áp dụng vì tôi không có nhu cầu dùng tính năng nhận diện ảnh
  5. Không chắc chắn

- **`GF-14` (`SQ-10c`) · Bắt buộc · `Multiple choice (1 lựa chọn)` — Khi AI tạm thời không hoạt động & nhập thủ công:**
  > Nếu tính năng nhận diện ảnh tạm thời gặp lỗi kỹ thuật hoặc không nhận diện được món và công cụ chuyển sang cho bạn tự tìm món/nhập thủ công, bạn có khả năng làm gì nhất?
  1. Tiếp tục ghi nhận bữa ăn bằng cách chọn món hoặc nhập thủ công
  2. Bỏ qua việc ghi nhận bữa ăn đó, quay lại sau
  3. Ngừng sử dụng công cụ
  4. Không áp dụng vì tôi không có nhu cầu dùng công cụ theo dõi bữa ăn
  5. Không chắc chắn

#### `SQ-11` · `[GF-15]` · Bắt buộc · `Checkboxes (nhiều lựa chọn)`

**Câu hỏi:**
> Nếu sử dụng một công cụ theo dõi dinh dưỡng và sức khỏe phổ thông, những chức năng nào dưới đây bạn thấy cần thiết cho mình? *(Có thể chọn nhiều. Nếu chọn 1 trong 2 lựa chọn cuối, vui lòng không tích thêm các chức năng phía trên.)*

**Lựa chọn (7):**
1. Tính các chỉ số tham khảo (BMI, BMR, TDEE) kèm giải thích giới hạn ước tính *(ánh xạ `F03`)*
2. Tra cứu thực phẩm và món ăn Việt có ghi rõ nguồn *(ánh xạ `F04`)*
3. Nhật ký ăn uống theo ngày (tổng năng lượng và đạm – tinh bột – chất béo) *(ánh xạ `F06`)*
4. Ghi nhận và xem biểu đồ lịch sử cân nặng theo thời gian *(ánh xạ `F07`)*
5. Bảng tổng quan (Dashboard) xem tiến độ theo ngày/tuần *(ánh xạ `F08`)*
6. Không có chức năng nào trên đây cần thiết với tôi
7. Không chắc chắn

#### `SQ-12` · Mục hỏi đáp AI thông tin sức khỏe phổ thông & Hạn mức `3` lượt/ngày (`R05`)

- **`GF-16` (`SQ-12a`) · Bắt buộc · `Multiple choice (1 lựa chọn)` — Nhu cầu khái niệm `F09`:**
  > Giả sử công cụ có mục hỏi đáp AI chỉ cung cấp **thông tin sức khỏe/dinh dưỡng phổ thông có trích nguồn** và giải thích nhật ký ăn uống — **không chẩn đoán bệnh, không kê đơn thuốc và luôn hướng dẫn gọi 115 khi có dấu hiệu cấp cứu**. Mức độ quan tâm của bạn thế nào?
  1. Có nhu cầu sử dụng thường xuyên
  2. Có thể dùng thỉnh thoảng để tham khảo
  3. Không có nhu cầu sử dụng
  4. Không tin tưởng thông tin sức khỏe từ AI
  5. Không chắc chắn

- **`GF-17` (`SQ-12b`) · Bắt buộc · `Multiple choice (1 lựa chọn)` — Hạn mức `3` lượt hỏi đáp AI/ngày (`R05`):**
  > Nếu mục hỏi đáp AI nêu trên được giới hạn miễn phí tối đa **3 lượt hỏi/ngày** trong giai đoạn thử nghiệm, bạn đánh giá mức giới hạn này thế nào?
  1. Đủ cho nhu cầu tham khảo hằng ngày của tôi
  2. Hơi ít nhưng vẫn chấp nhận được
  3. Không đủ nhu cầu của tôi
  4. Không áp dụng vì tôi không có nhu cầu sử dụng mục hỏi đáp AI
  5. Không chắc chắn

#### `SQ-13` · Phản ứng với Web-first & Mối quan ngại quyền riêng tư

- **`GF-18` (`SQ-13a`) · Bắt buộc · `Multiple choice (1 lựa chọn)` — Web-first:**
  > Nếu giai đoạn đầu công cụ hoạt động miễn phí trực tiếp trên **trình duyệt Web** (điện thoại và máy tính) mà chưa có ứng dụng di động trên App Store/Google Play, bạn thấy thế nào?
  1. Thuận tiện vì dùng ngay không cần cài đặt ứng dụng
  2. Chấp nhận được để dùng thử
  3. Khá bất tiện vì tôi ưu tiên ứng dụng di động
  4. Tôi sẽ không sử dụng nếu không có ứng dụng di động
  5. Không chắc chắn

- **`GF-19` (`SQ-13b`) · Bắt buộc · `Multiple choice (1 lựa chọn)` — Mức độ quan ngại quyền riêng tư:**
  > Bạn quan ngại ở mức nào về quyền riêng tư khi tải ảnh bữa ăn hoặc ghi nhật ký ăn uống lên một công cụ có sử dụng dịch vụ AI?
  1. Rất quan ngại
  2. Hơi quan ngại
  3. Bình thường
  4. Không quan ngại
  5. Không chắc chắn

- **`GF-20` (`SQ-13c`) · Tùy chọn · `Checkboxes (nhiều lựa chọn)` — Cơ chế kiểm soát quyền riêng tư:**
  > Nếu sử dụng công cụ như vậy, cơ chế kiểm soát dữ liệu nào dưới đây quan trọng với bạn? *(Có thể chọn nhiều hoặc bỏ qua. Nếu chọn 1 trong 2 lựa chọn cuối, vui lòng không tích thêm các mục phía trên.)*
  1. Không lưu ảnh gốc mặc định sau khi xử lý
  2. Cho phép xem, xuất hoặc xóa toàn bộ dữ liệu tài khoản khi muốn
  3. Hỏi sự đồng ý rõ ràng theo từng mục đích trước khi gửi dữ liệu đến AI
  4. Không có cơ chế nào trên đây quá quan trọng với tôi
  5. Không chắc chắn

---

### Phần E — Phản hồi mở (`Open Feedback` — *Tùy chọn, có cảnh báo không nhập PII/bệnh án*)

#### `SQ-14` · `[GF-21]` · Tùy chọn · `Paragraph`

**Câu hỏi:**
> Nếu sử dụng một công cụ theo dõi dinh dưỡng cho bữa ăn Việt, có điều gì bạn mong muốn được cải thiện hoặc giải quyết nhất không? *(Tùy chọn — **Lưu ý:** vui lòng không nhập họ tên, thông tin liên hệ, cân nặng thật, bệnh lý hoặc thuốc đang dùng.)*

#### `SQ-15` · `[GF-22]` · Tùy chọn · `Paragraph`

**Câu hỏi:**
> Điều gì có thể khiến bạn **không muốn sử dụng** hoặc **sớm bỏ cuộc** khi thử một công cụ theo dõi ăn uống/sức khỏe như vậy? *(Tùy chọn — **Lưu ý:** vui lòng không nhập thông tin nhận dạng cá nhân hoặc thông tin sức khỏe nhạy cảm.)*

---

## 4. Neutrality & Anti-Bias Verification Checklist (`R04`)

| # | Tiêu chí kiểm tra tính trung lập | Cách đáp ứng trong bảng hỏi `SQ-01..SQ-15` | Trạng thái |
|---|---|---|---|
| 1 | Lời mở đầu không quảng cáo, không tiết lộ sớm tính năng | Mục 2.1 không nhắc tên thương hiệu hay ưu điểm sản phẩm; chỉ giới thiệu khái niệm công cụ theo dõi dinh dưỡng tại đầu Section 4 (sau toàn bộ Nhóm B & C). | **PASS** |
| 2 | Hỏi hành vi hiện tại trước khi giới thiệu giải pháp | `SQ-03..SQ-08` (Section 2–3) hỏi hoàn toàn về thói quen, cách tra cứu và khó khăn hiện có trước `SQ-09..SQ-13` (Section 4). | **PASS** |
| 3 | Không giả định AI tốt hơn phương pháp thủ công | `SQ-09` đặt lựa chọn ưa chuộng chọn món/nhập thủ công ngang hàng với lựa chọn AI gợi ý; `SQ-10b`/`SQ-10c` kiểm tra trung lập phản ứng chuyển sang nhập thủ công. | **PASS** |
| 4 | Cân bằng độ dài & sắc thái giữa lựa chọn tích cực và tiêu cực | Toàn bộ `SQ-08`, `SQ-09`, `SQ-10a..c`, `SQ-12a..b`, `SQ-13a..b` đều dùng ngôn ngữ ngắn gọn, đồng đều giữa hai phía và có phương án trung lập/`Không chắc chắn`. | **PASS** |
| 5 | Không gộp nhiều lý do khác nhau vào cùng 1 lựa chọn | `SQ-09` tách riêng lý do *"thích nhập thủ công hơn AI"* với *"bước xác nhận mất thời gian"*; `SQ-10b` (quota 2 ảnh/ngày) tách hẳn khỏi `SQ-10c` (lỗi kỹ thuật AI); `SQ-12b` tách riêng quota 3 chat/ngày. | **PASS** |
| 6 | Không ép người chưa có trải nghiệm đánh giá | `SQ-05`, `SQ-06` (cột 5–7), `SQ-08`, `SQ-10b`, `SQ-10c`, `SQ-12b` đều có lựa chọn riêng cho người chưa từng thử, không quan tâm hoặc không áp dụng. | **PASS** |
| 7 | Có lựa chọn phù hợp ngoài văn phòng & sinh viên | `SQ-02a` có 2 lựa chọn riêng cho người làm tự do/kinh doanh và công việc khác, cộng `Không muốn trả lời`. | **PASS** |
| 8 | Xử lý lựa chọn mâu thuẫn trên Checkboxes | Mọi câu Checkbox (`SQ-02b`, `SQ-04`, `SQ-05`, `SQ-11`, `SQ-13c`) đều có hướng dẫn không chọn đồng thời mục khẳng định với *"Không có / Không chắc chắn"*, đi kèm quy tắc gắn cờ `Conflict / Ambiguous` tại [user-research-plan.md](./user-research-plan.md). | **PASS** |
| 9 | `SQ-01` bao quát mọi trường hợp không đủ điều kiện | Phương án từ chối nêu rõ cả 3 trường hợp: không đồng ý, dưới 18 tuổi, hoặc không đang sinh sống tại Việt Nam, và điều hướng thoát ngay. | **PASS** |

---

## 5. Privacy & Medical Safety Field Audit (`R06`)

Kiểm toán toàn bộ `22` trường (`GF-01..GF-22`) trước khi phát hành Google Forms:

| Hạng mục kiểm toán | Kết quả kiểm tra trên `GF-01..GF-22` | Trạng thái |
|---|---|---|
| Thu thập họ tên, email, SĐT, địa chỉ, ngày sinh chính xác | `0/22` trường thu thập | **PASS** |
| Thu thập cân nặng/chiều cao thật, bệnh lý, hồ sơ bệnh án, thuốc | `0/22` trường thu thập | **PASS** |
| Trường tải ảnh / upload file (`File upload`) | `0/22` trường *(tránh thu ảnh cá nhân và tránh bắt đăng nhập Google)* | **PASS** |
| Rẽ nhánh loại trừ `< 18` tuổi & không đồng ý | Có tại `GF-01` (`SQ-01`) → `Submit form` | **PASS** |
| Cảnh báo không nhập PII/dữ liệu sức khỏe tại mọi ô văn bản mở | Đủ `3/3` ô mở (`GF-05`/`SQ-03b`, `GF-21`/`SQ-14`, `GF-22`/`SQ-15`) | **PASS** |
| Không tuyên bố ẩn danh tuyệt đối hoặc tuân thủ pháp lý | Lời mở đầu Mục 2.1 chỉ cam kết *"không chủ động thu thập thông tin nhận dạng"* và ghi rõ lưu ý metadata kỹ thuật phía nền tảng | **PASS** |
| Bảo toàn ranh giới y tế không chẩn đoán/kê đơn & chuyển hướng `115` | Ghi rõ tại Lời mở đầu Mục 2.1 và `GF-16` (`SQ-12a`) | **PASS** |

---

## 6. Complete Question-to-ID Traceability Matrix (`R05`, `R07`)

> **Quy ước cột Độ phủ (`R07`):** `Direct Evidence` (đo trực tiếp) · `Indirect Evidence` (tín hiệu gián tiếp/bổ trợ) · `Evidence Gap` (chỉ đo một phần hoặc phụ thuộc cơ cấu mẫu thực tế). Tuyệt đối không ánh xạ toàn bộ `F01–F09` vào một câu hỏi chung; `F01` (Auth) và `F02` (Health Profile) **không** được đo chức năng kỹ thuật trực tiếp trong khảo sát này (`Not Measured` về mặt kỹ thuật, chỉ ghi nhận bối cảnh quyền riêng tư gián tiếp tại `SQ-13b`/`SQ-13c`).

| Mã SQ | Trường GF | `RQ` (`HM-BA-002`) | Pain Point (`HM-BA-001`) | `AUD-HYP` / `HYP` / `ASM` / `OQ` | Nhóm chức năng MVP (`F01–F09`) | Mức độ bằng chứng (`R07`) |
|---|---|---|---|---|---|---|
| **`SQ-01`** | `GF-01` | — *(Eligibility Gate)* | — | `OQ-02` *(ranh giới `>= 18`)* | Cross-cutting *(Consent, `>= 18`)* | `Direct Evidence` *(sàng lọc mẫu)* |
| **`SQ-02`** | `GF-02`, `GF-03` | `RQ-01` | — | `SEG-01..05`, `AUD-HYP-07` *(qua `SQ-02b`)* | — *(Phân nhóm không đếm trùng)* | `Direct` (`SEG-01`/`02`) · `Indirect / Evidence Gap` (`SEG-03..05`) |
| **`SQ-03`** | `GF-04`, `GF-05` | `RQ-01`, `RQ-03` | `PP-01` *(ngữ cảnh bữa ăn)* | `AUD-HYP-01`, `AUD-HYP-04`, `ASM-01`, `OQ-04` | `F04` *(ưu tiên danh mục món Việt)* | `Direct` (`RQ-01`, `RQ-03`, `OQ-04`) · `Evidence Gap` (`AUD-HYP-04` phủ toàn tuần) |
| **`SQ-04`** | `GF-06` | `RQ-01`, `RQ-02` | `PP-05` *(hiện trạng theo dõi)* | `AUD-HYP-01`, `HYP-04`, `AUD-HYP-07` | `F06`, `F07` *(ngữ cảnh sử dụng)* | `Direct Evidence` *(hành vi hiện tại)* |
| **`SQ-05`** | `GF-07` | `RQ-04` | `PP-01`, `PP-02`, `PP-03` | `AUD-HYP-01`, `HYP-01`, `HYP-02` | `F04`, `F06` *(bối cảnh khẩu phần & nguồn)* | `Direct Evidence` *(trở ngại tự báo cáo)* |
| **`SQ-06`** | `GF-08` *(7 hàng)* | `RQ-02` | Hàng 1→`PP-01`, 2→`PP-02`, 3→`PP-03`, 4→`PP-04`, 5→`PP-05`, 6→`PP-06`, 7→`PP-07` | `SM-01`, `OQ-03`, `BO-01`, `HYP-01..05` | Không ánh xạ gộp `F01–F09` *(chỉ đo mức độ nỗi đau độc lập)* | `Direct Evidence` *(đo từng `PP` riêng lẻ — `R01`)* |
| **`SQ-07`** | `GF-09` | `RQ-05` | `PP-05` *(khía cạnh thời gian thao tác)* | `AUD-HYP-03`, `OQ-05`, `HYP-03`, `HYP-04` | `F05`, `F06` *(ngưỡng tốc độ nhập bữa)* | `Direct Evidence` *(ngưỡng kỳ vọng tự báo cáo)* |
| **`SQ-08`** | `GF-10` | `RQ-04`, `RQ-06` | `PP-03`, `PP-04` *(niềm tin hiện tại)* | `AUD-HYP-06`, `HYP-02` | `F04` *(bối cảnh nguồn tham chiếu)* | `Direct Evidence` *(nhận thức độ tin cậy hiện tại)* |
| **`SQ-09`** | `GF-11` | `RQ-05` | `PP-04` *(bước xác nhận khẩu phần)* | `AUD-HYP-03`, `HYP-03`, `OQ-05`, `BO-02` | `F05` *(chỉ đo chấp nhận khái niệm, không đo độ chính xác AI)* | `Direct Evidence` *(ý định chấp nhận khái niệm)* |
| **`SQ-10`** | `GF-12` (`10a`) | `RQ-06` | `PP-03`, `PP-04` | `AUD-HYP-06`, `HYP-02`, `BO-02` | `F04`, `F06` *(hiển thị nguồn & dữ liệu thiếu `null`)* | `Direct Evidence` *(tác động cảm nhận lên niềm tin)* |
| **`SQ-10`** | `GF-13` (`10b`) | `RQ-06` | `PP-05` *(gián đoạn khi hết lượt)* | `AUD-HYP-05`, `ASM-03` *(quota 2 ảnh/ngày)* | `F05`, Cross-cutting *(Quota ảnh + Manual Fallback)* | `Direct Evidence` *(phản ứng dự kiến với quota 2 ảnh/ngày)* |
| **`SQ-10`** | `GF-14` (`10c`) | `RQ-06` | `PP-05` *(gián đoạn khi lỗi kỹ thuật)* | `AUD-HYP-05`, `BO-03` *(fallback khi AI lỗi)* | `F05`, Cross-cutting *(Manual Fallback khi lỗi kỹ thuật)* | `Direct Evidence` *(phản ứng dự kiến khi AI tạm lỗi)* |
| **`SQ-11`** | `GF-15` | `RQ-08` | `PP-05` *(yếu tố tạo động lực duy trì)* | `AUD-HYP-07`, `HYP-04`, `BO-03` | `F03`, `F04`, `F06`, `F07`, `F08` *(chỉ đo mức cần thiết khái niệm)* | `Direct Evidence` *(mức ưu tiên chức năng cốt lõi)* |
| **`SQ-12`** | `GF-16` (`12a`) | `RQ-10` | `PP-07` *(khía cạnh niềm tin AI sức khỏe)* | `AUD-HYP-06`, `HYP-06`, `BO-04` | `F09` *(chỉ đo nhu cầu khái niệm bị giới hạn an toàn, không đo an toàn lâm sàng)* | `Direct Evidence` *(nhu cầu khái niệm `F09`)* |
| **`SQ-12`** | `GF-17` (`12b`) | `RQ-10` | — | `AUD-HYP-05`, `ASM-03` *(quota 3 chat/ngày)* | `F09`, Cross-cutting *(Quota chat 3 lượt/ngày)* | `Direct Evidence` *(phản ứng dự kiến với quota 3 chat/ngày)* |
| **`SQ-13`** | `GF-18` (`13a`) | `RQ-07` | `PP-06` *(khía cạnh nền tảng Web-first)* | `AUD-HYP-02`, `ASM-02`, `BO-03` | Web-first MVP *(không đo kỹ thuật `F01`/`F02`)* | `Direct Evidence` *(thái độ ban đầu với Web-first)* |
| **`SQ-13`** | `GF-19`, `GF-20` (`13b`, `13c`) | `RQ-09` | `PP-07` *(khía cạnh quyền riêng tư)* | `AUD-HYP-06`, `HYP-05`, `BO-04` | Cross-cutting *(Privacy, Consent, Data Rights)* · `Indirect` với `F01`/`F02` | `Direct Evidence` *(quan ngại riêng tư & cơ chế kiểm soát)* |
| **`SQ-14`** | `GF-21` | `RQ-02`, `RQ-08` | Mở *(kiểm tra điểm mù ngoài `PP-01..07`)* | Kiểm tra nhu cầu chưa nằm trong giả thuyết | Không ánh xạ gộp *(mã hóa theo chủ đề thực tế ở Stage 2)* | `Direct Evidence` *(định tính mở)* |
| **`SQ-15`** | `GF-22` | `RQ-05`, `RQ-07`, `RQ-09` | Mở *(kiểm tra rào cản bỏ cuộc)* | `AUD-RISK-05`, rào cản tiếp nhận (`HM-BA-002` Mục 14) | Không ánh xạ gộp *(mã hóa theo chủ đề thực tế ở Stage 2)* | `Direct Evidence` *(định tính mở — chống thiên lệch đồng thuận)* |

### 6.1. Tổng hợp hạng mục `Not Measured` & `Evidence Gap` của bảng hỏi (`R05`, `R07`)

- **`Not Measured` trong `HM-BA-003`:** Chức năng kỹ thuật `F01` (Auth/Authorization) & `F02` (Health Profile), độ chính xác nhận diện ảnh/ước lượng khẩu phần (`POC-AI-01..02`), hiệu lực công thức BMI/BMR (`HM-BA-007`), an toàn đối kháng `F09` (`POC-AI-05`), chi phí vận hành thực (`POC-AI-04`, `BO-05`), năng lực Solo Developer (`ASM-04`), lựa chọn AI provider (`ASM-05`), và kiểm chứng nguyên nhân gốc mang tính nhân – quả (`RC-01..RC-06`).
- **`Evidence Gap` cần ghi rõ khi lập `user-research-findings.md`:** Cỡ mẫu nhỏ (`5–10` người) ưu tiên `SEG-01` & `SEG-02` có thể không đủ số người mang đặc điểm `SEG-03` (fitness), `SEG-04` (wellness) và `SEG-05` (hỗ trợ tiếp cận bổ sung) → nếu thiếu dữ liệu, giữ `AUD-HYP-07` ở trạng thái **`Inconclusive`**; danh sách món ăn `SQ-03b` chỉ là đầu vào khám phá ban đầu cho `AUD-HYP-04`; thái độ tự báo cáo với quota `2 ảnh`/`3 chat` và Web-first cần tiếp tục kiểm chứng hành vi thực ở Phase 4 (`HM-UI-001`) và `G2 Beta` (`SM-08`).
