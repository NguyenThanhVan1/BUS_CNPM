import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Calendar, Clock, MapPin, Search } from 'lucide-react';
import { mockSchedules, mockRoutes, mockVehicles } from '../../lib/mockData';

interface DriverScheduleProps {
  userId: string;
}

export function DriverSchedule({ userId }: DriverScheduleProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSchedule, setSelectedSchedule] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const driverSchedules = mockSchedules.filter(s => s.taiXe === userId);
  
  const filteredSchedules = driverSchedules.filter(schedule => {
    const route = mockRoutes.find(r => r.id === schedule.tuyenDuong);
    return route?.tenTuyen.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const totalPages = Math.ceil(filteredSchedules.length / itemsPerPage);
  const paginatedSchedules = filteredSchedules.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'outline'> = {
      'Đang thực hiện': 'default',
      'Hoàn thành': 'secondary',
      'Chưa bắt đầu': 'outline'
    };
    return <Badge variant={variants[status] || 'outline'}>{status}</Badge>;
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const handleViewDetail = (schedule: any) => {
    setSelectedSchedule(schedule);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">Quản lý lịch trình</h2>
        <p className="text-gray-500">Xem và quản lý lịch trình của bạn</p>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Tìm kiếm theo tên tuyến..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Schedule Table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách lịch trình</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ngày</TableHead>
                <TableHead>Thời gian</TableHead>
                <TableHead>Tuyến đường</TableHead>
                <TableHead>Xe</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedSchedules.map((schedule) => {
                const route = mockRoutes.find(r => r.id === schedule.tuyenDuong);
                const vehicle = mockVehicles.find(v => v.id === schedule.xeGan);
                
                return (
                  <TableRow key={schedule.id}>
                    <TableCell>{formatDate(schedule.thoiGianBatDau)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        {formatTime(schedule.thoiGianBatDau)} - {formatTime(schedule.thoiGianKetThuc)}
                      </div>
                    </TableCell>
                    <TableCell>{route?.tenTuyen}</TableCell>
                    <TableCell>{vehicle?.bienSo}</TableCell>
                    <TableCell>{getStatusBadge(schedule.trangThai)}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewDetail(schedule)}
                      >
                        Chi tiết
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-gray-500">
                Hiển thị {(currentPage - 1) * itemsPerPage + 1} đến{' '}
                {Math.min(currentPage * itemsPerPage, filteredSchedules.length)} trong tổng số{' '}
                {filteredSchedules.length} lịch trình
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
          )}
        </CardContent>
      </Card>

      {/* Detail Dialog */}
      <Dialog open={!!selectedSchedule} onOpenChange={() => setSelectedSchedule(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chi tiết lịch trình</DialogTitle>
            <p className="text-sm text-gray-500">Xem thông tin đầy đủ về lịch trình</p>
          </DialogHeader>
          {selectedSchedule && (() => {
            const route = mockRoutes.find(r => r.id === selectedSchedule.tuyenDuong);
            const vehicle = mockVehicles.find(v => v.id === selectedSchedule.xeGan);
            
            return (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Mã lịch trình</p>
                    <p className="text-gray-900">{selectedSchedule.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Trạng thái</p>
                    {getStatusBadge(selectedSchedule.trangThai)}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Ngày thực hiện</p>
                    <p className="text-gray-900">{formatDate(selectedSchedule.thoiGianBatDau)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Thời gian</p>
                    <p className="text-gray-900">
                      {formatTime(selectedSchedule.thoiGianBatDau)} - {formatTime(selectedSchedule.thoiGianKetThuc)}
                    </p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="text-gray-900 mb-3">Thông tin tuyến đường</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Tên tuyến</p>
                      <p className="text-gray-900">{route?.tenTuyen}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <p className="text-sm text-gray-500">Điểm bắt đầu</p>
                        <p className="text-gray-900">{route?.diemBatDau}</p>
                      </div>
                      <MapPin className="w-5 h-5 text-gray-400" />
                      <div className="flex-1">
                        <p className="text-sm text-gray-500">Điểm kết thúc</p>
                        <p className="text-gray-900">{route?.diemKetThuc}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Tổng quãng đường</p>
                      <p className="text-gray-900">{route?.tongQuangDuong} km</p>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="text-gray-900 mb-3">Thông tin xe</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Biển số</p>
                      <p className="text-gray-900">{vehicle?.bienSo}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Hãng xe</p>
                      <p className="text-gray-900">{vehicle?.hangXe}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Số ghế</p>
                      <p className="text-gray-900">{vehicle?.soGhe} ghế</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Vận tốc TB</p>
                      <p className="text-gray-900">{vehicle?.vanTocTrungBinh} km/h</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </DialogContent>
      </Dialog>
    </div>
  );
}
