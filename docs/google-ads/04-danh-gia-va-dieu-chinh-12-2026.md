# Đánh giá Google Ads và điều chỉnh website (đêm 22/12/2026)

Mục tiêu: mỗi lượt click trả tiền phải có đường ngắn nhất tới cuộc gọi, tin Zalo hoặc form, và chỉ người thật mới được tính là chuyển đổi.

## 1. Trang đích khớp từng nhóm từ khóa

| Nhóm quảng cáo (Đà Nẵng) | Trang đích | Ghi chú |
|---|---|---|
| Văn phòng ảo Đà Nẵng, thuê địa chỉ đăng ký kinh doanh Đà Nẵng | /cho-thue-van-phong-gia-re/cho-thue-van-phong-ao-gia-re/van-phong-ao-da-nang/ | Giá 640.000đ/tháng (21.000đ/ngày) chưa VAT ngay đầu trang |
| Thành lập công ty Đà Nẵng, dịch vụ thành lập công ty tại Đà Nẵng, mở công ty Đà Nẵng | /dich-vu-thanh-lap-cong-ty-tai-da-nang/ | Trang mới, có khối Gọi, Zalo, để lại số ngay dưới đoạn mở đầu |
| Dịch vụ kế toán Đà Nẵng, kế toán thuế Đà Nẵng, báo cáo thuế Đà Nẵng | /dich-vu-ke-toan-thue-tai-da-nang/ | Trang mới, nêu hạn quyết toán 31/03/2027 |
| Mở chi nhánh, văn phòng đại diện Đà Nẵng | /mo-chi-nhanh-van-phong-dai-dien-tai-da-nang/ | |
| Cập nhật thông tin đăng ký doanh nghiệp Đà Nẵng, đổi mã ngành, chuẩn hóa dữ liệu | /doanh-nghiep-da-nang-chuan-hoa-du-lieu-dang-ky-kinh-doanh/ | Chủ đề nóng sau mốc 15/12/2026 của Sở Tài chính TP Đà Nẵng |

Nguyên tắc: mỗi nhóm quảng cáo một trang đích, tiêu đề quảng cáo lặp lại đúng cụm từ khóa và đúng con số trên trang (640.000đ, chưa VAT).

## 2. Loại chiến dịch

- Tài khoản đang có một bản nháp chiến dịch **Tối đa hóa hiệu suất (PMax)**. Với ngân sách khoảng 15 triệu đồng/tháng và mục tiêu khách thật, đề xuất dùng **chiến dịch Tìm kiếm** cho đợt đầu: PMax phân phối cả Hiển thị, YouTube, Discover, Gmail, nơi tỷ lệ click vô tình và click bot cao hơn, và không cho thêm từ khóa loại trừ chi tiết như Tìm kiếm.
- Tắt **Đối tác tìm kiếm** và **Mạng hiển thị** trong chiến dịch Tìm kiếm.
- Vị trí: chọn **"Sự hiện diện: người ở hoặc thường xuyên ở"** khu vực mục tiêu, không chọn "quan tâm đến".
- Lịch chạy: 7:30 đến 21:00 để có người nghe máy; tiện ích cuộc gọi chỉ hiện trong giờ làm việc.
- Đặt giá thầu thủ công hoặc "Tối đa hóa lượt click" có giới hạn CPC trong 2 đến 4 tuần đầu, chuyển sang "Tối đa hóa lượt chuyển đổi" khi đã có khoảng 15 đến 30 chuyển đổi thật.

## 3. Đo chuyển đổi

Website đã gửi sự kiện `generate_lead` lên GA4 (G-ZZ32BNNHH9) với tham số `lead_action` khi khách:
- bấm số điện thoại (`phone_click`), bấm Zalo (`zalo_click`), Messenger, SMS;
- gửi form hợp lệ (`form_submit`, dữ liệu vào Google Sheet "SAIGONICOM - Khách để lại thông tin").

Chặn số liệu ảo: không ghi khi trình duyệt là bot tự động (`navigator.webdriver`), mỗi loại hành động chỉ ghi một lần mỗi phiên. Trang chuyển hướng cũ nay giữ nguyên `gclid` và `utm_*` khi chuyển, nên không mất nguồn quảng cáo.

Việc còn lại (cần chủ tài khoản bấm):
1. Đã xong 22/12: `generate_lead` đã được đánh dấu là **sự kiện chính** trong GA4 (sự kiện đã về từ website).
2. Liên kết GA4 với Google Ads 946-276-9445, nhập `generate_lead` làm chuyển đổi. Hoặc tạo chuyển đổi trực tiếp trong Google Ads rồi điền mã AW và nhãn vào `assets/lead-tracking.js`.
3. Đặt **form_submit** và **cuộc gọi từ quảng cáo** là chuyển đổi chính; `zalo_click`, `phone_click` trên web là chuyển đổi phụ cho tới khi đối chiếu được với số khách thật trong Google Sheet.

## 4. Từ khóa loại trừ cho chiến dịch Đà Nẵng

miễn phí, là gì, mẫu, biểu mẫu, tải, download, tự làm, tự thành lập, tuyển dụng, việc làm, lương, khóa học, học kế toán, phần mềm, misa, tra cứu, đăng nhập, thuế điện tử, chung cư, phòng trọ, mặt bằng, công ty ma, mua hóa đơn, coworking, chỗ ngồi, văn phòng chia sẻ, cho thuê văn phòng trọn gói, hồ chí minh, tphcm, sài gòn, hà nội.

## 5. Chống click ảo

- Theo dõi báo cáo **Click không hợp lệ** trong Google Ads hằng tuần; Google tự hoàn tiền click không hợp lệ đã phát hiện.
- Đối chiếu số chuyển đổi với Google Sheet: lead không có số điện thoại thật thì không tính.
- Nếu thấy nhiều lượt bấm từ cùng dải IP trong báo cáo máy chủ hoặc GA4, thêm vào danh sách loại trừ IP của chiến dịch (tối đa 500 IP).
- Không dùng chiến dịch Hiển thị, ứng dụng di động cho đợt đầu.

## 6. Website đã chỉnh trong đêm 22/12

- Trang dịch vụ chính có khối giá, Gọi, Zalo, Nhận báo giá ngay dưới tiêu đề.
- Ba trang Đà Nẵng mới (thành lập công ty, kế toán thuế, chuẩn hóa dữ liệu đăng ký) có trong sitemap.
- Ảnh người chụp mới được chỉnh nét, ảnh cũ có logo cũ được thay.
- Tiêu đề trang chủ: "SAIGONICOM: Thành lập công ty, kế toán thuế, văn phòng ảo TP.HCM và Đà Nẵng".

## 7. Saigonicom đã trả lời (22/12)

- Ưu đãi trên form: còn áp dụng, giữ.
- Ba lời khách hàng trên trang chủ: khách thật, giữ.
- Số máy bàn (028): giữ nguyên, Saigonicom kiểm tra lại.
- Loại chiến dịch: đồng ý chạy Tìm kiếm. Cấu trúc soạn sẵn ở file 05.

## Câu hỏi đã gửi

- Ưu đãi "Giảm 50% khai thuế ban đầu, giảm 20% lương kế toán 3 tháng đầu" đang hiện trên form nhiều trang: còn áp dụng không? Quảng cáo không được nêu ưu đãi đã hết.
- Ba lời khách hàng trên trang chủ (ảnh 2016) có phải khách thật không? Nếu không, nên gỡ.
- Số máy bàn (028) của 5 văn phòng TP.HCM ở chân trang còn dùng không?
