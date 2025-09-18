// controllers/account.controller.js
const { Account } = require("../models/index");
const crypto = require('crypto');
const createAccount = async (req, res) => {
  try {
    // Auto-generate required fields
    const now = new Date();
    const account_id = Math.floor(Math.random() * 1000000000); // simple random int, replace with better logic if needed
    const app_secret_token = crypto.randomBytes(32).toString('hex');
    const payload = {
      ...req.body,
      account_id,
      app_secret_token,
      created_at: now,
      updated_at: now
    };
    const account = await Account.create(payload);
    res.status(201).json({ success: true, account });
  } catch (error) {
    console.error('AccountController createAccount error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.findAll();
    res.json({ success: true, accounts });
  } catch (error) {
  console.error('AccountController getAccounts error:', error);
  res.status(500).json({ success: false, message: error.message });
  }
};

const getAccount = async (req, res) => {
  try {
    const account = await Account.findOne({ where: { account_id: req.params.id } });
    res.json({ success: true, account });
  } catch (error) {
    console.error('AccountController getAccount error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateAccount = async (req, res) => {
  try {
    const payload = {
      ...req.body,
      updated_at: new Date()
    };
    const [affectedRows] = await Account.update(payload, { where: { account_id: req.params.id } });
    if (affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Account not found or no changes made' });
    }
    res.json({ success: true, message: 'Account updated successfully' });
  } catch (error) {
    console.error('AccountController updateAccount error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteAccount = async (req, res) => {
  try {
    await Account.destroy({ where: { account_id: req.params.id } });
    res.json({ success: true, message: 'Account deleted successfully' });
  } catch (error) {
  console.error('AccountController deleteAccount error:', error);
  res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createAccount, getAccounts, getAccount, updateAccount, deleteAccount };
