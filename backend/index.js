const express = require("express");
const mongoose = require("mongoose");
const Todo = require("./models/Todo");

const app = express();
app.use(express.json());

// connect database
mongoose.connect("mongodb://mongo:27017/taskflow");

// API
app.get("/api/todos", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

app.post("/api/todos", async (req, res) => {
  const todo = new Todo({
    text: req.body.text,
    folder: req.body.folder,
    fav: false
  });
  await todo.save();
  res.json(todo);
});


app.listen(3000, "0.0.0.0", () => {
  console.log("TaskFlow API running on port 3000");
  console.log("=================================");
  console.log("🚀 Backend API running");
  console.log("🌐 Open app at: http://localhost:8080");
  console.log("=================================");

});
