const mongoose = require("mongoose");

const connection = mongoose.connection;
const connect = async () => {
  try {
    await mongoose.connect(process.env.DATABASE);
    console.log("Connected to database !");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connect;
