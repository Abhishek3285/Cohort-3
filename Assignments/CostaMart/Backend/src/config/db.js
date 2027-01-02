const mongoose = require("mongoose");

const connectDb = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Database Connected");
};

module.exports = connectDb;
