const fs = require('fs');
const path = require('path');
const { processWorkoutData } = require('../workoutReader');

const testFilePath = path.join(__dirname, 'test-workouts.csv');

beforeAll(() => {
    // Create a fake CSV file
    const csvData = `date,type,duration
    2026-01-01,Run,30
    2026-01-02,Bike,45
    2026-01-03,Swim,15`;

    fs.writeFileSync(testFilePath, csvData);
});

afterAll(() => {
    // Delete the fake file after test
    fs.unlinkSync(testFilePath);
});

test('processWorkoutData correctly totals workouts and minutes', async () => {
    const result = await processWorkoutData(testFilePath);

    expect(result.totalWorkouts).toBe(3);
    expect(result.totalMinutes).toBe(90); // 30 + 45 + 15
});

test('processWorkoutData handles missing CSV file gracefully', async () => {
    const result = await processWorkoutData('bad/path/workouts.csv');

    expect(result).toBeNull();   // your function returns null on error
});

test('processWorkoutData ignores invalid duration values', async () => {
    const fs = require('fs');
    const path = require('path');
    const badFile = path.join(__dirname, 'bad-workouts.csv');

    const csvData = `date,type,duration
    2026-01-01,Run,30
    2026-01-02,Bike,notanumber
    2026-01-03,Swim,15`;

    fs.writeFileSync(badFile, csvData);

    const result = await processWorkoutData(badFile);

    expect(result.totalWorkouts).toBe(3);
    expect(result.totalMinutes).toBe(45); // 30 + 15 only

    fs.unlinkSync(badFile);
});