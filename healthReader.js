const fs = require('fs/promises');

// Async function to read JSON health data
async function readHealthData(path) {
    try {
        const data = await fs.readFile(path, 'utf8');
        const healthData = JSON.parse(data);
        console.log("Success: Found health data.");

        return healthData;

    } catch(error) {
    	if (error.code === 'ENOENT') { 
            console.log('File not found - check the file path');
        } else if (error.name === 'SyntaxError') { 
            console.log('Invalid JSON - check the file format'); 
        } else { 
            console.log('Unknown error:', error.message); 
        } 
        return null;
    };
}

// Async function that counts the amount of entries in health data
async function healthDataCounter(path) {
    try {
        const healthData = await readHealthData(path);
        const count = healthData.metrics.length;
        console.log("Number of metric entries:", count);

        return count;


    } catch(error) {
    	if (error.code === 'ENOENT') { 
            console.log('File not found - check the file path');
        } else if (error.name === 'SyntaxError') { 
            console.log('Invalid JSON - check the file format'); 
        } else { 
            console.log('Unknown error:', error.message); 
        } 
        return null;
    };
}


// Testing area

healthDataCounter('./data/health-metrics.json');

module.exports = {
    readHealthData,
    healthDataCounter
};