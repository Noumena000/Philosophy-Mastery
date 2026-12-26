// SPDX-License-Identifier: CC-BY-4.0 AND MIT | (c) 2026 Benjamin Moss | instructional text: CC BY 4.0; program logic: MIT. See LICENSING.md
(() => {
  "use strict";
  const day = 86_400_000;
  const intervals = [1, 3, 7, 14, 30];
  const recordFields = ["done", "notes", "answers", "bookmarks", "cards", "map", "readingNotes",
    "confidence", "attempts", "questionBookmarks", "readingPositions"];
  const preferences = ["theme", "readingSize", "readingFont", "lastChapter", "showScores", "readerMode"];
  const isRecord = value => Boolean(value && typeof value === "object" && !Array.isArray(value));

  function merge(current, incoming) {
    const result = { ...current, ...incoming };
    for (const field of recordFields) {
      result[field] = { ...current[field], ...(isRecord(incoming[field]) ? incoming[field] : {}) };
    }
    for (const [id, previous] of Object.entries(current.attempts || {})) {
      const imported = result.attempts[id];
      if (!Array.isArray(previous) || !Array.isArray(imported)) continue;
      const byTime = new Map([...previous, ...imported].map(a => [JSON.stringify(a), a]));
      result.attempts[id] = [...byTime.values()].sort((a, b) => a.at - b.at);
    }
    return result;
  }

  function changes(previous, current) {
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    const delta = {};
    for (const [field, value] of Object.entries(current)) {
      if (same(previous[field], value)) continue;
      delta[field] = recordFields.includes(field) ? Object.fromEntries(Object.entries(value)
        .filter(([id, record]) => !same(previous[field]?.[id], record))) : value;
    }
    return delta;
  }

  function restore(current, backup) {
    if (!isRecord(backup) || backup.format !== "philosophy-mastery" || backup.version !== 1 ||
        !isRecord(backup.state)) throw new Error("Choose a Philosophy Mastery backup file.");
    const data = backup.state;
    if (recordFields.some(field => field in data && !isRecord(data[field])) ||
        Object.values(data.attempts || {}).some(items => !Array.isArray(items) ||
          items.some(a => !isRecord(a) || !Number.isFinite(a.at) ||
            !Number.isInteger(a.choice) || a.choice < 0 || a.choice > 4 ||
            typeof a.correct !== "boolean" || ![0, 1, 2, 3].includes(a.confidence)))) {
      throw new Error("The backup contains invalid progress records.");
    }
    const merged = merge(current, data);
    // Restore only recognized fields and retain unknown local fields for future versions.
    return { ...current, ...Object.fromEntries([...recordFields, ...preferences]
      .filter(field => field in merged).map(field => [field, merged[field]])) };
  }

  function schedule(attempts) {
    let due = 0;
    let streak = 0;
    let retained = false;
    for (const attempt of attempts) {
      if (!attempt.correct) {
        streak = 0;
        due = attempt.at;
        retained = false;
      } else if (!streak || attempt.at >= due) {
        if (streak) retained = true;
        due = attempt.at + intervals[Math.min(streak, intervals.length - 1)] * day;
        streak++;
      }
    }
    return { due, retained };
  }

  function evidence(chapter, state) {
    const attempts = chapter.checks.map(q => state.attempts[q.id] || []);
    return {
      firstCorrect: attempts.filter(a => a[0]?.correct).length,
      retried: attempts.filter(a => a.length > 1).length,
      retryCorrect: attempts.filter(a => a.length > 1 && a.at(-1).correct).length,
      exposed: Boolean(state.done[chapter.id]),
      answered: attempts.filter(a => a.length).length,
      latestCorrect: attempts.filter(a => a.at(-1)?.correct).length,
      applied: chapter.checks.filter((q, i) => q.difficulty === "advanced" && attempts[i].at(-1)?.correct).length,
      retained: attempts.filter(a => schedule(a).retained).length
    };
  }

  window.PHILOSOPHY_STUDY = { merge, changes, restore, schedule, evidence };
})();
