// controllers/destination.controller.js
const { Destination } = require("../models/index");

const createDestination = async (req, res) => {
  try {
    const now = new Date();
    let headers = req.body.headers;
    if (typeof headers === 'object') {
      headers = JSON.stringify(headers);
    }
    const payload = {
      ...req.body,
      headers,
      created_at: now,
      updated_at: now
    };
    const dest = await Destination.create(payload);
    res.status(201).json({ success: true, destination: dest });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getDestinations = async (req, res) => {
  try {
    const dests = await Destination.findAll({ where: req.query });
    res.json({ success: true, destinations: dests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getDestination = async (req, res) => {
  try {
    const dest = await Destination.findByPk(req.params.id);
    res.json({ success: true, destination: dest });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateDestination = async (req, res) => {
  try {
    let headers = req.body.headers;
    if (typeof headers === 'object') {
      headers = JSON.stringify(headers);
    }
    const payload = {
      ...req.body,
      headers,
      updated_at: new Date()
    };
    await Destination.update(payload, { where: { id: req.params.id } });
    res.json({ success: true, message: 'Destination updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteDestination = async (req, res) => {
  try {
    await Destination.destroy({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Destination deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createDestination,
  getDestinations,
  getDestination,
  updateDestination,
  deleteDestination,
};
