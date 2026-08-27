const mongoose = require("mongoose");
const { post } = require("../app");


const postSchema = new mongoose.Schema({
    image:String,
    caption:String
})

// this "post" means that in database, there will be a collection which
// will collect data and the name of that collecting entity will be post
postmodel = mongoose.model("post", postSchema)


module.exports = postmodel;