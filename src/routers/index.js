const express = require('express');
const activitiesRouter = require('./activities.router');

const router = express.Router();

router.use('/activities', activitiesRouter);


module.exports = router;