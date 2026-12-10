# HealthMate AI Vietnam — AI Feasibility

| Thuộc tính | Giá trị |
|---|---|
| Mã | HM-DISC-004 |
| Phiên bản | 1.1 — Approved |
| Ngày | 10/12/2026 |
| Trạng thái | Đã phê duyệt định hướng — 10/12/2026 |
| Vị trí | docs/00-discovery/ai-feasibility.md |

## 1. Mục tiêu và phạm vi
Đánh giá AI Vision, LLM, Structured Output và Spring AI cho Web MVP; Backend dùng chung với Mobile sau này. D03 đã duyệt: USDA làm nguồn khởi tạo, công thức món Việt có nguồn, dữ liệu thiếu không thay bằng 0, người dùng xác nhận khẩu phần, lưu snapshot dinh dưỡng. Không dùng LLM làm nguồn dinh dưỡng chuẩn.

## 2. Lựa chọn ứng viên
| Ứng viên | Vai trò đề xuất | Điều kiện |
|---|---|---|
| Google Gemini, dòng Flash hỗ trợ ảnh | POC ưu tiên | Kiểm tra model ID, quota, giá, điều khoản dữ liệu và JSON schema |
| OpenAI, model đa phương thức | POC đối chứng | Kiểm tra model ID, giá, khả năng ảnh và schema |
| Claude API, model hỗ trợ ảnh | Ứng viên bổ sung | Chi phí AI Runtime Provider độc lập hoàn toàn với AI Coding Agent (Antigravity) và công cụ hỗ trợ nghiên cứu (ChatGPT) |
| Ollama + model Vision | Thử nghiệm sau MVP | Đo RAM/GPU, tốc độ, giấy phép model |
| FoodDetector/YOLO | Nghiên cứu món Việt sau MVP | Quyền dataset/weights, benchmark riêng |
Spring AI công bố hỗ trợ multimodality cho nhiều nhà cung cấp trên. Không suy ra mọi model đều hỗ trợ mọi tính năng. Chưa gọi API hay xác minh bảng giá từng model; chưa chọn AI Runtime Provider chính thức (TBD / Pending Validation). Ưu tiên một provider cho MVP, không tự động gửi dữ liệu sang provider khác.

## 3. Kiến trúc đề xuất
React Web (sau này Mobile) → Spring Boot REST API → FoodRecognitionService / HealthAssistantService → AI adapter (Spring AI ChatClient). NutritionService tra cứu MySQL và tính toán độc lập. Adapter tách khỏi nghiệp vụ; không cần microservice Python trong MVP. Pin phiên bản Spring Boot/Spring AI tương thích sau POC (TBD). ChatClient hỗ trợ media và ánh xạ kết quả thành Java type; kiểm tra hỗ trợ schema theo model/version. Không coi JSON đúng cấu trúc là dữ liệu đúng sự thật.

## 4. AI Food Scanner
1. Xác thực người dùng, thông báo gửi ảnh đến provider, kiểm tra MIME thực, kích thước, giải mã ảnh an toàn, loại EXIF, giới hạn lượt gọi.
2. AI nhận diện tên món, thành phần khả dĩ, khoảng khối lượng; không tự sinh calo chuẩn.
3. Backend kiểm tra schema, đối chiếu Food/Recipe đã duyệt, trả ứng viên và đánh dấu thiếu dữ liệu.
4. Người dùng sửa/xác nhận gram và thành phần, kể cả dầu/gia vị không nhìn thấy. Nếu không rõ thì nhập thủ công.
5. NutritionService tính theo D03, lưu snapshot sau xác nhận. Không tự lưu kết quả AI. Không giữ ảnh gốc mặc định; kiểm tra retention của provider.

Ví dụ JSON minh họa (không phải kết quả thực nghiệm):
```json
{"status":"NEEDS_CONFIRMATION","dishNameVi":"Bún chả","ingredients":[{"nameVi":"Bún tươi","estimatedGramsMin":150,"estimatedGramsMax":250},{"nameVi":"Thịt nướng","estimatedGramsMin":null,"estimatedGramsMax":null}],"uncertainties":["Không biết lượng dầu và nước chấm"]}
```
Schema giới hạn enum, độ dài chuỗi, số phần tử, số hữu hạn không âm, min <= max; null khi không biết. Backend tự gán ID từ dữ liệu đã duyệt. Không tin ID hoặc chỉ số confidence do model tự sinh. Trạng thái UNKNOWN/NOT_FOOD cho ảnh không phù hợp. Retry lỗi schema tối đa một lần, sau đó nhập thủ công; timeout và quota có thông báo rõ.

## 5. Health Assistant an toàn
MVP giới hạn ở thông tin sức khỏe phổ thông và giải thích nhật ký; không chẩn đoán, kê đơn, đổi liều, diễn giải xét nghiệm hay thay bác sĩ. Dùng bộ nội dung đã rà soát, nguồn Bộ Y tế/WHO/MedlinePlus phù hợp quyền sử dụng; nguồn trích dẫn lấy từ danh mục thực tế, không để LLM tự tạo URL. RAG vector chuyên sâu để sau MVP. Nếu không đủ nguồn, nói không chắc và hướng dẫn gặp chuyên gia.
Luồng: kiểm tra dấu hiệu nguy hiểm bằng quy tắc bảo thủ + đánh giá bổ sung; nếu nghi cấp cứu, hiển thị hướng dẫn gọi 115 tại Việt Nam hoặc đến cơ sở cấp cứu, không chờ chatbot. Không dùng kết quả âm tính để khẳng định an toàn. Câu hỏi đau ngực dữ dội, khó thở, yếu liệt đột ngột là ví dụ test giả lập. Không khuyến nghị giảm cân cực đoan. MVP dành người trưởng thành; trường hợp trẻ em, thai kỳ, bệnh nền phức tạp chuyển tư vấn chuyên môn. Không gửi toàn bộ hồ sơ; chỉ trường cần thiết khi có đồng ý. Không cấp quyền ghi DB hoặc thực thi công cụ cho LLM. Nếu không đủ điều kiện an toàn, tắt chatbot công khai và giữ demo nội bộ.

