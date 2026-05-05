//Made by Microsoft Copilot

require("dotenv").config();
const { MongoClient } = require("mongodb");

const url = `mongodb+srv://${process.env.MONGODB_USER}:${process.env.MONGODB_PASSWORD}@${process.env.MONGODB_HOST}/${process.env.MONGODB_DATABASE}?retryWrites=true&w=majority`;

async function testConnection() {
  try {
    const client = new MongoClient(url);
    await client.connect();
    console.log("✅ Connected to MongoDB successfully!");
    await client.close();
  } catch (err) {
    console.error("❌ MongoDB connection failed:");
    console.error(err);
  }
}

testConnection();
