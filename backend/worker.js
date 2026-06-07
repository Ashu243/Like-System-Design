const connectiondb = require("./src/db/connection");
const { redisClient, connectRedis } = require("./src/db/redis");
const likeModel = require("./src/models/like.model");



async function startWorker() {
    await connectRedis()
    await connectiondb()

    console.log("Worker Started!")
    setInterval(async () => {

        const length = await redisClient.lLen("likes");
        console.log("Queue Length:", length);

        const messages = await redisClient.lRange("likes", 0, 99)

        if (messages.length === 0) return

        await redisClient.lTrim("likes", 100, -1)

        const likes = messages.map(message => JSON.parse(message))
        console.log(`processing ${likes.length} likes`)
        await likeModel.insertMany(likes)

    }, 5000);
}

startWorker()