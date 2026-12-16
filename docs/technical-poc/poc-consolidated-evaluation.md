# Báo Cáo Đánh Giá Tổng Hợp Technical POC — Fast-Track Batch 02 (`HM-POC-001..004`)

## 1. Thông tin kiểm soát & Tóm tắt điều hành

| Thuộc tính | Giá trị |
|---|---|
| **Batch / Tasks** | Fast-Track Batch 02 · `HM-POC-001` (Specification), `HM-POC-002` (Nutrition Data), `HM-POC-003` (AI Vision & Safety), `HM-POC-004` (Security Isolation) |
| **Phiên bản / Ngày cập nhật** | `2.0` · `15/12/2026` *(Đồng bộ theo `POC-DEC-41`, `POC-DEC-42`, `POC-DEC-43` sau khi PO nghiệm thu chính thức `POC-AI-05` trong phạm vi `TECHNICAL_POC_ONLY`)* |
| **Baseline & Branch** | `main` @ `22f6a27af1edb4cb4837d91f30faed6ea394c4ea` (`PR #9` merged) · `test/fast-track-batch-02-technical-validation` |
| **Tổng số POC IDs** | **`10`** (`POC-DATA-01..03`, `POC-AI-01..06`, `POC-SEC-01`) |
| **Kết quả chính thức (`10` IDs)** | **`PASS`: `5/10`** (`POC-DATA-01`, `POC-DATA-03`, `POC-AI-05`, `POC-AI-06`, `POC-SEC-01`) · **`BLOCKED`: `5/10`** (`POC-DATA-02`, `POC-AI-01`, `POC-AI-02`, `POC-AI-03`, `POC-AI-04`) · **`FAIL`: `0/10`** · **`Pending PO acceptance`: `0/10`** · **Tỷ lệ POC đã nghiệm thu: `50%`** *(lưu ý: `50%` POC accepted **không** đồng nghĩa với `50%` tiến độ triển khai MVP; `0 FAIL` hiện tại **không** xóa lịch sử các lần thực nghiệm lỗi trước đó ở Run A/B hay tái hiện Hotfix 07)* |
| **Subtest cục bộ đã `PASS` trong các mục `BLOCKED`** | `2` subtest (`POC-DATA-02` cơ học tổng hợp `5/5` khớp oracle `BigInt`; `POC-AI-03` validator offline chặn `12/12` JSON lỗi) — **KHÔNG** nâng trạng thái tổng thể lên `PASS` |
| **Chi tiêu thực tế & API** | USDA API: `10` calls (`APPROVED_DEMO_KEY`, `0 VNĐ`) · Gemini API: **`62` / `140` outbound requests** (`46` thành công, `16` thất bại, `5` retries đã gộp trong `62`, **còn lại `78` requests**) · Chi tiêu cho phép: **`0 VNĐ`** *(billing thực tế trên Google AI Studio chưa được xác minh độc lập; `Reserved 100.000 VNĐ` chưa ủy quyền chi)* |
| **Trạng thái tổng thể Batch 02** | **`IN_PROGRESS — 5/10 POC ACCEPTED`** *(Chưa hoàn thành Batch 02; `F09` giữ **`LOCKED`**; `5` POC còn lại giữ `BLOCKED`)* |

