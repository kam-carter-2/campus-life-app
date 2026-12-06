const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("./app");

test("GET /health returns service health without requiring a database connection", async () => {
  const response = await request(app).get("/health");

  assert.equal(response.status, 200);
  assert.equal(response.body.status, "ok");
  assert.equal(response.body.service, "campus-life-backend");
  assert.ok(["connected", "disconnected"].includes(response.body.database));
});

test("POST /events rejects requests missing required fields", async () => {
  const response = await request(app)
    .post("/events")
    .send({ title: "Study group" });

  assert.equal(response.status, 400);
  assert.match(response.body.error, /required/);
});
