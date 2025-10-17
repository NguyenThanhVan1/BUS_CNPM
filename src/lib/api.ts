import axios from "axios";

const API_BASE = "http://localhost:5000/api"; // backend Node server

export const getDrivers = async () => {
  const res = await axios.get(`${API_BASE}/drivers`);
  return res.data;
};

export const getSchedules = async () => {
  const res = await axios.get(`${API_BASE}/schedules`);
  return res.data;
};
export async function login(username: string, password: string, role: string) {
  const response = await fetch("http://localhost:5000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, role }),
  });

  return await response.json();
}
// export async function getDrivers() {
//   const response = await fetch("http://localhost:5000/api/drivers");
//   return await response.json();
// }
export const getDriverById = async (id: string) => {
  const res = await fetch(`http://localhost:5000/api/drivers/${id}`);
  return res.json();
};