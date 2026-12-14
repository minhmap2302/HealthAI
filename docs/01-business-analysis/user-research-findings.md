# HealthMate AI Vietnam — User Research Findings

## 1. Document Control

| Thuộc tính | Giá trị |
|---|---|
| **Mã tài liệu / Task ID** | `HM-BA-003` |
| **Tên tài liệu** | User Research Findings — HealthMate AI Vietnam |
| **Giai đoạn** | Phase 1 — Business Analysis · Stage `2`: `Research Execution & Findings` |
| **Phiên bản** | `1.0` |
| **Ngày lập** | `13/12/2026` |
| **Project Owner** | Nguyễn Tiến Minh |
| **Git Branch** | `docs/hm-ba-003-user-research` |
| **Git Baseline** | `d67a153` |
| **Raw Sample** | `22 official responses` *(PO xác nhận cả 22 phản hồi đều là khảo sát chính thức, không có phản hồi pilot hoặc tự điền kiểm thử)* |
| **Tài liệu cùng task** | [user-research-plan.md](./user-research-plan.md), [user-survey-questionnaire.md](./user-survey-questionnaire.md) |
| **Trạng thái** | `PO Accepted — Final Human Acceptance` |
| **Ngày nghiệm thu (Acceptance Date)** | `14/12/2026` (`2026-12-14`) — Project Owner: Nguyễn Tiến Minh *(xác nhận tường minh: "Tôi xác nhận đã kiểm tra và phê duyệt toàn bộ OD-01 đến OD-06 của HM-BA-003, bao gồm ngoại lệ Pilot NOT RUN.")* |
| **Hạn lưu giữ dữ liệu thô (`OD-05`)** | Tối đa `30` ngày lịch sau nghiệm thu — **Hạn cuối: `13/01/2027` (`2027-01-13`)** *(xóa sớm hơn nếu không còn cần thiết; chưa thực hiện xóa trong tác vụ nghiệm thu tài liệu này)* |
| **Tích hợp Git & Trello** | `Git Integration: Pending` *(chưa commit/push/merge)* · `Trello Synchronization: Pending` |

### 1.1. Quy ước phân loại thông tin sử dụng trong tài liệu

Mọi nhận định trong báo cáo này được tách bạch theo các nhãn chuẩn kế thừa từ [problem-statement.md](./problem-statement.md), [target-audience.md](./target-audience.md) và [user-research-plan.md](./user-research-plan.md):

- **`Verified Fact`:** Dữ kiện kiểm chứng trực tiếp trên tệp, cấu trúc repository hoặc kết quả chạy đọc cục bộ trên CSV.
- **`Survey Evidence`:** Số liệu tổng hợp hoặc chủ đề định tính đã loại bỏ nội dung thô, trích xuất trực tiếp từ `22` phản hồi khảo sát chính thức *(tự báo cáo, cỡ mẫu khám phá)*.
- **`Documented Project Decision`:** Quyết định phạm vi, kiến trúc, an toàn y tế hoặc ngân sách đã được Project Owner phê duyệt từ các pha trước.
- **`Project Assumption`:** Giả định lập kế hoạch chưa được chứng minh thực nghiệm đầy đủ.
- **`UX Recommendation`:** Đề xuất cải tiến trải nghiệm/nghiệp vụ dựa trên bằng chứng khảo sát — chỉ thực thi trong phạm vi MVP đã duyệt hoặc trình PO phê duyệt riêng.
- **`Unverified / Pending Validation`:** Hạng mục kỹ thuật, lâm sàng, pháp lý hoặc hành vi dài hạn nằm ngoài khả năng chứng minh của khảo sát tự báo cáo.
- **`Controlled Exception`:** Ngoại lệ quy trình có kiểm soát đã được Project Owner chấp thuận tường minh *(áp dụng cho Pilot Testing = `NOT RUN`)*.

### 1.2. Lịch sử thay đổi

| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| `1.0` | `13/12/2026` | Khởi tạo bản thảo hoàn chỉnh `user-research-findings.md` gồm 23 mục cho `HM-BA-003` Stage 2 dựa trên `22` phản hồi chính thức đã đối chiếu (`Import-Csv` + `TextFieldParser`), tích hợp đầy đủ `R01–R08`, phân tích độ nhạy Dataset A/B, bảng định tính đã PO đối chiếu (`SQ-03b`/`F7`, `SQ-14`, `SQ-15`) và `Controlled Exception` cho Pilot Testing (`NOT RUN`); dừng chờ PO nghiệm thu (`Draft — Pending PO Acceptance`). |
| `1.0` *(Refinement)* | `13/12/2026` | Tinh chỉnh theo Human Review (`RFN-01..RFN-07`), giữ nguyên `Version 1.0`, trạng thái `Draft — Pending PO Acceptance`, cấu trúc 23 mục và phạm vi MVP: (`RFN-01`) bỏ đường dẫn cục bộ khỏi tài liệu công khai; (`RFN-02`) tính lại tần suất `SQ-03b` trên `18` ô không trống bằng script cục bộ, tách số người / số lượt / số lượt theo nhóm và tách `Đồ nhậu` khỏi đồ uống có cồn; (`RFN-03`) hiệu chỉnh ngôn ngữ bằng chứng, `L4` chỉ là nhóm đối chiếu chéo theo tiêu chí khảo sát; (`RFN-04`) tách bằng chứng `SEG-01` / `SEG-02` / toàn mẫu / giả thuyết ở Mục 20; (`RFN-05`) dùng `pp` cho chênh lệch giữa hai tỷ lệ; (`RFN-06`) bổ sung mẫu số cho từng tỷ lệ ở Executive Summary, Recommendations, Hypothesis Validation, Conclusion; (`RFN-07`) giữ nguyên `AC-S2-01 = PENDING`, `AC-S2-05 = PENDING`, Pilot Testing `NOT RUN`, chưa phê duyệt `OD-01..OD-06`. |
| `1.0` *(Final Acceptance)* | `14/12/2026` | Project Owner (Nguyễn Tiến Minh) hoàn tất **Final Human Acceptance** cho `HM-BA-003`, giữ nguyên `Version 1.0` và chuyển trạng thái sang `PO Accepted — Final Human Acceptance`: phê duyệt toàn bộ `OD-01..OD-06` (`APPROVED`), đóng `AC-S2-01` và `AC-S2-05` ở trạng thái `PASS` (tách bạch xác nhận thủ công của PO với kiểm chứng tự động), giữ nguyên `Pilot Testing = NOT RUN` kèm `Controlled Exception: PO Approved`, ghi nhận hạn cuối lưu giữ dữ liệu thô `13/01/2027` (`2027-01-13`), bảo toàn nguyên vẹn toàn bộ số liệu định lượng/định tính của `22` phản hồi người trưởng thành và giữ nguyên `Git Integration: Pending` / `Trello Synchronization: Pending`. |

---

## 2. Executive Summary

Báo cáo này tổng hợp kết quả nghiên cứu người dùng khám phá (`HM-BA-003` Stage 2) từ **`22` phản hồi khảo sát chính thức** của người trưởng thành tại Việt Nam (`>= 18` tuổi), nhằm tạo bằng chứng khám phá ban đầu cho `HM-BA-004` (User Personas), `HM-BA-006` (Business Processes), `HM-BA-008` (Business Rules) và `HM-BA-009` (BRD).

### Các phát hiện trọng tâm (`Survey Evidence` — cỡ mẫu khám phá `n = 22`)
1. **Cơ cấu mẫu & hành vi hiện tại (`RF-01`, `RF-02`, `RF-03`):**
   - Mẫu nghiêng mạnh về nhân viên văn phòng **`SEG-01` (`14/22 = 63.6%`)**, nhóm công việc khác/tự do **`5/22` (`22.7%`)**, còn sinh viên **`SEG-02` chỉ có `3/22` (`13.6%`)**.
   - Trong **6 tháng gần đây**, **`0/22` (`0.0%`)** đang sử dụng ứng dụng/web theo dõi calo hoặc ghi chép thủ công (`9/22 = 40.9%` không theo dõi; `9/22 = 40.9%` ước lượng cảm tính trong đầu; `4/22 = 18.2%` cách khác).
   - **`13/22` (`59.1%`)** ăn chủ yếu **tự nấu tại nhà / cơm gia đình** (kể cả trong `SEG-01`: `9/14 = 64.3%`) — dữ liệu của mẫu này không hỗ trợ giả định ban đầu (`AUD-HYP-01`) rằng nhân viên văn phòng chủ yếu ăn ngoài quán *(mẫu `SEG-01` nhỏ, không khái quát hóa)*.
2. **Đánh giá nỗi đau & phân tích độ nhạy (`RF-04`):**
   - Tại `SQ-05` (`n_clean = 19`), khó khăn được chọn nhiều nhất là **món Việt đa thành phần khó tách lẻ (`8/19 = 42.1%`; RAW `11/22 = 50.0%`)**.
   - Trên lưới `SQ-06` (`Dataset A` chính thức `n = 22`), tỷ lệ đánh giá khó khăn cao `[3–4]` trên nhóm có trải nghiệm (`n_exp = 17..19`) chỉ đạt **`16.7%–31.6%`**, dẫn đầu là **`PP-03` (`6/19 = 31.6%`)**, **`PP-04` (`5/18 = 27.8%`)** và **`PP-02` (`5/19 = 26.3%`)** *(mỗi hàng có mẫu số `n_exp` riêng)*. Trong phân tích độ nhạy `Dataset B` (`n = 13`, tạm loại `9` phản hồi straight-lining — không phải dữ liệu chính thức), Top-3 giữ nguyên và `PP-02`, `PP-03`, `PP-04` chuyển từ `Not Supported` sang **`Mixed`**.
3. **Phản ứng với khái niệm sản phẩm & AI (`RF-05`, `RF-06`, `RF-07`, `RF-11`):**
   - **Tín hiệu thuận chiều ở mức ý định tự báo cáo** *(mẫu số mặc định `L1`, `n = 22`; các mẫu số `L2..L4` xem Mục 12.1)*: chọn phương án chấp nhận AI nhận diện ảnh kèm bắt buộc xác nhận khẩu phần (`SQ-09`: `15/22 = 68.2%`), chấp nhận hạn mức `2` ảnh/ngày kèm nhập thủ công (`SQ-10b`: `11/22 = 50.0%`), quan tâm khái niệm `F09` có giới hạn an toàn (`SQ-12a`: `14/22 = 63.6%`) và chấp nhận hạn mức `3` lượt chat/ngày (`SQ-12b`: `13/22 = 59.1%`). Các tỷ lệ này phản ánh ý định tự khai báo, **không** phải hành vi sử dụng thực tế hay bằng chứng về độ chính xác/an toàn của AI.
   - **Lựa chọn chức năng (`SQ-11`, `n_clean = 20`):** `F03` BMI/BMR/TDEE được chọn nhiều nhất (`10/20 = 50.0%`), tiếp theo `F04` tra cứu món Việt (`6/20 = 30.0%`), cao hơn `F06` (`4/20 = 20.0%`), `F07` (`1/20 = 5.0%`) và `F08` (`1/20 = 5.0%`). Đây là mô tả lựa chọn tự báo cáo trong mẫu, *không đủ căn cứ để cắt giảm chức năng nào khỏi MVP*.
   - **Điểm cần lưu ý về trải nghiệm:** Khi AI tạm lỗi (`SQ-10c`, đo riêng khỏi hạn mức quota), `6/22` (`27.3%` `L1`) chọn tiếp tục nhập thủ công, `11/22` (`50.0%` `L1`) chọn bỏ qua bữa ăn hoặc ngừng dùng và `5/22` chọn không áp dụng/không chắc chắn; trong `17` người chọn phương án áp dụng (`L3`) tỷ lệ tương ứng là `6/17` (`35.3%`) và `11/17` (`64.7%`). Với **Web-first (`SQ-13a`)**: `12/22` (`54.5%` `L1`; `12/20 = 60.0%` `L2`) chọn phương án chấp nhận và `8/22` (`36.4%` `L1`; `8/20 = 40.0%` `L2`) chọn phương án bất tiện/không dùng; riêng trong `SEG-01` (`n = 14`) là `7/14` vs `7/14` — **không khẳng định Web-first đã được kiểm chứng thành công**.
4. **Quyền riêng tư & ranh giới quản trị (`RF-08`, `RF-10`):**
   - Chỉ `7/22` (`31.8%` `L1`; `7/20 = 35.0%` `L2`) bày tỏ lo ngại quyền riêng tư ở `SQ-13b`, nhưng **`19/22` (`86.4%`) người duy nhất** chọn 1 cơ chế bảo vệ dữ liệu cụ thể tại `SQ-13c` (cao nhất là xem/xuất/xóa dữ liệu `9/22 = 40.9%` và không lưu ảnh gốc `6/22 = 27.3%`).
   - Khảo sát **không** chứng minh product-market fit, độ chính xác AI, công thức dinh dưỡng, an toàn y tế hay tuân thủ pháp luật, và kết quả từ `22` người trưởng thành này **không** kiểm chứng yêu cầu cho trẻ em, vị thành niên hay người giám hộ. **Pilot Testing giữ trạng thái `NOT RUN`** với `Controlled Exception` được PO phê duyệt (`OD-04`, `14/12/2026`); PO đã xác nhận hoàn tất rà soát thủ công các ô mở (`SQ-03b`, `SQ-14`, `SQ-15`) trên cả `22` phản hồi (`OD-01 — APPROVED`) và ký **Final Human Acceptance** (`OD-06 — APPROVED`, `AC-S2-01..05 PASS`). Tích hợp Git và đồng bộ Trello vẫn đang `Pending`.

---

## 3. Research Objectives

Kế thừa trực tiếp từ [user-research-plan.md](./user-research-plan.md) (Mục 3) và giữ nguyên toàn bộ ID nguồn từ [problem-statement.md](./problem-statement.md) và [target-audience.md](./target-audience.md):

1. Đo độc lập 7 nỗi đau `PP-01..PP-07` (`SM-01`, `OQ-03`) với thang đo tách bạch trải nghiệm thực tế và nhóm chưa thử/không quan tâm/không chắc chắn.
2. Ghi nhận hành vi ăn uống, nguồn bữa ăn và danh mục món Việt phổ biến (`OQ-04`, `ASM-01`) để định hướng danh sách ứng viên cho `F04` (`50` nguyên liệu + `20` món Việt).
3. Đối chiếu sơ bộ hành vi và thái độ giữa `SEG-01` (Lead Primary) và `SEG-02` (Co-primary) cùng các đặc điểm phụ `SEG-03..05` (`AUD-HYP-01..07`, `RQ-01..10`) mà không tự thay đổi phân khúc mục tiêu đã duyệt.
4. Kiểm chứng phản ứng tự báo cáo ban đầu với các khái niệm cốt lõi của MVP (`F03–F09`, Web-first `ASM-02`, quota `2` ảnh / `3` chat & manual fallback `ASM-03`, bước xác nhận khẩu phần `OQ-05`).
5. Ghi nhận mối quan ngại quyền riêng tư (`PP-07`, `HYP-05`), chủ đề định tính về cải thiện (`SQ-14`) và lý do có thể từ chối/bỏ cuộc (`SQ-15`).
6. Cung cấp đầu vào có bằng chứng, minh bạch giới hạn cho `HM-BA-004` (User Personas) và các tài liệu thiết kế/nghiệp vụ tiếp theo mà không mở rộng phạm vi MVP `F01–F09`.

---

## 4. Research Methodology

