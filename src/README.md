# Hệ Thống Quản Lý Xe Buýt Học Đường

Hệ thống quản lý xe buýt toàn diện với 3 giao diện người dùng: Tài xế, Quản lý và Phụ huynh.

## Tính năng chính

### 🚗 Giao diện Tài xế
- **Tổng quan**: Hiển thị thông tin cá nhân, xe được phân công, trạng thái làm việc
- **Quản lý lịch trình**: Xem danh sách lịch trình với chi tiết tuyến đường
- **Theo dõi GPS**: Bản đồ hiển thị vị trí thời gian thực, điểm dừng sắp tới
- **Thông báo**: Nhận tin nhắn từ quản lý và phụ huynh
- **Cập nhật trạng thái**: Chuyển đổi giữa các trạng thái (Hoạt động/Nghỉ/Sự cố)

### 👔 Giao diện Quản lý
- **Tổng quan**: Dashboard với thống kê tổng thể hệ thống
- **Quản lý học sinh**: Danh sách học sinh, tuyến đường, điểm đón
- **Quản lý tài xế**: Thông tin tài xế, GPLX, xe được phân công
- **Quản lý xe buýt**: Danh sách xe, trạng thái, thông số kỹ thuật
- **Quản lý tuyến đường**: Tuyến đường và các điểm dừng
- **Quản lý lịch trình**: Tạo và phân công lịch trình
- **Theo dõi GPS**: Theo dõi tất cả xe theo thời gian thực (cập nhật mỗi 3 giây)
- **Gửi tin nhắn**: Gửi thông báo cho tài xế hoặc phụ huynh

### 👨‍👩‍👧 Giao diện Phụ huynh
- **Tổng quan**: Thông tin con em và tuyến đường
- **Theo dõi xe**: Xem vị trí xe buýt của con theo thời gian thực
- **Thông báo**: 
  - Nhận thông báo khi xe sắp đến (trong vòng 5 phút)
  - Cảnh báo khi xe bị trễ (hơn 20 phút)
  - Xác nhận khi con đã lên xe an toàn

## Cấu trúc dữ liệu

- **Tài xế**: Họ tên, ngày sinh, giới tính, số GPLX, SĐT
- **Xe**: Biển số, hãng xe, số ghế, vận tốc TB, trạng thái
- **Lịch trình**: Thời gian, tuyến đường, xe, tài xế, trạng thái
- **Tuyến đường**: Tên, điểm đầu/cuối, tổng quãng đường
- **Điểm dừng**: Tên, vĩ độ, kinh độ, thứ tự
- **GPS Tracking**: Thời gian, vị trí, vận tốc (cập nhật mỗi 3 giây)
- **Học sinh**: Họ tên, lớp, phụ huynh, tuyến đường, điểm đón
- **Phụ huynh**: Họ tên, SĐT, email, danh sách con

## Công nghệ sử dụng

- **React**: Framework chính
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Shadcn/UI**: Component library
- **Lucide React**: Icons
- **Sonner**: Toast notifications
- **Leaflet**: Interactive maps - Hiển thị bản đồ thời gian thực với markers và routes

## Đăng nhập

Hệ thống hỗ trợ 3 loại tài khoản:
- **Tài xế**: Quản lý lịch trình và cập nhật trạng thái
- **Quản lý**: Toàn quyền quản lý hệ thống
- **Phụ huynh**: Theo dõi xe buýt của con em

## Tính năng nổi bật

✅ **Responsive design** - Hoạt động tốt trên mobile và desktop
✅ **Real-time GPS tracking** - Cập nhật vị trí mỗi 3 giây với bản đồ Leaflet tương tác
✅ **Interactive Maps** - Hiển thị vị trí xe, điểm dừng, và tuyến đường trên bản đồ
✅ **Smart notifications** - Thông báo thông minh cho phụ huynh, đánh dấu đã đọc
✅ **CRUD Operations** - Quản lý đầy đủ học sinh, tài xế, xe buýt
✅ **Modern UI** - Giao diện hiện đại, dễ sử dụng
✅ **Role-based access** - Phân quyền rõ ràng theo vai trò
✅ **Real-time updates** - Dữ liệu GPS cập nhật liên tục mỗi 3 giây

## Tính năng đã hoàn thành

### Bản đồ GPS (Leaflet)
- ✅ Hiển thị vị trí thời gian thực của xe buýt
- ✅ Markers với màu sắc khác nhau (xe, điểm dừng, điểm đón)
- ✅ Popup thông tin khi click vào marker
- ✅ Polyline hiển thị tuyến đường
- ✅ Auto-zoom để hiển thị toàn bộ route
- ✅ Cập nhật vị trí mỗi 3 giây

### Quản lý dữ liệu
- ✅ Thêm/Sửa/Xóa/Xem học sinh
- ✅ Thêm/Xem tài xế
- ✅ Dialog forms với validation
- ✅ Toast notifications cho các hành động
- ✅ Search và filter trong tất cả bảng dữ liệu
- ✅ Pagination cho danh sách dài

### Thông báo
- ✅ Đánh dấu đã đọc từng thông báo
- ✅ Đánh dấu đã đọc tất cả
- ✅ Filter theo loại và trạng thái
- ✅ Hiển thị số lượng thông báo chưa đọc

## Ghi chú

- Dữ liệu hiện tại là mock data để demo
- GPS tracking được mô phỏng với dữ liệu ngẫu nhiên nhưng realistic
- Bản đồ sử dụng OpenStreetMap qua Leaflet
- Supabase có thể được sử dụng cho backend thực tế
