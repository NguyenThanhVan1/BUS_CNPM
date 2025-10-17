import { useState } from 'react';
import { Button } from './ui/button';
import { 
  LayoutDashboard, 
  Users, 
  Bus, 
  MapPin, 
  Calendar, 
  MessageSquare,
  Route,
  LogOut,
  Settings
} from 'lucide-react';
import { ManagerOverview } from './manager/ManagerOverview';
import { ManagerStudents } from './manager/ManagerStudents';
import { ManagerDrivers } from './manager/ManagerDrivers';
import { ManagerVehicles } from './manager/ManagerVehicles';
import { ManagerRoutes } from './manager/ManagerRoutes';
import { ManagerSchedules } from './manager/ManagerSchedules';
import { ManagerTracking } from './manager/ManagerTracking';
import { ManagerMessages } from './manager/ManagerMessages';

interface ManagerDashboardProps {
  userId: string;
  userName: string;
  onLogout: () => void;
}

export function ManagerDashboard({ userId, userName, onLogout }: ManagerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'drivers' | 'vehicles' | 'routes' | 'schedules' | 'tracking' | 'messages'>('overview');

  const menuItems = [
    { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'students', label: 'Học sinh', icon: Users },
    { id: 'drivers', label: 'Tài xế', icon: Users },
    { id: 'vehicles', label: 'Xe buýt', icon: Bus },
    { id: 'routes', label: 'Tuyến đường', icon: Route },
    { id: 'schedules', label: 'Lịch trình', icon: Calendar },
    { id: 'tracking', label: 'Theo dõi GPS', icon: MapPin },
    { id: 'messages', label: 'Tin nhắn', icon: MessageSquare }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">Quản lý</h1>
              <p className="text-sm text-gray-500">{userName}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? 'bg-purple-50 text-purple-600'
                    : 'text-gray-700 hover:bg-gray-50'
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
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {activeTab === 'overview' && <ManagerOverview />}
          {activeTab === 'students' && <ManagerStudents />}
          {activeTab === 'drivers' && <ManagerDrivers />}
          {activeTab === 'vehicles' && <ManagerVehicles />}
          {activeTab === 'routes' && <ManagerRoutes />}
          {activeTab === 'schedules' && <ManagerSchedules />}
          {activeTab === 'tracking' && <ManagerTracking />}
          {activeTab === 'messages' && <ManagerMessages />}
        </div>
      </main>
    </div>
  );
}
