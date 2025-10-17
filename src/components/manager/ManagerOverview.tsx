import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Users, Bus, Route, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';
import { mockStudents, mockDrivers, mockVehicles, mockRoutes, mockSchedules } from '../../lib/mockData';

export function ManagerOverview() {
  const activeDrivers = mockDrivers.filter(d => d.trangThai === 'Đang hoạt động').length;
  const activeVehicles = mockVehicles.filter(v => v.trangThai === 'Đang hoạt động').length;
  const todaySchedules = mockSchedules.filter(s => 
    new Date(s.thoiGianBatDau).toDateString() === new Date().toDateString()
  );
  const ongoingSchedules = todaySchedules.filter(s => s.trangThai === 'Đang thực hiện').length;

  const stats = [
    {
      title: 'Tổng học sinh',
      value: mockStudents.length,
      icon: Users,
      color: 'bg-blue-100 text-blue-600',
      trend: '+12%',
      trendUp: true
    },
    {
      title: 'Tài xế hoạt động',
      value: `${activeDrivers}/${mockDrivers.length}`,
      icon: Users,
      color: 'bg-green-100 text-green-600',
      trend: 'Bình thường',
      trendUp: true
    },
    {
      title: 'Xe đang hoạt động',
      value: `${activeVehicles}/${mockVehicles.length}`,
      icon: Bus,
      color: 'bg-purple-100 text-purple-600',
      trend: 'Tốt',
      trendUp: true
    },
    {
      title: 'Tuyến đường',
      value: mockRoutes.length,
      icon: Route,
      color: 'bg-orange-100 text-orange-600',
      trend: 'Hoạt động',
      trendUp: true
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">Tổng quan hệ thống</h2>
        <p className="text-gray-500">Quản lý toàn bộ hệ thống xe buýt học đường</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm text-gray-500">{stat.title}</CardTitle>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-gray-900">{stat.value}</div>
                <p className={`text-sm mt-1 ${stat.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trend}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Today's Schedules */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Lịch trình hôm nay
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="text-gray-900">Tổng chuyến</p>
                  <p className="text-sm text-gray-500">Hôm nay</p>
                </div>
                <div className="text-2xl text-blue-600">{todaySchedules.length}</div>
              </div>
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div>
                  <p className="text-gray-900">Đang thực hiện</p>
                  <p className="text-sm text-gray-500">Hiện tại</p>
                </div>
                <div className="text-2xl text-green-600">{ongoingSchedules}</div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-gray-900">Hoàn thành</p>
                  <p className="text-sm text-gray-500">Hôm nay</p>
                </div>
                <div className="text-2xl text-gray-600">
                  {todaySchedules.filter(s => s.trangThai === 'Hoàn thành').length}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bus className="w-5 h-5" />
              Trạng thái xe buýt
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockVehicles.map((vehicle) => (
                <div key={vehicle.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-gray-900">{vehicle.bienSo}</p>
                    <p className="text-sm text-gray-500">{vehicle.hangXe}</p>
                  </div>
                  <Badge variant={vehicle.trangThai === 'Đang hoạt động' ? 'default' : 'secondary'}>
                    {vehicle.trangThai}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Thống kê nhanh
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Tổng số học sinh</span>
                <span className="text-gray-900">{mockStudents.length} học sinh</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Tổng số tài xế</span>
                <span className="text-gray-900">{mockDrivers.length} người</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Tổng số xe</span>
                <span className="text-gray-900">{mockVehicles.length} xe</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Tổng tuyến đường</span>
                <span className="text-gray-900">{mockRoutes.length} tuyến</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              Cảnh báo & Thông báo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-white rounded-lg">
                <p className="text-sm text-gray-900">1 xe cần bảo trì định kỳ</p>
                <p className="text-xs text-gray-500 mt-1">Cập nhật 2 giờ trước</p>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <p className="text-sm text-gray-900">Cập nhật tuyến đường mới</p>
                <p className="text-xs text-gray-500 mt-1">Hôm qua</p>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <p className="text-sm text-gray-900">Hệ thống hoạt động bình thường</p>
                <p className="text-xs text-gray-500 mt-1">Thời gian thực</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
