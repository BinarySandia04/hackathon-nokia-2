// require('dotenv').config();
const mongoose = require('mongoose');

const username = process.env.DB_USER;
const password = process.env.DB_PASSWORD;
const dbName = process.env.DB_NAME; // Optional: a custom database
const host = process.env.DB_HOST;
const port = process.env.DB_PORT;

const prod = process.env.DB_PROD;
// Connection URI

let uri = `mongodb://${host}:${port}/${dbName}?authSource=admin`;
if (password){
    uri = `mongodb://${username}:${password}@${host}:${port}/${dbName}?authSource=admin`;
}

console.log(uri);

mongoose.connect(uri, {})
  .then(() => console.log('[!] MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

module.exports = mongoose;