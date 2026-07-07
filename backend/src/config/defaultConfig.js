module.exports = {
  port: 3001,
  sptLogPath: '',
  historyLimit: 500,
  systemMonitorInterval: 5000,
  allowedOrigins: ['http://localhost:5173', 'http://localhost:4173'],
  auth: {
    tokenExpiry: '24h'
  }
};
