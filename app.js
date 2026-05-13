const express = require('express')
const app = express()
const mongoose = require('mongoose')
const userRoute = require('./Routes/user')


const connectDB = async()=>{
    try
    {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Connected with Database...")
        
    }
    catch(err)
    {
        console.log(err)
        console.log("Something is wrong!")
    }
}

connectDB()


app.use(express.json())

app.use('/user',userRoute)


module.exports = app