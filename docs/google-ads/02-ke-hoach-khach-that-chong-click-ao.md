# Kế hoạch Google Ads: lấy khách thật, giảm click ảo và bot

Áp dụng cho đợt quảng cáo Saigonicom cùng RIKY. Tài liệu dùng chung cho HearS và RIKY.

**Đợt 1 (đã thống nhất trong nhóm Zalo):** văn phòng ảo Đà Nẵng là ưu tiên số 1, chiến dịch Đà Nẵng tách riêng, bật 27/12/2026, ngân sách tháng đầu khoảng 15 triệu đồng. TP.HCM chưa chạy lúc này. RIKY quyết định cấu trúc chiến dịch, từ khóa, giá thầu; Saigonicom quyết định giá, nội dung nói về dịch vụ và trang đích.

**Khuôn khổ nội dung Saigonicom đặt ra:** viết đúng tên SAIGONICOM; chưa ghi giá Đà Nẵng cho đến khi chốt; không hứa chỗ ngồi coworking tại Đà Nẵng; không dùng "hợp pháp 100%", con số % tiết kiệm, "24/7"; dùng "Văn phòng ảo chỉ từ…" để khách không hiểu nhầm là thuê văn phòng thật.

## 1. Thế nào là một khách thật (chuyển đổi chính)

Chỉ tính là chuyển đổi chính những hành động cho thấy người thật muốn liên hệ:

| Hành động | Cách đo | Loại |
|---|---|---|
| Gửi form hợp lệ (số điện thoại đúng, qua bộ lọc bot) | `form_submit` trong `assets/lead-tracking.js` | Chính |
| Bấm gọi hotline trên website | `phone_click` | Chính |
| Bấm Chat Zalo | `zalo_click` | Chính |
| Cuộc gọi từ tiện ích cuộc gọi trên quảng cáo, kéo dài từ 60 giây | Cài trong Google Ads | Chính |
| Bấm Messenger, SMS | `messenger_click`, `sms_click` | Phụ (chỉ quan sát) |

Không dùng lượt xem trang, thời gian trên trang hay lượt cuộn làm chuyển đổi: bot tạo ra những số này rất dễ.

Mỗi loại hành động chỉ ghi 1 lần mỗi phiên, và không ghi khi trình duyệt là bot tự động (`navigator.webdriver`). Nhờ vậy Smart Bidding học từ dữ liệu sạch.

**Giai đoạn 2 (sau 2–4 tuần):** ghi lại khách nào là khách thật vào Google Sheet hoặc CRM (đã gọi được, có nhu cầu, đã báo giá, đã ký) và nhập về Google Ads bằng *chuyển đổi nâng cao cho khách hàng tiềm năng* (enhanced conversions for leads). Sau đó tối ưu theo "khách đủ điều kiện" thay vì mọi lượt bấm.

## 2. Cài đặt chiến dịch

