import app, { pool } from "./app";

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Booking API running on port ${PORT}`);
});

const shutdown = () => {
  server.close(() => {
    void pool.end();
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
