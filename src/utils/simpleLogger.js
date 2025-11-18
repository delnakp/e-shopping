// utils/simpleLogger.js
const fs = require('fs');
const path = require('path');

const logError = (error, context = {}) => {
  const timestamp = new Date().toISOString();
  
  // Create log entry
  const logEntry = {
    timestamp,
    message: error.message,
    type: error.name || 'UnknownError',
    stack: error.stack,
    ...context
  };

  // 🖨️ PRINT TO CONSOLE (Always)
  console.log('❌ ERROR:', error.message);
  console.log('📅 When:', timestamp);
  console.log('🔧 Type:', error.name || 'UnknownError');
  if (context.url) console.log('🌐 URL:', context.url);
  if (context.method) console.log('📤 Method:', context.method);
  console.log('📍 Stack:', error.stack);
  console.log('─'.repeat(50));

  // 💾 SAVE TO FILE (Always)
  const logDir = path.join(__dirname, '../logs');
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }
  
  fs.appendFileSync(
    path.join(logDir, 'errors.log'), 
    JSON.stringify(logEntry) + '\n'
  );
};

module.exports = { logError };