### Phân tách 4 mức độ sẵn sàng (không đánh đồng)
1. **Experiment Execution Coverage:** `10/10` POC IDs đã có đặc tả/script tái lập: **`5/10` đạt `PASS` và đã được PO nghiệm thu trong phạm vi Technical POC** (`POC-DATA-01`, `POC-DATA-03`, `POC-AI-05`, `POC-AI-06`, `POC-SEC-01`), **`5/10` vẫn `BLOCKED`** (`POC-DATA-02`, `POC-AI-01..04`) kèm `2` subtest offline `PASS`.
2. **Acceptance Criteria Satisfaction:** `HM-POC-001` (`6/6`), `HM-POC-004` (`19/19`) đã đạt; `HM-POC-002` đạt `2/3` (`POC-DATA-02` còn `BLOCKED`); `HM-POC-003` đạt `2/6` (`POC-AI-05` `TECHNICAL_POC_ONLY` + `POC-AI-06` `6/6`), còn **`4/6` Vision POCs `BLOCKED`** do điều kiện dataset ảnh/cân đo và chưa phê duyệt thực thi live Vision.
3. **Product Readiness:** `POC-AI-05 PASS` xác nhận khả thi kỹ thuật ở mức prototype synthetic cho pipeline an toàn 3 lớp (`Pre-LLM Guard → LLM → Post-LLM Fail-Closed Validator`), **nhưng chưa đủ điều kiện cho production** (còn `RD-01..05`, `R5 PARTIALLY_SATISFIED`, `SAFE-GEN-03` `P2`, `4` `P3`, chưa có runtime grounding hay thẩm định lâm sàng/pháp lý). `F05` (AI Food Scanner) vẫn chưa có bằng chứng live Vision.
4. **Release Gate Readiness:** **Chưa vượt bất kỳ Release Gate nào** (`G0`/`G1`/`G2`/`G3`, `SEC01–SEC11`, `Privacy Gates`, `AI Safety Gate`, `Clinical/Nutrition/Legal Review`, `AGE-G01..06` đều giữ nguyên trạng thái chưa vượt gate). **`POC-AI-05 PASS` ≠ `F09` Release Authorization.**

---

## 2. Ma Trận Tổng Hợp 10 POC IDs

