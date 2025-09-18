const express = require('express');
require('dotenv').config();
const sequelize = require('./connection/db-connection');



const app = express();
const PORT = process.env.PORT || 3000;

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Import route index
const routes = require("./routes");
app.use("/api", routes);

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
