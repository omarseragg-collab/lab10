const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Listening on ${PORT}`);
});

if (MONGO_URI) {
  mongoose
    .connect(MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => {
      console.error("Cannot connect to MongoDB:", err.message);
      process.exit(1);
    });
} else {
  console.log("MONGO_URI is not set, running without a database");
}