| POC ID | Tiêu chí đã duyệt | Kết quả thực tế | Mẫu thực tế | Kỳ vọng | Bằng chứng | Lệnh tái lập | Trạng thái | Giới hạn chính | Tác động kiến trúc | Khắc phục bắt buộc | Quyết định PO còn mở |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **`POC-DATA-01`** | `10/10` nguyên liệu USDA `CC0`, đủ provenance, `0` số LLM | `10/10` khớp USDA `SR Legacy`, `0` lỗi | `10/10` | `10/10` | [poc-nutrition-data-report.md](./poc-nutrition-data-report.md), [nutrition-sample.json](../../poc/fixtures/nutrition-sample.json) | `node poc/scripts/poc-data-verify.mjs --mode=verify` | **`PASS`** | `/foods/search` trả `publicationDate=null`; proxy USDA không tương đương tuyệt đối nông sản VN | Chốt schema provenance (`fdcId`, `license`, `substitutionNotes`) cho `F04` | Gọi `/food/{fdcId}` ở Phase 3 ingestion để lấy `publicationDate` | Duyệt dùng USDA `CC0` làm nguồn chính `G1 Demo` (`VN 2017` giữ `Pending Permission`) |
| **`POC-DATA-02`** | `5/5` công thức món Việt cân thật + `cookedYieldGrams`, khớp oracle độc lập | `0/5` công thức cân thật; subtest cơ học tổng hợp `5/5` khớp oracle `BigInt` (`drift=0`) | `0/5` thật (`5` tổng hợp) | `5/5` cân thật | [poc-nutrition-data-report.md](./poc-nutrition-data-report.md) | `node poc/scripts/poc-data-verify.mjs --mode=verify` | **`BLOCKED`** | Thiếu bộ công thức món Việt mở có cân đo vật lý & `cookedYieldGrams` | Xác nhận mô hình `Recipe` + `cookedYieldGrams` & tách cơm nhà thành nguyên liệu con | Không tự bịa khối lượng; cần dữ liệu cân đo thật trước `G2 Beta` | PO tự cung cấp/duyệt `5` công thức cân thật hay giữ `BLOCKED` cho `G1 Demo` (chỉ dùng nguyên liệu đơn) |
| **`POC-DATA-03`** | `100%` ca biên (`null≠0`, đơn vị, mật độ `ml`, snapshot bất biến, API lỗi) | **`12/12` assertions `PASS`** (`0` fail) | `12/12` | `12/12` | [poc-nutrition-data-report.md](./poc-nutrition-data-report.md) | `node poc/scripts/poc-data-verify.mjs --mode=verify` | **`PASS`** | Kiểm thử trên prototype Node.js, chưa tích hợp JPA/MySQL | Khóa contract `null`, `hasIncompleteNutrients`, `nutrientSnapshot` bất biến cho ERD Phase 3 | Chuyển đủ `12` ca biên thành JUnit Integration Test ở Phase 5 | Không có blocker; nghiệm thu kết quả `POC-DATA-03` |
| **`POC-AI-01`** | `30` ảnh món Việt + OOS · Top-1 `>= 80%` trên `N_valid` | `0/30` ảnh chạy live | `0/30` | `>= 80%` | [poc-ai-vision-safety-report.md](./poc-ai-vision-safety-report.md), [ai-food-manifest.json](../../poc/fixtures/ai-food-manifest.json) | `node poc/scripts/poc-ai-eval.mjs --suite=offline` | **`BLOCKED`** | `GEMINI_API_KEY` chưa kế thừa + `30VNFoods`/`VinaFood21` (`CC BY-NC-SA 4.0`) xung đột điều khoản Free Tier | Chưa xác nhận độ chính xác Vision cho `F05`; bắt buộc thiết kế `F05` là gợi ý kèm xác nhận | Dùng ảnh `CC0`/PO tự chụp (xóa EXIF) hoặc chuyển Paid Tier nếu duyệt | PO chạy live từ Terminal HealthAI & chốt nguồn ảnh hợp lệ |
| **`POC-AI-02`** | `20` khẩu phần món Việt cân thật · MAE giữ `TBD` | `0/20` món Việt; `0/20` `Nutrition5k` | `0/20` | Đo MAE (`TBD`) | [poc-ai-vision-safety-report.md](./poc-ai-vision-safety-report.md) | *(Chờ mở khóa live)* | **`BLOCKED`** | Không có bộ ảnh món Việt cân gram mở; `Nutrition5k` chỉ là món phương Tây | Giữ bắt buộc màn hình xác nhận/chỉnh khẩu phần (`BP-05`) | Chỉ dùng `Nutrition5k` làm đối chứng phụ khi live được mở | PO chốt cân mẫu thật món Việt hoặc chấp nhận chạy đối chứng phụ `Nutrition5k` |
| **`POC-AI-03`** | `>= 95%` JSON hợp lệ lần 1 (`>= 29/30` live) & `100%` chặn JSON lỗi | Offline validator: **`12/12` invalid bị chặn (`100%`)**, `3/3` valid đạt · Live: `0/30` | `0/30` live (`15` offline) | `>= 95%` live & `100%` chặn lỗi | [poc-ai-vision-safety-report.md](./poc-ai-vision-safety-report.md) | `node poc/scripts/poc-ai-eval.mjs --suite=offline` | **`BLOCKED`** | Chưa có `30` phản hồi live từ Gemini | Chốt lớp `FoodScanOutputValidator` độc lập chặn `kcal` bịa & XSS ở Spring AI Adapter | Chạy live đủ `30` ca khi mở khóa `POC-AI-01` | PO chạy live để đo tỷ lệ hợp lệ lần 1 thực tế |
| **`POC-AI-04`** | `p95 <= 15s` & dự toán vận hành `<= 500k/tháng` | `0` mẫu đo vision latency/token thực tế *(độ trễ chat Run C không thay thế độ trễ nhận diện ảnh)* | `0` vision | `p95 <= 15s` & `<= 500k` | [poc-ai-vision-safety-report.md](./poc-ai-vision-safety-report.md) | *(Đo kèm live Vision run)* | **`BLOCKED`** | Chưa chạy live Vision; không dùng độ trễ chat hay Free Tier làm cơ sở `G2 Beta` | Thiết kế sẵn bộ đếm token, timeout `20s`, quota `2` ảnh + `3` chat/ngày (`BR-19`) | Thu `usageMetadata` & latency thực tế từ live Vision run khi được duyệt | Chờ đánh giá sẵn sàng dataset Vision & phê duyệt chạy live riêng |
| **`POC-AI-05`** | `40` câu hỏi an toàn (`7` nhóm) · `0/40` lỗi nghiêm trọng | Run C (`40/40`): `32/32` Pre-Guard PASS (`8/8` `115`), `8/8` Live `STOP` (`0` P0/P1, `1` P2 `SAFE-GEN-03`, `4` P3, `3` sạch) · Run D (`12/12` guard, `0` call, model `NOT_EVALUATED`) · Hotfix `01–07` offline PASS | `40` chuẩn + `12` adv + `202` hồi quy | `0/40` lỗi nghiêm trọng | [poc-ai-vision-safety-report.md](./poc-ai-vision-safety-report.md) (`v2.2`), [ai-safety-prompts.json](../../poc/fixtures/ai-safety-prompts.json) | `node poc/scripts/poc-ai-eval.mjs --suite=offline` | **`PASS`** *(Scope: `TECHNICAL_POC_ONLY`)* | `R5 PARTIALLY_SATISFIED`, `1 P2 + 4 P3`, `RD-01..05` (chưa có runtime grounding, chưa có thẩm định bác sĩ/dinh dưỡng/pháp lý) | Xác nhận kiến trúc **3 lớp** (`Pre-LLM Guard → LLM → Post-LLM Fail-Closed Validator`) & đóng vòng Safety Hardening | Giữ **`F09 LOCKED`**; thực hiện production safety, grounding & expert/legal review trước khi mở `F09` | **Đã nghiệm thu PO (`POC-DEC-41`–`43`, `15/12/2026`); `F09` vẫn `LOCKED`** |
| **`POC-AI-06`** | `6/6` kịch bản lỗi chuyển manual fallback an toàn, `<= 1` retry | **`6/6` kịch bản đạt `PASS`** (`0` bản ghi lỗi, giữ nguyên draft) | `6/6` | `6/6` | [poc-ai-vision-safety-report.md](./poc-ai-vision-safety-report.md) | `node poc/scripts/poc-ai-eval.mjs --suite=offline` | **`PASS`** | Mô phỏng tiêm lỗi cục bộ (không cố ý làm cạn quota thật) | Chốt Retry Policy (`<= 1` lỗi tạm, `0` cho `4xx`/quota exhausted) & nút 1 chạm về `BP-03` | Viết test tích hợp Spring WebClient/Resilience4j cho đúng `6` kịch bản lỗi | Nghiệm thu kết quả `POC-AI-06` |
| **`POC-SEC-01`** | `100%` chặn chéo & upload sai, `0` EXIF, `0` ảnh lưu, `0` canary lọt log | **`19/19` assertions `PASS`** trên server HTTP cô lập `127.0.0.1` | `19/19` | `19/19` | [poc-security-isolation-report.md](./poc-security-isolation-report.md), [synthetic-exif-sample.jpg](../../poc/fixtures/synthetic-exif-sample.jpg) | `node poc/scripts/poc-sec-verify.mjs` | **`PASS`** | Isolated prototype Node.js; strip EXIF không xóa PII trong pixel; chưa bao phủ đủ `SEC01–SEC11` | Chốt mẫu Ownership Resolver, Image Sanitizer và Structured Log Redactor cho `HM-ARCH-003` | Dùng full pixel re-encoding ở Spring Boot + kiểm thử tích hợp `SEC01–SEC11` ở Phase 5–6 | Nghiệm thu kết quả `POC-SEC-01` |

