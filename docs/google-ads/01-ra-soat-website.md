# Rà soát website Saigonicom cho Google Ads (22/12/2026)

Phạm vi: bản sao tĩnh trong repo này (78 trang HTML), xem như website chính thức của Saigonicom.
Mục tiêu: mỗi click quảng cáo đến một trang dịch vụ rõ ràng, khách thật liên hệ được ngay (gọi, Zalo, form) và mọi liên hệ đều đo được.

Ký hiệu: **Đã sửa** = đã làm trong nhánh `google-ads-chuan-bi-12-2026`. **Cần quyết** = cần HearS/Saigonicom hoặc RIKY trả lời. **Nên làm** = việc tiếp theo, chưa làm.

## 1. Lỗi ảnh hưởng trực tiếp tới khách liên hệ

| # | Vấn đề | Trạng thái |
|---|---|---|
| 1 | 75 trang có đoạn mã cũ của WordPress: sau khi gửi form Contact Form 7, trình duyệt chuyển khách sang `vnexpress.net`. Khách đến từ quảng cáo sẽ bị đưa ra khỏi website. | **Đã sửa**: gỡ đoạn mã trên cả 75 trang. |
| 2 | Chân trang ghi "Chăm sóc khách hàng: 0912 442 348" nhưng liên kết gọi lại là `tel:0966667381`. Khách bấm sẽ gọi một số khác với số đang thấy. | **Đã sửa**: liên kết gọi về 0912 442 348 cho khớp số hiển thị (78 trang). **Cần quyết**: nếu 0966 667 381 là đường dây CSKH thật, báo lại để hiển thị đúng số đó. |
| 3 | Form liên hệ chỉ mở ứng dụng email (`mailto:`). Trên điện thoại nhiều người không cài ứng dụng email nên không gửi được, và không đo được ai đã gửi. | **Đã sửa một phần**: form giờ kiểm tra số điện thoại Việt Nam, email, có ô bẫy chống bot, chặn trình duyệt tự động, báo lỗi rõ và gợi ý gọi/Zalo. Đã có chỗ cắm địa chỉ nhận form (`formEndpoint`). **Cần quyết**: chọn nơi nhận form (đề xuất ở tài liệu 02). |
| 4 | Không có thẻ Google (GA4, Google Ads). Bản sao đã gỡ GTM, gtag, Facebook Pixel cũ. | **Đã chuẩn bị**: thêm `assets/lead-tracking.js` vào 75 trang, đo bấm gọi, Zalo, Messenger, SMS và gửi form hợp lệ. Chưa chạy cho đến khi điền mã. **Cần quyết**: mã GA4 (`G-...`), mã Google Ads (`AW-...`) và nhãn chuyển đổi. |
| 5 | Địa chỉ công ty ở chân trang ghi "45 Thạnh Thị Thanh" trong khi Văn phòng 2 ghi "45 Thạch Thị Thanh". | **Đã sửa** thành "Thạch Thị Thanh" (75 trang). Địa chỉ thống nhất giúp Google Maps và SEO địa phương. |
| 5a | Chân trang ghi "TỔNG ĐÀI HỖ TRỢ 24/7" và 2 trang ghi "tư vấn miễn phí, tận nơi 24/7". Saigonicom đã yêu cầu không dùng "24/7" khi chưa chứng minh được. | **Đã sửa**: bỏ "24/7" (81 chỗ). |
| 5b | Chưa có trang đích cho văn phòng ảo Đà Nẵng, ưu tiên số 1 của đợt quảng cáo. | **Đã thêm** trang `/cho-thue-van-phong-gia-re/cho-thue-van-phong-ao-gia-re/van-phong-ao-da-nang/`, có nút gọi, Zalo, form nhận báo giá chống bot, đo chuyển đổi, và mục "Văn phòng ảo tại Đà Nẵng" trong menu. Đã có giá, địa chỉ 111 Lý Tự Trọng và 2 ảnh từ thư mục Đà Nẵng của Saigonicom. **Cần quyết**: danh sách tiện ích của gói (nhận thư hộ, hỗ trợ hồ sơ). |
| 5c | Danh sách văn phòng ở trang Liên hệ và chân trang chưa khớp danh sách Saigonicom gửi ngày 22/12. | **Đã sửa**: trang Liên hệ còn 6 văn phòng theo địa chỉ mới; bỏ "490 Phan Xích Long" và "455 Đường 29/3, Cẩm Lệ"; Văn phòng 3 đổi sang 23 Đường T4A; thêm Văn phòng 6 Đà Nẵng ở chân trang. **Nên làm**: trang Giới thiệu, trang cho thuê văn phòng và một trang thành lập công ty nước ngoài vẫn ghi địa chỉ cũ (74 Nguyễn Cửu Đàm, 190B Trần Quang Khải…), sửa khi làm giai đoạn TP.HCM. |

