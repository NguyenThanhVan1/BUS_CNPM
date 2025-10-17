// ✅ Import React hooks
import { useState, useEffect } from "react";
import { MapComponent } from "../MapComponent";
// ✅ Import UI components
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";

// ✅ Import icons
import { MapPin, Navigation, Gauge, Clock, AlertCircle } from "lucide-react";

// ✅ Import dữ liệu mô phỏng
import {
  mockParents,
  mockStudents,
  mockSchedules,
  mockVehicles,
  mockStops,
  getCurrentGPSData,
} from "../../lib/mockData";

// ✅ Import Leaflet map component (đã thay thế React Map cũ)
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// ✅ Interface props
interface ParentTrackingProps {
  userId: string;
}

export function ParentTracking({ userId }: ParentTrackingProps) {
  const parent = mockParents.find((p) => p.id === userId) || mockParents[0];
  const children = mockStudents.filter((s) => parent.conCai.includes(s.id));
  const child = children[0];

  const activeSchedule = mockSchedules.find(
    (s) =>
      s.tuyenDuong === child?.tuyenDuong && s.trangThai === "Đang thực hiện"
  );
  const vehicle = activeSchedule
    ? mockVehicles.find((v) => v.id === activeSchedule.xeGan)
    : null;

  const [gpsData, setGpsData] = useState<any>(null);
  const [timeUntilArrival, setTimeUntilArrival] = useState(15); // Mock: 15 minutes

  const pickupStop = mockStops.find((s) => s.id === child?.diemDon);

  // Update GPS data every 3 seconds
  useEffect(() => {
    if (vehicle) {
      const updateGPS = () => {
        setGpsData(getCurrentGPSData(vehicle.id));
      };

      updateGPS();
      const interval = setInterval(updateGPS, 3000);
      return () => clearInterval(interval);
    }
  }, [vehicle]);

  const calculateDistance = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const distanceToPickup =
    gpsData && pickupStop
      ? calculateDistance(
          gpsData.viDo,
          gpsData.kinhDo,
          pickupStop.viDo,
          pickupStop.kinhDo
        )
      : null;

  const isNearPickup = distanceToPickup && distanceToPickup < 2; // Within 2km
  const isLate = timeUntilArrival > 20; // More than 20 minutes

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">Theo dõi xe buýt</h2>
        <p className="text-gray-500">Vị trí xe buýt của con bạn</p>
      </div>

      {/* Alerts */}
      {isNearPickup && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-green-600" />
              <div>
                <p className="text-gray-900">Xe sắp đến điểm đón!</p>
                <p className="text-sm text-gray-600">
                  Dự kiến còn {timeUntilArrival} phút
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {isLate && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-orange-600" />
              <div>
                <p className="text-gray-900">Xe có thể đến muộn</p>
                <p className="text-sm text-gray-600">Dự kiến còn hơn 20 phút</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Current Status */}
      {gpsData && vehicle && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <Gauge className="w-4 h-4" />
                Vận tốc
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
                Khoảng cách
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-gray-900">
                {distanceToPickup ? `${distanceToPickup.toFixed(1)} km` : "N/A"}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Thời gian đến
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-gray-900">≈ {timeUntilArrival} phút</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-500 flex items-center gap-2">
                <Navigation className="w-4 h-4" />
                Trạng thái
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="default">Đang di chuyển</Badge>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Map Display */}
      {/* Map Display */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Bản đồ theo dõi</CardTitle>
            {gpsData && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-gray-500">Trực tiếp</span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {gpsData && vehicle ? (
            <MapComponent
              center={[gpsData.viDo, gpsData.kinhDo]}
              zoom={14}
              markers={[
                {
                  position: [gpsData.viDo, gpsData.kinhDo],
                  label: `Xe ${vehicle?.bienSo}<br/>Tốc độ: ${gpsData.vanToc} km/h`,
                  type: "vehicle",
                },
                ...(pickupStop
                  ? [
                      {
                        position: [pickupStop.viDo, pickupStop.kinhDo],
                        label: `Điểm đón của con bạn<br/>${pickupStop.tenDiemDung}`,
                        type: "pickup",
                      },
                    ]
                  : []),
              ]}
              polyline={
                pickupStop
                  ? [
                      [gpsData.viDo, gpsData.kinhDo],
                      [pickupStop.viDo, pickupStop.kinhDo],
                    ]
                  : undefined
              }
              className="w-full h-96 rounded-lg"
            />
          ) : (
            <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Xe chưa hoạt động</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Vehicle and Driver Info */}
      {vehicle && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Thông tin xe</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Biển số</p>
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
              </div>
            </CardContent>
          </Card>

          {pickupStop && (
            <Card>
              <CardHeader>
                <CardTitle>Điểm đón của con bạn</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Tên điểm dừng</p>
                    <p className="text-gray-900">{pickupStop.tenDiemDung}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Vị trí</p>
                    <p className="text-gray-900">
                      {pickupStop.viDo.toFixed(6)},{" "}
                      {pickupStop.kinhDo.toFixed(6)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Thứ tự dừng</p>
                    <p className="text-gray-900">Điểm thứ {pickupStop.thuTu}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