- **Phương pháp:** **Exploratory User Research** thông qua biểu mẫu khảo sát trực tuyến không chủ động thu thập thông tin nhận dạng trên **Google Forms** (`15` nhóm câu hỏi `SQ-01..SQ-15`, `22` trường thực tế `GF-01..GF-22`, trong đó `GF-08` là lưới `7×7`, `17` trường bắt buộc và `5` trường tùy chọn — chi tiết tại [user-survey-questionnaire.md](./user-survey-questionnaire.md)).
- **Kỹ thuật chọn mẫu:** Convenience Sampling hướng tới người trưởng thành (`>= 18` tuổi) sinh sống tại Việt Nam; mẫu thực tế đạt **`22` phản hồi chính thức** (vượt khung mục tiêu khám phá `5–10` người nhưng vẫn là mẫu khám phá phi xác suất).
- **Quyết định về Pilot Testing (`Controlled Exception`):**
  - Theo xác nhận của PO, toàn bộ `22` phản hồi đều là khảo sát chính thức; chưa thực hiện vòng Pilot `1–2` người trước khi phát hành.
  - Project Owner đã chấp thuận **`Controlled Exception`** cho vòng nghiên cứu khám phá hiện tại để tiếp tục tổng hợp và sử dụng bằng chứng.
  - **Trạng thái bắt buộc:** Pilot Testing giữ nguyên **`NOT RUN`** (không đánh dấu `PASS`, không suy diễn thời lượng hoàn thành khảo sát và không coi `22` phản hồi chính thức là bằng chứng thay thế Pilot Testing). Cần thực hiện đầy đủ Pilot Testing cho vòng nghiên cứu/UAT tiếp theo.
- **Chuẩn định nghĩa 4 cấp mẫu số áp dụng nhất quán toàn báo cáo (`R05`):**
  1. **`L1 (n_all)`:** Toàn bộ người trả lời hợp lệ (`22`, hoặc `n_clean` sau loại trừ xung đột cấp câu hỏi ở `SQ-05` / `SQ-11`).
  2. **`L2 (n_def)`:** Người có câu trả lời xác định *(loại `Không chắc chắn`)*.
  3. **`L3 (n_app)`:** Người chọn phương án áp dụng trên chính câu hỏi đó *(loại `Không chắc chắn` và `Không áp dụng` / `Không có nhu cầu` / `Không quan trọng` tùy cấu trúc câu)*.
  4. **`L4 (n_need_xcheck)`:** Nhóm được **đối chiếu chéo theo tiêu chí của khảo sát** với một câu hỏi liên quan khác *(ví dụ lọc theo `SQ-07` hoặc `SQ-09`)*. `L4` chỉ là tập con phân tích theo quy tắc lọc đã nêu (tên biến `n_need_xcheck` là nhãn lịch sử), **không** phải bằng chứng về nhu cầu thực tế đã được kiểm chứng; không gọi nhóm `L3` hay `L4` là "nhóm có nhu cầu".

> **Quy tắc diễn giải (`RFN-06`):** mỗi tỷ lệ trong tài liệu ghi rõ mẫu số hoặc tham chiếu đến bảng có mẫu số; phần tóm tắt mặc định dùng `L1`; khi so sánh hai tỷ lệ phải dùng cùng một cấp mẫu số; chênh lệch giữa hai tỷ lệ phần trăm được ghi bằng `pp` (percentage points).

---

## 5. Dataset Overview

### 5.1. Kiểm tra kỹ thuật & đối chiếu nguồn dữ liệu (`Verified Facts`)

Dữ liệu thô được lưu trong một thư mục nghiên cứu cục bộ do PO kiểm soát, nằm **ngoài repository Git và ngoài thư mục đồng bộ đám mây**; không sao chép vào GitHub và không chỉnh sửa tệp gốc. Tài liệu này cố ý không nêu đường dẫn hay tên máy cục bộ vì repository là công khai:

| Thuộc tính kiểm tra | Kết quả xác minh cục bộ |
|---|---|
| **Dung lượng tệp & mã băm nguyên vẹn** | `42,959 bytes` · `SHA256: 93CEEB9FF7FA365FFF864E848856DC8C148001E0E9F6B4DFCAA123CDF257A698` *(không thay đổi trong toàn bộ quá trình phân tích)* |
| **Encoding & hiển thị tiếng Việt** | `UTF-8` hợp lệ (`ValidUTF8 = True`), không BOM (`HasBOM = False`), không có ký tự lỗi thay thế (`HasReplacementChar = False`) |
| **Cấu trúc dòng & cột** | `29` cột (`1` cột `Dấu thời gian` + `22` trường `GF-01..GF-22` với lưới `SQ-06` trải thành `7` cột); `22` dòng phản hồi thô; `23` dòng vật lý (`RawLFOnly = 22`, `RawCRLF = 0`, `CellsWithEmbeddedNewlines = 0`) |
| **Đối chiếu hai bộ parser cục bộ** | Cả `TextFieldParser` (RFC 4180) và PowerShell `Import-Csv` / `ConvertFrom-Csv` đều cho **`22` dòng × `29` cột**, **`0` sai lệch** trên các cột mở và **`0` token không xác định** trên toàn bộ 5 cột Checkbox khi tách theo dấu `; ` |
| **Giải quyết sai lệch mở giữa WPS Office và CSV** | Ban đầu bản sao thủ công từ WPS Office ghi nhận `9` ô `SQ-14` và `8` ô `SQ-15`; sau khi PO đọc trực tiếp CSV bằng PowerShell `Import-Csv`, đã xác nhận khớp **`16` phản hồi không trống ở `SQ-14` (`Cột AB`)** và **`16` phản hồi không trống ở `SQ-15` (`Cột AC`)** *(không khẳng định chắc chắn nguyên nhân kỹ thuật nội bộ của WPS Office do chưa tái hiện chính thức)* |
| **Chính sách lưu giữ & hủy dữ liệu thô (`OD-05 — APPROVED`)** | Theo phê duyệt ngày `14/12/2026` (`2026-12-14`) tại [user-research-plan.md](./user-research-plan.md) và `OD-05`: dữ liệu khảo sát thô chỉ lưu tối đa **`30` ngày lịch** sau Human Acceptance — **Hạn cuối: `13/01/2027` (`2027-01-13`)**, xóa sớm hơn nếu không còn cần thiết. Nghĩa vụ áp dụng cho mọi bản sao do PO kiểm soát: phản hồi trên Google Forms, bảng tính liên kết (nếu có), tệp CSV thô cục bộ, đầu ra nghiên cứu tạm chứa dữ liệu thô và các bản sao cục bộ khác *(chưa thực hiện xóa trong tác vụ này; không tuyên bố đã xóa)*. |

---

## 6. Data Quality Assessment

### 6.1. Tóm tắt cỡ mẫu theo tầng kiểm tra

| Chỉ số cỡ mẫu | Giá trị | Ghi chú |
|---|---:|---|
| **Raw sample size** | **`22`** | Toàn bộ là phản hồi khảo sát chính thức (`0` pilot, `0` tự test) |
| **Eligible sample size (`SQ-01`)** | **`22`** | `22/22` (`100.0%`) xác nhận `>= 18` tuổi tại Việt Nam & đồng ý tự nguyện (`0` bị loại) |
| **Valid sample size (respondent-level)** | **`22`** | Không loại bỏ toàn bộ bản ghi chỉ vì lỗi cục bộ ở 1–2 câu hỏi |
| **Excluded responses (respondent-level)** | **`0`** | `0` bản ghi trùng lặp phi thời gian, `0` dòng lỗi cấu trúc cột |
| **Question-level exclusions (xung đột Checkbox)** | **`3`** tại `SQ-05` · **`2`** tại `SQ-11` | Mẫu số sạch: `SQ-05` `n_clean = 19`; `SQ-11` `n_clean = 20`; `0` xung đột ở `SQ-02b`, `SQ-04`, `SQ-13c` |

### 6.2. Chi tiết các vấn đề chất lượng dữ liệu đã ghi nhận (`Verified Facts`)

| # | Khía cạnh kiểm tra | Kết quả phát hiện | Mức độ & Tác động |
|---|---|---|---|
| 1 | **Missing values** | `0/22` thiếu ở toàn bộ 17 trường bắt buộc và 2 checkbox tùy chọn (`SQ-02b`, `SQ-13c`). Chỉ trống ở 3 ô mở tùy chọn: `SQ-03b` (`4/22`), `SQ-14` (`6/22`), `SQ-15` (`6/22`). `WhitespaceOnly = 0`, `PunctOnly = 0`. | Thấp — đúng thiết kế tùy chọn |
| 2 | **Duplicate responses** | `0/22` bản ghi trùng khớp hoàn toàn trên 28 cột phi thời gian. | Sạch |
| 3 | **Checkbox mutual-exclusion conflicts** | • `SQ-05`: `3/22` (`13.6%`) chọn đồng thời khó khăn cụ thể với phương án loại trừ (*chưa từng thử / không gặp khó khăn / không chắc chắn*); `0` ca vượt giới hạn tối đa 3.<br>• `SQ-11`: `2/22` (`9.1%`) chọn đồng thời chức năng MVP cần thiết với *"Không có chức năng nào trên đây cần thiết với tôi"* hoặc *"Không chắc chắn"*.<br>• Có `1/22` người xuất hiện xung đột ở cả `SQ-05` và `SQ-11`. | Trung bình — xử lý bằng loại trừ cấp câu hỏi (`CR-02`), báo song song `RAW` & `CLEAN` |
| 4 | **Grid straight-lining (`SQ-06`)** | `9/22` (`40.9%`) chọn cùng 1 mức trên toàn bộ 7 hàng `PP-01..PP-07`: `3` bản ghi toàn mức `1` (*Không gặp khó khăn*), `4` bản ghi toàn mức `2` (*Khó khăn ít*), `2` bản ghi toàn *Không quan tâm*. | Trung bình — giữ trong Dataset A chính thức, chạy độ nhạy Dataset B (`CR-03`); không quy chụp thiếu trung thực |
| 5 | **Cross-question minor inconsistencies** | `1/22` chọn không có nhu cầu/không tin `F09` ở `SQ-12a` nhưng vẫn đánh giá hạn mức ở `SQ-12b`; `1/22` chọn không có nhu cầu theo dõi ở `SQ-09` nhưng vẫn đánh giá hạn mức ảnh ở `SQ-10b`. | Thấp — xử lý bằng phân tầng 4 cấp mẫu số `L1..L4` (`CR-05`) |
| 6 | **Token bất thường tại `SQ-03b`** | `1/22` dòng chứa `1` token phi thực phẩm mang tính đùa cợt *(không hiển thị giá trị nhạy cảm)* bên cạnh món ăn hợp lệ; chuỗi `39` ký tự tại ô `F7` đã được PO xác nhận là `3` món ăn hợp lệ. | Thấp — loại đúng token phi thực phẩm khỏi danh mục `F04` (`CR-06`), giữ nguyên respondent |
| 7 | **Mất cân bằng phân khúc** | `SEG-01` (`14/22 = 63.6%`) chiếm ưu thế lớn so với `SEG-02` (`3/22 = 13.6%`) và `SEG-05` (`1/22 = 4.5%`). | Cao — hạn chế khả năng so sánh phân khúc sâu |
| 8 | **Thiếu dữ liệu thời lượng & Pilot** | CSV chỉ ghi dấu thời gian nộp, không đo thời gian bắt đầu; Pilot Testing = `NOT RUN`. | Trung bình — không suy diễn thời lượng trả lời |

---

## 7. Data Cleaning Rules

Áp dụng đầy đủ 6 quy tắc làm sạch dữ liệu (`CR-01..CR-06`) đã được Project Owner chấp thuận:

- **`CR-01` — Nguyên vẹn dữ liệu gốc:** Không chỉnh sửa hoặc ghi đè tệp CSV gốc trong thư mục nghiên cứu cục bộ; mọi phép tính chạy read-only cục bộ.
- **`CR-02` — Loại trừ cấp câu hỏi cho Checkbox mâu thuẫn (`Conflict / Ambiguous`):** Loại `3` ca xung đột tại `SQ-05` (`n_clean = 19`) và `2` ca xung đột tại `SQ-11` (`n_clean = 20`); giữ nguyên các câu trả lời hợp lệ khác của cùng người trả lời và báo cáo song song `RAW (n = 22)` lẫn `CLEAN`.
- **`CR-03` — Bảo toàn phân tích chính & phân tích độ nhạy cho Straight-lining:** Giữ nguyên toàn bộ `22` phản hồi (**Dataset A**) làm bộ dữ liệu chính thức; thực hiện thêm phân tích độ nhạy **Dataset B (`n = 13`)** khi tạm loại `9` phản hồi straight-lining ở `SQ-06` mà không coi Dataset B là bộ chính thức và không kết luận người trả lời thiếu trung thực.
- **`CR-04` — Không quy đổi nhóm chưa có trải nghiệm thành điểm `0` tại `SQ-06`:** Chỉ tính điểm trung bình (`1–4`) và tỷ lệ khó khăn trên `n_exp` (4 mức đã trải nghiệm); tách riêng số lượng *Chưa từng thử / Không quan tâm / Không chắc chắn*.
- **`CR-05` — Báo cáo tường minh 4 cấp mẫu số (`L1..L4`):** Không gọi nhóm `L3` hay `L4` là "nhóm có nhu cầu thực tế đã kiểm chứng"; `L4` chỉ là tập con đối chiếu chéo theo tiêu chí khảo sát.
- **`CR-06` — Chuẩn hóa dữ liệu món ăn tại `SQ-03b`:** Chuẩn hóa lỗi chính tả (*bánh mỳ / bành mì* → *bánh mì*; *thị luộc* → *thịt luộc*; *mỳ tôm* → *mì tôm*); giữ *cơm nhà nhiều món* như nhóm bữa ăn gia đình (không coi là 1 công thức đơn lẻ); bổ sung `3` món đã PO xác nhận từ ô `F7` (*Sườn xào chua ngọt*, *Canh xương*, *Gà luộc*); phân loại riêng đồ uống có cồn (`Rượu/bia`); tách riêng `Đồ nhậu` sang nhóm chưa xác định (không mặc định là đồ uống có cồn); giữ món ăn nhanh ở nhóm tham khảo; loại `1` token phi thực phẩm khỏi danh sách ứng viên `F04` mà không loại respondent.

---

## 8. Respondent Segmentation

### 8.1. Phân bố phân khúc chính (`SQ-02a` / `GF-02` · `n = 22`, không đếm trùng)

| Nhóm phân khúc chính (`SQ-02a`) | Số người | Tỷ lệ (`n = 22`) | Đối chiếu phân tầng `HM-BA-002` |
|---|---:|---:|---|
| Nhân viên văn phòng / người đi làm hành chính | **14** | **63.6%** | `SEG-01` *(Lead Primary)* |
| Người làm công việc khác *(lao động kỹ thuật, dịch vụ, nội trợ, v.v.)* | **4** | **18.2%** | Nhóm trưởng thành khác (`OTHER`) |
| Sinh viên đại học / cao đẳng từ 18 tuổi trở lên | **3** | **13.6%** | `SEG-02` *(Co-primary)* |
| Người làm việc tự do / kinh doanh cá nhân / làm việc linh hoạt | **1** | **4.5%** | Nhóm trưởng thành khác (`OTHER`) |
| Không muốn trả lời | **0** | **0.0%** | — |

```mermaid
xychart-beta
    title "Phân bố phân khúc chính của mẫu khảo sát (SQ-02a, n = 22)"
    x-axis ["SEG-01 Văn phòng", "Công việc khác", "SEG-02 Sinh viên", "Tự do / Kinh doanh"]
    y-axis "Số người trả lời" 0 --> 16
    bar [14, 4, 3, 1]
```

### 8.2. Phân bố đặc điểm phụ (`SQ-02b` / `GF-03` · Multi-select · `n = 22`, `0` xung đột)

> **Giải thích tổng tỷ lệ > 100%:** Đây là câu hỏi nhiều lựa chọn (`26` lượt chọn từ `22` người → tổng tỷ lệ `= 118.2%`). Có `16/22` (`72.7%`) người duy nhất chọn ít nhất 1 đặc điểm phụ `SEG-03..05`; tuyệt đối không cộng trùng vào tổng mẫu `n = 22`.

| Đặc điểm phụ (`SQ-02b`) | Số người chọn | Tỷ lệ (`n = 22`) | Thuộc tính phụ `HM-BA-002` |
|---|---:|---:|---|
| Quan tâm ăn uống cân bằng hoặc duy trì thói quen sống khỏe hằng ngày | **11** | **50.0%** | `SEG-04` *(Wellness)* |
| Thường xuyên tập luyện thể thao phong trào (gym, chạy bộ, cầu lông, v.v.) | **8** | **36.4%** | `SEG-03` *(Fitness)* |
| Không có mục nào phù hợp | **6** | **27.3%** | — |
| Đôi khi bất tiện với web/ứng dụng nhiều bước nhập liệu, chữ nhỏ hoặc nhiều tiếng Anh | **1** | **4.5%** | `SEG-05` *(Accessibility friction)* |

