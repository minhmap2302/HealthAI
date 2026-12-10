# HealthMate AI Vietnam — Open-source Research

| Thuộc tính | Giá trị |
|---|---|
| Mã tài liệu | HM-DISC-001 |
| Phiên bản | 1.0 — Approved |
| Ngày | 10/12/2026 |
| Trạng thái | Đã phê duyệt định hướng — 10/12/2026 |
| Vị trí dự kiến | docs/00-discovery/open-source-research.md |

## 1. Mục tiêu
Nghiên cứu các dự án công khai phục vụ nền tảng sức khỏe và dinh dưỡng dành cho người trưởng thành Việt Nam, Web trước, Mobile sau. Ưu tiên nhận diện món Việt, nhật ký dinh dưỡng và hỏi đáp sức khỏe an toàn. Không fork nguyên sản phẩm.

## 2. Phương pháp và giới hạn
Đối chiếu trang GitHub của sáu dự án ngày 10/12/2026. Đây là nghiên cứu tài liệu công khai, không phải audit mã nguồn, benchmark hay xác nhận quyền sử dụng. Các giấy phép nêu dưới đây là ghi nhận sơ bộ từ nghiên cứu trước; cần đọc LICENSE tại commit được chọn trước khi nhập mã. Repository công khai không mặc nhiên là mã nguồn mở.

