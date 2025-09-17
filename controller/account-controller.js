// controllers/account.controller.js
const { Account } = require("../models/index");
const createAccount = async (req, res) => {
  try {
    const account = await Account.create(req.body);
    res.status(201).json({ success: true, account });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.findAll();
    res.json({ success: true, accounts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAccount = async (req, res) => {
  try {
    const account = await Account.findByPk(req.params.id);
    res.json({ success: true, account });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateAccount = async (req, res) => {
  try {
    await Account.update(req.body, { where: { account_id: req.params.id } });
    res.json({ success: true, message: 'Account updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteAccount = async (req, res) => {
  try {
    await Account.destroy({ where: { account_id: req.params.id } });
    res.json({ success: true, message: 'Account deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createAccount, getAccounts, getAccount, updateAccount, deleteAccount };
