const express = require("express");
const app = express();
const multer = require("multer");
require("dotenv").config(); //write it above cuz it must work before loading the used files for this
const uploadFile = require("./services/storage.service");
const postModel = require("./models/posts.model");
const cors = require("cors");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
const upload = multer({ storage: multer.memoryStorage() });

// storing data in mongodb ***********
app.post("/create-post", upload.single("image"), async (req, res) => {
  console.log(req.body);
  // console.log(req.file);
  const result = await uploadFile(req.file.buffer);
  const post = await postModel.create({
    image: result.url,
    caption: req.body.caption,
  });
  res.status(201).json({
    message: "post saved successfully",
    post,
  });
});

// shwoing data ***********
app.get("/posts", async (req, res) => {
  const posts = await postModel.find();
  res.status(200).json({ message: "Posts fetched successfully", posts });
});

// delete post ************
app.delete("/posts/:id", async (req, res) => {
  const post = await postModel.findByIdAndDelete(req.params.id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  res.status(200).json({
    message: "post deleted successfully",
    post,
  });
});

module.exports = app;