## 3. Danh mục nghiên cứu
| ID | Repository | Giá trị tham khảo | Quyết định đề xuất |
|---|---|---|---|
| OS01 | [FoodDetector](https://github.com/nvhnam/FoodDetector) | YOLOv10b, VietFood67, nhận diện món Việt | POC mô hình ở giai đoạn nâng cao |
| OS02 | [Iron Log](https://github.com/AndrewTechTips/calorie-tracker) | FastAPI, PWA, Supabase Postgres; phân tích dinh dưỡng theo nguyên liệu | Tham khảo nghiệp vụ, không sao chép mã |
| OS03 | [Fud AI](https://github.com/apoorvdarshan/fud-ai) | Theo dõi calo và tập luyện trên Android/iOS; local-first | Tham khảo UX và quyền riêng tư |
| OS04 | [UIT Together Dataset](https://github.com/mucithane-uyz/uit-together-dataset) | Ứng viên dữ liệu nhận diện món Việt | Kiểm tra mối quan hệ với VinaFood21 và điều kiện truy cập (TBD / Pending Validation) |
| OS05 | [Open Food Facts](https://github.com/openfoodfacts/openfoodfacts-server) | Server, API và dữ liệu thực phẩm | Đánh giá API cho thực phẩm đóng gói |
| OS06 | [Telemed AI](https://github.com/wecncodecrew/Telemed-AI) | Chatbot theo hướng GraphRAG | Tham khảo kiến trúc; không dùng làm căn cứ chẩn đoán |

## 4. Phân tích và so sánh
- FoodDetector: tác giả báo cáo mAP50 0,92; chưa tái lập kết quả. Chỉ số phát hiện đối tượng không đo độ chính xác calo. Cần kiểm tra món hỗn hợp, khẩu phần và giấy phép trọng số.
- Iron Log: gần nhất với nghiệp vụ ảnh → nguyên liệu → dinh dưỡng. Stack khác Spring Boot; học luồng nghiệp vụ thay vì chuyển nguyên mã.
- Fud AI: hữu ích cho thiết kế mobile và giảm dữ liệu gửi ra ngoài. Không mặc định có thể tái sử dụng giao diện native trong React Native.
- UIT Together: dữ liệu phân loại ảnh không thay thế bảng thành phần dinh dưỡng.
- Open Food Facts: phù hợp khảo sát thực phẩm có mã vạch; không mặc định đủ món Việt chế biến tại nhà.
- Telemed AI: RAG có thể hỗ trợ truy xuất nguồn nhưng không loại bỏ hallucination. Chưa có bằng chứng kiểm chứng lâm sàng trong nghiên cứu này.

## 5. Giấy phép và quyền tái sử dụng
| Thành phần | Ghi nhận sơ bộ | Điều kiện trước khi sử dụng |
|---|---|---|
| FoodDetector | MIT ở cấp repo theo nghiên cứu trước | Xác minh LICENSE, dataset, weights, Ultralytics và dependencies riêng |
| Iron Log | Chưa xác định | Không nhập mã khi chưa có giấy phép hoặc sự cho phép |
| Fud AI | MIT ở cấp repo theo nghiên cứu trước | Xác minh LICENSE và giữ thông báo bản quyền nếu tái sử dụng |
| VinaFood21 | Chưa xác định (TBD) | Kiểm tra mối quan hệ với OS04, quyền truy cập, huấn luyện, phân phối và thương mại (Pending Validation) |
| Open Food Facts | AGPL cho server, ODbL cho database theo nghiên cứu trước | Kiểm tra điều khoản API, attribution, share-alike và ảnh riêng |
| Telemed AI | Chưa xác định | Chỉ tham khảo ý tưởng; kiểm tra quyền nguồn tài liệu y khoa |

Không có thành phần bên thứ ba nào được phê duyệt nhập mã tại D01. Trước tích hợp, ghi URL, commit/version, LICENSE, nghĩa vụ, nguồn dữ liệu và kết quả kiểm tra vào THIRD_PARTY_NOTICES.md; rà soát lỗ hổng và điều khoản nhà cung cấp.

## 6. Hướng phát triển riêng
Bản địa hóa tên món, đơn vị bát/tô/đĩa/gram, tiếng Việt và dữ liệu dinh dưỡng có nguồn. Người dùng xác nhận món và khối lượng trước khi lưu. Không coi ảnh là phép đo chính xác khẩu phần. Cho phép nhập tay khi AI không chắc hoặc không có dữ liệu. Không tự sinh giá trị dinh dưỡng rồi trình bày như dữ kiện đã xác minh.

## 7. Kiến trúc định hướng đã duyệt (chi tiết stack xem D07; phiên bản cụ thể: TBD)
React + TypeScript → Spring Boot REST API → MySQL. Tách FoodRecognitionProvider và NutritionDataProvider để thay nhà cung cấp AI hoặc dữ liệu mà không đổi nghiệp vụ. Backend xác thực JSON đầu ra, tính dinh dưỡng theo khối lượng và dữ liệu có nguồn; ví dụ kcal = kcal/100g × gram/100. Lưu nguồn, phiên bản dữ liệu và trạng thái xác nhận. API dùng chung cho React Native/Expo sau này. MVP ưu tiên Vision API; mô hình YOLO riêng và RAG nâng cao để sau khi có bằng chứng khả thi. Không đưa API key vào frontend.

## 8. Rủi ro và giới hạn
- Nhận diện sai món hoặc khối lượng; hiển thị ước tính và cho phép sửa.
- Thiếu dữ liệu món Việt; không tự bịa số liệu, hỗ trợ nhập tay có nhãn.
- Dữ liệu sức khỏe nhạy cảm; tối thiểu hóa, phân quyền theo người dùng, đồng ý trước khi gửi bên thứ ba, không log nội dung nhạy cảm; chính sách lưu/xóa cần chốt ở D06.
- Chatbot không chẩn đoán, kê đơn hay thay bác sĩ; cảnh báo dấu hiệu cấp cứu và khuyến nghị tìm trợ giúp y tế phù hợp.
- Chi phí, latency, quyền sử dụng và độ chính xác chưa được đo. Không cam kết deadline hoặc chất lượng lâm sàng từ README.

## 9. Kế hoạch POC (chưa chạy — Pending Validation)
Kế hoạch POC được chuẩn hóa và hợp nhất mã kiểm thử giữa D01, D03, D04, D06 và D07; thời điểm thực hiện **sau Phase 1 (Business Analysis) và trước khi chốt System Design**:

| Mã hợp nhất | Phạm vi kiểm thử | Tài liệu chủ sở hữu |
|---|---|---|
| POC-DATA-01..03 | Đối chiếu nguyên liệu nguồn, tính 5 công thức đã cân, kiểm thử biên dữ liệu | D03 (`nutrition-data-research.md`) |
| POC-AI-01..06 | Nhận diện 30 ảnh món Việt, ước lượng 20 khẩu phần đã cân, JSON schema, latency/chi phí, an toàn chatbot 40 câu, fallback lỗi | D04 (`ai-feasibility.md`) |
| POC-SEC-01 | Quyền truy cập (cách ly tài khoản A/B), luồng dữ liệu ảnh (EXIF/không lưu gốc) và log redaction | D06 (`security-legal-research.md`) |

Ngưỡng chấp nhận định lượng và kết quả đo là `Pending Validation` tại D04/D05; không sử dụng dữ liệu sức khỏe thật trong POC. Mẫu nhỏ chỉ phục vụ sàng lọc kỹ thuật, không chứng minh độ chính xác trên toàn dân số.

## 10. Kết luận và nghiệm thu
Đề xuất tham khảo FoodDetector (AI), Iron Log (nghiệp vụ), Fud AI (UX), khảo sát ba nguồn còn lại theo mục đích riêng. Không tích hợp mã, mua API hay huấn luyện mô hình ở bước này.
- [x] Xác định sáu nguồn và vai trò tham khảo.
- [x] Phân tích sơ bộ, đề xuất kiến trúc và POC.
- [ ] Xác minh đầy đủ giấy phép tại commit cụ thể trước tái sử dụng (Pending Validation).
- [x] Chủ dự án duyệt định hướng tài liệu (10/12/2026).

D01 đã được Project Owner phê duyệt định hướng ngày 10/12/2026 như báo cáo nghiên cứu sơ bộ. Trạng thái `Approved` chỉ thể hiện định hướng được chấp thuận, không đồng nghĩa duyệt tích hợp dependency hay đã kiểm chứng kỹ thuật, pháp lý hoặc an toàn y tế.

## Lịch sử thay đổi
| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| 0.1 | 10/12/2026 | Khởi tạo bản nháp nghiên cứu mã nguồn mở (HM-DISC-001). |
| 1.0 | 10/12/2026 | Đồng bộ trạng thái Approved theo phê duyệt PO; chuẩn hóa mã POC hợp nhất; gắn nhãn TBD / Pending Validation cho các hạng mục chưa xác minh. |
