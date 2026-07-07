const { Server } = require('socket.io');
const { socketAuth } = require('./auth/authMiddleware');
const eventBus = require('./services/eventBus');
const { addEvent } = require('./services/historyStore');
const config = require('./config/configStore');
const logger = require('./utils/logger');

let io = null;

function initSocket(httpServer) {
  io = new Server(httpServer, {
    cors: {
      origin: config.get('allowedOrigins'),
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  // Require valid JWT on every socket connection
  io.use(socketAuth);

  io.on('connection', (socket) => {
    logger.info(`Dashboard connected: ${socket.user?.username} [${socket.id}]`);

    socket.on('disconnect', (reason) => {
      logger.info(`Dashboard disconnected: ${socket.id} (${reason})`);
    });
  });

  // Broadcast raw console lines to all authenticated clients
  eventBus.on('raw_line', (line) => {
    io.emit('console:line', { ts: new Date().toISOString(), line });
  });

  // Broadcast structured events and persist to history
  eventBus.on('event', (event) => {
    addEvent(event);
    io.emit('event', event);
  });

  // Broadcast system stats
  eventBus.on('system_stats', (stats) => {
    io.emit('system:stats', stats);
  });

  logger.info('Socket.IO initialized');
  return io;
}

function getIO() {
  return io;
}

module.exports = { initSocket, getIO };
