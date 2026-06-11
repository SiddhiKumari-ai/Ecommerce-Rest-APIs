const express = require('express')
const app = express()
const mongoose = require('mongoose')
const userRoute = require('./Routes/user')
const productRoute = require('./routes/product')
const fileUpload = require('express-fileupload')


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


app.use(fileUpload({
    useTempFiles : true
}))


app.use('/product',productRoute)
app.use('/user',userRoute)


module.exports = app