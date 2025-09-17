const express = require('express');
require('dotenv').config();
const sequelize = require('./connection/db-connection');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Mount routes
app.use('/api', routes); // All routes will be prefixed with /api

// Global error handler (optional, good practice)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

// Start server only if DB connects
(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully");

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Unable to connect to DB:", error.message);
    process.exit(1);
  }
})();