- **Diễn giải & Hạn chế:** Cả hai nhóm ưu tiên `SEG-01` (`14`) và `SEG-02` (`3`) đều có đại diện, nhưng mẫu lệch mạnh về `SEG-01` và nhóm có yếu tố phụ `SEG-04`/`SEG-03`; `SEG-02` (`n = 3`) và `SEG-05` (`n = 1`) quá nhỏ để tổng quát hóa. Giữ nguyên phân khúc mục tiêu đã phê duyệt ở [target-audience.md](./target-audience.md).

---

## 9. Existing User Behavior

### 9.1. Nguồn bữa ăn chính (`SQ-03a` / `GF-04` · `n = 22`)

| Nguồn bữa ăn chính trong tuần | Toàn mẫu (`n=22`) | `SEG-01` (`n=14`) | `SEG-02` (`n=3`) | `OTHER` (`n=5`) |
|---|---:|---:|---:|---:|
| Chủ yếu tự nấu tại nhà / ăn cơm gia đình | **13 (`59.1%`)** | **9 (`64.3%`)** | 1 (`33.3%`) | 3 (`60.0%`) |
| Kết hợp tương đương tự nấu và ăn quán/đặt đồ ăn | **3 (`13.6%`)** | 1 (`7.1%`) | 0 (`0.0%`) | 2 (`40.0%`) |
| Chủ yếu ăn tại quán (cơm văn phòng, cơm bình dân, quán ăn) | **2 (`9.1%`)** | 2 (`14.3%`) | 0 (`0.0%`) | 0 (`0.0%`) |
| Chủ yếu đặt đồ ăn giao tận nơi | **2 (`9.1%`)** | 1 (`7.1%`) | 1 (`33.3%`) | 0 (`0.0%`) |
| Thay đổi thất thường, không cố định | **2 (`9.1%`)** | 1 (`7.1%`) | 1 (`33.3%`) | 0 (`0.0%`) |

- **Diễn giải (`Survey Evidence`):** Tỷ lệ tự nấu/ăn cơm gia đình đạt `13/22` (`59.1%`) toàn mẫu và `9/14` (`64.3%`) trong `SEG-01` — dữ liệu mẫu này không hỗ trợ giả định ban đầu rằng nhân viên văn phòng chủ yếu ăn ngoài quán *(mẫu nhỏ, không khái quát hóa)*.

### 9.2. Thói quen theo dõi ăn uống/cân nặng trong 6 tháng gần đây (`SQ-04` / `GF-06` · Multi-select · `n = 22`, `0` xung đột)

| Phương thức theo dõi *(trong 6 tháng gần đây)* | Số người | Tỷ lệ (`n = 22`) |
|---|---:|---:|
| Tôi không theo dõi chế độ ăn uống hay cân nặng | **9** | **40.9%** |
| Ước lượng cảm tính trong đầu (không ghi chép) | **9** | **40.9%** |
| Cách khác *(không cần nêu thông tin cá nhân)* | **4** | **18.2%** |
| Ghi chép thủ công (sổ tay, ứng dụng ghi chú, bảng tính Excel/Sheets) | **0** | **0.0%** |
| Sử dụng ứng dụng hoặc trang web theo dõi calo/dinh dưỡng | **0** | **0.0%** |
| Tìm kiếm trên Google, mạng xã hội hoặc hỏi công cụ AI tổng quát | **0** | **0.0%** |

- **Diễn giải & Hạn chế (`R06`):** Số liệu **chỉ phản ánh hành vi trong 6 tháng gần đây** (`0/22` đang dùng app/sổ ghi chép hiện tại; không kết luận người tham gia chưa từng dùng ứng dụng dinh dưỡng trong đời). Dù vậy, điều này cho thấy phần lớn mẫu hiện tại là nhóm **không ghi chép chủ động**, cần luồng onboarding tối giản và giá trị thấy ngay.

### 9.3. Khó khăn cụ thể khi ước lượng bữa ăn Việt (`SQ-05` / `GF-07` · Multi-select tối đa 3)

> **Giải thích mẫu số & tổng `% > 100%`:** `3` bản ghi chọn mâu thuẫn giữa khó khăn cụ thể và lựa chọn loại trừ (*chưa từng thử / không gặp khó khăn / không chắc chắn*) nên áp dụng loại trừ cấp câu hỏi (`n_clean = 19`, `23` lượt chọn → tổng `% = 121.1%`; `RAW n = 22`, `31` lượt chọn → tổng `% = 140.9%`). Có `10/19` (`52.6%`) người duy nhất trong tập sạch chọn ít nhất 1 khó khăn cụ thể (`PP-01..03`).

| Khó khăn cụ thể (`SQ-05`) | `CLEAN` (`n_clean = 19`) | `RAW` (`n = 22`) | Liên kết `PP` |
|---|---:|---:|---|
| Món ăn Việt gồm nhiều thành phần khó tách lẻ để ước tính | **8/19 (`42.1%`)** | 11/22 (`50.0%`) | `PP-01` |
| Tôi chưa từng thử tính năng lượng/dinh dưỡng cho bữa ăn Việt | **5/19 (`26.3%`)** | 8/22 (`36.4%`) | — *(Chưa thử)* |
| Khó quy đổi khẩu phần quen thuộc (bát, tô, đĩa, miếng) sang gram | **3/19 (`15.8%`)** | 4/22 (`18.2%`) | `PP-02` |
| Không chắc chắn | **3/19 (`15.8%`)** | 3/22 (`13.6%`) | — |
| Khẩu phần hoặc cách chế biến (sống/chín, dầu gia vị) thay đổi nhiều | **2/19 (`10.5%`)** | 3/22 (`13.6%`) | `PP-02` |
| Số liệu dinh dưỡng từ nhiều nguồn bị chênh lệch và không rõ căn cứ | **1/19 (`5.3%`)** | 1/22 (`4.5%`) | `PP-03` |
| Tôi không gặp khó khăn nào hoặc không quan tâm | **1/19 (`5.3%`)** | 1/22 (`4.5%`) | — |

### 9.4. Ngưỡng thời gian chấp nhận ghi 1 bữa ăn (`SQ-07` / `GF-09` · `n = 22`) & Độ tin cậy số liệu hiện tại (`SQ-08` / `GF-10` · `n = 22`)

- **`SQ-07` (`n = 22`):** Không có nhu cầu ghi hằng ngày: **`7/22` (`31.8%`)** · `30 giây – 1 phút`: **`5/22` (`22.7%`)** · `Dưới 30 giây`: **`3/22` (`13.6%`)** · `1 – 2 phút`: **`3/22` (`13.6%`)** · `Trên 2 phút`: **`3/22` (`13.6%`)** · `Không chắc chắn`: **`1/22` (`4.5%`)**.
  - Trong `14` người sẵn sàng ghi hằng ngày (`L3 = 14`), **`8/14` (`57.1%`)** kỳ vọng `<= 1 phút/bữa` (`8/22 = 36.4%` toàn mẫu) và **`11/14` (`78.6%`)** kỳ vọng `<= 2 phút/bữa`. *Hạn chế (`R06`):* Đây là **kỳ vọng thời gian tự khai**, không phải kết quả kiểm thử UX thực tế.
- **`SQ-08` (`n = 22`):** Tương đối ổn — đủ tham khảo sơ bộ: **`6/22` (`27.3%`)** · Đáng tin cậy: **`5/22` (`22.7%`)** · Chưa từng tra cứu: **`4/22` (`18.2%`)** · Không quan tâm: **`4/22` (`18.2%`)** · Chưa đáng tin cậy vì chênh lệch/không rõ nguồn: **`2/22` (`9.1%`)** · Không chắc chắn: **`1/22` (`4.5%`)**.
  - Trong `13` người đã từng tra cứu (`L3 = 13`), `11/13` (`84.6%`) thấy số liệu hiện tại đáng tin hoặc tương đối ổn, chỉ `2/13` (`15.4%`) thấy chưa đáng tin cậy.

---

## 10. Pain Point Analysis

### 10.1. Phân bố chính thức trên Dataset A (`SQ-06` / `GF-08` · `n = 22`, không quy đổi nhóm chưa trải nghiệm thành `0`)

| Hàng / ID | Không khó (`1`) | Khó ít (`2`) | Khó khá nhiều (`3`) | Khó rất nhiều (`4`) | Chưa từng thử | Không quan tâm | Không chắc | `n_exp` | Khó cao `[3–4]` / `n_exp` | Khó thấp `[1–2]` / `n_exp` | Mean `n_exp` | Phân loại `SM-01` *(riêng `SQ-06`)* |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **`PP-01`** | 7 (31.8%) | 6 (27.3%) | 4 (18.2%) | 0 (0.0%) | 2 (9.1%) | 3 (13.6%) | 0 (0.0%) | **17** | **4/17 (`23.5%`)** | 13/17 (`76.5%`) | `1.82` | `Not Supported` *(kết hợp `SQ-05`: `Mixed`)* |
| **`PP-02`** | 7 (31.8%) | 7 (31.8%) | 2 (9.1%) | 3 (13.6%) | 1 (4.5%) | 2 (9.1%) | 0 (0.0%) | **19** | **5/19 (`26.3%`)** | 14/19 (`73.7%`) | `2.05` | `Not Supported` *(độ nhạy B: `Mixed`)* |
| **`PP-03`** | 7 (31.8%) | 6 (27.3%) | 4 (18.2%) | 2 (9.1%) | 0 (0.0%) | 3 (13.6%) | 0 (0.0%) | **19** | **6/19 (`31.6%`)** | 13/19 (`68.4%`) | `2.05` | `Not Supported` *(độ nhạy B: `Mixed`)* |
| **`PP-04`** | 5 (22.7%) | 8 (36.4%) | 5 (22.7%) | 0 (0.0%) | 1 (4.5%) | 3 (13.6%) | 0 (0.0%) | **18** | **5/18 (`27.8%`)** | 13/18 (`72.2%`) | `2.00` | `Not Supported` *(độ nhạy B: `Mixed`)* |
| **`PP-05`** | 7 (31.8%) | 7 (31.8%) | 3 (13.6%) | 0 (0.0%) | 1 (4.5%) | 4 (18.2%) | 0 (0.0%) | **17** | **3/17 (`17.6%`)** | 14/17 (`82.4%`) | `1.76` | `Not Supported` |
| **`PP-06`** | 4 (18.2%) | 11 (50.0%) | 3 (13.6%) | 0 (0.0%) | 1 (4.5%) | 3 (13.6%) | 0 (0.0%) | **18** | **3/18 (`16.7%`)** | 15/18 (`83.3%`) | `1.94` | `Not Supported` *(kết hợp `SQ-13a`: `Mixed`)* |
| **`PP-07`** | 5 (22.7%) | 9 (40.9%) | 4 (18.2%) | 0 (0.0%) | 1 (4.5%) | 3 (13.6%) | 0 (0.0%) | **18** | **4/18 (`22.2%`)** | 14/18 (`77.8%`) | `1.94` | `Not Supported` |

### 10.2. Phân tích độ nhạy Straight-lining: Dataset A (`n = 22`) vs Dataset B (`n = 13`)

> **Lưu ý phương pháp (`R02`):** **Dataset A (`n = 22`) là dữ liệu chính thức.** **Dataset B (`n = 13`)** tạm loại `9` phản hồi chọn cùng một cột trên cả 7 hàng của `SQ-06` (`3` toàn mức `1`, `4` toàn mức `2`, `2` toàn *Không quan tâm*) chỉ để đo độ nhạy; **không** coi Dataset B là chính thức và **không** kết luận người trả lời thiếu trung thực.

| ID | Dataset A (`n = 22` — Chính thức)<br>`n_exp` · Khó cao `[3–4]` · Thấp `[1–2]` · Mean | Dataset B (`n = 13` — Độ nhạy)<br>`n_exp` · Khó cao `[3–4]` · Thấp `[1–2]` · Mean | Chênh lệch (`B − A`): tỷ lệ khó cao tính bằng **percentage points (`pp`)**; điểm trung bình tính bằng điểm trên thang `1–4` | Tác động lên kết luận `SM-01` |
|---|---|---|---|---|
| **`PP-01`** | `17` · 4/17 (`23.5%`) · 13/17 (`76.5%`) · `1.82` | `10` · 4/10 (`40.0%`) · 6/10 (`60.0%`) · `2.00` | `+16.5 pp` · `+0.18` điểm | Biên `Not Supported` (`60.0%` thấp) |
| **`PP-02`** | `19` · 5/19 (`26.3%`) · 14/19 (`73.7%`) · `2.05` | `12` · 5/12 (`41.7%`) · 7/12 (`58.3%`) · `2.33` | **`+15.4 pp` · `+0.28` điểm** | **`Not Supported` → `Mixed`** *(dịch chuyển đáng kể)* |
| **`PP-03`** | `19` · 6/19 (`31.6%`) · 13/19 (`68.4%`) · `2.05` | `12` · 6/12 (`50.0%`) · 6/12 (`50.0%`) · `2.33` | **`+18.4 pp` · `+0.28` điểm** | **`Not Supported` → `Mixed`** *(dịch chuyển đáng kể)* |
| **`PP-04`** | `18` · 5/18 (`27.8%`) · 13/18 (`72.2%`) · `2.00` | `11` · 5/11 (`45.5%`) · 6/11 (`54.5%`) · `2.27` | **`+17.7 pp` · `+0.27` điểm** | **`Not Supported` → `Mixed`** *(dịch chuyển đáng kể)* |
| **`PP-05`** | `17` · 3/17 (`17.6%`) · 14/17 (`82.4%`) · `1.76` | `10` · 3/10 (`30.0%`) · 7/10 (`70.0%`) · `1.90` | `+12.4 pp` · `+0.14` điểm | Giữ nguyên `Not Supported` |
| **`PP-06`** | `18` · 3/18 (`16.7%`) · 15/18 (`83.3%`) · `1.94` | `11` · 3/11 (`27.3%`) · 8/11 (`72.7%`) · `2.18` | `+10.6 pp` · `+0.24` điểm | Giữ nguyên `Not Supported` |
| **`PP-07`** | `18` · 4/18 (`22.2%`) · 14/18 (`77.8%`) · `1.94` | `11` · 4/11 (`36.4%`) · 7/11 (`63.6%`) · `2.18` | `+14.2 pp` · `+0.24` điểm | Giữ nguyên `Not Supported` |

- **Diễn giải tổng hợp (`OQ-03` & `SM-01`):** Thứ tự Top-3 khó khăn tương đối (**`PP-03` > `PP-04` > `PP-02`**) hoàn toàn ổn định ở cả hai tập dữ liệu, và không có `PP` nào đạt `>= 60%` mức khó cao (`Preliminary Support`) ngay cả trên Dataset B. Trong `SEG-02` (`n = 3`, chỉ `2` người có trải nghiệm `n_exp = 2`), `2/2` chọn khó cao với `PP-01` và `PP-02`, còn trong `SEG-01` (`n = 14`), `PP-03` dẫn đầu với `3/13` (`23.1%`).

---

## 11. Feature Demand Analysis

### 11.1. Kết quả `SQ-11` / `GF-15` (Multi-select · `n_clean = 20` sau loại `2` xung đột; `RAW n = 22`)

> **Lưu ý thang đo & tổng `% > 100%`:** Trên tập sạch `n_clean = 20` có `26` lượt chọn (tổng `% = 130.0%`), gồm `16/20` (`80.0%`) người duy nhất chọn ít nhất 1 chức năng MVP. **Không xếp hạng gộp** `F05` (`SQ-09`) hay `F09` (`SQ-12a`) vào bảng này vì chúng được đo bằng câu hỏi và thang đo khác.

