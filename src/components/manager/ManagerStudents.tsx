import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Label } from '../ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Search, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { mockStudents, mockRoutes, mockStops } from '../../lib/mockData';
import { toast } from 'sonner@2.0.3';

export function ManagerStudents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const itemsPerPage = 10;

  const filteredStudents = mockStudents.filter(student =>
    student.hoTen.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.lop.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">Quản lý học sinh</h2>
          <p className="text-gray-500">Danh sách và thông tin học sinh sử dụng xe buýt</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Thêm học sinh
        </Button>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Tìm kiếm theo tên hoặc lớp..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách học sinh ({filteredStudents.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã HS</TableHead>
                <TableHead>Họ tên</TableHead>
                <TableHead>Ngày sinh</TableHead>
                <TableHead>Lớp</TableHead>
                <TableHead>Tuyến đường</TableHead>
                <TableHead>Điểm đón</TableHead>
                <TableHead>SĐT</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedStudents.map((student) => {
                const route = mockRoutes.find(r => r.id === student.tuyenDuong);
                const stop = mockStops.find(s => s.id === student.diemDon);
                
                return (
                  <TableRow key={student.id}>
                    <TableCell>{student.id}</TableCell>
                    <TableCell>{student.hoTen}</TableCell>
                    <TableCell>{new Date(student.ngaySinh).toLocaleDateString('vi-VN')}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{student.lop}</Badge>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">{route?.tenTuyen}</TableCell>
                    <TableCell>{stop?.tenDiemDung}</TableCell>
                    <TableCell>{student.soDienThoai}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => {
                            setSelectedStudent(student);
                            setShowViewDialog(true);
                          }}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => {
                            setSelectedStudent(student);
                            setShowEditDialog(true);
                          }}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => {
                            setSelectedStudent(student);
                            setShowDeleteDialog(true);
                          }}
                        >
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
                {Math.min(currentPage * itemsPerPage, filteredStudents.length)} trong tổng số{' '}
                {filteredStudents.length} học sinh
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

      {/* Add Student Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Thêm học sinh mới</DialogTitle>
            <p className="text-sm text-gray-500">Điền đầy đủ thông tin học sinh</p>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Họ và tên</Label>
              <Input placeholder="Nhập họ tên" />
            </div>
            <div className="space-y-2">
              <Label>Ngày sinh</Label>
              <Input type="date" />
            </div>
            <div className="space-y-2">
              <Label>Lớp</Label>
              <Input placeholder="Ví dụ: 8A1" />
            </div>
            <div className="space-y-2">
              <Label>Số điện thoại</Label>
              <Input placeholder="0912345678" />
            </div>
            <div className="space-y-2">
              <Label>Tuyến đường</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn tuyến" />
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
              <Label>Điểm đón</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn điểm đón" />
                </SelectTrigger>
                <SelectContent>
                  {mockStops.map(stop => (
                    <SelectItem key={stop.id} value={stop.id}>
                      {stop.tenDiemDung}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Hủy
            </Button>
            <Button onClick={() => {
              toast.success('Đã thêm học sinh thành công');
              setShowAddDialog(false);
            }}>
              Thêm học sinh
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Student Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa thông tin học sinh</DialogTitle>
            <p className="text-sm text-gray-500">Cập nhật thông tin học sinh</p>
          </DialogHeader>
          {selectedStudent && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Họ và tên</Label>
                <Input defaultValue={selectedStudent.hoTen} />
              </div>
              <div className="space-y-2">
                <Label>Ngày sinh</Label>
                <Input type="date" defaultValue={selectedStudent.ngaySinh} />
              </div>
              <div className="space-y-2">
                <Label>Lớp</Label>
                <Input defaultValue={selectedStudent.lop} />
              </div>
              <div className="space-y-2">
                <Label>Số điện thoại</Label>
                <Input defaultValue={selectedStudent.soDienThoai} />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Hủy
            </Button>
            <Button onClick={() => {
              toast.success('Đã cập nhật thông tin học sinh');
              setShowEditDialog(false);
            }}>
              Lưu thay đổi
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Xác nhận xóa</DialogTitle>
            <p className="text-sm text-gray-500">Hành động này không thể hoàn tác</p>
          </DialogHeader>
          <p className="text-gray-600">
            Bạn có chắc chắn muốn xóa học sinh <strong>{selectedStudent?.hoTen}</strong>? 
            Hành động này không thể hoàn tác.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Hủy
            </Button>
            <Button variant="destructive" onClick={() => {
              toast.success('Đã xóa học sinh');
              setShowDeleteDialog(false);
            }}>
              Xóa
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Student Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chi tiết học sinh</DialogTitle>
            <p className="text-sm text-gray-500">Xem thông tin đầy đủ của học sinh</p>
          </DialogHeader>
          {selectedStudent && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Mã học sinh</p>
                  <p className="text-gray-900">{selectedStudent.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Họ và tên</p>
                  <p className="text-gray-900">{selectedStudent.hoTen}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Ngày sinh</p>
                  <p className="text-gray-900">
                    {new Date(selectedStudent.ngaySinh).toLocaleDateString('vi-VN')}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Lớp</p>
                  <Badge variant="outline">{selectedStudent.lop}</Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Số điện thoại</p>
                  <p className="text-gray-900">{selectedStudent.soDienThoai}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Tuyến đường</p>
                  <p className="text-gray-900">
                    {mockRoutes.find(r => r.id === selectedStudent.tuyenDuong)?.tenTuyen}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Điểm đón</p>
                  <p className="text-gray-900">
                    {mockStops.find(s => s.id === selectedStudent.diemDon)?.tenDiemDung}
                  </p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setShowViewDialog(false)}>Đóng</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
