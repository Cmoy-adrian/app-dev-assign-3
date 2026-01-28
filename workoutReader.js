const fs = require('fs');
const fsp = require('fs/promises');
const csv = require('csv-parser');

// Async function to read CSV workout data
async function readWorkoutData(path) {
    await fsp.access(path); // Throws a REAL ENOENT if file doesn't exist

    return new Promise((resolve, reject) => {
        const results = [];

        fs.createReadStream(path)
            .pipe(csv())
            .on('data', row => {results.push(row);})
            .on('end', () => {resolve(results);})
            .on('error', (error) => {reject(error);});
    });
}

// Async function to process 
async function processWorkoutData(path) {
    try {
        const workoutData = await readWorkoutData(path);

        if (!workoutData) {
            return null;  // stop immediately if file read failed
        }

        let totalWorkouts = workoutData.length;
        let totalMinutes = 0;

        for (let i = 0; i < workoutData.length; i++) {
            const workout = workoutData[i];
            const minutes = parseFloat(workout.duration);

            if (!isNaN(minutes) && minutes > 0) {
                totalMinutes += minutes;
            }
        };

        if (process.env.NODE_ENV !== 'test') {
            console.log('Number of workouts:', totalWorkouts);
            console.log('Total time spent working out:', totalMinutes);
        }

        return{totalWorkouts, totalMinutes};

    } catch (error) {
    	if (error.code === 'ENOENT') { 
            console.log('CSV file not found check the file path'); 
        } else { 
            console.log('Error processing CSV file:', error.message); 
        } 
        return null;
    }
}


module.exports = {
    readWorkoutData,
    processWorkoutData
};