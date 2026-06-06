const userEmail =
localStorage.getItem("userEmail") || "guest";

const statsKey =
`smartAI_stats_${userEmail}`;

const stats =
JSON.parse(
localStorage.getItem(statsKey)
) || {
    notesSummarized: 0,
    questionsGenerated: 0,
    studyHours: 0,
    weeklyGoal: 0
};

document.getElementById(
"studyHoursValue"
).innerText =
stats.studyHours + "%";

document.getElementById(
"studyHoursBar"
).style.width =
stats.studyHours + "%";

document.getElementById(
"tasksValue"
).innerText =
stats.notesSummarized;

document.getElementById(
"tasksBar"
).style.width =
Math.min(
100,
stats.notesSummarized * 10
) + "%";

document.getElementById(
"goalValue"
).innerText =
stats.weeklyGoal + "%";

document.getElementById(
"goalBar"
).style.width =
stats.weeklyGoal + "%";