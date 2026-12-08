const STORAGE_KEY = "focuspulse_logs_v1";

const form = document.getElementById("log-form");
const dateInput = document.getElementById("date-input");
const hoursInput = document.getElementById("hours-input");
const focusInput = document.getElementById("focus-input");
const noteInput = document.getElementById("note-input");
const logList = document.getElementById("log-list");
const clearBtn = document.getElementById("clear-btn");

const avgHoursEl = document.getElementById("avg-hours");
const avgFocusEl = document.getElementById("avg-focus");
const bestDayEl = document.getElementById("best-day");

dateInput.valueAsDate = new Date();

function getLogs() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

function saveLogs(logs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

function renderSummary(logs) {
  const recent = logs.slice(0, 7);
  if (recent.length === 0) {
    avgHoursEl.textContent = "0.0 hrs";
    avgFocusEl.textContent = "0.0 / 5";
    bestDayEl.textContent = "–";
    return;
  }

  const totalHours = recent.reduce((sum, item) => sum + Number(item.hours), 0);
  const totalFocus = recent.reduce((sum, item) => sum + Number(item.focus), 0);
  const bestEntry = [...recent].sort((a, b) => Number(b.focus) - Number(a.focus))[0];

  avgHoursEl.textContent = `${(totalHours / recent.length).toFixed(1)} hrs`;
  avgFocusEl.textContent = `${(totalFocus / recent.length).toFixed(1)} / 5`;
  bestDayEl.textContent = `${bestEntry.date} (${bestEntry.focus}/5)`;
}

function renderLogs() {
  const logs = getLogs().sort((a, b) => b.date.localeCompare(a.date));
  renderSummary(logs);

  logList.innerHTML = "";
  if (logs.length === 0) {
    logList.innerHTML = `<li class="log-item"><span class="log-meta">No entries yet. Add your first log above.</span></li>`;
    return;
  }

  logs.forEach((entry, idx) => {
    const li = document.createElement("li");
    li.className = "log-item";
    li.innerHTML = `
      <div>
        <strong>${entry.date}</strong> — ${entry.hours} hrs | Focus: ${entry.focus}/5
        ${entry.note ? `<div class="log-meta">${entry.note}</div>` : ""}
      </div>
      <button type="button" class="secondary" data-index="${idx}">Delete</button>
    `;
    logList.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const logs = getLogs();
  logs.push({
    date: dateInput.value,
    hours: Number(hoursInput.value),
    focus: Number(focusInput.value),
    note: noteInput.value.trim(),
  });
  saveLogs(logs);
  form.reset();
  dateInput.valueAsDate = new Date();
  renderLogs();
});

logList.addEventListener("click", (e) => {
  if (e.target.matches("button[data-index]")) {
    const sorted = getLogs().sort((a, b) => b.date.localeCompare(a.date));
    const target = sorted[Number(e.target.dataset.index)];
    const remaining = getLogs().filter((item) => item !== target);
    saveLogs(remaining);
    renderLogs();
  }
});

clearBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderLogs();
});

renderLogs();