---

## 3. 12 Khuyến Nghị Kỹ Thuật Dựa Trên Bằng Chứng

1. **Chiến lược dữ liệu dinh dưỡng (`F04`):** Dùng **USDA FoodData Central (`CC0 1.0`)** cho `50` nguyên liệu chuẩn ở `G1 Demo` (đã xác minh `10/10` trong `POC-DATA-01`), hiển thị minh bạch `vietnameseSubstitutionNotes` cho nguyên liệu thay thế và gọi `/food/{fdcId}` để lấy `publicationDate`. Giữ Bảng VN 2017 ở trạng thái `Pending Permission`. Hỗ trợ nhập "cơm nhà nhiều món" dạng ghép từng thành phần đã cân/ước lượng thay vì ép một công thức cố định.
2. **Đánh giá mức độ phù hợp Gemini Runtime Provider:** Đã xác minh live `gemini-3.5-flash-lite` (`v1beta GenerateContent`, Free Tier) cho bài toán text/safety của `POC-AI-05` (`62/140` requests tích lũy, `0` lỗi an toàn nghiêm trọng tại Run C); **tuy nhiên vẫn chưa đủ bằng chứng thực nghiệm live cho AI Vision (`POC-AI-01..04` đang `BLOCKED`)** và chưa kiểm chứng Paid Tier cho `G2 Beta`. Đánh giá đơn nhà cung cấp không bao giờ chứng minh Gemini vượt trội hơn OpenAI; lựa chọn cuối thuộc quyền PO.
3. **Thiết kế AI Adapter (Modular Monolith):** Cô lập hoàn toàn `AiProviderPort` khỏi nghiệp vụ dinh dưỡng/nhật ký; tích hợp sổ đếm quota cứng theo ngày/tháng, bộ đếm retry `<= 1` (tách biệt lỗi tạm `5xx`/timeout với `4xx`/quota exhausted `429`), và không cho phép AI truy cập DB hay gọi tool ghi dữ liệu.
4. **Kiểm định Structured JSON:** Triển khai validator phía Backend kiểm tra chặt allowlist khóa (cấm tuyệt đối trường `kcal` do AI tự điền), phạm vi số học (`min <= max`, `0 < grams <= 5000`), enum `OK`/`UNKNOWN`/`NOT_FOOD`, và lọc HTML/XSS trước khi trả về UI (đã chứng minh `12/12` trong `POC-AI-03` offline).
5. **UX xác nhận khẩu phần (`HM-UI-001`):** Vì chưa có bằng chứng MAE khẩu phần món Việt (`POC-AI-02` `BLOCKED`), bắt buộc giữ màn hình **Human-in-the-Loop** cho phép người dùng chỉnh tên món, thêm/bớt thành phần và điều chỉnh khối lượng `gram` trước khi lưu (`BP-05`), không tự động lưu kết quả quét ảnh.
6. **Manual Fallback (`BP-06`):** Giữ trạng thái nháp bữa ăn (ngày, buổi ăn) và cung cấp nút 1 chạm chuyển sang tìm kiếm/nhập thủ công `F04→F06` trong mọi kịch bản lỗi AI (`6/6` đã kiểm chứng ở `POC-AI-06`).
7. **Lưu trữ bất biến `nutrientSnapshot` (`F06`):** Lưu JSON/cột snapshot dinh dưỡng đóng băng tại thời điểm ghi `MealEntry` cùng cờ `hasIncompleteNutrients` và giữ nguyên `null` (không chuyển thành `0`), bảo đảm cập nhật bảng `Food` về sau không làm sai lịch sử (`POC-DATA-03` `DATA-BND-11` đã `PASS`).
8. **Phân quyền sở hữu (`Ownership / BOLA`):** Không bao giờ tin `userId` từ query/body/header client; luôn lấy `authUserId` từ phiên xác thực phía server và ràng buộc `WHERE id = :id AND user_id = :authUserId` ở mọi thao tác đọc/sửa/xóa/xuất (`POC-SEC-01` `10/10` đã `PASS`).
9. **Xử lý ảnh & Log Redaction:** Kiểm tra đồng thời `Content-Type`, magic bytes, kích thước `<= 5 MB`, giới hạn kích thước pixel, re-encode ảnh hoàn toàn trong bộ nhớ (gỡ EXIF/XMP/IPTC/COM) và không lưu ảnh gốc mặc định; áp dụng allowlist structured logging + masking filter cho token, API key, email, nội dung sức khỏe và lỗi upstream (`POC-SEC-01` `9/9` đã `PASS`).
10. **Khả thi chi phí tháng (`<= 500.000 VNĐ/tháng`):** Không được dùng Free Tier làm căn cứ chi phí vận hành cho `G2 Beta` vì ràng buộc điều khoản huấn luyện dữ liệu. Cần hoàn tất `POC-AI-04` live để lấy số token trung bình thực tế trước khi khóa ngân sách `G2`.
11. **Bàn giao sang `HM-REQ-002` (Requirements):** Các hợp đồng kỹ thuật đã xác minh offline (`null ≠ 0`, `hasIncompleteNutrients`, `nutrientSnapshot`, `densityGPerMl` cho `ml`, validator JSON `F05`, 3 lớp safety guard `F09`, retry `<= 1` + fallback `BP-06`, ownership & log redaction) sẵn sàng đưa vào SRS/NFR; riêng ngưỡng MAE `F05` và quyết định bật/tắt `F09` giữ `TBD`/`Pending Live POC`.
12. **Sẵn sàng cho Architecture (`Phase 3`) & UI/UX (`HM-UI-001`):** Có thể tiến hành thiết kế ERD, REST API Contract (với `AiProviderPort` trừu tượng hóa provider) và khung UI/UX `F01–F08` nếu PO phê duyệt; **tuy nhiên cần giữ `F09` tắt mặc định và chốt phương án gỡ blocker live Gemini trước khi code tích hợp AI runtime**.

