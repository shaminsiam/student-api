const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://nodedemon9_db_user:hyw9474b1mRL3Tqx@cluster0.wjvso2b.mongodb.net/");
    console.log("MongoDB connected");
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
    process.exit(1); // connect না হলে server বন্ধ
  }
};

module.exports = connectDB;