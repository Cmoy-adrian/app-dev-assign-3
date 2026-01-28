const fs = require('fs/promises');

// Async function to read JSON health data
async function readHealthData(path) {
    try {
        const data = await fs.readFile(path, 'utf8');
        const healthData = JSON.parse(data);
        if (process.env.NODE_ENV !== 'test') {
            console.log("Success: Found Health Data.");
        }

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

        if (!healthData || !healthData.metrics) {
            return null;   // ← stop here
        }
        
        const count = healthData.metrics.length;
        if (process.env.NODE_ENV !== 'test') {
            console.log("Number of metric entries:", count);
        }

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


module.exports = {
    readHealthData,
    healthDataCounter
};