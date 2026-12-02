require('dotenv').config();

const mongoURI =
  process.env.MONGO_URI ||
  process.env.MONGODB_URI ||
  '';

module.exports = {
  mongoURI
};