| Chức năng trong `SQ-11` | Mã MVP | `CLEAN` (`n_clean = 20`) | `RAW` (`n = 22`) | Nhóm phụ `SEG-03` Fitness (`n_clean=7`) | Nhóm phụ `SEG-04` Wellness (`n_clean=10`) |
|---|---|---:|---:|---:|---:|
| Tính chỉ số tham khảo (BMI, BMR, TDEE) kèm giải thích giới hạn | `F03` | **10/20 (`50.0%`)** | 11/22 (`50.0%`) | **6/7 (`85.7%`)** | 5/10 (`50.0%`) |
| Tra cứu thực phẩm và món ăn Việt có ghi rõ nguồn | `F04` | **6/20 (`30.0%`)** | 8/22 (`36.4%`) | 2/7 (`28.6%`) | 4/10 (`40.0%`) |
| Nhật ký ăn uống theo ngày (tổng kcal & đạm – tinh bột – chất béo) | `F06` | **4/20 (`20.0%`)** | 5/22 (`22.7%`) | 2/7 (`28.6%`) | 4/10 (`40.0%`) |
| Ghi nhận và xem biểu đồ lịch sử cân nặng theo thời gian | `F07` | **1/20 (`5.0%`)** | 2/22 (`9.1%`) | 0/7 (`0.0%`) | 0/10 (`0.0%`) |
| Bảng tổng quan (Dashboard) xem tiến độ theo ngày/tuần | `F08` | **1/20 (`5.0%`)** | 2/22 (`9.1%`) | 1/7 (`14.3%`) | 1/10 (`10.0%`) |
| Không có chức năng nào trên đây cần thiết với tôi | — | **3/20 (`15.0%`)** | 5/22 (`22.7%`) | 0/7 (`0.0%`) | 0/10 (`0.0%`) |
| Không chắc chắn | — | **1/20 (`5.0%`)** | 1/22 (`4.5%`) | 0/7 (`0.0%`) | 0/10 (`0.0%`) |

- **Diễn giải & Kỷ luật phạm vi:** Nhóm người trả lời trong mẫu này chọn nhiều hơn ở các chức năng tra cứu/tính toán (`F03`, `F04`) so với theo dõi dài hạn (`F07`, `F08`) trong `SQ-11` (`n_clean = 20`); đây là mô tả lựa chọn tự báo cáo, không phải xếp hạng giá trị sản phẩm. Quan sát này tương thích với `0/22` (`SQ-04`) không dùng ứng dụng/sổ ghi chép trong 6 tháng gần đây nhưng không chứng minh quan hệ nhân quả. Tuy nhiên, **không** tự ý cắt bỏ `F07`, `F08` hay các chức năng nền tảng/bảo mật (`F01`, `F02`) khỏi phạm vi MVP đã duyệt.

---

## 12. AI Acceptance Analysis

### 12.1. Tổng hợp 4 cấp mẫu số cho 5 câu hỏi về AI, Quota & Manual Fallback (`R05`)

| Câu hỏi / Chủ đề | Lựa chọn tích cực / cốt lõi | `L1` Toàn mẫu (`n = 22`) | `L2` Xác định (`n_def`) | `L3` Áp dụng (`n_app`) | `L4` Đối chiếu chéo theo tiêu chí khảo sát (`n_need_xcheck`) |
|---|---|---:|---:|---:|---:|
| **`SQ-09` (`GF-11`)** AI nhận diện ảnh + bắt buộc xác nhận khẩu phần | Phù hợp (`7`) + Chấp nhận nếu nhanh gọn (`8`) = **`15`** *(Phản đối: `3`; Không có nhu cầu: `3`; Không chắc: `1`)* | **15/22 (`68.2%`)** | **15/21 (`71.4%`)** | **15/18 (`83.3%`)** *(loại `NoNeed`)* | **10/14 (`71.4%`)** *(đối chiếu `SQ-07` muốn ghi hằng ngày)* |
| **`SQ-10b` (`GF-13`)** Hạn mức `2` lượt ảnh/ngày + nhập thủ công | Chấp nhận nhập tay (`8`) + Không cần >2 lượt (`3`) = **`11`** *(Không đủ: `4`; Không áp dụng: `5`; Không chắc: `2`)* | **11/22 (`50.0%`)** | **11/20 (`55.0%`)** | **11/15 (`73.3%`)** | **10/13 (`76.9%`)** *(đối chiếu `SQ-09` chọn chấp nhận AI & `SQ-10b` áp dụng)* |
| **`SQ-10c` (`GF-14`)** Khi AI lỗi kỹ thuật → chuyển nhập thủ công | **Tiếp tục nhập tay: `6`** vs **Bỏ qua bữa (`9`) + Ngừng dùng (`2`) = `11`** *(Không áp dụng: `4`; Không chắc: `1`)* | Tiếp tục: **6/22 (`27.3%`)** | Tiếp tục: **6/21 (`28.6%`)** | Tiếp tục: **6/17 (`35.3%`)** · Bỏ/Ngừng: **11/17 (`64.7%`)** | Tiếp tục: **6/14 (`42.9%`)** · Bỏ/Ngừng: **8/14 (`57.1%`)** *(nhóm `SQ-09` chọn chấp nhận AI)* |
| **`SQ-12a` (`GF-16`)** Mức quan tâm `F09` trợ lý AI an toàn *(không chẩn đoán/kê đơn, hướng dẫn `115`)* | Dùng thường xuyên (`5`) + Thỉnh thoảng (`9`) = **`14`** *(Không có nhu cầu: `5`; Không tin AI: `1`; Không chắc: `2`)* | **14/22 (`63.6%`)** | **14/20 (`70.0%`)** | `N/A` *(chính là câu đo mức quan tâm)* | `N/A` *(biến gốc cho `SQ-12b`)* |
| **`SQ-12b` (`GF-17`)** Hạn mức `3` lượt hỏi AI/ngày | Đủ (`7`) + Hơi ít nhưng chấp nhận (`6`) = **`13`** *(Không đủ: **`0`**; Không áp dụng: `7`; Không chắc: `2`)* | **13/22 (`59.1%`)** | **13/20 (`65.0%`)** | **13/13 (`100.0%`)** | **12/12 (`100.0%`)** *(nhóm `SQ-12a` quan tâm `n=14` & chọn áp dụng)* |

> **Ghi chú diễn giải (`RFN-03`, `RFN-06`):** `L4` là nhóm đối chiếu chéo theo tiêu chí khảo sát, không phải bằng chứng nhu cầu thực tế đã kiểm chứng. Tỷ lệ `100.0%` ở `SQ-12b` (`13/13` ở `L3`; `12/12` ở `L4`) có mẫu số nhỏ và chỉ tính trên người đã chọn phương án áp dụng; cùng câu hỏi ở `L1` là `13/22` (`59.1%`), cho thấy tỷ lệ phụ thuộc mạnh vào mẫu số. Khi so sánh các phương án trong cùng một câu hỏi chỉ dùng một cấp mẫu số.

### 12.2. Phân tích theo phân khúc & cảnh báo kỹ thuật
- **Tín hiệu thuận chiều với cơ chế Human-in-the-Loop (`SQ-09`):** Trong `SEG-01` (`n = 14`) có `11/14` (`78.6%`) chọn phương án chấp nhận; trong nhóm có đặc điểm phụ Fitness `SEG-03` (`n = 8`, chồng lấn với các phân khúc khác) là `8/8` (`100.0%`); `SEG-02` chỉ có `1/3` (`n = 3`, quá nhỏ để diễn giải). Tuy nhiên, tỷ trọng lớn nhất (`8/22 = 36.4%`) đi kèm điều kiện *"nếu bước kiểm tra diễn ra nhanh gọn"*.
- **Điểm gãy trải nghiệm khi AI lỗi (`SQ-10c`):** Tỷ lệ bỏ qua bữa (`9/17 = 52.9%` `L3`) hoặc ngừng dùng (`2/17 = 11.8%` `L3`) cao hơn tỷ lệ tiếp tục nhập tay (`6/17 = 35.3%` `L3`, cùng mẫu số `n = 17`). Trong nhóm đối chiếu chéo `L4` (`n = 14`) xu hướng tương tự: tiếp tục `6/14` (`42.9%`), bỏ qua/ngừng `8/14` (`57.1%`). Dữ liệu tự báo cáo này gợi ý rằng **manual fallback không chỉ cần tồn tại để qua test kỹ thuật (`POC-AI-06`) mà phải được thiết kế siêu ít thao tác** để hạn chế mất bữa ăn.
- **Ranh giới an toàn `F09`:** Mức quan tâm tự báo cáo đối với khái niệm `F09` là `14/22` (`63.6%` `L1`; `14/20 = 70.0%` `L2`), trong nhóm có đặc điểm phụ Wellness `SEG-04` (`n = 11`) là `9/11` (`81.8%`), nhưng tuyệt đối **không** thay đổi quyết định triển khai `F09` sau `F01–F08` và **chỉ mở công khai khi đạt AI Safety Gate**.

---

## 13. Web-first Validation

### 13.1. Phân bố phản hồi `SQ-13a` / `GF-18` (báo cáo đầy đủ `L1`, `L2`, `L4` — `R06`)

| Phản ứng với triển khai Web-first miễn phí (chưa có app di động) | Toàn mẫu (`L1: n=22`) | `SEG-01` (`n=14`) | `SEG-02` (`n=3`) | `OTHER` (`n=5`) |
|---|---:|---:|---:|---:|
| Thuận tiện vì dùng ngay không cần cài đặt ứng dụng | **7 (`31.8%`)** | 3 (`21.4%`) | 1 (`33.3%`) | 3 (`60.0%`) |
| Chấp nhận được để dùng thử | **5 (`22.7%`)** | 4 (`28.6%`) | 0 (`0.0%`) | 1 (`20.0%`) |
| Khá bất tiện vì tôi ưu tiên ứng dụng di động | **4 (`18.2%`)** | 3 (`21.4%`) | 1 (`33.3%`) | 0 (`0.0%`) |
| Tôi sẽ không sử dụng nếu không có ứng dụng di động | **4 (`18.2%`)** | **4 (`28.6%`)** | 0 (`0.0%`) | 0 (`0.0%`) |
| Không chắc chắn | **2 (`9.1%`)** | 0 (`0.0%`) | 1 (`33.3%`) | 1 (`20.0%`) |

- **Tổng hợp 4 cấp mẫu số:**
  - **`L1` (`n = 22`):** Tích cực **`12/22` (`54.5%`)** vs Tiêu cực **`8/22` (`36.4%`)** *(Không chắc: `2/22 = 9.1%`)*.
  - **`L2` (`n_def = 20`):** Tích cực **`12/20` (`60.0%`)** vs Tiêu cực **`8/20` (`40.0%`)**.
  - **`L4` (đối chiếu `SQ-09` loại `NoNeed` & `SQ-13a` xác định, `n = 18`):** Tích cực **`11/18` (`61.1%`)**.
- **Kết luận trung thực (`R06`):** **Không khẳng định Web-first đã được kiểm chứng thành công.** Nhóm chọn phương án chấp nhận đạt `12/22` (`54.5%`, `L1`) hoặc `12/20` (`60.0%`, `L2`); nhóm chọn phương án bất tiện/không dùng đạt `8/22` (`36.4%`, `L1`) hoặc `8/20` (`40.0%`, `L2`), nên tín hiệu không đồng thuận đáng kể ở cả hai cách tính, đặc biệt ở phân khúc Lead Primary **`SEG-01` bị chia đôi chính xác `50/50`** (`7/14` chọn chấp nhận vs `7/14` chọn bất tiện/không dùng, gồm `4` người tuyên bố không dùng nếu thiếu app). Quyết định chiến lược **Web-first MVP** và **Mobile ở V3** vẫn được giữ nguyên do ràng buộc Solo Developer (`AGENTS.md`), nhưng đòi hỏi ưu tiên cao cho trải nghiệm Mobile Web tại Phase 4.

---

## 14. Privacy and Trust Analysis

### 14.1. Tác động của minh bạch nguồn & hiển thị thiếu dữ liệu (`SQ-10a` / `GF-12` · `n = 22`)

| Tác động lên sự tin tưởng | Số người | `L1` (`n=22`) | `L2` (`n_def=21`) | `L3` (loại `Unc` & `NoImp`, `n=16`) | `L4` (đối chiếu `SQ-09`, `n=18`) |
|---|---:|---:|---:|---:|---:|
| Tăng sự tin tưởng | **10** | **45.5%** | **47.6%** | **62.5%** | **50.0%** *(9/18)* |
| Không quan trọng với tôi | **5** | 22.7% | 23.8% | — | — |
| Không làm thay đổi sự tin tưởng | **3** | 13.6% | 14.3% | 18.8% | — |
| Giảm sự tin tưởng vì thấy dữ liệu chưa đầy đủ | **3** | **13.6%** | **14.3%** | **18.8%** | — |
| Không chắc chắn | **1** | 4.5% | — | — | — |

- **Diễn giải UX:** Minh bạch nguồn mang lại tác động tích cực tương đối (`10/22 = 45.5%` `L1`; `10/21 = 47.6%` `L2`; riêng trong `SEG-01`: `8/14 = 57.1%`), nhưng có **`3/22` (`13.6%`)** e ngại rằng việc báo thiếu dữ liệu (`null`) khiến sản phẩm trông kém đầy đủ. Vì vậy, nguyên tắc giữ `null` (không điền `0`) cần đi kèm lời giải thích trung thực, thân thiện thay vì để trống gây hiểu nhầm lỗi.

### 14.2. Mức độ quan ngại quyền riêng tư (`SQ-13b` / `GF-19`) & Cơ chế bảo vệ (`SQ-13c` / `GF-20`)

- **`SQ-13b` (`n = 22`, `n_def = 20`):** Bình thường: **`10/22` (`45.5%`)** · Hơi quan ngại: **`6/22` (`27.3%`)** · Không quan ngại: **`3/22` (`13.6%`)** · Không chắc chắn: **`2/22` (`9.1%`)** · Rất quan ngại: **`1/22` (`4.5%`)**. Tổng nhóm quan ngại (`Rất` + `Hơi`): **`7/22` (`31.8%` `L1`)** / **`7/20` (`35.0%` `L2`)**.
- **`SQ-13c` (`n = 22`, `0` xung đột — tách rõ người duy nhất với lượt chọn theo `R05`):**
  - **Số người duy nhất chọn ít nhất 1 cơ chế bảo vệ dữ liệu:** **`19/22` (`86.4%` `L1`; `19/20 = 95.0%` `L2`)** *(thực tế cả `19` người đều chọn đúng `1` cơ chế, tổng lượt chọn cơ chế `= 19`)*:
    - Cho phép xem, xuất hoặc xóa toàn bộ dữ liệu tài khoản khi muốn: **`9/22` (`40.9%`)**
    - Không lưu ảnh gốc mặc định sau khi xử lý: **`6/22` (`27.3%`)**
    - Hỏi sự đồng ý rõ ràng theo từng mục đích trước khi gửi dữ liệu đến AI: **`4/22` (`18.2%`)**
  - Không có cơ chế nào trên đây quá quan trọng với tôi: **`1/22` (`4.5%`)**
  - Không chắc chắn: **`2/22` (`9.1%`)**
- **Diễn giải quản trị:** Tại `SQ-13b`, `7/22` (`31.8%` `L1`) chọn mức quan ngại `Rất`/`Hơi`; tại `SQ-13c`, `19/22` (`86.4%` `L1`) chọn một cơ chế kiểm soát dữ liệu cụ thể. Kết quả tự báo cáo này **phù hợp với** (không thay thế) yêu cầu bảo mật P0 (`SEC01–SEC11`), tối thiểu hóa dữ liệu và quyền xem/sửa/xuất/xóa đã được PO duyệt; không có căn cứ để hạ chuẩn bảo mật, và khảo sát không chứng minh tuân thủ pháp lý.

---

## 15. Qualitative Findings

> **Nguyên tắc xử lý nội dung mở:** Mục này chỉ sử dụng thống kê tần suất món ăn đã chuẩn hóa và bảng chủ đề tổng hợp do Project Owner đối chiếu trực tiếp từ CSV bằng PowerShell `Import-Csv`. Tài liệu **không** lưu trích dẫn nguyên văn, không đưa nội dung thô hay dữ liệu sức khỏe cá nhân vào repository, và chỉ cam kết **không chủ động thu thập** thông tin nhận dạng. Khảo sát không thể bảo đảm tuyệt đối rằng người trả lời không tự nhập thông tin nhận dạng ở ô văn bản mở, hoặc rằng nền tảng biểu mẫu không ghi nhận metadata kỹ thuật.

