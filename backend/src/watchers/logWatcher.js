const fs = require('fs');
const readline = require('readline');
const chokidar = require('chokidar');
const eventBus = require('../services/eventBus');
const sptParser = require('../parsers/sptParser');
const { addConsoleLine } = require('../services/historyStore');
const config = require('../config/configStore');
const logger = require('../utils/logger');

let filePosition = 0;
let watcher = null;

function readNewLines(filePath) {
  if (!fs.existsSync(filePath)) return;

  let stats;
  try {
    stats = fs.statSync(filePath);
  } catch {
    return;
  }

  // Detect log rotation (file shrank)
  if (stats.size < filePosition) {
    logger.info('Log file rotated — resetting read position');
    filePosition = 0;
  }

  if (stats.size <= filePosition) return;

  const stream = fs.createReadStream(filePath, {
    start: filePosition,
    end: stats.size - 1,
    encoding: 'utf8'
  });
  filePosition = stats.size;

  const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });

  rl.on('line', (line) => {
    if (!line.trim()) return;
    addConsoleLine(line);
    eventBus.emit('raw_line', line);

    const event = sptParser.parse(line);
    if (event) eventBus.emit('event', event);
  });
}

function startLogWatcher() {
  const logPath = config.get('sptLogPath');
  if (!logPath) {
    logger.warn('No SPT log path configured — log watcher inactive');
    return;
  }

  logger.info(`Starting log watcher: ${logPath}`);

  // Seek to end of any existing content so only new lines are read
  if (fs.existsSync(logPath)) {
    try {
      filePosition = fs.statSync(logPath).size;
      logger.info(`Starting at file position ${filePosition}`);
    } catch {
      filePosition = 0;
    }
  }

  watcher = chokidar.watch(logPath, {
    persistent: true,
    ignoreInitial: true,
    awaitWriteFinish: { stabilityThreshold: 80, pollInterval: 80 }
  });

  watcher.on('change', () => readNewLines(logPath));
  watcher.on('add', () => {
    filePosition = 0;
    readNewLines(logPath);
  });
  watcher.on('error', (err) => logger.error('Log watcher error:', err.message));
}

function stopLogWatcher() {
  if (watcher) {
    watcher.close();
    watcher = null;
    logger.info('Log watcher stopped');
  }
}

function updateLogPath(newPath) {
  stopLogWatcher();
  config.set('sptLogPath', newPath);
  filePosition = 0;
  startLogWatcher();
}

module.exports = { startLogWatcher, stopLogWatcher, updateLogPath };
