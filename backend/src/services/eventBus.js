const { EventEmitter } = require('events');

// Single shared event bus for the entire backend process
const eventBus = new EventEmitter();
eventBus.setMaxListeners(50);

module.exports = eventBus;
