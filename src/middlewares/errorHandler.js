// middleware/errorHandler.js
const { logError } = require('../utils/simpleLogger');

// Custom Error Class
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

// Global Error Handling Middleware
const errorHandler = (error, req, res, next) => {
  // Prepare context info
  const context = {
    url: req?.originalUrl,
    method: req?.method,
    ip: req?.ip,
    statusCode: error.statusCode || 500
  };

  // 🖨️ LOG EVERYTHING
  logError(error, context);

  // 📱 Send response to client
  const statusCode = error.statusCode || 500;
  
  if (process.env.NODE_ENV === 'development') {
    // Development: Show details
    res.status(statusCode).json({
      status: 'error',
      message: error.message,
      stack: error.stack,
      error: error
    });
  } else {
    // Production: Hide details
    res.status(statusCode).json({
      status: 'error',
      message: error.isOperational ? error.message : 'Something went wrong!'
    });
  }
};

// 404 Handler Middleware
const notFound = (req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
};

module.exports = {
  errorHandler,
  notFound,
  AppError
};