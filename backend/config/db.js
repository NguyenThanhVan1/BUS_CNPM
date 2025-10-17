import sql from "mssql";

const dbConfig = {
  user: "sa",
  password: "123",
  server: "localhost",
  database: "Bus",
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

let pool;

const getConnection = async () => {
  if (!pool) {
    try {
      pool = await sql.connect(dbConfig);
      console.log("✅ Đã kết nối SQL Server thành công");
    } catch (err) {
      console.error("❌ Lỗi kết nối SQL Server:", err);
      throw err;
    }
  }
  return pool;
};

export { getConnection, sql };
