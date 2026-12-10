# HealthMate AI Vietnam — Nutrition Data Research

| Thuộc tính | Giá trị |
|---|---|
| Mã | HM-DISC-003 |
| Phiên bản | 1.1 — Approved |
| Ngày | 10/12/2026 |
| Trạng thái | Đã phê duyệt định hướng — 10/12/2026 |
| Vị trí | docs/00-discovery/nutrition-data-research.md |

## 1. Mục tiêu
Xác định nguồn dữ liệu hợp pháp, có thể truy vết để tính năng lượng, protein, carbohydrate và chất béo cho món ăn Việt Nam. Không dùng số liệu LLM tự sinh làm dữ liệu chuẩn.

## 2. Nguồn dữ liệu và quyền sử dụng
| Nguồn | Giá trị | Quyết định đề xuất |
|---|---|---|
| Bảng thành phần thực phẩm Việt Nam 2017, Bộ Y tế | Tham chiếu nội địa; FAO ghi nhận ấn phẩm 302 trang | Ưu tiên nếu xác minh quyền số hóa và tái sử dụng (Pending Validation); chưa nhập dữ liệu |
| USDA FoodData Central | Dữ liệu nguyên liệu, thực phẩm chế biến, API và tải CSV/JSON | Nguồn khởi tạo MVP; CC0; ghi nguồn |
| Open Food Facts | Nhãn dinh dưỡng thực phẩm đóng gói, mã vạch | Giai đoạn sau; kiểm tra ODbL và điều kiện ảnh/API trước tích hợp |
| FoodDetector/VinaFood21 | Nhận diện món ăn, dữ liệu ảnh | Không coi là nguồn dinh dưỡng chuẩn; kiểm tra quyền dataset/model riêng |
| Công thức tự xây dựng | Món Việt từ nguyên liệu có nguồn và khối lượng | MVP; công bố là công thức tham chiếu, không phải giá trị mọi suất ăn |

FAO xác nhận sự tồn tại của bảng Việt Nam 2017, không xác nhận quyền tái sử dụng (Pending Validation). USDA công bố CC0, API cần key, giới hạn mặc định 1.000 yêu cầu/giờ/IP. Chưa gọi API, tải dataset hoặc đối chiếu bản ghi thực tế (Pending Validation). Không mặc định dữ liệu USDA đại diện chính xác thực phẩm Việt Nam.

## 3. Phạm vi dữ liệu MVP đề xuất
50 nguyên liệu và 20 món Việt phổ biến là mục tiêu thử nghiệm, không phải số bản ghi đã có. Ví dụ: cơm, bún, bánh phở, thịt lợn, gà, trứng, đậu phụ, rau, dầu; phở bò, bún chả, bánh mì, cơm tấm. Chọn bản ghi đúng trạng thái sống/chín và phần ăn được. Khẩu phần bát/tô/đĩa phải có quy đổi gram có căn cứ hoặc người dùng nhập gram; không quy đổi ml sang gram nếu chưa biết khối lượng riêng.

## 4. Mô hình dữ liệu sơ bộ
- Food: id, nameVi, nameEn, aliases, preparationState, edibleBasis, kcalPer100g, proteinPer100g, carbPer100g, fatPer100g, sourceId, sourceRecordId, sourceVersion, reviewStatus.
- DataSource: name, url, license, retrievedAt, version, reuseStatus.
- Recipe: nameVi, version, cookedYieldGrams, reviewStatus.
- RecipeIngredient: recipeId, foodId, edibleGrams.
- MealEntry: userId, consumedAt, confirmedGrams, nutrientSnapshot, sourceVersion, estimationFlag.
- Portion: foodId, labelVi, grams, evidence.
Đây là mô hình đề xuất, chưa phải ERD chính thức. Dữ liệu thiếu lưu null, không thay bằng 0. Dữ liệu nhật ký lưu snapshot để cập nhật bảng thực phẩm không làm đổi lịch sử.

## 5. Quy tắc tính toán
Nutrient = nutrientPer100g × edibleGrams / 100. Tổng món = tổng nguyên liệu, có điều chỉnh lượng dầu, phần bỏ đi và thay đổi do chế biến khi có căn cứ. Nếu tính theo 100g món chín, cần khối lượng thành phẩm; không dùng tổng khối lượng sống thay thế. Ưu tiên năng lượng công bố của nguồn; 4×protein + 4×carb + 9×fat chỉ là phép kiểm tra gần đúng, không tự ghi đè nguồn. Làm tròn ở bước hiển thị.

