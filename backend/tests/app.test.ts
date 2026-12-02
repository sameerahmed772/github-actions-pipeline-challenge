import { describe, test, expect } from "@jest/globals";
import request from "supertest";
import app from "../src/app";

describe("Booking Platform API", () => {
  test("GET /health should return status ok", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      status: "ok",
    });
  });
});
