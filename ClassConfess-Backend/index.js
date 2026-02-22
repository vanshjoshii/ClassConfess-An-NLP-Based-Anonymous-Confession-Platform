const express = require('express');
const mongoose = require('mongoose');
const dbConnection = require('./Config/Database/database');
const User = require('./Model/User.model');
const app = express();
const cors = require('cors');
app.use(cors());

const connectDb=async () => {
    try{
    await dbConnection();

    }catch(err) {
        console.error('Error connecting to the database:', err);
    }
}
connectDb();
app.use(express.json());
app.use('/api', require('./Routes/Index'));

app.listen(3000,async () => {
    console.log('Server is running on port 3000');
});

