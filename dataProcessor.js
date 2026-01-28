require('dotenv').config();
console.log(process.env.USER_NAME);
console.log(process.env.WEEKLY_GOAL);

const { readWorkoutData, processWorkoutData } = require('./workoutReader');
const { readHealthData, healthDataCounter } = require('./healthReader');

// Async function to run entire "fitness app"
async function runDataProcessor() {
    try {
        const workoutSummary = await processWorkoutData('./data/workouts.csv');
        const healthCount = await healthDataCounter('./data/health-metrics.json');

        const userName = process.env.USER_NAME;
        const weeklyGoal = parseFloat(process.env.WEEKLY_GOAL);

        console.log(`\nHello, ${userName}! Here is your weekly summary:\n`);

        console.log(`You completed ${workoutSummary.totalWorkouts} workouts.`);
        console.log(`You spent ${workoutSummary.totalMinutes} minutes working out.`);
        console.log(`You have ${healthCount} health metric entries recorded.`);

        // Goal check
        if (workoutSummary.totalMinutes >= weeklyGoal) {
            console.log(`Great job! You met your weekly goal of ${weeklyGoal} minutes!`);
        } else {
            console.log(`Keep going! You are ${weeklyGoal - workoutSummary.totalMinutes} minutes away from your weekly goal.`);
        }

    } catch (error) {
        console.log("Error running data processor:", error.message);
    }
}

// Running code
runDataProcessor()