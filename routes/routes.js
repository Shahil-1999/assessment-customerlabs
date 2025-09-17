// routes/index.js
const express = require('express');
const { authController, accountController, destinationController, accountMemberController, logController, incomingDataController } = require('../controller');
const validate = require('../middlewares/validate');
const { signupSchema, loginSchema } = require('../validation/auth-validation');
const { accountSchema } = require('../validations/account-validation');
const { destinationSchema } = require('../validation/destination-validation');
const { memberSchema } = require('../validation/member-validation');

const router = express.Router();

/* AUTH */
router.post('/auth/signup', validate(signupSchema), authController.signup);
router.post('/auth/login', validate(loginSchema), authController.login);
router.post('/auth/logout', authController.logout);

/* ACCOUNTS */
router.post('/accounts', validate(accountSchema), accountController.createAccount);
router.get('/accounts', accountController.getAccounts);
router.get('/accounts/:id', accountController.getAccount);
router.put('/accounts/:id', validate(accountSchema), accountController.updateAccount);
router.delete('/accounts/:id', accountController.deleteAccount);

/* DESTINATIONS */
router.post('/destinations', validate(destinationSchema), destinationController.createDestination);
router.get('/destinations', destinationController.getDestinations);
router.get('/destinations/:id', destinationController.getDestination);
router.put('/destinations/:id', validate(destinationSchema), destinationController.updateDestination);
router.delete('/destinations/:id', destinationController.deleteDestination);

/* ACCOUNT MEMBERS */
router.post('/members', validate(memberSchema), accountMemberController.addMember);
router.get('/members', accountMemberController.getMembers);
router.delete('/members/:id', accountMemberController.removeMember);

/* LOGS */
router.get('/logs', logController.getLogs);
router.get('/logs/:id', logController.getLog);

/* INCOMING DATA */
router.post('/server/incoming_data', incomingDataController.receiveData);

module.exports = router;
