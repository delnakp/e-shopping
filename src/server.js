const express = require('express');
const connectDB = require('./config/db');
const { configDotenv } = require('dotenv');
const { errorHandler, notFound } = require('./middlewares/errorHandler');
const catchAsync = require('./utils/simpleCatch');
const { AppError } = require('./middlewares/errorHandler');
configDotenv()
const app = express();


app.use(express.json());



const PORT = process.env.PORT || 3000;

app.get('/', catchAsync(async (req, res) => {
    let user="";
     if (!user) {
    throw new AppError('User not found', 404);
  }
  res.json({ message: 'Welcome to the API' });
}));
//404 handler
app.use(notFound);

//Global Error Handler 
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});