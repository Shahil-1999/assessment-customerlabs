// controllers/incomingData.controller.js
const { Account, Log } = require("../models/index");
const dataQueue = require('../jobs/dataForwarder');

const receiveData = async (req, res) => {
  try {
    const token = req.headers['cl-x-token'];
    const eventId = req.headers['cl-x-event-id'];

    if (!token || !eventId) {
      return res.status(400).json({ success: false, message: 'Missing headers' });
    }

    const account = await Account.findOne({ where: { app_secret_token: token } });
    if (!account) {
      return res.status(401).json({ success: false, message: 'Invalid token' });
    }

    const log = await Log.create({
      event_id: eventId,
      account_id: account.account_id,
      received_timestamp: new Date(),
      status: 'pending',
      received_data: JSON.stringify(req.body),
    });

    dataQueue.add({
      destinationUrl: 'https://example.com/webhook',
      payload: req.body,
      headers: { 'Content-Type': 'application/json' },
      logId: log.id,
    });

    res.json({ success: true, message: 'Data Received' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { receiveData };