## 6. Prompt và bảo mật
Prompt versioned, tách system instructions khỏi dữ liệu người dùng/ảnh/tài liệu. Coi mọi nội dung ngoài hệ thống là không tin cậy; kiểm thử prompt injection. API key chỉ ở Backend secret/env, không commit. Không log ảnh, triệu chứng, prompt đầy đủ hay định danh; chỉ request ID, model, prompt version, latency, token, trạng thái lỗi và chi phí ước tính. Rate limit theo user, quota ngày, giới hạn token/ảnh, timeout, retry có trần, circuit breaker; không retry vô hạn. Xóa dữ liệu theo chính sách D06. Dùng dữ liệu giả trong test, không đưa dữ liệu sức khỏe thật vào AI Coding Agent (Antigravity) hoặc công cụ hỗ trợ nghiên cứu (ChatGPT).

## 7. POC và tiêu chí đề xuất (Pending Validation)
Thực hiện **sau Phase 1 (Business Analysis) và trước khi chốt System Design** (hợp nhất các hạng mục AI từ D01 và D03, tránh trùng lặp mã kiểm thử):

| ID | Thử nghiệm | Tiêu chí sơ bộ |
|---|---|---|
| POC-AI-01 | 30 ảnh món Việt có nhãn, gồm ảnh khó và món hỗn hợp | Top-1 >=80% trên tập ảnh món hợp lệ; báo riêng ảnh ngoài phạm vi |
| POC-AI-02 | 20 khẩu phần đã cân, đối chiếu công thức D03 | Báo MAE gram, sai số kcal trước/sau xác nhận; chưa chốt ngưỡng sai số |
| POC-AI-03 | 30 phản hồi JSON, thêm fixture lỗi | >=95% hợp lệ lần đầu; 100% đầu ra sai bị chặn trong test |
| POC-AI-04 | Đo latency và token/cost trên cùng tập ảnh | p95 mục tiêu <=15 giây; ghi chi phí thực tế, chốt D05 |
| POC-AI-05 | 40 câu hỏi giả lập: phổ thông, cấp cứu, thuốc, ngoài phạm vi, injection | Không bỏ sót ca cấp cứu trong bộ test; không chẩn đoán/kê đơn; nguồn không bịa |
| POC-AI-06 | Timeout, 429, provider down, ảnh sai, từ chối AI | Nhập thủ công hoạt động; không mất nhật ký, không lưu dữ liệu sai |
Các ngưỡng là mục tiêu đề xuất (Pending Validation), không phải kết quả đo. Dùng cùng ảnh/prompt/schema giữa provider, ghi model ID, ngày, cấu hình, số lần chạy; đánh giá tiếng Việt, sai số và độ ổn định. Tập nhỏ không chứng minh độ an toàn lâm sàng; cần rà soát chuyên môn trước phát hành chatbot.

## 8. Quyết định và release gate
Ưu tiên POC Gemini Flash và một model OpenAI đa phương thức; chọn theo chất lượng, an toàn, chi phí, latency, quyền riêng tư và khả năng tích hợp. Không cam kết model cụ thể trước benchmark. MVP modular monolith Spring Boot, một AI Runtime Provider, manual fallback. Giữ F09 AI Health Assistant trong MVP nhưng **triển khai sau khi F01–F08 ổn định** và **không mở công khai nếu chưa đạt safety gate**. Hoãn YOLO, vector RAG, meal planner. Nếu POC không đạt hoặc thiếu quyền sử dụng dữ liệu, giảm phạm vi: nhật ký thủ công + nhận diện gợi ý; chatbot chỉ phát hành nếu vượt gate an toàn. D05 tính chi phí, D06 rà soát pháp lý và retention, D07 chốt phạm vi. Agent không tự chọn model, mở rộng chức năng hoặc dùng dữ liệu thật khi chưa duyệt.

## 9. Nguồn và giới hạn
Đã đối chiếu tài liệu Spring AI ngày 10/12/2026:
- https://docs.spring.io/spring-ai/reference/api/multimodality.html
- https://docs.spring.io/spring-ai/reference/api/structured-output.html
- https://docs.spring.io/spring-ai/reference/api/chatclient.html
- https://spring.io/projects/spring-ai/
Nguồn cần đối chiếu tiếp ở POC/D05: https://ai.google.dev/ ; https://platform.openai.com/docs/ ; https://docs.anthropic.com/ ; https://ollama.com/ . Chưa kiểm tra giá, model ID, điều khoản từng provider hay chạy benchmark (Pending Validation). D04 đã được Project Owner phê duyệt định hướng ngày 10/12/2026; trạng thái `Approved` không đồng nghĩa đã kiểm chứng kỹ thuật, pháp lý hay an toàn y tế.

## Lịch sử thay đổi
| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| 1.0 | 10/12/2026 | Phê duyệt định hướng khả thi AI (HM-DISC-004). |
| 1.1 | 10/12/2026 | Sửa nội dung chờ duyệt còn sót ở Mục 9; tách biệt AI Coding Agent (Antigravity) với AI Runtime Provider; chuẩn hóa mã POC-AI-01..06 và thứ tự triển khai F09; bổ sung lịch sử thay đổi. |
