# HealthMate AI Vietnam — Cost Analysis

| Thuộc tính | Giá trị |
|---|---|
| Mã | HM-DISC-005 |
| Phiên bản | 1.0 — Approved |
| Ngày | 10/12/2026 |
| Trạng thái | Đã phê duyệt |
| Vị trí | docs/00-discovery/cost-analysis.md |

## 1. Mục tiêu
Tối ưu chi phí Web MVP cho một sinh viên; giữ kiến trúc Modular Monolith, React, Spring Boot, MySQL, Docker và Caddy theo D04. Không mua GPU, không triển khai vector database riêng. Mobile và RAG nâng cao nằm ngoài dự toán MVP.

## 2. Chi phí phát triển
GitHub, Trello, Figma dùng gói miễn phí trong hạn mức; Java, Spring Boot, React, MySQL Community không cần mua giấy phép cho phương án này (tuân thủ điều khoản từng thành phần). Docker Desktop dùng theo điều khoản cá nhân. CI/CD dùng hạn mức GitHub Actions. Claude Pro và ChatGPT là chi phí cá nhân riêng, không bao gồm API runtime. Chưa xác minh hóa đơn đăng ký của chủ dự án. Không tính công lao động, máy tính, điện và internet vào chi phí vận hành tăng thêm.

## 3. Hạ tầng
VPS Linux 2 vCPU/4 GB RAM, 30–40 GB SSD là cấu hình khởi điểm cần load test. TrumVPS VN-4 công bố 200.000đ/tháng chưa VAT; Viettel IDC PT4 hiển thị cả 165.000đ và 235.000đ trên cùng trang, cần xác nhận giá thực trả. Dự toán VPS 250.000đ/tháng, backup mã hóa ngoài máy chủ 50.000đ/tháng, domain quy đổi 25.000đ/tháng (giả định 300.000đ/năm, chưa báo giá). HTTPS Let's Encrypt miễn phí. MySQL cùng VPS, không mở cổng DB ra internet. Không giữ ảnh gốc mặc định. Backup phải thử phục hồi; nếu vượt dung lượng dự toán cần tăng ngân sách.

## 4. Chi phí AI
Tham chiếu Gemini 3.1 Flash-Lite Standard: 0,25 USD/triệu token input text/image/video và 1,50 USD/triệu token output. Đây chỉ là model tham chiếu chi phí, chưa chọn model sản xuất. D04 yêu cầu POC Gemini và OpenAI; đối chiếu bảng giá OpenAI khi chọn model cụ thể. Tỷ giá kế hoạch 26.000đ/USD, không phải tỷ giá trực tiếp.

Giả định mỗi lần scan 2.000 input token (gồm ảnh), 500 output token; mỗi lượt chat 1.500 input, 500 output (gồm thinking nếu tính phí). Scan = 32,5đ; chat = 29,25đ. Công thức: (input × giá input + output × giá output)/1.000.000 × tỷ giá. Cộng 30% dự phòng AI cho retry, biến động token/giá; chưa bao gồm thuế/phí thanh toán, grounding, công cụ bổ sung. Đo usage thực trong POC.

## 5. Kịch bản tháng (30 ngày)
| Kịch bản | Người dùng hoạt động | Scan/người/ngày | Chat/người/ngày | AI gốc | AI + 30% | Tổng cùng hạ tầng 325.000đ |
|---|---:|---:|---:|---:|---:|---:|
| Demo | 5 | 1 | 2 | 13.650 | 17.745 | 342.745 |
| Beta | 20 | 2 | 3 | 91.650 | 119.145 | 444.145 |
| Mở rộng | 100 | 2 | 3 | 458.250 | 595.725 | 920.725 |

Giả định mọi người hoạt động đủ 30 ngày. Kịch bản mở rộng chưa tính nâng cấp VPS. Tổng chưa gồm thuế, phí thanh toán và subscription cá nhân. Local POC bằng dữ liệu giả lập có thể không phát sinh chi phí hạ tầng, nhưng API trả phí vẫn có thể phát sinh.

## 6. Kiểm soát chi phí và quyền riêng tư
- Free tier chỉ dùng dữ liệu giả lập/không nhạy cảm; bảng giá Google ghi dữ liệu free tier có thể dùng cải thiện sản phẩm. Paid tier không tự động đồng nghĩa tuân thủ pháp luật; D06 phải kiểm tra điều khoản, retention, chuyển dữ liệu và đồng ý trước beta.
- Backend giữ API key, xác thực, giới hạn 2 scan và 3 chat/người/ngày cho beta; giới hạn toàn hệ thống theo ngân sách.
- Giới hạn kích thước ảnh, context và output; retry tối đa một lần cho lỗi tạm thời; không retry vô hạn. Không tự động chuyển provider.
- Ghi usage token và chi phí ước tính, không log nội dung sức khỏe; cảnh báo 50/80/100% ngân sách. Chặn gọi AI khi đạt trần nội bộ, vẫn cho nhập bữa ăn thủ công; đối chiếu hóa đơn thực tế. Cảnh báo billing của provider không mặc nhiên là hard cap.
- Ngân sách đề xuất 500.000đ/tháng cho beta, chưa gồm subscription; dành 175.000đ cho AI, thuế/phí và phát sinh sau hạ tầng. Giới hạn AI nội bộ 130.000đ, chừa 45.000đ dự phòng; không bảo đảm tổng thực trả nếu thuế/phí vượt dự phòng.

## 7. Nghiệm thu
Xác nhận ngân sách với chủ dự án; chọn model sau POC D04; đo token ảnh/chat, latency, lỗi, chi phí thực; xác minh giá VPS và domain, backup, điều khoản xử lý dữ liệu; kiểm thử quota và ngắt AI; không phát hành chatbot nếu chưa đạt yêu cầu an toàn. Chưa mua dịch vụ hay gọi API trong nghiên cứu này.

## 8. Nguồn tham chiếu (tra cứu 10/12/2026)
- Google Gemini API pricing: https://ai.google.dev/gemini-api/docs/pricing?hl=en
- OpenAI API pricing: https://developers.openai.com/api/docs/pricing
- TrumVPS: https://trumvps.vn/bang-gia/
- Viettel IDC: https://vietteldc.com.vn/vps-gia-re/
- D04: ai-feasibility.md (đã duyệt; provider chưa chốt).

## 9. Quyết định đề xuất
Phát triển local trước, thuê VPS khi cần demo; dùng một provider API sau POC, không GPU. Mục tiêu beta 20 người, trần dự toán 500.000đ/tháng. Chờ chủ dự án duyệt. D06 tiếp tục nghiên cứu bảo mật và pháp lý.

## Phê duyệt
Chủ dự án chốt D05 ngày 10/12/2026. Ngân sách là dự toán, chưa mua dịch vụ.
