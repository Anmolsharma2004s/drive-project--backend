const mongoose = require('mongoose');

function connectToDB() {
  mongoose
    .connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => {
      console.log("✅ Connected to MongoDB");
    })
    .catch((error) => {
      console.error("❌ Error connecting to MongoDB:", error.message);
      process.exit(1); // Server ko band kar dega agar DB se connect na ho paya
    });
}

module.exports = connectToDB;
