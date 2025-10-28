const mongoose = require('mongoose');
const ENV = require("../Helper/ENV/environment");
const dbURI = ENV.DB_STRING;

mongoose.connect(dbURI)
  .then(async () => {
    console.log("Connected to MongoDB successfully!");
  })
  .catch(err => {
    console.error("Error connecting to MongoDB:", err);
  });

module.exports = mongoose.connection;
