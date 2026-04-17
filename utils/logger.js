const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '../logs');

// Create logs directory if it doesn't exist
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

const logger = {
  log: (message) => {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${message}\n`;
    console.log(logMessage);
    fs.appendFileSync(
      path.join(logsDir, 'app.log'),
      logMessage
    );
  },

  error: (message, error) => {
    const timestamp = new Date().toISOString();
    const errorMessage = `[${timestamp}] ERROR: ${message}\n${error?.stack || error}\n`;
    console.error(errorMessage);
    fs.appendFileSync(
      path.join(logsDir, 'error.log'),
      errorMessage
    );
  },

  info: (message) => {
    const timestamp = new Date().toISOString();
    const infoMessage = `[${timestamp}] INFO: ${message}\n`;
    console.info(infoMessage);
    fs.appendFileSync(
      path.join(logsDir, 'info.log'),
      infoMessage
    );
  },
};

module.exports = logger;