- **Loại chiến dịch:** chỉ Tìm kiếm (Search). Chưa chạy Performance Max, Hiển thị (Display), Demand Gen hay YouTube ở giai đoạn đầu: các mạng này có tỷ lệ click ảo cao hơn và khó kiểm soát nơi hiện quảng cáo.
- **Mạng:** bỏ chọn *Đối tác tìm kiếm của Google* và *Mạng Hiển thị*.
- **Vị trí:** đợt 1 là Đà Nẵng. Từ 01/07/2025, Quảng Nam đã nhập vào TP Đà Nẵng (gồm Hội An, Tam Kỳ, Điện Bàn); kiểm tra Google Ads đã gộp chưa, nếu chưa thì thêm khu vực Quảng Nam. Giai đoạn sau, chiến dịch TP.HCM cũng cần thêm Bình Dương và Bà Rịa – Vũng Tàu nếu Google chưa gộp.
- **Tùy chọn vị trí:** chọn *Sự hiện diện: người ở hoặc thường xuyên ở vị trí mục tiêu*. Không chọn *người quan tâm đến vị trí*, vì sẽ hiện quảng cáo cho người ở nước ngoài và lưu lượng ảo.
- **Ngôn ngữ:** tiếng Việt. Thêm tiếng Anh cho nhóm thành lập công ty vốn nước ngoài.
- **Lịch chạy:** thứ Hai đến thứ Bảy, 7:30–21:00. Tiện ích cuộc gọi chỉ bật trong giờ có người nghe máy. Xem lại sau 2 tuần theo giờ có chuyển đổi.
- **Thiết bị:** giữ cả máy tính và di động; theo dõi riêng tỷ lệ chuyển đổi trên di động.
- **Giá thầu:** 1–2 tuần đầu dùng *Tối đa hóa lượt nhấp* có giới hạn giá mỗi lượt nhấp, hoặc CPC thủ công. Khi có từ khoảng 15 chuyển đổi chính trong 30 ngày, chuyển sang *Tối đa hóa lượt chuyển đổi*, rồi CPA mục tiêu.
- **Tự động gắn thẻ (auto-tagging):** bật.
- **Tiện ích:** cuộc gọi (0912 442 348), đường dẫn trang web tới từng dịch vụ, chú thích (ví dụ cho Đà Nẵng: Hợp đồng rõ ràng, Nhận thư hộ, Hỗ trợ hồ sơ pháp lý; Saigonicom xác nhận trước khi dùng), vị trí nếu có Google Business Profile.

## 3. Cấu trúc tài khoản đề xuất

Đợt 1: chiến dịch "Văn phòng ảo Đà Nẵng", trang đích `/cho-thue-van-phong-gia-re/cho-thue-van-phong-ao-gia-re/van-phong-ao-da-nang/`. Bảng dưới là cấu trúc cho TP.HCM ở giai đoạn sau.


| Chiến dịch | Nhóm quảng cáo | Trang đích |
|---|---|---|
| Thành lập công ty | Thành lập công ty TP.HCM | `/thanh-lap-cong-ty/` |
| | Dịch vụ thành lập công ty trọn gói | `/dich-vu-thanh-lap-cong-ty-tron-goi-tai-tphcm/` (bài mới) |
| | Thành lập công ty vốn nước ngoài | `/thanh-lap-cong-ty/thanh-lap-cong-ty-nuoc-ngoai/` |
| Kế toán thuế | Dịch vụ kế toán trọn gói | `/ke-toan-va-khai-bao-thue/ke-toan-bao-cao-thue-thang/` |
| | Quyết toán thuế, báo cáo tài chính | `/ke-toan-va-khai-bao-thue/quyet-toan-thue-bao-cao-tai-chinh-nam/` |
| Văn phòng ảo | Văn phòng ảo TP.HCM | `/cho-thue-van-phong-gia-re/cho-thue-van-phong-ao-gia-re/` |
| | Văn phòng ảo theo khu vực | trang khu vực tương ứng (Quận 1 cũ, Bình Thạnh, Tân Bình, Tân Phú, Thủ Đức) |
| Thay đổi GPKD | Đổi tên, địa chỉ, ngành nghề, vốn | trang con tương ứng trong `/thay-doi-giay-phep-kinh-doanh/` |

Bắt đầu với 3 chiến dịch đầu, thêm "Thay đổi GPKD" khi đã ổn định. Từ khóa chi tiết ở tài liệu 03.

## 4. Chống click ảo trong Google Ads

