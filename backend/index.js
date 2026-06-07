const express = require('express')
const { connectRedis, redisClient } = require('./src/db/redis')
const connectiondb = require('./src/db/connection')
const app = express()

const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(express.urlencoded({ extended: true }));


// connect to redis and database
connectRedis()
connectiondb()


app.get('/', (req, res)=>{
    res.json({message: "Server is healthy!"})
})

app.post('/like', async (req, res)=>{
    await redisClient.rPush("likes", JSON.stringify(req.body))
    res.json({message: "Post liked!!"})
})

app.listen(PORT, ()=>{
    console.log(`Server is listening on port:${PORT}`)
})