// routes/index.js
const express = require('express');
const {logController} = require('../controller');
const validate = require('../middleware/validation-middleware');

const router = express.Router();
/* LOGS */
router.get('/', validate(null, true), logController.getLogs);
router.get('/:id', validate(null, true), logController.getLog);

module.exports = router;