1. **Từ khóa phủ định** dùng chung cho cả tài khoản (danh sách trong tài liệu 03): loại người tìm việc, sinh viên, tìm mẫu miễn phí, tự làm, tra cứu.
2. **Đọc báo cáo cụm từ tìm kiếm** 2 lần mỗi tuần trong tháng đầu, thêm phủ định ngay.
3. **Loại trừ IP** (tối đa 500 địa chỉ mỗi chiến dịch): IP văn phòng Saigonicom, HearS, RIKY, và IP lặp lại nhiều lần mà không chuyển đổi.
4. **Không tự bấm quảng cáo** để kiểm tra; dùng công cụ *Xem trước và chẩn đoán quảng cáo*.
5. **Theo dõi cột "Lượt nhấp không hợp lệ"** và "Tỷ lệ lượt nhấp không hợp lệ" mỗi tuần. Google tự lọc và hoàn tiền cho lượt nhấp không hợp lệ; nếu nghi ngờ đột biến, gửi yêu cầu điều tra lượt nhấp không hợp lệ cho Google.
6. **Dấu hiệu cảnh báo:** CTR tăng vọt mà không có chuyển đổi, nhiều lượt nhấp ngoài giờ, cùng một khu vực nhỏ lặp lại, form gửi tên/số điện thoại vô nghĩa.
7. **Công cụ chống click ảo của bên thứ ba** (ClickCease, ClickPatrol…): chỉ cân nhắc nếu sau 2–4 tuần tỷ lệ không hợp lệ vẫn cao. Có phí, cần HearS đồng ý.

## 5. Chống bot trên website

Đã làm trong nhánh này (`assets/static-forms.js`, `assets/lead-tracking.js`):

- Ô bẫy ẩn (honeypot): người thật không thấy, bot tự điền sẽ bị chặn.
- Thời gian điền tối thiểu 3 giây kể từ khi bấm vào form.
- Chặn trình duyệt tự động (`navigator.webdriver`), không ghi chuyển đổi cho chúng.
- Kiểm tra số điện thoại Việt Nam (di động 10 số đầu 03/05/07/08/09, số bàn 11 số đầu 02) và email.
- Mỗi loại chuyển đổi chỉ ghi một lần mỗi phiên.

Cần làm khi có nơi nhận form:

- **Nơi nhận form (`formEndpoint`):** đã chọn Google Sheet trong thư mục Drive của HearS. Mã Apps Script ở `docs/google-ads/form-google-sheet.gs`: ghi khách vào trang "Khách", đưa lượt nghi bot (ô bẫy, số điện thoại sai) sang trang "Bị lọc", đánh dấu số gửi trùng trong 30 phút, lưu nguồn quảng cáo (utm, gclid). Sau khi triển khai Web App, dán URL vào `formEndpoint` trong `assets/lead-tracking.js`.
- **Kiểm tra phía máy chủ:** đã có trong mã Apps Script (kiểm tra lại số điện thoại và ô bẫy, vì bot có thể gửi thẳng tới địa chỉ nhận mà bỏ qua trình duyệt).
- **reCAPTCHA v3 hoặc Cloudflare Turnstile:** thêm khi có nơi nhận form (cần tạo khóa bằng tài khoản của HearS).

## 6. Việc cần HearS và RIKY cung cấp

- Quyền truy cập tài khoản Google Ads của Saigonicom cho RIKY (và HearS nếu cần), hoặc xác nhận RIKY dùng tài khoản nào.
- Mã GA4 (`G-...`), mã Google Ads (`AW-...`) và nhãn chuyển đổi cho `phone_click`, `zalo_click`, `form_submit` để điền vào `assets/lead-tracking.js`.
- Danh sách từ khóa, ngân sách và mẫu quảng cáo RIKY đề xuất.
- Quyết định tên miền: quảng cáo trỏ về bản trong repo này hay website WordPress hiện tại.
- Danh sách IP văn phòng để loại trừ.

## 7. Lịch kiểm tra

| Khi nào | Việc |
|---|---|
| Hằng ngày (tuần đầu) | Chi tiêu, lượt nhấp, chuyển đổi, form lạ |
| 2 lần/tuần (tháng đầu) | Cụm từ tìm kiếm, thêm phủ định, lượt nhấp không hợp lệ |
| Hằng tuần | Đối chiếu số chuyển đổi với số khách Saigonicom thực nhận (cuộc gọi, Zalo, email) |
| Sau 2 tuần | Điều chỉnh lịch chạy, giá thầu, bỏ từ khóa không ra khách |
| Sau 4 tuần | Bắt đầu nhập khách đủ điều kiện, cân nhắc chuyển sang CPA mục tiêu |
