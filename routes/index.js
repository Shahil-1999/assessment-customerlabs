// routes/index.js
const express = require('express');
const router = express.Router();

// Import route modules
const accountMemberRoutes = require('./account-members-routes');
const accountRoutes = require('./account-routes');
const authRoutes = require('./auth-routes');
const destinationRoutes = require('./destination-routes');
const incomingDataRoutes = require('./incoming-data-routes');
const logsRoutes = require('./logs-routes');

// Mount routes
router.use('/account-members', accountMemberRoutes);
router.use('/accounts', accountRoutes);
router.use('/auth', authRoutes);
router.use('/destinations', destinationRoutes);
router.use('/incoming-data', incomingDataRoutes);
router.use('/logs', logsRoutes);

module.exports = router;