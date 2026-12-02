import { afterAll, describe, expect, test } from "@jest/globals";
import request from "supertest";
import app, { pool } from "../src/app";

describe("PostgreSQL Integration", () => {
  test("GET /db-health should confirm database connection", async () => {
    const response = await request(app).get("/db-health");

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      database: "connected",
    });
  });

  afterAll(async () => {
    await pool.end();
  });
});