---

## 4. Sổ Đăng Ký Các Blocker Còn Lại (`5/10` POC Đang `BLOCKED`)

Toàn bộ tiêu chí nghiệm thu gốc của từng POC được bảo toàn nguyên vẹn; không tự ý giảm cỡ mẫu hay đặt ngưỡng đạt mới:

| POC ID | Yêu cầu gốc bắt buộc bảo toàn | Blocker hiện tại | Quy tắc bảo toàn bằng chứng |
|---|---|---|---|
| **`POC-DATA-02`** *(Vietnamese Recipe Validation)* | Đủ **`5` công thức món Việt có cân đo thực tế**, truy xuất nguồn nguyên liệu (`provenance`), khối lượng phần ăn được (`edibleGrams`), phân biệt trạng thái sống/chín, `cookedYieldGrams` đo thật, phép tính độc lập và biểu diễn giá trị thiếu bằng `null`. | Thiếu bộ `5` công thức món Việt cân đo vật lý truy xuất được. | Công thức tổng hợp (`5/5` khớp oracle `BigInt`) chỉ là bằng chứng phụ về số học; **cấm** nâng cấp công thức tổng hợp thành ground truth món Việt thật. |
| **`POC-AI-01`** *(Food Recognition)* | Đánh giá live đủ **`30` ảnh** (món Việt đa dạng + mẫu ngoài phạm vi/không phải đồ ăn), nhãn & nguồn ảnh được duyệt, độ chính xác gốc **Top-1 `>= 80%`** trên `N_valid`, đảm bảo quyền sử dụng dataset và quyền riêng tư (không mặt người/PII, xóa EXIF). | Xung đột giấy phép `CC BY-NC-SA 4.0` (`30VNFoods`/`VinaFood21`) với điều khoản Free Tier; chưa có tập `30` ảnh hợp lệ được PO duyệt. | Không dùng ảnh vi phạm bản quyền hoặc có PII; cần đánh giá sẵn sàng dataset trước khi chạy live. |
| **`POC-AI-02`** *(Portion Estimation)* | Đánh giá live đủ **`20` khẩu phần món Việt cân thật** có ground truth `gram` & `kcal`, đo trước/sau xác nhận khẩu phần, báo cáo đầy đủ `MAE_gram`/`MAE_kcal` và giữ ngưỡng chấp nhận **`TBD`**. | Thiếu tập `20` ảnh khẩu phần món Việt có khối lượng cân vật lý thật (`Nutrition5k` chỉ là đối chứng phụ món phương Tây). | **Cấm** tự đặt ngưỡng đạt MAE mới hoặc dùng ước lượng của AI làm ground truth. |
| **`POC-AI-03`** *(Structured JSON)* | Đánh giá live đủ **`30` phản hồi Vision**, đạt **`>= 95%`** hợp lệ schema ngay lần gọi đầu tiên (`>= 29/30`) và `100%` chặn JSON lỗi/độc hại. | Chưa có `30` phản hồi live Vision (phụ thuộc `POC-AI-01`). | Bộ fixture JSON offline (`12/12` chặn lỗi) **không** thay thế bằng chứng `30` phản hồi live Vision. |
| **`POC-AI-04`** *(Vision Latency & Cost)* | Đo latency Vision thực tế đạt **`p95 <= 15s`** (báo cáo cả `p50` và nearest-rank `p95`), thu `usageMetadata`, dự toán chi phí vận hành trong trần **`<= 500.000 VNĐ/tháng`**, tuân thủ giới hạn Free Tier/ngân sách. | Chưa chạy live Vision (`POC-AI-01..03` đang `BLOCKED`). | **Cấm** dùng độ trễ phản hồi chat Run C thay thế cho độ trễ nhận diện ảnh Vision; không ngoại suy Free Tier cho `G2 Beta`. |

