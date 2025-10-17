// Mock data for the bus management system

export const mockDrivers = [
  {
    id: 'TX001',
    hoTen: 'Nguyễn Văn An',
    ngaySinh: '1985-05-15',
    gioiTinh: 'Nam',
    soGPLX: 'B123456789',
    soDienThoai: '0912345678',
    trangThai: 'Đang hoạt động'
  },
  {
    id: 'TX002',
    hoTen: 'Trần Thị Bình',
    ngaySinh: '1990-08-20',
    gioiTinh: 'Nữ',
    soGPLX: 'B987654321',
    soDienThoai: '0923456789',
    trangThai: 'Đang hoạt động'
  },
  {
    id: 'TX003',
    hoTen: 'Lê Văn Cường',
    ngaySinh: '1988-03-10',
    gioiTinh: 'Nam',
    soGPLX: 'B456789123',
    soDienThoai: '0934567890',
    trangThai: 'Nghỉ'
  }
];

export const mockVehicles = [
  {
    id: 'XE001',
    bienSo: '29A-12345',
    hangXe: 'Hyundai Universe',
    soGhe: 45,
    vanTocTrungBinh: 40,
    trangThai: 'Đang hoạt động',
    taiXe: 'TX001'
  },
  {
    id: 'XE002',
    bienSo: '29B-67890',
    hangXe: 'Thaco TB120S',
    soGhe: 50,
    vanTocTrungBinh: 38,
    trangThai: 'Đang hoạt động',
    taiXe: 'TX002'
  },
  {
    id: 'XE003',
    bienSo: '29C-11111',
    hangXe: 'Samco Felix',
    soGhe: 35,
    vanTocTrungBinh: 42,
    trangThai: 'Bảo trì',
    taiXe: null
  }
];

export const mockRoutes = [
  {
    id: 'TD001',
    tenTuyen: 'Tuyến 01 - Trung tâm',
    diemBatDau: 'Bến xe Miền Đông',
    diemKetThuc: 'Trường THPT Nguyễn Thị Minh Khai',
    tongQuangDuong: 25.5
  },
  {
    id: 'TD002',
    tenTuyen: 'Tuyến 02 - Tây Bắc',
    diemBatDau: 'Bến xe An Sương',
    diemKetThuc: 'Trường THCS Trần Hưng Đạo',
    tongQuangDuong: 18.3
  },
  {
    id: 'TD003',
    tenTuyen: 'Tuyến 03 - Đông Nam',
    diemBatDau: 'Bến xe Miền Tây',
    diemKetThuc: 'Trường THPT Lê Quý Đôn',
    tongQuangDuong: 32.7
  }
];

export const mockStops = [
  {
    id: 'DD001',
    tenDiemDung: 'Ngã tư Bình Phước',
    viDo: 10.8231,
    kinhDo: 106.6297,
    tuyenDuong: 'TD001',
    thuTu: 1
  },
  {
    id: 'DD002',
    tenDiemDung: 'Chợ Tân Bình',
    viDo: 10.8012,
    kinhDo: 106.6532,
    tuyenDuong: 'TD001',
    thuTu: 2
  },
  {
    id: 'DD003',
    tenDiemDung: 'Bệnh viện Nhi Đồng',
    viDo: 10.7888,
    kinhDo: 106.6820,
    tuyenDuong: 'TD001',
    thuTu: 3
  },
  {
    id: 'DD004',
    tenDiemDung: 'Công viên Lê Văn Tám',
    viDo: 10.7756,
    kinhDo: 106.6925,
    tuyenDuong: 'TD001',
    thuTu: 4
  },
  {
    id: 'DD005',
    tenDiemDung: 'Ngã ba Võ Thị Sáu',
    viDo: 10.7623,
    kinhDo: 106.7015,
    tuyenDuong: 'TD002',
    thuTu: 1
  }
];