### 15.1. Danh mục món ăn được nhắc tới (`SQ-03b` / `GF-05` · `18/22` không trống, `4` trống)

**Phương pháp kiểm chứng lại (`RFN-02`):** tần suất được tính lại bằng script cục bộ chỉ đọc trên đủ `18` ô không trống; kết quả đầu ra chỉ gồm số đếm tổng hợp, nội dung thô không được đưa vào model context hay vào repository. Ba đơn vị đếm được tách bạch:

- **Số người (`P`):** số respondent duy nhất nhắc ít nhất một lần món hoặc nhóm món đó. Số người theo nhóm (`P_nhóm`) là số người **duy nhất**, nên **không** bằng tổng `P` của các món thành phần (một người có thể nhắc nhiều món trong cùng nhóm).
- **Số lượt đề cập (`M`):** số món/biến thể khác nhau sau chuẩn hóa mà các respondent nhắc; lặp lại cùng một món trong một ô chỉ tính `1` lượt; một ô liệt kê nhiều món được tách thành nhiều lượt.
- **Số lượt theo nhóm món (`M_nhóm`):** tổng `M` của các món thuộc nhóm, tính một lần cho mỗi món — không đếm trùng khi gộp nhóm (ví dụ `Cơm tấm` và `Cơm gà` không đồng thời được tính vào `Cơm` chung).

**Kết quả tổng quát (mẫu số: `18` ô không trống, không phải `22`):** `18/18` ô có ít nhất `1` món được ánh xạ; tổng `57` lượt đề cập món sau chuẩn hóa; `1` token phi thực phẩm đã loại khỏi danh mục `F04` (giữ nguyên respondent). Ô `F7` (chuỗi `39` ký tự) được PO xác nhận gồm `3` món (**Sườn xào chua ngọt**, **Canh xương**, **Gà luộc**); script cục bộ cũng tìm thấy đủ `3` thành phần trong cùng một ô (hai món khớp chính xác, một món chỉ khớp sau khi nới lỏng chính tả).

| Nhóm món (tên nhóm do tài liệu đặt, không phải nhãn người trả lời) | `P_nhóm` / `18` | `M_nhóm` | Món thành phần *(`P` · `M` theo món, sau chuẩn hóa chính tả)* | Cách xử lý cho `F04` *(đề xuất, không đổi phạm vi MVP)* |
|---|---:|---:|---|---|
| **Cơm và bữa cơm gia đình** | `14` (`77.8%`) | `15` | `Cơm` chung (`6` · `6`); `Cơm nhà / cơm nhiều món` (`6` · `6` — giữ dưới dạng **nhóm bữa ăn gia đình**, không coi là một công thức đơn lẻ); `Cơm tấm` (`2` · `2`); `Cơm gà` (`1` · `1`) | Ứng viên hạt nhân cho `F04` (`50` nguyên liệu + `20` món); nhóm "cơm nhà" cần bộ quy đổi riêng |
| **Bún, phở, bánh mì, xôi, cháo, súp, mì** | `10` (`55.6%`) | `20` | `Bánh mì` (`6` · `6`); `Phở` (`4` · `4`); `Bún` (`4` · `4` biến thể khác nhau); `Xôi` (`3` · `3`); `Cháo` (`1` · `1`); `Súp` (`1` · `1`); `Mì tôm` (`1` · `1`) | Ứng viên cho danh sách `20` món Việt (`OQ-04`) |
| **Món mặn và nguyên liệu cơm nhà** | `5` (`27.8%`) | `15` | `Cá` (`3` · `3`); `Thịt` (`3` · `3`); `Rau` (`2` · `2`); `Chả` (`1` · `1` — không đếm trùng từ *bún chả*); `Giò` (`1` · `1`); `Trứng` (`1` · `1`); `Gà luộc` (`1` · `1`); `Gà rang` (`1` · `1`); `Sườn xào chua ngọt` (`1` · `1`); `Canh xương` (`1` · `1`) | Ứng viên cho bộ nguyên liệu cơ bản và công thức tham chiếu (nguồn USDA CC0, cần xác minh tại `POC-DATA`) |
| **Món ăn nhanh và đồ uống ngọt *(tham khảo)*** | `3` (`16.7%`) | `5` | `Gà rán` (`2` · `2`); `Pizza` (`1` · `1`); `Hamburger / Bơ gơ` (`1` · `1`); `Trà sữa` (`1` · `1`) | Chỉ giữ làm dữ liệu bối cảnh; không mở rộng phạm vi MVP |
| **Rượu/bia *(đồ uống có cồn)*** | `1` (`5.6%`) | `1` | `Rượu/bia` (`1` · `1`) | Phân loại riêng, không đưa vào ứng viên món ăn chính |
| **`Đồ nhậu` *(chưa xác định có phải đồ uống có cồn hay không)*** | `1` (`5.6%`) | `1` | `Đồ nhậu` (`1` · `1`) | **Không** mặc định là đồ uống có cồn: cụm này theo cách dùng thông thường thường chỉ món ăn kèm khi uống/tụ tập nên có thể là món ăn; ô trả lời không có thêm thông tin và không cùng ô với `Rượu/bia` (`0/1` ô). Giữ nhóm riêng *"chưa xác định"*, không đưa vào ứng viên `F04` khi chưa làm rõ |
| **Loại khỏi danh mục `F04`** | — | — | `1` token phi thực phẩm mang tính đùa cợt *(không hiển thị giá trị)* | Không đưa vào `F04`; giữ nguyên respondent ở các câu hợp lệ khác |

> **Cảnh báo đọc bảng:** tổng cột `P_nhóm` (`34`) lớn hơn `18` vì một người có thể thuộc nhiều nhóm; tổng `M_nhóm` cộng `57` lượt (gồm `1` lượt `Rượu/bia` và `1` lượt `Đồ nhậu`). Không cộng các cột `P` để suy ra số người, và không dùng `M` như tỷ lệ người dùng.

- **Danh sách món Việt ứng viên cho `F04` (`OQ-04`):** *cơm, phở, bún, bánh mì, xôi, cháo, thịt kho, cá kho, sườn xào chua ngọt, canh xương, gà luộc, trứng và rau* — **chỉ là danh sách ứng viên tham khảo**, rút từ ô tự do tùy chọn của mẫu thuận tiện `18` người; không phải danh mục dinh dưỡng đã kiểm chứng và cần đối chiếu nguồn/giấy phép tại `POC-DATA-01..03`.
- **Giới hạn của thống kê tần suất:** (i) ánh xạ từ khóa chỉ phục vụ việc đếm, có thể bỏ sót biến thể chính tả; (ii) tần suất nhắc tới không đo tần suất ăn thực tế hay khẩu phần; (iii) tên nhóm món do tài liệu đặt ra để tổng hợp; (iv) mẫu `18` người nên không kết luận về món phổ biến của dân số Việt Nam.

### 15.2. Tổng hợp chủ đề `SQ-14` (`GF-21` — Điều mong muốn cải thiện nhất)

- **Cấu trúc phản hồi (`Raw = 22`):** `16` không trống (`72.7%`) · `6` trống (`27.3%`). Trong `16` phản hồi không trống: **`9` phản hồi thực chất (`Substantive`)**, `6` không có ý kiến (`No opinion`), `1` không rõ ý nghĩa (`Ambiguous`).
- **Mẫu số phân tích chủ đề (`multi-label coding` — 1 phản hồi có thể thuộc nhiều chủ đề):** **`n_subst = 9`** (`12` lượt gắn nhãn chủ đề; không coi ý kiến đơn lẻ là xu hướng toàn bộ người dùng):

| Chủ đề tổng hợp (`SQ-14` — tổng hợp, không trích nguyên văn) | Số phản hồi nhắc tới | Tỷ lệ trên `n_subst = 9` | Nhóm phân loại |
|---|---:|---:|---|
| Độ chính xác và minh bạch thông tin | **3** | **33.3%** | Kỳ vọng / Cải tiến |
| Quản lý cân nặng | **2** | **22.2%** | Nhu cầu |
| Cải thiện chế độ ăn uống | **2** | **22.2%** | Nhu cầu |
| Theo dõi liên tục và thống kê biểu đồ | **2** | **22.2%** | Kỳ vọng |
| Giao diện và thao tác đơn giản | **1** | **11.1%** | Đề xuất cải tiến |
| Bảo vệ thông tin cá nhân | **1** | **11.1%** | Lo ngại / Yêu cầu |
| Theo dõi BMI | **1** | **11.1%** | Nhu cầu |

### 15.3. Tổng hợp chủ đề `SQ-15` (`GF-22` — Lý do không sử dụng hoặc sớm bỏ cuộc)

- **Cấu trúc phản hồi (`Raw = 22`):** `16` không trống (`72.7%`) · `6` trống (`27.3%`). Trong `16` phản hồi không trống: **`13` phản hồi thực chất (`Substantive`)**, `2` không có ý kiến (`No opinion`), `1` không rõ ý nghĩa (`Ambiguous`).
- **Mẫu số phân tích chủ đề:** **`n_subst = 13`** (`13` lượt phân loại; **không suy diễn phản hồi mơ hồ hay sở thích ăn uống thành hành vi bỏ cuộc đã được kiểm chứng**):

| Chủ đề tổng hợp (`SQ-15` — tổng hợp, không trích nguyên văn) | Số phản hồi nhắc tới | Tỷ lệ trên `n_subst = 13` | Nhóm phân loại |
|---|---:|---:|---|
| Tốn thời gian hoặc cảm thấy phiền | **4** | **30.8%** | Khó khăn / Rào cản |
| Không có nhu cầu hoặc không quan tâm | **3** | **23.1%** | Ý kiến trái chiều |
| Quyền riêng tư và bảo mật | **2** | **15.4%** | Lo ngại |
| Thiếu tin tưởng độ chính xác AI | **1** | **7.7%** | Lo ngại |
| Giải thích lan man, thiếu hướng dẫn cụ thể | **1** | **7.7%** | Đề xuất cải tiến UX |
| Quan tâm đến việc đảm bảo sức khỏe | **1** | **7.7%** | Kỳ vọng / Cân nhắc |
| Sở thích ăn uống | **1** | **7.7%** | Ý kiến cá nhân *(không suy diễn churn)* |

### 15.4. Trạng thái rà soát quyền riêng tư trên dữ liệu mở (`Privacy Transparency` — `OD-01 APPROVED`)
- **Xác nhận thủ công của Project Owner (`PO Attestation` — `14/12/2026`):** Project Owner xác nhận đã hoàn tất rà soát thủ công các ô văn bản mở (`SQ-03b`, `SQ-14`, `SQ-15`) trên toàn bộ `22` phản hồi khảo sát chính thức; không phát hiện thông tin nhận dạng trực tiếp rõ ràng trong phạm vi nội dung mở đã rà soát.
- **Kiểm tra tự động cục bộ (`Automated Screening`):** Bộ quét regex cục bộ trên cả `3` cột mở trả về `Flags = NONE` *(chỉ mang tính sàng lọc bổ trợ, không thay thế rà soát thủ công của PO)*.
- **Giới hạn minh bạch bắt buộc:** Xác nhận `OD-01` là căn cứ để đóng `AC-S2-01` ở trạng thái **`PASS`**, nhưng tài liệu **không** tuyên bố ẩn danh tuyệt đối, **không** bảo đảm khử định danh tuyệt đối và **không** khẳng định tuân thủ pháp lý đã được kiểm chứng độc lập.

---

## 16. Hypothesis Validation

> **Giới hạn bắt buộc:** Khảo sát người dùng **KHÔNG** phải bằng chứng chứng minh: (1) độ chính xác kỹ thuật của AI, (2) độ chính xác của công thức dinh dưỡng, (3) tính an toàn y tế, (4) khả năng giữ chân người dùng thực tế, (5) tính khả thi hạ tầng/chi phí, hay (6) tuân thủ pháp luật. Trạng thái `Supported` bên dưới chỉ mang nghĩa *được hỗ trợ ở mức khám phá trên ý định tự báo cáo của mẫu `n = 22`*.

### 16.1. Bảng kiểm chứng toàn bộ giả thuyết & giả định nguồn (`5` mức trạng thái)

