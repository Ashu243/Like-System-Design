const { default: mongoose } = require("mongoose");


async function connectiondb(){
    try {
        const connectionInstance = await mongoose.connect("mongodb://localhost:27017/likeSD")
        console.log("Mongodb Connection Successful")
    } catch (error) {
        console.log('mongodb connection error', error)
        process.exit(1)
    }
}

module.exports = connectiondb