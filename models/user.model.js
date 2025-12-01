import pool from "../config/db.js";

export async function findAllUsers() {
  const [rows] = await pool.query("SELECT * FROM sys_user ORDER BY full_name ASC");

  return rows;
}