## 6. Luồng AI Vision
Ảnh → AI trả JSON tên món, nguyên liệu, khẩu phần ước tính → tìm Food/Recipe → người dùng xác nhận/chỉnh sửa → backend tính → lưu nhật ký. Không có bản ghi phù hợp thì yêu cầu chọn hoặc nhập thủ công có nhãn tự khai; không bịa số liệu. Hiển thị nguồn và nhãn ước tính. Không suy ra chính xác gram, dị ứng hay lượng dầu từ ảnh. Không gửi hồ sơ sức khỏe kèm ảnh nếu không cần.

## 7. Pipeline dữ liệu
Kiểm tra quyền → tải bản dữ liệu được phép → chuẩn hóa đơn vị → ánh xạ tên Việt → kiểm tra trùng và giá trị bất thường → review → import có phiên bản → test → phát hành. Giữ API key ở backend; cache dữ liệu phù hợp điều khoản. Không trộn dữ liệu ODbL vào kho riêng trước khi đánh giá nghĩa vụ giấy phép.

## 8. POC và nghiệm thu đề xuất (Pending Validation)
Thực hiện **sau Phase 1 (Business Analysis) và trước khi chốt System Design**:
- POC-DATA-01: đối chiếu 10 nguyên liệu với bản ghi nguồn và trạng thái chế biến.
- POC-DATA-02: tính 5 công thức có khối lượng đã cân; đối chiếu phép tính độc lập.
- POC-DATA-03: kiểm thử biên dữ liệu (dữ liệu thiếu `null`, đơn vị sai, không tìm thấy món, API lỗi và sửa khẩu phần).
- Ghi chú hợp nhất: thử nghiệm nhận diện ảnh món Việt và sai số khẩu phần qua ảnh (trước đây là POC-DATA-03) được hợp nhất vào `POC-AI-01` và `POC-AI-02` tại D04 (`ai-feasibility.md`) để tránh trùng lặp mã kiểm thử.
- Gate: mọi bản ghi phát hành có nguồn, đơn vị, quyền sử dụng đã kiểm tra; toàn bộ test công thức bắt buộc qua; không có số liệu AI giả làm dữ liệu chuẩn. Ngưỡng sai số ảnh chốt sau POC. Chưa thực hiện các thử nghiệm.

## 9. Nguồn chính thức (tra cứu 10/12/2026)
- FAO, Vietnamese Food Composition Table 2017: https://www.fao.org/food-composition/tables-and-databases/detail/%28viet-nam--2017%29-vietnamese-food-composition-table/en
- Viện Dinh dưỡng, thư viện: https://chuyentrang.viendinhduong.vn/viewfilenew/vi/thu-vien-sach-chuyen-nganh/189/1.html
- USDA FoodData Central, dữ liệu và CC0: https://fdc.nal.usda.gov/
- USDA API: https://fdc.nal.usda.gov/api-guide/
- USDA Downloads: https://fdc.nal.usda.gov/download-datasets/
- Open Food Facts (nguồn ứng viên từ D01): https://github.com/openfoodfacts/openfoodfacts-server

## 10. Quyết định đã duyệt
Dùng USDA làm nền khởi tạo, bản địa hóa tên và công thức Việt; ưu tiên nguồn Việt khi có quyền tái sử dụng; hoãn mã vạch. Mục tiêu 50 nguyên liệu/20 món cần điều chỉnh theo thời gian. Agent không tự nhập dữ liệu chưa xác minh, không tự huấn luyện mô hình, không mở rộng phạm vi. D03 được Project Owner phê duyệt định hướng ngày 10/12/2026; trạng thái `Approved` không đồng nghĩa đã có database thực tế hay đã kiểm chứng kỹ thuật/pháp lý.

## Lịch sử thay đổi
| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| 1.0 | 10/12/2026 | Phê duyệt định hướng dữ liệu dinh dưỡng (HM-DISC-003). |
| 1.1 | 10/12/2026 | Chuẩn hóa mã POC-DATA-01..03 và hợp nhất phần thử nghiệm ảnh sang POC-AI-01..02 (D04); cập nhật tiêu đề Mục 10 và trạng thái Pending Validation; bổ sung lịch sử thay đổi. |
