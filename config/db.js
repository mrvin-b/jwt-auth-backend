import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST ? process.env.DB_HOST : "localhost",
  user: process.env.DB_USER ? process.env.DB_USER : "root",
  password: process.env.DB_PASS ? process.env.DB_PASS : '',
  database: process.env.DB_NAME ? process.env.DB_NAME : "hris",
  charset: "utf8mb4"
});

export default pool;