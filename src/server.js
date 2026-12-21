const express = require("express");
const path = require("path");
const { randomUUID } = require("crypto");
const {
  loadHabits,
  saveHabits,
  sortByCreatedAtDesc
} = require("./storage/habitsRepo");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.resolve(__dirname, "..", "public")));

function sendError(res, status, code, message) {
  return res.status(status).json({ error: { code, message } });
}

app.use((err, _req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return sendError(res, 400, "INVALID_JSON", "Request body must be valid JSON");
  }
  return next(err);
});

app.get("/api/health", (_req, res) => {
  return res.status(200).json({ ok: true });
});

app.get("/api/habits", (_req, res) => {
  try {
    const habits = sortByCreatedAtDesc(loadHabits());
    return res.status(200).json({ habits });
  } catch (_err) {
    return sendError(res, 500, "READ_FAILED", "Could not read habits data");
  }
});

app.post("/api/habits", (req, res) => {
  const rawName = req.body && req.body.name;
  const name = typeof rawName === "string" ? rawName.trim() : "";

  if (!name) {
    return sendError(res, 400, "INVALID_NAME", "Habit name is required");
  }
  if (name.length > 120) {
    return sendError(res, 400, "INVALID_NAME", "Habit name must be 120 characters or less");
  }

  try {
    const habits = loadHabits();
    const habit = {
      id: randomUUID(),
      name,
      createdAt: new Date().toISOString()
    };
    habits.push(habit);
    saveHabits(habits);
    return res.status(201).json({ habit });
  } catch (_err) {
    return sendError(res, 500, "WRITE_FAILED", "Could not save habit");
  }
});

app.delete("/api/habits/:id", (req, res) => {
  const id = req.params.id;
  try {
    const habits = loadHabits();
    const nextHabits = habits.filter((habit) => habit.id !== id);
    if (nextHabits.length === habits.length) {
      return sendError(res, 404, "NOT_FOUND", "Habit not found");
    }
    saveHabits(nextHabits);
    return res.status(204).send();
  } catch (_err) {
    return sendError(res, 500, "WRITE_FAILED", "Could not update habits data");
  }
});

app.all("/api/*", (_req, res) => {
  return sendError(res, 404, "NOT_FOUND", "Route not found");
});

app.get("*", (_req, res) => {
  return res.sendFile(path.resolve(__dirname, "..", "public", "index.html"));
});

if (require.main === module) {
  app.listen(PORT, () => {
    process.stdout.write(`Habit Tracker running on http://localhost:${PORT}\n`);
  });
}

module.exports = { app };
