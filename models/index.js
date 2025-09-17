const Role = require("./role");
const Account = require("./account");
const AccountMember = require("./account-member");
const Destination = require("./destination");
const Log = require("./logs");
const User = require('./user')

const models = {
  Role,
  Account,
  AccountMember,
  Destination,
  Log,
  User,
};

Object.values(models).forEach(model => {
  if (typeof model.associate === "function") {
    model.associate(models);
  }
});

module.exports = models;
