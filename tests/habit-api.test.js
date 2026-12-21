const fs = require("fs");
const os = require("os");
const path = require("path");
const request = require("supertest");

const TEST_DATA_FILE = path.join(os.tmpdir(), "habit-tracker-tests", "habits.json");
process.env.HABITS_DATA_FILE = TEST_DATA_FILE;

const { app } = require("../src/server");
const { DATA_FILE } = require("../src/storage/habitsRepo");

function resetDataFile(content = []) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, `${JSON.stringify(content, null, 2)}\n`, "utf8");
}

describe("Habit API", () => {
  beforeEach(() => {
    resetDataFile([]);
  });

  it("creates a habit with valid name", async () => {
    const response = await request(app)
      .post("/api/habits")
      .send({ name: "Drink water" });

    expect(response.status).toBe(201);
    expect(response.body.habit.name).toBe("Drink water");
    expect(typeof response.body.habit.id).toBe("string");
    expect(typeof response.body.habit.createdAt).toBe("string");
  });

  it("rejects empty habit name", async () => {
    const response = await request(app)
      .post("/api/habits")
      .send({ name: "   " });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: {
        code: "INVALID_NAME",
        message: "Habit name is required"
      }
    });
  });

  it("returns 404 for delete with unknown id", async () => {
    const response = await request(app).delete("/api/habits/unknown-id");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: {
        code: "NOT_FOUND",
        message: "Habit not found"
      }
    });
  });

  it("persists created habit to data file", async () => {
    await request(app).post("/api/habits").send({ name: "Read 10 pages" });
    const fromDisk = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));

    expect(Array.isArray(fromDisk)).toBe(true);
    expect(fromDisk).toHaveLength(1);
    expect(fromDisk[0].name).toBe("Read 10 pages");
  });

  it("returns envelope for malformed json body", async () => {
    const response = await request(app)
      .post("/api/habits")
      .set("Content-Type", "application/json")
      .send("{bad");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: {
        code: "INVALID_JSON",
        message: "Request body must be valid JSON"
      }
    });
  });
});
