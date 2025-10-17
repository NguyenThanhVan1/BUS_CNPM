import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Bus, Calendar, MapPin, Clock } from 'lucide-react';
import { mockDrivers, mockVehicles, mockSchedules, mockRoutes } from '../../lib/mockData';

interface DriverOverviewProps {
  userId: string;
}

export function DriverOverview({ userId }: DriverOverviewProps) {
  const driver = mockDrivers.find(d => d.id === userId) || mockDrivers[0];
  const vehicle = mockVehicles.find(v => v.taiXe === userId) || mockVehicles[0];
  const todaySchedules = mockSchedules.filter(s => s.taiXe === userId);
  const activeSchedule = todaySchedules.find(s => s.trangThai === 'Đang thực hiện');
  const activeRoute = activeSchedule ? mockRoutes.find(r => r.id === activeSchedule.tuyenDuong) : null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">Tổng quan</h2>
        <p className="text-gray-500">Chào mừng trở lại, {driver.hoTen}</p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">Trạng thái tài xế</CardTitle>
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">{driver.trangThai}</div>
            <p className="text-sm text-gray-500 mt-1">Cập nhật: Hôm nay, 6:00 AM</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">Xe được gán</CardTitle>
            <Bus className="w-8 h-8 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">{vehicle.bienSo}</div>
            <p className="text-sm text-gray-500 mt-1">{vehicle.hangXe}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">Chuyến hôm nay</CardTitle>
            <Calendar className="w-8 h-8 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">{todaySchedules.length} chuyến</div>
            <p className="text-sm text-gray-500 mt-1">
              {todaySchedules.filter(s => s.trangThai === 'Hoàn thành').length} hoàn thành
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Driver Information */}
      <Card>
        <CardHeader>
          <CardTitle>Thông tin tài xế</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Họ và tên</p>
              <p className="text-gray-900">{driver.hoTen}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Ngày sinh</p>
              <p className="text-gray-900">{new Date(driver.ngaySinh).toLocaleDateString('vi-VN')}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Giới tính</p>
              <p className="text-gray-900">{driver.gioiTinh}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Số GPLX</p>
              <p className="text-gray-900">{driver.soGPLX}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Số điện thoại</p>
              <p className="text-gray-900">{driver.soDienThoai}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vehicle Information */}
      <Card>
        <CardHeader>
          <CardTitle>Thông tin xe được phụ trách</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Biển số xe</p>
              <p className="text-gray-900">{vehicle.bienSo}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Hãng xe</p>
              <p className="text-gray-900">{vehicle.hangXe}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Số ghế</p>
              <p className="text-gray-900">{vehicle.soGhe} ghế</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Vận tốc trung bình</p>
              <p className="text-gray-900">{vehicle.vanTocTrungBinh} km/h</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Trạng thái xe</p>
              <Badge variant={vehicle.trangThai === 'Đang hoạt động' ? 'default' : 'secondary'}>
                {vehicle.trangThai}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Route */}
      {activeRoute && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              Tuyến đường đang thực hiện
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Tên tuyến</p>
                <p className="text-gray-900">{activeRoute.tenTuyen}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Điểm bắt đầu</p>
                  <p className="text-gray-900">{activeRoute.diemBatDau}</p>
                </div>
                <div className="text-gray-400">→</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Điểm kết thúc</p>
                  <p className="text-gray-900">{activeRoute.diemKetThuc}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Tổng quãng đường</p>
                <p className="text-gray-900">{activeRoute.tongQuangDuong} km</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
