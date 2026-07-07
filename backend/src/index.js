require('dotenv').config();

const http = require('http');
const app = require('./app');
const { initSocket } = require('./socket');
const { startLogWatcher } = require('./watchers/logWatcher');
const { startSystemMonitor } = require('./services/systemMonitor');
const config = require('./config/configStore');
const logger = require('./utils/logger');

const PORT = config.get('port') || 3001;
const server = http.createServer(app);

initSocket(server);
startLogWatcher();
startSystemMonitor();

server.listen(PORT, () => {
  logger.info(`SPT Dashboard backend running on http://localhost:${PORT}`);

  const logPath = config.get('sptLogPath');
  if (!logPath) {
    logger.warn('SPT_LOG_PATH not configured. Run "npm run setup" or set it via the dashboard settings.');
  } else {
    logger.info(`Watching log file: ${logPath}`);
  }
});

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled rejection:', err.message);
});

process.on('SIGTERM', () => {
  logger.info('Shutting down gracefully...');
  server.close(() => process.exit(0));
});
