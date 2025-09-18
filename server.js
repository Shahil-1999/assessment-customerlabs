const express = require('express');
require('dotenv').config();
const sequelize = require('./connection/db-connection');

// Import route modules
const accountMemberRoutes = require('./routes/account-members-routes');
const accountRoutes = require('./routes/account-routes');
const authRoutes = require('./routes/auth-routes');
const destinationRoutes = require('./routes/destination-routes');
const incomingDataRoutes = require('./routes/incoming-data-routes');
const logsRoutes = require('./routes/logs-routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Mount routes with /api prefix
app.use('/api/account-members', accountMemberRoutes);
app.use('/api/accounts', accountRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/destinations', destinationRoutes);
app.use('/api/incoming-data', incomingDataRoutes);
app.use('/api/logs', logsRoutes);

// Fallback for unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

// Only start the server if this file is run directly
if (require.main === module) {
  (async () => {
    try {
      await sequelize.authenticate();
      console.log('Database connected successfully');

      app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
      });
    } catch (error) {
      console.error('Unable to connect to DB:', error.message);
      process.exit(1);
    }
  })();
}

module.exports = app;
