const fs = require("fs");
const path = require("path");

const DEFAULT_DATA_FILE = path.resolve(__dirname, "..", "..", "data", "habits.json");
const DATA_FILE = process.env.HABITS_DATA_FILE
  ? path.resolve(process.env.HABITS_DATA_FILE)
  : DEFAULT_DATA_FILE;

function ensureDataDir() {
  const dataDir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

function ensureDataFile() {
  ensureDataDir();
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]\n", "utf8");
  }
}

function loadHabits() {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_FILE, "utf8").replace(/^\uFEFF+/, "");
  if (!raw.trim()) {
    return [];
  }
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error("Habits data must be an array");
  }
  return parsed;
}

function saveHabits(habits) {
  ensureDataDir();
  fs.writeFileSync(DATA_FILE, `${JSON.stringify(habits, null, 2)}\n`, "utf8");
}

function sortByCreatedAtDesc(habits) {
  return [...habits].sort((a, b) => {
    const timeA = Date.parse(a.createdAt || 0);
    const timeB = Date.parse(b.createdAt || 0);
    return timeB - timeA;
  });
}

module.exports = {
  DATA_FILE,
  loadHabits,
  saveHabits,
  sortByCreatedAtDesc
};
