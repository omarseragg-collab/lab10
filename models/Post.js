const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    content: { type: String, required: true },
    comments: [{ _id: false, comment: { type: String, required: true } }],
  },
  { versionKey: false }
);

module.exports = mongoose.model("Post", postSchema);
