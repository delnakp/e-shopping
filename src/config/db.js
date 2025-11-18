const { configDotenv } = require('dotenv');
const mongoose = require('mongoose');
const { AppError } = require('../middlewares/errorHandler');
configDotenv();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
   // console.error(`Error: ${error.message}`);
     throw new AppError(`Database connection failed: ${error.message}`, 
      500);
    process.exit(1);
  }
};

module.exports = connectDB;