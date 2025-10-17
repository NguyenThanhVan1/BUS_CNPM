import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { User, Bus, MapPin, Calendar, Clock, AlertCircle } from 'lucide-react';
import { mockParents, mockStudents, mockSchedules, mockRoutes, mockVehicles, mockDrivers } from '../../lib/mockData';

interface ParentOverviewProps {
  userId: string;
}

export function ParentOverview({ userId }: ParentOverviewProps) {
  const parent = mockParents.find(p => p.id === userId) || mockParents[0];
  const children = mockStudents.filter(s => parent.conCai.includes(s.id));
  const child = children[0]; // For demo, we'll focus on the first child

  const route = mockRoutes.find(r => r.id === child?.tuyenDuong);
  const activeSchedule = mockSchedules.find(s => 
    s.tuyenDuong === child?.tuyenDuong && s.trangThai === 'Đang thực hiện'
  );
  const vehicle = activeSchedule ? mockVehicles.find(v => v.id === activeSchedule.xeGan) : null;
  const driver = activeSchedule ? mockDrivers.find(d => d.id === activeSchedule.taiXe) : null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">Tổng quan</h2>
        <p className="text-gray-500">Chào mừng, {parent.hoTen}</p>
      </div>

      {/* Quick Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">Số con</CardTitle>
            <User className="w-8 h-8 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">{children.length} học sinh</div>
            <p className="text-sm text-gray-500 mt-1">Đang sử dụng xe buýt</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">Trạng thái xe</CardTitle>
            <Bus className="w-8 h-8 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">
              {activeSchedule ? 'Đang hoạt động' : 'Không hoạt động'}
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {vehicle?.bienSo || 'Chưa có thông tin'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-500">Tuyến đường</CardTitle>
            <MapPin className="w-8 h-8 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">{route?.tenTuyen || 'N/A'}</div>
            <p className="text-sm text-gray-500 mt-1">
              {route?.tongQuangDuong} km
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Child Information */}
      {child && (
        <Card>
          <CardHeader>
            <CardTitle>Thông tin con em</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Họ và tên</p>
                <p className="text-gray-900">{child.hoTen}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Ngày sinh</p>
                <p className="text-gray-900">{new Date(child.ngaySinh).toLocaleDateString('vi-VN')}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Lớp</p>
                <Badge variant="outline">{child.lop}</Badge>
              </div>
              <div>
                <p className="text-sm text-gray-500">Số điện thoại</p>
                <p className="text-gray-900">{child.soDienThoai}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Current Schedule */}
      {activeSchedule && (
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-green-600" />
              Lịch trình hiện tại
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <Clock className="w-5 h-5 text-gray-500" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Thời gian</p>
                  <p className="text-gray-900">
                    {new Date(activeSchedule.thoiGianBatDau).toLocaleTimeString('vi-VN', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })} - {new Date(activeSchedule.thoiGianKetThuc).toLocaleTimeString('vi-VN', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Bus className="w-5 h-5 text-gray-500" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Xe buýt</p>
                  <p className="text-gray-900">{vehicle?.bienSo} - {vehicle?.hangXe}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <User className="w-5 h-5 text-gray-500" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Tài xế</p>
                  <p className="text-gray-900">{driver?.hoTen}</p>
                  <p className="text-sm text-gray-500">{driver?.soDienThoai}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Route Information */}
      {route && (
        <Card>
          <CardHeader>
            <CardTitle>Thông tin tuyến đường</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Tên tuyến</p>
                <p className="text-gray-900">{route.tenTuyen}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Điểm bắt đầu</p>
                  <p className="text-gray-900">{route.diemBatDau}</p>
                </div>
                <div className="text-gray-400">→</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Điểm kết thúc</p>
                  <p className="text-gray-900">{route.diemKetThuc}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500">Tổng quãng đường</p>
                <p className="text-gray-900">{route.tongQuangDuong} km</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Alerts */}
      <Card className="border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            Cảnh báo & Thông báo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="p-3 bg-white rounded-lg">
              <p className="text-sm text-gray-900">Xe đang hoạt động bình thường</p>
              <p className="text-xs text-gray-500 mt-1">Cập nhật 2 phút trước</p>
            </div>
            <div className="p-3 bg-white rounded-lg">
              <p className="text-sm text-gray-900">Dự kiến đến điểm đón trong 15 phút</p>
              <p className="text-xs text-gray-500 mt-1">Ước tính</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