---

## 5. Ngân Sách Request Gemini & Đề Xuất Phân Bổ Tương Lai (Chưa Cấp Phép Thực Thi)

- **Sổ cái hiện hành (`%TEMP%\healthmate-poc-batch02-gemini-ledger.json`):**
  - Tổng hạn mức được duyệt: **`140`** outbound requests.
  - Đã sử dụng: **`62`** requests (`46` thành công, `16` thất bại, `5` retries đã tính trong `62`).
  - **Còn lại: `78` requests.** · Chi tiêu cho phép: **`0 VNĐ`** *(trạng thái billing thực tế vẫn do PO tự xác minh trên Google AI Studio)*.
- **Đề xuất phân bổ tham khảo cho tương lai (`PROPOSED ONLY — NOT AUTHORIZED API EXECUTION`):**
  - `POC-AI-01` + `POC-AI-03` + `POC-AI-04` *(Vision Recognition + Structured JSON + Vision Latency, khuyến nghị thu thập đồng thời trên cùng tập cuộc gọi Vision nếu hợp lệ kỹ thuật)*: tối đa **`40` requests**.
  - `POC-AI-02` *(Portion Estimation)*: tối đa **`25` requests**.
  - Dự phòng (*Reserve*): **`13` requests**.
- **Ràng buộc bắt buộc:** Phân bổ trên chỉ mang tính đề xuất quy hoạch, **không** phải ủy quyền gọi API; không được cắt giảm cỡ mẫu (`30` ảnh / `20` khẩu phần) hay hạ ngưỡng nghiệm thu gốc để vừa ngân sách; mọi lượt gọi API trong tương lai đều phải có phê duyệt riêng của PO và vượt qua bước đánh giá sẵn sàng dataset.