export const mockSchedules = [
  {
    id: 'LT001',
    thoiGianBatDau: '2025-10-16T06:00:00',
    thoiGianKetThuc: '2025-10-16T08:30:00',
    tuyenDuong: 'TD001',
    xeGan: 'XE001',
    taiXe: 'TX001',
    trangThai: 'Đang thực hiện'
  },
  {
    id: 'LT002',
    thoiGianBatDau: '2025-10-16T13:00:00',
    thoiGianKetThuc: '2025-10-16T15:30:00',
    tuyenDuong: 'TD001',
    xeGan: 'XE001',
    taiXe: 'TX001',
    trangThai: 'Chưa bắt đầu'
  },
  {
    id: 'LT003',
    thoiGianBatDau: '2025-10-16T06:30:00',
    thoiGianKetThuc: '2025-10-16T08:45:00',
    tuyenDuong: 'TD002',
    xeGan: 'XE002',
    taiXe: 'TX002',
    trangThai: 'Đang thực hiện'
  },
  {
    id: 'LT004',
    thoiGianBatDau: '2025-10-17T06:00:00',
    thoiGianKetThuc: '2025-10-17T08:30:00',
    tuyenDuong: 'TD001',
    xeGan: 'XE001',
    taiXe: 'TX001',
    trangThai: 'Chưa bắt đầu'
  }
];

export const mockNotifications = [
  {
    id: 'TB001',
    noiDung: 'Hãy chú ý đến điểm dừng mới được thêm vào tuyến 01',
    thoiGian: '2025-10-16T05:30:00',
    nguoiGui: 'Quản lý',
    daDoc: false,
    loai: 'thongtin'
  },
  {
    id: 'TB002',
    noiDung: 'Con tôi sẽ nghỉ học ngày mai, không cần đón',
    thoiGian: '2025-10-15T20:15:00',
    nguoiGui: 'Phụ huynh - Nguyễn Thị D',
    daDoc: true,
    loai: 'canh bao'
  },
  {
    id: 'TB003',
    noiDung: 'Xe cần bảo dưỡng định kỳ vào cuối tuần này',
    thoiGian: '2025-10-15T14:00:00',
    nguoiGui: 'Quản lý',
    daDoc: true,
    loai: 'thongtin'
  },
  {
    id: 'TB004',
    noiDung: 'Hôm nay xe có thể đến trễ 10 phút do tắc đường',
    thoiGian: '2025-10-16T06:05:00',
    nguoiGui: 'Hệ thống',
    daDoc: false,
    loai: 'canh bao'
  }
];

export const mockStudents = [
  {
    id: 'HS001',
    hoTen: 'Nguyễn Văn A',
    ngaySinh: '2010-05-15',
    lop: '8A1',
    phuHuynh: 'PH001',
    tuyenDuong: 'TD001',
    diemDon: 'DD002',
    soDienThoai: '0945678901'
  },
  {
    id: 'HS002',
    hoTen: 'Trần Thị B',
    ngaySinh: '2011-08-20',
    lop: '7B2',
    phuHuynh: 'PH002',
    tuyenDuong: 'TD001',
    diemDon: 'DD003',
    soDienThoai: '0956789012'
  },
  {
    id: 'HS003',
    hoTen: 'Lê Văn C',
    ngaySinh: '2009-03-10',
    lop: '9C3',
    phuHuynh: 'PH003',
    tuyenDuong: 'TD002',
    diemDon: 'DD005',
    soDienThoai: '0967890123'
  }
];

export const mockParents = [
  {
    id: 'PH001',
    hoTen: 'Nguyễn Văn X',
    soDienThoai: '0978901234',
    email: 'nguyenvanx@email.com',
    conCai: ['HS001']
  },
  {
    id: 'PH002',
    hoTen: 'Trần Thị Y',
    soDienThoai: '0989012345',
    email: 'tranthiy@email.com',
    conCai: ['HS002']
  },
  {
    id: 'PH003',
    hoTen: 'Lê Văn Z',
    soDienThoai: '0990123456',
    email: 'levanz@email.com',
    conCai: ['HS003']
  }
];

// Simulated GPS tracking data
export const getCurrentGPSData = (vehicleId: string) => {
  const baseLocations: Record<string, { lat: number; lng: number }> = {
    'XE001': { lat: 10.8012, lng: 106.6532 },
    'XE002': { lat: 10.7623, lng: 106.7015 },
    'XE003': { lat: 10.7888, lng: 106.6820 }
  };

  const base = baseLocations[vehicleId] || { lat: 10.8231, lng: 106.6297 };
  
  // Add small random variation to simulate movement
  return {
    vehicleId,
    thoiGian: new Date().toISOString(),
    viDo: base.lat + (Math.random() - 0.5) * 0.01,
    kinhDo: base.lng + (Math.random() - 0.5) * 0.01,
    vanToc: Math.floor(Math.random() * 20) + 30
  };
};
