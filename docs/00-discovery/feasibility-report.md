# HealthMate AI Vietnam — Feasibility Report

| Thuộc tính | Giá trị |
|---|---|
| Mã | HM-DISC-007 |
| Phiên bản | 1.0 — Approved |
| Ngày | 10/12/2026 |
| Trạng thái | Đã phê duyệt định hướng (CONDITIONAL GO) — 10/12/2026 |
| Vị trí | docs/00-discovery/feasibility-report.md |

## 1. Mục tiêu và quyết định đã duyệt
HealthMate AI là trợ lý quản lý sức khỏe và dinh dưỡng dành cho người trưởng thành tại Việt Nam. Web trước, Mobile sau; mục tiêu là xây dựng **sản phẩm thực tế**, ưu tiên hoàn thiện **G1 Demo** trước khi tiến tới **G2 Beta** với người dùng thật. Quyết định đã được Project Owner phê duyệt ngày 10/12/2026: **CONDITIONAL GO** — tiếp tục phân tích và phát triển MVP, chưa phát hành với dữ liệu sức khỏe thật khi chưa đạt các điều kiện an toàn, bảo mật và pháp lý.

## 2. Tổng hợp nghiên cứu
| Tài liệu | Kết luận |
|---|---|
| D01 — open-source-research.md | Tham khảo FoodDetector, Iron Log, Fud AI và các nguồn khác; không sao chép khi chưa xác minh giấy phép. |
| D02 — competitor-research.md | Thị trường cạnh tranh cao; ưu tiên minh bạch dinh dưỡng, chatbot an toàn và cá nhân hóa cho người Việt. |
| D03 — nutrition-data-research.md | USDA làm nguồn khởi tạo; công thức món Việt có nguồn; xác minh quyền sử dụng dữ liệu Việt Nam. |
| D04 — ai-feasibility.md | Spring AI, Vision, Structured Output; thử nghiệm Gemini và OpenAI trước khi chọn provider. |
| D05 — cost-analysis.md | Local trước; ngân sách vận hành tối đa dự kiến 500.000đ/tháng. |
| D06 — security-legal-research.md | Privacy by design, kiểm soát P0, dữ liệu giả lập trước khi đạt release gate. |

D01–D07 đã được Project Owner phê duyệt định hướng ngày 10/12/2026. Trạng thái `Approved` chỉ thể hiện định hướng được chấp thuận, không đồng nghĩa đã kiểm chứng kỹ thuật, khảo sát người dùng, an toàn y tế hay tuân thủ pháp luật.

## 3. Đánh giá tính khả thi
| Khía cạnh | Đánh giá | Điều kiện |
|---|---|---|
| Thị trường | Khá | Kiểm chứng nhu cầu người dùng; chưa khảo sát thực tế |
| Nghiệp vụ | Khả thi | Hoàn thiện BA và đặc tả |
| Công nghệ | Khả thi | Modular Monolith, kiểm thử tích hợp |
| Dữ liệu | Có điều kiện | Chuẩn hóa nguồn, giấy phép và khẩu phần |
| AI | Có điều kiện | POC chất lượng, chi phí và an toàn |
| Chi phí | Khả thi theo dự toán | Giới hạn quota, đo chi phí thực tế |
| Bảo mật | Có điều kiện | Kiểm thử các kiểm soát P0 |
| Pháp lý | Chưa hoàn tất | Rà soát trước Beta thật |

