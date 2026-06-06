console.log("Dashboard JS Loaded");
document.addEventListener("DOMContentLoaded", function(){

    const stats =
    JSON.parse(
    localStorage.getItem(
        `smartAI_stats_${localStorage.getItem("userEmail") || "guest"}`
        )
    );

console.log("Stats:", stats);

    document.getElementById("notesSummarized").innerText =
    stats.notesSummarized || 0;

    document.getElementById("questionsGenerated").innerText =
    stats.questionsGenerated || 0;

    document.getElementById("studyHours").innerText =
    (stats.studyHours || 0) + " Hours";

    document.getElementById("weeklyGoal").innerText =
    (stats.weeklyGoal || 0) + "%";

    document.getElementById("studyStreak").innerText =
    (stats.studyStreak || 0) + " Days";

    document.getElementById("productivityScore").innerText =
    (stats.productivityScore || 0) + "%";
});