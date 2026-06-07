const { default: mongoose } = require("mongoose");

const likeSchema = new mongoose.Schema({
    userid: {
        type: String,
        required: true
    },
    postid: {
        type: String,
        required: true
    }
}, {timestamps: true})

module.exports = mongoose.model('Like', likeSchema)