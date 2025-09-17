// controllers/index.js
const authController = require('./auth-controller.js');
const accountController = require('./account-controller.js');
const destinationController = require('./destination-controller.js');
const accountMemberController = require('./account-member-controller');
const logController = require('./logs-controller');
const incomingDataController = require('./incoming-data-controller');

module.exports = {
  authController,
  accountController,
  destinationController,
  accountMemberController,
  logController,
  incomingDataController,
};
