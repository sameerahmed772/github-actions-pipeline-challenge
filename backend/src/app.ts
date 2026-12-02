import express from "express";
import { Pool } from "pg";

const app = express();

app.use(express.json());

export const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://booking_user:booking_password@localhost:5432/booking_test",
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/db-health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({ database: "connected" });
  } catch {
    res.status(500).json({ database: "disconnected" });
  }
});

export default app;
