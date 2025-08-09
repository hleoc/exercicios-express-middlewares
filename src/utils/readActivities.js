const fs = require('fs').promises;
const path = require('path');

const ACTIVITIES_DATA_PATH = '../../data/activities.json';

async function readActivities() {
    const data = await fs.readFile(path.resolve(__dirname, ACTIVITIES_DATA_PATH));
    const activities = JSON.parse(data);
    return activities;
};

module.exports = readActivities;
