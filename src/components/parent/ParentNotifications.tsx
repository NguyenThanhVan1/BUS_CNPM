import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Bell, Search, AlertCircle, Info, CheckCircle } from 'lucide-react';

interface ParentNotificationsProps {
  userId: string;
}

export function ParentNotifications({ userId }: ParentNotificationsProps) {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock notifications for parents
  const notifications = [
    {
      id: 1,
      type: 'arrival',
      title: 'Xe sắp đến điểm đón',
      content: 'Xe buýt sẽ đến điểm đón của con bạn trong khoảng 5 phút nữa',
      time: new Date().toISOString(),
      read: false
    },
    {
      id: 2,
      type: 'delay',
      title: 'Xe có thể đến muộn',
      content: 'Do tình trạng giao thông, xe có thể đến muộn khoảng 10 phút',
      time: new Date(Date.now() - 3600000).toISOString(),
      read: false
    },
    {
      id: 3,
      type: 'success',
      title: 'Đã đón con bạn',
      content: 'Con bạn đã lên xe an toàn lúc 6:45 sáng',
      time: new Date(Date.now() - 7200000).toISOString(),
      read: true
    },
    {
      id: 4,
      type: 'info',
      title: 'Thông báo từ quản lý',
      content: 'Lịch trình xe buýt tuần sau sẽ có thay đổi nhỏ. Vui lòng kiểm tra',
      time: new Date(Date.now() - 86400000).toISOString(),
      read: true
    },
    {
      id: 5,
      type: 'arrival',
      title: 'Xe đã đến trường',
      content: 'Xe buýt đã đến trường an toàn lúc 7:30 sáng',
      time: new Date(Date.now() - 86400000 - 3600000).toISOString(),
      read: true
    }
  ];

  const filteredNotifications = notifications.filter(notif =>
    notif.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    notif.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const unreadCount = notifications.filter(n => !n.read).length;

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Vừa xong';
    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays < 7) return `${diffDays} ngày trước`;
    return date.toLocaleDateString('vi-VN');
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'arrival':
        return <Bell className="w-5 h-5 text-green-500" />;
      case 'delay':
        return <AlertCircle className="w-5 h-5 text-orange-500" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getNotificationColor = (type: string, read: boolean) => {
    if (read) return '';
    switch (type) {
      case 'arrival':
        return 'border-green-200 bg-green-50';
      case 'delay':
        return 'border-orange-200 bg-orange-50';
      case 'success':
        return 'border-blue-200 bg-blue-50';
      default:
        return 'border-blue-200 bg-blue-50';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">Thông báo</h2>
          <p className="text-gray-500">
            Bạn có {unreadCount} thông báo chưa đọc
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Bell className="w-6 h-6 text-gray-400" />
          {unreadCount > 0 && (
            <Badge variant="destructive">{unreadCount}</Badge>
          )}
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Tìm kiếm thông báo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Notification Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Bell className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-gray-900">
                  {notifications.filter(n => n.type === 'arrival').length}
                </p>
                <p className="text-sm text-gray-500">Thông báo đến</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-8 h-8 text-orange-500" />
              <div>
                <p className="text-gray-900">
                  {notifications.filter(n => n.type === 'delay').length}
                </p>
                <p className="text-sm text-gray-500">Cảnh báo trễ</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Info className="w-8 h-8 text-blue-500" />
              <div>
                <p className="text-gray-900">
                  {notifications.filter(n => n.type === 'info').length}
                </p>
                <p className="text-sm text-gray-500">Thông tin</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.map((notification) => (
          <Card
            key={notification.id}
            className={`${getNotificationColor(notification.type, notification.read)} hover:shadow-md transition-shadow`}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <p className="text-gray-900">{notification.title}</p>
                      <p className="text-sm text-gray-600 mt-1">{notification.content}</p>
                    </div>
                    {!notification.read && (
                      <Badge variant="default" className="shrink-0">Mới</Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-400">
                    {formatTime(notification.time)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredNotifications.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Không có thông báo nào</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Cài đặt thông báo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-gray-900">Thông báo khi xe sắp đến</p>
                <p className="text-sm text-gray-500">Nhận cảnh báo khi xe còn 5 phút</p>
              </div>
              <Badge variant="default">Bật</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-gray-900">Cảnh báo xe trễ</p>
                <p className="text-sm text-gray-500">Nhận thông báo khi có độ trễ</p>
              </div>
              <Badge variant="default">Bật</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-gray-900">Thông báo từ quản lý</p>
                <p className="text-sm text-gray-500">Nhận tin nhắn từ ban quản lý</p>
              </div>
              <Badge variant="default">Bật</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
