const errorEl = document.getElementById("error");
const formEl = document.getElementById("habit-form");
const nameEl = document.getElementById("habit-name");
const addBtnEl = document.getElementById("add-btn");
const listEl = document.getElementById("habit-list");

function setError(message) {
  errorEl.textContent = message || "";
}

function setAdding(isAdding) {
  addBtnEl.disabled = isAdding;
  addBtnEl.textContent = isAdding ? "Adding..." : "Add";
}

function habitHtml(habit) {
  const created = new Date(habit.createdAt).toLocaleString();
  return `
    <div>
      <div>${habit.name}</div>
      <div class="meta">Created: ${created}</div>
    </div>
    <button data-id="${habit.id}" data-action="delete">Delete</button>
  `;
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
    const row = document.createElement("li");
    row.innerHTML = habitHtml(habit);
    listEl.appendChild(row);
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
  if (target.dataset.action !== "delete" || !target.dataset.id) {
    return;
  }

  setError("");
  try {
    await deleteHabit(target.dataset.id, target);
    await renderHabits();
  } catch (error) {
    target.disabled = false;
    target.textContent = "Delete";
    setError(error.message);
  }
});

renderHabits().catch((error) => setError(error.message));
