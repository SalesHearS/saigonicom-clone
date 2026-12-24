/**
 * SAIGONICOM - Nhận form khách để lại thông tin từ website vào Google Sheet.
 *
 * Cách dùng (làm trong tài khoản Google của Saigonicom/HearS):
 *   1. Mở thư mục Drive dùng để lưu khách, bấm Mới > Google Trang tính, đặt tên
 *      "SAIGONICOM - Khách để lại thông tin".
 *   2. Trong bảng tính: Tiện ích mở rộng > Apps Script. Xóa đoạn mã mẫu, dán toàn bộ file này, bấm Lưu.
 *   3. Bấm Triển khai > Tùy chọn triển khai mới > chọn loại "Ứng dụng web".
 *      Thực thi với tư cách: Tôi. Người có quyền truy cập: Bất kỳ ai. Bấm Triển khai, cấp quyền khi Google hỏi.
 *   4. Sao chép "URL ứng dụng web" (dạng https://script.google.com/macros/s/.../exec).
 *   5. Gửi URL đó để điền vào formEndpoint trong assets/lead-tracking.js.
 *
 * Mỗi lượt gửi hợp lệ thành một dòng trong trang "Khách". Lượt gửi bị nghi là bot
 * (ô bẫy có dữ liệu, số điện thoại sai) được ghi riêng vào trang "Bị lọc" để kiểm tra, không lẫn vào danh sách khách.
 * Cùng một số điện thoại gửi lại trong 30 phút được đánh dấu "Trùng".
 */

var SHEET_KHACH = 'Khách';
var SHEET_LOC = 'Bị lọc';
var HEADERS = ['Thời gian', 'Họ tên', 'Điện thoại', 'Email', 'Nhu cầu / Dịch vụ', 'Nội dung', 'Trang gửi',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid', 'Ghi chú'];

// Email báo khách mới: gửi tới hai email của SAIGONICOM (cách nhau bằng dấu phẩy).
// Để trống thì gửi về chính tài khoản Google đang chạy script (chủ bảng tính).
var EMAIL_BAO_KHACH_MOI = 'anhnguyet@saigonicom.com,saigonicom@gmail.com';
// Chỉ gửi email trong tháng đầu: tự dừng sau hết ngày 22/01/2027 (giờ Việt Nam).
// Sau ngày này khách vẫn vào trang "Khách" như bình thường.
var EMAIL_DEN_HET = new Date('2027-01-23T00:00:00+07:00');

function doPost(e) {
  var p = (e && e.parameter) || {};
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var phone = normalizePhone_(p.dienThoai);
    var ghiChu = [];
    var biLoc = false;
    if (p.website_url) { biLoc = true; ghiChu.push('Ô bẫy có dữ liệu (bot)'); }
    if (!isVnPhone_(phone)) { biLoc = true; ghiChu.push('Số điện thoại không hợp lệ'); }
    if (p.email && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(p.email)) ghiChu.push('Email sai định dạng');

    var sheet = getSheet_(biLoc ? SHEET_LOC : SHEET_KHACH);
    if (!biLoc && isDuplicate_(sheet, phone)) ghiChu.push('Trùng: số này đã gửi trong 30 phút');

    sheet.appendRow([
      new Date(), clean_(p.hoTen), phone ? "'" + phone : clean_(p.dienThoai), clean_(p.email), clean_(p.nhuCau),
      clean_(p.noiDung), clean_(p.trang), clean_(p.utm_source), clean_(p.utm_medium), clean_(p.utm_campaign),
      clean_(p.utm_term), clean_(p.gclid), ghiChu.join('; ')
    ]);

    if (!biLoc && ghiChu.join('').indexOf('Trùng') < 0) baoKhachMoi_(p, phone);
    return json_({ ok: !biLoc });
  } finally {
    lock.releaseLock();
  }
}

