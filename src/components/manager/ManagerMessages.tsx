import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Send, MessageSquare, Users } from 'lucide-react';
import { mockDrivers, mockParents } from '../../lib/mockData';
import { toast } from 'sonner@2.0.3';

export function ManagerMessages() {
  const [showNewMessageDialog, setShowNewMessageDialog] = useState(false);
  const [recipientType, setRecipientType] = useState<'driver' | 'parent'>('driver');
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [messageContent, setMessageContent] = useState('');
  const [sentMessages, setSentMessages] = useState([
    {
      id: 1,
      to: 'Nguyễn Văn An (Tài xế)',
      content: 'Hãy chú ý đến điểm dừng mới',
      time: new Date().toISOString(),
      type: 'driver'
    }
  ]);

  const handleSendMessage = () => {
    if (!selectedRecipient || !messageContent.trim()) {
      toast.error('Vui lòng chọn người nhận và nhập nội dung tin nhắn');
      return;
    }

    const recipient = recipientType === 'driver' 
      ? mockDrivers.find(d => d.id === selectedRecipient)
      : mockParents.find(p => p.id === selectedRecipient);

    const newMessage = {
      id: sentMessages.length + 1,
      to: `${recipient?.hoTen} (${recipientType === 'driver' ? 'Tài xế' : 'Phụ huynh'})`,
      content: messageContent,
      time: new Date().toISOString(),
      type: recipientType
    };

    setSentMessages([newMessage, ...sentMessages]);
    setMessageContent('');
    setSelectedRecipient('');
    setShowNewMessageDialog(false);
    toast.success('Đã gửi tin nhắn thành công');
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'Vừa xong';
    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} giờ trước`;
    return date.toLocaleDateString('vi-VN');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">Gửi tin nhắn</h2>
          <p className="text-gray-500">Gửi thông báo đến tài xế hoặc phụ huynh</p>
        </div>
        <Button onClick={() => setShowNewMessageDialog(true)}>
          <Send className="w-4 h-4 mr-2" />
          Tin nhắn mới
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">Tổng tin nhắn</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">{sentMessages.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">Gửi cho tài xế</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">
              {sentMessages.filter(m => m.type === 'driver').length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">Gửi cho phụ huynh</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">
              {sentMessages.filter(m => m.type === 'parent').length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sent Messages History */}
      <Card>
        <CardHeader>
          <CardTitle>Lịch sử tin nhắn đã gửi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sentMessages.map((message) => (
              <div key={message.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-blue-500" />
                    <p className="text-gray-900">{message.to}</p>
                  </div>
                  <span className="text-sm text-gray-500">{formatTime(message.time)}</span>
                </div>
                <p className="text-gray-700 ml-7">{message.content}</p>
              </div>
            ))}

            {sentMessages.length === 0 && (
              <div className="text-center py-12">
                <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Chưa có tin nhắn nào được gửi</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* New Message Dialog */}
      <Dialog open={showNewMessageDialog} onOpenChange={setShowNewMessageDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Gửi tin nhắn mới</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Loại người nhận</Label>
              <Select 
                value={recipientType} 
                onValueChange={(value: 'driver' | 'parent') => {
                  setRecipientType(value);
                  setSelectedRecipient('');
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="driver">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Tài xế
                    </div>
                  </SelectItem>
                  <SelectItem value="parent">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Phụ huynh
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Người nhận</Label>
              <Select value={selectedRecipient} onValueChange={setSelectedRecipient}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn người nhận" />
                </SelectTrigger>
                <SelectContent>
                  {recipientType === 'driver' 
                    ? mockDrivers.map(driver => (
                        <SelectItem key={driver.id} value={driver.id}>
                          {driver.hoTen} - {driver.soDienThoai}
                        </SelectItem>
                      ))
                    : mockParents.map(parent => (
                        <SelectItem key={parent.id} value={parent.id}>
                          {parent.hoTen} - {parent.soDienThoai}
                        </SelectItem>
                      ))
                  }
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Nội dung tin nhắn</Label>
              <Textarea
                placeholder="Nhập nội dung tin nhắn..."
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
                rows={6}
              />
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowNewMessageDialog(false)}>
                Hủy
              </Button>
              <Button onClick={handleSendMessage}>
                <Send className="w-4 h-4 mr-2" />
                Gửi tin nhắn
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
