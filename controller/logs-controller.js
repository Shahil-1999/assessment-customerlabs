// controllers/log.controller.js
const { Log } = require("../models/index");

const getLogs = async (req, res) => {
  try {
    const logs = await Log.findAll({ where: req.query });
    res.json({ success: true, logs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getLog = async (req, res) => {
  try {
    const log = await Log.findByPk(req.params.id);
    res.json({ success: true, log });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getLogs, getLog };