Điểm tốt đang có: thanh liên hệ cố định trên di động (Zalo, gọi, Messenger, SMS), hotline 0912 442 348 hiển thị ở đầu và cuối trang, Zalo `zalo.me/0912442348`, chat Tawk.to.


## 2. SEO và chất lượng trang đích

| # | Vấn đề | Trạng thái |
|---|---|---|
| 6 | 48 trang dịch vụ, văn phòng, liên hệ, giới thiệu không có thẻ mô tả (meta description). | **Đã sửa**: viết mô tả riêng cho từng trang, 120–160 ký tự, có dịch vụ, khu vực và lời mời liên hệ. |
| 7 | Không có dữ liệu có cấu trúc về doanh nghiệp (LocalBusiness). | **Đã sửa**: thêm `ProfessionalService` vào trang chủ và trang Liên hệ (tên, mã số thuế, địa chỉ, hotline, email, Facebook, Zalo). **Cần quyết**: tên pháp lý. Chân trang ghi "Công ty TNHH Saigonicom", còn trang Giới thiệu ghi "Công ty TNHH Tư vấn Đầu tư Saigonicom". |
| 8 | Không có `robots.txt` và `sitemap.xml`. | **Đã sửa**: thêm cả hai, dùng tên miền `https://saigonicom.vn/` (Saigonicom chốt ngày 22/12/2026). Chỉ có tác dụng khi website chạy ở gốc tên miền đó. |
| 9 | Các trang WooCommerce thừa (giỏ hàng, thanh toán, cửa hàng, tài khoản, đăng nhập, trang tìm kiếm, trang tác giả) vẫn để Google lập chỉ mục. | **Đã sửa**: gắn `noindex, follow`, bỏ khỏi sitemap. |
| 10 | Tiêu đề trang chủ dài 213 ký tự (Google chỉ hiện khoảng 60). | **Nên làm**: đề xuất "Saigonicom – Thành lập công ty, kế toán thuế, văn phòng ảo TP.HCM". Chưa đổi vì là nội dung chính, chờ HearS đồng ý. |
| 11 | Trang chủ, trang Cho thuê văn phòng và 5 trang portfolio không có thẻ H1. | **Nên làm**: thêm H1 khi chỉnh giao diện. |
| 12 | Hai trang "Dịch vụ giải thể công ty" (Việt Nam và nước ngoài) trùng tiêu đề. | **Nên làm**: đổi thành "Giải thể công ty Việt Nam" và "Giải thể công ty vốn nước ngoài". |
| 13 | Khoảng 80% ảnh không có văn bản thay thế (alt). | **Nên làm** dần theo trang đích chạy quảng cáo. |
| 14 | Một ảnh banner hỏng trên trang Cho thuê văn phòng ảo giá rẻ (`banner_cho_thue_van_phong_ao_gia_re.png` không có trong bản sao). | **Nên làm**: lấy lại ảnh từ site gốc hoặc thay ảnh khác. |
| 15 | Thẻ `canonical` và `og:url` là đường dẫn tương đối (`./`). | **Đã sửa**: đổi sang địa chỉ đầy đủ `https://saigonicom.vn/...` trên 80 trang. |
| 16 | Tiêu đề và đường dẫn vẫn dùng "Quận 1, Bình Thạnh, Tân Bình…". Từ 01/07/2025 TP.HCM không còn cấp quận. | Giữ đường dẫn vì khách vẫn tìm theo tên quận cũ. Mô tả mới ghi "Quận 1 cũ" và địa chỉ ghi theo phường mới. |

## 3. Tốc độ tải trang (ảnh hưởng điểm chất lượng quảng cáo)

- Trang chủ tải khoảng 4,4 MB ảnh. Bốn banner dịch vụ dạng PNG mỗi ảnh khoảng 450 KB.
- Mỗi trang nạp 12 file JavaScript (jQuery, Revolution Slider, WPBakery…) và 13 file CSS, cộng chat Tawk.to.
- **Nên làm**: chuyển banner sang WebP (giảm khoảng 70–80%), tắt Revolution Slider ở trang không dùng, nạp Tawk.to sau khi trang tải xong. Đo lại bằng PageSpeed Insights khi đã có tên miền.

## 4. Lưu trữ và tên miền

- Repo đang dựng cho GitHub Pages ở đường dẫn dự án `/saigonicom-clone/`. Google Ads cần URL cuối cùng ổn định trên tên miền của doanh nghiệp.
- **Đã quyết (22/12/2026):** dùng tên miền `saigonicom.vn` cho bản trong repo này. Hiện `saigonicom.vn` đang chạy website WordPress cũ; khi trỏ DNS sang GitHub Pages, website cũ sẽ không còn hiện ở tên miền này. Các bản ghi DNS cần đặt nằm trong `README.md`.
