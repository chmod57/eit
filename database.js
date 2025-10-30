const mongoose = require('mongoose');

const connection = mongoose.connect('mongodb://localhost:27017/spidydb');

if (connection) {
    console.log("Database connected successfully");
}else {
    console.log("Database connection failed :(");
}