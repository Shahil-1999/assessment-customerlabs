// routes/index.js
const express = require('express');
const {destinationController} = require('../controller');
const validate = require('../middleware/validation-middleware');
const { destinationSchema } = require('../validation/destination-validation');

const router = express.Router();

/* DESTINATIONS */
router.post('/', validate(destinationSchema, true), destinationController.createDestination);
router.get('/', validate(null, true), destinationController.getDestinations);
router.get('/:id', validate(null, true), destinationController.getDestination);
router.get('/account/:account_id', validate(null, true), destinationController.getDestinationsByAccount);
router.put('/:id', validate(destinationSchema, true), destinationController.updateDestination);
router.delete('/:id', validate(null, true), destinationController.deleteDestination);

module.exports = router;
