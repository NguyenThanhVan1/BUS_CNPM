import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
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
import { Search, Plus, Edit, Trash2, MapPin, Eye } from 'lucide-react';
import { mockRoutes, mockStops } from '../../lib/mockData';

export function ManagerRoutes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRoute, setSelectedRoute] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredRoutes = mockRoutes.filter(route =>
    route.tenTuyen.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.diemBatDau.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.diemKetThuc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredRoutes.length / itemsPerPage);
  const paginatedRoutes = filteredRoutes.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleViewStops = (route: any) => {
    setSelectedRoute(route);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">Quản lý tuyến đường</h2>
          <p className="text-gray-500">Danh sách và thông tin tuyến đường</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Thêm tuyến đường
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Tìm kiếm theo tên tuyến, điểm đầu/cuối..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Routes Table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách tuyến đường ({filteredRoutes.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã tuyến</TableHead>
                <TableHead>Tên tuyến</TableHead>
                <TableHead>Điểm bắt đầu</TableHead>
                <TableHead>Điểm kết thúc</TableHead>
                <TableHead>Quãng đường</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedRoutes.map((route) => (
                <TableRow key={route.id}>
                  <TableCell>{route.id}</TableCell>
                  <TableCell>{route.tenTuyen}</TableCell>
                  <TableCell>{route.diemBatDau}</TableCell>
                  <TableCell>{route.diemKetThuc}</TableCell>
                  <TableCell>{route.tongQuangDuong} km</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleViewStops(route)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-gray-500">
                Hiển thị {(currentPage - 1) * itemsPerPage + 1} đến{' '}
                {Math.min(currentPage * itemsPerPage, filteredRoutes.length)} trong tổng số{' '}
                {filteredRoutes.length} tuyến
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

      {/* Route Stops Dialog */}
      <Dialog open={!!selectedRoute} onOpenChange={() => setSelectedRoute(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Điểm dừng trên tuyến: {selectedRoute?.tenTuyen}</DialogTitle>
            <p className="text-sm text-gray-500">Danh sách các điểm dừng trên tuyến đường</p>
          </DialogHeader>
          {selectedRoute && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500">Điểm bắt đầu</p>
                  <p className="text-gray-900">{selectedRoute.diemBatDau}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Điểm kết thúc</p>
                  <p className="text-gray-900">{selectedRoute.diemKetThuc}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Tổng quãng đường</p>
                  <p className="text-gray-900">{selectedRoute.tongQuangDuong} km</p>
                </div>
              </div>

              <div>
                <h4 className="text-gray-900 mb-3">Danh sách điểm dừng</h4>
                <div className="space-y-2">
                  {mockStops
                    .filter(stop => stop.tuyenDuong === selectedRoute.id)
                    .sort((a, b) => a.thuTu - b.thuTu)
                    .map((stop) => (
                      <div key={stop.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600">{stop.thuTu}</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-900">{stop.tenDiemDung}</p>
                          <p className="text-sm text-gray-500">
                            {stop.viDo.toFixed(6)}, {stop.kinhDo.toFixed(6)}
                          </p>
                        </div>
                        <MapPin className="w-5 h-5 text-gray-400" />
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
