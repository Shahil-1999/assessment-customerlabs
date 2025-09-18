// routes/index.js
const express = require('express');
const {accountController} = require('../controller');
const validate = require('../middleware/validation-middleware');
const { accountSchema } = require('../validation/account-validation');
const router = express.Router();

/* ACCOUNTS */
router.post('/', validate(accountSchema, true), accountController.createAccount);
router.get('/', validate(null, true), accountController.getAccounts);
router.get('/:id', validate(null, true), accountController.getAccount);
router.put('/:id', validate(accountSchema, true), accountController.updateAccount);
router.delete('/:id', validate(null, true), accountController.deleteAccount);

module.exports = router;