## 4. Phạm vi Web MVP đã duyệt (F01–F09)
| ID | Chức năng | Nội dung |
|---|---|---|
| F01 | Authentication & Authorization | Đăng ký, đăng nhập, quản lý phiên, phân quyền |
| F02 | Health Profile | Chiều cao, cân nặng, mục tiêu sức khỏe |
| F03 | Health Calculator | BMI, BMR, TDEE; giải thích giới hạn ước tính. Nghiên cứu chuẩn BMI phù hợp người trưởng thành Việt Nam/châu Á và đánh giá công thức Mifflin-St Jeor cho BMR (Pending Validation — chưa chốt công thức chính thức trước khi xác minh nguồn) |
| F04 | Vietnamese Food Database | Mục tiêu 50 nguyên liệu và 20 món Việt có nguồn |
| F05 | AI Food Scanner | Nhận diện món và ước tính khẩu phần; người dùng xác nhận |
| F06 | Nutrition Diary | Nhật ký ăn uống, năng lượng và macronutrients |
| F07 | Weight Tracking | Lịch sử cân nặng |
| F08 | Health Dashboard | Thống kê dinh dưỡng và tiến độ |
| F09 | AI Health Assistant | Thông tin sức khỏe phổ thông, không chẩn đoán hoặc kê đơn. Triển khai **sau khi F01–F08 ổn định**; **không mở công khai nếu chưa đạt safety gate** |

Quản lý đồng ý, xuất/xóa dữ liệu, bảo mật và quyền riêng tư là yêu cầu xuyên suốt. Backend tính dinh dưỡng từ dữ liệu có nguồn, không dùng số liệu LLM tự sinh. Cho phép nhập thủ công khi AI lỗi hoặc không nhận diện được. **MVP miễn phí**, chưa triển khai thanh toán hoặc subscription.

## 5. Ngoài phạm vi MVP
V2: RAG y khoa, thực đơn theo ngân sách VNĐ, cá nhân hóa nâng cao, mô hình nhận diện món Việt riêng. V3: React Native/Expo Android và iOS, thông báo, tích hợp thiết bị sức khỏe. Không xây dựng chức năng chẩn đoán hoặc kê đơn.

## 6. Kiến trúc và công nghệ dự kiến (phiên bản cụ thể: TBD)
- Frontend: React, TypeScript, Tailwind CSS.
- Backend: Java, Spring Boot, Spring Security, JPA, Flyway; Modular Monolith, REST API dùng chung cho Web và Mobile.
- Database: MySQL; nguồn và phiên bản dữ liệu dinh dưỡng có thể truy vết.
- AI Runtime: Spring AI, Vision, Structured Output, adapter nhà cung cấp; AI Runtime Provider ứng viên là Gemini/OpenAI (TBD / Pending Validation — chưa chọn model chính thức trước POC).
- DevOps: Docker, GitHub Actions, Linux VPS, Caddy; kiểm thử và quét secret/dependency/container.
- Công cụ phát triển & quản lý: Trello, GitHub, Figma; **Antigravity** là AI Coding Agent chính; **ChatGPT** hỗ trợ nghiên cứu, phân tích và review (tách biệt hoàn toàn với AI Runtime Provider trong ứng dụng); áp dụng Agentic Coding và Spec-Driven Development.

## 7. Ngân sách
| Hạng mục | VNĐ/tháng |
|---|---:|
| VPS | 250.000 |
| AI API | 130.000 |
| Backup | 50.000 |
| Domain | 25.000 |
| Dự phòng | 45.000 |
| Tổng | 500.000 |

Không bao gồm gói công cụ AI hỗ trợ phát triển cá nhân (Antigravity/ChatGPT). Dự toán áp dụng cho mục tiêu Beta 20 người dùng theo D05, chưa phải báo giá mua dịch vụ (TBD / Pending Validation). MVP miễn phí, chưa triển khai thanh toán hoặc subscription. Phát triển local trước; giới hạn AI dự kiến 2 ảnh và 3 lượt chat/người/ngày; theo dõi usage, quota và trần ngân sách. Giảm phạm vi nếu vượt ngân sách, không bỏ kiểm soát bảo mật P0.

## 8. Release gates
Ưu tiên hoàn thiện **G1 Demo** trước khi tiến tới **G2 Beta** với người dùng thật:
- G0 Local: dữ liệu giả lập, secret ngoài repo.
- G1 Demo: HTTPS, auth, ownership, upload, quota và log an toàn; dữ liệu giả lập.
- G2 Beta thật: rà soát pháp lý và AI Runtime Provider, quyền dữ liệu, chuyển dữ liệu xuyên biên giới, kiểm thử bảo mật và an toàn AI, rà soát chuyên môn phù hợp. Không mở công khai chatbot nếu chưa đạt safety gate.
- G3 Production (đề xuất): nghiệm thu, giám sát, sao lưu/khôi phục và xử lý sự cố.

