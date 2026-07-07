const si = require('systeminformation');
const os = require('os');
const eventBus = require('./eventBus');
const config = require('../config/configStore');

const serverStartTime = Date.now();
let interval = null;

let stats = {
  uptime: 0,
  cpu: 0,
  memory: { used: 0, total: 0, percent: 0 },
  platform: os.platform(),
  hostname: os.hostname(),
  serverStartTime
};

async function collect() {
  try {
    const [cpuLoad, mem] = await Promise.all([
      si.currentLoad(),
      si.mem()
    ]);

    stats = {
      ...stats,
      uptime: Math.floor((Date.now() - serverStartTime) / 1000),
      cpu: Math.round(cpuLoad.currentLoad),
      memory: {
        used: mem.used,
        total: mem.total,
        percent: Math.round((mem.used / mem.total) * 100)
      }
    };

    eventBus.emit('system_stats', stats);
  } catch {
    // Silently continue — stats are optional
  }
}

function startSystemMonitor() {
  const ms = config.get('systemMonitorInterval') || 5000;
  collect(); // Immediate first sample
  interval = setInterval(collect, ms);
}

function stopSystemMonitor() {
  if (interval) clearInterval(interval);
}

function getStats() {
  return { ...stats };
}

module.exports = { startSystemMonitor, stopSystemMonitor, getStats };
