import express from "express";
import { getConnection, sql } from "../config/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query("SELECT taixe_id, ho_ten, so_gplx FROM taixe");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
