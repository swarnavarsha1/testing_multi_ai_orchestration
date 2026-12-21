function isValidDateString(value) {
  if (typeof value !== "string") {
    return false;
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function normalizeCompletedDates(dates) {
  if (!Array.isArray(dates)) {
    return [];
  }

  const unique = new Set();
  for (const date of dates) {
    if (isValidDateString(date)) {
      unique.add(date);
    }
  }

  return [...unique].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

function dayNumber(dateString) {
  const [yearText, monthText, dayText] = dateString.split("-");
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

function computeStreakDays(dates) {
  const sortedDates = normalizeCompletedDates(dates);
  if (sortedDates.length === 0) {
    return 0;
  }

  const today = localDateString();
  if (!isValidDateString(today)) {
    return 0;
  }

  const latestDay = dayNumber(sortedDates[sortedDates.length - 1]);
  const todayDay = dayNumber(today);
  const gap = todayDay - latestDay;
  if (gap < 0 || gap > 1) {
    return 0;
  }

  let streak = 1;
  for (let index = sortedDates.length - 1; index > 0; index -= 1) {
    const currentDay = dayNumber(sortedDates[index]);
    const previousDay = dayNumber(sortedDates[index - 1]);
    if (currentDay - previousDay === 1) {
      streak += 1;
      continue;
    }
    break;
  }
  return streak;
}

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

module.exports = {
  isValidDateString,
  normalizeCompletedDates,
  computeStreakDays,
  localDateString
};
