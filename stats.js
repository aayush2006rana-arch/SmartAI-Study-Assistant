function getUserStatsKey(){

    const userEmail =
    localStorage.getItem("userEmail") || "guest";

    return `smartAI_stats_${userEmail}`;
}

function getStats(){

    return JSON.parse(
        localStorage.getItem(getUserStatsKey())
    ) || {
        notesSummarized: 0,
        questionsGenerated: 0,
        studySeconds: 0,
        weeklyGoal: 0,
        studyStreak: 0,
        productivityScore: 0
    };
}

function saveStats(stats){

    localStorage.setItem(
        getUserStatsKey(),
        JSON.stringify(stats)
    );
}

function increaseNotesSummarized(){

    const stats = getStats();

    stats.notesSummarized += 1;

    stats.productivityScore =
    Math.min(100, stats.productivityScore + 10);

    stats.weeklyGoal =
    Math.min(100, stats.weeklyGoal + 10);

    saveStats(stats);
}

function increaseQuestionsGenerated(){

    const stats = getStats();

    stats.questionsGenerated += 1;

    stats.productivityScore =
    Math.min(100, stats.productivityScore + 10);

    stats.weeklyGoal =
    Math.min(100, stats.weeklyGoal + 10);

    saveStats(stats);
}