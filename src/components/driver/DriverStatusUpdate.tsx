import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { 
  Activity, 
  Coffee, 
  AlertTriangle, 
  CheckCircle,
  Clock
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface DriverStatusUpdateProps {
  userId: string;
}

type DriverStatus = 'active' | 'break' | 'incident';

export function DriverStatusUpdate({ userId }: DriverStatusUpdateProps) {
  const [currentStatus, setCurrentStatus] = useState<DriverStatus>('active');
  const [incidentNote, setIncidentNote] = useState('');
  const [statusHistory, setStatusHistory] = useState([
    {
      id: 1,
      status: 'active',
      time: '2025-10-16T06:00:00',
      note: 'Bắt đầu ca làm việc'
    },
    {
      id: 2,
      status: 'break',
      time: '2025-10-16T09:00:00',
      note: 'Nghỉ giải lao'
    },
    {
      id: 3,
      status: 'active',
      time: '2025-10-16T09:15:00',
      note: 'Tiếp tục làm việc'
    }
  ]);

  const statusOptions = [
    {
      id: 'active',
      label: 'Đang hoạt động',
      icon: Activity,
      color: 'bg-green-100 text-green-700 border-green-200',
      badgeColor: 'default' as const
    },
    {
      id: 'break',
      label: 'Nghỉ giải lao',
      icon: Coffee,
      color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      badgeColor: 'secondary' as const
    },
    {
      id: 'incident',
      label: 'Báo cáo sự cố',
      icon: AlertTriangle,
      color: 'bg-red-100 text-red-700 border-red-200',
      badgeColor: 'destructive' as const
    }
  ];

  const handleStatusChange = (newStatus: DriverStatus) => {
    if (newStatus === 'incident' && !incidentNote.trim()) {
      toast.error('Vui lòng nhập mô tả sự cố');
      return;
    }

    setCurrentStatus(newStatus);
    
    const newHistoryEntry = {
      id: statusHistory.length + 1,
      status: newStatus,
      time: new Date().toISOString(),
      note: newStatus === 'incident' ? incidentNote : getDefaultNote(newStatus)
    };
    
    setStatusHistory([newHistoryEntry, ...statusHistory]);
    setIncidentNote('');
    
    toast.success('Đã cập nhật trạng thái');
  };

  const getDefaultNote = (status: DriverStatus) => {
    switch (status) {
      case 'active':
        return 'Đang hoạt động bình thường';
      case 'break':
        return 'Nghỉ giải lao';
      case 'incident':
        return 'Đã báo cáo sự cố';
      default:
        return '';
    }
  };

  const getStatusInfo = (status: string) => {
    return statusOptions.find(opt => opt.id === status) || statusOptions[0];
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">Cập nhật trạng thái</h2>
        <p className="text-gray-500">Quản lý trạng thái làm việc của bạn</p>
      </div>

      {/* Current Status */}
      <Card className="border-2 border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600" />
            Trạng thái hiện tại
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {(() => {
                const StatusIcon = getStatusInfo(currentStatus).icon;
                return <StatusIcon className="w-6 h-6" />;
              })()}
              <div>
                <p className="text-gray-900">
                  {getStatusInfo(currentStatus).label}
                </p>
                <p className="text-sm text-gray-500">
                  Cập nhật lúc {new Date().toLocaleTimeString('vi-VN')}
                </p>
              </div>
            </div>
            <Badge variant={getStatusInfo(currentStatus).badgeColor}>
              {getStatusInfo(currentStatus).label}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Status Change Options */}
      <Card>
        <CardHeader>
          <CardTitle>Thay đổi trạng thái</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {statusOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.id}
                  onClick={() => {
                    if (option.id !== 'incident') {
                      handleStatusChange(option.id as DriverStatus);
                    }
                  }}
                  disabled={currentStatus === option.id && option.id !== 'incident'}
                  className={`p-4 rounded-lg border-2 transition-all ${option.color} ${
                    currentStatus === option.id ? 'ring-2 ring-offset-2 ring-blue-500' : ''
                  } ${
                    currentStatus === option.id && option.id !== 'incident' 
                      ? 'opacity-50 cursor-not-allowed' 
                      : 'hover:shadow-md cursor-pointer'
                  }`}
                >
                  <Icon className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-center">{option.label}</p>
                </button>
              );
            })}
          </div>

          {/* Incident Report */}
          <div className="border-t pt-4">
            <h4 className="text-gray-900 mb-3">Báo cáo sự cố</h4>
            <Textarea
              placeholder="Mô tả chi tiết sự cố (bắt buộc khi báo cáo sự cố)..."
              value={incidentNote}
              onChange={(e) => setIncidentNote(e.target.value)}
              rows={4}
              className="mb-3"
            />
            <Button
              variant="destructive"
              onClick={() => handleStatusChange('incident')}
              disabled={!incidentNote.trim()}
              className="w-full"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Gửi báo cáo sự cố
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Status History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Lịch sử trạng thái
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {statusHistory.map((entry, index) => {
              const statusInfo = getStatusInfo(entry.status);
              const StatusIcon = statusInfo.icon;
              
              return (
                <div
                  key={entry.id}
                  className="flex items-start gap-4 pb-3 border-b last:border-b-0"
                >
                  <div className={`p-2 rounded-lg ${statusInfo.color}`}>
                    <StatusIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-gray-900">{statusInfo.label}</p>
                      <Badge variant={statusInfo.badgeColor} className="text-xs">
                        {index === 0 ? 'Mới nhất' : formatTime(entry.time)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500">{entry.note}</p>
                    {index === 0 && (
                      <p className="text-xs text-gray-400 mt-1">
                        {formatTime(entry.time)}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Hướng dẫn</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• <strong>Đang hoạt động:</strong> Chọn khi bạn đang lái xe và thực hiện chuyến đi</p>
            <p>• <strong>Nghỉ giải lao:</strong> Chọn khi tạm dừng công việc để nghỉ ngơi</p>
            <p>• <strong>Báo cáo sự cố:</strong> Nhập mô tả chi tiết và gửi báo cáo khi có vấn đề xảy ra</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
