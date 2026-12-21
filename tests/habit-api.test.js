const fs = require("fs");
const os = require("os");
const path = require("path");
const request = require("supertest");

const TEST_DATA_FILE = path.join(os.tmpdir(), "habit-tracker-tests", "habits.json");
process.env.HABITS_DATA_FILE = TEST_DATA_FILE;

const { app } = require("../src/server");
const { DATA_FILE } = require("../src/storage/habitsRepo");
const { localDateString } = require("../src/streaks");

function resetDataFile(content = []) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, `${JSON.stringify(content, null, 2)}\n`, "utf8");
}

function dateOffset(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return localDateString(date);
}

async function createHabit(name = "Drink water") {
  const response = await request(app).post("/api/habits").send({ name });
  expect(response.status).toBe(201);
  return response.body.habit;
}

describe("Habit API", () => {
  beforeEach(() => {
    resetDataFile([]);
  });

  it("creates a habit with default completedDates and streak", async () => {
    const habit = await createHabit();
    expect(habit.name).toBe("Drink water");
    expect(Array.isArray(habit.completedDates)).toBe(true);
    expect(habit.completedDates).toEqual([]);
    expect(habit.streakDays).toBe(0);
  });

  it("loads old records without completedDates", async () => {
    resetDataFile([
      { id: "h-1", name: "Old Habit", createdAt: new Date().toISOString() }
    ]);

    const response = await request(app).get("/api/habits");
    expect(response.status).toBe(200);
    expect(response.body.habits[0].completedDates).toEqual([]);
    expect(response.body.habits[0].streakDays).toBe(0);
  });

  it("marks a habit done for today", async () => {
    const habit = await createHabit();
    const response = await request(app).post(`/api/habits/${habit.id}/checkin`).send({});

    expect(response.status).toBe(200);
    expect(response.body.habit.completedDates).toContain(localDateString());
    expect(response.body.habit.streakDays).toBe(1);
  });

  it("keeps check-in idempotent on same day", async () => {
    const habit = await createHabit();
    await request(app).post(`/api/habits/${habit.id}/checkin`).send({});
    const second = await request(app).post(`/api/habits/${habit.id}/checkin`).send({});

    expect(second.status).toBe(200);
    expect(second.body.habit.completedDates).toEqual([localDateString()]);
    expect(second.body.habit.streakDays).toBe(1);
  });

  it("increments streak for consecutive days ending yesterday", async () => {
    const habit = await createHabit();
    await request(app).post(`/api/habits/${habit.id}/checkin`).send({ date: dateOffset(-3) });
    await request(app).post(`/api/habits/${habit.id}/checkin`).send({ date: dateOffset(-2) });
    await request(app).post(`/api/habits/${habit.id}/checkin`).send({ date: dateOffset(-1) });

    const list = await request(app).get("/api/habits");
    expect(list.status).toBe(200);
    expect(list.body.habits[0].streakDays).toBe(3);
  });

  it("returns streak 0 when last completion is 2+ days ago", async () => {
    const habit = await createHabit();
    await request(app).post(`/api/habits/${habit.id}/checkin`).send({ date: dateOffset(-3) });
    await request(app).post(`/api/habits/${habit.id}/checkin`).send({ date: dateOffset(-2) });

    const list = await request(app).get("/api/habits");
    expect(list.status).toBe(200);
    expect(list.body.habits[0].streakDays).toBe(0);
  });

  it("resets streak to 1 after a missed day then check-in today", async () => {
    const habit = await createHabit();
    await request(app).post(`/api/habits/${habit.id}/checkin`).send({ date: dateOffset(-2) });
    const response = await request(app).post(`/api/habits/${habit.id}/checkin`).send({});

    expect(response.status).toBe(200);
    expect(response.body.habit.streakDays).toBe(1);
  });

  it("rejects future check-in date", async () => {
    const habit = await createHabit();
    const response = await request(app).post(`/api/habits/${habit.id}/checkin`).send({ date: dateOffset(1) });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: {
        code: "INVALID_DATE",
        message: "Date must be a valid local date not in the future"
      }
    });
  });

  it("rejects invalid calendar date", async () => {
    const habit = await createHabit();
    const response = await request(app)
      .post(`/api/habits/${habit.id}/checkin`)
      .send({ date: "2026-02-30" });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe("INVALID_DATE");
  });

  it("returns 404 for check-in on unknown habit", async () => {
    const response = await request(app).post("/api/habits/unknown-id/checkin").send({});
    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe("NOT_FOUND");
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
