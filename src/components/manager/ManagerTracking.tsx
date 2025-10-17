import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Navigation, Gauge, Activity } from 'lucide-react';
import { mockVehicles, getCurrentGPSData, mockDrivers, mockSchedules } from '../../lib/mockData';
import { MapComponent } from '../MapComponent';

export function ManagerTracking() {
  const [gpsDataMap, setGpsDataMap] = useState<Record<string, any>>({});

  // Update GPS data every 3 seconds for all active vehicles
  useEffect(() => {
    const updateGPS = () => {
      const newData: Record<string, any> = {};
      mockVehicles
        .filter(v => v.trangThai === 'Đang hoạt động')
        .forEach(vehicle => {
          newData[vehicle.id] = getCurrentGPSData(vehicle.id);
        });
      setGpsDataMap(newData);
    };

    updateGPS();
    const interval = setInterval(updateGPS, 3000);
    return () => clearInterval(interval);
  }, []);

  const activeVehicles = mockVehicles.filter(v => v.trangThai === 'Đang hoạt động');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">Theo dõi GPS thời gian thực</h2>
        <p className="text-gray-500">Vị trí và trạng thái của tất cả xe buýt (Cập nhật mỗi 3 giây)</p>
      </div>

      {/* Real-time Map View */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Bản đồ theo dõi - {activeVehicles.length} xe hoạt động</CardTitle>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-sm text-gray-500">Cập nhật: 3s</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {activeVehicles.length > 0 && gpsDataMap[activeVehicles[0].id] ? (
            <MapComponent
              center={[
                gpsDataMap[activeVehicles[0].id].viDo,
                gpsDataMap[activeVehicles[0].id].kinhDo
              ]}
              zoom={12}
              markers={activeVehicles
                .filter(v => gpsDataMap[v.id])
                .map(vehicle => ({
                  position: [
                    gpsDataMap[vehicle.id].viDo,
                    gpsDataMap[vehicle.id].kinhDo
                  ] as [number, number],
                  label: `${vehicle.bienSo}<br/>Tốc độ: ${gpsDataMap[vehicle.id].vanToc} km/h<br/>Tài xế: ${mockDrivers.find(d => d.id === vehicle.taiXe)?.hoTen || 'N/A'}`,
                  type: 'vehicle' as const
                }))}
              className="w-full h-96 rounded-lg"
            />
          ) : (
            <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Navigation className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Không có xe nào đang hoạt động</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Vehicle Status List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activeVehicles.map((vehicle) => {
          const gpsData = gpsDataMap[vehicle.id];
          const driver = mockDrivers.find(d => d.id === vehicle.taiXe);
          const activeSchedule = mockSchedules.find(
            s => s.xeGan === vehicle.id && s.trangThai === 'Đang thực hiện'
          );

          if (!gpsData) return null;

          return (
            <Card key={vehicle.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{vehicle.bienSo}</CardTitle>
                  <Badge variant="default">
                    <Activity className="w-3 h-3 mr-1" />
                    Đang hoạt động
                  </Badge>
                </div>
                <p className="text-sm text-gray-500">{vehicle.hangXe}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* GPS Data */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Gauge className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-600">Vận tốc</span>
                    </div>
                    <p className="text-gray-900">{gpsData.vanToc} km/h</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Navigation className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-gray-600">Cập nhật</span>
                    </div>
                    <p className="text-gray-900 text-sm">
                      {new Date(gpsData.thoiGian).toLocaleTimeString('vi-VN')}
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Vị trí hiện tại:</p>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-900">
                      Vĩ độ: {gpsData.viDo.toFixed(6)}
                    </p>
                    <p className="text-sm text-gray-900 mt-1">
                      Kinh độ: {gpsData.kinhDo.toFixed(6)}
                    </p>
                  </div>
                </div>

                {/* Driver Info */}
                <div className="border-t pt-3">
                  <p className="text-sm text-gray-600">Tài xế:</p>
                  <p className="text-gray-900">{driver?.hoTen || 'Chưa có'}</p>
                </div>

                {/* Schedule Info */}
                {activeSchedule && (
                  <div className="border-t pt-3">
                    <p className="text-sm text-gray-600">Lịch trình:</p>
                    <p className="text-gray-900">{activeSchedule.id}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {activeVehicles.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Navigation className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Không có xe nào đang hoạt động</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
