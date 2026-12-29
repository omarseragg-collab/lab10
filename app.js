const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Post = require("./models/Post");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// The posts routes need the database
app.use("/api/posts", (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: "Database not connected" });
  }
  next();
});

app.param("id", async (req, res, next, id) => {
  const post = mongoose.isValidObjectId(id) ? await Post.findById(id) : null;

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  req.post = post;
  next();
});

app.get("/api/posts", async (req, res) => {
  res.json(await Post.find());
});

app.get("/api/posts/:id", (req, res) => {
  res.json(req.post);
});

app.post("/api/posts", async (req, res) => {
  const { name, content } = req.body || {};

  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }

  res.status(201).json(await Post.create({ name, content }));
});

app.put("/api/posts/:id", async (req, res) => {
  const { name, content } = req.body || {};

  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }

  req.post.name = name;
  req.post.content = content;
  await req.post.save();

  res.json(req.post);
});

app.delete("/api/posts/:id", async (req, res) => {
  await req.post.deleteOne();
  res.json({ message: "Deleted", post: req.post });
});

app.get("/api/posts/:id/comments", (req, res) => {
  res.json(req.post.comments);
});

app.post("/api/posts/:id/comments", async (req, res) => {
  const { comment } = req.body || {};

  if (!comment) {
    return res.status(400).json({ error: "comment is required" });
  }

  req.post.comments.push({ comment });
  await req.post.save();

  res.status(201).json({ comment });
});

module.exports = app;
