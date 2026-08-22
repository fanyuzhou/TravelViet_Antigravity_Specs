# Du Lịch Việt — TravelViet

Hệ thống ứng dụng web đặt vé máy bay & tour du lịch hiện đại, giao diện tiếng Việt, thiết kế sáng sủa (Trắng / Xanh dương `#1264d6` / Cam `#ff7a00`), hoạt động theo kiến trúc **Frontend-only (không có server backend)** với cơ sở dữ liệu client-side **SQLite / LocalStorage Persistence Layer**.

---

## 1. Tính năng chính

### Phía Khách Hàng (Customer Experience)
- **Trang chủ (`index.html`)**:
  - Hero banner với form tìm kiếm vé máy bay tương tác (Điểm đi, Điểm đến, Ngày đi, Ngày về, Khứ hồi/Một chiều).
  - Đúng **8 tour du lịch nổi bật** (hình ảnh chuẩn tỉ lệ 3:2, giá tiền VND, thông tin chi tiết).
  - Danh sách logo 10 hãng hàng không hàng đầu (Vietnam Airlines, VietJet, Bamboo, Singapore Airlines, Emirates...).
  - Tiện ích nổi bật và các cam kết dịch vụ.
- **Tìm kiếm & Lọc chuyến bay (`flights.html`)**:
  - Bộ lọc đa tiêu chí theo thời gian thực (Sắp xếp giá tăng/giảm, Loại hành trình, Bay thẳng, Hạng ghế, Khung giờ cất cánh, Lọc theo hãng bay).
  - Phân trang 20 chuyến bay/trang.
  - Đồng bộ trạng thái tìm kiếm với URL query parameters.
- **Chi tiết chuyến bay (`flight-detail.html`)**:
  - Timeline lộ trình bay trực quan, thời gian bay, máy bay khai thác.
  - Tùy chọn so sánh hạng vé **Phổ Thông (Economy)** và **Thương Gia (Business)**.
  - Thêm vé vào giỏ hàng.
- **Danh mục & Chi tiết Tour (`tours.html`, `tour-detail.html`)**:
  - Lọc tour theo giá, hãng bay, độ dài chuyến đi. Phân trang 20 tour/trang.
  - Lịch trình chi tiết từng ngày (Day-by-day Itinerary timeline).
  - Danh sách dịch vụ bao gồm và không bao gồm.
- **Giỏ hàng & Đặt vé (`cart.html`)**:
  - Hỗ trợ giỏ hàng kết hợp cả vé máy bay và tour du lịch.
  - Tăng/giảm số lượng, xóa từng mục hoặc xóa toàn bộ giỏ.
  - Form thông tin khách hàng đặt chỗ với xác thực dữ liệu chặt chẽ.
  - Xuất mã đặt chỗ duy nhất (Booking Code) và nút mở email xác nhận (`mailto:`).
- **Xác thực người dùng (`login.html`, `register.html`, `forgot-password.html`)**:
  - Quản lý phiên đăng nhập demo, hiển thị thông tin và vai trò trên Navbar.

### Phía Quản Trị (Admin Dashboard & CRUD)
- **Bảo vệ quyền truy cập (`requireAdmin()`)**: Tự động chuyển hướng nếu người dùng chưa đăng nhập hoặc không có quyền `admin`.
- **Dashboard (`admin/index.html`)**:
  - 4 thẻ KPI thống kê: Số tour trong tháng, Số chuyến bay, Lượng khách đặt tour, Lượng khách đặt vé máy bay.
  - Biểu đồ cột (Bar Chart): Top 10 hãng hàng không có lượt đặt nhiều nhất (Chart.js).
  - Biểu đồ tròn (Pie Chart): Tỷ lệ quốc gia khách hàng đặt tour (Chart.js).
  - Bảng xếp hạng Top 10 quốc gia có nhiều khách du lịch nhất.
  - Danh sách đơn đặt chỗ gần đây.
- **Quản lý Tour (`admin/tours.html`, `admin/tour-form.html`)**:
  - Xem danh sách, tìm kiếm, phân trang 20 tour/trang.
  - Tạo mới và Chỉnh sửa thông tin tour kèm bộ dựng lịch trình theo ngày linh hoạt.
  - Xóa tour có modal xác nhận an toàn.
- **Quản lý Chuyến bay (`admin/flights.html`, `admin/flight-form.html`)**:
  - Quản lý, tìm kiếm, phân trang 20 chuyến bay/trang.
  - Tạo mới và Sửa thông tin chuyến bay, thiết lập giá vé Economy & Business.
  - Xóa chuyến bay có modal xác nhận.