| Hypothesis ID | Câu hỏi liên quan | Bằng chứng & Mẫu số | Trạng thái | Diễn giải, Giới hạn & Hàm ý sản phẩm |
|---|---|---|---|---|
| **`HYP-01`** | `SQ-05`, `SQ-06` (`PP-01`, `PP-02`) | `SQ-05`: `8/19` (`42.1%`) khó tách món Việt, `3/19` (`15.8%`) khó đổi bát/tô; `SQ-06` Dataset A: `PP-01` `4/17` (`23.5%`), `PP-02` `5/19` (`26.3%`) khó cao (Dataset B: `PP-01` `4/10` = `40.0%`; `PP-02` `5/12` = `41.7%`). | **`Partially Supported`** | Có tín hiệu về cấu trúc món Việt đa thành phần nhưng cường độ khó khăn tự báo cáo chưa cao, trong mẫu có `0/22` dùng ứng dụng/sổ ghi chép trong 6 tháng gần đây (`SQ-04`). Hàm ý: giữ quy đổi khẩu phần thân thiện, không mặc định người dùng đã quen cân gram. |
| **`HYP-02`** | `SQ-06` (`PP-03`, `PP-04`), `SQ-08`, `SQ-10a`, `SQ-14` | `SQ-08`: chỉ `2/13` (`15.4%`) thấy dữ liệu hiện tại chưa đáng tin; `SQ-10a`: `10/22` (`45.5%` `L1`; `10/21 = 47.6%` `L2`) tăng tin tưởng, nhưng `3/22` (`13.6%`) giảm tin tưởng vì thấy thiếu; `SQ-14`: `3/9` đề cập độ chính xác & minh bạch. | **`Partially Supported`** | Minh bạch nguồn là điểm cộng thực tế (`SQ-10a`, `SQ-14`), nhưng hiển thị thiếu dữ liệu (`null`) phải có giải thích tích cực để không phản tác dụng. |
| **`HYP-03`** | `SQ-07`, `SQ-09`, `SQ-15` | `SQ-09` (`L1`): `15/22` (`68.2%`) chọn chấp nhận AI + xác nhận khẩu phần *(mẫu số `L2`/`L3`/`L4` xem Mục 12.1)*; `SQ-07`: `8/14` (`57.1%`, trong `14` người muốn ghi hằng ngày) kỳ vọng `<= 1 phút`; `SQ-15`: `4/13` phản hồi thực chất ngại tốn thời gian/phiền. | **`Supported`** | Tín hiệu thuận chiều ở mức ý định tự báo cáo đối với cơ chế Human-in-the-Loop, kèm điều kiện thao tác nhanh gọn. Chưa kiểm chứng hành vi thực trên UI (`HM-UI-001`, `G2 Beta`). |
| **`HYP-04`** | `SQ-04`, `SQ-06` (`PP-05`), `SQ-11`, `SQ-14`, `SQ-15` | `SQ-04`: `0/22` dùng app/ghi chép trong 6 tháng gần đây; `SQ-06` `PP-05`: `3/17` (`17.6%`) khó cao; `SQ-15`: `4/13` nêu tốn thời gian/phiền; `SQ-14`: `2/9` muốn theo dõi liên tục & biểu đồ. | **`Inconclusive`** | Do `0/22` đang theo dõi gần đây, chưa đủ bằng chứng về nguyên nhân bỏ dở thói quen; cần đo retention thực tế tại `G2 Beta` (`SM-08`). |
| **`HYP-05`** | `SQ-06` (`PP-07`), `SQ-13b`, `SQ-13c`, `SQ-14`, `SQ-15` | `SQ-13b`: `7/22` (`31.8%` `L1`; `7/20 = 35.0%` `L2`) quan ngại; `SQ-13c`: **`19/22` (`86.4%`) người duy nhất** chọn 1 cơ chế bảo vệ dữ liệu; `SQ-15`: `2/13` nêu quyền riêng tư/bảo mật; `SQ-14`: `1/9` muốn hạn chế thu thông tin cá nhân. | **`Partially Supported`** | Quan ngại cảm nhận chưa quá cao nhưng một phần người trả lời chọn quyền xem/xuất/xóa (`9/22`) và không lưu ảnh gốc (`6/22`). Giữ tuyệt đối `SEC01–SEC11`. |
| **`HYP-06`** | `SQ-12a`, `SQ-12b`, `SQ-15` | `SQ-12a`: `14/22` (`63.6%` `L1`) / `14/20` (`70.0%` `L2`) quan tâm `F09` có giới hạn an toàn; `SQ-12b`: `13/22` (`59.1%` `L1`) chấp nhận hạn mức `3` lượt/ngày *(trong `13` người chọn phương án áp dụng là `13/13` ở `L3`, `12/12` ở `L4` — mẫu số nhỏ)*; `SQ-15`: `1/13` lo giải thích lan man. | **`Supported`** | Mức quan tâm tự báo cáo ở mức khám phá kể cả khi có giới hạn hạn mức; chưa đo hành vi hỏi đáp thực tế. Yêu cầu câu trả lời ngắn gọn, có hướng dẫn phổ thông rõ ràng và vẫn bị khóa sau `F01–F08` + AI Safety Gate. |
| **`HYP-07`**, **`HYP-08`** | — | Ngoài phạm vi khảo sát người dùng. | **`Not Tested`** | Thuộc `HM-BA-007` (công thức `F03`) và Technical POC (`HM-POC-002..004`). |
| **`AUD-HYP-01`** | `SQ-02a`, `SQ-03a`, `SQ-05`, `SQ-06` | `9/14` (`64.3%`) `SEG-01` ăn chủ yếu cơm nhà (`13/22 = 59.1%` toàn mẫu); `SQ-05` `8/19` (`42.1%`, `n_clean`) khó tách món Việt. | **`Partially Supported`** | Dữ liệu trong mẫu này không hỗ trợ giả định `SEG-01` chủ yếu ăn ngoài quán (`SEG-01` `n = 14`, mẫu nhỏ); giữ nguyên phân khúc và đề xuất cân nhắc **nhóm cơm nhà** trong `F04`. |
| **`AUD-HYP-02` / `ASM-02`** | `SQ-02a`, `SQ-13a` | `12/22` (`54.5%` `L1`) · `12/20` (`60.0%` `L2`) · `11/18` (`61.1%` `L4`) chọn chấp nhận Web-first; **`8/22` (`36.4%` `L1`) / `8/20` (`40.0%` `L2`) chọn bất tiện/không dùng**; `SEG-01` chia đôi `7/14` vs `7/14`. | **`Partially Supported`** | Rào cản Web-first lớn hơn giả định ở `SEG-01`; không khẳng định Web-first đã kiểm chứng thành công; cần tối ưu Mobile Web UX trong MVP. |
| **`AUD-HYP-03`** | `SQ-07`, `SQ-09` | Xem `HYP-03`; trong `SEG-01` (`n = 14`): `11/14` (`78.6%`) chọn phương án chấp nhận ở `SQ-09`. | **`Supported`** | Tín hiệu thuận chiều ở cấp ý định tự báo cáo; cần kiểm thử UX nguyên mẫu. |
| **`AUD-HYP-04` / `ASM-01`** | `SQ-03b` | `18/22` nêu đa dạng món Việt + cơm nhà (gồm `F7`: *Sườn xào chua ngọt, Canh xương, Gà luộc*). | **`Inconclusive`** | Có danh sách ưu tiên ban đầu cho `OQ-04`, nhưng chưa đo tỷ lệ phủ bữa ăn thật toàn tuần và chưa xác minh bảng dinh dưỡng chuẩn. |
| **`AUD-HYP-05` / `ASM-03`** | `SQ-10b`, `SQ-10c`, `SQ-12b` | Hạn mức `2` ảnh/ngày: `11/22` (`50.0%` `L1`) chấp nhận (`SQ-10b`); hạn mức `3` lượt chat/ngày: `13/22` (`59.1%` `L1`) chấp nhận (`SQ-12b`). Phản ứng khi AI lỗi kỹ thuật (`SQ-10c`, đo **riêng**, không gộp với quota): `6/22` (`27.3%` `L1`) tiếp tục nhập tay so với `11/22` (`50.0%` `L1`) bỏ bữa hoặc ngừng dùng; trong `17` người chọn phương án áp dụng (`L3`) là `6/17` so với `11/17`. | **`Partially Supported`** | Quota được chấp nhận ở mức ý định tự báo cáo bởi một phần mẫu; phản ứng với quota và với lỗi kỹ thuật được đo tách biệt và không gộp thành một kết luận; phản ứng khi AI lỗi là điểm rủi ro UX cần theo dõi (không chứng minh độ tin cậy của AI). |
| **`AUD-HYP-06`** | `SQ-10a`, `SQ-12a`, `SQ-13b`, `SQ-13c` | Minh bạch nguồn (`10/22 = 45.5%` `L1`), `F09` (`14/22 = 63.6%` `L1`), quan ngại riêng tư (`7/22 = 31.8%` `L1`), chọn cơ chế kiểm soát (`19/22 = 86.4%` `L1`). | **`Partially Supported`** | Ghi nhận sự khác biệt về tỷ lệ lựa chọn tự báo cáo giữa các cơ chế minh bạch và kiểm soát dữ liệu. |
| **`AUD-HYP-07`** | `SQ-02b`, `SQ-09`, `SQ-11`, `SQ-12a` | Nhóm có yếu tố `SEG-03` (`n=8`): `8/8` chọn phương án chấp nhận ở `SQ-09`, `6/7` chọn `F03` (`SQ-11`, `n_clean = 7`); `SEG-04` (`n=11`): `9/11` quan tâm `F09` (`SQ-12a`); `SEG-02` chỉ `n=3`. | **`Inconclusive`** | Chồng lấn thuộc tính phụ và cỡ mẫu `SEG-02` quá nhỏ nên chưa đủ bằng chứng kết luận khác biệt sâu giữa các phân khúc. |
| **`ASM-04`**, **`ASM-05`** | — | Năng lực Solo Dev & chọn 1 AI Runtime Provider. | **`Not Tested`** | Đánh giá qua Technical POC và mốc checkpoint `12/01/2027`. |

### 16.2. Đối chiếu `SM-01` cho 7 Pain Points (`PP-01..PP-07`)
- **`7/7` pain points đã có dữ liệu kiểm chứng sơ bộ từ `n = 22` (`SM-01`):**
  - Theo ngưỡng `SQ-06` thuần trên Dataset A (`n = 22`): tỷ lệ chọn mức `[1–2]` trên `n_exp = 17–19` tùy hàng nằm trong khoảng `68.4%–83.3%` (tỷ lệ khó cao `[3–4]`: `16.7%–31.6%`) → cả 7 `PP` ở mức `Not Supported` ở mức khó khăn cao.
  - Theo đánh giá tổng hợp đa câu hỏi (`SQ-05`, `SQ-06` + độ nhạy Dataset B, `SQ-13a`, `SQ-14`, `SQ-15`): **`PP-01`, `PP-02`, `PP-03`, `PP-04`, `PP-06`** ở mức **`Mixed`** (có tín hiệu thực tế nhưng chưa đồng thuận cao trên toàn mẫu), còn **`PP-05`** và **`PP-07`** ở mức **`Not Supported` trên `SQ-06` / có tín hiệu chọn lọc ở câu mở & `SQ-13c` (`Mixed` yếu)**.

---

## 17. MVP Feature Traceability

### 17.1. Đánh giá 9 nhóm chức năng MVP (`F01–F09` — giữ nguyên phạm vi, không xếp hạng gộp khác thang đo)

| Mã | Chức năng MVP | Loại bằng chứng | Tóm tắt bằng chứng & ranh giới | Khuyến nghị phạm vi |
|---|---|---|---|---|
| **`F01`** | Authentication & Authorization | `Security requirement` + `Indirect survey evidence` | Nền tảng bắt buộc (`SEC01–SEC02`); hỗ trợ trực tiếp quyền xem/xuất/xóa tài khoản (`9/22 = 40.9%` tại `SQ-13c`). | **Giữ nguyên** — không loại bỏ bảo mật vì không đo như tính năng chọn |
| **`F02`** | Health Profile | `Technical dependency` + `Indirect survey evidence` | Cần thiết để tính `F03` (`10/20 = 50.0%`); thu tối thiểu trường cơ bản theo `SQ-14`/`SQ-15` (hạn chế nhập thông tin cá nhân). | **Giữ nguyên** — không thu CCCD, địa chỉ, hồ sơ bệnh án |
| **`F03`** | Health Calculator (BMI/BMR/TDEE) | `Direct survey evidence` | Cao nhất trong `SQ-11` (`10/20 = 50.0%` `n_clean`; `6/7` ở nhóm có đặc điểm phụ `SEG-03`, `n_clean = 7`); được nhắc thêm ở `SQ-14` (`1/9` theo dõi BMI). | **Giữ nguyên** — ưu tiên giá trị nhanh lúc onboarding; công thức chờ `HM-BA-007` |
| **`F04`** | Vietnamese Food Database | `Direct survey evidence` | `6/20` (`30.0%`) tại `SQ-11`; `18/22` cung cấp món Việt (`SQ-03b`); `10/22` (`45.5%` `L1`) tăng tin tưởng nhờ nguồn (`SQ-10a`). | **Giữ nguyên** — ưu tiên cơm nhà + món Việt phổ biến trong tập `50` NL / `20` món |
| **`F05`** | AI Food Scanner | `Direct survey evidence` *(ý định)* + `Insufficient evidence` *(độ chính xác)* | `15/22` (`68.2%` `L1`) chọn chấp nhận AI + xác nhận (`SQ-09`); `11/22` (`50.0%` `L1`) chấp nhận hạn mức `2` ảnh/ngày (`SQ-10b`); `11/22` (`50.0%` `L1`) chọn bỏ bữa/ngừng dùng khi AI lỗi (`SQ-10c`; `11/17 = 64.7%` trong `L3`). | **Giữ nguyên** — bắt buộc xác nhận khẩu phần + manual fallback mượt; kiểm chứng độ chính xác tại `POC-AI-01..02` |
| **`F06`** | Nutrition Diary | `Direct survey evidence` + `Technical dependency` | `4/20` (`20.0%`) tại `SQ-11`; là kho lưu `nutrientSnapshot` từ `F05`/nhập tay. | **Giữ nguyên** — tối giản thao tác ghi bữa |
| **`F07`** | Weight Tracking | `Direct survey evidence` + `Business assumption` | `1/20` (`5.0%`) tại `SQ-11` (`RAW 2/22`); `2/9` nêu quản lý cân nặng tại `SQ-14`. | **Giữ nguyên** — triển khai gọn nhẹ, không mở rộng |
| **`F08`** | Health Dashboard | `Direct survey evidence` + `Business assumption` | `1/20` (`5.0%`) tại `SQ-11` (`RAW 2/22`); `2/9` nêu theo dõi liên tục & biểu đồ tại `SQ-14`. | **Giữ nguyên** — giao diện tổng quan tối giản |
| **`F09`** | AI Health Assistant | `Direct survey evidence` *(mức quan tâm khái niệm)* + `Insufficient evidence` *(an toàn y tế)* | `14/22` (`63.6%` `L1`) quan tâm (`SQ-12a`); `13/22` (`59.1%` `L1`) chấp nhận `3` lượt/ngày (`SQ-12b`). | **Giữ nguyên ràng buộc:** làm **sau `F01–F08`** và **chỉ mở công khai khi vượt AI Safety Gate** |

### 17.2. Ma trận truy vết Research Findings (`RF-01..RF-12`) ↔ ID nguồn

| Finding ID | Tóm tắt phát hiện | `SQ/GF` | `RQ` | `SEG` | `PP` / `RC` | `HYP` / `AUD-HYP` / `ASM` / `BO` / `SM` | `F01–F09` |
|---|---|---|---|---|---|---|---|
| **`RF-01`** | Mẫu nghiêng `SEG-01` (`14/22 = 63.6%`), `SEG-02` nhỏ (`3/22 = 13.6%`), phụ `SEG-04` (`11/22 = 50.0%`) & `SEG-03` (`8/22 = 36.4%`). | `SQ-02` (`GF-02`, `GF-03`) | `RQ-01` | `SEG-01..05` | — | `BO-01`, `AUD-HYP-07` | — |
| **`RF-02`** | Trong 6 tháng gần đây `0/22` dùng app/sổ theo dõi; `18/22` (`81.8%`) không theo dõi (`9/22`) hoặc ước lượng trong đầu (`9/22`). | `SQ-04` (`GF-06`) | `RQ-01`, `RQ-02` | `SEG-01`, `SEG-02` | `PP-05` | `HYP-04`, `BO-01` | `F06`, `F07` |
| **`RF-03`** | `13/22` (`59.1%`) ăn chủ yếu cơm nhà (`9/14 = 64.3%` trong `SEG-01`); danh sách món phổ biến nổi bật cơm/cơm nhà, bánh mì, phở, xôi, món mặn gia đình (gồm `F7`). | `SQ-03` (`GF-04`, `GF-05`) | `RQ-01`, `RQ-03` | `SEG-01`, `SEG-04` | `PP-01` | `AUD-HYP-01`, `AUD-HYP-04`, `ASM-01`, `OQ-04` | `F04` |
| **`RF-04`** | `SQ-05` ghi nhận `42.1%` (`8/19`) khó tách món Việt; `SQ-06` Dataset A có `[3–4]` từ `16.7%–31.6%` trên `n_exp = 17–19` (`PP-03 > PP-04 > PP-02`), còn Dataset B dịch `PP-02`, `PP-03`, `PP-04` sang `Mixed`. | `SQ-05`, `SQ-06` (`GF-07`, `GF-08`) | `RQ-02`, `RQ-04` | `SEG-01`, `SEG-02` | `PP-01..07` *(không khẳng định `RC`)* | `SM-01`, `OQ-03`, `HYP-01` | `F04`, `F05`, `F06` |
| **`RF-05`** | `15/22` (`68.2%` `L1`) chọn chấp nhận AI ảnh + xác nhận khẩu phần; `8/14` (`57.1%`, trong `14` người muốn ghi hằng ngày) kỳ vọng `<= 1 phút/bữa`; `SQ-15` có `4/13` ngại tốn thời gian/phiền. | `SQ-07`, `SQ-09`, `SQ-15` (`GF-09`, `GF-11`, `GF-22`) | `RQ-05` | `SEG-01`, `SEG-03` | `PP-04`, `PP-05` | `HYP-03`, `AUD-HYP-03`, `OQ-05`, `BO-02` | `F05`, `F06` |
| **`RF-06`** | `SQ-11` (`n_clean = 20`): chọn nhiều hơn ở `F03` (`10/20 = 50.0%`) và `F04` (`6/20 = 30.0%`), thấp hơn ở `F06` (`4/20 = 20.0%`), `F07` (`1/20 = 5.0%`), `F08` (`1/20 = 5.0%`); `SQ-14` (`n_subst = 9`) bổ trợ chủ đề quản lý cân nặng (`2/9`) & thống kê (`2/9`). | `SQ-11`, `SQ-14` (`GF-15`, `GF-21`) | `RQ-08` | `SEG-03`, `SEG-04` | `PP-05` | `AUD-HYP-07`, `BO-03` | `F03`, `F04`, `F06`, `F07`, `F08` |
| **`RF-07`** | Hạn mức `2` ảnh/ngày: `11/22` (`50.0%` `L1`) chấp nhận; phản ứng khi AI lỗi (`SQ-10c`, đo riêng): `6/22` (`27.3%` `L1`) tiếp tục nhập tay so với `11/22` (`50.0%` `L1`) bỏ bữa/ngừng dùng (`L3`: `6/17` so với `11/17`). | `SQ-10b`, `SQ-10c` (`GF-13`, `GF-14`) | `RQ-06` | `SEG-01` | `PP-05` | `AUD-HYP-05`, `ASM-03`, `BO-03` | `F05`, Cross-cutting (Quota/Fallback) |
| **`RF-08`** | `SQ-10a`: `10/22` (`45.5%` `L1`; `10/21 = 47.6%` `L2`) tăng tin tưởng nhờ nguồn, `3/22` (`13.6%`) giảm tin tưởng vì thấy thiếu; `SQ-14` có `3/9` yêu cầu chính xác & minh bạch; `SQ-08` có `11/13` thấy số liệu hiện tại ổn/đáng tin. | `SQ-08`, `SQ-10a`, `SQ-14` (`GF-10`, `GF-12`, `GF-21`) | `RQ-04`, `RQ-06` | `SEG-01` | `PP-03`, `PP-04` | `HYP-02`, `AUD-HYP-06`, `BO-02` | `F04`, `F06` |
| **`RF-09`** | Web-first (`SQ-13a`): `12/22` (`54.5%` `L1`) · `12/20` (`60.0%` `L2`) chọn chấp nhận, nhưng `8/22` (`36.4%` `L1`) · `8/20` (`40.0%` `L2`) chọn bất tiện/không dùng; `SEG-01` chia đôi `7/14` vs `7/14`. | `SQ-13a` (`GF-18`) | `RQ-07` | `SEG-01`, `SEG-02` | `PP-06` | `AUD-HYP-02`, `ASM-02`, `BO-03` | Web-first MVP |
| **`RF-10`** | Quan ngại cảm nhận trung bình (`7/22 = 31.8%` `L1`), nhưng **`19/22` (`86.4%`) người duy nhất** chọn 1 cơ chế bảo vệ dữ liệu (`9` xem/xuất/xóa, `6` không lưu ảnh gốc, `4` đồng ý rõ); `SQ-14` (`1/9`) & `SQ-15` (`2/13`) nhấn mạnh hạn chế thu thông tin cá nhân & bảo mật. | `SQ-13b`, `SQ-13c`, `SQ-14`, `SQ-15` (`GF-19..22`) | `RQ-09` | `SEG-01..04` | `PP-07` | `HYP-05`, `AUD-HYP-06`, `BO-04` | Cross-cutting (Privacy/Consent/Data Rights), gián tiếp `F01`/`F02` |
| **`RF-11`** | `14/22` (`63.6%` `L1`) quan tâm `F09` có giới hạn an toàn và `13/22` (`59.1%` `L1`) chấp nhận `3` lượt/ngày; `SQ-15` (`1/13`) cảnh báo tránh giải thích lan man. | `SQ-12a`, `SQ-12b`, `SQ-15` (`GF-16`, `GF-17`, `GF-22`) | `RQ-10` | `SEG-01`, `SEG-04` | `PP-07` | `HYP-06`, `AUD-HYP-05`, `ASM-03`, `BO-04` | `F09` *(chịu safety gate)* |
| **`RF-12`** | Chất lượng dữ liệu ghi nhận `3` xung đột `SQ-05`, `2` xung đột `SQ-11`, `9/22` straight-lining `SQ-06`, `1` token phi thực phẩm `SQ-03b`, đối chiếu xong `16`/`16` phản hồi mở và Pilot Testing = `NOT RUN` (`Controlled Exception`). | `SQ-03b`, `SQ-05`, `SQ-06`, `SQ-11`, `SQ-14`, `SQ-15` | — | Toàn mẫu | — | `BO-01` *(toàn vẹn bằng chứng)* | — |

