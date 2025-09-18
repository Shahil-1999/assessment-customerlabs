// routes/index.js
const express = require('express');
const {incomingDataController } = require('../controller');
const rateLimiterPerAccount = require('../middleware/rate-limiter');
const router = express.Router();
/* INCOMING DATA */
router.post('/server/incoming_data', rateLimiterPerAccount, incomingDataController.receiveData);

module.exports = router;
