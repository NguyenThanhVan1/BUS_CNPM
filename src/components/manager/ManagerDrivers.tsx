import { useEffect, useState } from "react";
import axios from "axios";

export function ManagerDrivers() {
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/drivers")
      .then((res) => setDrivers(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Danh sách tài xế</h2>
      <table className="min-w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Họ tên</th>
            <th className="border px-4 py-2">Số điện thoại</th>
            <th className="border px-4 py-2">Biển số</th>
          </tr>
        </thead>
        <tbody>
          {drivers.map((d: any) => (
            <tr key={d.taixe_id}>
              <td className="border px-4 py-2">{d.taixe_id}</td>
              <td className="border px-4 py-2">{d.hoten}</td>
              <td className="border px-4 py-2">{d.sodienthoai}</td>
              <td className="border px-4 py-2">{d.bienso}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