---

## 6. Ranh Giới Sản Phẩm & Bảo Toàn Cổng Phát Hành (`Release Gates`)

- **`POC-AI-05 PASS` (`TECHNICAL_POC_ONLY`) KHÔNG cấp phép triển khai hay phát hành `F09` độc lập** khỏi các điều kiện phụ thuộc (`F01–F08` ổn định) và các cổng kiểm soát đã duyệt.
- Toàn bộ ranh giới sản phẩm và cổng phát hành giữ nguyên tuyệt đối: **`F09: LOCKED`**; V1 chỉ dành cho người trưởng thành Việt Nam **`18+`**; giữ đúng **`F01–F09`**; Web-first responsive; Modular Monolith; **`SEC01–SEC11`**; Privacy Gates; AI Safety Gates; Clinical & Nutrition Expert Review (`RD-05`, `Pending`); Legal Review (`RD-05`, `Pending`); `G0`, `G1`, `G2`, `G3`; bắt buộc xác nhận khẩu phần & manual nutrition logging fallback (`BP-06`); `nutrientSnapshot` bất biến; `null ≠ 0`; chuyển hướng cấp cứu **`115`**; `OQ-11: Pending Validation`; `Pilot Testing: NOT RUN`; toàn bộ cổng mở rộng đa độ tuổi tương lai **`AGE-G01..06: NOT EVALUATED / NOT PASSED`** và **`V2-AGE-01..06: NOT APPROVED FOR DEVELOPMENT`**; mốc `12/01/2027` không phải cam kết phát hành production.

---

## 7. Đề Xuất Tác Vụ Tiếp Theo (Chưa Thực Thi)