## 9. Rủi ro, kế hoạch kiểm chứng và mốc dự kiến
| Rủi ro | Hành động |
|---|---|
| AI nhận diện sai hoặc ước lượng khẩu phần sai | POC-AI-01..02, người dùng xác nhận, nhập thủ công |
| Dữ liệu thiếu hoặc không có quyền sử dụng | POC-DATA-01..03, xác minh giấy phép, nguồn và phiên bản; không tự bịa dữ liệu |
| Chatbot trả lời nguy hiểm | POC-AI-05, quy tắc chuyển hướng cấp cứu 115, rà soát chuyên môn; triển khai F09 sau F01–F08 |
| Rò rỉ dữ liệu sức khỏe | POC-SEC-01, kiểm soát ownership, tối thiểu hóa dữ liệu, đánh giá provider, pentest |
| Vượt ngân sách hoặc tiến độ | POC-AI-04, quota, đo chi phí, ưu tiên chức năng cốt lõi |

**Kế hoạch kiểm chứng hợp nhất (Pending Validation — chưa thực hiện):**
- **POC kỹ thuật** (thực hiện **sau Phase 1 Business Analysis và trước khi chốt System Design**): gồm `POC-DATA-01..03` (D03), `POC-AI-01..06` (D04) và `POC-SEC-01` (D06).
- **Khảo sát người dùng mục tiêu:** dự kiến khảo sát 5–10 người trưởng thành Việt Nam (Pending Validation — chưa thực hiện, không tự tạo kết quả khảo sát).
- **Nghiên cứu công thức F03:** kiểm chứng nguồn chuẩn BMI Việt Nam/châu Á và đánh giá công thức Mifflin-St Jeor cho BMR trước khi chốt.
- **Mốc MVP dự kiến:** **12/01/2027** (cần đánh giá lại khối lượng công việc và nguồn lực thực tế sau Phase 1 và POC; không cam kết cứng trước khi có ước lượng chi tiết).

Chưa chạy POC, chưa pentest, chưa khảo sát người dùng và chưa hoàn tất rà soát pháp lý.

## 10. Quy trình và phê duyệt
Discovery → Business Analysis → POC kỹ thuật → Requirements & System Design → UI/UX → Project Management → Agentic Development → Testing & Security → Deployment & UAT → Maintenance/Mobile.

Mỗi tài liệu cần được duyệt trước khi chuyển bước; mỗi task triển khai cần acceptance criteria, kiểm thử, review diff và commit. Không tự mở rộng nghiệp vụ.

Sau khi đóng Phase 0, chuyển sang `docs/01-business-analysis/` với `problem-statement.md`, `target-audience.md`, `user-personas.md`, `stakeholder-analysis.md`, `business-process.md`, `business-rules.md` và `business-requirements.md`.

Trạng thái D07: Đã được Project Owner phê duyệt định hướng, phạm vi MVP (F01–F09) và quyết định **CONDITIONAL GO** ngày 10/12/2026; sẵn sàng chuyển sang Phase 1.

## Lịch sử thay đổi
| Phiên bản | Ngày | Nội dung thay đổi |
|---|---|---|
| 0.1 | 10/12/2026 | Khởi tạo báo cáo khả thi tổng hợp Phase 0 (HM-DISC-007). |
| 1.0 | 10/12/2026 | Phê duyệt CONDITIONAL GO và phạm vi F01–F09; ghi nhận 12 quyết định PO (Antigravity + ChatGPT, ưu tiên G1 trước G2, F09 sau F01–F08, mốc dự kiến 12/01/2027, BMI/BMR Pending Validation, khảo sát 5–10 người dùng, POC sau BA trước System Design, MVP miễn phí, stack 13 thành phần); hợp nhất kế hoạch POC; bổ sung lịch sử thay đổi. |