---

## 18. Product and UX Recommendations

*(Không thiết kế giao diện, wireframe, design system hay User Personas trong tài liệu này. Mọi đề xuất giữ nguyên phạm vi MVP `F01–F09`, không khẳng định calo chính xác tuyệt đối từ ảnh và không coi phản hồi khảo sát là bằng chứng kỹ thuật/an toàn y tế.)*

| Khía cạnh UX | 1. Survey Evidence (`SQ` / `RF`) | 2. UX Recommendation | 3. Existing Approved Decision | 4. Decision Requiring PO Approval |
|---|---|---|---|---|
| **Navigation** | `SQ-11` (`n_clean = 20`: `F03` `10/20`, `F04` `6/20`, `F06` `4/20`), `SQ-04` (`0/22` dùng app/sổ ghi chép trong 6 tháng gần đây) · `RF-02`, `RF-06` | Đặt lối tắt nổi bật tới `F03` (Tính chỉ số), `F04`/`F05` (Tra cứu/Quét món Việt) ngay màn hình chính; giữ cấu trúc điều hướng phẳng, ít tầng. | Web-first MVP (`F01–F08` trước `F09`). | Duyệt cấu trúc thanh điều hướng ở Phase 4 (`HM-UI-001`). |
| **Mobile Responsive** | `SQ-13a` (`8/22 = 36.4%` `L1`; `8/20 = 40.0%` `L2` chọn bất tiện/không dùng; `SEG-01`: `7/14` vs `7/14`) · `RF-09` | Ưu tiên cao trải nghiệm Mobile Web responsive (thao tác 1 tay, tải nhẹ, nút bấm lớn) để giảm ma sát khi chưa có app V3. | Web-first MVP; Mobile ở V3. | Xác nhận ưu tiên thiết kế Mobile-first responsive tại `HM-UI-001`. |
| **Meal Logging Workflow** | `SQ-03a` (`13/22` chủ yếu cơm nhà), `SQ-07` (`8/14` trong số người muốn ghi hằng ngày kỳ vọng `<= 1 phút`), `SQ-15` (`4/13` ngại tốn thời gian/phiền) · `RF-03`, `RF-05` | Tối giản số bước ghi bữa ăn; hỗ trợ chọn nhanh nhóm "cơm nhà" (cơm + món mặn + rau) và danh sách món gần đây để giảm ma sát lặp lại. | `F04` (`50` NL + `20` món) & `F06` Nutrition Diary. | Chốt danh sách `20` món ưu tiên gồm nhóm cơm nhà trong `HM-BA-009` / `POC-DATA`. |
| **AI Confirmation** | `SQ-09` (`8/22` chấp nhận *nếu nhanh gọn*, `7/22` chọn *phù hợp*; `L1`), `SQ-14` (`3/9` chính xác & minh bạch) · `RF-05` | Gói màn hình xác nhận gọn trên 1 khung nhìn: tên món, khoảng khẩu phần gợi ý, nút tăng/giảm nhanh và ghi chú rõ *ảnh chỉ là ước tính tham khảo*. | Bắt buộc người dùng xác nhận/sửa khẩu phần trước khi lưu (`SM-04`). | Duyệt nguyên mẫu luồng xác nhận tại `HM-UI-001`. |
| **Portion Editing** | `SQ-05` (`8/19` khó tách món Việt, `3/19` khó đổi bát/tô; `n_clean = 19`) · `RF-04` | Hiển thị mặc định đơn vị quen thuộc có căn cứ (bát/tô/đĩa/phần) song song ô nhập gram trực tiếp; cho phép bật/tắt dầu mỡ, nước chấm. | Quy đổi có căn cứ hoặc nhập gram; Backend tính từ DB tin cậy (`D03`). | Duyệt bảng quy đổi bát/tô/đĩa tại `HM-BA-008` / `POC-DATA`. |
| **Manual Fallback** | `SQ-10b` (`11/22` `L1` chấp nhận hạn mức 2 ảnh + nhập tay), **`SQ-10c` (`11/22` `L1` bỏ bữa/ngừng dùng khi AI lỗi; `11/17` trong `L3`)** · `RF-07` | Chuyển mượt 1 chạm từ màn hình lỗi/hết lượt AI sang tìm nhanh món Việt kèm gợi ý top món phổ biến, bảo toàn ngữ cảnh bữa ăn đang ghi. | Manual fallback bắt buộc (`POC-AI-06`). | Chốt luồng chuyển fallback chi tiết tại `HM-BA-006`. |
| **Nutrition Source Transparency** | `SQ-10a` (`10/22` tăng tin tưởng; `3/22` giảm tin tưởng khi thấy thiếu; `L1`), `SQ-14` (`3/9` chính xác & minh bạch) · `RF-08` | Hiển thị nhãn nguồn ngắn gọn (USDA CC0 / công thức tham chiếu) và diễn giải giá trị `null` tích cực (*"Chưa có dữ liệu xác minh — hệ thống không tự ước đoán"*); không khẳng định calo tuyệt đối từ ảnh. | Lưu `null`, không thay bằng `0`, lưu `nutrientSnapshot`. | Duyệt thông điệp hiển thị `null` & giới hạn AI tại `HM-BA-008` / `HM-UI-001`. |
| **Privacy Controls** | `SQ-13c` (`19/22` chọn 1 cơ chế bảo vệ), `SQ-14` (`1/9` hạn chế nhập thông tin cá nhân), `SQ-15` (`2/13` lo bảo mật) · `RF-10` | Tối giản hóa biểu mẫu đăng ký/hồ sơ (`F01`/`F02`), đặt trang quản lý quyền xem/xuất/xóa dữ liệu & consent dễ tìm, nhắc ngắn *"Ảnh không lưu mặc định"* tại màn hình tải ảnh. | Cross-cutting Consent, Data Rights, `SEC01–SEC11`, không thu CCCD/bệnh án. | Chốt luồng consent & data rights tại `HM-BA-006`. |
| **Accessibility** | `SQ-02b` (`1/22` gặp bất tiện giao diện), `SQ-14` (`1/9` giao diện đơn giản) · `RF-01` | Bảo toàn đầy đủ 5 tiêu chí Baseline Accessibility (tiếng Việt tự nhiên, responsive, cỡ chữ/tương phản tốt, bàn phím cơ bản, consent dễ đọc). | Baseline Accessibility bắt buộc cho toàn bộ Web MVP (`R05`). | Không đổi. |
| **Loading States** | `SQ-07` (`8/14` trong nhóm muốn ghi hằng ngày kỳ vọng `<= 1 phút`; `L1`: `8/22`), `SQ-10c` (`11/22` `L1` bỏ bữa/ngừng dùng khi AI gián đoạn) · `RF-07` | Hiển thị trạng thái đang phân tích ảnh rõ ràng kèm nút *"Chuyển sang chọn món thủ công ngay"* nếu người dùng không muốn chờ. | Mục tiêu latency `p95 <= 15s` (`POC-AI-04`). | Chốt thời điểm hiện nút chuyển nhập tay tại `HM-BA-006`. |
| **Empty States** | `SQ-04` (`0/22` dùng app/sổ ghi chép trong 6 tháng gần đây), `SQ-07` (`7/22` chưa muốn ghi hằng ngày) · `RF-02` | Khi chưa có dữ liệu nhật ký, hướng dẫn bước đầu bằng hành động giá trị ngay (`Tính BMI/TDEE` hoặc `Tra nhanh 1 món Việt quen thuộc`). | `F02`, `F03`, `F04`, `F08`. | Duyệt kịch bản onboarding đầu tiên tại `HM-BA-006`. |
| **Error States** | `SQ-10c` (`2/22` ngừng dùng, `9/22` bỏ bữa khi AI lỗi; `L1`), `SQ-15` (`1/13` thiếu tin AI; `1/13` giải thích lan man) · `RF-07`, `RF-11` | Thông báo lỗi ngắn gọn bằng tiếng Việt, nêu rõ bước tiếp theo (chọn món thủ công), bảo toàn dữ liệu đang nhập; câu trả lời `F09` (khi mở) phải súc tích, không lan man và giữ nguyên chuyển hướng `115`. | `POC-AI-06`, `F09` Safety Gate & `115`. | Chốt bộ thông báo lỗi chuẩn tại `HM-BA-006` / `HM-BA-008`. |
| **Dashboard Priorities** | `SQ-11` (`n_clean = 20`: `F08` `1/20`, `F07` `1/20` vs `F03` `10/20`), `SQ-14` (`2/9` theo dõi liên tục & biểu đồ; `2/9` quản lý cân nặng) · `RF-06` | Thiết kế `F08` tối giản: thẻ tổng năng lượng ngày so với mục tiêu `F03`, nút ghi nhanh bữa ăn, và đường xu hướng cân nặng gọn nhẹ (không nhồi chỉ số phức tạp). | `F08` chỉ tính từ dữ liệu đã xác nhận, không bịa số thiếu. | Duyệt danh sách thẻ cốt lõi của `F08` tại `HM-UI-001`. |

---

## 19. Research Limitations

1. **Exploratory Sample:** Nghiên cứu mang tính khám phá ban đầu cho phạm vi V1 MVP (`18+`), **không đại diện cho toàn bộ người trưởng thành Việt Nam** và **không kiểm chứng nhu cầu, hành vi hay yêu cầu an toàn cho trẻ em, vị thành niên hoặc người giám hộ**.
2. **Sample Size Limitations (`n = 22`):** Tuy vượt ngưỡng `5–10` người dự kiến, cỡ mẫu `22` vẫn quá nhỏ để kiểm định thống kê hay kết luận **product-market fit**.
3. **Recruitment Bias:** Tuyển mẫu theo Convenience Sampling qua mạng lưới PO tạo độ tập trung cao ở nhân viên văn phòng (`14/22`, `63.6%`) và `0/22` người đang dùng app/sổ ghi chép dinh dưỡng trong 6 tháng gần đây.
4. **Segment Imbalance:** `SEG-02` (`n = 3`) và `SEG-05` (`n = 1`) rất nhỏ so với `SEG-01` (`n = 14`), không đủ căn cứ thống kê để so sánh sâu giữa các phân khúc.
5. **Self-Reported Behavior:** Toàn bộ số liệu phản ánh **ý kiến và ý định tự khai báo**, không đồng nghĩa với hành vi sử dụng thực tế hằng ngày.
6. **Response Inconsistency & Straight-lining:** Xuất hiện `3` xung đột `SQ-05`, `2` xung đột `SQ-11`, `9/22` (`40.9%`) straight-lining ở `SQ-06` (làm kết luận `PP-02`, `PP-03`, `PP-04` nhạy giữa Dataset A và B), `2` lệch nhẹ chéo câu và `1` token phi thực phẩm tại `SQ-03b`.
7. **Missing Pilot Evidence (`NOT RUN` — `Controlled Exception`):** Chưa thực hiện Pilot Testing `1–2` người trước phát hành, không có dữ liệu đo thời lượng hoàn thành thực tế và chưa kiểm thử thực địa lưới `7×7` trên điện thoại; `22` phản hồi chính thức **không** thay thế cho Pilot Testing.
8. **Lack of Behavioral Validation:** Chưa kiểm thử khả năng hoàn thành tác vụ trên giao diện nguyên mẫu (thuộc Phase 4 `HM-UI-001`).
9. **Lack of Technical, Clinical & Legal Validation:** Khảo sát không chứng minh độ chính xác AI (`POC-AI-01..02`), độ chính xác công thức `F03` (`HM-BA-007`), an toàn y tế `F09` (`POC-AI-05`), chi phí `500.000 VNĐ/tháng` (`POC-AI-04`) hay tuân thủ Luật `91/2025/QH15` (`Pending Legal Review`).
10. **Lack of Longitudinal Research:** Khảo sát đo tại một thời điểm duy nhất, chưa đo được tỷ lệ giữ chân qua nhiều tuần (`SM-08` tại `G2 Beta`).

---

## 20. Inputs for User Personas (`HM-BA-004` — không tạo persona giả trong tài liệu này)

Các mục dưới đây bàn giao cho `HM-BA-004` theo **4 lớp bằng chứng tách biệt**. Tài liệu này **không** tạo persona; **không** gán thống kê toàn mẫu thành đặc điểm đã xác nhận của một phân khúc; và nhắc lại rằng các phân khúc không loại trừ lẫn nhau (`R01` của `HM-BA-002`) — `SEG-03`, `SEG-04`, `SEG-05` là đặc điểm phụ chồng lấn ghi nhận qua `SQ-02b`. Khi soạn `user-personas.md`, mỗi thuộc tính của persona phải gắn một trong bốn nhãn nguồn: `Riêng SEG-01`, `Riêng SEG-02`, `Toàn mẫu` hoặc `Unvalidated Hypothesis`.

### 20.1. Bằng chứng riêng của `SEG-01` (`SQ-02a`, `n = 14`; mẫu số = `14` người trong phân khúc)