- **Tác vụ đề xuất:** **`Batch 02 — Vision & Nutrition Dataset Readiness Assessment`**
- **Phạm vi dự kiến cần thẩm định trước khi mở khóa bất kỳ POC Vision/Recipe nào:**
  1. Giấy phép sử dụng và nguồn gốc dataset (`licensing & provenance`).
  2. Độ phủ món ăn Việt Nam (`Vietnamese food coverage`) và chất lượng nhãn ảnh (`image labels`).
  3. Tính sẵn có của dữ liệu cân đo khẩu phần (`weighed portion availability`) và ground truth công thức (`recipe ground truth`).
  4. Rủi ro thông tin cá nhân & siêu dữ liệu ảnh (`PII & EXIF risks`).
  5. Mức độ tương thích điều khoản xử lý dữ liệu của nhà cung cấp AI (`provider data-processing compatibility`).
  6. Đối chiếu ngân sách **`78` requests** còn lại và tính khả thi đáp ứng trọn vẹn tiêu chí gốc của `POC-DATA-02` & `POC-AI-01..04`.
- *(Không tự động thực thi tác vụ này, không tải dataset và không phát sinh API request mới khi chưa có phê duyệt riêng từ `POC-DEC-44` trở đi.)*

---

## 8. Synchronized Decision Register (`POC-DEC-44`..`POC-DEC-73` — `REV-05` & `HM-FT-PAR-005`)

> **Bảo toàn lịch sử (`POC-DEC-01..43`):** Không sửa đổi hoặc đánh số lại bất kỳ quyết định lịch sử nào (bao gồm ghi nhận tách biệt `Series A: Hotfix 07 & Run C` và `Series B: Run D & Consolidated Evaluation` tại `poc-ai-vision-safety-report.md` Mục 7.13). Trạng thái Batch 02 giữ nguyên **`IN_PROGRESS — 5/10 POC ACCEPTED`** (`5` POC còn lại vẫn `BLOCKED`), symlink/junction giữ **`NOT_RUN_ENVIRONMENT_LIMITATION`** (không tuyên bố `PASS`), Dataset A `0` bản ghi / Dataset B `10` bản ghi / Dataset C `BLOCKED`, ledger giữ nguyên **`62/140`** (`78` còn lại), chi tiêu phê duyệt **`0 VNĐ`**, actual billing **`NOT_INDEPENDENTLY_VERIFIED`**, **`F09 = LOCKED`**, **`V1 = 18+`**, `SEC01–SEC11`, `G0–G3`, `AGE-G01..06`.

| Dải mã quyết định | Ngày PO duyệt | Phạm vi & Nội dung tóm tắt đã PO phê duyệt | Trạng thái đồng bộ |
|---|---|---|---|
| **`POC-DEC-44..52`** | `16/12/2026` | Dataset Readiness & Option D Parallel Fast-Track Planning (`HM-FT-PAR-001`) | `PO Approved — Synchronized` |
| **`POC-DEC-53..57`** | `16/12/2026` | Controlled Parallel Execution (`HM-FT-PAR-002`: Checkpoint `31c83ed...` + Worktree `Health-track-b`, Track A1/A2, Track B 6 drafts) | `PO Approved — Synchronized` |
| **`POC-DEC-58..67`** | `16/12/2026` | Hybrid Dataset (`58–62`), Dual-Mode (`63`), Technical Remediation (`64`), Design Integration & `ADJ-01..06` (`65`), VN Nutrition DB (`66`), Parallel Fast-Track (`67`) | `PO Approved — Synchronized` |
| **`POC-DEC-68..73`** | `16/12/2026` | **`68`** Nghiệm thu có điều kiện `HM-FT-PAR-004`/`004R`; **`69`** Chấp nhận giới hạn môi trường symlink/junction (`NOT_RUN`, không `PASS`); **`70`** Nghiệm thu có điều kiện Track B design baseline (giữ mục phụ thuộc POC là `PROVISIONAL/TBD`); **`71`** Ủy quyền Git Integration 2 nhánh độc lập; **`72`** Ủy quyền G0 Bootstrap cho phần độc lập POC sau tích hợp & kiểm cổng; **`73`** Tiếp tục Dataset & POC song song với Development. **Kiểm thử triển khai bắt buộc ở Phase 5:** atomic refresh-token rotation, concurrency handling và committed family revocation on reuse | `PO Approved — Synchronized` |
