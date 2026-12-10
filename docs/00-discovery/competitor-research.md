# HealthMate AI Vietnam — Competitor Research

| Thuộc tính | Giá trị |
|---|---|
| Mã | HM-DISC-002 |
| Phiên bản | 1.1 — Approved |
| Ngày | 10/12/2026 |
| Trạng thái | Đã phê duyệt định hướng — 10/12/2026 |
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
Có = tính năng ghi nhận từ mô tả công khai trong nghiên cứu trước; ? = chưa xác minh (Pending Validation); KH = kế hoạch, chưa triển khai. Lưu ý: CaloCalo và CalSnap chưa đưa vào ma trận này và các ô `?` giữ nguyên trạng thái Pending Validation, không tự suy diễn.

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
MVP giữ nguyên phạm vi F01–F09 theo D07 (F01 Authentication & Authorization, F02 Health Profile, F03 Health Calculator, F04 Vietnamese Food Database, F05 AI Food Scanner có xác nhận, F06 Nutrition Diary, F07 Weight Tracking, F08 Health Dashboard và F09 AI Health Assistant triển khai sau khi F01–F08 ổn định và chỉ mở công khai khi đạt safety gate). RAG chuyên sâu, thực đơn ngân sách VNĐ và Mobile để sau. Đề xuất trải nghiệm các đối thủ với cùng một bộ món ăn, so sánh thao tác chỉnh khẩu phần, nguồn số liệu, quyền riêng tư và chi phí; dự kiến khảo sát 5–10 người trưởng thành Việt Nam (Pending Validation — chưa thực hiện, không tự tạo kết quả khảo sát). Không dùng dữ liệu sức khỏe thật khi thử nghiệm AI.

## 6. Hướng dẫn agent và nghiệm thu
Không sao chép giao diện, nội dung hoặc dữ liệu độc quyền; không tự mở rộng MVP. Các liên kết ở mục 2 là nguồn tham khảo từ D02; các mức cạnh tranh là nhận định định tính. Trạng thái `Approved` chỉ thể hiện định hướng được Project Owner chấp thuận ngày 10/12/2026, không đồng nghĩa với xác nhận tính năng đối thủ, kết quả khảo sát, độ chính xác AI hay tuân thủ pháp lý.

## Lịch sử thay đổi
| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| 1.0 | 10/12/2026 | Phê duyệt định hướng nghiên cứu đối thủ (HM-DISC-002). |
| 1.1 | 10/12/2026 | Đồng bộ phạm vi MVP F01–F09 theo D07; ghi rõ trạng thái Pending Validation cho ma trận đối thủ và kế hoạch khảo sát 5–10 người dùng; bổ sung lịch sử thay đổi. |
