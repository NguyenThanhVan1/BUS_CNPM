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
import { Search, Plus, Edit, Trash2 } from 'lucide-react';
import { mockVehicles, mockDrivers } from '../../lib/mockData';

export function ManagerVehicles() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredVehicles = mockVehicles.filter(vehicle =>
    vehicle.bienSo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vehicle.hangXe.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredVehicles.length / itemsPerPage);
  const paginatedVehicles = filteredVehicles.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'outline'> = {
      'Đang hoạt động': 'default',
      'Bảo trì': 'secondary',
      'Không hoạt động': 'outline'
    };
    return <Badge variant={variants[status] || 'outline'}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">Quản lý xe buýt</h2>
          <p className="text-gray-500">Danh sách và thông tin xe buýt</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Thêm xe buýt
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Tìm kiếm theo biển số hoặc hãng xe..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Vehicles Table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách xe buýt ({filteredVehicles.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã xe</TableHead>
                <TableHead>Biển số</TableHead>
                <TableHead>Hãng xe</TableHead>
                <TableHead>Số ghế</TableHead>
                <TableHead>Vận tốc TB</TableHead>
                <TableHead>Tài xế</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedVehicles.map((vehicle) => {
                const driver = mockDrivers.find(d => d.id === vehicle.taiXe);
                
                return (
                  <TableRow key={vehicle.id}>
                    <TableCell>{vehicle.id}</TableCell>
                    <TableCell>{vehicle.bienSo}</TableCell>
                    <TableCell>{vehicle.hangXe}</TableCell>
                    <TableCell>{vehicle.soGhe} ghế</TableCell>
                    <TableCell>{vehicle.vanTocTrungBinh} km/h</TableCell>
                    <TableCell>{driver?.hoTen || 'Chưa gán'}</TableCell>
                    <TableCell>{getStatusBadge(vehicle.trangThai)}</TableCell>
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
                {Math.min(currentPage * itemsPerPage, filteredVehicles.length)} trong tổng số{' '}
                {filteredVehicles.length} xe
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
    </div>
  );
}
