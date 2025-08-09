const express = require('express');
const readActivities = require('../utils/readActivities');
const writeActivites = require('../utils/writeActivities');
const validateName = require('../middlewares/validateName');
const validateDescription = require('../middlewares/validateDescription');
const validateCreatedAt = require('../middlewares/validateCreatedAt');
const validateRating = require('../middlewares/validateRating');
const validateDifficult = require('../middlewares/validateDifficult');

const router = express.Router();

router.get('/', async (req, res) => {
    const activities = await readActivities();
    res.status(200).json({ activities: activities });
});

router.post('/', validateDifficult, validateName, validateDescription, validateCreatedAt, validateRating, async (req, res) => {
    const newActivities = req.body;
    const newActivitiesWithId = await writeActivites(newActivities);
    res.status(201).json({ activities: newActivitiesWithId });
});

module.exports = router;