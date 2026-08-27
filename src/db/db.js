const mongoose = require("mongoose");


async function connectDB(){
    await mongoose.connect("mongodb+srv://yt-backend:5FT9xGa43mSgywt@yt-complete-backend.wnrd1qb.mongodb.net/project-1");
    console.log("Connected to DB");
    
}


module.exports = connectDB;