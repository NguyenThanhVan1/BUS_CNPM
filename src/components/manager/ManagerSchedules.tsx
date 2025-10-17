import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Search, Plus, Edit, Trash2, Calendar } from 'lucide-react';
import { mockSchedules, mockRoutes, mockVehicles, mockDrivers } from '../../lib/mockData';

export function ManagerSchedules() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredSchedules = mockSchedules.filter(schedule => {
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">Quản lý lịch trình</h2>
          <p className="text-gray-500">Tạo và quản lý lịch trình xe buýt</p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Tạo lịch trình
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Tìm kiếm theo tuyến đường..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Schedules Table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách lịch trình ({filteredSchedules.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã lịch trình</TableHead>
                <TableHead>Ngày</TableHead>
                <TableHead>Thời gian</TableHead>
                <TableHead>Tuyến đường</TableHead>
                <TableHead>Xe</TableHead>
                <TableHead>Tài xế</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedSchedules.map((schedule) => {
                const route = mockRoutes.find(r => r.id === schedule.tuyenDuong);
                const vehicle = mockVehicles.find(v => v.id === schedule.xeGan);
                const driver = mockDrivers.find(d => d.id === schedule.taiXe);
                
                return (
                  <TableRow key={schedule.id}>
                    <TableCell>{schedule.id}</TableCell>
                    <TableCell>{formatDate(schedule.thoiGianBatDau)}</TableCell>
                    <TableCell>
                      {formatTime(schedule.thoiGianBatDau)} - {formatTime(schedule.thoiGianKetThuc)}
                    </TableCell>
                    <TableCell className="max-w-xs truncate">{route?.tenTuyen}</TableCell>
                    <TableCell>{vehicle?.bienSo}</TableCell>
                    <TableCell>{driver?.hoTen}</TableCell>
                    <TableCell>{getStatusBadge(schedule.trangThai)}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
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

      {/* Create Schedule Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Tạo lịch trình mới</DialogTitle>
            <p className="text-sm text-gray-500">Điền thông tin để tạo lịch trình mới cho xe buýt</p>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tuyến đường</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn tuyến đường" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockRoutes.map(route => (
                      <SelectItem key={route.id} value={route.id}>
                        {route.tenTuyen}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Xe buýt</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn xe" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockVehicles
                      .filter(v => v.trangThai === 'Đang hoạt động')
                      .map(vehicle => (
                        <SelectItem key={vehicle.id} value={vehicle.id}>
                          {vehicle.bienSo} - {vehicle.hangXe}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Tài xế</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn tài xế" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockDrivers
                      .filter(d => d.trangThai === 'Đang hoạt động')
                      .map(driver => (
                        <SelectItem key={driver.id} value={driver.id}>
                          {driver.hoTen}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Ngày thực hiện</Label>
                <Input type="date" />
              </div>

              <div className="space-y-2">
                <Label>Thời gian bắt đầu</Label>
                <Input type="time" />
              </div>

              <div className="space-y-2">
                <Label>Thời gian kết thúc</Label>
                <Input type="time" />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                Hủy
              </Button>
              <Button onClick={() => setShowCreateDialog(false)}>
                <Calendar className="w-4 h-4 mr-2" />
                Tạo lịch trình
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
