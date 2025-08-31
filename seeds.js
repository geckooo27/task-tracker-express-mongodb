// seed.js
require("dotenv").config();
const connectDB = require("./db");
const User = require("./models/users");

async function seed() {
  try {
    await connectDB();

    // Clear existing users
    await User.deleteMany({});

    // Insert default users
    await User.insertMany([
      { username: "admin", password: "admin", role: "admin" },
      { username: "user", password: "user", role: "user" }
    ]);

    console.log("✅ Users seeded");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding users:", err);
    process.exit(1);
  }
}

seed();
