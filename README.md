# Saigonicom — bản sao tĩnh

Bản sao tĩnh (HTML/CSS/JS) của website [saigonicom.com](https://saigonicom.com) của Công ty TNHH Saigonicom. Trang giữ nguyên tiếng Việt (`lang="vi"`), tên công ty, logo, email `saigonicom@gmail.com`, hotline `0912 442 348`, địa chỉ, mã số thuế, bài viết và nhận xét như trên site gốc. Tên miền chính thức của website là `saigonicom.vn`.

Site được dựng để chạy trên GitHub Pages từ thư mục gốc của nhánh `main`, tại đường dẫn dự án `/saigonicom-clone/`. Liên kết trong trang là đường dẫn tương đối theo tài liệu (không phụ thuộc domain), nên cùng một bộ file chạy được cả local và trên Pages.

## Chạy local

```bash
npx serve .
```

Mở địa chỉ mà lệnh in ra (thường là `http://localhost:3000`). Trang chủ là `index.html`. Mỗi đường dẫn gốc, ví dụ `gioi-thieu/`, là một thư mục chứa `index.html`.

## Cách tạo bản sao

1. Đọc sitemap Yoast (`sitemap_index.xml`: trang, bài viết, portfolio) và lần theo liên kết nội bộ.
2. Tải từng trang HTML cùng CSS, JS, font, ảnh và favicon trên `saigonicom.com`. Font Roboto (Google Fonts) và ảnh đại diện video YouTube được tải về và lưu trong `assets/` để không phụ thuộc CDN.
3. Giữ cấu trúc `wp-content/` và `wp-includes/` như site gốc. CSS của theme Zephyr trỏ tương đối tới font và ảnh trong cây đó.
4. Đổi liên kết tuyệt đối `https://saigonicom.com/...` và liên kết gốc `/...` thành đường dẫn tương đối theo từng file.
5. Gỡ script theo dõi (Google Tag Manager, gtag, Facebook Pixel), liên kết `wp-json`, emoji script và quy tắc speculation prefetch. Giữ widget ngoài còn ảnh hưởng giao diện: chat Tawk.to, nút Zalo / Messenger / gọi điện / SMS, plugin trang Facebook và video YouTube.
6. Form liên hệ và đăng ký nhận tin không còn backend WordPress. Chúng mở thư tới `mailto:saigonicom@gmail.com` (script `assets/static-forms.js`).

## Ghi chú

- File `CNAME` ghi `saigonicom.vn` (xem mục Tên miền bên dưới).
- File `.nojekyll` để GitHub Pages phục vụ thư mục bắt đầu bằng dấu gạch dưới.
- `404.html` dùng header/footer của site. Trên GitHub Pages, thẻ `<base>` trỏ về `/saigonicom-clone/` khi URL nằm trong dự án đó.

## Google Ads và đo chuyển đổi

- Tài liệu cho đợt quảng cáo: `docs/google-ads/`.
- `assets/lead-tracking.js`: đo bấm gọi, Zalo, Messenger, SMS, gửi form. Chỉ chạy khi điền mã GA4 / Google Ads ở đầu file.
- `assets/static-forms.js`: kiểm tra số điện thoại, ô bẫy chống bot, gửi tới `formEndpoint` nếu đã cấu hình, nếu chưa thì mở email như trước.
- `robots.txt`, `sitemap.xml`, thẻ canonical, `og:url` và dữ liệu có cấu trúc dùng tên miền chính thức `https://saigonicom.vn/`.

## Tên miền saigonicom.vn

File `CNAME` ghi `saigonicom.vn`. Để GitHub Pages phục vụ tên miền này:

1. Trong Settings > Pages của repo, nhập `saigonicom.vn` ở ô Custom domain rồi lưu (chỉ đẩy file CNAME thì chưa đủ).
2. Tại nhà đăng ký tên miền, trỏ DNS:
   - `saigonicom.vn` (bản ghi `@`): bốn bản ghi A `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; tùy chọn bốn bản ghi AAAA `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
   - `www`: bản ghi CNAME trỏ tới `saleshears.github.io`.
   - Giữ nguyên các bản ghi MX, TXT (email, xác minh) đang có.
3. Khi DNS đã nhận, bật Enforce HTTPS trong Settings > Pages (có thể mất tới 24 giờ).

Khi đã gắn tên miền riêng, site chạy ở gốc `https://saigonicom.vn/` thay cho đường dẫn dự án `/saigonicom-clone/`.
