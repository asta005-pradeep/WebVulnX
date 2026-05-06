require('dotenv').config();

const express = require('express');
const logger = require('./src/utils/logger');
const { testConnection } = require('./src/config/db');

// Route imports
const authRoutes = require('./src/routes/auth.routes');
const scanRoutes = require('./src/routes/scan.routes');
const reportRoutes = require('./src/routes/report.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// ---- Global Middleware ----
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public')); // Serve frontend files

// Request logger
app.use((req, res, next) => {
  logger.debug(`${req.method} ${req.url}`);
  next();
});

// ---- Routes ----
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/scan', scanRoutes);
app.get('/api/scans', require('./src/controllers/scan.controller').getAllScans);
app.use('/api/report', reportRoutes);

// ---- 404 Handler ----
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ---- Global Error Handler ----
app.use((err, req, res, next) => {
  logger.error(err.message, { stack: err.stack });
  res.status(err.status || 500).json({ error: 'Internal server error' });
});

// ---- Start Server ----
async function start() {
  await testConnection();
  app.listen(PORT, () => {
    logger.info(`WebVulnX server running on port ${PORT}`);
  });
}

start().catch((err) => {
  logger.error(`Failed to start server: ${err.message}`);
  process.exit(1);
});
