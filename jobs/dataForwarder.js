// jobs/dataForwarder.job.js
const Queue = require('bull');
const axios = require('axios');
const Log = require('../models/log.model');

// Initialize Bull queue
const dataQueue = new Queue('data-forwarder', {
  redis: { host: process.env.REDIS_HOST || 'localhost', port: process.env.REDIS_PORT || 6379 },
});

// Process jobs from the queue
dataQueue.process(async (job) => {
  const { destinationUrl, payload, headers, logId } = job.data;

  try {
    // Send the payload to the destination URL
    await axios.post(destinationUrl, payload, { headers });

    // Update log as successful
    await Log.update(
      { status: 'success', processed_timestamp: new Date() },
      { where: { id: logId } }
    );
  } catch (error) {
    // Update log as failed
    await Log.update(
      { status: 'failed', processed_timestamp: new Date() },
      { where: { id: logId } }
    );
  }
});

module.exports = dataQueue;