// Gửi email báo khách mới. Lỗi gửi mail (hết hạn mức, chưa cấp quyền) không làm mất dòng khách đã ghi.
// guiToi: để trống thì gửi tới EMAIL_BAO_KHACH_MOI; hàm thử truyền email riêng để không làm phiền chủ.
function baoKhachMoi_(p, phone, guiToi) {
  if (new Date() >= EMAIL_DEN_HET) return;
  try {
    var to = guiToi || EMAIL_BAO_KHACH_MOI || Session.getEffectiveUser().getEmail();
    if (!to) return;
    var trang = clean_(p.trang);
    var nguon = clean_(p.gclid) ? 'Google Ads (có mã gclid)'
      : clean_(p.utm_source) ? clean_(p.utm_source) + (clean_(p.utm_medium) ? ' / ' + clean_(p.utm_medium) : '')
      : 'Không có mã quảng cáo (tự tìm, gõ trực tiếp hoặc giới thiệu)';
    var sheetUrl = '';
    try { sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl(); } catch (e2) {}
    var body = 'Họ tên: ' + clean_(p.hoTen) + '\nĐiện thoại: ' + phone + '\nEmail: ' + clean_(p.email) +
      '\nNhu cầu: ' + clean_(p.nhuCau) + '\nNội dung: ' + clean_(p.noiDung) +
      '\n\nKhách gửi từ trang:\n' + (trang || '(không rõ)') +
      '\n\nNguồn khách: ' + nguon +
      '\nutm_source: ' + clean_(p.utm_source) + '\nutm_medium: ' + clean_(p.utm_medium) +
      '\nutm_campaign: ' + clean_(p.utm_campaign) + '\nutm_term: ' + clean_(p.utm_term) +
      '\ngclid: ' + clean_(p.gclid) +
      '\n\nXem danh sách khách đầy đủ (trang "Khách"):\n' + (sheetUrl || 'bảng tính SAIGONICOM - Khách để lại thông tin');
    MailApp.sendEmail(to, 'Khách mới từ website SAIGONICOM: ' + (clean_(p.hoTen) || phone), body);
  } catch (err) {
    console.error('Không gửi được email báo khách mới: ' + err);
  }
}

// Chạy trong trình soạn thảo để thử: chỉ gửi 1 email tới sales.hears@gmail.com (không gửi cho chủ).
function thuGuiEmail() {
  baoKhachMoi_({
    hoTen: 'TEST email báo khách mới', nhuCau: 'Văn phòng ảo Đà Nẵng', noiDung: 'Email thử có link theo dõi',
    trang: 'https://saigonicom.vn/cho-thue-van-phong-gia-re/cho-thue-van-phong-ao-gia-re/van-phong-ao-da-nang/?utm_source=google&utm_medium=cpc&utm_campaign=van-phong-ao-da-nang',
    utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'van-phong-ao-da-nang', utm_term: 'van phong ao da nang', gclid: 'TEST-GCLID'
  }, '0912442348', 'sales.hears@gmail.com');
}

function doGet() {
  return json_({ ok: true, info: 'SAIGONICOM form endpoint' });
}

function getSheet_(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

function isDuplicate_(sheet, phone) {
  var last = sheet.getLastRow();
  if (last < 2) return false;
  var start = Math.max(2, last - 50);
  var rows = sheet.getRange(start, 1, last - start + 1, 3).getValues();
  var cutoff = Date.now() - 30 * 60 * 1000;
  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i][2]).replace(/^'/, '') === phone && new Date(rows[i][0]).getTime() > cutoff) return true;
  }
  return false;
}

function normalizePhone_(v) {
  return String(v || '').replace(/[\s.\-()]/g, '').replace(/^\+84/, '0').replace(/^84(?=\d{9}$)/, '0');
}

function isVnPhone_(v) {
  return /^0(3|5|7|8|9)\d{8}$/.test(v) || /^02\d{9}$/.test(v);
}

// Chặn công thức bảng tính (=, +, -, @) để dữ liệu khách nhập không chạy như công thức.
function clean_(v) {
  var s = String(v || '').slice(0, 1000).trim();
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Chạy một lần (chọn hàm setup rồi bấm Chạy) nếu muốn tạo sẵn 2 trang "Khách" và "Bị lọc".
function setup() {
  getSheet_(SHEET_KHACH);
  getSheet_(SHEET_LOC);
}
