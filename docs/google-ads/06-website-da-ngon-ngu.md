# Website tiếng Anh, Trung, Hàn (24/12/2026)

## Kết luận
Một thiết kế chung (logo, màu Hỏa, bố cục) cho cả 4 ngôn ngữ; bản địa hóa nội dung, phông chữ, ảnh và kênh liên hệ theo từng nước. Không làm 3 giao diện riêng.

- NN/g: chỉ làm thiết kế riêng cho một nền văn hóa khi nhóm khách đó chiếm phần lớn; nhóm nhỏ thì dịch tốt trên cùng thiết kế. https://www.nngroup.com/articles/crosscultural-design/
- MIS Quarterly 3/2024 (Wu, Peng, Sia, Lu): tiếng bản xứ, ảnh nhân viên thật, khẩu hiệu bản xứ có tác dụng ở mọi nền văn hóa; giải thưởng và phản hồi khách địa phương có tác dụng mạnh hơn với khách Trung, Hàn. https://www.cb.cityu.edu.hk/news-and-events/news/2024/03/website-localization-strategies-promote-global-e-commerce-the-moderating-role
- Google Search Central: mỗi ngôn ngữ một URL riêng (dùng thư mục con /en/ /zh/ /ko/), có nút đổi ngôn ngữ, không tự chuyển hướng theo IP hay trình duyệt, khai báo hreflang hai chiều có x-default. https://developers.google.com/search/docs/advanced/crawling/managing-multi-regional-sites , https://developers.google.com/search/docs/specialty/international/localized-versions?hl=vi
- Tiếng Trung: giản thể (zh-Hans), vì nhà đầu tư Trung Quốc đại lục dẫn đầu số dự án FDI mới (30,42% trong 9 tháng 2025, Cục Đầu tư nước ngoài). https://vir.com.vn/china-leads-number-of-new-foreign-invested-projects-in-vietnam-138103.html
- Hàn Quốc: KakaoTalk 92,5% nhắn tin, Naver 67,5% tìm kiếm (Bộ KH&CNTT Hàn Quốc, công bố 3/6/2026). https://view.asiae.co.kr/en/article/2026060312274429360
- Luật Đầu tư 2025 (143/2025/QH15, hiệu lực 1/3/2026): ERC có thể cấp trước IRC. https://www.iflr.com/article/2fz6dp2w2ikirkb4bxh4w/sponsored/vietnams-foreign-investment-entry-regime-when-are-ircs-and-ercs-required

## Đã làm (nhánh ban-da-ngon-ngu)
- /en/, /zh/ (zh-Hans), /ko/: một trang mỗi ngôn ngữ (dịch vụ, quy trình, 6 văn phòng, form). CSS riêng assets/sgc-i18n.css; phông hệ thống cho chữ Hán, Hangul.
- Trang chủ tiếng Việt có hreflang; thanh trên cùng 75 trang có EN, 中文, 한국어. Sitemap thêm 3 URL.
- assets/static-forms.js: thông báo theo ngôn ngữ trang, nhận số điện thoại có mã nước (+91, +86, +82...).
- Không ghi giá trên trang ngoại ngữ: ưu đãi văn phòng ảo ghi rõ không áp dụng cho công ty vốn nước ngoài.

## Cần chủ doanh nghiệp xác nhận trước khi đưa lên
- Ai trả lời khách tiếng Anh, Trung, Hàn.
- Tài khoản WhatsApp (khách Ấn Độ), WeChat (khách Trung), KakaoTalk (khách Hàn). Nút đang để "chờ tài khoản", chưa gắn link.
- Giá cho công ty vốn nước ngoài (văn phòng ảo, thành lập FDI). Trang tiếng Việt "Thành lập công ty nước ngoài" còn nội dung cũ (1 đến 3 ngày, 1.100K) cần sửa.
- Bản Trung, Hàn nên có người bản xứ đọc lại.

## Gợi ý Ads
- Chiến dịch riêng mỗi ngôn ngữ, mẫu quảng cáo cùng ngôn ngữ với trang đích (từ 9/2026 Google Ads tìm kiếm khớp theo ngôn ngữ của mẫu quảng cáo). https://support.google.com/google-ads/answer/1722078?hl=en-GB
- Từ khóa mẫu: "virtual office Ho Chi Minh City", "company registration Vietnam foreigner"; "越南 公司注册", "胡志明 虚拟办公室"; "베트남 법인설립", "호치민 가상오피스".
- Khách Hàn ở Hàn Quốc tìm trên Naver nhiều hơn Google; khách Trung ở đại lục không dùng được Google. Google Ads chủ yếu với người đã ở Việt Nam.
