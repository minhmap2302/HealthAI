# CaloViet — HealthMate AI Vietnam: Change Request `HM-CR-002`
## All-Age Adaptive Policy (`V1` Fail-Closed Policy & Synthetic G1 Isolation)

| Thuộc tính | Giá trị |
|---|---|
| **Change Request ID** | `HM-CR-002` (kế thừa & mở rộng có kiểm soát từ `HM-CR-001`) |
| **Phiên bản / Ngày** | `1.0` · `20/12/2026` |
| **Product Owner** | Nguyễn Tiến Minh |
| **Trạng thái phê duyệt** | `HM-CR-002A: ACCEPTED` · `HM-CR-002B: CONDITIONALLY ACCEPTED` · `HM-CR-002C/D: IN IMPLEMENTATION & VERIFICATION` |
| **Baseline kỹ thuật** | `main` @ `e810350cff228083e773d7dba22ab83557d7c249` (PR #13 `MERGED`, Post-merge CI `3/3 SUCCESS`) |

## 1. Quyết định PO & Điều chỉnh Bắt buộc (`CR2-DEC-01..10`, `ADJ-CR2-01..05`, `CR2-R01..04`)

- **`CR2-DEC-01` (Option B) & `CR2-DEC-02` (Option A):** Đăng ký & vận hành người dùng thật giữ cứng **`18+`** (`422 AGE_ELIGIBILITY_UNDER_18`). Kịch bản `< 18` chỉ được phép dưới dạng **mô phỏng tổng hợp cô lập (isolated synthetic G1 demo)** trong profile `test`/`demo-synthetic`; người dùng thật `< 18` ở `G2+` giữ **HARD-BLOCKED** sau đủ `AGE-G01..AGE-G06` + duyệt PO.
- **`CR2-DEC-03` (Option A) & `CR2-R01`:** Triển khai **`AgeEligibilityPolicy`** tập trung phía server (fail-closed), tính tuổi từ `users.birth_date` + `Clock` (UTC), bổ sung đối tượng additive `eligibility` (`ageBand`, `isSyntheticDemo`, `policyVersion`, `capabilities`) trong `GET /api/v1/auth/me` và mã lỗi RFC 7807 `403 FEATURE_RESTRICTED_FOR_AGE_GROUP`.
- **`CR2-DEC-04` (Option A):** Trì hoãn tài khoản giám hộ, `guardian_links` và ReBAC gia đình sang V2; cấm thu CCCD/giấy tờ định danh (`BR-06`, `AGE-G01`, `AGE-G06`).
- **`CR2-DEC-05` (Option A) & `ADJ-CR2-04`:** Cấm áp dụng BMI/BMR/TDEE người lớn cho `< 18` (trả `UNAVAILABLE_FOR_AGE_GROUP` + `null`, không bịa công thức nhi khoa hay ngưỡng tuổi người cao tuổi; bảo toàn `HM-BA-007` & `AGE-G02`).
- **`CR2-DEC-06` (Option A):** Khóa server-side mục tiêu giảm cân & thâm hụt calo cho `< 18`, chỉ cho phép theo dõi tổng hợp trung tính (`BR-24`, `AGE-G03`).
- **`CR2-DEC-07` (Option A):** Flyway **`V1` bất biến**; không tạo migration/bảng thừa trong `HM-CR-002C`; mở rộng tương lai chỉ dùng migration additive `V2+`.
- **`CR2-DEC-08` (Option A):** Khóa đúng allowlist 7 tài liệu chuẩn; bảo toàn byte-for-byte `HM-CR-001`, `HM-BA-003` và `D01–D07`.
- **`CR2-DEC-09` (Option A):** Giữ **`F09 LOCKED`**, quota `3` chat/ngày, không lưu chat & không contextual retrieval trong V1; AI Companion A+B+C chỉ là định hướng UI/UX; `MOCK_ONLY`, `F05 BLOCKED`; consent AI không mở `F09`.
- **`CR2-DEC-10` (Option A):** Bảo vệ mốc G1 Demo `2027-01-10` & lõi `F01–F08`; hoãn cưỡng chế tính năng cụ thể (`CR2-AC-13..15`) sang `HM-DEV-002B+`.
- **Điều chỉnh & Rà soát (`ADJ-CR2-01..05`, `CR2-R01..04`):** Cô lập synthetic (cấm cờ bypass `prod`/đăng ký công khai/client-controlled identity); Backend là nguồn thẩm quyền duy nhất (FE fail-closed); bảo toàn 100% Authentication Baseline (`18` BE + `5` FE test); khóa allowlist mã nguồn chính xác.

## 2. Truy vết Yêu cầu (`CR2-REQ-01..14`) & Tiêu chí Chấp nhận (`CR2-AC-01..18`)

- **Thực thi tại `HM-CR-002C/D` (`CR2-AC-01..12`):** `CR2-AC-01` (đăng ký `18+`), `CR2-AC-02` (chặn đăng ký `< 18`), `CR2-AC-03` (biên đúng sinh nhật 18), `CR2-AC-04` (fail-closed `null`/tương lai/`>120`), `CR2-AC-05` (chuyển tuổi động theo `Clock`), `CR2-AC-06` (additive `/auth/me`), `CR2-AC-07` (bỏ qua giả mạo client), `CR2-AC-08` (thứ tự ưu tiên cổng & khóa `F05`/`F09`), `CR2-AC-09` (cô lập synthetic & chặn `prod`), `CR2-AC-10` (hồi quy `18` BE + `5` FE), `CR2-AC-11` (bất biến Flyway `V1`), `CR2-AC-12` (Governance, `AGENTS.md < 12KB`, Ledger `62/140`).
- **Hoãn tới `HM-DEV-002B+` (`CR2-AC-13..15`):** `CR2-AC-13` (`F03` `UNAVAILABLE_FOR_AGE_GROUP` & `null`), `CR2-AC-14` (chặn giảm cân `< 18` `403`), `CR2-AC-15` (chặn stale capability gọi trực tiếp API).
- **Phụ thuộc thẩm định ngoài (`CR2-AC-16..18`):** `CR2-AC-16` (`AGE-G02`/`STK-05` lâm sàng), `CR2-AC-17` (`AGE-G01` pháp lý Luật `91/2025/QH15`), `CR2-AC-18` (`POC-AI-05` prod & `AGE-G04` AI safety).
