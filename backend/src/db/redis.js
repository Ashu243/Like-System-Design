const { createClient } = require("redis");


const redisClient = createClient({
    url: "redis://localhost:6379"
})

redisClient.on('error', (error)=>{
    console.log("Redis error", error)
})

async function connectRedis(){
   await redisClient.connect()
   console.log("Redis connected!")
}

module.exports = {
    redisClient,
    connectRedis
}