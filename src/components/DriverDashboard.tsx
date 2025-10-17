import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import {
  LayoutDashboard,
  Calendar,
  MapPin,
  Bell,
  Settings,
  LogOut,
  Bus,
} from "lucide-react";
import { DriverSchedule } from "./driver/DriverSchedule";
import { DriverGPSTracking } from "./driver/DriverGPSTracking";
import { DriverNotifications } from "./driver/DriverNotifications";
import { DriverStatusUpdate } from "./driver/DriverStatusUpdate";
import { getDrivers } from "../lib/api";

interface DriverDashboardProps {
  userId: string;
  userName: string;
  onLogout: () => void;
}

export function DriverDashboard({
  userId,
  userName,
  onLogout,
}: DriverDashboardProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "schedule" | "gps" | "notifications" | "status"
  >("overview");
  const [drivers, setDrivers] = useState<any[]>([]);

  useEffect(() => {
    getDrivers()
      .then(setDrivers)
      .catch((err) => console.error("Lỗi khi lấy danh sách tài xế:", err));
  }, []);

  const menuItems = [
    { id: "overview", label: "Tổng quan", icon: LayoutDashboard },
    { id: "schedule", label: "Lịch trình", icon: Calendar },
    { id: "gps", label: "Theo dõi GPS", icon: MapPin },
    { id: "notifications", label: "Thông báo", icon: Bell },
    { id: "status", label: "Trạng thái", icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Bus className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">Tài xế</h1>
              <p className="text-sm text-gray-500">{userName}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={onLogout}
          >
            <LogOut className="w-5 h-5 mr-3" />
            Đăng xuất
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-6">
        {activeTab === "overview" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Danh sách tài xế</h2>
            <ul className="space-y-2">
              {drivers.map((tx) => (
                <li
                  key={tx.taixe_id}
                  className="p-3 bg-white rounded-lg shadow-sm border"
                >
                  <p className="font-medium">{tx.ho_ten}</p>
                  <p className="text-sm text-gray-500">GPLX: {tx.so_gplx}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        {activeTab === "schedule" && <DriverSchedule userId={userId} />}
        {activeTab === "gps" && <DriverGPSTracking userId={userId} />}
        {activeTab === "notifications" && (
          <DriverNotifications userId={userId} />
        )}
        {activeTab === "status" && <DriverStatusUpdate userId={userId} />}
      </main>
    </div>
  );
}
