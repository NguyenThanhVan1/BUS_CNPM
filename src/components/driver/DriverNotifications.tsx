import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Bell, Search, AlertCircle, Info, Filter } from 'lucide-react';
import { mockNotifications } from '../../lib/mockData';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

interface DriverNotificationsProps {
  userId: string;
}

export function DriverNotifications({ userId }: DriverNotificationsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [notifications, setNotifications] = useState(mockNotifications);
  const itemsPerPage = 10;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, daDoc: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, daDoc: true })));
  };

  const filteredNotifications = notifications.filter(notif => {
    const matchesSearch = notif.noiDung.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notif.nguoiGui.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || 
                         (filterType === 'unread' && !notif.daDoc) ||
                         (filterType !== 'all' && filterType !== 'unread' && notif.loai === filterType);
    return matchesSearch && matchesFilter;
  });

  const sortedNotifications = [...filteredNotifications].sort((a, b) => 
    new Date(b.thoiGian).getTime() - new Date(a.thoiGian).getTime()
  );

  const totalPages = Math.ceil(sortedNotifications.length / itemsPerPage);
  const paginatedNotifications = sortedNotifications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const unreadCount = notifications.filter(n => !n.daDoc).length;

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays < 7) return `${diffDays} ngày trước`;
    return date.toLocaleDateString('vi-VN');
  };

  const getNotificationIcon = (type: string) => {
    if (type === 'canh bao') {
      return <AlertCircle className="w-5 h-5 text-orange-500" />;
    }
    return <Info className="w-5 h-5 text-blue-500" />;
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
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              Đánh dấu đã đọc tất cả
            </Button>
          )}
          <div className="flex items-center gap-2">
            <Bell className="w-6 h-6 text-gray-400" />
            {unreadCount > 0 && (
              <Badge variant="destructive">{unreadCount}</Badge>
            )}
          </div>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Tìm kiếm thông báo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="unread">Chưa đọc</SelectItem>
                <SelectItem value="thongtin">Thông tin</SelectItem>
                <SelectItem value="canh bao">Cảnh báo</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notifications List */}
      <div className="space-y-3">
        {paginatedNotifications.map((notification) => (
          <Card
            key={notification.id}
            className={`${
              !notification.daDoc ? 'border-blue-200 bg-blue-50' : ''
            } hover:shadow-md transition-shadow cursor-pointer`}
            onClick={() => markAsRead(notification.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  {getNotificationIcon(notification.loai)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <p className="text-gray-900">{notification.noiDung}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Từ: {notification.nguoiGui}
                      </p>
                    </div>
                    {!notification.daDoc && (
                      <Badge variant="default" className="shrink-0">Mới</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-sm text-gray-400">
                      {formatTime(notification.thoiGian)}
                    </p>
                    <Badge
                      variant={notification.loai === 'canh bao' ? 'destructive' : 'secondary'}
                    >
                      {notification.loai === 'canh bao' ? 'Cảnh báo' : 'Thông tin'}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {paginatedNotifications.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Không có thông báo nào</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Hiển thị {(currentPage - 1) * itemsPerPage + 1} đến{' '}
                {Math.min(currentPage * itemsPerPage, sortedNotifications.length)} trong tổng số{' '}
                {sortedNotifications.length} thông báo
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  Trước
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  Sau
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
