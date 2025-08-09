const fs = require('fs').promises;
const path = require('path');
const readActivities = require('./readActivities');

const ACTIVITIES_DATA_PATH = '../../data/activities.json';

async function writeActivites(newActivities) {
    const oldActivities = await readActivities();
    const newActivitiesWithId = { id: Date.now(), ...newActivities }; 
    const allActivities = JSON.stringify([
        ...oldActivities,
        newActivitiesWithId,
    ]);
    await fs.writeFile(path.resolve(__dirname, ACTIVITIES_DATA_PATH), allActivities);
    return newActivitiesWithId
};

module.exports = writeActivites;