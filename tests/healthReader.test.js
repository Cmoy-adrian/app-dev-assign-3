const fs = require('fs');
const path = require('path');
const { healthDataCounter } = require('../healthReader');

const testFilePath = path.join(__dirname, 'test-health.json');

beforeAll(() => {
    // Create fake JSON file
    const jsonData = {
        metrics: [
            { heartRate: 70 },
            { heartRate: 72 },
            { heartRate: 68 }
        ]
    };

    fs.writeFileSync(testFilePath, JSON.stringify(jsonData));
});

afterAll(() => {
    // Clean up
    fs.unlinkSync(testFilePath);
});

test('healthDataCounter correctly counts metric entries', async () => {
    const count = await healthDataCounter(testFilePath);

    expect(count).toBe(3);
});

test('healthDataCounter handles missing JSON file gracefully', async () => {
    const count = await healthDataCounter('bad/path/health.json');

    expect(count).toBeNull();  // or whatever you return on error
});

test('healthDataCounter handles malformed JSON', async () => {
    const fs = require('fs');
    const path = require('path');
    const badFile = path.join(__dirname, 'bad-health.json');

    fs.writeFileSync(badFile, "{ this is not valid json ");

    const count = await healthDataCounter(badFile);

    expect(count).toBeNull();

    fs.unlinkSync(badFile);
});