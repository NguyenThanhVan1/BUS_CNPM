import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Bus, User, Users } from "lucide-react";
import { login } from "../lib/api"; // <-- thêm dòng này
import { toast } from "sonner"; // nếu bạn đang dùng Toaster của shadcn

interface LoginPageProps {
  onLogin: (
    role: "driver" | "manager" | "parent",
    userId: string,
    name: string
  ) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (role: "driver" | "manager" | "parent") => {
    if (!username || !password) {
      toast.error("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    setLoading(true);
    try {
      const data = await login(username, password, role);
      if (data.success) {
        toast.success("Đăng nhập thành công!");
        onLogin(data.role, data.userId, data.name);
      } else {
        toast.error(data.message || "Sai tài khoản hoặc mật khẩu");
      }
    } catch (err) {
      console.error(err);
      toast.error("Không thể kết nối server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
            <Bus className="w-8 h-8 text-white" />
          </div>
          <CardTitle>Hệ Thống Quản Lý Xe Buýt</CardTitle>
          <CardDescription>Đăng nhập vào hệ thống</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="driver" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="driver">
                <User className="w-4 h-4 mr-2" />
                Tài xế
              </TabsTrigger>
              <TabsTrigger value="manager">
                <Users className="w-4 h-4 mr-2" />
                Quản lý
              </TabsTrigger>
              <TabsTrigger value="parent">
                <User className="w-4 h-4 mr-2" />
                Phụ huynh
              </TabsTrigger>
            </TabsList>

            {["driver", "manager", "parent"].map((role) => (
              <TabsContent key={role} value={role} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor={`${role}-username`}>Tên đăng nhập</Label>
                  <Input
                    id={`${role}-username`}
                    placeholder="Nhập tên đăng nhập"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`${role}-password`}>Mật khẩu</Label>
                  <Input
                    id={`${role}-password`}
                    type="password"
                    placeholder="Nhập mật khẩu"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button
                  className="w-full"
                  disabled={loading}
                  onClick={() =>
                    handleSubmit(role as "driver" | "manager" | "parent")
                  }
                >
                  {loading ? "Đang đăng nhập..." : "Đăng nhập"}
                </Button>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
