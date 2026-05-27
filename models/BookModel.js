const mongoose = require('mongoose')

var BookSchema = new mongoose.Schema({
    _id: Number,
    title: String,
    author: String,
    available: Boolean
})


var Books = mongoose.model("Books", BookSchema,"books")

module.exports = Books