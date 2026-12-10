# HealthMate AI Vietnam — Competitor Research

| Thuộc tính | Giá trị |
|---|---|
| Mã | HM-DISC-002 |
| Phiên bản | 1.0 — Approved |
| Ngày | 10/12/2026 |
| Trạng thái | Người dùng đã duyệt định hướng nghiên cứu |
| Vị trí | docs/00-discovery/competitor-research.md |

## 1. Mục tiêu và phương pháp
Đánh giá sản phẩm dinh dưỡng và sức khỏe phục vụ người Việt; xác định giả thuyết khác biệt cho Web MVP và Mobile sau này. Tổng hợp nghiên cứu công khai D02 đã trình bày và được duyệt; chưa chạy thử ứng dụng, chưa xác minh lại từng trang trong lần lập file này, chưa khảo sát khách hàng.

## 2. Đối thủ
| Sản phẩm | Tính năng ghi nhận sơ bộ | Mức cạnh tranh đề xuất |
|---|---|---|
| [Wao](https://wao.vn/) | Ảnh, giọng nói, khẩu phần, nhật ký món Việt | Rất cao |
| [the Meal](https://play.google.com/store/apps/details?id=com.themeal.app) | Quét ảnh, dinh dưỡng, thực đơn, theo dõi sức khỏe | Rất cao |
| [Eatsy](https://play.google.com/store/apps/details?id=vn.com.eatsy) | Nhận diện món, calo, cân nặng, kế hoạch dinh dưỡng | Cao |
| [CaloCalo](https://calocalo.app/vi/) | Ảnh, khẩu phần, vi chất, món Việt | Cao |
| [Calies](https://calies.co/vn) | Web/iOS, ảnh, chỉnh nguyên liệu, đồng bộ | Cao |
| [CalSnap](https://calsnap.asia/vi) | Ảnh, giọng nói, nhật ký, nước, cân nặng | Cao |

## 3. Ma trận
Có = tính năng ghi nhận từ mô tả công khai trong nghiên cứu trước; ? = chưa xác minh; KH = kế hoạch, chưa triển khai.

| Tính năng | Wao | the Meal | Eatsy | Calies | HealthMate |
|---|---|---|---|---|---|
| Tiếng Việt | Có | Có | Có | Có | KH |
| Quét ảnh | Có | Có | Có | Có | KH |
| Món Việt chuyên biệt | Có | Có | ? | ? | KH |
| Nhật ký dinh dưỡng | Có | Có | Có | Có | KH |
| Cá nhân hóa thực đơn | ? | Có | Có | ? | KH |
| Cân nặng | ? | ? | Có | ? | KH |
| Web | ? | ? | ? | Có | KH |
| Chatbot sức khỏe | ? | ? | ? | ? | KH |
| RAG y khoa | ? | ? | ? | ? | KH |
| Thực đơn theo ngân sách VNĐ | ? | ? | ? | ? | KH |

## 4. Định vị và giả thuyết cạnh tranh
- USP01 (P0): Minh bạch nguồn và cách tính dinh dưỡng, cho phép sửa khẩu phần.
- USP02 (P0): Chatbot hiểu ngữ cảnh được người dùng cho phép, có giới hạn an toàn; không chẩn đoán hoặc kê đơn.
- USP03 (P1): Thực đơn theo ngân sách VNĐ, giai đoạn mở rộng.
- USP04 (P1): Trải nghiệm Web và Mobile đồng nhất, backend dùng chung.
Không khẳng định các USP là độc nhất. Nhận diện món Việt qua ảnh đã có đối thủ triển khai.

## 5. Phạm vi và kiểm chứng
MVP ưu tiên nhật ký dinh dưỡng, hồ sơ sức khỏe, tính toán, quét ảnh có xác nhận và chatbot thông tin cơ bản. RAG chuyên sâu, ngân sách, Mobile để sau. Đề xuất trải nghiệm các đối thủ với cùng một bộ món ăn, so sánh thao tác chỉnh khẩu phần, nguồn số liệu, quyền riêng tư và chi phí; khảo sát 5–10 người trưởng thành Việt Nam. Không dùng dữ liệu sức khỏe thật khi thử nghiệm AI. Chưa có kết quả kiểm chứng.

## 6. Hướng dẫn agent và nghiệm thu
Không sao chép giao diện, nội dung hoặc dữ liệu độc quyền; không tự mở rộng MVP. Các liên kết ở mục 2 là nguồn tham khảo từ D02; các mức cạnh tranh là nhận định định tính. Phê duyệt tài liệu không đồng nghĩa với xác nhận tính năng đối thủ hoặc độ chính xác AI. D02 được người dùng duyệt ngày 10/12/2026; chuyển D03. Chưa commit hoặc cập nhật Trello/Excel.
