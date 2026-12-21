const errorEl = document.getElementById("error");
const formEl = document.getElementById("habit-form");
const nameEl = document.getElementById("habit-name");
const addBtnEl = document.getElementById("add-btn");
const listEl = document.getElementById("habit-list");

function todayLocalDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = `${now.getMonth() + 1}`.padStart(2, "0");
  const day = `${now.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function setError(message) {
  errorEl.textContent = message || "";
}

function setAdding(isAdding) {
  addBtnEl.disabled = isAdding;
  addBtnEl.textContent = isAdding ? "Adding..." : "Add";
}

function createButton(id, action, label, disabled = false) {
  const button = document.createElement("button");
  button.dataset.id = id;
  button.dataset.action = action;
  button.textContent = label;
  button.disabled = disabled;
  return button;
}

function createHabitRow(habit) {
  const created = new Date(habit.createdAt).toLocaleString();
  const doneToday = Array.isArray(habit.completedDates)
    ? habit.completedDates.includes(todayLocalDate())
    : false;

  const row = document.createElement("li");

  const details = document.createElement("div");
  const nameEl = document.createElement("div");
  nameEl.textContent = String(habit.name || "");
  const createdEl = document.createElement("div");
  createdEl.className = "meta";
  createdEl.textContent = `Created: ${created}`;
  const streakEl = document.createElement("div");
  streakEl.className = "meta";
  streakEl.textContent = `Streak: ${habit.streakDays || 0} day(s)`;
  details.appendChild(nameEl);
  details.appendChild(createdEl);
  details.appendChild(streakEl);

  const actions = document.createElement("div");
  const checkinButton = createButton(habit.id, "checkin", "Done today", doneToday);
  const deleteButton = createButton(habit.id, "delete", "Delete");
  actions.appendChild(checkinButton);
  actions.appendChild(deleteButton);

  row.appendChild(details);
  row.appendChild(actions);
  return row;
}

async function getHabits() {
  const response = await fetch("/api/habits");
  if (!response.ok) {
    throw new Error("Could not load habits.");
  }
  const payload = await response.json();
  return payload.habits || [];
}

async function renderHabits() {
  const habits = await getHabits();
  listEl.innerHTML = "";

  if (habits.length === 0) {
    const emptyEl = document.createElement("li");
    emptyEl.className = "empty";
    emptyEl.textContent = "No habits yet.";
    listEl.appendChild(emptyEl);
    return;
  }

  habits.forEach((habit) => {
    listEl.appendChild(createHabitRow(habit));
  });
}

async function addHabit(name) {
  const response = await fetch("/api/habits", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name })
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload?.error?.message || "Could not add habit.");
  }
}

async function deleteHabit(id, button) {
  button.disabled = true;
  button.textContent = "Deleting...";
  const response = await fetch(`/api/habits/${id}`, { method: "DELETE" });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload?.error?.message || "Could not delete habit.");
  }
}

async function checkinHabit(id, button) {
  button.disabled = true;
  button.textContent = "Saving...";
  const response = await fetch(`/api/habits/${id}/checkin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}"
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload?.error?.message || "Could not check in habit.");
  }
}

formEl.addEventListener("submit", async (event) => {
  event.preventDefault();
  setError("");

  const name = nameEl.value.trim();
  if (!name) {
    setError("Habit name is required.");
    return;
  }

  try {
    setAdding(true);
    await addHabit(name);
    nameEl.value = "";
    await renderHabits();
  } catch (error) {
    setError(error.message);
  } finally {
    setAdding(false);
  }
});

listEl.addEventListener("click", async (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }
  if (!target.dataset.action || !target.dataset.id) {
    return;
  }

  setError("");
  const action = target.dataset.action;
  const originalText = target.textContent;
  try {
    if (action === "delete") {
      await deleteHabit(target.dataset.id, target);
    } else if (action === "checkin") {
      await checkinHabit(target.dataset.id, target);
    }
    await renderHabits();
  } catch (error) {
    target.disabled = false;
    target.textContent = originalText;
    setError(error.message);
  }
});

renderHabits().catch((error) => setError(error.message));