| Chỉ báo | Kết quả trong `SEG-01` | Lưu ý |
|---|---:|---|
| Chủ yếu tự nấu/cơm gia đình (`SQ-03a`) | `9/14` (`64.3%`) | Đối chiếu toàn mẫu: `13/22` — không suy ra khác biệt giữa các phân khúc |
| Chọn phương án chấp nhận AI nhận diện + xác nhận khẩu phần (`SQ-09`) | `11/14` (`78.6%`) | Ý định tự báo cáo, chưa kiểm thử trên giao diện |
| Quan tâm `F09` có giới hạn an toàn (`SQ-12a`) | `9/14` (`64.3%`) | Khái niệm, chưa đo hành vi |
| Web-first: chấp nhận / bất tiện hoặc không dùng (`SQ-13a`) | `7/14` / `7/14` (`50.0%` / `50.0%`) | Phân hóa; chưa rõ nguyên nhân |
| Minh bạch nguồn làm tăng tin tưởng (`SQ-10a`) | `8/14` (`57.1%`) | Ý định tự báo cáo |
| Khó cao `[3–4]` ở `PP-03` (`SQ-06`) | `3/13` (`23.1%`, `n_exp = 13`) | Xem Mục 10.2; chỉ báo yếu |

### 20.2. Bằng chứng riêng của `SEG-02` (`SQ-02a`, `n = 3`; mẫu số = `3` người trong phân khúc)

- Chủ yếu tự nấu/cơm gia đình `1/3`; chọn phương án chấp nhận ở `SQ-09` `1/3`; quan tâm `F09` `1/3`; Web-first: `1/3` chấp nhận, `1/3` bất tiện/không dùng, `1/3` không chắc chắn.
- `SQ-06`: chỉ `2` người có trải nghiệm (`n_exp = 2`) và cả `2/2` chọn khó cao ở `PP-01` và `PP-02` (Mục 10.2).
- **Kết luận bắt buộc:** với `n = 3`, các số trên chỉ mang tính **mô tả**; không suy diễn xu hướng, không so sánh thống kê với `SEG-01` và không dùng làm cơ sở xây dựng persona. Điều kiện đổi `Lead Primary` ở `HM-BA-002` chưa thể đánh giá từ dữ liệu này.

### 20.3. Bằng chứng theo đặc điểm phụ chồng lấn (`SQ-02b`; không phải phân khúc loại trừ)

| Nhóm đặc điểm phụ (có thể trùng với `SEG-01`/`SEG-02`) | `SQ-09` chấp nhận | `SQ-12a` quan tâm `F09` | `SQ-13a` chấp nhận Web-first |
|---|---:|---:|---:|
| `SEG-03` (`n = 8`) | `8/8` | `6/8` | `6/8` |
| `SEG-04` (`n = 11`) | `7/11` | `9/11` | `8/11` |
| `SEG-05` (`n = 1`) | không đủ dữ liệu để diễn giải | — | — |

### 20.4. Bằng chứng toàn mẫu (`n = 22`) — **không** thuộc riêng phân khúc nào

- `0/22` dùng ứng dụng/trang web theo dõi hoặc ghi chép thủ công trong 6 tháng gần đây (`SQ-04`); `18/22` (`81.8%`) chọn không theo dõi (`9/22`) hoặc ước lượng cảm tính (`9/22`). Không kết luận về hành vi trong cả đời người dùng.
- `13/22` (`59.1%`) chủ yếu tự nấu/cơm gia đình (`SQ-03a`); danh sách món nhắc tới ở Mục 15.1.
- `SQ-07`: trong `14` người muốn ghi hằng ngày, `8/14` (`57.1%`) kỳ vọng `<= 1 phút/bữa`.
- `SQ-10c` (AI lỗi): `6/22` tiếp tục nhập thủ công, `11/22` bỏ bữa/ngừng dùng (`L1`).
- `SQ-15` (`n_subst = 13`): `4/13` nêu tốn thời gian/phiền; `SQ-13c`: `19/22` chọn một cơ chế kiểm soát dữ liệu.
- Các mục này chỉ là bối cảnh chung của mẫu thuận tiện; **không** gán cho một persona cụ thể khi chưa có cross-tab theo phân khúc với mẫu đủ lớn.

### 20.5. Giả thuyết chưa được kiểm chứng (`Unvalidated Hypothesis`) cần giữ nguyên nhãn trong `HM-BA-004`

- Nhân viên văn phòng (`SEG-01`) bị giới hạn thời gian nên cần ghi bữa ăn nhanh — khảo sát không đo bối cảnh công việc hay lịch làm việc; chỉ có dữ liệu `SQ-07` ở cấp toàn mẫu.
- Sinh viên (`SEG-02`) có khác biệt về tài chính, kỹ năng số hoặc thói quen ăn uống so với nhóm khác — không có câu hỏi đo và `n = 3`.
- `SEG-05` có nhu cầu hỗ trợ tiếp cận — chỉ `1/22` chọn đặc điểm này; không đủ để mô tả nhu cầu cụ thể.
- Khác biệt về ưu tiên chức năng giữa các phân khúc (`AUD-HYP-07`) — `Inconclusive`.
- Lý do `SEG-01` chia đôi về Web-first (`7/14` vs `7/14`) — chưa có dữ liệu về nguyên nhân.

---

## 21. Acceptance Criteria

Đối chiếu trung thực với [user-research-plan.md](./user-research-plan.md) Mục 10.2 (không tự đánh dấu `PASS` khi chưa có bằng chứng đầy đủ):

| Tiêu chí | Mô tả | Trạng thái | Bằng chứng, Phân biệt xác minh & Giới hạn |
|---|---|---|---|
| **Pilot Testing (`R02` Stage 1)** | Chạy thử `1–2` người trước phát hành | **`NOT RUN`** *(Controlled Exception: `PO Approved` — `OD-04`, `14/12/2026`)* | **Thực thi thực tế: `NOT RUN`** (không đổi sang `PASS`/`COMPLETED`/`VERIFIED`, không bịa dữ liệu thời lượng hay phản hồi pilot). **Quyết định quản trị:** PO phê duyệt ngoại lệ có kiểm soát cho vòng khám phá này và yêu cầu chạy pilot bắt buộc trước vòng nghiên cứu/UAT tiếp theo. |
| **`AC-S2-01`** | `5–10+` phản hồi hợp lệ (`>= 18`), có cả `SEG-01` & `SEG-02`, rà soát khử PII/dữ liệu nhạy cảm | **`PASS`** *(Automated Check + PO Attestation `OD-01`)* | **Kiểm chứng tự động:** `22` phản hồi hợp lệ (`SEG-01 = 14`, `SEG-02 = 3`), quét regex cục bộ `Flags = NONE`, `0` phản hồi thô trong repo. **Xác nhận thủ công của PO (`OD-01`, `14/12/2026`):** PO xác nhận hoàn tất rà soát thủ công `SQ-03b`, `SQ-14`, `SQ-15` trên cả `22` phản hồi, không phát hiện định danh trực tiếp rõ ràng *(không tuyên bố ẩn danh tuyệt đối hay tuân thủ pháp lý độc lập)*. |
| **`AC-S2-02`** | `user-research-findings.md` phản ánh `100%` dữ liệu thực do PO thu thập (`0` dữ liệu giả, `0` biểu đồ giả) | **`PASS`** *(Verified — Preserved)* | Toàn bộ số liệu và chủ đề khớp 100% CSV gốc (`42,959` B) qua đối chiếu 2 parser cục bộ và bảng tổng hợp PO đã xác nhận; `0` dữ liệu thô cá nhân trong repo. |
| **`AC-S2-03`** | Đầy đủ mẫu số thực tế (`L1..L4`), thiếu/không chắc/xung đột, định tính, so sánh phân khúc, `SM-01` & giả thuyết | **`PASS`** *(Verified — Preserved)* | Đầy đủ `SQ-01..SQ-15`, `RAW`/`CLEAN`, 4 cấp mẫu số, độ nhạy Dataset A/B (`pp`), bảng định tính cuối `SQ-03b`/`SQ-14`/`SQ-15`, `SM-01` và 5 mức Hypothesis Validation. |
| **`AC-S2-04`** | Nêu rõ giới hạn mẫu nhỏ, không khẳng định thị trường/root cause, không tự đổi phạm vi `F01–F09` | **`PASS`** *(Verified — Preserved)* | Đầy đủ 10 giới hạn tại Mục 19; giữ nguyên `F01–F09`, V1 MVP `18+`, Web-first, `500.000 VNĐ/tháng`, `F09` Safety Gate, `G1` trước `G2`. |
| **`AC-S2-05`** | PO nghiệm thu toàn bộ 3 tài liệu `HM-BA-003` trước khi sang `HM-BA-004` | **`PASS`** *(Explicit PO Final Human Acceptance — `OD-06`, `14/12/2026`)* | **Xác nhận của PO (`14/12/2026`):** PO ký nghiệm thu tường minh bộ `3` tài liệu (`user-research-plan.md`, `user-survey-questionnaire.md`, `user-research-findings.md`). *Giới hạn:* Không phải xác nhận y khoa, POC kỹ thuật, tuân thủ pháp lý hay phê duyệt phát hành production; tích hợp Git & Trello còn `Pending`. |

---

## 22. Conclusion

Nghiên cứu khám phá `HM-BA-003` Stage 2 từ `22` phản hồi chính thức ghi nhận một số **tín hiệu thuận chiều ở mức ý định tự báo cáo** (mẫu số mặc định `L1`, `n = 22`): chọn phương án chấp nhận AI Food Scanner kèm xác nhận khẩu phần (`SQ-09`: `15/22`), lựa chọn công cụ tính chỉ số `F03` và tra cứu món Việt `F04` (`SQ-11`, `n_clean = 20`: `10/20` và `6/20`), quan tâm khái niệm `F09` có giới hạn an toàn (`SQ-12a`: `14/22`) và chấp nhận hạn mức `2` ảnh / `3` chat (`SQ-10b`: `11/22`; `SQ-12b`: `13/22`). Đồng thời nghiên cứu nêu các điểm cần xử lý ở thiết kế UX và kiểm chứng tiếp theo: bữa cơm nhà chiếm tỷ trọng đáng kể (`SQ-03a`: `13/22`), `0/22` dùng ứng dụng/sổ ghi chép trong 6 tháng gần đây (`SQ-04`), phản ứng khi AI lỗi (`SQ-10c`: `11/22` chọn bỏ qua bữa/ngừng dùng so với `6/22` tiếp tục nhập thủ công) và ý kiến Web-first chia đôi ở `SEG-01` (`SQ-13a`: `7/14` vs `7/14`). Các kết quả này là bằng chứng khám phá từ mẫu thuận tiện, **không** chứng minh product-market fit, độ chính xác AI, an toàn y tế, khả năng giữ chân người dùng hay tuân thủ pháp lý.

Toàn bộ kết quả được trình bày trung thực với 4 cấp mẫu số, phân tích độ nhạy straight-lining, giới hạn nghiên cứu đầy đủ và giữ chặt kỷ luật phạm vi V1 MVP `F01–F09` (`18+`) cùng các cổng an toàn y tế/bảo mật. Tài liệu đã hoàn tất **Final Human Acceptance** của Project Owner ngày `14/12/2026` (`OD-01..OD-06 APPROVED`, `AC-S2-01..05 PASS`, `Pilot Testing = NOT RUN` kèm `Controlled Exception: PO Approved`); trạng thái tích hợp Git và đồng bộ Trello vẫn đang `Pending` chờ chỉ đạo tiếp theo của PO.

---

## 23. Open Questions and PO Decisions

Toàn bộ 6 quyết định `OD-01..OD-06` đã được Project Owner (Nguyễn Tiến Minh) phê duyệt chính thức ngày **`14/12/2026` (`2026-12-14`)** với xác nhận tường minh: *"Tôi xác nhận đã kiểm tra và phê duyệt toàn bộ OD-01 đến OD-06 của HM-BA-003, bao gồm ngoại lệ Pilot NOT RUN."*

| Mã | Trạng thái (`14/12/2026`) | Quyết định đã duyệt, Phạm vi & Lý do | Giới hạn áp dụng & Tác động bước tiếp theo |
|---|---|---|---|
| **`OD-01`** | **`APPROVED`** | **Manual Privacy Review:** PO xác nhận đã hoàn tất rà soát thủ công các ô văn bản mở (`SQ-03b`, `SQ-14`, `SQ-15`) trên toàn bộ `22` phản hồi chính thức; không phát hiện định danh cá nhân trực tiếp rõ ràng trong phạm vi đã rà soát. | Đóng `AC-S2-01` ở trạng thái `PASS` (PO Attestation + quét regex cục bộ `Flags = NONE`). **Giới hạn:** Không tuyên bố ẩn danh tuyệt đối, không bảo đảm khử định danh tuyệt đối, không khẳng định tuân thủ pháp lý độc lập và không trích dẫn phản hồi thô. |
| **`OD-02`** | **`APPROVED`** | **Vietnamese Food Database (`F04`):** Phê duyệt danh mục ưu tiên món Việt từ `SQ-03b` (`cơm, phở, bún, bánh mì, xôi, cháo, thịt kho, cá kho, sườn xào chua ngọt, canh xương, gà luộc, trứng, rau` + nhóm `cơm nhà nhiều món`) làm đầu vào nghiên cứu cho `F04`, `HM-BA-009` và `HM-POC-002`, giữ nguyên phương pháp phân nhóm/đếm đã kiểm chứng. | **Giới hạn:** Chỉ là đầu vào nghiên cứu khám phá, **không** phải cơ sở dữ liệu dinh dưỡng hoàn chỉnh hay bảng thành phần dinh dưỡng đã kiểm chứng (cần đối chiếu nguồn/giấy phép tại `HM-POC-002`). |
| **`OD-03`** | **`APPROVED`** | **Target Audience (`V1 MVP`):** Giữ nguyên `SEG-01` (Nhân viên văn phòng — Lead Primary MVP Audience) và `SEG-02` (Sinh viên `>= 18` — Co-primary MVP Audience); duy trì định hướng Web-first và Mobile Responsive. | **Giới hạn:** Bảo toàn đầy đủ giới hạn cỡ mẫu (`SEG-02` chỉ `n = 3`) và bằng chứng theo phân khúc tại Mục 20; giữ ranh giới khảo sát `HM-BA-003` chỉ phục vụ V1 MVP `18+`. |
| **`OD-04`** | **`APPROVED`** | **Pilot Testing Controlled Exception:** PO chấp thuận ngoại lệ có kiểm soát cho vòng nghiên cứu khám phá này. | **Trạng thái thực thi bắt buộc giữ nguyên: `Pilot Testing = NOT RUN`** (không đổi sang `PASS`/`COMPLETED`/`VERIFIED`, không bịa dữ liệu pilot/thời lượng). Yêu cầu thực hiện pilot phù hợp trước vòng nghiên cứu hoặc UAT tiếp theo và giữ nguyên giới hạn tại Mục 19. |
| **`OD-05`** | **`APPROVED`** | **Data Retention:** Dữ liệu khảo sát thô lưu tối đa **`30` ngày lịch** sau ngày nghiệm thu `14/12/2026` — **Hạn cuối: `13/01/2027` (`2027-01-13`)**, xóa sớm hơn nếu không còn cần thiết. Áp dụng cho mọi bản sao do PO kiểm soát: Google Forms, bảng tính liên kết (nếu có), tệp CSV thô cục bộ, đầu ra nghiên cứu tạm chứa dữ liệu thô và các bản sao được PO kiểm soát khác. | **Giới hạn:** Chỉ ghi nhận nghĩa vụ và hạn cuối lưu giữ; **chưa** thực hiện xóa dữ liệu hay script trong tác vụ này và không tuyên bố việc xóa đã diễn ra. |
| **`OD-06`** | **`APPROVED`** | **Final Human Acceptance (`AC-S2-05`):** PO nghiệm thu chính thức bộ `3` tài liệu `HM-BA-003` ([user-research-plan.md](./user-research-plan.md), [user-survey-questionnaire.md](./user-survey-questionnaire.md), [user-research-findings.md](./user-research-findings.md)), bao gồm kết quả nghiên cứu, phương pháp, giới hạn và ngoại lệ có kiểm soát. | Đóng `AC-S2-05` ở trạng thái `PASS`. **Giới hạn:** Nghiệm thu tài liệu này **không** cấu thành xác nhận y khoa, xác nhận POC kỹ thuật, phê duyệt tuân thủ pháp lý hay phê duyệt phát hành production. Tích hợp Git (`commit`/`push`/`PR`) và đồng bộ Trello vẫn đang `Pending`. |
