import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { MapPin, Navigation, Clock, Gauge } from 'lucide-react';
import { mockVehicles, mockStops, mockSchedules, getCurrentGPSData } from '../../lib/mockData';
import { MapComponent } from '../MapComponent';

interface DriverGPSTrackingProps {
  userId: string;
}

export function DriverGPSTracking({ userId }: DriverGPSTrackingProps) {
  const vehicle = mockVehicles.find(v => v.taiXe === userId) || mockVehicles[0];
  const activeSchedule = mockSchedules.find(s => s.taiXe === userId && s.trangThai === 'Đang thực hiện');
  const routeStops = activeSchedule ? mockStops.filter(s => s.tuyenDuong === activeSchedule.tuyenDuong) : [];
  
  const [gpsData, setGpsData] = useState(getCurrentGPSData(vehicle.id));

  // Simulate real-time GPS updates
  useEffect(() => {
    const interval = setInterval(() => {
      setGpsData(getCurrentGPSData(vehicle.id));
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, [vehicle.id]);

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">Theo dõi GPS</h2>
        <p className="text-gray-500">Vị trí và hành trình thời gian thực</p>
      </div>

      {/* Current Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
              <Gauge className="w-4 h-4" />
              Vận tốc hiện tại
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">{gpsData.vanToc} km/h</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Vĩ độ
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">{gpsData.viDo.toFixed(6)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
              <Navigation className="w-4 h-4" />
              Kinh độ
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">{gpsData.kinhDo.toFixed(6)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Cập nhật lúc
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">
              {new Date(gpsData.thoiGian).toLocaleTimeString('vi-VN')}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map Display */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Bản đồ theo dõi</CardTitle>
            <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              Trực tiếp
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <MapComponent
            center={[gpsData.viDo, gpsData.kinhDo]}
            zoom={14}
            markers={[
              {
                position: [gpsData.viDo, gpsData.kinhDo],
                label: `Xe ${vehicle.bienSo}<br/>Tốc độ: ${gpsData.vanToc} km/h`,
                type: 'vehicle'
              },
              ...routeStops.map(stop => ({
                position: [stop.viDo, stop.kinhDo] as [number, number],
                label: `${stop.tenDiemDung}<br/>Điểm thứ ${stop.thuTu}`,
                type: 'stop' as const
              }))
            ]}
            polyline={routeStops.length > 0 ? [
              [gpsData.viDo, gpsData.kinhDo],
              ...routeStops.map(s => [s.viDo, s.kinhDo] as [number, number])
            ] : undefined}
            className="w-full h-96 rounded-lg"
          />
        </CardContent>
      </Card>

      {/* Upcoming Stops */}
      {routeStops.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Điểm dừng trên tuyến</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {routeStops.map((stop, index) => {
                const distance = calculateDistance(
                  gpsData.viDo,
                  gpsData.kinhDo,
                  stop.viDo,
                  stop.kinhDo
                );
                const estimatedTime = Math.round((distance / gpsData.vanToc) * 60);

                return (
                  <div
                    key={stop.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600">{stop.thuTu}</span>
                      </div>
                      <div>
                        <p className="text-gray-900">{stop.tenDiemDung}</p>
                        <p className="text-sm text-gray-500">
                          {stop.viDo.toFixed(4)}, {stop.kinhDo.toFixed(4)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-900">{distance.toFixed(1)} km</p>
                      <p className="text-sm text-gray-500">≈ {estimatedTime} phút</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Route Information */}
      {activeSchedule && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              Thông tin hành trình
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Xe đang sử dụng</p>
                <p className="text-gray-900">{vehicle.bienSo}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Trạng thái</p>
                <Badge variant="default">Đang di chuyển</Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600">Thời gian bắt đầu</p>
                <p className="text-gray-900">
                  {new Date(activeSchedule.thoiGianBatDau).toLocaleTimeString('vi-VN')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Thời gian dự kiến kết thúc</p>
                <p className="text-gray-900">
                  {new Date(activeSchedule.thoiGianKetThuc).toLocaleTimeString('vi-VN')}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
