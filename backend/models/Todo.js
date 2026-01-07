const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema({
  text: String,
  folder: String,
  fav: Boolean
});

module.exports = mongoose.model("Todo", TodoSchema);
