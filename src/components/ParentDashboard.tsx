import { useState } from 'react';
import { Button } from './ui/button';
import { 
  LayoutDashboard, 
  MapPin, 
  Bell, 
  LogOut,
  User
} from 'lucide-react';
import { ParentOverview } from './parent/ParentOverview';
import { ParentTracking } from './parent/ParentTracking';
import { ParentNotifications } from './parent/ParentNotifications';

interface ParentDashboardProps {
  userId: string;
  userName: string;
  onLogout: () => void;
}

export function ParentDashboard({ userId, userName, onLogout }: ParentDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'tracking' | 'notifications'>('overview');

  const menuItems = [
    { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'tracking', label: 'Theo dõi xe', icon: MapPin },
    { id: 'notifications', label: 'Thông báo', icon: Bell }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">Phụ huynh</h1>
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
                    ? 'bg-green-50 text-green-600'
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
          {activeTab === 'overview' && <ParentOverview userId={userId} />}
          {activeTab === 'tracking' && <ParentTracking userId={userId} />}
          {activeTab === 'notifications' && <ParentNotifications userId={userId} />}
        </div>
      </main>
    </div>
  );
}