- **Hồ sơ Quản trị viên (`admin/profile.html`)**:
  - Xem và cập nhật họ tên, email, điện thoại, quốc gia, ảnh đại diện.

---

## 2. Tài khoản Demo

| Vai trò | Email / Tên đăng nhập | Mật khẩu | Chuyển hướng sau đăng nhập |
| :--- | :--- | :--- | :--- |
| **Quản trị viên (Admin)** | `admin@travel.com` | `Admin123!` | `admin/index.html` |
| **Khách hàng (User)** | `user@travel.com` | `User123!` | `index.html` |

---

## 3. Cấu trúc thư mục

```text
TravelViet_Antigravity_Specs/
├── index.html                  # Trang chủ
├── flights.html                # Danh sách & lọc chuyến bay
├── flight-detail.html          # Chi tiết chuyến bay & chọn hạng vé
├── tours.html                  # Danh mục tour du lịch
├── tour-detail.html            # Chi tiết tour & lịch trình theo ngày
├── cart.html                   # Giỏ hàng & đặt vé demo
├── login.html                  # Đăng nhập
├── register.html               # Đăng ký thành viên
├── forgot-password.html        # Quên mật khẩu
├── admin/
│   ├── index.html              # Dashboard quản trị & Chart.js
│   ├── tours.html              # Quản lý Tour du lịch
│   ├── tour-form.html          # Form Tạo / Sửa Tour
│   ├── flights.html            # Quản lý Chuyến bay
│   ├── flight-form.html        # Form Tạo / Sửa Chuyến bay
│   └── profile.html            # Hồ sơ Quản trị viên
├── css/
│   ├── variables.css           # Bảng màu, typography, CSS tokens
│   ├── base.css                # Base reset, typography, grid, buttons
│   ├── components.css          # Shared components, cards, navbar, modal, toasts
│   ├── pages.css               # Styles cho trang khách hàng
│   └── admin.css               # Styles cho trang quản trị
├── js/
│   ├── app.js                  # Khởi tạo giao diện chung & auth nav
│   ├── db.js                   # Persistence adapter (SQLite / LocalStorage)
│   ├── data.js                 # Data Repository layer (CRUD, filters, stats)
│   ├── auth.js                 # Quản lý phiên đăng nhập & phân quyền
│   ├── cart.js                 # Quản lý giỏ hàng & đặt vé
│   ├── flights.js              # Xử lý trang Chuyến bay
│   ├── tours.js                # Xử lý trang Tour du lịch
│   ├── admin.js                # Xử lý trang Quản trị & CRUD
│   ├── charts.js               # Khởi tạo Chart.js
│   └── utils.js                # Tiện ích tiền tệ, ngày giờ, URL params, toasts
├── db/
│   ├── schema.sql              # DDL schema 8 bảng cơ sở dữ liệu
│   └── seed.sql                # Dữ liệu khởi tạo mẫu
└── README.md                   # Tài liệu hướng dẫn dự án
```

---

## 4. Hướng dẫn chạy dự án

Vì dự án sử dụng chuẩn ES6 JavaScript Modules (`import` / `export`), bạn chỉ cần chạy bằng một Static HTTP Web Server bất kỳ:

### Cách 1: Sử dụng Node.js `npx serve`
```powershell
npx serve -l 3000 .
```
Sau đó truy cập: `http://localhost:3000`

### Cách 2: Sử dụng Python
```powershell
python -m http.server 3000
```
Sau đó truy cập: `http://localhost:3000`

### Cách 3: Sử dụng VS Code Live Server
Mở thư mục trong VS Code và nhấn **Go Live** ở góc dưới màn hình.

---

## 5. Lưu ý về Kiến trúc & Bảo mật

1. **Không có Server Backend**: Dự án được thiết kế chạy 100% phía trình duyệt. Cơ sở dữ liệu và phiên đăng nhập được lưu trữ trong trình duyệt (`localStorage` / `sessionStorage`).
2. **Gửi Email Xác nhận**: Dự án không tích hợp Mail Server phía máy chủ để tránh lộ API key trên frontend. Thay vào đó, sau khi khách hàng bấm Đăng ký, hệ thống xuất mã đặt chỗ và cung cấp nút hành động `mailto:` để mở trình gửi email mặc định của thiết bị. Khi chuyển sang môi trường Production, có thể kết nối với Serverless Function (như Cloudflare Workers, Supabase Functions hoặc AWS Lambda).
3. **Độ an toàn mật khẩu**: Mật khẩu trong bản demo phục vụ mục đích kiểm thử luồng người dùng (User flows). Trong môi trường sản xuất thực tế, việc xác thực và phân quyền (RBAC) bắt buộc phải diễn ra tại máy chủ an toàn.
